import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createServer } from "vite";

const published = JSON.parse(readFileSync(new URL("../public/github/repository.json", import.meta.url), "utf8"));

test("build selects the public statistics only after verifying both anonymous feeds", async () => {
  const vite = await createServer({ logLevel: "silent", server: { middlewareMode: true, ws: false } });
  try {
    const { selectGithubStatsSource } = await vite.ssrLoadModule("/shared/github-stats-source.ts");
    const summary = JSON.parse(readFileSync(new URL("../public/github/summary.json", import.meta.url), "utf8"));
    const base = "https://raw.githubusercontent.com/sdevil7th/OpenStudioWebsite/public-github-stats/github";
    const requested = [];
    const ready = await selectGithubStatsSource(published.fullName, async (url, options) => {
      requested.push(url);
      assert.ok(options.signal instanceof AbortSignal);
      assert.equal(options.redirect, "error");
      assert.equal(options.headers, undefined, "never forward a build token");
      return Response.json(url.endsWith("/summary.json") ? summary : published);
    });
    assert.deepEqual(requested.sort(), [base + "/repository.json", base + "/summary.json"]);
    assert.deepEqual(ready, { baseUrl: base });

    for (const [file, failure] of [
      ["summary", () => new Response(null, { status: 404 })],
      ["repository", () => new Response(null, { status: 503 })],
      ["summary", () => new Response("invalid JSON")],
      ["summary", () => Response.json({ ...summary, fullName: "other/repo" })],
      ["repository", () => Response.json({ ...published, releases: [] })],
      ["repository", () => { throw new Error("Timed out"); }],
    ]) {
      const result = await selectGithubStatsSource(published.fullName, async url => {
        if (url.endsWith(`/${file}.json`)) return failure();
        return Response.json(url.endsWith("/summary.json") ? summary : published);
      });
      assert.equal(result.baseUrl, "/github");
      assert.ok(result.warning);
    }
  } finally {
    await vite.close();
  }
});

test("a visible subscriber refreshes at response expiry and retries at the backoff deadline", async t => {
  const vite = await createServer({ logLevel: "silent", server: { middlewareMode: true } });
  const doc = new EventTarget();
  doc.hidden = false;
  Object.defineProperty(doc, "visibilityState", { get: () => doc.hidden ? "hidden" : "visible" });
  let stop;
  try {
    const { watchGithubRepoSnapshot, STATS_REFRESH_MS } = await vite.ssrLoadModule("/src/lib/github.ts");
    globalThis.document = doc;
    t.mock.timers.enable({ apis: ["Date", "setTimeout"], now: Date.parse(published.fetchedAt) });
    const calls = [];
    const seen = [];
    let respond;
    t.mock.method(globalThis, "fetch", () => {
      calls.push(Date.now());
      return new Promise(resolve => { respond = resolve; });
    });
    const settle = () => new Promise(resolve => setImmediate(resolve));
    const start = Date.now();
    stop = watchGithubRepoSnapshot(snapshot => seen.push(snapshot.fetchedAt));
    doc.dispatchEvent(new Event("visibilitychange"));
    assert.deepEqual(calls, [start], "visibility checks join the pending request");
    t.mock.timers.tick(1000);
    respond(Response.json(published));
    await settle();
    t.mock.timers.tick(STATS_REFRESH_MS - 1);
    assert.equal(calls.length, 1);
    t.mock.timers.tick(1);
    assert.deepEqual(calls, [start, start + 1000 + STATS_REFRESH_MS]);
    respond(new Response(null, { status: 503 }));
    await settle();
    t.mock.timers.tick(29_999);
    assert.equal(calls.length, 2);
    t.mock.timers.tick(1);
    assert.equal(calls[2], calls[1] + 30_000);
    const recovered = new Date(Date.now()).toISOString();
    respond(Response.json({ ...published, fetchedAt: recovered }));
    await settle();
    assert.equal(seen.at(-1), recovered);
    doc.hidden = true;
    doc.dispatchEvent(new Event("visibilitychange"));
    t.mock.timers.tick(2 * STATS_REFRESH_MS);
    assert.equal(calls.length, 3, "a hidden tab has no polling timer");
    doc.hidden = false;
    doc.dispatchEvent(new Event("visibilitychange"));
    assert.equal(calls.length, 4, "returning to a stale tab refreshes immediately");
    stop();
    respond(Response.json(published));
    await settle();
    t.mock.timers.tick(STATS_REFRESH_MS);
    assert.equal(calls.length, 4, "an unmounted subscriber does not restart polling");
  } finally {
    stop?.();
    delete globalThis.document;
    t.mock.timers.reset();
    await vite.close();
  }
});

