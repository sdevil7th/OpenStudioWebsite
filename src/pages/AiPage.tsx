import { AI_MODEL_CATALOG, aiSetupDownloads } from "@/data/aiSetup";
import { AudioWaveform, Book, Cpu, Download, Mic, Music, Scissors, Sparkles, Wand2 } from "lucide-react";
import PageSeo from "@/components/PageSeo";
import { SITE_PATHS, blogPostPath, docPath } from "@/constants/routes";
import { LiveStage } from "@/features/daw-preview/stage/LiveStage";
import SpeechStage from "@/features/daw-preview/stages/SpeechStage";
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
    icon: Mic,
    title: "Voice cloning & dubbing",
    copy: "Use a sentence from your mic track to read a new script. Compare takes, translate a line and fit it to your video.",
    to: "#speech-and-dubbing",
    label: "From recording to dub",
  },
  {
    icon: AudioWaveform,
    title: "Stem separation",
    copy: "Separate six parts with BS-RoFormer SW or choose from twelve instrument groups with DeFormer. Put each part on its own track.",
    to: "#stem-separation",
    label: "How separation works",
  },
  {
    icon: Sparkles,
    title: "Music generation",
    copy: "Write a song from lyrics and a style, extend a clip or replace a few bars. Choose a model to suit the job.",
    to: "#generation",
    label: "The generation workflows",
  },
];

const SPEECH_WORKFLOWS = [
  {
    title: "1. Clone your voice",
    copy: "Right-click a recorded clip and choose **Use as voice reference**. Listen to 3–15 seconds of clear speech, confirm permission and save the voice. Only use your voice or a recording the speaker has agreed you can use.",
    anchor: "voice-reference",
    link: "Choose a sentence on a track",
  },
  {
    title: "2. Generate speech",
    copy: "Choose **Insert → Text to Speech**. For English, select Qwen3-TTS and your saved voice. Type a line and click **Generate speech**. Like the take? Choose **Insert at playhead**.",
    anchor: "first-reading",
    link: "Try a reading",
  },
  {
    title: "3. Dub a video",
    copy: "Open **View → Speech & Voices → Dub to picture**. Import subtitles or add a timed line. Review a translation, then use IndicF5 for Hindi or Bengali. Approve each take and choose **Insert scene** to add the dub on a new track.",
    anchor: "dub-to-picture",
    link: "Match a line to the video",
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
    copy: "Record, edit and mix without downloading a model. Try a stock voice if you prefer to start without a recording.",
  },
  {
    number: "02",
    title: "Offline after setup",
    copy: "Once setup is complete, voice cloning, speech generation, translation and stem separation run locally.",
  },
  {
    number: "03",
    title: "Check your hardware",
    copy: "Check the requirements for the model you choose. Some tools can use your CPU when a suitable GPU is unavailable. Try a short clip first.",
  },
];

const STATUS_COLOR = { good: "var(--sp-good)", warn: "var(--sp-warn)", plain: "var(--sp-mono-muted)" } as const;

