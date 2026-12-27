import { parseGithubRepoSnapshot, parseGithubRepoSummary } from "./github-snapshot";

const published = "https://raw.githubusercontent.com/sdevil7th/OpenStudioWebsite/public-github-stats/github";

/** Select one verified refresh source per build. Never send the collector's GitHub token here. */
export async function selectGithubStatsSource(fullName: string, request: typeof fetch = fetch) {
  try {
    const signal = AbortSignal.timeout(5000);
    const read = async (name: "summary" | "repository") => {
      const response = await request(`${published}/${name}.json`, { signal, redirect: "error" });
      if (!response.ok) throw new Error(`${name}.json returned HTTP ${response.status}`);
      return response.json();
    };
    const [summary, history] = await Promise.all([
      read("summary").then(value => parseGithubRepoSummary(value)),
      read("repository").then(value => parseGithubRepoSnapshot(value)),
    ]);
    if (summary.fullName !== fullName || history.fullName !== fullName)
      throw new Error("Unexpected repository in the public GitHub statistics");
    if (!history.releases?.length || history.releaseCount === undefined || !history.latestRelease)
      throw new Error("Incomplete public GitHub release history");
    return { baseUrl: published };
  } catch (error) {
    // The website already publishes its own validated files at these paths.
    return { baseUrl: "/github", warning: error instanceof Error ? error.message : String(error) };
  }
}