test("reload validates stored stats, repository identity and expiry before using them", async t => {
  const vite = await createServer({ logLevel: "silent", server: { middlewareMode: true } });
  const newer = { ...published, fetchedAt: new Date(Date.parse(published.fetchedAt) + 60_000).toISOString(),
    stats: { ...published.stats, stars: published.stats.stars + 5 } };
  let raw;
  let reload = 0;
  const load = () => vite.ssrLoadModule(`/src/lib/github.ts?reload=${++reload}`);
  globalThis.window = { localStorage: { getItem: () => raw, setItem: (_key, value) => { raw = value; } } };
  try {
    const fetch = t.mock.method(globalThis, "fetch", async () => Response.json(newer));
    const first = await load();
    await first.getGithubRepoSnapshot();
    const saved = JSON.parse(raw);
    assert.deepEqual(saved.snapshot, newer);
    const fresh = await load();
    assert.deepEqual(await fresh.getGithubRepoSnapshot(), newer);
    assert.equal(fetch.mock.callCount(), 1, "a fresh persisted TTL survives reload");
    t.mock.method(Date, "now", () => saved.expiresAt);
    raw = JSON.stringify(saved);
    fetch.mock.mockImplementation(async () => new Response(null, { status: 503 }));
    const stale = await load();
    await assert.rejects(stale.getGithubRepoSnapshot());
    assert.deepEqual(stale.getLastGithubSnapshot(), newer, "offline reload retains counts and date");
    for (raw of [
      "{", "null", JSON.stringify({ ...saved, expiresAt: "never" }),
      JSON.stringify({ ...saved, snapshot: { ...newer, fullName: "other/repo" } }),
      JSON.stringify({ ...saved, snapshot: { ...newer, stats: null } }),
      JSON.stringify({ ...saved, snapshot: { ...newer, fetchedAt: "2000-01-01T00:00:00Z" } }),
    ]) {
      assert.deepEqual((await load()).getLastGithubSnapshot(), published);
    }
    Object.defineProperty(window, "localStorage", { get() { throw new Error("Storage disabled"); } });
    const blocked = await load();
    fetch.mock.mockImplementation(async () => Response.json(newer));
    assert.deepEqual(await blocked.getGithubRepoSnapshot(), newer);
    assert.deepEqual(blocked.getLastGithubSnapshot(), newer);
  } finally {
    delete globalThis.window;
    await vite.close();
  }
});

test("the compact stats payload matches the collector and excludes release history", async () => {
  const server = await createServer({ logLevel: "silent", server: { middlewareMode: true } });
  try {
    const { parseGithubRepoSummary: parse } = await server.ssrLoadModule("/shared/github-snapshot.ts");
    const raw = readFileSync(new URL("../public/github/summary.json", import.meta.url), "utf8");
    const summary = JSON.parse(raw);
    assert.ok(Buffer.byteLength(raw) < 1024);
    assert.deepEqual(parse(published), summary);
    assert.deepEqual(parse(summary), summary);
    assert.deepEqual(summary.latestRelease, { tagName: published.latestRelease.tagName });
    assert.equal("releases" in summary, false);
    for (const change of [
      { stats: { ...summary.stats, stars: -1 } }, { stats: null }, { releaseCount: "1" },
      { latestRelease: { tagName: "ai-runtime-v1" } }, { fetchedAt: "not a date" },
    ]) assert.throws(() => parse({ ...summary, ...change }));
  } finally {
    await server.close();
  }
});

