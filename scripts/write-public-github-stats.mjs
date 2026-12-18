import { writeFile } from "node:fs/promises";
import { fetchGithubRepoSnapshot } from "../shared/github-api.ts";
import { parseGithubRepoSnapshot, parseGithubRepoSummary } from "../shared/github-snapshot.ts";

const destination = process.argv[2];
if (!destination) throw new Error("Pass the destination JSON path.");
const snapshot = parseGithubRepoSnapshot(await fetchGithubRepoSnapshot(process.env.GITHUB_TOKEN));
if (!snapshot.latestRelease || !snapshot.releases?.length) throw new Error("Incomplete release history.");
await writeFile(destination, JSON.stringify(snapshot) + "\n");
if (process.argv[3]) await writeFile(process.argv[3], JSON.stringify(parseGithubRepoSummary(snapshot)) + "\n");
