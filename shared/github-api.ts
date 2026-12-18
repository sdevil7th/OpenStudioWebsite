import { selectReleaseAsset } from "./release-assets.ts";
import { fetchGithubContributors } from "./github-contributors.ts";
export type GithubPlatform = "windows" | "macos" | "linux";

import type { GithubReleaseSummary, GithubRepoSnapshot } from "./github-snapshot";
export type { GithubContributorSummary, GithubLanguageShare, GithubReleaseAssetSummary, GithubReleaseSummary, GithubRepoSnapshot, GithubRepoStats } from "./github-snapshot";

interface GithubRepoResponse {
  full_name: string;
  html_url: string;
  description: string | null;
  owner: {
    login: string;
    html_url: string;
    avatar_url: string;
  };
  default_branch: string;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  subscribers_count?: number;
  watchers_count: number;
  language: string | null;
  license?: {
    spdx_id: string | null;
    name: string | null;
  } | null;
}

interface GithubReleaseResponse {
  id: number;
  tag_name: string;
  name: string | null;
  html_url: string;
  published_at: string | null;
  draft: boolean;
  prerelease: boolean;
  body?: string | null;
  assets: Array<{
    name: string;
    size: number;
    browser_download_url: string;
    download_count: number;
  }>;
}

export const DEFAULT_GITHUB_REPO_SLUG = "sdevil7th/OpenStudio";

const parseRepoSlug = (value?: string) => {
  const slug = value?.trim() || DEFAULT_GITHUB_REPO_SLUG;

  if (!/^[^/\s]+\/[^/\s]+$/.test(slug)) {
    throw new Error(`OPENSTUDIO_DESKTOP_REPO must be formatted as 'owner/repo'. Received '${slug}'.`);
  }

  const [owner, name] = slug.split("/");
  return { owner, name, slug };
};

const configuredDesktopRepo = parseRepoSlug(process.env.OPENSTUDIO_DESKTOP_REPO);

export const GITHUB_REPO_OWNER = configuredDesktopRepo.owner;
export const GITHUB_REPO_NAME = configuredDesktopRepo.name;
export const GITHUB_REPO_SLUG = configuredDesktopRepo.slug;
export const GITHUB_REPOSITORY_URL = `https://github.com/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}`;
export const GITHUB_DOCS_URL = `${GITHUB_REPOSITORY_URL}/tree/main/docs`;
export const GITHUB_RELEASES_URL = `${GITHUB_REPOSITORY_URL}/releases`;
export const GITHUB_API_BASE = `https://api.github.com/repos/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}`;

const USER_AGENT = "OpenStudioWebsite";

const createGithubHeaders = (token?: string) => {
  const headers = new Headers({
    Accept: "application/vnd.github+json",
    "User-Agent": USER_AGENT,
  });

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  return headers;
};

const fetchGithubJson = async <T>(url: string, token?: string) => {
  const response = await fetch(url, {
    headers: createGithubHeaders(token),
  });

  if (!response.ok) {
    throw new Error(`GitHub request failed for ${url} with status ${response.status}`);
  }

  return {
    data: (await response.json()) as T,
    headers: response.headers,
  };
};

const parseCommitCount = async (token?: string) => {
  const response = await fetch(`${GITHUB_API_BASE}/commits?per_page=1`, {
    headers: createGithubHeaders(token),
  });

  if (!response.ok) {
    throw new Error(`GitHub commit request failed with status ${response.status}`);
  }

  const linkHeader = response.headers.get("link");

  if (linkHeader) {
    const lastPageMatch = linkHeader.match(/[?&]page=(\d+)>; rel="last"/);

    if (lastPageMatch) {
      return Number(lastPageMatch[1]);
    }
  }

  const commits = (await response.json()) as unknown[];
  return commits.length;
};

const normalizeLanguages = (languages: Record<string, number>) => {
  const total = Object.values(languages).reduce((sum, value) => sum + value, 0);

  return Object.entries(languages)
    .sort((left, right) => right[1] - left[1])
    .map(([name, bytes]) => ({
      name,
      bytes,
      percent: total > 0 ? Number(((bytes / total) * 100).toFixed(1)) : 0,
    }));
};

const normalizeRelease = (release: GithubReleaseResponse): GithubReleaseSummary | null => {
  if (!release.published_at || release.draft) {
    return null;
  }

  return {
    id: release.id,
    tagName: release.tag_name,
    name: release.name ?? release.tag_name,
    htmlUrl: release.html_url,
    publishedAt: release.published_at,
    isPrerelease: release.prerelease,
    assetCount: release.assets.length,
    assets: release.assets.map((asset) => ({
      name: asset.name,
      size: asset.size,
      downloadUrl: asset.browser_download_url,
      downloadCount: asset.download_count,
    })),
    ...(release.body ? { body: release.body } : {}),
  };
};

