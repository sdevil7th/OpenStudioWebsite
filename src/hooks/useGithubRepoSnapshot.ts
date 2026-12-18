import { useEffect, useState } from "react";
import { getLastGithubSnapshot, watchGithubRepoSnapshot } from "@/lib/github";

export const useGithubRepoSnapshot = () => {
  const [snapshot, setSnapshot] = useState(getLastGithubSnapshot);
  useEffect(() => watchGithubRepoSnapshot(setSnapshot), []);
  return { snapshot };
};
