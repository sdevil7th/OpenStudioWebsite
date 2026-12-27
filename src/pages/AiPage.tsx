import { AI_MODEL_CATALOG, AI_PREVIEW_MODELS, aiSetupDownloads } from "@/data/aiSetup";
import { AudioWaveform, Book, Cpu, Download, Mic, Music, Scissors, Sparkles, Wand2 } from "lucide-react";
import PageSeo from "@/components/PageSeo";
import { SITE_PATHS, blogPostPath, docPath } from "@/constants/routes";
import { LiveStage } from "@/features/daw-preview/stage/LiveStage";
import ArrangementStage from "@/features/daw-preview/stages/ArrangementStage";
import {
  ArrowLink,
  Cta,
  DownloadCta,
  Eyebrow,
  Frame,
  GradIcon,
  HonestCallout,
  Kicker,
  renderInline,
} from "@/components/ui/primitives";
import { useSpReveal } from "@/hooks/useSpReveal";

const AI_CARDS = [
  {
    icon: AudioWaveform,
    title: "Stem separation",
    copy: "BS-RoFormer SW splits a mixed track into vocals, drums, bass, guitar, piano, and other. Choose the parts you want on separate tracks.",
    to: "#stem-separation",
    label: "How separation works",
  },
  {
    icon: Sparkles,
    title: "Music generation",
    copy: "ACE-Step and Stable Audio 3 generate a clip from a prompt, create a variation of one you already have, continue it, or regenerate a selected range into a new result track.",
    to: "#generation",
    label: "The generation workflows",
  },
  {
    icon: Mic,
    title: "Speech & dubbing",
    copy: "In the development build, select one sentence on a recorded track and use it to narrate a video. Try the same demo in English, Hindi and Bengali.",
    to: docPath("speech-and-dubbing"),
    label: "Record a voice and dub a scene",
  },
];

const WORKFLOWS = [
  {
    icon: Music,
    title: "Text to music",
    copy: "Style prompt, optional lyrics, BPM, duration, key, seed. ACE-Step writes a WAV into the session.",
  },
  {
    icon: Wand2,
    title: "Create variation",
    copy: "Right-click a clip → **AI Generation**. A related version that keeps the source's identity.",
  },
  {
    icon: Scissors,
    title: "Inpaint selection",
    copy: "Make a time selection over a clip and regenerate just that range to match what is around it.",
  },
  {
    icon: Sparkles,
    title: "Continue clip",
    copy: "Generate a tail that follows on from the selected clip, with prompt and length controls.",
  },
];

const PRINCIPLES = [
  {
    number: "01",
    title: "Optional",
    copy: "Use the recorder, editor and mixer without downloading any generation or separation models.",
  },
  {
    number: "02",
    title: "Offline after setup",
    copy: "Once the model files are on disk, generation and separation run without a connection.",
  },
  {
    number: "03",
    title: "Check your hardware",
    copy: "Check the requirements for the model you choose. Some tools can use your CPU when a suitable GPU is unavailable. Try a short clip first.",
  },
];

const STATUS_COLOR = { good: "var(--sp-good)", warn: "var(--sp-warn)", plain: "var(--sp-mono-muted)" } as const;

