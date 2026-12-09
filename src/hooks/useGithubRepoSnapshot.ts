import { useEffect, useState } from "react";
import { getGithubRepoSnapshot, getLastGithubSnapshot, STATS_REFRESH_MS } from "@/lib/github";

export const useGithubRepoSnapshot = () => {
  const [snapshot, setSnapshot] = useState(getLastGithubSnapshot);
  useEffect(() => {
    let active = true;
    const refresh = () => {
      if (document.visibilityState === "hidden") return;
      void getGithubRepoSnapshot().then(next => {
        if (active) setSnapshot(next);
      }).catch(() => { /* Keep the last verified values and their original timestamp. */ });
    };
    refresh();
    const interval = window.setInterval(refresh, STATS_REFRESH_MS);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      active = false;
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return { snapshot };
};
