import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { chromium, devices } from "playwright";
import { preview } from "vite";
import { statsEndpoint } from "./helpers/github-stats.mjs";

const read = path => JSON.parse(readFileSync(new URL("../dist/" + path, import.meta.url), "utf8"));
const manifest = read(".vite/manifest.json");
const summary = read("github/summary.json");
const snapshot = read("github/repository.json");
const bodyChunks = new Set(Object.entries(manifest)
  .filter(([name]) => /^src\/(features\/docs\/content|data\/generatedBlogContent)\//.test(name))
  .map(([, chunk]) => "/" + chunk.file));
const ready = page => page.waitForFunction(() => window.__openstudioAppReady && window.__openstudioIntroHidden);

test("production route payloads and phone actions", { timeout: 90_000 }, async t => {
  const server = await preview({ logLevel: "error", preview: { host: "127.0.0.1", port: 0 } });
  const base = server.resolvedUrls.local[0];
  let browser;
  try {
    browser = await chromium.launch();
    await t.test("summary routes share fresh stats and request checksums only on Download", async () => {
      const page = await browser.newPage({ ...devices["Pixel 5"], reducedMotion: "reduce" });
      const requests = [];
      page.on("request", request => requests.push(new URL(request.url()).pathname));
      const count = suffix => requests.filter(path => path.endsWith(suffix)).length;
      await page.route("https://**/*", route => route.abort());
      const updated = { ...summary, fetchedAt: new Date(Date.parse(summary.fetchedAt) + 60000).toISOString(),
        latestRelease: { tagName: "v9.8.7" } };
      await page.route(statsEndpoint(base, "summary"), route => route.fulfill({ json: updated }));
      await page.goto(base);
      await ready(page);
      const hero = page.locator(".sp-hero-stack");
      const actions = hero.getByRole("link", { name: "Download", exact: true });
      const button = await actions.boundingBox();
      assert.ok(button.y + button.height < (await hero.locator(".sp-home-session").boundingBox()).y);
      const consent = page.getByRole("region", { name: "Website privacy choices" });
      assert.ok((await consent.boundingBox()).height < 210);
      await consent.getByRole("button", { name: "Reject analytics" }).click();
      await page.waitForFunction(() => Object.keys(localStorage).some(key => key.startsWith("openstudio.github-summary.")));
      await page.goto(base + "community/");
      await ready(page);
      await page.getByText(/latest v9\.8\.7/).waitFor();
      assert.equal(count("/github/summary.json"), 1);
      assert.equal(count("/github/repository.json"), 0);
      assert.equal(count("/releases/latest.json"), 0);
      const releaseReads = count("/github/latest-release.json");
      await page.locator(".sp-nav__download").click();
      const copy = page.getByRole("button", { name: "Copy desktop download link" });
      await copy.waitFor();
      await page.waitForFunction(() => performance.getEntriesByType("resource")
        .some(entry => entry.name.endsWith("/releases/latest.json")));
      assert.equal(count("/releases/latest.json"), 1);
      assert.equal(count("/github/latest-release.json"), releaseReads);
      await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { configurable: true,
        value: { writeText: async value => { window.copied = value; } } }));
      await copy.click();
      assert.equal(await page.evaluate(() => window.copied), "https://openstudio.org.in/download");
      await page.getByText("Link copied", { exact: true }).waitFor();
      await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { value: undefined }));
      await page.getByRole("button", { name: "Link copied" }).click();
      assert.equal(await page.getByLabel("Copy this link manually").inputValue(), "https://openstudio.org.in/download");
      for (const [id, label] of [["windows", "Windows"], ["macos", "macOS"], ["linux", "Linux"]]) {
        const shortcut = page.locator("main").getByRole("link", { name: label, exact: true });
        assert.equal(await shortcut.getAttribute("href"), await page.locator("#" + id)
          .getByRole("link", { name: "Download for " + label, exact: true }).getAttribute("href"));
      }
      await page.route(statsEndpoint(base, "repository"), route => route.fulfill({ json: snapshot }));
      await page.goto(base + "releases/");
      await ready(page);
      assert.equal(count("/github/repository.json"), 1);
      await page.close();
    });

    for (const [route, selector, body] of [
      ["docs", 'a[href="/docs/keyboard-shortcuts"]', ".sp-doc-body"],
      ["blog", 'a[href^="/blog/"]', ".sp-article"],
    ]) await t.test(route + " only loads the chosen article on intent", async () => {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
      await page.route("https://**/*", route => route.abort());
      await page.addInitScript(() => {
        localStorage.setItem("openstudio.analytics-consent.v1", JSON.stringify({ choice: "rejected", time: Date.now() }));
        Object.defineProperty(navigator, "connection", { value: { saveData: true } });
      });
      const articles = [];
      page.on("request", request => {
        const path = new URL(request.url()).pathname;
        if (bodyChunks.has(path)) articles.push(path);
      });
      await page.goto(base + route + "/");
      await ready(page);
      const main = page.locator("#sp-main");
      if (route === "docs") {
        const actions = main.getByRole("link", { name: "Get started", exact: true }).locator("..");
        assert.deepEqual(await actions.getByRole("link").allTextContents(),
          ["Get started", "Open an issue", "Docs source on GitHub"]);
        assert.ok(await main.locator('a[href="/docs/speech-and-dubbing"]').count() > 0);
        const search = main.getByRole("searchbox", { name: "Search guides" });
        await search.fill("does-not-exist");
        await main.getByText("No guides found").waitFor();
        await search.fill("KEYBOARD shortcuts");
        assert.equal(await main.locator(".sp-grid-2 a").count(), 1);
        await page.setViewportSize({ width: 768, height: 900 });
        await search.waitFor({ state: "hidden" });
        assert.ok(await main.locator(".sp-grid-2 a").count() > 1);
        await page.setViewportSize({ width: 390, height: 844 });
        await search.waitFor();
      }
      const link = main.locator(selector).first();
      await link.focus();
      await page.waitForTimeout(240);
      assert.deepEqual(articles, [], "save-data prevents speculative loads");
      await page.evaluate(() => { navigator.connection.saveData = false; document.activeElement.blur(); });
      const loaded = page.waitForResponse(response => bodyChunks.has(new URL(response.url()).pathname));
      if (route === "docs") await link.focus();
      else await link.hover();
      assert.ok((await loaded).ok());
      assert.equal(new URL(page.url()).pathname, "/" + route + "/");
      await link.click();
      await main.locator(body).waitFor();
      assert.equal(articles.length, 1, "one body, reused on navigation");
      await page.close();
    });
    await t.test("blog cards use one named link across the cover, copy and Read label", async () => {
      const page = await browser.newPage({ ...devices["Pixel 5"], reducedMotion: "reduce" });
      await page.route("https://**/*", route => route.abort());
      await page.addInitScript(() => {
        localStorage.setItem("openstudio.analytics-consent.v1", JSON.stringify({ choice: "rejected", time: Date.now() }));
      });
      const cards = page.locator("#sp-main .sp-card");
      for (const [index, target] of [[0, "img"], [1, "p"], [2, "h2"], [1, ".sp-link"], [0, "keyboard"]]) {
        await page.goto(base + "blog/");
        await ready(page);
        assert.ok(await cards.count() >= 3);
        assert.ok(await cards.evaluateAll(items => items.every(card =>
          card.matches('a[href^="/blog/"]') && !card.querySelector("a, button") &&
          card.getAttribute("aria-labelledby") === card.querySelector("h2")?.id
        )));
        const card = cards.nth(index);
        const href = await card.getAttribute("href");
        const title = await card.locator("h2").innerText();
        if (target === "keyboard") await card.press("Enter");
        else await card.locator(target).tap();
        await page.waitForURL(url => url.pathname === href, { timeout: 5000 });
        await page.locator(".sp-article").waitFor({ timeout: 5000 });
        assert.equal(await page.locator("#sp-main h1").innerText(), title);
      }
      await page.close();
    });
  } finally {
    await browser?.close();
    await server.close();
  }
});