function ModelTable({ models, label }: { models: typeof AI_MODEL_CATALOG; label: string }) {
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
        description="Clone your voice, generate speech, translate dialogue and dub videos locally. Separate instruments or create music with optional models in OpenStudio."
        path={SITE_PATHS.ai}
        title="Local AI Tools for Voice Cloning, Dubbing & Music | OpenStudio"
      />

      {/* Hero */}
      <div className="sp-container pt-[64px]" data-sp-reveal="hero">
        <Eyebrow icon={Cpu}>Optional download · Local · Offline after setup</Eyebrow>
        <h1 className="sp-h1 text-[clamp(38px,_4.4vw,_54px)]">
          AI that runs on your own machine, and only if you install it.
        </h1>
        <p className="sp-lede max-w-[680px]">
          Turn a screen recording into a narrated video. Hear just the drums and bass from a song.
          Try a different backing track. Choose the tools you need and keep your audio on your computer.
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
        <div className="sp-grid-3 min-[641px]:max-[1000px]:[&>*:last-child]:col-span-2" data-sp-reveal="stagger">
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

      <section className="sp-container pt-[64px]" id="speech-and-dubbing">
        <div className="sp-row min-[901px]:grid-cols-[.9fr_1.1fr]">
          <div data-sp-reveal="rise">
            <Kicker>Voice cloning · Speech generation · Dubbing</Kicker>
            <h2 className="sp-h2 text-[30px]">Change the words. Keep your voice.</h2>
            <p className="sp-body max-w-[460px] mb-[14px]">
              Our first script said “Click Solo.” The button on screen just said “S.” We typed
              “Click the S button on the Drums track” and generated just that sentence.
            </p>
            <p className="sp-body max-w-[460px] mb-[16px]">
              A 4.46-second clip from the mic track guided the English, Hindi and Bengali versions. We checked each translation,
              listened to the new line against the video and kept each language on a separate track.
            </p>
            <ArrowLink to={blogPostPath("making-our-demo-in-openstudio")}>How we made our demo in three languages</ArrowLink>
          </div>
          <Frame reveal="media-right">
            <LiveStage component={SpeechStage} id="speech" alt="A mic recording guides a Hindi dub placed at the start of a video." />
          </Frame>
        </div>
        <div className="sp-grid-3 mt-[30px] min-[641px]:max-[1000px]:[&>*:last-child]:col-span-2" data-sp-reveal="stagger">
          {SPEECH_WORKFLOWS.map(({ title, copy, anchor, link }) => (
            <div key={anchor} className="sp-card sp-card--tight flex flex-col gap-3 p-[22px_24px_24px]">
              <h3 className="[font:700_18px/1.2_'Space_Grotesk',_sans-serif] tracking-[-0.02em]">{title}</h3>
              <p className="sp-body text-[13.5px] flex-1">{renderInline(copy)}</p>
              <span><ArrowLink to={docPath("speech-and-dubbing") + "#" + anchor}>{link}</ArrowLink></span>
            </div>
          ))}
        </div>
      </section>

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
            <Kicker>Stem separation · BS-RoFormer SW · DeFormer</Kicker>
            <h2 className="sp-h2 text-[30px]">Separated parts arrive as tracks.</h2>
            <p className="sp-body max-w-[440px] mb-[14px]">
              Right-click a clip and choose <strong>Separate Stems</strong>. Choose BS-RoFormer SW, then add drums, bass and guitar to the project. Click <strong>S</strong> on Drums, then on Bass, to hear them together. Turn off both
              Solo buttons to bring the guitar back. DeFormer can split acoustic and electric guitar. Solo its results to hear them without the original mix.
            </p>
            <ArrowLink to={`${docPath("ai-runtime-setup")}#workflows`}>Start a separation</ArrowLink>
          </div>
        </div>
      </div>

      {/* Generation */}
      <div className="sp-container pt-[64px]" id="generation">
        <div className="sp-row min-[901px]:grid-cols-[.9fr_1.1fr] items-start">
          <div data-sp-reveal="rise">
            <Kicker>Music generation</Kicker>
            <h2 className="sp-h2 text-[30px]">Generate, vary, and continue from the timeline.</h2>
            <p className="sp-body max-w-[440px] mb-[14px]">
              Write a short description on an AI track and listen to the result in your session. Keep a take, ask for a variation on another track or replace just a few bars. For a song with verses and a chorus, try Song Sections in MiniMax Music 3.
            </p>
            <p className="sp-body max-w-[440px] mb-[16px]">
              For vocals, try lyrics and a style with YuE2 or ACE Music V1 Flash. Qwen4 can help draft the words.
              For a variation or a longer ending, use ACE-Step or Stable Audio 3.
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
        <Kicker>AI Tools Setup</Kicker>
        <h2 className="sp-h2 text-[30px]" id="preview-models">Choose a model for your project</h2>
        <p className="sp-body max-w-[680px] mb-[16px]">
          Click <strong>AI</strong> at the top right of OpenStudio. Check <strong>This computer</strong> for
          hardware and disk space, then choose a model and review its terms. If you start from an editor,
          the same window opens with the model selected. Downloads wait for your approval.
        </p>
        <ModelTable models={AI_MODEL_CATALOG} label="Local models and setup" />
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
