// Pull just the DAW's cue renderer from the adjacent checkout. No native bridge or voice data.
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const revision = "9d99538bf0e789d3592ba425c0c1e1a375c70238";
const root = new URL("../src/features/daw-preview/vendor/speech/", import.meta.url);
const app = fileURLToPath(new URL("../../OpenStudio/", import.meta.url));
mkdirSync(root, { recursive: true });
function source(name) {
  const path = "frontend/src/components/speech/" + name;
  const text = execFileSync("git", ["-C", app, "show", revision + ":" + path], { encoding: "utf8" });
  return "// Source: OpenStudio " + path + " @ " + revision + "\n" + text;
}
const typeImport = 'import type { LyricCue } from "../../utils/productionDocument";';
const lane = source("CueLane.tsx");
const timing = source("timing.ts");
if (![lane, timing].every((body) => body.includes(typeImport)) || !timing.includes("export function cueWindow(")) {
  throw new Error("Review speech component dependencies before updating the website copy.");
}
writeFileSync(new URL("CueLane.tsx", root), lane.replace(typeImport, 'import type { LyricCue } from "./timing";'));
writeFileSync(new URL("timing.ts", root), timing.split(typeImport)[0] +
  "export interface LyricCue { id: string; start: number; end: number; text: string }\n\n" +
  timing.slice(timing.indexOf("export function cueWindow(")));
