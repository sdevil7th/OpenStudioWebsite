import { useEffect, useState } from "react";
import { generatedGithubSummary } from "@/data/generatedGithubSummary";
import { createGithubCache } from "@/lib/githubCache";
import { parseGithubRepoSummary } from "../../shared/github-snapshot";

const summary = createGithubCache("summary", generatedGithubSummary, parseGithubRepoSummary);

export const useGithubSummary = () => {
  const [snapshot, setSnapshot] = useState(summary.current);
  useEffect(() => summary.watch(setSnapshot), []);
  return snapshot;
};
