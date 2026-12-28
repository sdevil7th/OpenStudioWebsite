import { useRef } from "react";
import { Check, Mic, AudioWaveform } from "lucide-react";
import { ArrangementLanes, type LaneDef } from "../ArrangementLanes";
import { StageFrame } from "../stage/StageFrame";
import type { StageProps } from "../stage/LiveStage";
import { useStageTimeline } from "../stage/useStageTimeline";
import { CueLane } from "../vendor/speech/CueLane";
import { SPEC } from "./speechScript";
import "./speechStage.css";

const source = "Let’s bring in a video, record a line, and compare two takes.";
const original = "Click the S button on the Drums track.";
const translated = "ड्रम्स ट्रैक पर एस बटन दबाइए।";
const cue = { id: "drums", start: 0, end: 4.5, text: translated };
const takeLength = 3.6;
const label = "A recorded sentence becomes a saved voice. A new line is translated into Hindi, generated, approved and placed on a separate track.";
const steps = [
  ["Timeline selection", "4.46 s", "Use as voice reference…"],
  ["My own voice", "Permission confirmed", "Save voice"],
  ["English", "M2M100  ·  Hindi", "Draft translation"],
  ["Hindi", "Translation reviewed", "Create translated cue alternative"],
  ["Hindi", "IndicF5  ·  My voice", "Generate speech"],
  ["Hindi", "Take 1", "Approve & next"],
  ["Hindi", "Approved", "Insert scene"],
  ["Hindi", "Take 1", "On timeline"],
] as const;

export default function SpeechStage({ priority, className }: StageProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const t = useStageTimeline(SPEC, { scope: outerRef, priority, startDelay: 0.3, fps: 20 });
  const step = [1.6, 3, 4.7, 6.3, 7.8, 8.9, 10].filter((end) => end <= t).length;
  const [language, detail, action] = steps[step];
  const reference = step < 2;
  const onTrack = step === 7;
  const playing = onTrack || step === 0;
  const time = onTrack ? t - 10 : step === 0 ? t : 0;
  const lanes: LaneDef[] = [
    { name: "Mic", color: "#7e95fa", muted: !reference, level: step === 0 ? 0.48 : 0,
      clips: [{ start: 0, duration: 4.46, label: "Mic · Take 1", kind: "audio", profile: "vocal", seed: 1 }] },
    { name: "Hindi", color: "#44d8af", level: onTrack ? 0.6 : 0,
      clips: onTrack ? [{ start: cue.start, duration: takeLength, label: "Dub · Hindi", kind: "audio", profile: "vocal", seed: 24 }] : [] },
  ];
  return (
    <StageFrame outerRef={outerRef} width={640} height={360} label={label} className={className}
      data={{ step, transport: playing ? "playing" : "stopped" }}>
      <ArrangementLanes lanes={lanes} width={640} laneHeight={50} time={time}
        sessionLength={6} tempo={120} timeSignature={{ numerator: 4, denominator: 4 }}
        selectedTrack={onTrack ? 1 : 0} loop={false} loopRange={[0, 0]}
        transport={playing ? "playing" : "stopped"} />
      <div className="speech-stage">
        <div className="flex items-center gap-2.5">
          <Mic size={19} color="#78acff" />
          <strong>Speech &amp; Voices</strong>
          <span className="ml-auto text-[#9ec4ff]">{reference ? "Add my voice" : "Dub to picture"}</span>
        </div>
        <div className="flex items-center justify-between text-[16px]">
          <span>{language}</span>
          <span className="text-[#aebaca]">{detail}</span>
        </div>
        <div key={reference ? "ref" : step === 2 ? "en" : "hi"} className="speech-stage__line" lang={step >= 3 ? "hi" : "en"}>
          {reference ? source : step === 2 ? original : translated}
        </div>
        <div className="flex items-center gap-4">
          {step >= 4 ? (
            <CueLane cues={[cue]} cue={cue} name={() => "Hindi"} select={() => undefined}
              duration={step < 5 ? 0 : takeLength} estimated={false} />
          ) : (
            <div className="flex items-center gap-2 text-[15px] text-[#aebaca]">
              <AudioWaveform size={20} />
              {reference ? "Voice reference" : "English → Hindi"}
            </div>
          )}
          <span key={action} className="speech-stage__action" data-complete={onTrack}>
            {onTrack ? <Check size={18} /> : null}{action}
          </span>
        </div>
      </div>
    </StageFrame>
  );
}
