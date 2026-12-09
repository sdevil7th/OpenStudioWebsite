import type { GithubRepoSnapshot } from "@/data/marketing";
import { parseGithubRepoSnapshot } from "../../shared/github-snapshot";

import { generatedGithubSnapshot } from "@/data/generatedGithubSnapshot";

// GitHub-derived build snapshot keeps prerendering and offline rendering honest.
export const githubFallbackSnapshot = generatedGithubSnapshot;

export const GITHUB_SNAPSHOT_ENDPOINT =
  "https://raw.githubusercontent.com/sdevil7th/OpenStudioWebsite/public-github-stats/github/repository.json";
export const STATS_REFRESH_MS = 6 * 60 * 60_000;
const storageKey = `openstudio.github-stats.v1:${githubFallbackSnapshot.fullName}`;

const parseSnapshot = (value: unknown) => {
  const snapshot = parseGithubRepoSnapshot(value);
  if (snapshot.fullName !== githubFallbackSnapshot.fullName || !snapshot.releases || snapshot.releaseCount === undefined) {
    throw new Error("Unexpected GitHub repository statistics.");
  }
  return snapshot;
};

const readStoredSnapshot = () => {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return null;
    const entry: unknown = JSON.parse(raw);
    if (!entry || typeof entry !== "object" || !("snapshot" in entry) || !("expiresAt" in entry)) return null;
    if (typeof entry.expiresAt !== "number" || !Number.isSafeInteger(entry.expiresAt) || entry.expiresAt <= 0) return null;
    const snapshot = parseSnapshot(entry.snapshot);
    if (Date.parse(snapshot.fetchedAt) < Date.parse(githubFallbackSnapshot.fetchedAt)) return null;
    // A clock change or corrupt deadline must never postpone a check beyond the TTL.
    const expiresAt = entry.expiresAt <= Date.now() + STATS_REFRESH_MS ? entry.expiresAt : 0;
    return { snapshot, expiresAt };
  } catch {
    return null;
  }
};

const cache = readStoredSnapshot() ?? { snapshot: githubFallbackSnapshot, expiresAt: 0 };
export const getLastGithubSnapshot = () => cache.snapshot;
export const getGithubSnapshotCheckAt = () => cache.expiresAt;
let failures = 0;
let snapshotRequest: Promise<GithubRepoSnapshot> = Promise.resolve(cache.snapshot);

const refreshSnapshot = async () => {
  try {
    const response = await fetch(GITHUB_SNAPSHOT_ENDPOINT, {
      signal: AbortSignal.timeout(8000),
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error(`GitHub snapshot request failed with status ${response.status}`);
    const snapshot = parseSnapshot(await response.json());

    // Another tab may have saved a more recent collection during this request.
    const stored = readStoredSnapshot();
    if (stored && Date.parse(stored.snapshot.fetchedAt) > Date.parse(cache.snapshot.fetchedAt)) {
      cache.snapshot = stored.snapshot;
    }
    if (Date.parse(snapshot.fetchedAt) >= Date.parse(cache.snapshot.fetchedAt)) cache.snapshot = snapshot;
    failures = 0;
    cache.expiresAt = Date.now() + STATS_REFRESH_MS;
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(cache));
      } catch {
        // Storage may be disabled or full. This tab still has the validated data.
      }
    }
    return cache.snapshot;
  } catch (error) {
    cache.expiresAt = Date.now() + Math.min(300_000, 30_000 * 2 ** Math.min(failures++, 4));
    throw error;
  }
};

export const getGithubRepoSnapshot = () => {
  if (Date.now() >= cache.expiresAt) {
    // All callers share this promise until the response sets the success or retry deadline.
    cache.expiresAt = Infinity;
    snapshotRequest = refreshSnapshot();
  }
  return snapshotRequest;
};

export const formatGithubDate = (value: string) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));

export const formatGithubNumber = (value: number) =>
  new Intl.NumberFormat("en-US", {
    notation: value >= 1000 ? "compact" : "standard",
    maximumFractionDigits: 1,
  }).format(value);

export const formatLanguageMix = (snapshot: GithubRepoSnapshot, count = 3) =>
  snapshot.languages
    .slice(0, count)
    .map((language) => `${language.name} ${language.percent}%`)
    .join("  |  ");
