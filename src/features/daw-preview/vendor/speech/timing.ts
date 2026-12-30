// Source: OpenStudio frontend/src/components/speech/timing.ts @ 9d99538bf0e789d3592ba425c0c1e1a375c70238
export interface LyricCue { id: string; start: number; end: number; text: string }

export function cueWindow(cues: LyricCue[], cue: LyricCue, reading: number) {
  const index = cues.indexOf(cue);
  const lines = cues.slice(Math.max(0, index - 1), index + 2);
  const span = Math.max(0.01, cue.end - cue.start, reading);
  const start = Math.max(0, cue.start - span * 0.5);
  const end = cue.start + span * 1.5;
  const percent = (t: number) => (100 * (t - start)) / (end - start);
  return lines
    .filter((line) => line.end > start && line.start < end)
    .map((line) => {
      const left = Math.max(0, percent(line.start));
      const right = Math.min(100, percent(line.end));
      return {
        line,
        left,
        width: right - left,
        audio: line === cue ? percent(line.start + reading) - left : 0,
        overlaps: line !== cue && line.end > cue.start && line.start < cue.end,
        overrun: line !== cue && line.start >= cue.end && line.start < cue.start + reading - 1e-7,
      };
    });
}
