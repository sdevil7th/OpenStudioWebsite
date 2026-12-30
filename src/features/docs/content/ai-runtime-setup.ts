import { AI_MODEL_CATALOG, aiSetupDownloads, aiSetupNetworkNote } from "@/data/aiSetup";
import { REPO } from "@/data/siteContent";
import { SITE_PATHS } from "@/constants/routes";
import type { DocContent } from "../types";

const doc: DocContent = {
  updated: "2026-12-28",
  appReference: { commit: "9d99538bf0e789d3592ba425c0c1e1a375c70238", channel: "coordinated", version: "0.1.10" },
  blocks: [
    {
      type: "p",
      text: `Click **AI** at the top right to open **AI Tools Setup**. Choose the task you want to try. You can record, edit and mix without installing any of these models. See the [runtime dependency contract](${REPO.runtimeContractDoc}) for details. Shortcuts here use the OpenStudio default keyboard profile.`,
    },
    { type: "callout", tone: "note", label: "Keep working during setup", text: "Once a download starts, you can close the window. Click **AI** again to see its progress. Keep the installation drive connected." },
    { type: "h2", id: "choose-model", text: "Find the model you need" },
    { type: "p", text: "You can start from the tool you’re using. For example, right-click an audio clip, choose **Separate Stems…** and select a model. If it needs setup, choose **Open AI Tools Setup**. OpenStudio selects that model and keeps your clip selected." },
    { type: "ul", items: [
      `**Stem separation** splits a mix into individual parts. Choose **BS-RoFormer SW** for six parts or [DeFormer](#hub-models) for up to twelve instrument groups.`,
      `**Music generation** includes **ACE-Step 1.5 XL Turbo** for songs, **Stable Audio 3 Medium** for sound and **MiniMax Music 3** for songs in sections. ACE-Step and Stable Audio can also edit an existing clip. For a song with a score, try [ACE Music V1 Flash](#ace-music-flash) or [YuE2](#hub-models).`,
      `**Speech & voices** includes Stock voices, Qwen3-TTS, IndicF5, BanglaBox and VoiceDesign. See [Speech & dubbing](${SITE_PATHS.docs}/speech-and-dubbing) to use a recording from your timeline.`,
      `**Language** includes Whisper for transcription and word timing, OPUS for English to Spanish, and M2M100 for multilingual translation. These models and VoiceDesign use the Qwen3-TTS installation. When prompted, install Qwen3-TTS first, then return to the model you want. [Qwen4](#hub-models) has its own setup for dialogue and songwriting.`,
    ] },
    { type: "p", text: "Read **This computer** for the detected memory, graphics hardware and limits for that task. A missing reading means OpenStudio could not verify the hardware. Check your driver and choose **Recheck local AI**. Close other demanding apps to free memory before a long job." },
    { type: "p", text: "Read the terms and review the size before you approve a download. Opening the window only checks readiness. If you close it during installation, click **AI** to return to the active installer. Opening setup from an editor selects the model that editor needs." },
    {type: "h2", id: "repair", text: "Set up or repair audio generation"},
    {type: "ol", items: ["Open **AI Tools Setup** from the AI toolbar button. Choose the model, read its terms and check its readiness. On Windows, review **Estimated Windows SSD space**. If the model and runtime folders share a drive, count its free space once.", "With an existing Windows installation, select **Original** for Stable Audio 3 Medium or MiniMax Music 3. If offered, **Update audio generation runtime** updates both and reuses their model files. This runtime update needs several GB of space and no Hugging Face token. The old runtime stays selected until validation succeeds. Keep your favorite WAVs because a seed may sound different after an update.", "On Apple silicon with macOS 14 or later, both Original models use a shared managed runtime. If an earlier setup stopped at the downloader on Python 3.9.6, choose **Retry setup** for missing files or **Repair audio generation runtime** for complete models. This leaves system Python, model files and projects in place. A new Stable Audio download still needs Hugging Face access.", "Open **Hardware check** in the generation window. On a Mac with 16 GiB, start with ACE-Step or Stable Audio and keep the model drive connected. Loading all of MiniMax Music 3 Original on Metal requires about 46.7 GiB of available unified memory. Shorter prompts and runtime repair cannot free that much memory."]},
    { type: "h2", id: "model-versions", text: "Original and INT8 model versions" },
    {
      type: "p",
      text: "For ACE-Step, Stable Audio or MiniMax, choose a model, then **Original** or **INT8** in **Model version**. A suggestion above the selector explains when lower memory use may help. **AI Tools Setup** lists separate Original and INT8 installation status for ACE-Step, Stable Audio 3 Medium, and MiniMax Music 3. Check **This computer** before choosing a model.",
    },
    {
      type: "p",
      text: "INT8 currently requires an **NVIDIA CUDA GPU**. **Download and Prepare INT8** reuses installed original weights or downloads the official originals, then prepares and verifies a separate INT8 copy. The first download is not smaller. Prepared OpenStudio INT8 folders can also be imported. Choose the installed version in the generation dialog; the AI track remembers it and supports undo/redo. Original and INT8 can coexist, and the prepared INT8 version can run offline without keeping the Original version installed.",
    },
    {
      type: "p",
      text: "ACE-Step and Stable Audio quantize the diffusion transformer; MiniMax quantizes its language model. Other audio components retain their normal inference precision. Less memory use does not guarantee faster rendering or identical sound. Other GPU backends and CPU-only systems should select Original, subject to that model's hardware requirements.",
    },
    {
      type: "callout",
      tone: "note",
      label: "MiniMax INT8 still needs a capable machine",
      text: "The app's [local qualification report](https://github.com/sdevil7th/OpenStudio/blob/681fec8/docs/ai-quantization-2026-09-16.md) records generation on an RTX 4080 with 16 GB VRAM and 32 GB system RAM. It does not establish support for every smaller GPU or equivalent audio quality. MiniMax can take minutes per song. Older INT8 loaders can also require about 15 GiB of temporary disk cache. Run **Hardware check** for the selected version and request.",
    },
    {
      type: "p",
      text: "On Windows, compatible NVIDIA GPUs can read Original ACE-Step XL Turbo and Stable Audio 3 Medium weights directly with standard optimization. MiniMax Music 3 Original can use an extra 4.86 GB of prepared weights for staged loading. Setup retains the original files. When **Hardware check** offers **Preload Original after the hardware check**, you can load the model while editing. The selected idle limit applies to that model on this computer. Generation can still take minutes if layers must move between system memory and the GPU.",
    },
    {
      type: "p",
      text: "With direct INT8 loading, setup prepares the MiniMax audio transformer at its normal BF16 inference precision on supported NVIDIA GPUs. **Hardware check** indicates when saved weights can load directly. Enable **Preload INT8 after the hardware check** to start loading while you edit. **Release after** sets a local idle limit of 2, 10 or 30 minutes. Low memory can release weights sooner. Use **Release idle AI memory** to free the worker yourself.",
    },

    {
      type: "p",
      text: "For Stable Audio and MiniMax, **Import Local Model** copies files from the folder you select into managed storage. Windows runtimes and most models use %LOCALAPPDATA%/OpenStudio. ACE-Step uses a separate home-directory cache. Flash has its own **Choose folder** button to select the installation drive.",
    },
    {
      type: "callout", tone: "note", label: "Import a local model",
      text: "For a Stable Audio or MiniMax snapshot already in Diffusers format, select the snapshot folder itself. If setup reports linked folders, use a copy with ordinary component folders and retry **Import Local Model**. Individual weight files can still link to the cache. Keep the cache accessible until copying finishes.",
    },
    { type: "h2", id: "what-is-optional", text: "What is optional, and why" },
    {
      type: "p",
      text: "Install one model at a time. The setup page shows the files, software and permissions it needs. A runtime is the software that runs a model on your computer. Some tools share one. Others have their own installation and Python requirements.",
    },
    {
      type: "p",
      text: "The app includes the small Basic Pitch model for turning audio into MIDI notes. This needs ONNX Runtime in a compatible Windows or Linux build. You can use it without downloading a model in AI Tools Setup.",
    },

    { type: "h2", id: "install", text: "Installing from inside the app" },
    {
      type: "callout",
      tone: "note",
      label: "Repair stem separation after an update",
      text: "On Windows and Linux, you may see an offer to check installed stem tools after an update. **Open DAW** skips the offer for that version. **Check and repair** runs after all DAW sessions close. If a recording starts while the offer is open, it continues and the repair request is saved. To request repair later, choose **AI Tools Setup → Repair Stem Separation**, save your projects, close OpenStudio and reopen it. Repair keeps the downloaded models and activates the replacement after validation. The BS-RoFormer model uses CPU on the unsupported Windows DirectML path.",
    },
    {
      type: "ol",
      items: [
        "Choose **AI → Stem separation → BS-RoFormer SW** or **Open AI Tools Setup** from **Separate Stems**.",
        "Choose **Install BS-RoFormer SW**. Follow progress in AI Tools Setup. If you close the window, use **AI** to reopen it.",
        "If a download stalls, use **Cancel Setup** and wait for confirmation before retrying.",
        "Return to **Separate Stems** and choose **Separate**. Listen to the results, select the parts you want and choose **Insert selected stems**. The new tracks line up with the source clip. OpenStudio mutes that clip so you hear the parts on their own.",
      ],
    },
    {
      type: "p",
      text: aiSetupDownloads[1].description,
    },

    { type: "h2", id: "what-it-downloads", text: "What it downloads" },
    {
      type: "p",
      text: "The managed setup for BS-RoFormer SW, ACE-Step, Stable Audio and MiniMax downloads the runtime for your platform and the model files you choose. Allow extra space for unpacking and conversion. The model file size alone understates the free space needed during setup.",
    },
    {
      type: "kv",
      rows: [
        [
          "Windows",
          "A base runtime package plus a backend install plan. Setup selects dependencies for your hardware and chosen feature. CUDA, DirectML and CPU support differ by model; a runtime backend does not make every model compatible with every GPU.",
        ],
        [
          "macOS",
          "The downloadable managed runtime requires Apple silicon (arm64) and macOS 14 or later. Select Original for ACE-Step. Setup requires at least 16 GiB of unified memory and checks Metal support before downloading the model. The base app targets macOS 12 or later. Intel Macs can run the base app. Audio-to-MIDI is unavailable in the macOS app build.",
        ],
        [
          "Linux",
          "x64 and arm64 runtime entries exist in the manifest contract. FFmpeg-backed conversions still use the distribution's `ffmpeg`; the runtime does not bring its own.",
        ],
      ],
    },
    {
      type: "table",
      layout: "models",
      head: ["Model", "What it does", "Setup and limits"],
      rows: AI_MODEL_CATALOG.map(({ model, does, status }) => [model, does, status]),
    },
    {
      type: "p",
      text: `ACE-Step runs through the Hugging Face Diffusers ACE-Step pipeline rather than a node-graph app. In the published ACE-Step benchmark, that change made generation almost three times faster and gave the UI real progress reporting; the [ACE-Step post](${SITE_PATHS.blog}/ace-step-diffusers-almost-3x-faster) explains what moved and what did not.`,
    },

    { type: "h2", id: "hardware", text: "Hardware notes" },
    {
      type: "p",
      text: "Availability and speed depend on your machine. The upstream feature list is explicit that the optional runtime, model licenses, local hardware, RAM, and VRAM decide whether a generation workflow is available and how it performs, and that the result still needs your ears. Use the model-specific hardware checks in AI Tools Setup for the requirements of your installed build.",
    },
    {
      type: "ul",
      items: [
        "The accelerated ACE-Step path uses CUDA with bfloat16 where supported. Backend and precision choices vary by model and hardware. First use includes model validation and process startup; MiniMax needs substantial system RAM, particularly with CPU offload.",
        "Full VAE decode is the quality path for generation. If your machine cannot carry a request, you get a clear failure rather than a silently degraded WAV.",
        "Setup and downloads run in the background and the main app thread stays responsive, but expect the machine to be busy while a generation or separation job is in flight.",
      ],
    },

    { type: "h2", id: "generation-memory", text: "Generation memory and execution options" },
    { type: "p", text: "With prepared MiniMax Music 3 Original weights on compatible Windows CUDA 12.8 systems, **lossless BF16 packing** means the worker verifies a compact representation of each weight matrix against its original. **BF16 matrix staging** transfers individual matrices at full precision. The number of blocks that can stay on the GPU varies with free memory. Both use your Original model." },
    {
      type: "p",
      text: "ACE-Step, Stable Audio and MiniMax adapt model placement to available memory. **Hardware check** is advisory; the live worker makes the final admission decision, including memory it can reuse. Offloading trades speed for memory and does not make every model practical on every machine. Longer MiniMax requests can require a new placement plan, and its maximum length is a cap rather than a guaranteed song duration.",
    },
    {
      type: "p",
      text: "**AI Tools Setup → Maintenance and diagnostics → Release idle AI memory** retires an idle generation worker. Busy requests cannot be released this way; cancel the active job first. Switching models retires the previous worker before loading the next, while repeated requests for the same model can reuse it. Automatic placement retains the selected model version and standard precision; it does not silently select INT8 or FP8.",
    },
    {
      type: "kv",
      rows: [
        ["Automatic — standard precision", "Default memory-aware placement. Hardware, runtime and requested length still determine whether a job fits."],
        ["ACE-Step: Lower memory — temporary disk", "Installed Original model on the qualified Windows RTX 4080 setup. Requires spare disk space and can be slower."],
        ["ACE-Step: Faster startup — qualified AMD", "Installed Original model on the reviewed Linux Radeon 8060S / gfx1151 runtime. Retains precision; audition the result."],
        ["Stable Audio: Lower GPU memory — FP8 storage", "Installed Original model on the qualified Windows RTX 4080 setup. Reduces selected weight-storage precision; output can differ."],
        ["Stable Audio: Compile repeated blocks — optional setup", "Qualified Windows RTX 4080 setup and Original model. **Prepare optional compilation** installs a separate runtime, requires 20 GiB free disk and validates two test generations. First generation takes longer; repeats can be faster."],
      ],
    },
    {
      type: "p",
      text: "These are local device preferences for the next generation, not portable project settings. Saved INT8 uses its own execution policy. Other configurations keep Automatic available; the additional options require their qualified runtime and model. See the [hardware qualification report](https://github.com/sdevil7th/OpenStudio/blob/1069786f2a55fdcf451b7d5b2327a73fe124fb83/docs/ai-optimization-qualification-2026-11-06.md) for measured scope rather than assuming universal speed or audio-quality improvements.",
    },

    { type: "h2", id: "stem-memory", text: "Stem separation devices and memory" },
    {
      type: "p",
      text: "For **BS-RoFormer SW** in **Separate Stems**, **Processing device → Automatic (use GPU when available)** selects a supported GPU or explains why CPU is used. **CPU only** explicitly avoids GPU model execution. A confirmed GPU out-of-memory error in Automatic mode retires that worker and retries once on CPU with bounded output memory; other errors do not start repeated retries.",
    },
    {
      type: "ul",
      items: [
        "BS-RoFormer SW can separate mono or stereo PCM WAV recordings without FFmpeg. If a compressed recording will not open, try a PCM WAV copy.",
        "**Process in 30-second sections to reduce memory use** bounds host-memory use, but can change results at section boundaries.",
        "**Use rolling output buffers** requests the temporary-disk path qualified on supported Windows/Linux runtimes. It preserves model window boundaries, and disk requirements grow with input length. Automatic mode can select it when RAM is limited; unsupported configurations use the sectioned path instead.",
        "On Linux AMD, **AMD performance → Faster when qualified (FP16)** is opt-in and limited to the reviewed gfx1151/ROCm 7.2 recipe. Other configurations retain standard precision. Reduced precision can change audio.",
        "**Processing details** explains device and memory choices. Cancelled, unreadable or incomplete output adds no stem tracks. A complete import keeps source trim, start and length and is one undoable edit.",
      ],
    },
    {
      type: "p",
      text: "If separation fails, read the dialog's worker error, exit code or last phase; try **CPU only** to isolate a GPU-specific failure, then use **Repair Stem Separation** if the runtime is outdated. Full per-run logs and periodic memory samples require an explicitly launched qualification run.",
    },

    { type: "h2", id: "voice-setup", text: "Which speech model do I need?" },
    { type: "p", text: `Choose **AI → Speech & voices**. To try a script without recording, install **Stock voices** and choose Studio A or Studio B. To clone your voice, use a clear [sentence from a track](${SITE_PATHS.docs}/speech-and-dubbing#voice-reference) with the speaker’s permission.` },
    { type: "ul", items: [
      "**Qwen3-TTS** reads new lines in English, Chinese, Japanese, Korean, German, French, Russian, Portuguese, Spanish or Italian. For an English recording you can supply the exact words or use the audio alone.",
      "**IndicF5** reads Hindi and Bengali. Check your Hugging Face access and save the exact words spoken in the reference. **BanglaBox** reads Bengali without a reference transcript.",
      "To invent a speaker, install **VoiceDesign** after Qwen3-TTS. Describe the sound and listen to the result before keeping a take.",
      `To change languages, [translate the text](${SITE_PATHS.docs}/speech-and-dubbing#prepare-translation) first. **M2M100** or **Qwen4** can draft a translation. Review the words and pick a speech model for the new language.`,
    ] },

    { type: "h2", id: "hub-models", text: "Set up DeFormer, YuE2 and Qwen4" },
    { type: "callout", tone: "warn", label: "Noncommercial use only", text: "[DeFormer](https://huggingface.co/facebook/DeFormer) and [YuE2](https://huggingface.co/m-a-p/YuE2-3B) use [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Follow the attribution requirements. Obtain separate permission from the rights holder for commercial use." },
    { type: "p", text: "Open **AI Tools Setup**, pick the model, review its terms and tick the download box. Choose **Install** for that model. Each download includes its own software to run the model locally. These three tools need 64-bit Python 3.11–3.13 with `venv`. They work independently of Diffusers." },
    { type: "table", head: ["Choose in setup", "Model files", "Plan for installation"], rows: [
      ["**Stem separation → DeFormer**", "610 MB", "8 GiB free for CPU or Metal, 23 GiB for CUDA or ROCm."],
      ["**Music generation → YuE2**", "7.8 GB including the [decoder](https://huggingface.co/m-a-p/YuE2-Vae)", "15 GiB free for CPU or Metal, 30 GiB for CUDA or ROCm."],
      ["**Language → Qwen4**", "35.2 GB across two [GGUF files](https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF)", "Leave extra room for the local runner and temporary files. Use Apple silicon on Mac, or x64 on Windows or Linux."],
    ] },
    { type: "h3", text: "Hear acoustic and electric guitar separately" },
    { type: "p", text: "Try a short clip first. Even a few seconds can take several minutes on CPU. Right-click the clip and choose **Separate Stems… → Separation model → DeFormer**. Choose **Clear**, then select **Acoustic guitar** and **Electric guitar**. Click **Separate and add tracks** and keep the window open. Closing it or switching models cancels the job." },
    { type: "p", text: "DeFormer adds the new tracks immediately and leaves the original audible. Click **S** on a new track to hear it alone. Turn off Solo to hear the mix again. One Undo removes the new tracks together." },
    { type: "h3", text: "Write and preview a song with YuE2" },
    { type: "ol", items: [
      "Choose **Insert → New AI Track**, then **Open AI generation parameters** on its header. Select **YuE2 · Songs** under **Model**.",
      "In **Style**, describe the instruments, mood and tempo. Add your own lyrics if you like. Under **Score and seed**, choose **Full score** or **Melody only** to use your own ABC notation. Leave the seed at `-1` for a random take.",
      "For writing help, open **Draft lyrics or a style with Qwen4**. Choose **Write lyrics** or **Describe a musical style**, enter a **Song idea** and click **Generate Qwen4 draft**. Edit the draft, confirm you reviewed it, then choose **Use lyrics** or **Use style**. This replaces the corresponding field. A short draft can take minutes if Qwen4 needs to read weights from disk.",
      "Choose **Generate song**, then **Preview song**. Listen through the ending. When ready, position the playhead and choose **Add at playhead on a new track**. The song appears on a new audio track. Your AI track stays available.",
    ] },
    { type: "p", text: `Qwen4 writes text. For a saved dialogue line, see [Rewrite or translate a line](${SITE_PATHS.docs}/speech-and-dubbing#prepare-translation). Keep the WAV files you use with your project media.` },
    { type: "h3", text: "Choosing a device" },
    { type: "ul", items: [
      "In **Automatic** mode on Mac, YuE2 uses CPU below 24 GiB of unified memory and DeFormer below 32 GiB. If a GPU runs out of memory, try CPU processing. A full song can take a long time.",
      "On x86-64 Linux with a Radeon 8060S (gfx1151), choose **Verify and repair YuE2** or **Verify and repair DeFormer** to upgrade an existing installation. Setup tests ROCm 7.2 for each model separately. If that test fails, **Automatic** uses CPU.",
      "On that GPU, YuE2 generates the arrangement on the GPU and decodes stereo audio on the CPU. The preview shows **AMD ROCm · CPU decoding**. A successful setup check cannot predict how much memory will be free for a full song.",
    ] },

    { type: "h2", id: "ace-music-flash", text: "ACE Music V1 Flash" },
    {
      type: "p",
      text: "Use [ACE Music](https://acemusic.ai) V1 Flash to start an original song. OpenStudio can install and start the local service or connect to a separate ACE Music app. The Windows check used the official 0.3.0 service. ACE-Step 1.5 XL Turbo remains the default. For variations, inpainting and continuation, choose ACE-Step or Stable Audio.",
    },
    {
      type: "ol",
      items: [
        "In **AI Tools Setup**, choose **Music generation → ACE Music V1 Flash**. From the generation window, **Open AI Tools Setup** takes you directly there when Flash needs installation. Review the [Community License and Acceptable Use Policy](https://huggingface.co/ACE-Music/ACE-Music-V1-Flash/blob/main/LICENSE) and confirm acceptance on this device. On x64 Windows, setup can download a private Python connector (13 MB) if needed. On other systems, if prompted, install the OpenStudio AI runtime or Python 3.10 or later and choose **Recheck**.",
        "Check **Flash storage**. **Choose folder** selects an existing `ACE-Music` folder or its parent. Allow 25 GB free for fresh setup. On Linux with AMD ROCm, allow 34 GB, or 39 GB for gfx1151. Leave extra room for songs.",
        "Choose **Install and start** or **Use existing installation** when offered. Setup checks for a compatible NVIDIA GPU on x64 Windows or Linux, AMD ROCm on x64 Linux, or an Apple silicon Mac. It prepares the runtime and verifies the files. Keep OpenStudio open. The first startup can take several minutes. After **Cancel setup**, use **Retry setup** to reuse completed files. If startup fails, choose **Verify and repair** when available.",
        "Choose **Insert → New AI Track**, then **Open AI generation parameters** on the track header. Select **ACE Music V1 Flash** under **Model**. Describe an **Instrumental** or use **Lyrics + Style** and select a vocal language. For Hindi, try a second take with the words in Latin letters if pronunciation is unclear. Keep Hindi selected. If a section is missing, try **Compose a score before rendering** under **Melody & chords**.",
        "Set a target of 1–600 seconds or choose a time selection or section. Leave the seed blank for a new take. Choose tempo, key and meter or use arrangement guidance. **Melody & chords** lets Flash compose a score first or follow your pasted ABC notation, with optional transposition.",
        "Click **Generate**. OpenStudio starts the installed service automatically if needed. **Preview opening** plays the first few seconds when available. **Cancel** waits up to two minutes for confirmation during model loading. Only a finished 48 kHz stereo WAV enters the project. The actual duration can differ from the target. A selected range limits placement, and **Alternatives & history** keeps the full result available.",
      ],
    },
    {
      type: "p",
      text: "**Shared memory on Linux.** With a single Radeon 8060S (gfx1151), setup uses a private copy of ROCm 7.2 to check available shared memory. Flash generates the music on the GPU and converts it to stereo audio on the CPU. Startup can take several minutes. If memory is low, close other GPU jobs and retry.",
    },
    {
      type: "p",
      text: "**Start Flash** loads the service in advance. In **AI Tools Setup**, use **Stop Flash** to release GPU memory when idle. OpenStudio also stops its service after ten idle minutes, before loading another music model or when you close OpenStudio.",
    },
    {
      type: "p",
      text: "**Already using the separate app?** After accepting the terms, skip the installation steps. Select V1 Flash in [ACE Music](https://github.com/ACE-Music/ACE-Music-V1-Flash/releases/latest), keep it open on the same computer and choose **Recheck** in OpenStudio. If another song is active, let it finish first. OpenStudio leaves a separately started service running.",
    },
    {
      type: "p",
      text: "The local ACE Music library retains the description, lyrics, score and song. For a managed installation, look in `ACE-Music/songs`. **Cancel** can leave a partial song there. Undo in OpenStudio reverses insertion into the timeline. Keep project files, recovery data and local logs private too. They can contain generation settings or song text.",
    },

    { type: "h2", id: "workflows", text: "Choose a workflow" },
    {
      type: "table",
      head: ["Workflow", "What it does", "Start it from"],
      rows: [
        [
          "**Text to Music**",
          "Generates a fresh clip with ACE-Step from a style or arrangement prompt, optional lyrics, BPM, duration, time signature, language, key and scale, seed, and generation controls.",
          "**Insert → New AI Track**, the Command Palette or `Ctrl+Alt+T` (macOS: `Cmd+Ctrl+T`)",
        ],
        [
          "**Instrumental**",
          "Generates a song from a description and optional ABC score with ACE Music V1 Flash.",
          "An AI track",
        ],
        [
          "**Lyrics + Style**",
          "Generates a song with ACE-Step, MiniMax Music 3 or ACE Music V1 Flash.",
          "An AI track",
        ],
        [
          "**Song Sections**",
          "MiniMax Music 3: structured verse, chorus and bridge lyrics and arrangement direction.",
          "An AI track",
        ],
        [
          "**Text to Audio**",
          "Generates audio from a prompt with Stable Audio 3 Medium when that runtime and model are installed.",
          "An AI track",
        ],
        [
          "**Create Variation**",
          "Generates a related version of the selected clip using the source and variation controls; how much it preserves varies with the model and settings.",
          "Right-click an audio clip → **AI Generation**",
        ],
        [
          "**Inpaint Selection**",
          "Regenerates the time selection that overlaps the clip using surrounding audio as context. Make a time selection first and audition the transition.",
          "Right-click an audio clip → **AI Generation**",
        ],
        [
          "**Continue Clip**",
          "Generates a continuation tail from the selected clip using the prompt and tail-length controls.",
          "Right-click an audio clip → **AI Generation**",
        ],
        [
          "**Stem separation**",
          "Choose BS-RoFormer SW for six stems with a preview or DeFormer for up to twelve groups added directly to the timeline.",
          "Right-click an audio clip → **Separate Stems…**",
        ],
        [
          "**Audio to MIDI**",
          "Extracts MIDI notes from an audio clip with Basic Pitch and creates an adjacent MIDI track, with undo.",
          "An audio clip; the new MIDI track is created beside it",
        ],
      ],
    },
    {
      type: "p",
      text: `Generated audio is written as WAV. Variation and inpainting return a full result on a new track, while continuation returns a tail; MiniMax supports lyrics and structured songs rather than source-audio edits. Results become ordinary session material, so the next step is editing, routing, and mixing rather than importing. For stems that means the usual [Mixing & routing](${SITE_PATHS.docs}/mixing-and-routing) tools; for extracted notes, the [piano roll](${SITE_PATHS.docs}/midi-and-piano-roll).`,
    },

    {type: "h2", id: "alternatives", text: "Compare songs and recover separated stems"},
    {type: "p", text: "Use **Generate for** to target the cursor, an edit time selection or a named section. Where available, include arrangement context to give the model tempo, meter, section and chord information. Check the downbeat yourself before replacing existing audio."},
    {type: "p", text: "Open **AI Alternatives & History…** from File or View. Name your takes and choose A and B to audition one at a time. Insert a copy at the cursor or keep another reading as a take. Keep the original file if you need the same audio later."},
    {type: "p", text: "For **BS-RoFormer SW**, open **View → Stem Results & History…** if you closed the separation dialog. Compare the source and individual stems, then insert the ones you need together. This mutes the source clip and keeps other clips on that track audible. Insert the rest later or replace matching destinations to keep their mixer settings. Undo reverses the set together."},
    {type: "p", text: "Save the project to keep requests and results. Recover the history of an interrupted job before restarting. Restarting begins a new separation with the saved options. **Remove request (keep files)** leaves the audio on disk."},
    {type: "h2", id: "local-assistant", text: "Review a suggestion from the Local Assistant"},
    {type: "p", text: "**View → Local Assistant…** uses an optional local Ollama service at 127.0.0.1:11434. Choose an installed model, select up to eight tracks with at most 16 clips and review the context before sending. This includes names and timings. It excludes audio, media paths, project notes and lyrics. Review suggested names, colors, markers or sections before **Apply reviewed changes**. One Undo reverses the batch."},
    { type: "h2", id: "staying-offline", text: "Staying offline" },
    {
      type: "p",
      text: aiSetupNetworkNote,
    },
    {
      type: "p",
      text: `Two other features in the app do talk to the network, and neither is part of AI Tools: automatic update checks (also manual under **Help → Check for Updates…**), and the optional TONE3000 sign-in in the [NAM Rack](${SITE_PATHS.docs}/nam-rack-setup).`,
    },
    {
      type: "callout",
      tone: "note",
      label: "MiniMax Music 3",
      text: aiSetupDownloads[2].description,
    },
    {
      type: "callout",
      tone: "warn",
      label: "Quality is an audition item",
      text: "Generated and separated audio is judged by listening. The upstream project does not treat automated diagnostics as proof that a result sounds right, and results vary with the source material and the model.",
    },
  ],
};

export default doc;
