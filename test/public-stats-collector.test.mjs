import assert from "node:assert/strict";
import { test } from "node:test";
import { parseGithubRepoSnapshot } from "../shared/github-snapshot.ts";

test("collector scopes every request to the configured repository, paginates releases and counts issues", async t => {
  const slug = "audacity/audacity";
  const repoUrl = "https://github.com/" + slug;
  const api = "https://api.github.com/repos/" + slug;
  const original = process.env.OPENSTUDIO_DESKTOP_REPO;
  process.env.OPENSTUDIO_DESKTOP_REPO = slug;
  t.after(() => {
    if (original === undefined) delete process.env.OPENSTUDIO_DESKTOP_REPO;
    else process.env.OPENSTUDIO_DESKTOP_REPO = original;
  });
  const { fetchGithubRepoSnapshot } = await import("../shared/github-api.ts");
  const release = (id, tag, day, prerelease = false) => ({
    id, tag_name: tag, html_url: repoUrl + "/releases/tag/" + tag,
    published_at: `2026-12-0${day}T00:00:00Z`, draft: false, prerelease, assets: [],
  });
  const json = (body, link) => Response.json(body, { headers: link ? { link } : {} });
  t.mock.method(globalThis, "fetch", async url => {
    if (url === repoUrl + "/_sidebar") return json({ contributors: { contributorCount: 2, contributors: [] } });
    if (url === api) return json({
      full_name: slug, html_url: repoUrl,
      owner: { login: "audacity", html_url: "https://github.com/audacity", avatar_url: "https://avatars.githubusercontent.com/u/1" },
      default_branch: "main", created_at: "2025-01-01", pushed_at: "2026-01-01", updated_at: "2026-01-01",
      stargazers_count: 52, forks_count: 8, open_issues_count: 9, subscribers_count: 1,
    });
    if (url === api + "/languages") return json({ TypeScript: 5 });
    if (url === api + "/commits?per_page=1") return json([{}]);
    if (url.startsWith("https://api.github.com/search/issues?")) {
      assert.equal(new URL(url).searchParams.get("q"), `repo:${slug} is:issue is:open`);
      return json({ total_count: 6, incomplete_results: false });
    }
    if (url === api + "/releases?per_page=100&page=1") return json([release(3, "v2.0.0-rc1", 3, true), release(2, "ffmpeg-runtime-2", 2)], '<next>; rel="next"');
    if (url === api + "/releases?per_page=100&page=2") return json([release(1, "v1.0.0", 1)]);
    throw new Error("Unexpected URL: " + url);
  });
  const snapshot = parseGithubRepoSnapshot(await fetchGithubRepoSnapshot());
  assert.equal(snapshot.fullName, slug);
  assert.equal(snapshot.repositoryUrl, repoUrl);
  assert.equal(snapshot.releases.length, 3);
  assert.equal(snapshot.releaseCount, 2);
  assert.equal(snapshot.latestRelease.tagName, "v1.0.0");
  assert.equal(snapshot.stats.openIssues, 6);
  assert.equal(snapshot.stats.contributorCount, 2);
});
