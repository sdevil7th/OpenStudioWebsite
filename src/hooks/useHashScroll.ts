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
      // A native anchor jump is already complete with reduced motion. Replaying
      // it a frame later can undo a reader's scroll away from the destination.
      // Router links and delayed targets still need the explicit jump.
      if (!initialLoad && getPrefersReducedMotion() && target.matches(":target")) return true;
      const jump = () => {
        // Back can restore the previous URL before React cleans up the old
        // frame, observer or font callback. Only scroll to the live fragment.
        if (window.location.pathname !== pathname || decodeHash(window.location.hash) !== id) return;
        const behavior = getPrefersReducedMotion() ? "auto" : "smooth";
        // A rising card's painted position includes its entrance translation.
        // Use its final layout position when it is relative to the document.
        if (target.dataset.spReveal === "rise" && target.offsetParent === document.body) {
          const margin = parseFloat(getComputedStyle(target).scrollMarginTop);
          window.scrollTo({ top: target.offsetTop - margin, behavior });
        } else {
          target.scrollIntoView({ behavior, block: "start" });
        }
      };
      if (initialLoad) {
        // Firefox can report fonts ready until the newly visible page has
        // been laid out. Measure first so ready includes the fonts it needs.
        target.getBoundingClientRect();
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
