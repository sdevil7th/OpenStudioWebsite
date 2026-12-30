import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const vendorScript = read("scripts/vendor-openstudio-ui.mjs");
const speechSha = read("scripts/vendor-speech-lane.mjs").match(/revision = "([0-9a-f]{40})"/);
const shaMatch = vendorScript.match(/OPENSTUDIO_SHA = "([0-9a-f]{40})"/);

const walk = (base, prefix = "") =>
  readdirSync(base).flatMap((name) => {
    const full = new URL(name, base);
    return statSync(full).isDirectory() ? walk(new URL(`${name}/`, base), `${prefix}${name}/`) : [`${prefix}${name}`];
  });

const dawDir = new URL("../src/features/daw-preview/", import.meta.url);
const vendorDir = new URL("vendor/", dawDir);
const stagesDir = new URL("stages/", dawDir);

/** Files written by hand next to the vendored ones (stubs, docs). */
const HAND_WRITTEN = new Set(["README.md", "nativeBridgeTypes.ts", "parameterWheel.ts", "namCaptureType.ts", "namRackMixerTypes.ts"]);

test("vendor script pins a full OpenStudio commit", () => {
  assert.ok(speechSha, "speech renderer must pin a 40-char commit");
  assert.ok(shaMatch, "OPENSTUDIO_SHA must be a 40-char commit");
});

test("every vendored OpenStudio file carries its source header at the pinned commit", () => {
  const files = walk(vendorDir).filter((name) => !HAND_WRITTEN.has(name.split("/").pop()));
  assert.ok(files.length >= 8, `expected vendored files, found ${files.length}`);
  for (const name of files) {
    const text = readFileSync(new URL(name, vendorDir), "utf8");
    assert.match(text.slice(0, 400), new RegExp(`Source: OpenStudio frontend/src/.* @ ${name.startsWith("speech/") ? speechSha[1] : shaMatch[1]}`), name);
  }
});

test("no DAW code reaches back into the OpenStudio store, bridge, or Konva", () => {
  // Every Lite fork, every stage, every vendored module — discovered, not listed.
  const sources = walk(dawDir).filter((name) => /\.(ts|tsx)$/.test(name));
  assert.ok(sources.length >= 12, `expected DAW sources, found ${sources.length}`);
  for (const name of sources) {
    const text = readFileSync(new URL(name, dawDir), "utf8");
    assert.doesNotMatch(text, /from "[^"]*(useDAWStore|NativeBridge|\/store\/|zustand|react-konva|classnames)"/, name);
    assert.doesNotMatch(text, /import\.meta\.glob/, name);
  }
});

test("prerendered waveform paths preserve every original point without cumulative drift", async () => {
  const vite = await createServer({ logLevel: "silent", server: { middlewareMode: true } });
  try {
    const { audioPeaks, waveformPolygon, compactWaveformPath } = await vite.ssrLoadModule("/src/features/daw-preview/clipArt.ts");
    assert.equal(compactWaveformPath(" "), "");
    const peaks = audioPeaks("vocal", 17, 1200, 100, 12, 120);
    for (const channel of [0, 1]) {
      const points = waveformPolygon(peaks, channel, 18, 10);
      const path = compactWaveformPath(points);
      const expected = points.split(" ").map(pair => pair.split(",").map(Number).map(Math.fround));
      const actual = [];
      let x = 0;
      let y = 0;
      for (const [, command, a, b] of path.matchAll(/([MLl])(-?[\d.]+),(-?[\d.]+)/g)) {
        x = command === "l" ? x + Number(a) : Number(a);
        y = command === "l" ? Math.fround(y + Math.fround(Number(b))) : Math.fround(Number(b));
        actual.push([x, y]);
      }
      assert.ok(path.endsWith("z"));
      assert.deepEqual(actual, expected);
      assert.ok(path.length < points.length);
    }
  } finally {
    await vite.close();
  }
});

test("knob atlases are vendored, downscaled, and referenced by public path", () => {
  const assets = read("src/features/daw-preview/vendor/NAMRackControlAssets.ts");
  for (const variant of ["black", "metal", "cream"]) {
    const path = `public/assets/openstudio/nam/controls/knob-${variant}-atlas.webp`;
    assert.ok(existsSync(new URL(`../${path}`, import.meta.url)), `${path} missing`);
    const size = statSync(new URL(`../${path}`, import.meta.url)).size;
    assert.ok(size < 400_000, `${path} is ${size} bytes; expected the 96 px downscale`);
    assert.ok(assets.includes(`"/assets/openstudio/nam/controls/knob-${variant}-atlas.webp"`), `${variant} public path`);
  }
  assert.doesNotMatch(assets, /import\.meta\.url/);
});

