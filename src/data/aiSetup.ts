// Shared guidance for the desktop release shipping with the website rebrand.
export const aiSetupIntro =
  "Choose the tool you need in AI Tools Setup. OpenStudio checks your computer and shows what it will download before you install anything. NAM Rack works independently.";

export const aiSetupDownloads = [
  {
    title: "BS-RoFormer SW and ACE-Step",
    description:
      "Install stem separation or ACE-Step music generation from AI Tools. Setup downloads the files for the feature you choose.",
  },
  {
    title: "Stable Audio 3 Medium",
    description:
      "Request access on Hugging Face and accept the Stability AI and Gemma licenses. Choose Download and Set Up in the app. Use a read token from your approved account or an existing Hugging Face login. Allow time and disk space for conversion. You can also import a local model folder.",
  },
  {
    title: "MiniMax Music 3",
    description:
      "Review the model license and choose Download and Set Up. The app downloads the required Diffusers components from Hugging Face. A token is optional for this public model. You can also import a local model folder. Moving work to the CPU uses more system memory and can take longer.",
  },
];

export const aiSetupNetworkNote =
  "Downloads require internet access. Some providers also require an account or license acceptance. After setup and validation, OpenStudio runs these models locally. Your audio, prompts and lyrics stay on your computer. Available models and acceleration depend on your app version and hardware.";

interface AiModelSummary {
  model: string;
  family: string;
  does: string;
  status: string;
  tone: "good" | "warn" | "plain";
}

/** Shared by marketing and documentation. Keep unshipped models in the preview below. */
export const AI_MODEL_CATALOG = [
  { model: "BS-RoFormer SW", family: "Stem separation", does: "Split a mix into six parts on separate tracks", status: "Guided setup", tone: "good" },
  { model: "ACE-Step", family: "Music generation", does: "Create music from a prompt or lyrics, vary audio, replace a passage or extend a clip", status: "Guided setup · Diffusers", tone: "good" },
  { model: "Stable Audio 3 Medium", family: "Music generation", does: "Create audio from a prompt, vary it, replace a passage or extend a clip", status: "Guided setup · Diffusers", tone: "good" },
  { model: "MiniMax Music 3", family: "Music generation", does: "Write a song from lyrics and style, or arrange it in sections", status: "Guided setup · Diffusers", tone: "good" },
  { model: "Basic Pitch", family: "Analysis", does: "Turn audio into MIDI notes", status: "Bundled model · Windows and Linux builds with ONNX Runtime", tone: "plain" },
] satisfies AiModelSummary[];

export const AI_PREVIEW_MODELS = [
  { model: "DeFormer", family: "Stem separation", does: "Choose from 12 groups, including acoustic and electric guitar", status: "CC BY-NC 4.0 · Noncommercial use only", tone: "warn" },
  { model: "ACE Music V1 Flash", family: "Music generation", does: "Generate an instrumental or a song with vocals and an optional score", status: "Local service · Review license and use policy", tone: "plain" },
  { model: "YuE2", family: "Music generation", does: "Preview a song from a style, with optional lyrics or a score", status: "CC BY-NC 4.0 · Noncommercial use only", tone: "warn" },
  { model: "Stock voices", family: "Speech & voices", does: "Read a line with Studio A or Studio B", status: "eSpeak NG · No voice sample needed", tone: "plain" },
  { model: "Qwen3-TTS", family: "Speech & voices", does: "Read a script in a voice you have permission to use", status: "3–15 seconds of recorded speech", tone: "plain" },
  { model: "IndicF5", family: "Speech & voices", does: "Narrate in Hindi or Bengali from a recording and its exact words", status: "Approved Hugging Face access", tone: "plain" },
  { model: "BanglaBox", family: "Speech & voices", does: "Narrate in Bengali from a recording", status: "No reference transcript needed", tone: "plain" },
  { model: "VoiceDesign", family: "Speech & voices", does: "Describe a new voice and audition it", status: "Requires Qwen3-TTS setup", tone: "plain" },
  { model: "Whisper", family: "Language", does: "Transcribe speech and check word timing", status: "English or Spanish and German · Requires Qwen3-TTS setup", tone: "plain" },
  { model: "OPUS", family: "Language", does: "Translate English dialogue into Spanish", status: "Requires Qwen3-TTS setup", tone: "plain" },
  { model: "M2M100", family: "Language", does: "Translate dialogue into languages including Hindi and Bengali", status: "Requires Qwen3-TTS setup", tone: "plain" },
  { model: "Qwen4", family: "Language", does: "Rewrite or translate dialogue, or draft lyrics and style for YuE2", status: "Text only · Separate local installation", tone: "plain" },
] satisfies AiModelSummary[];
