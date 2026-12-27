import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { test } from "node:test";
import { chromium } from "playwright";
import { createServer, loadEnv, preview } from "vite";
import { LINUX_APPCAST_PATH, RELEASE_PUBLISH_INPUT_PATHS } from "../scripts/release-publish-inputs.mjs";

const destination = "https://studio.openstudio.org.in/";
const enabled = loadEnv("production", process.cwd(), "VITE_STUDIO_ENABLED").VITE_STUDIO_ENABLED === "true";

test("editor opt-in never publishes a creator destination or an unreviewed guide", async () => {
  const pages = (await readdir("dist", { recursive: true })).filter(path => path.endsWith(".html"));
  assert.ok(pages.includes("index.html"));
  for (const path of pages) {
    const html = await readFile(`dist/${path}`, "utf8");
    assert.doesNotMatch(html, /community\.openstudio\.org\.in|\/docs\/studio-preview\b/i, path);
    if (!enabled) assert.doesNotMatch(html, /studio\.openstudio\.org\.in/i, path);
    for (const [, href] of html.matchAll(/href="(https:\/\/studio\.openstudio\.org\.in[^"]*)"/gi)) {
      assert.equal(href, destination, path);
    }
  }
});

test("only the literal build opt-in exposes the fixed Studio destination", async () => {
  const original = process.env.VITE_STUDIO_ENABLED;
  try {
    for (const value of [undefined, "false", "1", "https://example.invalid/", "true"]) {
      if (value === undefined) delete process.env.VITE_STUDIO_ENABLED;
      else process.env.VITE_STUDIO_ENABLED = value;
      const vite = await createServer({
        envDir: false,
        logLevel: "error",
        optimizeDeps: { noDiscovery: true },
        server: { middlewareMode: true, hmr: false, ws: false },
      });
      try {
        const { STUDIO_URL } = await vite.ssrLoadModule("/src/constants/site.ts");
        assert.equal(STUDIO_URL, value === "true" ? destination : null, String(value));
      } finally {
        await vite.close();
      }
    }
  } finally {
    if (original === undefined) delete process.env.VITE_STUDIO_ENABLED;
    else process.env.VITE_STUDIO_ENABLED = original;
  }
});

test("public appcasts and manifests are served byte-for-byte and Studio adds no local rewrite", async (t) => {
  const server = await preview({ logLevel: "error", preview: { host: "127.0.0.1", port: 0, strictPort: true } });
  t.after(() => server.close());
  const base = server.resolvedUrls.local[0];
  const paths = [...RELEASE_PUBLISH_INPUT_PATHS];
  const manifest = JSON.parse(await readFile("public/releases/stable/latest.json", "utf8"));
  if (manifest.platforms.linux) paths.push(LINUX_APPCAST_PATH);
  for (const path of paths) {
    const response = await fetch(new URL(path, base), { redirect: "error" });
    assert.equal(response.status, 200, path);
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), await readFile(`public/${path}`), path);
  }
  for (const path of ["studio", "docs/studio-preview", "community/releases/example"]) {
    const unknown = await fetch(new URL(path, base), { redirect: "error" });
    assert.equal(unknown.status, 404, path);
    assert.match(await unknown.text(), /name="robots" content="noindex/);
  }
});

