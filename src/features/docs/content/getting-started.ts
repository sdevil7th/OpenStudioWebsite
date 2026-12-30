import { SHOTS } from "@/data/siteContent";
import { SITE_PATHS } from "@/constants/routes";
import type { DocContent } from "../types";

const doc: DocContent = {
  updated: "2026-12-30",
  appReference: { commit: "3f6910e9adfad45d4949405bd30cabf3f139c34b", channel: "release", version: "0.1.10" },
  blocks: [
    {
      type: "p",
      text: "Start with a saved project and a short test take. If you have no microphone or instrument connected, follow the starter session below. It uses sounds included with OpenStudio.",
    },

    { type: "callout", tone: "note", label: "Which version am I using?", text: "These steps cover OpenStudio 0.1.10. If a command is missing, check your installed version and look it up in the Command Palette." },
    { type: "p", text: `Here to narrate a video? Follow [Voice cloning from a track](${SITE_PATHS.docs}/speech-and-dubbing#voice-reference) if you have recorded a sentence. You can also [try a stock voice](${SITE_PATHS.docs}/speech-and-dubbing#first-reading) without a microphone.` },
    { type: "h2", id: "download-and-install", text: "Download and install" },
    {
      type: "p",
      text: `Choose your operating system on the [download page](${SITE_PATHS.download}).`,
    },
    {
      type: "kv",
      rows: [
        [
          "Windows",
          `Double-click the .exe and follow the setup wizard. If you see **Windows protected your PC**, [check the installer and review the SmartScreen warning](${SITE_PATHS.docs}/troubleshooting#install-and-launch). Launch OpenStudio from Start.`,
        ],
        [
          "macOS",
          `Double-click the DMG. If you see only **Move to Trash** and **Done**, click **Done** and follow the [Mac verification and Open Anyway steps](${SITE_PATHS.docs}/troubleshooting#mac-install). Drag OpenStudio and the optional OpenStudio Support app into the same Applications folder. Eject the DMG and open OpenStudio from Applications. If Apple blocks the app too, click **Done** and return to **System Settings → Privacy & Security**. Choose **Open Anyway** beside **OpenStudio**, then **Open**.`,
        ],
        [
          "Linux",
          "On x86-64 Ubuntu 22.04+ (including 24.04) or Ubuntu-based Linux Mint, download the .deb. Open it with **Ubuntu App Center or Software**, or **Linux Mint’s package installer**, install it, then launch OpenStudio from the application menu. If Archive Manager opens, use **Open With** to select the package installer.",
        ],
      ],
    },
    {
      type: "p",
      text: `For the optional AppImage, open **Properties → Permissions** and allow it to run as a program. [Linux installation help](${SITE_PATHS.docs}/troubleshooting#linux-install) covers missing installers and executable permissions.`,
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
      text: "With the main workspace active, press `F1` for the searchable **Help Reference**. Press `Ctrl+Shift+P` for the **Command Palette** to find a command by name.",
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
      text: "On Mac, use **Tab** or **Shift+Tab** to cycle through controls in Audio Settings and the standalone Plugin Browser. With the default shortcuts, **Escape** closes the dialog.",
    },
    {
      type: "p",
      text: "Open **View → Audio Settings…** or click the gear icon in the main toolbar. Pick your audio system and device, choose a sample rate (44.1 or 48 kHz are standard), and start with a 256-sample buffer. Check **Active audio** after applying the settings. If you hear a delay, try 128 samples and listen for clicks.",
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

    {
      type: "callout", tone: "note", label: "Save New Version",
      text: "With `Song.osproj` open, **File → Save New Version** tries to create `Song_v2.osproj`. If that name is taken, both files stay intact and Save still targets the original. Choose **File → Save Project As…** and give the new copy an unused name.",
    },

    { type: "h2", id: "project-tabs", text: "Keep another project open" },
    {
      type: "p",
      text: "Stop playback and finish recording, launcher capture or rendering. Under **File → Project Tabs**, choose **New Project Tab** or **Open Project in New Tab…**. You can keep up to eight projects open. Only the active tab plays. Each project keeps its own unsaved edits, selection and Undo history. Devices and preferences are shared.",
    },
    {
      type: "p",
      text: "Opening a project already in another tab brings its existing edits forward, even if you used a link to the file. To reload it in Safe Mode, save your work and close that tab first. Check every modified tab before quitting.",
    },
    {
      type: "p",
      text: "Use **Save Tab Session** to keep a local checkpoint of your tabs and views. Choose **Restore Tab Session** from a single empty, unmodified project. Restored tabs are marked modified and do not recover Undo history after restart. Keep saving your project files and backing up their media.",
    },
    {
      type: "p",
      text: "You cannot save over another tab’s file. When you restore a session with duplicate paths, only the first tab keeps the path. Review the other copies and use **File → Save Project As…** to give each a new name.",
    },
    {
      type: "p",
      text: `If you edit during a save, check the modified tab and save again before closing it. If OpenStudio stops a tab switch, check for missing media or a disconnected drive. See [Projects and media](${SITE_PATHS.docs}/troubleshooting#projects-and-media).`,
    },
    { type: "h2", id: "video-demo", text: "Add a voice to a screen recording" },
    {
      type: "p",
      text: `Use **View → Video & Export… → Import linked video**. Add an audio track and record one sentence. Select the recorded clip, open **View → Speech & Voices…** and choose **Add my voice**. You can use that clip directly. See [Speech & Voices](${SITE_PATHS.docs}/speech-and-dubbing) for setup and [Video export](${SITE_PATHS.docs}/rendering-and-export#video) to save the finished movie.`,
    },
  ],
};

export default doc;
