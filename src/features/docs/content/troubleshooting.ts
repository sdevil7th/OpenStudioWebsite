import { REPO } from "@/data/siteContent";
import { SITE_PATHS } from "@/constants/routes";
import type { DocContent } from "../types";

const doc: DocContent = {
  updated: "2026-12-30",
  appReference: { commit: "3f6910e9adfad45d4949405bd30cabf3f139c34b", channel: "release", version: "0.1.10" },
  blocks: [
    {
      type: "p",
      text: `Start with the symptom you see. These steps use the default OpenStudio profile. Substitute \`Cmd\` for \`Ctrl\` on macOS. For settings, see [Audio setup](${SITE_PATHS.docs}/audio-setup), [Plugins & scanning](${SITE_PATHS.docs}/plugins-and-scanning) or [Keyboard shortcuts](${SITE_PATHS.docs}/keyboard-shortcuts). Search the [issue tracker](${REPO.issues}) before filing a new report.`,
    },

    { type: "h2", id: "install-and-launch", text: "Install and first launch" },
    {
      type: "p",
      text: `Choose your platform on the [download page](${SITE_PATHS.download}). For a blocked disk image, see [Mac installation](${SITE_PATHS.docs}/troubleshooting#mac-install). For a .deb or AppImage, see [Linux installation](${SITE_PATHS.docs}/troubleshooting#linux-install).`,
    },
    { type: "h3", text: "Windows protected your PC" },
    {
      type: "p",
      text: `The direct Windows installer for 0.1.10 is unsigned. SmartScreen may warn that the app is unrecognized. The [Microsoft Store](https://apps.microsoft.com/detail/9N3MQ442VXGW) handles installation separately and may offer an earlier version until certification finishes.`,
    },
    {
      type: "ol",
      items: [
        `On the [OpenStudio releases page](${REPO.releases}), find the version you downloaded. Under **Assets**, open **OpenStudio-checksums.txt** and find **OpenStudio-Setup-x64.exe**.`,
        "Open **Command Prompt**. Type `certutil -hashfile`, add a space, drag the installer into the window, then add a space and type `SHA256`. Press **Enter**. Compare the full result with the published checksum.",
        "Stop if the checksum differs, the source is unfamiliar or Windows reports a threat. If you trust the verified download, double-click the installer.",
        "If SmartScreen shows **Windows protected your PC**, click **More info**. Check the file name and choose **Run anyway** if available.",
        "Windows may ask whether to allow the installer to make changes. Check the name again before choosing **Yes**. Finish the setup wizard and open **OpenStudio** from Start.",
      ],
    },
    {
      type: "callout",
      tone: "note",
      label: "No Run anyway button?",
      text: "Smart App Control or an organization’s policy may block the installer. Leave those protections on. Try the Microsoft Store or ask your administrator for help.",
    },
    { type: "h3", text: "The Windows app opens to a blank window" },
    {
      type: "p",
      text: "If startup offers **Repair Dependencies**, run it and wait for the installers to finish. OpenStudio checks WebView2 again before continuing. If the window is still blank, note the exact error and collect an offline support report after closing the app.",
    },

    { type: "h2", id: "mac-install", text: "Mac installation and first launch" },
    {
      type: "p",
      text: "If the alert says “OpenStudio-macOS.dmg” Not Opened and offers only **Move to Trash** and **Done**, click **Done**. OpenStudio 0.1.10 uses an ad hoc signature and hasn’t been notarized by Apple. macOS can ask you to approve the disk image and then the installed app separately.",
    },
    { type: "h3", text: "Check the disk image first" },
    {
      type: "ol",
      items: [
        `Find your version on the [OpenStudio releases page](${REPO.releases}). Under **Assets**, open **OpenStudio-checksums.txt** and find the line for **OpenStudio-macOS.dmg**.`,
        "Open **Terminal**. Type `shasum -a 256`, add a space, then drag the downloaded DMG from Finder into Terminal. Press **Return**.",
        "Compare all 64 characters at the start of the result with the checksum for the DMG. A match means the file matches that release.",
      ],
    },
    {
      type: "callout",
      tone: "warn",
      label: "When to stop",
      text: "Only continue if you trust the source and the checksum matches. If macOS says the file is damaged or contains malware, do not open it.",
    },
    { type: "h3", text: "Open the disk image" },
    {
      type: "ol",
      items: [
        "Double-click the DMG in Finder. If the disk image opens, continue to the next section. If Apple can’t verify it, click **Done**.",
        "Open the Apple menu → **System Settings → Privacy & Security**. Scroll down to **Security**. On macOS Monterey, use **System Preferences → Security & Privacy → General**.",
        "Find **OpenStudio-macOS.dmg**, click **Open Anyway** and confirm **Open**. Use Touch ID or your Mac login password if asked.",
      ],
    },
    { type: "h3", text: "Copy the apps and open OpenStudio" },
    {
      type: "ol",
      items: [
        "Inside the disk image, drag **OpenStudio** and the optional **OpenStudio Support** app to the same **Applications** folder. Moving the .dmg file alone won’t install them.",
        "Eject the disk image in Finder. Go to the Applications folder you chose and double-click **OpenStudio**.",
        "If Apple can’t verify **OpenStudio**, click **Done**. Go back to **System Settings → Privacy & Security** and scroll down to **Security**.",
        "This time look for **OpenStudio** instead of the DMG. Click **Open Anyway**, authenticate if prompted and confirm **Open**.",
        "If you later open **OpenStudio Support** and see the same alert, click **Done** and choose **Open Anyway** for **OpenStudio Support** in Privacy & Security. Microphone and folder access are separate permissions.",
      ],
    },
    {
      type: "p",
      text: "Can’t see **Open Anyway**? [Apple’s guide](https://support.apple.com/guide/mac-help/open-a-mac-app-from-an-unknown-developer-mh40616/mac) says it appears for about an hour after a blocked attempt. Try opening the file again, click **Done** and return to **Privacy & Security**. On a managed Mac, your administrator may restrict this option.",
    },

    { type: "h2", id: "linux-install", text: "Linux installation and permissions" },
    {
      type: "p",
      text: `For x86-64 Ubuntu 22.04+ (including 24.04) or Ubuntu-based Linux Mint, choose the .deb. On the [OpenStudio releases page](${REPO.releases}), open **OpenStudio-checksums.txt** under **Assets** for your version. In Terminal, type \`sha256sum\`, add a space, drag in the downloaded file and press **Enter**. Check the full result against that file’s entry. Stop if it differs.`,
    },
    { type: "h3", text: "The .deb opens Archive Manager" },
    {
      type: "ol",
      items: [
        "Close Archive Manager without extracting anything. Right-click the .deb in your file manager and choose **Open With** or **Open With Other Application**.",
        "Choose **Ubuntu App Center or Software**, **Software Install**, or **Linux Mint’s package installer**. If none appears, install a package installer from your distribution’s software center.",
        "Click **Install** or **Upgrade** and authenticate when asked. Open **OpenStudio** from the application menu as your usual user.",
      ],
    },
    { type: "h3", text: "The optional AppImage won’t open" },
    {
      type: "ol",
      items: [
        "Right-click the verified AppImage and choose **Properties → Permissions**. Select **Allow executing file as program** or **Is executable**, depending on your file manager.",
        "If there’s no checkbox, open Terminal. Type `chmod +x`, add a space, drag that AppImage into the window and press **Enter**.",
        "Double-click the AppImage itself. If a drive blocks execution, move the file to your home folder and check its permissions again. The AppImage needs compatible GTK and WebKit libraries. Some features also need FFmpeg.",
      ],
    },

    { type: "h2", id: "ai-tools-and-voices", text: "AI Tools and voices" },
    { type: "h3", text: "AI Tools are missing, or a generation dialog says the runtime is absent" },
    {
      type: "p",
      text: "Recording and editing do not require the optional AI Tools. Install the runtime and model for the feature you want to use.",
    },
    {
      type: "ol",
      items: [
        "Click **AI** at the top right. You can also choose **Open AI Tools Setup** from Stem Separation.",
        "Choose the model, review its requirements and confirm installation. When it is ready, close setup and retry the task.",
        `See [AI Tools setup](${SITE_PATHS.docs}/ai-runtime-setup) for what is installed and how to keep it offline.`,
        `For a missing speech voice, check the selected language and open **AI Tools Setup** from [Speech & Voices](${SITE_PATHS.docs}/speech-and-dubbing). A voice reference alone does not install a model.`,
      ],
    },

    { type: "h3", text: "My voice is missing or the reading ends early" },
    { type: "p", text: `Stop playback and select one WAV clip with 3–15 seconds of clear speech. Right-click it and choose **Use as voice reference…**. If the language is Hindi or Bengali, check [which model to install](${SITE_PATHS.docs}/ai-runtime-setup#voice-setup). For IndicF5, confirm the words in the original recording. If Qwen3-TTS cannot finish a line after its automatic retry, split it into shorter sentences and generate each one.` },
    { type: "h3", text: "I can’t insert an approved translation" },
    { type: "p", text: `If you edited the source line, [review the translation again](${SITE_PATHS.docs}/speech-and-dubbing#prepare-translation). Check the audio file is still the approved take. For a line already on the timeline, use **Replace on timeline** after approving the new reading.` },

    { type: "h3", text: "macOS asks about Keychain when I use a saved voice" },
    {
      type: "p",
      text: `Saved references use the Keychain for the Mac account that created them. Use that account and check that the login Keychain is unlocked. See [Voice reference setup](${SITE_PATHS.docs}/speech-and-dubbing#voice-reference) before trying another recording.`,
    },

    { type: "h2", id: "sound-and-performance", text: "No sound, latency, crackle, high CPU" },
    { type: "h3", text: "Transport says Playing but there is no sound" },
    {
      type: "ol",
      items: [
        "Open **View → Audio Settings…** and confirm the output device.",
        "Check the interface is powered on and connected.",
        "Check no track is muted and the master fader is up.",
        "Look for a lit **S** button. Turning on Solo silences tracks that have neither **Solo** nor **Solo Safe** enabled.",
        "On ASIO, make sure no other application holds the driver exclusively.",
      ],
    },
    { type: "h3", text: "Noticeable delay between playing and hearing it" },
    {
      type: "ol",
      items: [
        "On Windows, switch to **ASIO**.",
        "Lower the **Buffer Size** to 128 or 256.",
        "Close other audio applications competing for the device.",
        "If the smaller buffer crackles, raise it one step until stable.",
      ],
    },
    { type: "h3", text: "Pops, clicks, or crackle during playback or recording" },
    {
      type: "ol",
      items: [
        "Raise the **Buffer Size** to 512 or 1024.",
        "Freeze CPU-heavy tracks: right-click the track → **Freeze Track**.",
        "Reduce the number of active plugins.",
        "Close unnecessary background applications.",
        "Update your audio interface driver.",
      ],
    },
    { type: "h3", text: "CPU usage stays high" },
    {
      type: "ol",
      items: [
        "Freeze tracks with heavy plugins.",
        "Increase the buffer size.",
        "Remove or bypass plugins you are not using.",
        "Reduce the number of simultaneous tracks.",
        "Close the Mixer and unused plugin editors to reduce display work.",
      ],
    },

    { type: "h2", id: "plugins", text: "Plugins" },
    { type: "h3", text: "An installed plugin does not appear in the list" },
    {
      type: "ol",
      items: [
        "Check it is installed in a standard VST3 directory.",
        "Open the FX Chain panel and click **Scan** to rescan.",
        "Confirm it is a 64-bit plugin. VST3 is the most mature path; CLAP and LV2 compatibility varies by plugin and build.",
        "Check the plugin file is not corrupted; reinstall it if in doubt.",
      ],
    },
    { type: "h3", text: "A plugin crashes, hangs, or makes noise" },
    {
      type: "ol",
      items: [
        "Save your work. Close the affected project tab first, then open a copy in Safe Mode with `Ctrl+Shift+O`. Saved instruments and effects are skipped. Keep the original file intact.",
        "Add plugins one at a time in the copy to find the culprit.",
        "Check the plugin's documentation for channel configuration requirements.",
        "Update the plugin to its latest version.",
        "Remove and re-add the plugin to reset its state.",
      ],
    },

    { type: "h2", id: "tone3000-return", text: "NAM Rack still says “Connecting…”" },
    {
      type: "ul",
      items: [
        "**The tone list is open.** After signing in, select a tone or click the **×** in TONE3000’s toolbar to connect without one. Leave the browser tab open until you see **Connected to OpenStudio**.",
        "**The browser says Connected to OpenStudio.** Switch back to NAM Rack. If you used the toolbar ×, the message **Tone selection canceled** means you skipped choosing a tone. Your account is connected.",
        `**You closed the browser tab.** Check NAM Rack first. If it still says **Connecting…**, click **Cancel** if available or wait for the request to time out (up to 10 minutes). Choose **Connect TONE3000** and [repeat the sign-in steps](${SITE_PATHS.docs}/nam-rack-setup#tone3000-sign-in).`,
      ],
    },

    { type: "h2", id: "recording-and-midi", text: "Recording and MIDI" },
    { type: "h3", text: "Record is greyed out, or the recorded clip is empty" },
    {
      type: "ol",
      items: [
        "Finish any render, track freeze or previous take, then arm a track.",
        "Confirm the **Input Device** in Audio Settings.",
        "Check the channel on every armed track. If you need input 5, enable inputs 1 through 5. For a stereo pair, both sides must be available. A missing channel can prevent the entire take from starting.",
        "Watch the track header's activity meter to confirm signal is arriving.",
        "If you use punch recording, check that playback reaches the punch range.",
      ],
    },
    { type: "h3", text: "macOS: the input shows in Audio Settings but records silence" },
    {
      type: "p",
      text: "macOS gates every audio input, interfaces included, behind the **Microphone** permission.",
    },
    {
      type: "ol",
      items: [
        "Quit OpenStudio.",
        "Enable OpenStudio under **System Settings → Privacy & Security → Microphone**.",
        "Relaunch, reselect the input, arm a track, and check the meter.",
        `If OpenStudio is not in the list, reset the permission for the app bundle only; the command is in [Audio setup](${SITE_PATHS.docs}/audio-setup).`,
      ],
    },
    { type: "h3", text: "Recorded clips play, but an armed audio input is silent" },
    {
      type: "p",
      text: `Check the input meter, mute and routing. Stop transport and open **Options → Preferences → General → Audio input monitoring**. **Automatic** plays armed inputs through the mixer. Under **Manual**, enable **Monitor** on the track. Under **Direct**, listen through the interface mixer. Choose Automatic if you need to hear NAM Rack live. See [Audio setup](${SITE_PATHS.docs}/audio-setup#input-monitoring).`,
    },
    { type: "h3", text: "A take stopped early" },
    {
      type: "p",
      text: `Stop recording and listen to the saved part of each track. For **Recording storage failed**, check free space on the recording drive and pause any large transfers. For an input gap, check the device and enabled channels. After a crash, try [Recover a recording](${SITE_PATHS.docs}/recording-and-editing#recover-a-take) before recording again.`,
    },
    { type: "h3", text: "A MIDI controller disappears or the input meter stops responding" },
    {
      type: "ol",
      items: [
        "Connect and power the controller. OpenStudio tries to reopen a disconnected MIDI input automatically. Focus the input selector to refresh the list.",
        "If the device is missing, check its driver and USB connection. On Windows, look in Device Manager under Sound, video, and game controllers.",
        "Check the track input and channel. Arm the track and play a note. If the meter stays idle, stop playback and recording and click **Reconnect** beside the input selector. With **All Inputs**, choose the device from the reconnect menu.",
        `Make a short test recording. If **No MIDI events recorded** appears, check the named tracks even if you see a new audio clip. See [Recording MIDI](${SITE_PATHS.docs}/midi-and-piano-roll#recording-midi).`,
      ],
    },

    { type: "h2", id: "projects-and-media", text: "Projects and media" },
    { type: "h3", text: "Open Project brings back my unsaved changes" },
    {
      type: "p",
      text: `Opening a path already in a [project tab](${SITE_PATHS.docs}/getting-started#project-tabs) activates its existing session. Save the edits you want to keep before closing that tab. To restore a saved tab session, start from one empty, unmodified project.`,
    },
    { type: "h3", text: "A session was interrupted or an update is waiting" },
    {
      type: "p",
      text: "Choose **File → Check Interrupted Session Recovery…**. If two categories appear, choose **Project copies**. Select **Restore copy** to open an unsaved project. Check the tracks, then use **File → Save Project As…** with a new name. If an effect prevents recovery, try **Open without plugins for troubleshooting**. Keep the original project. Finish recovery before retrying an update.",
    },
    { type: "h3", text: "OpenStudio pauses a tab switch or queued render" },
    {
      type: "p",
      text: `Check the open project first. If you edited it while a save or switch was pending, save the latest changes and try again. Reconnect any drive holding [NAM Rack files](${SITE_PATHS.docs}/nam-rack-setup#presets-and-recall). The job stays pending if OpenStudio cannot restore your session safely. For a job that reports an output or encoder error, see [Saved render jobs](${SITE_PATHS.docs}/rendering-and-export#saved-jobs).`,
    },
    { type: "h3", text: "The video or its original sound is missing" },
    {
      type: "p",
      text: `Select the video segment in **View → Video & Export…**. Open **Edit selected video clip → Source files**. Use **Locate original picture** if you moved the movie, then **Rebuild linked audio** if its prepared WAV is missing. For an intentional audio removal, use **Restore original audio**. See [Linked video and export](${SITE_PATHS.docs}/rendering-and-export#video).`,
    },
    { type: "h3", text: "Clips are empty or show a missing file warning" },
    {
      type: "p",
      text: "Moving or deleting audio can break project references. Use the Missing Media dialog when opening a project, or fix several references together in the Media Pool.",
    },
    {
      type: "ol",
      items: [
        "Stop playback and open **File → Project Manager / Media Pool… → Media**. Select **Check files**.",
        "Use **Locate…** for a known file or **Search folder…** to find candidates by name. Choose the matching recording explicitly. If the search hits its limit, choose a narrower folder.",
        "Review the full paths and choose **Apply relinks**. One Undo reverses the batch. Verify playback and save. Use **Collect audio copy…** to create a separate project folder with the audio.",
      ],
    },
    {
      type: "callout", tone: "warn", label: "Before cleaning a project folder",
      text: "Back up the folder before using **File → Clean Project Directory...**. Check each candidate against other projects, backups and plugin resources. Confirmed deletion is permanent.",
    },
    { type: "h3", text: "OpenStudio says it could not reset the project" },
    {
      type: "p",
      text: "If a reset stopped after removing part of the session, OpenStudio blocks saving to protect the last good copy. Reopen the saved project or use **File → Check Interrupted Session Recovery…** to look for a recovery copy. Check the tracks and effects before you resume editing.",
    },
    { type: "h3", text: "The project will not save" },
    {
      type: "ol",
      items: [
        "Check the target directory is writable.",
        "Try **File → Save Project As…** (`Ctrl+Shift+S`) to a different location.",
        "Check free disk space.",
        "Check antivirus software is not blocking writes.",
        "If OpenStudio reports that it could not fully restore a project, effect or media link, a different folder will not resolve it. Follow the recovery prompt and reopen the last good saved project before editing further.",
      ],
    },
    { type: "h3", text: "Audio clips have no waveform" },
    {
      type: "ol",
      items: [
        "Wait a moment on first load; the peak cache is being built.",
        "Waveforms come from `.ospeaks` sidecar files, which the app regenerates when needed. Deleting a peak-cache sidecar does not delete the source audio.",
        "Check the referenced audio file exists and is readable.",
        "Zoom in or out to force a refresh.",
      ],
    },

    { type: "h2", id: "rendering", text: "Rendering" },
    { type: "h3", text: "The rendered file is silent" },
    {
      type: "ol",
      items: [
        "Check the Start and End times cover where the clips are.",
        "Check **Source**: Master mix for the whole song, specific tracks for stems.",
        "Check no track or clip is muted.",
        "Confirm the project plays back audibly before rendering.",
        "Render once with **Entire project** bounds to rule out a bounds problem.",
      ],
    },
    {
      type: "callout",
      tone: "note",
      label: "MP3, OGG, and render controls",
      text: "Windows packages include FFmpeg. On macOS and Linux, check that a system `ffmpeg` is on your `PATH` for MP3 or final sample-rate conversion. OGG Vorbis has a built-in encoder. For missing tags, enable **Embed file metadata** and choose WAV or MP3. OGG omits ISRC. FLAC and AIFF skip these fields.",
    },

    { type: "h2", id: "ai-and-pitch", text: "Stem separation and pitch windows" },
    { type: "h3", text: "Separate Stems fails or runs out of memory" },
    {
      type: "ol",
      items: [
        "Start with a short excerpt. Check **AI Tools Setup → This computer** and the requirements for your chosen model. Try **CPU only** to check whether the problem is specific to the GPU. DeFormer can take minutes even on a short clip.",
        "For BS-RoFormer SW, read **Processing details** in **Separate Stems**. Try **Process in 30-second sections to reduce memory use** for long recordings. The result can change near section boundaries. **Use rolling output buffers** needs temporary disk space and is available on supported Windows and Linux configurations.",
        "For BS-RoFormer SW runtime repair, choose that model in **AI Tools Setup**. Open **Maintenance and diagnostics → Repair Stem Separation**. Save your work, close every OpenStudio session and reopen the app. For an installed DeFormer model, use **Verify and repair** on its own setup page.",
        `See [AI Tools setup](${SITE_PATHS.docs}/ai-runtime-setup#stem-memory) for supported configurations and precision tradeoffs. These controls may be absent in older releases. Ordinary failures appear in the dialog; full per-run logs and memory sampling require an explicitly launched qualification run.`,
      ],
    },
    { type: "h3", text: "A reopened detached pitch editor stays blank" },
    {
      type: "p",
      text: "Focus the window, then try **Dock** and **Detach** on the same clip. To locate floating plugin editors, open **File → Project Manager / Media Pool… → FX & windows** and choose **Focus window**. If the problem persists, include the editor, app version, display scale and monitor layout in your report.",
    },

    { type: "h2", id: "offline-support", text: "Create an offline support report" },
    {
      type: "p",
      text: "**OpenStudio Support** runs separately. Save and close OpenStudio before collecting evidence or inspecting a file. Keep it closed until the operation finishes. Support requires no terminal or separate Python installation and does not upload reports automatically.",
    },
    {
      type: "kv",
      rows: [
        ["Windows", "Open **OpenStudio Support** from Start; portable folders include `OpenStudioSupport.exe`."],
        ["macOS", "Open **OpenStudio Support.app** in Finder after quitting OpenStudio. It runs independently. After an in-app upgrade, copy Support from the matching DMG. Select **OpenStudio.app** in **App executable (optional)** to include its build identity."],
        ["Linux DEB / RPM", "Open **OpenStudio Support** from the desktop application menu."],
        ["Linux AppImage", "On the [download page](/download#linux), choose **AppImages with OpenStudio Support** when available. Extract the archive and open **OpenStudioSupport-…AppImage** after closing the DAW."],
      ],
    },
    {
      type: "ol",
      items: [
        "Select **Collect existing evidence**, describe what happened, and choose **Run selected operation**. Alternatively choose **Inspect audio export** or **Inspect MIDI export** and select the existing file.",
        "Choose **Open output folder** and read the results. Collection can include existing plugin scan failures, filtered audio/plugin settings and recording recovery fault metadata; missing evidence cannot establish that a session was fault-free.",
        "After reviewing the files, choose **Create reviewed ZIP**, tick the review confirmation and run it. Attach the resulting ZIP to your support request yourself.",
        "Close Support before opening OpenStudio again. Keep the app version and a short description of the problem with your report.",
      ],
    },
    {
      type: "callout",
      tone: "warn",
      label: "Review before sharing",
      text: "Read the files before sharing. Evidence collection excludes original media and projects, but notes and paths may still contain private information. Leave optional crash dumps unchecked unless you intend to share unredacted process memory. Missing timing or recovery data cannot rule out a glitch. Export inspection cannot judge sound quality.",
    },

    { type: "h2", id: "keyboard-shortcuts", text: "Keyboard shortcuts" },
    { type: "h3", text: "A shortcut does nothing" },
    {
      type: "ol",
      items: [
        "Click the timeline or a panel so the main window has focus.",
        "Ordinary typing, native text-editing keys and input-method composition belong to text fields. Global modifier shortcuts can still work there. Native plug-in editors may consume their own keys; return focus to the main window to use host shortcuts.",
        "Open **Help → Keyboard, Mouse & Trackpad** for the effective map. `F1` opens the Help Reference, not the key map.",
        "Check the selected profile, any platform override, and whether the action is intentionally unassigned.",
        "Check the action's scope. Timeline, Piano Roll, Pitch Editor, Mixer, automation, browser, plug-in, track-control, and modal bindings only fire in their own context.",
        "With a custom profile active, choose **Inherit** for the binding or reset the profile to compare against its base map.",
      ],
    },
  ],
};

export default doc;
