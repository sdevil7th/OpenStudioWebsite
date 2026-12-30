import type { GithubRepoSnapshot } from "../../shared/github-snapshot";

export const STATS_REFRESH_MS = 6 * 60 * 60_000;
const baseUrl = "https://raw.githubusercontent.com/sdevil7th/OpenStudioWebsite/public-github-stats/github";

type Collection = Pick<GithubRepoSnapshot, "fullName" | "fetchedAt">;

/** Separate payloads and deadlines keep release history off the summary routes. */
export function createGithubCache<T extends Collection>(
  kind: "repository" | "summary",
  fallback: T,
  parse: (value: unknown) => T,
) {
  const key = kind === "repository" ? "github-stats" : "github-summary";
  const storageKey = `openstudio.${key}.v1:${fallback.fullName}`;
  const validate = (value: unknown) => {
    const snapshot = parse(value);
    if (snapshot.fullName !== fallback.fullName) throw new Error("Unexpected GitHub repository.");
    return snapshot;
  };

  const readStored = () => {
    if (typeof window === "undefined") return null;
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) return null;
      const entry: unknown = JSON.parse(raw);
      if (!entry || typeof entry !== "object" || !("snapshot" in entry) || !("expiresAt" in entry)) return null;
      const { expiresAt } = entry;
      if (typeof expiresAt !== "number" || !Number.isSafeInteger(expiresAt) || expiresAt <= 0) return null;
      const snapshot = validate(entry.snapshot);
      if (Date.parse(snapshot.fetchedAt) < Date.parse(fallback.fetchedAt)) return null;
      // A clock change or corrupt deadline must never postpone a check beyond the TTL.
      return { snapshot, expiresAt: expiresAt <= Date.now() + STATS_REFRESH_MS ? expiresAt : 0 };
    } catch {
      return null;
    }
  };

  const cache = readStored() ?? { snapshot: fallback, expiresAt: 0 };
  let failures = 0;
  let request: Promise<T> = Promise.resolve(cache.snapshot);

  const refresh = async () => {
    try {
      const response = await fetch(`${baseUrl}/${kind}.json`, {
        signal: AbortSignal.timeout(8000),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`GitHub snapshot request failed with status ${response.status}`);
      const next = validate(await response.json());

      // Another tab can save a more recent collection during this request.
      const stored = readStored();
      if (stored && Date.parse(stored.snapshot.fetchedAt) > Date.parse(cache.snapshot.fetchedAt)) {
        cache.snapshot = stored.snapshot;
      }
      if (Date.parse(next.fetchedAt) >= Date.parse(cache.snapshot.fetchedAt)) cache.snapshot = next;
      failures = 0;
      cache.expiresAt = Date.now() + STATS_REFRESH_MS;
      if (typeof window !== "undefined") {
        try {
          window.localStorage.setItem(storageKey, JSON.stringify(cache));
        } catch {
          // Keep using the validated in-memory data if storage is unavailable.
        }
      }
      return cache.snapshot;
    } catch (error) {
      cache.expiresAt = Date.now() + Math.min(300_000, 30_000 * 2 ** Math.min(failures++, 4));
      throw error;
    }
  };

  const get = () => {
    if (Date.now() >= cache.expiresAt) {
      cache.expiresAt = Infinity;
      request = refresh();
    }
    return request;
  };

  const watch = (onSnapshot: (snapshot: T) => void) => {
    let active = true;
    let timer: ReturnType<typeof setTimeout>;
    const check = async () => {
      clearTimeout(timer);
      if (document.visibilityState === "hidden") return;
      try {
        const next = await get();
        if (active) onSnapshot(next);
      } catch {
        // Retain the last valid collection during backoff.
      }
      clearTimeout(timer);
      if (active && !document.hidden) timer = setTimeout(check, Math.max(0, cache.expiresAt - Date.now()));
    };
    void check();
    document.addEventListener("visibilitychange", check);
    return () => {
      active = false;
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", check);
    };
  };

  return { get, watch, current: () => cache.snapshot };
}
