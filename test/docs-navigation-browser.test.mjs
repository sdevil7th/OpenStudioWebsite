import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "playwright";
import { preview } from "vite";

const activeGuide = '.sp-docs-nav__link[aria-current="page"]';
const activeSection = '.sp-docs-toc__link[aria-current="location"]';

async function expectSidebarLink(page, selector, href) {
  await page.waitForFunction(({ selector, href }) => {
    const links = document.querySelectorAll(selector);
    const sidebar = document.querySelector(".sp-docs-sidebar").getBoundingClientRect();
    const rect = links[0]?.getBoundingClientRect();
    return links.length === 1 && links[0].getAttribute("href") === href && rect.height > 0 &&
      rect.top >= sidebar.top - 1 && rect.bottom <= sidebar.bottom + 1;
  }, { selector, href }, { timeout: 5000 });
}

test("documentation navigation follows the reader without moving the article or keyboard focus", async () => {
  const server = await preview({ logLevel: "error", preview: { host: "127.0.0.1", port: 0 } });
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1040, height: 540 }, reducedMotion: "reduce" });
    await page.route("https://**/*", route => route.abort());
    await page.addInitScript(() => localStorage.setItem("openstudio.analytics-consent.v1",
      JSON.stringify({ choice: "rejected", time: Date.now() })));
    const visit = async path => {
      await page.goto(new URL(path, server.resolvedUrls.local[0]).href);
      await page.waitForFunction(() => window.__openstudioAppReady && window.__openstudioIntroHidden);
      await page.locator(".sp-doc-body h2").first().waitFor();
      await page.evaluate(() => document.fonts.ready);
    };

    for (const slug of ["faq", "troubleshooting", "keyboard-shortcuts"]) {
      await visit("/docs/" + slug);
      await expectSidebarLink(page, activeGuide, "/docs/" + slug);
      assert.equal(await page.evaluate(() => window.scrollY), 0);
      assert.equal(await page.locator(activeSection).count(), 0);
      if (slug === "faq") {
        // Reproduce the bootstrap's hidden layout, regardless of how quickly
        // the article chunk loaded. No heading has a reading position yet.
        const before = await page.locator(".sp-docs-sidebar").evaluate(panel => panel.scrollTop);
        await page.evaluate(async () => {
          document.getElementById("root").hidden = true;
          for (let frame = 0; frame < 4; frame++) await new Promise(requestAnimationFrame);
        });
        assert.equal(await page.locator(activeSection).count(), 0);
        await page.evaluate(() => { document.getElementById("root").hidden = false; });
        await expectSidebarLink(page, activeGuide, "/docs/faq");
        assert.equal(await page.locator(".sp-docs-sidebar").evaluate(panel => panel.scrollTop), before);
      }
    }

    const target = page.locator('a[href="#input-profiles"]');
    await target.click();
    await expectSidebarLink(page, activeSection, "#input-profiles");
    assert.equal(await target.evaluate(link => getComputedStyle(link, "::before").width), "2px");
    assert.equal(await page.locator(activeGuide).getAttribute("href"), "/docs/keyboard-shortcuts");
    const first = page.locator(".sp-doc-body h2").first();
    await first.evaluate(heading => heading.scrollIntoView({ block: "start", behavior: "instant" }));
    await expectSidebarLink(page, activeSection, "#" + await first.getAttribute("id"));
    assert.equal(new URL(page.url()).hash, "#input-profiles");

    await target.focus();
    await page.keyboard.press("Enter");
    await expectSidebarLink(page, activeSection, "#input-profiles");
    const guide = page.locator(".sp-docs-nav__link").first();
    await guide.focus();
    await page.setViewportSize({ width: 1040, height: 490 });
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    assert.ok(await guide.evaluate(link => link === document.activeElement &&
      link.getBoundingClientRect().top >= link.closest("aside").getBoundingClientRect().top - 1));

    await page.setViewportSize({ width: 390, height: 844 });
    // The URL already has this fragment. Wait for the responsive sidebar
    // to finish collapsing before a possible same-document navigation.
    await page.waitForFunction(() => {
      const groups = document.querySelectorAll(".sp-docs-sidebar details");
      return groups.length === 2 && [...groups].every((group) => !group.open);
    });
    await visit("/docs/keyboard-shortcuts#input-profiles");
    // Revisiting this hash keeps the same document. The browser can align the
    // heading before the media query closes the desktop sidebar groups.
    await page.waitForFunction(() => {
      const groups = document.querySelectorAll(".sp-docs-sidebar details");
      return groups.length === 2 && Array.from(groups).every(group => !group.open) &&
        Math.abs(document.getElementById("input-profiles").getBoundingClientRect().top - 84) < 2;
    }, undefined, { timeout: 5000 });
    assert.equal(await page.locator(".sp-docs-sidebar details[open]").count(), 0);
    await page.setViewportSize({ width: 1040, height: 540 });
    await visit("/docs/keyboard-shortcuts#input-profiles");
    await expectSidebarLink(page, activeSection, "#input-profiles");
  } finally {
    await browser.close();
    await server.close();
  }
});