test("repository snapshots validate nested data, URLs and old cache compatibility", async () => {
  const server = await createServer({ logLevel: "silent", server: { middlewareMode: true } });
  try {
    const { parseGithubRepoSnapshot: parse } = await server.ssrLoadModule("/shared/github-snapshot.ts");
    assert.deepEqual(parse(published), published);
    const legacy = { ...published };
    delete legacy.languages;
    delete legacy.contributors;
    delete legacy.releases;
    delete legacy.releaseCount;
    assert.deepEqual(parse(legacy, published).languages, published.languages);
    assert.deepEqual(parse(legacy, published).contributors, published.contributors);
    assert.equal(parse(legacy, published).releases, undefined);
    assert.deepEqual(parse({ ...published, languages: [], contributors: [] }, published).languages, []);
    assert.equal(parse({ ...published, latestRelease: null, hasPublishedReleases: false }).latestRelease, null);
    for (const invalid of [
      null, [], { error: "rate limit" },
      { ...published, fetchedAt: "not a date" },
      { ...published, repositoryUrl: "javascript:alert(1)" },
      { ...published, ownerProfileUrl: "https://github.com.evil.example/user" },
      { ...published, ownerAvatarUrl: "data:image/svg+xml,unsafe" },
      { ...published, stats: { ...published.stats, stars: -1 } },
      { ...published, stats: { ...published.stats, forks: "12" } },
      { ...published, releaseCount: Infinity },
      { ...published, languages: {} },
      { ...published, languages: [{ name: "C++", bytes: 10, percent: 101 }] },
      { ...published, contributors: [{ ...published.contributors[0], contributions: 1.5 }] },
      { ...published, latestRelease: { ...published.latestRelease, isPrerelease: true } },
      { ...published, latestRelease: { ...published.latestRelease, tagName: "ai-runtime-v1" } },
      { ...published, latestRelease: null, hasPublishedReleases: true },
      { ...published, releases: [{ ...published.latestRelease, assets: [null] }] },
      { ...published, releases: [{ ...published.latestRelease, assets: [{ name: "installer", size: -1 }] }] },
      { ...published, releases: [{ ...published.latestRelease, htmlUrl: "https://user:pass@github.com/a" }] },
      { ...published, releases: [{ ...published.latestRelease, body: {} }] },
    ]) assert.throws(() => parse(invalid, published));
  } finally {
    await server.close();
  }
});

test("invalid repository responses do not poison cached requests and can be retried", async () => {
  const server = await createServer({ logLevel: "silent", server: { middlewareMode: true } });
  const originalFetch = globalThis.fetch;
  const originalNow = Date.now;
  let now = originalNow();
  Date.now = () => now;
  try {
    const { getGithubRepoSnapshot, getLastGithubSnapshot, githubFallbackSnapshot, STATS_REFRESH_MS } = await server.ssrLoadModule("/src/lib/github.ts");
    let requests = 0;
    globalThis.fetch = async () => new Response(JSON.stringify(++requests === 1 ? { stats: null } : published));
    await assert.rejects(getGithubRepoSnapshot());
    assert.deepEqual(githubFallbackSnapshot, published, "the known build snapshot stays intact");
    await assert.rejects(getGithubRepoSnapshot());
    assert.equal(requests, 1, "failure cooldown prevents immediate retry storms");
    now += 30_001;
    const [first, second] = await Promise.all([getGithubRepoSnapshot(), getGithubRepoSnapshot()]);
    assert.deepEqual(first, published);
    assert.equal(first, second);
    assert.equal(requests, 2, "successful concurrent requests share one validated result");
    const newer = { ...published, fetchedAt: new Date(Date.parse(published.fetchedAt) + 1000).toISOString(),
      stats: { ...published.stats, stars: published.stats.stars + 1 } };
    globalThis.fetch = async () => Response.json(newer);
    assert.equal(STATS_REFRESH_MS, 6 * 60 * 60 * 1000);
    now += STATS_REFRESH_MS - 1;
    assert.deepEqual(await getGithubRepoSnapshot(), published, "reuse the result for the full six hours");
    now += 1;
    assert.deepEqual(await getGithubRepoSnapshot(), newer);
    now += STATS_REFRESH_MS + 1;
    globalThis.fetch = async () => Response.json(published);
    assert.deepEqual(await getGithubRepoSnapshot(), newer, "an older CDN copy cannot roll back stats");
    now += STATS_REFRESH_MS + 1;
    globalThis.fetch = async () => new Response(null, { status: 503 });
    await assert.rejects(getGithubRepoSnapshot());
    assert.deepEqual(getLastGithubSnapshot(), newer, "retain the timestamp along with the last good data");
  } finally {
    globalThis.fetch = originalFetch;
    Date.now = originalNow;
    await server.close();
  }
});
