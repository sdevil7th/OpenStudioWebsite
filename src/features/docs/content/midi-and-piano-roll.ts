import { SHOTS } from "@/data/siteContent";
import { SITE_PATHS } from "@/constants/routes";
import type { DocContent } from "../types";

const doc: DocContent = {
  updated: "2026-12-28",
  appReference: { commit: "9d99538bf0e789d3592ba425c0c1e1a375c70238", channel: "coordinated", version: "0.1.10" },
  blocks: [
    { type: "p", text: `Start with a controller or import a MIDI file. OpenStudio shows MIDI clips alongside audio clips on the timeline. Double-click a MIDI clip to edit its notes. The [shortcuts](${SITE_PATHS.docs}/keyboard-shortcuts) here use the OpenStudio profile. Use Cmd in place of Ctrl on macOS unless both platforms are listed.` },

    { type: "h2", id: "midi-devices-and-tracks", text: "MIDI devices and track types" },
    { type: "p", text: "Connect and power the controller, then focus the track header’s MIDI input selector to refresh the list. If the port is missing, check that the operating system sees it and that you have installed any required driver." },
    { type: "p", text: "OpenStudio keeps your chosen input and output names. **(checking)** means discovery is in progress, **(unavailable)** means the last check could not find the device and **(unverified)** means OpenStudio could not read the list. Check the selected port before you change the routing." },
    { type: "p", text: "Choose **Insert → New MIDI Track** (`Ctrl+Shift+T`) to record MIDI data for an instrument or an external sound module. **Insert → Virtual Instrument on New Track…** (`Ctrl+Shift+I`) opens the Plugin Browser so you can choose a sound immediately." },

    { type: "h2", id: "recording-midi", text: "Recording MIDI" },
    {
      type: "ol",
      items: [
        "Create a MIDI track (`Ctrl+Shift+T`) or an Instrument track (`Ctrl+Shift+I`).",
        "On an Instrument track, select a virtual instrument in the Plugin Browser.",
        "Select your MIDI input device on the track header.",
        "Arm the track for recording.",
        "Play a note and watch the armed track's meter. Instrument tracks accept live notes automatically. On a MIDI track, enable input monitoring to hear a connected instrument.",
        "Press `R` and play. `Ctrl+R` and numpad `*` also record. Press Record again or `Space` to finish.",
        "The new MIDI clip appears selected alongside any audio recorded in the same take.",
      ],
    },
    {
      type: "p",
      text: `Watch the note preview while recording. At Stop, **No MIDI events recorded** names armed tracks that received nothing, even if the audio recorded successfully. Check their inputs and MIDI channels before the next take. A controller-only take can contain events without any notes. See [Recording & editing](${SITE_PATHS.docs}/recording-and-editing#recording) to discard or restore a take.`,
    },
    { type: "h3", text: "Check a cymbal choke or a pressure-sensitive part" },
    { type: "p", text: "Record a strike, choke the cymbal and release it. Compare the recording with the live sound using the same instrument and MIDI map. Clips and MIDI exports retain per-key aftertouch, channel pressure, program changes and release velocity. The instrument decides how those messages sound. If an older clip is missing pressure, try importing its original MIDI file on a separate track. Recovery depends on the messages being present in that file." },
    { type: "h3", text: "If a USB MIDI input disconnects" },
    {
      type: "p",
      text: "Reconnect the device and let OpenStudio try to reopen the input automatically. Play a note or strike a pad. If the armed track's meter stays idle, stop playback and recording and click **Reconnect** beside the input selector. With **All Inputs**, choose the affected device from the reconnect menu. This reopens one port for every track using it and preserves each track's input and channel choices. Record again to replace missed notes. If you use identical controllers, check the device names again on a fresh launch. An ambiguous reconnect can leave a port closed to avoid routing another controller to the track.",
    },

    { type: "h3", text: "Sending notes to external instruments" },
    { type: "p", text: "In **Track Routing → MIDI hardware output → Same-key overlap**, leave **Raw note messages** selected for retriggers. Choose **Merge overlapping keys** to send only the first note-on and the last note-off when the same key overlaps on one channel. Release held notes before comparing. This option applies to one track. Use different channels for tracks sharing a device." },
    { type: "p", text: "If a note sticks, choose **Options → MIDI Panic** (`Ctrl+Alt+P` on Windows or Linux, `Cmd+Ctrl+P` on macOS). Check held pedals and channel assignments before trying again. Freeze and offline export use the recorded material and exclude incoming live notes." },

    { type: "h2", id: "import-join-export", text: "Import, join and export MIDI" },
    { type: "p", text: "Set the playhead and choose **File → Import → MIDI…** (`Ctrl+Alt+I` on Windows or Linux, `Cmd+Ctrl+I` on macOS). One file uses a compatible selected MIDI or Instrument track, or creates one. Select several files to create separate tracks at the same start. Each file becomes one clip containing its source tracks. The existing project tempo stays in place." },
    { type: "p", text: "On the timeline, `Ctrl/Cmd+click` the clips and right-click a selected one. **Join Selected MIDI Clips** (`Ctrl/Cmd+J`) combines compatible clips on one unlocked, unfrozen track. It keeps visible trims and loops, gaps, note channels, overlapping notes and controller data. One Undo restores the originals. Use Glue inside the Piano Roll for individual notes." },
    { type: "p", text: "Choose **Export Selected MIDI Clips…** for one MIDI file with a track per source track. The earliest selected clip starts at zero. Relative gaps, visible trims and loops remain, and muted clips and notes drop out. A blue time selection does not crop this export. **Export This MIDI Clip…** writes only the clicked clip. **File → Export Project MIDI…** exports the project." },
    { type: "p", text: "Exports carry tempo changes and meter at 9,600 ticks per quarter note. Clip exports shift the tempo map to the clip start. If closely spaced controller changes sound different after transfer, check the receiving sequencer’s timing resolution and quantize settings." },
    { type: "h3", text: "Check the tempo first" },
    { type: "p", text: "Select a clip and choose **Detect Tempo**. Review the imported tempo or compare the pulse suggestions with a section that has a clear beat. **Audition note guide + click** plays simple tones and a metronome without starting the project. For sparse performances, tap along or count beat intervals. **Apply Project Tempo** changes the base BPM in one Undo step." },

    { type: "h2", id: "step-input-and-virtual-keyboard", text: "Step input and the virtual keyboard" },
    {
      type: "p",
      text: "Step input enters notes one at a time from the computer keyboard.",
    },
    {
      type: "ol",
      items: [
        "Open the piano roll and enable **Step Input** in its toolbar.",
        "Choose a step size of 1/4, 1/8, 1/16, or 1/32 note.",
        "Set the octave for keyboard input.",
        "Press `C`, `D`, `E`, `F`, `G`, `A`, or `B` to insert a note. Hold `Shift` to add a sharp. Each note advances the cursor by one step.",
      ],
    },
    {
      type: "p",
      text: "With Step Input on and no notes selected, use Left and Right to move the cursor and Up and Down to change the input octave. When notes are selected, Left and Right move those notes by the grid interval. Hold Shift to move them by the step size. Up and Down transpose selected notes by a semitone.",
    },
    {
      type: "p",
      text: "The 88-key on-screen keyboard toggles with `Alt+B` (macOS: `Ctrl+B`) or **View → Show Virtual MIDI Keyboard**. Clicking its keys sends notes to the selected MIDI or Instrument track, so you can sketch a part without a controller.",
    },
    {
      type: "callout",
      tone: "note",
      label: "Step sequencer",
      text: "Choose **View → Drum Editor & Step Sequencer…**. Use **Create a drum track** to load OpenStudio Drums or select an existing MIDI or Instrument track. Piano-roll step input remains a separate note-entry workflow.",
    },

    { type: "h2", id: "midi-learn", text: "MIDI learn" },
    {
      type: "p",
      text: "MIDI Learn maps a controller CC to an exposed plugin parameter in a track or input FX chain.",
    },
    {
      type: "ol",
      items: [
        "Open the track or input FX chain and expand the plugin parameter list.",
        "Click the **MIDI Learn** button beside the parameter.",
        "Move a CC control on your controller within ten seconds. Save the project to retain the mapping.",
      ],
    },

    { type: "h2", id: "piano-roll-layout", text: "The piano roll" },
    {
      type: "p",
      text: "Double-click a MIDI clip to open the piano roll, docked below the arrangement or detached into its own window. It has a toolbar (Draw, Select, and Erase tools, step input, quantize, scale highlighting), a 128-note keyboard on the left that previews a pitch when clicked, the note grid, a velocity lane, and a CC lane.",
    },
    {
      type: "shot",
      src: SHOTS.pianoRoll,
      alt: "The OpenStudio piano roll with the note grid, velocity lane, and keyboard",
      caption: "Note colour indicates velocity: blue is quiet, green medium, yellow and red loud.",
    },
    {
      type: "p",
      text: "Snap, grid type, and the active quantize preset are shared with the arrangement view and saved with the project. When snap is on, drawing, moving, resizing, and splitting use the selected grid. Hold `Ctrl` while dragging to place off-grid. Grid choices include bar, beat, straight, triplet, dotted, and time values. **Adapt to Zoom** picks a readable subdivision.",
    },

    { type: "h2", id: "editing-notes", text: "Drawing, selecting, and editing notes" },
    {
      type: "ul",
      items: [
        "With **Draw**, click in the grid to place a note at that row and column. Drag while placing to set its length.",
        "With **Select**, click a note, `Shift+Click` to add or remove from the selection, or drag on empty space to rubber-band. `Ctrl+A` selects everything.",
        "**Move** by dragging selected note bodies to a new pitch or time. Hold `Ctrl` for time-only movement with exact pitches held and snap bypassed. Hold `Shift` for pitch-only movement with exact start times held. Pitch locking does not re-snap notes into the displayed scale. **Resize** by dragging a note edge.",
        "**Delete** with `Delete`, or click notes with the **Erase** tool.",
        "Hover a note for its name, velocity and duration. Turn off Step Input and use `Ctrl+Shift+R` for the Range tool. Hold `Alt/Option` while dragging to copy notes.",
      ],
    },
    { type: "h3", text: "Velocity" },
    {
      type: "p",
      text: "Velocity (0–127) is shown as a bar per note in the velocity lane. Drag bars up or down to change it. **MIDI → Velocity +10%** and **Velocity -10%** scale the selected notes.",
    },
    { type: "h3", text: "CC lanes" },
    {
      type: "p",
      text: "Pick a controller from the CC lane dropdown, then click and drag to draw values from 0 to 127. Presets cover CC#1 Modulation, CC#7 Volume, CC#10 Pan, CC#11 Expression, and CC#64 Sustain. Pitch bend, 14-bit CC, program and bank select, pressure, note-off velocity, and probability lanes exist where exposed.",
    },

    { type: "h2", id: "quantize-and-transforms", text: "Quantize, transforms, and scale highlighting" },
    {
      type: "ol",
      items: [
        "Select the notes, or press `Ctrl+A` for all.",
        "In the Piano Roll, choose **Panel** next to the quantize controls or run **Open MIDI Quantize Panel** from the Command Palette. Choose the grid, strength, and whether note ends are quantized too.",
        "Press `Q` later to reapply the last-used settings without opening the panel.",
      ],
    },
    {
      type: "p",
      text: "Quantize applies the active preset to starts, ends, both, or note length, with strength, swing, tuplets, and catch ranges. Factory and custom presets are saved with the project. Reset quantize and freeze quantize actions also exist.",
    },
    {
      type: "table",
      head: ["Operation", "Effect on selected notes"],
      rows: [
        ["Transpose +1 / -1 Semitone", "Moves notes up or down one semitone"],
        ["Transpose Octave Up / Down", "Moves notes by 12 semitones"],
        ["Velocity +10% / -10%", "Scales velocity by 10 percent"],
        ["Reverse MIDI Notes", "Reverses the order of the notes in time"],
        ["Invert MIDI Pitches", "Mirrors pitches around a centre point"],
      ],
    },
    {
      type: "p",
      text: `Find the named transform in the Command Palette (\`Ctrl+Shift+P\`), or bind your own ([Keyboard shortcuts](${SITE_PATHS.docs}/keyboard-shortcuts)).`,
    },
    {
      type: "p",
      text: "To stay in key, pick a **Scale Root** and a **Scale Type** in the toolbar. Choose Chromatic, Major, Minor, Dorian, Mixolydian, Pentatonic Major, Pentatonic Minor, or Blues. Notes outside the scale get a dimmed background.",
    },

    { type: "h2", id: "composition-and-expression", text: "Composition and expression" },
    { type: "p", text: "Open **View → Composition & Expression…** to work on harmony. For individual notes, **Edit → MIDI Articulations…** and **Edit → MIDI Note Expression…** take you directly to the relevant tools." },
    { type: "h3", text: "Turn a chord progression into MIDI" },
    { type: "p", text: "Choose a project key and scale. Set the root, quality, inversion and velocity, then choose **Save chord**. The project can hold up to 512 non-overlapping chord regions measured in quarter-note beats from zero. **View → Chord Track Lane** displays them below the ruler. Click a region to edit it. **Use key in piano roll** sets the scale there. You choose when to snap notes." },
    { type: "p", text: "**Insert chords as MIDI** creates notes at the current chord positions. Use **Update harmony clip** after changing the progression or tempo map. If you have trimmed, looped, muted or edited the notes, insert a copy to preserve that work. Existing tracks keep their original notes." },
    { type: "h3", text: "Trigger an articulation" },
    { type: "p", text: "Match your instrument’s map. Choose keyswitch, CC or a zero-based program number, then set the channel, value and lead time. Choose **Save articulation map** and **Assign map to track**. Select the target note and choose **Bake articulation before note**. Check the lead time so the switch stays inside the source and avoids key conflicts. Changing the map later leaves the written events in place." },
    { type: "h3", text: "Add pitch, pressure and slide" },
    { type: "p", text: "Start with an untrimmed, single-pass MIDI source. Give independent voices separate channels and match the instrument’s bend range (1–96 semitones). Edit the Pitch, Pressure and Slide curves, then choose **Bake note expression**. It writes MIDI pitch bend, channel pressure and CC74. **Send channel bend range** writes RPN 0, which can affect later notes on that channel." },
    { type: "p", text: "Curves support up to 64 points each on notes from 10 ms to 120 seconds. Resolve overlapping channel use, conflicting CC74 lanes and timing effects first. With the stock Synth, enable MPE zones, use a matching member channel, leave track input on **All** and route pressure and slide in Matrix. Check controller timing again after moving notes." },

    { type: "h2", id: "score-exchange", text: "Exchange a score with MusicXML" },
    { type: "p", text: "Select MIDI or Instrument tracks and choose **View → Score Exchange…**. Check pitches and timing in the preview, then choose **Export MusicXML**. Export writes an uncompressed concert-pitch partwise score with up to 32 parts, 8,192 notes and 256 measures. Check baked keyswitches, which can appear as pitched notes. Keep the project for controllers, lyrics, instrument settings and articulation maps." },
    { type: "p", text: "Choose **Review MusicXML import** and read the compatibility report. Set the offset in seconds. Leave **Replace project tempo/meter with score map** unchecked to preserve your project map. Replacing it requires an offset of zero. Confirm your review and choose **Import reviewed score as MIDI**, then assign instruments or hardware destinations. Undo reverses insertion and any tempo replacement together." },

    { type: "h2", id: "multi-clip-drums-and-audio-to-midi", text: "Multiple clips, drums, and audio to MIDI" },
    {
      type: "p",
      text: "The piano roll can show several MIDI clips at once. The primary clip keeps the velocity colouring. The others are tinted (pink, green, yellow, indigo) so you can edit a part in context.",
    },
    {
      type: "callout",
      tone: "note",
      label: "Drum editor",
      text: "Choose a lane name and MIDI input note, then set the grid, swing and channel. Patterns have 4–64 steps. Click a step, or move with the arrow keys and press `Enter` to toggle the cell. Adjust its velocity, chance and gate. Check any ignored or remapped keys in the track’s Drums editor.",
    },
    { type: "p", text: "**Save pattern** stores a snapshot in the project library, which holds up to 128 patterns. Choose **Use playhead** or enter an insertion time, set 1–16 repeats and choose **Insert as MIDI**. **New variation** changes the chance results. Each generated phrase keeps those results when you repeat it." },
    { type: "p", text: "For OpenStudio Drums, **Preview pattern** and **Audition lane** play an isolated stereo preview without track or mixer effects. Preview is limited to 60 seconds or 32,768 events, plus up to four seconds of tail. Other instruments and hardware can play the inserted MIDI on the timeline." },
    { type: "p", text: "Select the generated clip and choose **Edit → Edit Selected Drum Pattern…** to reopen its snapshot. **Update pattern clip** uses its saved repeat count. If you have edited, trimmed, looped or muted the clip, use **Insert copy as MIDI** to keep those edits. A tempo change does not regenerate existing clips." },
    { type: "callout", tone: "note", label: "Initial pattern scope", text: "Reopen a generated pattern clip to edit its grid. An arbitrary imported MIDI performance cannot be converted back into this editor. Older generic patterns keep their original pitches. New patterns use named GM-style lanes." },
    {
      type: "p",
      text: "Select an audio clip and run **Convert Audio to MIDI** from the Command Palette. Check the new notes in the Piano Roll before layering or replacing the original. If no notes are detected, no empty track is added.",
    },
    {
      type: "callout",
      tone: "warn",
      label: "Check the installed build",
      text: `Audio to MIDI needs a build with ONNX Runtime and Basic Pitch. Supported Windows and Linux packages include the small model. For separate generation and stem runtimes, see [AI Tools setup](${SITE_PATHS.docs}/ai-runtime-setup).`,
    },
  ],
};

export default doc;