function ModelTable({ models, label }: { models: typeof AI_MODEL_CATALOG | typeof AI_PREVIEW_MODELS; label: string }) {
  return (
    <div className="sp-card sp-card--tight sp-scroll-x" data-table="models">
      <table aria-label={label} className="sp-doc-table" data-layout="models">
        <thead>
          <tr>
            <th scope="col">Model</th>
            <th scope="col">Family</th>
            <th scope="col">What it does</th>
            <th scope="col">Setup and limits</th>
          </tr>
        </thead>
        <tbody>
          {models.map((row) => (
            <tr key={row.model}>
              <td>{row.model}</td>
              <td>{row.family}</td>
              <td>{row.does}</td>
              <td style={{ color: STATUS_COLOR[row.tone] }}>{row.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const AiPage = () => {
  useSpReveal();

  return (
    <>
      <PageSeo
        description="Separate instruments and generate songs locally. Preview voice cloning, video dubbing, translation and new models in the OpenStudio development build."
        path={SITE_PATHS.ai}
        title="Local AI Tools for Music, Stems & Speech | OpenStudio"
      />

      {/* Hero */}
      <div className="sp-container pt-[64px]" data-sp-reveal="hero">
        <Eyebrow icon={Cpu}>Optional download · Local · Offline after setup</Eyebrow>
        <h1 className="sp-h1 text-[clamp(38px,_4.4vw,_54px)]">
          AI that runs on your own machine, and only if you install it.
        </h1>
        <p className="sp-lede max-w-[680px]">
          Separate the drums from a recording or try a new arrangement without leaving your project.
          The development build also lets you turn a sentence you recorded into narration for a video.
        </p>
        <div className="flex items-center gap-[16px] flex-wrap">
          <Cta icon={Book} to={docPath("ai-runtime-setup")}>
            Set up the AI Tools
          </Cta>
          <Cta icon={Cpu} to={`${docPath("ai-runtime-setup")}#hardware`} variant="outline">
            Check your hardware
          </Cta>
        </div>
      </div>

      {/* Three cards */}
      <div className="sp-container pt-[40px]">
        <div className="sp-grid-3" data-sp-reveal="stagger">
          {AI_CARDS.map((card) => (
            <div key={card.title} className="sp-card p-[26px_26px_28px] flex flex-col gap-[10px]">
              <div>
                <GradIcon icon={card.icon} size={24} />
              </div>
              <div className="[font:700_21px/1.2_'Space_Grotesk',_sans-serif] tracking-[-0.02em]">{card.title}</div>
              <p className="sp-body text-[13.5px] leading-[1.62] flex-1">{card.copy}</p>
              <span>
                {card.to.startsWith("#") ? (
                  <ArrowLink href={card.to}>{card.label}</ArrowLink>
                ) : (
                  <ArrowLink to={card.to}>{card.label}</ArrowLink>
                )}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Principles — a light row, so the page keeps one continuous ground */}
      <div className="sp-container pt-[52px]">
        <Kicker>How it is built</Kicker>
        <div className="sp-grid-3 gap-[30px]" data-sp-reveal="stagger">
          {PRINCIPLES.map((principle) => (
            <div className="[border-top:1px_solid_var(--sp-hairline)] pt-[16px]" key={principle.number}>
              <div className="sp-mono text-[11px] leading-[1] mb-[10px] text-[var(--sp-accent)]">
                {principle.number}
              </div>
              <div className="[font:700_19px/1.25_'Space_Grotesk',_sans-serif] tracking-[-0.02em] mb-[8px]">
                {principle.title}
              </div>
              <p className="sp-body text-[13.5px]">{principle.copy}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stem separation */}
      <div className="sp-container pt-[64px]" id="stem-separation">
        <div className="sp-row min-[901px]:grid-cols-[1.1fr_.9fr]">
          <Frame reveal="media-left">
            <LiveStage
              component={ArrangementStage}
              alt="Separated stems as tracks in the arrangement"
              id="arrangement"
              variant="stems"
            />
          </Frame>
          <div data-sp-reveal="rise">
            <Kicker>Stem separation · BS-RoFormer SW</Kicker>
            <h2 className="sp-h2 text-[30px]">Separated parts arrive as tracks.</h2>
            <p className="sp-body max-w-[440px] mb-[14px]">
              Right-click an audio clip and choose <strong>Separate Stems</strong>. Add drums, bass and guitar to
              the project. Click <strong>S</strong> on Drums, then on Bass, to hear them together. Turn off both
              Solo buttons to bring the guitar back.
            </p>
            <ArrowLink to={`${docPath("ai-runtime-setup")}#workflows`}>Start a separation</ArrowLink>
          </div>
        </div>
      </div>

      {/* Generation */}
      <div className="sp-container pt-[64px]" id="generation">
        <div className="sp-row min-[901px]:grid-cols-[.9fr_1.1fr] items-start">
          <div data-sp-reveal="rise">
            <Kicker>Generation · ACE-Step · Stable Audio 3 · MiniMax Music 3</Kicker>
            <h2 className="sp-h2 text-[30px]">Generate, vary, and continue from the timeline.</h2>
            <p className="sp-body max-w-[440px] mb-[14px]">
              An AI track takes a prompt and optional lyrics and writes a fully decoded WAV into the session. Any
              existing audio clip can use variation, continuation or inpainting with a compatible model. Variation and
              inpainting create a new result track. Continuation generates a tail. MiniMax Music 3 adds Lyrics + Style
              and Song Sections.
            </p>
            <p className="sp-body max-w-[440px] mb-[16px]">
              These three models use Diffusers. In our ACE-Step benchmark that path came in almost three
              times faster than the equivalent ComfyUI graph.
            </p>
            <ArrowLink to={blogPostPath("ace-step-diffusers-almost-3x-faster")}>Read the benchmark</ArrowLink>
          </div>
          <div className="sp-grid-2 gap-[14px]" data-sp-reveal="stagger">
            {WORKFLOWS.map((workflow) => (
              <div key={workflow.title} className="sp-card sp-card--tight p-[18px_20px_20px]">
                <div className="mb-[10px]">
                  <GradIcon icon={workflow.icon} size={20} />
                </div>
                <div className="[font:700_15px/1.3_'Space_Grotesk',_sans-serif] tracking-[-0.01em] mb-[6px]">
                  {workflow.title}
                </div>
                <p className="sp-body text-[13px] leading-[1.6]">{renderInline(workflow.copy)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Models table */}
      <div className="sp-container pt-[52px]" data-sp-reveal="rise" id="models">
        <Kicker>Models</Kicker>
        <ModelTable models={AI_MODEL_CATALOG} label="Local models and setup" />
      </div>

      <div className="sp-container pt-[46px]" data-sp-reveal="rise" id="preview-models">
        <Kicker>Development preview</Kicker>
        <h2 className="sp-h2 text-[30px]">More tools for music and narration</h2>
        <p className="sp-body max-w-[680px] mb-[16px]">
          In the development build, click <strong>AI</strong> at the top right to open <strong>AI Tools Setup</strong>.
          You can also start from an editor. OpenStudio selects the model you need and waits for your approval.
          These additional options may be missing from your installed release.
        </p>
        <ModelTable models={AI_PREVIEW_MODELS} label="Models in development" />
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <ArrowLink to={`${docPath("speech-and-dubbing")}#voice-reference`}>Use a recording from your timeline</ArrowLink>
          <ArrowLink to={`${docPath("speech-and-dubbing")}#prepare-translation`}>Translate a line</ArrowLink>
          <ArrowLink to={`${docPath("ai-runtime-setup")}#hub-models`}>DeFormer, YuE2 and Qwen4</ArrowLink>
          <ArrowLink to={`${docPath("ai-runtime-setup")}#ace-music-flash`}>Set up ACE Music V1 Flash</ArrowLink>
        </div>
      </div>

      <div className="sp-container pt-[46px]" data-sp-reveal="rise">
        <HonestCallout>
          Model access and hardware requirements vary. Intel Macs can run the base app. The managed AI runtime
          for Mac requires Apple silicon. DeFormer and YuE2 require separate permission for commercial use.
        </HonestCallout>
      </div>

      <div className="sp-container mt-6">
        <div className="sp-grid-2 gap-[16px]" data-sp-reveal="stagger">
          {aiSetupDownloads.slice(1).map((setup) => (
            <section key={setup.title} className="sp-card sp-card--tight p-[22px_24px_24px]">
              <h2 className="[font:700_17px/1.3_'Space_Grotesk',_sans-serif] tracking-[-0.01em] mb-[10px]">
                {setup.title}
              </h2>
              <p className="sp-body text-[13.5px] leading-[1.62]">{setup.description}</p>
            </section>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="sp-container pt-[46px] pb-[62px] flex items-center gap-[16px] flex-wrap" data-sp-reveal="stagger">
        <DownloadCta />
        <Cta icon={Download} to={docPath("ai-runtime-setup")} variant="outline">
          Then install the AI Tools
        </Cta>
      </div>
    </>
  );
};

export default AiPage;
