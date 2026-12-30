import { SHOTS } from "@/data/siteContent";
import { SITE_PATHS } from "@/constants/routes";
import type { DocContent } from "../types";

const doc: DocContent = {
  updated: "2026-12-19",
  appReference: { commit: "9d99538bf0e789d3592ba425c0c1e1a375c70238", channel: "coordinated", version: "0.1.10" },
  blocks: [
    {
      type: "p",
      text: "For a recorded vocal or solo instrument, use **Edit Pitch** to adjust individual notes. While tracking, add **OpenStudio Pitch Correct** as an effect to hear correction in real time. Check which path you are hearing before comparing takes.",
    },

    { type: "h2", id: "what-it-is", text: "What the Pitch Editor is" },
    {
      type: "p",
      text: "Select an audio clip on the timeline and press `P` in the default OpenStudio keyboard profile. The editor shows each detected note on a piano grid, with its pitch contour drawn through it. Zoom in to inspect slides and vibrato. The arrangement keeps its own zoom and scroll position.",
    },
    { type: "p", text: "Choose **Detach** to work in a separate window, **Focus** to bring it forward or **Dock** to return. Your notes, selection and history travel with the editor. Closing the window keeps committed edits on the clip." },
    {
      type: "shot",
      src: SHOTS.pitchEditor,
      alt: "The OpenStudio Pitch Editor showing note blobs and a pitch contour on a piano grid",
      caption:
        "Note blobs on the piano grid with the detected contour. The scale and key controls decide where notes snap.",
    },
    {
      type: "p",
      text: `This is different from the clip-level **pitch shift** in the arrangement, which transposes a whole clip and, like time stretch, uses FFmpeg on macOS and Linux. The Pitch Editor works note by note. It is also separate from hosting a third-party pitch editor over ARA; see [Plugins & scanning](${SITE_PATHS.docs}/plugins-and-scanning) for that path.`,
    },

    { type: "h2", id: "tools", text: "The tools" },
    {
      type: "p",
      text: "With the Pitch Editor focused, the default OpenStudio profile uses `V` for Select and `2` through `6` for the remaining tools in the order below.",
    },
    {
      type: "table",
      head: ["Tool", "What it changes"],
      rows: [
        ["**Select**", "Selects notes; dragging vertically changes their centre pitch."],
        ["**Drift**", "The slow pitch movement within a note, without touching its centre."],
        ["**Vibrato**", "The amount of periodic pitch movement within a note."],
        ["**Trans**", "How one note moves into the next: the shape and speed of the slide between them."],
        ["**Draw**", "Freehand editing of the contour itself."],
        [
          "**Split**",
          "Divides one detected note into two, for when segmentation merged two pitches or a phrase needs a cut.",
        ],
      ],
    },
    {
      type: "p",
      text: "Use Up or Down to move selected notes by one semitone, or hold Shift for 10-cent steps. `Q` corrects selected notes to scale. `Ctrl+J` merges selected notes (`Cmd+J` on macOS). Check **Help → Keyboard, Mouse & Trackpad** for your current Pitch Editor bindings. Committed edits share the project’s Undo history.",
    },

    { type: "h2", id: "snapping", text: "Scale, key, and snapping" },
    {
      type: "p",
      text: "Set the key and scale, and dragged notes snap to scale degrees. Switch to chromatic snap to allow every semitone. The correct-pitch macro applies a correction to every selected note at once, pulling each blob to its nearest snap target, which is the fastest way to tidy a take before you go back and adjust individual notes by hand. Scale detection reads the analysed material and proposes a key and scale, so you do not have to know the key in advance.",
    },
    {
      type: "callout",
      tone: "note",
      label: "Snapping is a starting point",
      text: "A note snapped exactly to its centre is not always the musical answer. Snap first, then use Drift, Vibrato, and Transition to give the corrected notes back some movement.",
    },

    { type: "h2", id: "preview-and-render", text: "Preview, HQ render, and apply" },
    {
      type: "p",
      text: "Scrub a phrase to preview your changes. After you finish an edit, OpenStudio schedules the correction render automatically. Watch the status before judging the result on the timeline.",
    },
    {
      type: "ol",
      items: [
        "Analyse the clip and confirm the notes are segmented the way you expect. Use Split where two notes were merged.",
        "Choose a key and scale, or accept the detected one, and run the correct-pitch macro if the take needs broad tidying.",
        "Adjust individual notes with the Select, Drift, Vibrato, and Trans tools, previewing as you go.",
        "Wait for the render to finish. **A** plays the last confirmed correction and **B** auditions the original. Compare at the same listening level, then return to A to keep editing.",
      ],
    },
    {
      type: "p",
      text: "If the render stops or fails, the last confirmed file stays in playback. Choose **Reapply saved pitch edits** to try again. Reopening the editor restores the saved notes without starting another render.",
    },
    { type: "h2", id: "recall-and-restore", text: "Save, recall and restore original audio" },
    { type: "p", text: "Save the project to retain committed notes, curves, analysis coverage and the scale/snap settings used at commit time. Unfinished drags are excluded. Reopening restores accepted notes immediately and refreshes the original contour without replacing edits. Retry pitch analysis is available after analysis failure. Saved pending edits may still need rendering before playback contains them." },
    { type: "p", text: "Restore original audio returns to the pre-correction file and its original trim offset, removing this clip’s saved pitch edits in one project Undo step. Undo brings back the prior corrected file and notes; Redo restores the original again. The audio engine must confirm each switch. Missing files retain the history position and show an error. Source files and prior correction outputs are retained." },
    { type: "p", text: "Moving a clip preserves relative edits. Source, trim, duration, take and transform changes invalidate the saved source window; undo that change or restore original before editing again. Render/glue reversed, stretched or transposed clips first. Valid edit identities follow relinking and portable media collection; already-stale ones stay stale. External source-file overwrites at the same path are not content-hashed. Sessions are bounded to 4,096 notes and 2 MiB per clip. Correction stays monophonic and pitch-only; this workflow does not add denoise, de-click, de-clip or spectral repair." },

    { type: "h2", id: "real-time-corrector", text: "The real-time pitch corrector" },
    {
      type: "p",
      text: "Click **FX** on the track header and add **OpenStudio Pitch Correct**. Choose **Open realtime controls** to set key, scale and Retune. Clicking the slot name instead opens the graphical editor for a recorded clip.",
    },
    {
      type: "p",
      text: "Try **Sustained notes** on longer phrases or keep **Legacy Humanize** for earlier sessions. You can also open **Edit Pitch** from the plugin. If another correction is active on the playback route, review it before printing a second correction. The editor leaves your FX switches alone.",
    },

    { type: "h2", id: "limits", text: "What it does not do yet" },
    {
      type: "callout",
      tone: "warn",
      label: "Monophonic only",
      text: "Work on one voice at a time. Chords, doubled vocals and full mixes can confuse the detector. Stereo clips use a mono sum for analysis and retain separate channels in the corrected audio. Graphical correction changes pitch only. Formant and polyphonic editing are unavailable.",
    },
    {
      type: "p",
      text: `Polyphonic detection is what drives **Audio to MIDI**, which creates an adjacent MIDI track from an audio clip with undo support. Basic Pitch inference only runs in ONNX-enabled builds, which today means the Windows and Linux release pipelines. The macOS release bundles the model file but does not provision ONNX Runtime, so audio-to-MIDI is unavailable there. See [AI Tools setup](${SITE_PATHS.docs}/ai-runtime-setup) for the platform notes and [MIDI & piano roll](${SITE_PATHS.docs}/midi-and-piano-roll) for what to do with the extracted notes.`,
    },
    {
      type: "p",
      text: "Listen to the whole phrase, especially quiet consonants, note transitions and the ends of held notes. A straight contour can still sound wrong in context.",
    },
  ],
};

export default doc;
