import { SHOTS } from "@/data/siteContent";
import { SITE_PATHS } from "@/constants/routes";
import type { DocContent } from "../types";

const doc: DocContent = {
  updated: "2026-12-30",
  appReference: { commit: "3f6910e9adfad45d4949405bd30cabf3f139c34b", channel: "release", version: "0.1.10" },
  blocks: [
    {
      type: "p",
      text: `Record a guitar riff through NAM Rack, build a drum groove around it and export the mix. Start with [Getting started](${SITE_PATHS.docs}/getting-started) if you have yet to hear playback. This walkthrough uses the default OpenStudio keyboard profile. Use \`Cmd\` for \`Ctrl\` on macOS unless a different shortcut is shown.`,
    },

    { type: "h2", id: "set-the-tempo", text: "Set the tempo and save" },
    {
      type: "ol",
      items: [
        "Click the **BPM** field in the transport bar and type a tempo, or tap `T` in time with the song. Set the **Time Signature** beside it if the song is not in 4/4.",
        "Turn on the metronome. To practise before recording, press `Ctrl+Shift+Space` to play the click on its own. Press the same shortcut to stop it. Open the metronome gear to change the click sound, accents and volume.",
        "Save with `Ctrl+S`. OpenStudio stores recorded WAVs in `Documents/OpenStudio/Audio` by default. Back up the recordings along with your `.osproj` file.",
      ],
    },
    {
      type: "p",
      text: "Setting up the whole band? Choose **Insert → Insert Multiple Tracks...** and enter a count from 1 to 128. Select a type for a suggested name or keep your own prefix. One Undo removes the batch.",
    },

    { type: "h2", id: "record-guitar", text: "Record guitar through the NAM Rack" },
    {
      type: "p",
      text: "Use headphones while setting up the inputs. The track records the dry guitar signal, so you can change the pedal, amp and cabinet settings after the take.",
    },
    {
      type: "ol",
      items: [
        "Press `Ctrl+T` for an audio track. Pick the guitar input in the track header and set it to **Mono**.",
        "Click **FX** on the track header, add **OpenStudio NAM Rack**, select the live instrument input inside the rack, and choose the **Guitar** or **Bass** profile.",
        "Load a local `.nam` file, or choose **Connect TONE3000** and sign in. In the browser, select a tone or click the **×** in TONE3000’s toolbar to choose one later. Wait for **Connected to OpenStudio**, then switch back to NAM Rack.",
        "For a pack with several captures, click **View Captures**, choose one, click **Audition**, then **Use**.",
        "Check the topology badge. **RAW / AMP ONLY** needs a cabinet IR in the Cab stage; **CAB EMBEDDED** is a full rig and bypasses it.",
        "Set the input trim, then open the tuner. It listens to the dry input.",
        "With the default Automatic monitoring, click the record-arm circle to hear the guitar through the amp, even while stopped. Check the dry level at your interface and aim for input peaks around −12 to −6 dB.",
        "Press `R` and wait for the recording indicator before playing. Press Record again or `Space` to finish. `Ctrl+R` and numpad `*` also record.",
        "Check that your new take is selected on the timeline. Disarm the track, press `Home` to return to the start and press `Space` to listen back. If you want to discard the take, stop playback, check the selection and press `Delete`. Undo brings it back.",
      ],
    },
    {
      type: "p",
      text: "If the guitar crackles, stop recording and check the buffer your driver actually opened in Audio Settings. Raise it one step and repeat the same passage. Test with all the tracks you intend to monitor. A larger buffer gives the computer more time and adds monitoring delay.",
    },
    {
      type: "shot",
      src: SHOTS.recordingSession,
      alt: "An armed audio track with input monitoring on, recording a take",
      caption: "Armed, monitoring through the FX chain, recording.",
    },
    {
      type: "p",
      text: `For several takes, drag horizontally on the ruler to set the project range, enable looping and record several passes in one session. Shift-drag sets the separate edit time selection. See [Recording & editing](${SITE_PATHS.docs}/recording-and-editing) for comping and [NAM Rack setup](${SITE_PATHS.docs}/nam-rack-setup) for pedals and amp settings.`,
    },
    {
      type: "callout",
      tone: "note",
      label: "Where do I get a capture?",
      text: `OpenStudio includes no captures or cabinet IRs. Bring your own files or [connect to TONE3000](${SITE_PATHS.docs}/nam-rack-setup#tone3000-sign-in) to browse the community library.`,
    },

    { type: "h2", id: "add-midi-drums", text: "Add a MIDI drum part" },
    {
      type: "ol",
      items: [
        "Disarm the guitar track. Stop playback and move the playhead to the start of the riff. Choose **View → Drum Editor & Step Sequencer...** and click **Create drum track** to add OpenStudio Drums.",
        "Set **Steps** to 16 and choose a straight sixteenth-note grid. Try kick on steps 1 and 9, snare on 5 and 13, and hi-hat on every other step. Click each cell or move with the arrow keys and press `Enter`.",
        "Choose **Preview pattern** to hear the drums alone. Soften alternating hi-hat hits with **Velocity**. Try a little **Swing (%)**. Use **Save pattern** to keep the pattern in this project.",
        "Choose **Use playhead**, set **Repeats** to cover the riff and click **Insert as MIDI**. Play the arrangement to hear both parts together. To revisit the pattern, select its clip and choose **Edit → Edit Selected Drum Pattern...**.",
        "Prefer to play the part? Skip insertion, select the kit or keyboard in the drum track’s MIDI input selector and arm it. Check the input meter before pressing `R`. Press `Space` to finish and double-click the clip to edit the notes in the Piano Roll.",
        "To tighten selected notes in the Piano Roll, choose **Quantize preset** and click **Apply**. Press `Q` to repeat the last settings.",
      ],
    },
    {
      type: "callout",
      tone: "note",
      label: "Make a variation",
      text: `The **Chance (%)** setting gives you different hits when you choose **New variation**. A clip keeps the decisions you heard in preview. After manual note or trim edits, use **Insert copy as MIDI** to keep both versions. See [MIDI & piano roll](${SITE_PATHS.docs}/midi-and-piano-roll).`,
    },

    { type: "h2", id: "tidy-the-take", text: "Tidy the take" },
    {
      type: "p",
      text: "Undo an edit with `Ctrl+Z`. Open the history with `Ctrl+Alt+Z` (`Cmd+Ctrl+Z` on macOS). Choose the audio clip on its own before editing so you leave the drum part in place.",
    },
    {
      type: "ol",
      items: [
        "**Split.** Select the audio clip, put the playhead where the mistake starts and press `S`. Repeat at the end. Select the middle piece and press `Delete`.",
        "**Trim.** Hover a clip edge until the resize cursor appears and drag inward to hide the count-in, or outward to reveal audio you trimmed away.",
        "**Fade.** Hover the top-left or top-right corner and drag the handle inward. **Auto-Crossfade** in the main toolbar crossfades overlapping clips on one track automatically.",
      ],
    },

    { type: "h2", id: "quick-mix", text: "A quick mix with a bus and a snapshot" },
    {
      type: "ol",
      items: [
        "Press `Ctrl+M` to open the mixer. Double-click a fader to return it to 0 dB.",
        "Start with every fader at unity and pull down whatever is loudest first, watching the master meter on the left.",
        "Select the guitar and drum tracks and choose **Insert → Create Bus from Selected Tracks**. OpenStudio makes a bus with a send from each track.",
        "Click the bus's **FX** button and add **OpenStudio Reverb**. In each strip's sends area, set the level and pick pre- or post-fader.",
        "Click **Save** in the Mixer Snapshots toolbar and name it. Try another balance, save that too, and click either name to switch.",
      ],
    },
    {
      type: "shot",
      src: SHOTS.mixerMeters,
      alt: "The mixer panel with channel strips, sends, and the master strip",
      caption: "Mixer docked below the arrangement. Master is always on the left.",
    },
    {
      type: "p",
      text: `To hear the groove on its own, click **S** on the drum track. Click it again to hear the whole mix before exporting. See [Mixing & routing](${SITE_PATHS.docs}/mixing-and-routing#volume-pan-solo-mute) for Solo, sends and automation.`,
    },

    { type: "h2", id: "render", text: "Render the song" },
    {
      type: "ol",
      items: [
        "Press `Ctrl+Alt+R` (macOS: `Cmd+Ctrl+R`) or open **File → Render…**.",
        "Set **Source** to **Master mix** and **Bounds** to **Entire project**.",
        "Choose a folder and a file name. Use `$project` or `$date` to include the project name or date.",
        "Choose **WAV** and a bit depth. Add a **Tail** in milliseconds if the reverb rings past the last clip. Enable **Embed file metadata** to add a title and artist.",
        "Turn on **Add to project after render** if you want the bounce back on the timeline, then render. **Add to Queue** parks the job in **View → Render Queue** instead.",
      ],
    },
    {
      type: "callout",
      tone: "warn",
      label: "MP3 and OGG",
      text: `OpenStudio includes an OGG Vorbis encoder. MP3 encoding and final sample-rate conversion use FFmpeg. Windows packages include it. On macOS and Linux, check that \`ffmpeg\` is on your \`PATH\`. See [Rendering & export](${SITE_PATHS.docs}/rendering-and-export) for stems, regions and DDP.`,
    },

    { type: "h2", id: "where-next", text: "Where next" },
    {
      type: "ul",
      items: [
        `[Audio setup](${SITE_PATHS.docs}/audio-setup) if monitoring felt late or you heard crackle.`,
        `[Plugins & scanning](${SITE_PATHS.docs}/plugins-and-scanning) if an instrument did not show up in the browser.`,
        `[Keyboard shortcuts](${SITE_PATHS.docs}/keyboard-shortcuts) to switch to a profile that matches the DAW you came from.`,
        `[Troubleshooting](${SITE_PATHS.docs}/troubleshooting) for anything that did not behave as described here.`,
      ],
    },
  ],
};

export default doc;
