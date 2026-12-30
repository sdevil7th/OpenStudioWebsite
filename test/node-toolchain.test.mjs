import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { parse } from "smol-toml";

test("CI, release publishing, statistics and Netlify use the project Node version", async () => {
  const read = path => readFile(new URL("../" + path, import.meta.url), "utf8");
  const version = (await read(".nvmrc")).trim();
  assert.match(version, /^\d+\.\d+\.\d+$/);
  assert.equal(parse(await read("netlify.toml")).build.environment.NODE_VERSION, version);
  for (const workflow of ["ci", "publish-release-surfaces", "public-github-stats"]) {
    const yaml = await read(".github/workflows/" + workflow + ".yml");
    assert.match(yaml, /^\s*node-version-file:\s+\.nvmrc\s*$/m, workflow);
    assert.doesNotMatch(yaml, /^\s*node-version:/m, workflow);
  }
});
