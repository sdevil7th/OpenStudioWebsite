import { REPO, TONE3000_URL } from "@/data/siteContent";
import { SITE_PATHS } from "@/constants/routes";
import type { DocContent } from "../types";

const doc: DocContent = {
  updated: "2026-12-19",
  appReference: { commit: "f0ad8a45c52e366ba91d34e003438bcc55b011d4", channel: "development" },
  blocks: [
    {
      type: "p",
      text: "Answers for first-time users and people moving sessions between studios. The development features described here may be missing from an older installer.",
    },

    {
      type: "h2",
      id: "is-openstudio-really-free",
      text: "Is OpenStudio really free, and what does AGPLv3 mean for me?",
    },
    {
      type: "p",
      text: "Yes. No paid tier, no trial, no license key, no account. The NAM Rack and every built-in effect ship in the base app with nothing to unlock. The source is published under the GNU Affero General Public License v3; the NAM core it uses is MIT-licensed.",
    },
    {
      type: "p",
      text: `The app’s license does not by itself put your recordings under AGPLv3; third-party content and models have their own terms. Distributing a modified app, or letting others use it over a network, carries corresponding-source obligations under AGPLv3. Full text: the [LICENSE file](${REPO.license}); plain summary: the [terms page](${SITE_PATHS.terms}).`,
    },

    { type: "h2", id: "which-platforms", text: "Which platforms does it run on?" },
    {
      type: "ul",
      items: [
        "Windows 10 or later, 64-bit, as an installer that also handles WebView2 and the VC++ redistributable.",
        "macOS 12 Monterey or later, as a DMG.",
        "x86-64 Linux: a native .deb for Ubuntu 22.04+ (including 24.04) and Ubuntu-based Linux Mint, plus an optional AppImage for compatible hosts. Ubuntu 22.04 is the minimum/build baseline, not a restriction to that Ubuntu version.",
      ],
    },
    {
      type: "p",
      text: "Open the .deb with **Ubuntu App Center or Software**, or **Linux Mint’s package installer**. If it opens in Archive Manager, choose **Open With** to select the installer. For the optional AppImage, make the file executable and launch the AppImage itself.",
    },
    {
      type: "p",
      text: `Drivers: ASIO, WASAPI, or DirectSound on Windows; CoreAudio on macOS; ALSA or JACK on Linux. Plan on 8 GB of RAM. The [download page](${SITE_PATHS.download}) has the current builds and requirements table.`,
    },

    { type: "h2", id: "why-does-the-installer-warn", text: "Why does the installer warn me?" },
    {
      type: "p",
      text: "Signing and notarization vary by build. SmartScreen on Windows and Gatekeeper on macOS can block a first launch. Check the source and checksum before proceeding. If the checksum differs, stop and download a fresh copy.",
    },
    {
      type: "p",
      text: `Use the [download page](${SITE_PATHS.download}) or the official [GitHub releases](${REPO.releases}). See [Troubleshooting](${SITE_PATHS.docs}/troubleshooting#install-and-launch) for platform-specific steps.`,
    },

    { type: "h2", id: "which-plugin-formats", text: "Which plugin formats work, and how well?" },
    {
      type: "p",
      text: "Start with a native 64-bit VST3 effect or instrument. CLAP and LV2 are available in supported builds. Test your exact plugin by saving and reopening a short project before relying on it in a session.",
    },
    {
      type: "callout",
      tone: "warn",
      label: "32-bit bridge",
      text: `32-bit plugin hosting is not a supported workflow. Use 64-bit native plugins. See [Plugins & scanning](${SITE_PATHS.docs}/plugins-and-scanning).`,
    },

    { type: "h2", id: "does-it-bundle-captures-or-irs", text: "Does it bundle amp captures or cabinet IRs?" },
    {
      type: "p",
      text: `No. The NAM Rack engine is in the base app, but third-party captures and impulse responses keep their creators' licenses and are distributed separately. Load your own \`.nam\` files and IRs, or connect the optional [TONE3000](${TONE3000_URL}) catalog. A roadmap guardrail rules out bundling third-party captures or IRs without clear redistribution permission.`,
    },

    { type: "h2", id: "do-i-need-an-account", text: "Do I need an account?" },
    {
      type: "p",
      text: "Core recording and editing need no account. Gated Stable Audio downloads require Hugging Face access and licence approval. TONE3000 is another optional service: its connected catalog uses a TONE3000 account through a browser-based OAuth sign-in, with tokens kept in the OS credential store. Local capture loading never depends on it, and the app stays usable when the service is unavailable.",
    },
    {
      type: "callout",
      tone: "note",
      label: "Partner approval",
      text: `Enabling the connected catalog in a public release is gated on written TONE3000 approval for that release candidate. Setup is in [NAM Rack setup](${SITE_PATHS.docs}/nam-rack-setup).`,
    },

    { type: "h2", id: "is-ai-required", text: "Is AI required, and does it run locally?" },
    {
      type: "p",
      text: "Yes, the AI tools run locally. They are optional. Stem separation, music generation and speech use different models and runtimes. Setup may require internet access, a provider account or licence acceptance. Verify the model on your machine before going offline.",
    },
    {
      type: "p",
      text: `The bundled Basic Pitch model for audio-to-MIDI needs ONNX Runtime, provisioned on Windows and Linux only. Generation results depend on your hardware, RAM, and VRAM; upstream gives no fixed minimum. Guided setup downloads Stable Audio 3 Medium after Hugging Face licence approval, and MiniMax Music 3 after licence acceptance. Local snapshot import remains optional. See [AI Tools setup](${SITE_PATHS.docs}/ai-runtime-setup).`,
    },

    { type: "h2", id: "speech-and-dubbing", text: "Can I record a voice reference and dub a scene?" },
    {
      type: "p",
      text: `In the Windows development build, open **Insert → Text to Speech…** and start with an installed voice. To try your own voice, choose **Add my voice**. Use another person's recording only with their permission. Open **View → Dialogue & Dubbing…** to compare takes against picture. See [Speech & Voices](${SITE_PATHS.docs}/speech-and-dubbing) for languages, transcripts and local models.`,
    },

    { type: "h2", id: "what-project-format", text: "What is the project file format?" },
    {
      type: "p",
      text: `OpenStudio saves tracks, edits, MIDI, automation and mixer settings in \`.osproj\` files. Audio stays in separate files. Back up older projects before conversion and keep the older app until you have checked the results. Renaming the extension cannot convert a retired format. To move a project, use **File → Archive Session…** and check the collection report. Install your plugins and transfer their external resources, including NAM models and cabinet IRs, separately. See [Rendering & export](${SITE_PATHS.docs}/rendering-and-export#project-tools).`,
    },

    { type: "h2", id: "can-i-import-reaper-or-ableton-projects", text: "Can I import REAPER or Ableton projects?" },
    {
      type: "p",
      text: "OpenStudio does not open native `.rpp` or `.als` sessions. For the closest match to your mix, export stems with a common start time from the source DAW. For editable audio placements, try **File → Import → AAF session…**. Review missing media and track mappings before insertion. **File → Export AAF Session…** creates an audio package and compatibility report. Check left and right panning in the receiving app. This exchange requires Python 3.10+ and leaves out effects, routing, automation, MIDI and timecode.",
    },

    { type: "h2", id: "what-export-formats", text: "What can I export?" },
    {
      type: "p",
      text: "Export WAV, AIFF, FLAC, MP3, OGG Vorbis, MIDI or DDP. Render the master mix, track stems, selected audio clips or a region range. For linked video, check **View → Video & Export…** for MP4 and Matroska options. Windows packages include FFmpeg and FFprobe. On macOS and Linux, install the tools on your system path for video, MP3 and final sample-rate conversion.",
    },
    {
      type: "callout",
      tone: "note",
      label: "File tags",
      text: `In the development build, choose **Embed file metadata** for WAV or MP3. OGG supports the same tags except ISRC. FLAC and AIFF omit these fields. See [Rendering & export](${SITE_PATHS.docs}/rendering-and-export).`,
    },

    { type: "h2", id: "does-it-phone-home", text: "Does it phone home?" },
    {
      type: "p",
      text: "The app requests release metadata from openstudio.org.in to find newer builds; **Help → Check for Updates…** triggers the same check. Those requests fetch version and download information and are not intended to send personal identity information. Projects, audio, presets, and exports stay on your device, and the optional AI tools process audio locally.",
    },
    {
      type: "p",
      text: `Optional connected features contact TONE3000 for its catalogue and downloads, GitHub for releases and runtime assets, and model hosts such as Hugging Face during AI setup. Gated models may need a provider account and access approval. The desktop app has no advertising or marketing vendors. The [privacy page](${SITE_PATHS.privacy}) is the full statement.`,
    },

    { type: "h2", id: "where-do-i-report-bugs", text: "Where do I report bugs or contribute?" },
    {
      type: "p",
      text: `Search [GitHub issues](${REPO.issues}) before posting. Include the operating system, app version, what you expected and how to reproduce the issue. Review any [offline support report](${SITE_PATHS.docs}/troubleshooting#offline-support) before sharing. Submit code and documentation changes through the [repository](${REPO.url}). Report security problems privately using the [security page](${SITE_PATHS.security}).`,
    },

    { type: "h2", id: "where-is-the-roadmap", text: "Where is the roadmap?" },
    {
      type: "p",
      text: `Use the [roadmap page](${SITE_PATHS.roadmap}) or read [the app roadmap](${REPO.roadmapDoc}) for current priorities. Consult the release notes for features in a particular download.`,
    },

    { type: "h2", id: "what-is-not-planned", text: "What is not planned?" },
    {
      type: "p",
      text: "The roadmap's product guardrails rule out:",
    },
    {
      type: "ul",
      items: [
        "Bundling third-party NAM captures or cabinet IRs without clear redistribution permission.",
        "Presenting automated measurements as proof of subjective tone, naturalness, or commercial-product parity.",
        "Exposing experimental controls as working features before their full signal path, persistence, and tests exist.",
        "Bringing back retired NAM Rack controls or decorative routing without a new product decision and full QA.",
      ],
    },
    {
      type: "p",
      text: `A native extension SDK is only under exploration, conditional on demand for a stable ABI; Lua and JSFX remain the supported extension paths. See [Lua scripting](${SITE_PATHS.docs}/lua-scripting).`,
    },
  ],
};

export default doc;
