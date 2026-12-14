import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getPrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function decodeHash(hash: string): string {
  try {
    return decodeURIComponent(hash.replace(/^#/, ""));
  } catch {
    return hash.replace(/^#/, "");
  }
}

/** Wait for asynchronous article content as well as the route component. */
export function useHashScroll() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    const id = decodeHash(hash);
    const root = document.getElementById("root");
    const initialLoad = root?.hidden;
    let cancelled = false;
    let observer: MutationObserver | undefined;
    let frame = 0;
    let timeout = 0;
    const cleanup = () => {
      observer?.disconnect();
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
    const scroll = () => {
      // A direct link can resolve to the hidden prerender or to a mounted
      // card before the bootstrap reveals the live page. Neither can scroll.
      if (root?.hidden) return false;
      const target = document.getElementById(id);
      if (!target) return false;
      cleanup();
      const jump = () => target.scrollIntoView({ behavior: getPrefersReducedMotion() ? "auto" : "smooth", block: "start" });
      if (initialLoad && document.fonts.status === "loading") {
        // Font swaps can shift a heading by hundreds of pixels on long pages.
        // Do not pull the reader back if they scroll or navigate in the meantime.
        const startY = window.scrollY;
        void document.fonts.ready.then(() => {
          if (!cancelled && target.isConnected && window.scrollY === startY) jump();
        });
      } else {
        jump();
      }
      return true;
    };
    frame = window.requestAnimationFrame(() => {
      if (scroll()) return;
      observer = new MutationObserver(scroll);
      observer.observe(document.getElementById("sp-main") ?? document.body, { childList: true, subtree: true });
      if (root?.hidden) observer.observe(root, { attributes: true, attributeFilter: ["hidden"] });
      timeout = window.setTimeout(cleanup, 15_000);
    });
    return () => {
      cancelled = true;
      cleanup();
    };
  }, [pathname, hash]);
}