test("NAM design artwork is vendored, downscaled, and served from public/", () => {
  const designDir = new URL("../public/assets/openstudio/nam/design/", import.meta.url);
  if (!existsSync(designDir)) return;
  const sizeOf = (name) => statSync(new URL(name, designDir)).size;
  const bodies = readdirSync(new URL("bodies/", designDir));
  const controls = readdirSync(new URL("controls/", designDir));
  assert.ok(bodies.length >= 20 && controls.length >= 20, "expected the design bodies and controls");
  let total = 0;
  for (const name of bodies) {
    const size = sizeOf(`bodies/${name}`);
    total += size;
    assert.ok(size < 260_000, `bodies/${name} is ${size} bytes; expected the downscale`);
  }
  assert.ok(total < 2_400_000, `bodies total ${total} bytes over budget`);
  for (const name of controls) assert.ok(sizeOf(`controls/${name}`) < 32_000, `controls/${name} over budget`);
  const assets = read("src/features/daw-preview/vendor/NAMDesignAssets.ts");
  assert.doesNotMatch(assets, /import\.meta/);
  assert.match(assets, /\/assets\/openstudio\/nam\/design\//);
  assert.match(read("src/features/daw-preview/vendor/NAMRackDesignPort.tsx"), /"\/assets\/openstudio\/nam\/rack-studio-backdrop-v2\.webp"/);
});

test("Tailwind exposes the OpenStudio daw-* and meter-* tokens", () => {
  const config = read("tailwind.config.ts");
  for (const token of ['dark: "#121212"', 'accent: "#0078d4"', '"text-muted": "#888888"', 'green: "#4caf50"', 'bg: "#0a0a0a"']) {
    assert.ok(config.includes(token), token);
  }
});

test("the hero renders its own rest frame without a screenshot substitution", () => {
  const home = read("src/pages/HomePage.tsx");
  assert.match(home, /import LiveSession from "@\/features\/daw-preview\/LiveSession"/);
  assert.doesNotMatch(home, /heroReady|SHOTS\.heroTimeline/);
  assert.match(home, /<Frame hero[^>]*reveal="rise">/);
  const primitives = read("src/components/ui/primitives.tsx");
  assert.match(primitives, /sp-frame__live/);
});

test("the stage driver respects reduced motion, pauses off-screen, and loads GSAP late", () => {
  const driver = read("src/features/daw-preview/stage/useStageTimeline.ts");
  assert.match(driver, /usePrefersReducedMotion/);
  assert.match(driver, /spec\.static\(\)/);
  assert.match(driver, /IntersectionObserver/);
  assert.match(driver, /visibilitychange/);
  assert.match(driver, /loadGsap\(\)/);
  assert.match(driver, /scheduleAfterInitialLoad/);
  assert.match(driver, /registerStage/);
  assert.match(read("src/features/daw-preview/useSessionTimeline.ts"), /from "\.\/stage\/useStageTimeline"/);
  assert.match(read("src/features/daw-preview/stage/StageFrame.tsx"), /daw-session--showcase/);
  assert.match(read("src/styles/daw.css"), /\.daw-session--showcase \.daw-session__stage \{\s*pointer-events: none;/);
});

test("every stage is a default export backed by a script that exports its SPEC", () => {
  if (!existsSync(stagesDir)) return;
  const stages = readdirSync(stagesDir).filter((name) => /Stage\.tsx$/.test(name));
  for (const name of stages) {
    const text = readFileSync(new URL(name, stagesDir), "utf8");
    assert.match(text, /export default /, `${name} must default-export for its owning pages`);
    assert.match(text, /useStageTimeline|useSessionTimeline/, `${name} must run on the shared driver`);
    assert.match(text, /<StageFrame/, `${name} must render inside StageFrame`);
    const script = name.replace(/Stage\.tsx$/, (m) => m.replace("Stage.tsx", "Script.ts"));
    const scriptName = script.charAt(0).toLowerCase() + script.slice(1);
    assert.ok(existsSync(new URL(scriptName, stagesDir)), `${scriptName} missing for ${name}`);
    assert.match(readFileSync(new URL(scriptName, stagesDir), "utf8"), /export const SPEC/, `${scriptName} must export SPEC`);
  }
});

test("LiveStage owns no bitmap fallback or eager renderer barrel", () => {
  const path = "src/features/daw-preview/stage/LiveStage.tsx";
  if (!existsSync(new URL(`../${path}`, import.meta.url))) return;
  const live = read(path);
  assert.match(live, /component: Stage/);
  assert.doesNotMatch(live, /ResponsiveImage|poster:|STAGE_LOADERS/);
  assert.match(live, /import type .*stages/);
});