/** Desktop app releases are tagged `vX.Y.Z`; runtime tags (`ai-runtime-*`, `ffmpeg-runtime-*`) are not. */
export const isDesktopAppRelease = (release: Pick<GithubReleaseSummary, "tagName">) =>
  /^v\d/.test(release.tagName);

const fetchPublishedReleases = async (token?: string) => {
  const releases: GithubReleaseResponse[] = [];
  for (let page = 1; ; page++) {
    const result = await fetchGithubJson<GithubReleaseResponse[]>(
      `${GITHUB_API_BASE}/releases?per_page=100&page=${page}`, token,
    );
    releases.push(...result.data);
    if (!result.headers.get("link")?.includes('rel="next"')) return normalizeReleases(releases);
  }
};

const normalizeReleases = (releases: GithubReleaseResponse[]): GithubReleaseSummary[] =>
  releases
    .map(normalizeRelease)
    .filter((release): release is GithubReleaseSummary => release !== null)
    .sort((left, right) => right.publishedAt.localeCompare(left.publishedAt));

export const resolveLatestReleaseAssetUrl = (release: GithubReleaseSummary | null, platform: GithubPlatform) =>
  release ? selectReleaseAsset(release.assets, platform)?.downloadUrl ?? null : null;

export const fetchLatestGithubRelease = async (token?: string): Promise<GithubReleaseSummary | null> => {
  const response = await fetch(`${GITHUB_API_BASE}/releases/latest`, {
    headers: createGithubHeaders(token),
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`GitHub latest release request failed with status ${response.status}`);
  }

  const release = normalizeRelease((await response.json()) as GithubReleaseResponse);
  if (release && isDesktopAppRelease(release) && !release.isPrerelease) return release;
  const published = await fetchPublishedReleases(token);
  return published.find(entry => isDesktopAppRelease(entry) && !entry.isPrerelease) ?? null;
};

export const fetchGithubRepoSnapshot = async (token?: string): Promise<GithubRepoSnapshot> => {
  const [repoResult, contributorsResult, languagesResult, releases, commitCount, issues] = await Promise.all([
    fetchGithubJson<GithubRepoResponse>(GITHUB_API_BASE, token),
    fetchGithubContributors(GITHUB_REPOSITORY_URL),
    fetchGithubJson<Record<string, number>>(`${GITHUB_API_BASE}/languages`, token),
    fetchPublishedReleases(token),
    parseCommitCount(token),
    fetchGithubJson<{ total_count: number; incomplete_results: boolean }>(
      `https://api.github.com/search/issues?q=${encodeURIComponent(`repo:${GITHUB_REPO_SLUG} is:issue is:open`)}&per_page=1`, token,
    ),
  ]);

  if (issues.data.incomplete_results) throw new Error("Incomplete GitHub issue count.");
  const latestRelease = releases.find((release) => isDesktopAppRelease(release) && !release.isPrerelease) ?? null;

  return {
    fetchedAt: new Date().toISOString(),
    fullName: repoResult.data.full_name,
    repositoryUrl: repoResult.data.html_url,
    ownerLogin: repoResult.data.owner.login,
    ownerProfileUrl: repoResult.data.owner.html_url,
    ownerAvatarUrl: repoResult.data.owner.avatar_url,
    description: repoResult.data.description ?? "",
    docsUrl: GITHUB_DOCS_URL,
    defaultBranch: repoResult.data.default_branch,
    license: repoResult.data.license?.spdx_id ?? repoResult.data.license?.name ?? "No license",
    createdAt: repoResult.data.created_at,
    updatedAt: repoResult.data.updated_at,
    pushedAt: repoResult.data.pushed_at,
    primaryLanguage: repoResult.data.language ?? "Unknown",
    languages: normalizeLanguages(languagesResult.data),
    contributors: contributorsResult.contributors,
    latestRelease,
    hasPublishedReleases: latestRelease !== null,
    releases,
    releaseCount: releases.filter(isDesktopAppRelease).length,
    stats: {
      stars: repoResult.data.stargazers_count,
      forks: repoResult.data.forks_count,
      openIssues: issues.data.total_count,
      watchers: repoResult.data.subscribers_count ?? repoResult.data.watchers_count,
      commitCount,
      contributorCount: contributorsResult.count,
    },
  };
};
