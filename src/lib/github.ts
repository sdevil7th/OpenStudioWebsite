import { generatedGithubSnapshot } from "@/data/generatedGithubSnapshot";
import { parseGithubRepoSnapshot } from "../../shared/github-snapshot";
import { createGithubCache } from "./githubCache";

export { STATS_REFRESH_MS } from "./githubCache";
export const githubFallbackSnapshot = generatedGithubSnapshot;

export const {
  get: getGithubRepoSnapshot,
  current: getLastGithubSnapshot,
  watch: watchGithubRepoSnapshot,
} = createGithubCache("repository", generatedGithubSnapshot, (value) => {
  const snapshot = parseGithubRepoSnapshot(value);
  if (!snapshot.releases || snapshot.releaseCount === undefined) throw new Error("Incomplete GitHub release history.");
  return snapshot;
});
