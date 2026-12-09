import { useEffect, useState } from "react";
import { getGithubRepoSnapshot, getGithubSnapshotCheckAt, getLastGithubSnapshot } from "@/lib/github";
import type { GithubRepoSnapshot } from "@/data/marketing";

export const watchGithubRepoSnapshot = (onSnapshot: (snapshot: GithubRepoSnapshot) => void) => {
  let active = true;
  let timer: ReturnType<typeof setTimeout>;
  const refresh = async () => {
    clearTimeout(timer);
    if (document.visibilityState === "hidden") return;
    try {
      const next = await getGithubRepoSnapshot();
      if (active) onSnapshot(next);
    } catch {
      // Keep showing the last validated collection during the retry cooldown.
    }
    clearTimeout(timer);
    if (active && !document.hidden) {
      timer = setTimeout(refresh, Math.max(0, getGithubSnapshotCheckAt() - Date.now()));
    }
  };
  void refresh();
  document.addEventListener("visibilitychange", refresh);
  return () => {
    active = false;
    clearTimeout(timer);
    document.removeEventListener("visibilitychange", refresh);
  };
};

export const useGithubRepoSnapshot = () => {
  const [snapshot, setSnapshot] = useState(getLastGithubSnapshot);
  useEffect(() => watchGithubRepoSnapshot(setSnapshot), []);
  return { snapshot };
};
