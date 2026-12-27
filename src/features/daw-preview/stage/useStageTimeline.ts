import { type RefObject, useEffect, useMemo, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { loadGsap } from "@/lib/animationRuntime";
import { scheduleAfterInitialLoad } from "@/lib/initialLoad";
import { isStageAllowed, registerStage, updateStageRatio, type StageEntry } from "./stageScheduler";

/** GSAP declares its namespace globally, so no runtime import is needed for the type. */
export type StageTimeline = gsap.core.Timeline;

/**
 * What a stage teaches the driver. Numeric values tween on a proxy the stage
 * owns, discrete ones flip with `tl.call()`, and `derive()` turns them into a
 * fresh state snapshot on every commit — so a whole loop is reproducible from
 * the timeline position alone.
 */
export interface StageTimelineSpec<TState> {
  /** Seconds for one loop pass; the timeline is padded to this length. */
  length: number;
  /** Rest frame shown while GSAP loads. */
  initial: () => TState;
  /** Frame for reduced motion or `enabled: false`. */
  static: () => TState;
  /**
   * Add the choreography to `tl` starting at `t0` and return `derive`, which
   * builds the state from whatever the tweens mutated.
   */
  build: (tl: StageTimeline, t0: number) => () => TState;
}

export interface StageTimelineOptions {
  /** Element whose visibility gates playback. */
  scope: RefObject<HTMLElement>;
  /** Explicitly disables playback and renders the static frame instead. */
  enabled?: boolean;
  /** Delay before the first beat, so the reveal has landed. */
  startDelay?: number;
  /** React commits per second while the timeline runs (PeakMeter redraws at 20). */
  fps?: number;
  /** Ranks the stage when more are visible than may play at once. */
  priority?: number;
}

/**
 * Drives one state snapshot from a looping GSAP timeline.
 *
 * GSAP is imported only after the initial load settles; the timeline pauses
 * while the stage is off screen, the tab is hidden, or the scheduler has
 * given its slot to a more visible stage. Reduced motion (or `enabled:
 * false`) skips GSAP entirely and returns the static frame.
 */
export const useStageTimeline = <TState,>(
  spec: StageTimelineSpec<TState>,
  { scope, enabled = true, startDelay = 0.8, fps = 30, priority = 0 }: StageTimelineOptions,
): TState => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const animate = enabled && !prefersReducedMotion;
  const initialFrame = useMemo(() => (animate ? spec.initial() : spec.static()), [animate, spec]);
  const [state, setState] = useState<TState>(() => initialFrame);

  useEffect(() => {
    if (!animate) {
      if (scope.current) scope.current.dataset.stagePlaying = "false";
      setState(() => initialFrame);
      return;
    }

    const element = scope.current;
    if (!element) return;

    let active = true;
    let timeline: StageTimeline | undefined;
    let derive: (() => TState) | undefined;
    let pageVisible = document.visibilityState !== "hidden";
    let lastCommit = 0;
    let settled = false;
    let loading = false;
    let unavailable = false;

    const commit = (force = false) => {
      if (!derive) return;
      const now = performance.now();
      if (!force && now - lastCommit < 1000 / fps) return;
      lastCommit = now;
      setState(derive());
    };

    const entry: StageEntry = {
      ratio: 0,
      priority,
      onAllowed: () => syncPlayback(),
    };

    const syncPlayback = () => {
      const shouldPlay = pageVisible && isStageAllowed(entry);
      const playing = String(shouldPlay && Boolean(timeline));
      if (element.dataset.stagePlaying !== playing) element.dataset.stagePlaying = playing;
      if (!timeline) {
        if (shouldPlay) prepareTimeline();
        return;
      }
      if (shouldPlay && timeline.paused()) timeline.play();
      else if (!shouldPlay && !timeline.paused()) timeline.pause();
    };

    function prepareTimeline() {
      if (!settled || loading || unavailable || !active) return;
      loading = true;
      void loadGsap().then(({ gsap }) => {
        loading = false;
        if (!active || !pageVisible || !isStageAllowed(entry)) return;
        const tl = gsap.timeline({
          repeat: -1,
          paused: true,
          defaults: { ease: "power2.inOut" },
          onUpdate: () => commit(),
          onRepeat: () => commit(true),
        });
        derive = spec.build(tl, startDelay);
        tl.set({}, {}, spec.length);
        timeline = tl;
        commit(true);
        syncPlayback();
      }).catch(() => {
        loading = false;
        unavailable = true;
        // Keep the complete rest frame if the optional animation download fails.
      });
    }

    const unregister = registerStage(entry);

    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              for (const visible of entries) {
                if (visible.target === element) updateStageRatio(entry, visible.isIntersecting ? Math.max(visible.intersectionRatio, 0.01) : 0);
              }
            },
            { threshold: [0, 0.05, 0.25, 0.5, 0.75, 1] },
          )
        : undefined;
    const onVisibility = () => {
      pageVisible = document.visibilityState !== "hidden";
      if (pageVisible && settled && observer) {
        // Ask for fresh geometry when returning from a hidden/background page.
        observer.unobserve(element);
        observer.observe(element);
      }
      syncPlayback();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const cancelSchedule = scheduleAfterInitialLoad(
      () => {
        settled = true;
        // Subscribing while the route/intro is hidden can leave a stale zero
        // intersection until another viewport change. Sample the revealed page.
        observer?.observe(element);
        // No observer: assume visible so the stage still runs.
        if (!observer) updateStageRatio(entry, 1);
        syncPlayback();
      },
      { delay: 400, timeout: 2000 },
    );

    return () => {
      active = false;
      cancelSchedule();
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      unregister();
      timeline?.kill();
      element.dataset.stagePlaying = "false";
    };
  }, [animate, scope, spec, startDelay, fps, priority, initialFrame]);

  return state;
};
