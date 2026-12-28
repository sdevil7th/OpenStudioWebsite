import type { StageTimelineSpec } from "../stage/useStageTimeline";

// Derive every frame from one clock so pausing, repeating and returning to the
// tab never carry a take or a playhead position over from the previous pass.
export const SPEC: StageTimelineSpec<number> = {
  length: 13,
  initial: () => 10.6,
  static: () => 10.6,
  build: (tl, start) => {
    const clock = { seconds: 0 };
    tl.to(clock, { seconds: 12.6, duration: 12.6, ease: "none" }, start);
    return () => clock.seconds;
  },
};