test("the built website keeps browser and desktop entry points separate", { timeout: 60_000 }, async (t) => {
  const server = await preview({ logLevel: "error", preview: { host: "127.0.0.1", port: 0, strictPort: true } });
  t.after(() => server.close());
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const base = server.resolvedUrls.local[0];
  const studioRequests = [];
  const profiles = [
    [360, "Android", 5], [390, "iPhone", 5], [768, "Android", 5],
    [900, "MacIntel", 5], [901, "Win32", 0], [905, "Win32", 0], [1440, "MacIntel", 0],
  ];
  for (const [width, platform, touch] of profiles) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    await page.route("https://**/*", (route) => {
      if (route.request().url().startsWith(destination)) studioRequests.push(route.request().url());
      return route.abort();
    });
    await page.addInitScript(({ platform, touch }) => {
      for (const [name, value] of Object.entries({
        userAgentData: undefined,
        platform: platform === "Android" ? "Linux armv8l" : platform,
        userAgent: platform === "Android" ? "Mozilla/5.0 (Linux; Android)" : `Mozilla/5.0 (${platform})`,
        maxTouchPoints: touch,
      })) Object.defineProperty(navigator, name, { value });
      localStorage.setItem("VITE_STUDIO_ENABLED", "true");
      localStorage.setItem("openstudio.analytics-consent.v1", JSON.stringify({ choice: "rejected", time: Date.now() }));
    }, { platform, touch });
    for (const path of ["/", "/download"]) {
      const response = await page.goto(new URL(`${path}?studio=true`, base).href);
      assert.equal(response.status(), 200);
      assert.equal((await response.text()).includes(`href="${destination}"`), enabled, "prerendered HTML");
      await page.waitForFunction(() => window.__openstudioAppReady && window.__openstudioIntroHidden);
      await page.evaluate(() => document.fonts.ready);
      const hero = page.getByRole("main").getByRole("link", { name: "Open Studio in your browser" });
      assert.equal(await hero.count(), Number(enabled));
      const desktopDownload = page.locator(".sp-nav__download");
      assert.equal(await desktopDownload.getAttribute("href"), "/download");
      if (touch) assert.doesNotMatch(await desktopDownload.innerText(), /macOS|Linux|Windows/);
      if (enabled) {
        assert.equal(await hero.getAttribute("href"), destination);
        assert.equal(await hero.getAttribute("rel"), "noreferrer");
        assert.equal((await hero.boundingBox()).height >= 44, true);
        if (touch) assert.equal(await page.locator("main a.sp-btn").first().getAttribute("href"), destination);
        else assert.notEqual(await page.locator("main a.sp-btn").first().getAttribute("href"), destination);
      }
      // WebKit may subtract the scrollbar from the CSS viewport width.
      const compact = await page.evaluate(() => matchMedia("(max-width: 900px)").matches);
      if (compact) await page.getByRole("button", { name: "Open navigation" }).click();
      const links = page.getByRole("navigation", { name: compact ? "Primary mobile" : "Primary", exact: true });
      await links.waitFor();
      const studio = links.getByRole("link", { name: "Open Studio", exact: true });
      assert.equal(await studio.count(), Number(enabled));
      if (enabled) {
        assert.equal(await studio.getAttribute("href"), destination);
        assert.equal((await studio.boundingBox()).height >= 44, true);
        if (!compact) {
          const end = await studio.boundingBox();
          assert.ok(end.x + end.width < (await desktopDownload.boundingBox()).x, "links must not overlap the desktop download");
          assert.ok(await links.locator("a").evaluateAll((anchors) => anchors.every((anchor) => {
            const label = document.createRange();
            label.selectNodeContents(anchor.firstChild);
            return label.getClientRects().length === 1;
          })), "navigation labels must fit on one line");
        }
      }
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      if (compact) {
        await page.keyboard.press("Escape");
        await page.getByRole("button", { name: "Open navigation" }).waitFor();
      }
    }
    if (enabled && width === 901) {
      // Intercept the opt-in navigation so tests never depend on live hosting.
      await page.route(destination, (route) => route.fulfill({ status: 200, contentType: "text/html", body: "Studio" }));
      const link = page.getByRole("main").getByRole("link", { name: "Open Studio in your browser" });
      await link.focus();
      await link.press("Enter");
      await page.waitForURL(destination);
      assert.equal(await page.evaluate(() => document.referrer), "");
    }
    await page.close();
  }
  assert.deepEqual(studioRequests, [], "do not fetch or preload the editor before a user chooses to leave");
});
