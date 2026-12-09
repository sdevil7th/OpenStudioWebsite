import assert from "node:assert/strict";
import { test } from "node:test";
import { fetchGithubRepoSnapshot, GITHUB_API_BASE, GITHUB_REPOSITORY_URL } from "../shared/github-api.ts";
import { parseGithubRepoSnapshot } from "../shared/github-snapshot.ts";

test("collector finds stable releases after page one and counts issues separately from PRs", async t => {
  const release = (id, tag, day, prerelease = false) => ({
    id, tag_name: tag, html_url: GITHUB_REPOSITORY_URL + "/releases/tag/" + tag,
    published_at: `2026-12-0${day}T00:00:00Z`, draft: false, prerelease, assets: [],
  });
  const json = (body, link) => Response.json(body, { headers: link ? { link } : {} });
  t.mock.method(globalThis, "fetch", async url => {
    if (url === GITHUB_REPOSITORY_URL + "/_sidebar") return json({ contributors: { contributorCount: 2, contributors: [] } });
    if (url === GITHUB_API_BASE) return json({
      full_name: "sdevil7th/OpenStudio", html_url: GITHUB_REPOSITORY_URL,
      owner: { login: "sdevil7th", html_url: "https://github.com/sdevil7th", avatar_url: "https://avatars.githubusercontent.com/u/1" },
      default_branch: "main", created_at: "2025-01-01", pushed_at: "2026-01-01", updated_at: "2026-01-01",
      stargazers_count: 52, forks_count: 8, open_issues_count: 9, subscribers_count: 1,
    });
    if (url.endsWith("/languages")) return json({ TypeScript: 5 });
    if (url.includes("/commits?")) return json([{}]);
    if (url.startsWith("https://api.github.com/search/issues?")) {
      assert.match(new URL(url).searchParams.get("q"), /is:issue is:open/);
      return json({ total_count: 6, incomplete_results: false });
    }
    if (url.endsWith("per_page=100&page=1")) return json([release(3, "v2.0.0-rc1", 3, true), release(2, "ffmpeg-runtime-2", 2)], '<next>; rel="next"');
    if (url.endsWith("per_page=100&page=2")) return json([release(1, "v1.0.0", 1)]);
    throw new Error("Unexpected URL: " + url);
  });
  const snapshot = parseGithubRepoSnapshot(await fetchGithubRepoSnapshot());
  assert.equal(snapshot.releases.length, 3);
  assert.equal(snapshot.releaseCount, 2);
  assert.equal(snapshot.latestRelease.tagName, "v1.0.0");
  assert.equal(snapshot.stats.openIssues, 6);
  assert.equal(snapshot.stats.contributorCount, 2);
});
