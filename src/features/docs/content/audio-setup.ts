import { REPO } from "@/data/siteContent";
import { SITE_PATHS } from "@/constants/routes";
import type { DocContent } from "../types";

const doc: DocContent = {
  updated: "2026-12-28",
  appReference: { commit: "4c8ee7827e9285a9fdfee2e09ac74b934884032c", channel: "development" },
  blocks: [
    { type: "p", text: "Open **View → Audio Settings…** or click the gear in the main toolbar. Choose the device you want to record from and the output you use to listen. Make a short test recording before the session." },

    { type: "h2", id: "interfaces-and-drivers", text: "Interfaces and drivers" },
    {
      type: "p",
      text: "Choose a driver that exposes the channels you need. The track header lists inputs available through that driver.",
    },
    {
      type: "kv",
      rows: [
        [
          "Windows",
          "**ASIO** if your interface ships a driver, and strongly recommended for recording and low-latency monitoring. **WASAPI** is built into Windows and is the fallback. **DirectSound** works but adds latency.",
        ],
        [
          "macOS",
          "CoreAudio, using your interface or the built-in output. There is no separate driver to install for class-compliant devices.",
        ],
        [
          "Linux",
          "Close other clients before opening direct ALSA. For JACK, start a JACK server or use PipeWire’s JACK compatibility layer. Set the server rate and quantum first, then check the accepted values in Audio Settings.",
        ],
      ],
    },
    {
      type: "table",
      head: ["Windows driver type", "What it is"],
      rows: [
        ["ASIO", "Low-latency professional audio drivers, supplied by the interface vendor"],
        ["WASAPI", "Windows Audio Session API, built into Windows 10 and later"],
        ["DirectSound", "Legacy Windows audio, higher latency"],
      ],
    },
    {
      type: "p",
      text: "On Windows you can use WASAPI if your interface has no ASIO driver. Standard Linux builds use ALSA and JACK.",
    },
    {
      type: "callout",
      tone: "note",
      label: "Linux ASIO in development",
      text: "The optional Linux ASIO adapter is available in specially configured source builds. It requires a compatible Linux driver module. Installing the SDK alone will leave the driver list unchanged. The synthetic test driver has no hardware input or output. Windows ASIO drivers do not work with this adapter.",
    },

    {
      type: "p",
      text: "For USB or webcam microphones, select Windows WASAPI or macOS CoreAudio, choose the microphone as Input Device, and select its mono channel on an armed audio track. Grant operating-system microphone permission. A vendor ASIO driver exposes only that interface’s inputs. Mixing a WASAPI input with an ASIO output is not supported by selecting one backend. macOS aggregate devices are configured in Audio MIDI Setup. Verify a real recording with the chosen device pair.",
    },

    { type: "h2", id: "choosing-settings", text: "Choosing the settings" },
    { type: "p", text: "In the Mac development build, use Tab and Shift+Tab to move between controls in **Audio Settings**. With the default shortcuts, Escape closes the dialog." },
    {
      type: "ol",
      items: [
        "Choose the **Audio System**. With ASIO, choose the **ASIO Driver**. Where separate **Input Device** and **Output Device** selectors are available, choose the devices you need. You can set the unused side to **Disabled**, for example when recording without playback.",
        "Check **Sample Rate** and **Buffer Size** after changing the device or WASAPI mode. The new device can have different defaults. Start with its normal rate, often 44.1 or 48 kHz. Try 256 samples for a first test.",
        "Compare **Pending** with **Active audio**. The current device keeps running until you choose **Apply** or **OK**. **Cancel** discards your pending choices.",
        "Click **Apply** and read back the actual rate and buffer. A size offered at a different rate may be unavailable at this one. If the driver accepts different values, review the message and the running settings before recording. **OK** closes the dialog when the request is accepted.",
      ],
    },
    { type: "h3", text: "If the device changes or goes missing" },
    { type: "p", text: "Stop recording before changing the device or opening the ASIO driver panel. Apply any pending changes first. If the device list changes or a query fails, check your cables and use **Retry** to refresh the choices. If audio is unavailable, reconnect and select the device, then choose **Apply** to restart it." },
    { type: "p", text: "A driver error or restart can interrupt a take. OpenStudio stops recording and finalises the retained portion at its original rate. Check the saved clip, input channels and meters before starting another take. Switching devices cannot recover missed audio." },
    { type: "h3", text: "When a file and the project use different rates" },
    { type: "p", text: "The device rate governs recording and playback. Imported audio keeps its source rate by default and OpenStudio converts it during playback. For cached WAV copies, choose **File → Project Settings → Audio import sample rate**. On an existing clip, use **Create [project rate] kHz Project-Rate Copy**. The original stays intact and Undo restores the prior source. If the import conversion is cancelled or unavailable, OpenStudio reports the fallback to the original. Rendering has its own output rate." },

    { type: "h2", id: "buffer-size-and-latency", text: "Buffer size and latency" },
    {
      type: "p",
      text: "A buffer is one block of audio. Smaller blocks give your computer less time to finish the same effects chain. At 48 kHz a 16-sample block lasts about 0.33 ms and a 128-sample block about 2.67 ms. **Driver latency** lists input and output separately from **One processing buffer**. The actual delay you hear also depends on your interface, routing and plugins.",
    },
    {
      type: "table",
      head: ["Buffer in samples", "When to try it"],
      rows: [
        ["8–64", "Only on a driver that offers it. Test every armed track with all monitoring effects active."],
        ["128", "Try this if playing through a software amp feels late at 256."],
        ["256", "Start here for general recording and playback."],
        ["512–1024", "Try a larger block for mixing or when a busy session starts clicking."],
      ],
    },
    { type: "p", text: "Try both a quiet section and the busiest part of the song. If the signal breaks up, raise the buffer one step and repeat. Freeze tracks you no longer need to edit. Several live NAM Racks at 16 samples can still overload the system, even when a short test succeeds." },

    { type: "h2", id: "input-monitoring", text: "Input monitoring" },
    {
      type: "p",
      text: "Stop playback and recording before changing **Options → Preferences → General → Audio input monitoring**. This preference applies across projects on this computer. It leaves MIDI routing, track settings and your interface mixer unchanged.",
    },
    {
      type: "ul",
      items: [
        "**Automatic (when armed)** is the default. Arm an audio track to hear it through the effects and mixer, even while stopped. Click **Monitor** while armed to silence or resume the software return. Disarming clears that override. Turn on **Monitor** while disarmed for a separate continuous return.",
        "**Manual (Monitor button)** lets you arm several tracks and listen through OpenStudio only on tracks where you enable **Monitor** (the headphones button).",
        "**Direct (audio interface)** leaves live monitoring to your interface, even if **Monitor** is on. Set up the mix there. Recorded clips still play through OpenStudio. Live inputs bypass software effects such as NAM Rack. Use Automatic or Manual for live amp audition. Direct disables the software Monitor control on audio tracks.",
      ],
    },
    {
      type: "p",
      text: "Use headphones with speakers off to avoid microphone feedback. An armed audio track still records and shows its dry input level when software monitoring is off. If you hear a delayed second copy of your performance, check whether both OpenStudio and your interface mixer are playing the live input.",
    },
    {
      type: "p",
      text: "Set the buffer before you record. The driver, interface and plugins affect monitoring latency. Leave headroom and aim for dry input peaks around −12 to −6 dB.",
    },

    { type: "h2", id: "macos-microphone-permission", text: "macOS microphone permission" },
    {
      type: "p",
      text: "macOS gates every audio input, including USB and Thunderbolt interfaces, behind the **Microphone** privacy permission. If access was denied, the device still appears in Audio Settings but every recorded sample is silent.",
    },
    {
      type: "ol",
      items: [
        "Quit OpenStudio.",
        "Open **System Settings → Privacy & Security → Microphone** and enable OpenStudio.",
        "Reopen OpenStudio, select the input device again, arm a track, and check the input meter.",
      ],
    },
    {
      type: "p",
      text: "If OpenStudio is missing from that list or the stored decision seems stuck, reset the permission for the installed bundle only. Adjust the path if the app is not in Applications, then relaunch and click **Allow** when asked.",
    },
    {
      type: "code",
      lang: "bash",
      code: 'bundle_id="$(defaults read /Applications/OpenStudio.app/Contents/Info CFBundleIdentifier)"\ntccutil reset Microphone "$bundle_id"',
    },
    {
      type: "callout",
      tone: "warn",
      label: "Scope the reset",
      text: "A bare `tccutil reset Microphone` clears the permission for every application on the machine. Keep the bundle identifier unless that is what you want.",
    },

    { type: "h2", id: "fixing-latency-and-crackle", text: "Fixing latency and crackle" },
    {
      type: "p",
      text: "Start with a dry track and a short recording. Compare the live return, the recorded file and an older clip. That helps separate input, playback and effect problems.",
    },
    {
      type: "table",
      head: ["Symptom", "What to check"],
      rows: [
        ["Live playing feels late", "Use the interface driver. Lower the buffer one step at a time. Bypass high-latency plugins on the track and master, then compare."],
        ["Pops with several effects active", "Raise the buffer and freeze CPU-heavy playback tracks. Close other audio clients. Check for a current interface driver."],
        ["Breaks when seeking through large sessions", "Try replaying the section. Check that the source drive is connected, awake and keeping up with the session."],
        ["Transport runs silently", "Check the active output, track routing, mute, solo, master level and hardware mixer. Close applications holding the device exclusively."],
        ["Clips play but the armed input is silent", "Check the dry meter first. If it moves, check the monitoring mode, Monitor button and track mute. If it stays still, check the selected channel and input device."],
      ],
    },
    { type: "p", text: `If one rack reliably changes the result, include the driver, accepted rate and buffer, track count and effect settings in an [issue report](${REPO.issues}). See [Troubleshooting](${SITE_PATHS.docs}/troubleshooting) for more checks.` },

    { type: "h2", id: "signal-flow", text: "Signal flow" },
    {
      type: "p",
      text: "Follow a monitored input from the selected channel to the speakers. The audio file captures the dry input.",
    },
    {
      type: "code",
      lang: "text",
      code: "Audio input -> Input FX -> Track FX -> pre-fader send tap\n                                      |\n                              Track fader and pan\n                                      |\n                               post-fader send tap\n                                      |\n                          Track output / routed bus\n                                      |\n                           Master FX -> Master output",
    },
    {
      type: "ul",
      items: [
        "Input FX run before the fader, so fader automation does not affect them.",
        "Track insert FX run before the channel fader.",
        "Sends are pre-fader (independent of the fader) or post-fader (follow it), per send.",
        "The master bus receives the tracks and buses routed to it.",
      ],
    },
    {
      type: "p",
      text: `Sends, buses, and the routing matrix are covered in [Mixing & routing](${SITE_PATHS.docs}/mixing-and-routing).`,
    },
  ],
};

export default doc;
