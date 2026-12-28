// Source: OpenStudio frontend/src/components/speech/CueLane.tsx @ 9d99538bf0e789d3592ba425c0c1e1a375c70238
import type { LyricCue } from "./timing";
import { cueWindow } from "./timing";

export function CueLane({
  cues,
  cue,
  duration,
  estimated,
  name,
  select,
}: {
  cues: LyricCue[];
  cue: LyricCue;
  duration: number;
  estimated: boolean;
  name: (line: LyricCue) => string;
  select: (id: string) => void;
}) {
  return (
    <div className="scene-lane" role="group" aria-label="Neighboring lines">
      {cueWindow(cues, cue, duration).map(({ line, left, width, audio, overlaps, overrun }) => {
        const label = name(line) + " · " + line.start.toFixed(2) + "–" + line.end.toFixed(2) + " s";
        const warning = overlaps ? "Overlap" : overrun ? (estimated ? "Possible overlap" : "Take runs into this line") : "";
        return (
          <div key={line.id} className="lane-row">
            <button
              className={line === cue ? "current" : ""}
              style={{ left: left + "%", width: width + "%" }}
              aria-current={line === cue ? "true" : undefined}
              aria-label={label + (warning ? " · " + warning : "")}
              title={[label, warning, line.text].filter(Boolean).join(" · ")}
              onClick={() => select(line.id)}
            >
              {warning ? "↔ " : ""}
              {label}
            </button>
            {audio > 0 && (
              <i
                className={estimated ? "estimate" : ""}
                style={{
                  left: left + "%",
                  width: audio + "%",
                  background: audio > width + 1e-6 ? "#efad56" : "var(--green)",
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
