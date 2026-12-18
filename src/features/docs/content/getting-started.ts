import { REPO, SHOTS } from "@/data/siteContent";
import { SITE_PATHS } from "@/constants/routes";
import type { DocContent } from "../types";

const doc: DocContent = {
  updated: "2026-12-19",
  appReference: { commit: "f0ad8a45c52e366ba91d34e003438bcc55b011d4", channel: "development" },
  blocks: [
    {
      type: "p",
      text: "Start with a saved project and a short test take. If you have no microphone or instrument connected, follow the starter session below. It uses sounds included with OpenStudio.",
    },

    { type: "callout", tone: "note", label: "Which version am I using?", text: "This guide includes features in the development build. Check the release notes for your download if a menu item is missing." },
    { type: "h2", id: "download-and-install", text: "Download and install" },
    {
      type: "p",
      text: `Grab the build for your platform from the [download page](${SITE_PATHS.download}). Signing and notarization depend on the build, so your OS may warn or block first launch. Follow the release notes for that download.`,
    },
    {
      type: "kv",
      rows: [
        [
          "Windows",
          "Run the installer from the official download. It handles the WebView2 and Visual C++ prerequisites. Check the publisher and download source if Windows shows a warning.",
        ],
        [
          "macOS",
          "Open the DMG and drag OpenStudio into Applications. Copy OpenStudio Support to the same folder if you want the offline troubleshooting tools.",
        ],
        [
          "Linux",
          "On x86-64 Ubuntu 22.04+ (including 24.04) or Ubuntu-based Linux Mint, download the .deb. Open it with **Ubuntu App Center or Software**, or **Linux Mint’s package installer**, install it, then launch OpenStudio from the application menu. If Archive Manager opens, use **Open With** to select the package installer.",
        ],
      ],
    },
    {
      type: "p",
      text: `If you prefer the optional AppImage for Linux, make it executable with \`chmod +x OpenStudio-*.AppImage\` and launch the AppImage itself. Check [GitHub releases](${REPO.releases}) for the host library requirements of your build.`,
    },
    {
      type: "callout",
      tone: "warn",
      label: "First-launch warnings",
      text: "Check the SHA-256 against the download page before approving a blocked installer. If the values differ, stop and download a fresh copy from an official source.",
    },
    {
      type: "p",
      text: "On first launch, let OpenStudio check your audio devices. **Help → Check for Updates…** shows the update options for your installation.",
    },

    { type: "h2", id: "first-launch", text: "First launch" },
    {
      type: "p",
      text: "The track controls sit to the left of the timeline. Look for the transport, tempo and time signature at the bottom. Press `Ctrl+M` to show the mixer. These shortcuts use the OpenStudio keyboard profile. Substitute `Cmd` for `Ctrl` on macOS.",
    },
    {
      type: "shot",
      src: SHOTS.arrangementOverviewWide,
      alt: "The default OpenStudio layout on first launch",
      caption: "The default layout: track headers left, arrangement centre, mixer docked below.",
    },
    {
      type: "p",
      text: "Press `F1` at any time for the searchable Help Reference, and `Ctrl+Shift+P` for the Command Palette, which searches registered app actions without you having to remember a menu location.",
    },
    {
      type: "p",
      text: "For a guided task, open **Help → Getting Started Guide** and choose **Record audio**, **Import and edit audio** or **Make music with MIDI**. Tick each step when you have tried it. **Resume task guide** picks up where you left off on this computer. Choose **Feature tour** to browse the controls instead.",
    },
    {
      type: "p",
      text: "Choose **View → Navigate Workspace & Clips…** to jump to a panel or search for a clip by track, name or notes. Adjust text size and motion under **Options → Preferences → Display**. Check your own bindings in **Help → Keyboard, Mouse & Trackpad**.",
    },

    { type: "h2", id: "audio-device", text: "Audio device and buffer size" },
    {
      type: "p",
      text: "Open **View → Audio Settings…** or click the gear icon in the main toolbar. Pick your audio system and device, choose a sample rate (44.1 or 48 kHz are standard), and start with a 256-sample buffer. Drop to 128 once you know the machine keeps up; lower buffers mean less latency and more CPU.",
    },
    {
      type: "kv",
      rows: [
        ["macOS", "CoreAudio, using your interface or the built-in output."],
        ["Windows", "ASIO if your interface ships a driver, otherwise WASAPI. DirectSound works but adds latency."],
        ["Linux", "ALSA or JACK, depending on your audio setup."],
      ],
    },
    {
      type: "p",
      text: `Latency, crackle, and driver choice get their own page: [Audio setup](${SITE_PATHS.docs}/audio-setup).`,
    },

    { type: "h2", id: "starter-library", text: "Try a song without recording" },
    {
      type: "ol",
      items: [
        "Stop playback. Open **File → Starter Library / Stock Sounds…** and choose **Pocket electronics** for an eight-bar arrangement with drums, bass, pad and pluck. Try **Keys and strings** or **Rhythm workshop** for a different starting point.",
        "Choose **Open as new project**. Save your current work if prompted. Press `Space` to listen, then double-click a MIDI clip to try different notes. Find the included exercises in **Project Notes**.",
        "To keep your existing arrangement, choose **Insert into current project** at the stopped playhead. The new tracks arrive disarmed. Optional C minor phrases follow the project tempo and keep their original key. One Undo removes the insertion.",
      ],
    },
    {
      type: "p",
      text: "To browse your own samples, choose **Your audio folders** in the library. Add a folder, search by name or tag, then preview a result. Open its folder in Media Explorer to import it. Removing a folder from the library leaves the files on disk.",
    },

    { type: "h2", id: "scan-plugins", text: "Scan your plugins" },
    {
      type: "p",
      text: "Open the FX chain panel on any track (the **FX** button on the track header) or the Plugin Browser and click **Scan**. Standard VST3, CLAP, and LV2 directories are scanned and the results are grouped by manufacturer and category.",
    },
    {
      type: "code",
      code: "~/Library/Audio/Plug-Ins/VST3\nC:\\Program Files\\Common Files\\VST3\n/usr/lib/lv2",
    },
    {
      type: "p",
      text: `VST3 is the most mature path; CLAP and LV2 compatibility varies more by plugin. Nothing showing up? See [Plugins & scanning](${SITE_PATHS.docs}/plugins-and-scanning).`,
    },

    { type: "h2", id: "first-project", text: "Create a project and arm a track" },
    {
      type: "ol",
      items: [
        "Press `Ctrl+T` to add an audio track, or `Ctrl+Shift+T` for a MIDI track.",
        "Pick the input on the track header and choose stereo or mono.",
        "Before arming a microphone, turn off the speakers and use headphones to avoid feedback. Click the record-arm circle. By default, arming an audio track also lets you hear the input through the mixer.",
        "Add **OpenStudio NAM Rack** to the FX chain if you are recording guitar or bass, so you hear the tone while you play.",
        "Press `R` to record and Record again or `Space` to finish. `Ctrl+R` and numpad `*` are aliases. The new clips appear selected together on the timeline.",
        "Save with `Ctrl+S`. Projects use the `.osproj` extension. Back up older sessions and keep the older app for projects that need conversion.",
      ],
    },
    {
      type: "callout",
      tone: "note",
      label: "Importing instead",
      text: "Prefer to start from a file? **Insert → Media file…** (or the `Insert` key) places WAV, AIFF, FLAC, MP3, or OGG audio at the playhead on the selected track.",
    },

    { type: "h2", id: "project-tabs", text: "Keep another project open" },
    {
      type: "p",
      text: "Stop playback and finish recording, launcher capture or rendering. Under **File → Project Tabs**, choose **New Project Tab** or **Open Project in New Tab…**. You can keep up to eight projects open. Only the active tab plays. Each project keeps its own unsaved edits, selection and Undo history. Devices and preferences are shared.",
    },
    {
      type: "p",
      text: "Opening a project already in another tab brings its existing edits forward. To reload it in Safe Mode, save your work and close that tab first. Check every modified tab before quitting.",
    },
    {
      type: "p",
      text: "Use **Save Tab Session** to keep a local checkpoint of your tabs and views. Choose **Restore Tab Session** from a single empty, unmodified project. Restored tabs are marked modified and do not recover Undo history after restart. Keep saving your project files and backing up their media.",
    },
  ],
};

export default doc;
