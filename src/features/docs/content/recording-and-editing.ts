import { SHOTS } from "@/data/siteContent";
import { SITE_PATHS } from "@/constants/routes";
import type { DocContent } from "../types";

const doc: DocContent = {
  updated: "2026-12-28",
  appReference: { commit: "9d99538bf0e789d3592ba425c0c1e1a375c70238", channel: "coordinated", version: "0.1.10" },
  blocks: [
    { type: "p", text: `Start with a short test take. Check the signal from each input, listen back and make sure you can hear the same detail you played. For controllers, see [MIDI & piano roll](${SITE_PATHS.docs}/midi-and-piano-roll). The [keyboard and mouse defaults](${SITE_PATHS.docs}/keyboard-shortcuts) here use the OpenStudio profile. Primary means Ctrl on Windows and Linux or Cmd on macOS. Use Cmd for Ctrl unless both platforms are listed.` },

    { type: "h2", id: "inputs-arming-monitoring", text: "Inputs, arming, and monitoring" },
    {
      type: "ol",
      items: [
        "Confirm the device in **View → Audio Settings…**. Its channels are what the track input dropdown offers.",
        "On each track, pick the input in the track header and choose **Stereo** (a channel pair) or **Mono** (one channel).",
        "Before arming a microphone, use headphones with the speakers off or mute its track to avoid feedback. Muting an audio track also silences its existing clips. Dry recording continues.",
        "Click the red **Record Arm** circle, or press `Ctrl+Shift+R` with track controls or the mixer focused to arm or disarm selected tracks. Arm several to record them together. By default, arming an audio track lets you hear its input through the effects and mixer while stopped, playing or recording.",
        "In Automatic, click **Monitor** while armed to silence live input without stopping the recording. Click again to resume. Disarming clears the override. For monitoring independent of arm, enable **Monitor** while disarmed. For a group of selected tracks, run **Toggle Selected Track Input Monitoring** from **Help → Command Palette**.",
      ],
    },
    {
      type: "p",
      text: "To check the recorded take, disarm the track, turn off any separate input monitoring and unmute the track. When reopening a project, OpenStudio waits for routing and effects before restoring record arm and monitoring. If effects are bypassed during recovery or routing fails, check the signal path before turning them back on.",
    },
    {
      type: "p",
      text: "For a four-track session, try guitar on mono 1, bass on mono 2, drums on stereo 3/4 and vocals on mono 5. Enable all five inputs, then make a short test recording and check each track. A missing input, including one side of a stereo pair, prevents the take from starting. When the driver reports which inputs are inactive, the message names the affected tracks and input numbers. Choose active inputs or disarm those tracks.",
    },
    {
      type: "p",
      text: `For live guitar and bass effects with the other inputs monitored at the interface, stop the transport and choose **Manual** under **Options → Preferences → General → Audio input monitoring**. Enable **Monitor** on the guitar and bass tracks and check the interface mix for doubled inputs. See [Audio setup](${SITE_PATHS.docs}/audio-setup#input-monitoring) for all three modes.`,
    },

    { type: "h2", id: "recording", text: "Recording, record modes, and loops" },
    { type: "p", text: `For voice cloning, record one clear sentence on its own track. After you stop, [use the clip as a voice reference](${SITE_PATHS.docs}/speech-and-dubbing#voice-reference). Mute the original track when listening to the new narration.` },
    { type: "p", text: "A fresh recording waits while OpenStudio prepares files and buffers for every armed input. Wait for the recording indicator before you play. **Cancel recording preparation** or **Stop** cancels a pending start. Changing the device or armed inputs during preparation cancels that start too." },
    {
      type: "ol",
      items: [
        "Position the playhead where recording should begin. `1` or `Home` goes to absolute time zero, independent of the time selection.",
        "Press `R`, `Ctrl+R`, numpad `*`, or the transport **Record** button. The status reads `[Recording]`.",
        "Press Record again, `Space`, or **Stop** to finish. There is no separate stop key in the default profile.",
        "The new clips appear together on the timeline. Audio is written as WAV into `OpenStudio/Audio` inside your Documents folder and referenced by the project.",
      ],
    },
    { type: "h3", text: "Discard a take without losing the previous one" },
    { type: "p", text: "Stop selects all new audio and MIDI clips together. With the timeline focused, press `Delete` once to discard the group. One **Undo** restores it. You can press Delete while the take is still being saved. Changing the selection before the clips arrive cancels that request. An incomplete, failed or empty recording requires you to select what you want to delete again." },
    { type: "p", text: "Turn ripple off to keep later clips in place. With **All Tracks** ripple, simultaneously recorded clips close a single gap. For example, deleting four parallel three-second clips moves the following material three seconds earlier. **Save** waits for the take. Wait for it to appear before switching projects or rendering." },
    { type: "h3", text: "Choose what happens over existing audio" },
    {
      type: "p",
      text: "**Options → Record Mode** decides what happens when you record over existing material. The mode shows as a transport badge whenever it is not Normal.",
    },
    {
      type: "table",
      head: ["Mode", "Behaviour"],
      rows: [
        ["**Normal**", "Creates a new clip on the armed track. Existing clips are preserved."],
        ["**Overdub (Layer)**", "Adds new clips while keeping the existing clips. Loop passes within one recording session are grouped as takes."],
        ["**Replace**", "Trims editable audio inside the active recording pass and keeps both sides of a longer clip. Locked and protected items stay in place. Check any reported overlap before playback."],
      ],
    },
    { type: "callout", tone: "warn", label: "Undo a Replace take", text: "Deleting the new clip leaves the original recording trimmed. Use **Undo** on the recording action to restore the earlier layout. Check any overlaps with protected clips, active comps or linked picture before you continue." },
    { type: "p", text: "To loop a section, make a time selection and choose **View → Set Loop to Selection** (`Ctrl+L`). This also enables looping. Arm your tracks and record. In an audio-only loop, OpenStudio writes one continuous source file per armed track. Full and partial passes retain their own offsets. The last pass plays and the others remain available as takes. Stop before adjusting the loop. Keep it at least one audio buffer long." },
    { type: "p", text: "Scroll or zoom to check the live waveforms. Holding the ruler temporarily pauses automatic following. Allow a moment for newly visible detail to fill in." },
    {
      type: "shot",
      src: SHOTS.recordingSession,
      alt: "Recording a take on an armed track with the transport in record",
      caption: "An armed, monitored track mid-take.",
    },

    { type: "h3", text: "If a take stops accepting audio" },
    { type: "p", text: "If you see **Recording storage failed** or an input gap warning, stop recording. Other tracks can keep running after the affected one stops. Listen to the saved portion and check its length. OpenStudio retains the uninterrupted audio up to the first loss. It cannot fill in missed audio." },
    { type: "p", text: "Check drive space and speed for a storage warning. For an input gap, check the device, enabled channels and buffer. Record a short test across the whole group before trying again. The recording reserve absorbs brief disk delays without adding monitoring latency. It is separate from the audio device buffer." },
    { type: "h2", id: "recover-a-take", text: "Recover a recording after an interruption" },
    {
      type: "ol",
      items: [
        "Open the project where the take belongs. Choose **File → Check Interrupted Session Recovery…**. If you see two categories, choose **Recordings & AI work**.",
        "Find **Interrupted recording** and check the track, file and recoverable duration. Choose **Preview copy**. OpenStudio makes a separate audio file from the complete samples that reached the drive. It keeps the original.",
        "Set **Import destination** to a new audio track or choose an existing one. Choose **Import recovered audio**. Check the start and end against the other tracks. You can undo the import.",
        "Save the project with the recovered audio. If the take ends early, record the missing passage again. Pause large file transfers and check available space before recording.",
      ],
    },
    { type: "p", text: `To recover the whole session, see [Project copies](${SITE_PATHS.docs}/troubleshooting#projects-and-media). A project copy and a repaired recording are separate choices.` },

    { type: "h2", id: "metronome", text: "Practise with a click" },
    { type: "p", text: "Use `K` to switch the transport metronome on or off. For independent practice, choose **Options → Metronome Settings… → Play click only** or press `Ctrl+Shift+Space`. Use the same shortcut to stop practice. If the transport metronome is enabled it can still sound during playback and recording." },
    { type: "p", text: "Open **Click sounds** to choose separate Regular and Accent sounds. Try Woodblock or the 808-style cowbell, or load a short, clean WAV, AIFF, FLAC or Ogg hit. Audition both sounds and include the prepared samples if you move the project. Regenerate rendered click tracks after changing sounds." },
    { type: "p", text: "Use **Countdown** or **Stopwatch** to time a practice run. Closing settings leaves practice running. Playback, recording or losing the device interrupts it. The timer never stops a recording." },

    { type: "h2", id: "takes-and-comping", text: "Takes and comping" },
    { type: "p", text: "Select the audio clip and open **Edit → Take Lanes & Comping…**. Loop passes in one session form a stack. Separate sessions usually make separate clips. Use **Implode Clips into Takes** or **Explode Takes to New Tracks** in the Command Palette to change the layout." },
    {
      type: "ol",
      items: [
        "Choose **Show timeline lanes** to expand one stack on the track. Drag across a waveform to choose that passage. From **Edit comp / playlists…**, you can also choose a take, enter Start and End in seconds and click **Use range**. **Use all** uses only the available duration of a short take.",
        "**Audition take** plays the selected source range without clip or track effects, initially at −12 dB. It leaves project playback alone. Choose **Stop audition** when you have heard enough.",
        "Set **Crossfade** between 0 and 50 ms and choose **Apply crossfade**. Start with 5 ms and listen across the joins. A change cannot extend beyond the available audio.",
        "Use **Save new playlist** to keep a version. Select the playlist to recall it or **Update playlist** to save your changes explicitly. Up to 16 playlists share the same audio. Renaming or deleting a playlist leaves that audio intact.",
      ],
    },
    { type: "p", text: "**Flatten comp** leaves ordinary clips on the timeline. To make a single WAV, stop playback and choose **Bounce comp to one file**. It includes clip gain, fades and joins. Track effects still run on playback. Undo brings the separate pieces back. **Restore original takes** returns the source stack." },
    { type: "p", text: "A comp supports 128 sources and 2,048 regions. Bounce supports up to 30 minutes at 44.1, 48, 88.2 or 96 kHz. Render reversed, speed-adjusted or pitch-shifted material first. Editing comp pieces elsewhere can pause range replacement. Flatten or restore before trying again." },

    { type: "h2", id: "bringing-in-audio", text: "Bring in other recordings" },
    { type: "p", text: "Set the playhead, then choose **File → Import → Audio…** (`Ctrl+I`) or **Insert → Media file…** for audio or MIDI. One file can go onto a compatible selected track. Multiple files start together on separate tracks, with one Undo per file. Audio remains linked to the source by default." },
    { type: "p", text: "**View → Media Explorer** lets you preview a file before import. Use Play, Stop and the position slider. The Level control starts at −12 dB. Preview uses the first active output pair and bypasses effects. It stays out of the recording and offline export. **File → Starter Library / Stock Sounds…** can also index your own audio folders, tags and favourites." },
    { type: "p", text: "For an audio session, choose **File → Import → AAF session…**. Review omitted lanes, relink missing sources and map supported audio onto new or existing tracks. Check the offset and overlaps before insertion. Existing mixer settings and effects stay active. The project tempo, meter and sample rate stay unchanged." },
    { type: "p", text: `For spoken material, choose **Insert → Text to Speech…**. To record a line against a cue or replace an approved reading, see [Speech & dubbing](${SITE_PATHS.docs}/speech-and-dubbing). [Rendering & export](${SITE_PATHS.docs}/rendering-and-export) covers linked picture, subtitles and delivery.` },

    { type: "p", text: `You can also compare generated performances. In **View → AI Alternatives & History…**, attach a candidate to one unlocked audio clip as an alternate take or place it on a separate track. The current take stays active until you choose the new performance. See [AI Tools setup](${SITE_PATHS.docs}/ai-runtime-setup) for the optional models.` },

    { type: "h2", id: "selection-moving-nudging", text: "Selection, moving, and nudging" },
    {
      type: "ul",
      items: [
        "Click a clip to select it. `Primary`+click adds or removes one. Drag on empty space to marquee-select. `Ctrl+Shift+A` selects every clip, `Esc` clears.",
        "Click a track header to select the track. `Ctrl+Click` multi-selects, `Shift+Click` selects a range, `Ctrl+A` selects all tracks.",
        "`Primary`+drag on the timeline background creates an edit time selection. `Shift`+drag on the ruler sets or extends it. It drives selection-based render bounds and editing operations and can be copied to the loop range. Plain horizontal ruler dragging changes the separate project/loop range and leaves the edit selection unchanged.",
        "Drag a clip to move it in time or to another track. Hold `Alt`/`Option` to bypass snap for one drag, `Primary` to copy instead of move, `Shift` to lock to the first axis you cross.",
        "`Ctrl+X`, `Ctrl+C`, and `Ctrl+V` cut, copy, and paste at the playhead. Multi-clip pastes keep their relative track positions.",
        "`Ctrl+D` duplicates the selected clips by the time from the earliest selected start to the latest selected end. The copied group follows the original while retaining clip spacing across tracks, including selections with unequal durations.",
        "Hold `Primary` and drag a selected clip to copy the entire clip selection across tracks. A 50% opaque preview follows the pointer while the originals stay in place. Dropping creates one undoable copy operation. Cancelling creates none. If new compatible destination tracks are needed, preview and committed copies use the same appended span, preserving source row order and gaps.",
        "Hold `Primary` while dragging a selected track header to copy complete selected track rows, including settings, FX and audio/MIDI content. Copying a folder includes its complete subtree, even when children are collapsed. A normal header drag reorders rows.",
        "Plain vertical dragging from the ruler changes horizontal time zoom. Up zooms out and down zooms in. The direction locks after a small threshold. `+` or `=` zooms in and `-` zooms out, including numpad `+`/`-`. `Ctrl++`/`Ctrl+-` remain aliases. Track height is unchanged. Explicit ruler actions in the active mouse profile or custom overrides take priority. Selection, loop-range and zoom-range gestures retain their roles, and disabled mappings remain inactive.",
      ],
    },
    {
      type: "table",
      head: ["Action", "Shortcut", "Moves by"],
      rows: [
        ["Nudge left", "`Left`", "One grid unit"],
        ["Nudge right", "`Right`", "One grid unit"],
        ["Nudge left fine", "`Ctrl+Left`", "A fine amount"],
        ["Nudge right fine", "`Ctrl+Right`", "A fine amount"],
      ],
    },

    { type: "p", text: "Clicking an off-grid clip leaves its timing unchanged. Snap takes effect once a drag starts. Press `Esc` to cancel. Drop moved clips on a track divider to create compatible tracks there, with a separate destination for each source row." },

    { type: "h2", id: "split-trim-slip-fade", text: "Split, trim, slip, and fade" },
    {
      type: "ul",
      items: [
        "To **split at the playhead**, select a clip and press `S`, or **Edit → Split at Playhead**. `B` picks the Split tool for click-to-cut. **Edit → Split at Time Selection** cuts every clip at both selection edges.",
        "In the Select tool, hover a clip edge until the resize cursor appears and drag. Inward hides content, outward reveals it. The source file is untouched.",
        "To **slip** the contents, hold `Primary+Shift` and drag inside a clip. The boundaries stay put while the audio slides within them.",
        "To set **fades**, hover the top-left or top-right corner for the handle and drag inward. **Auto-Crossfade** in the main toolbar or View menu crossfades overlapping clips on one track.",
        "For the **gain envelope**, `Shift`+click an audio clip to add a point, drag a point to move it, right-click to remove it.",
      ],
    },
    { type: "p", text: "To crossfade selected audio clips on one track, select overlapping clips and press `Shift+X` on the timeline. Use **Edit Selected Crossfade…** on either side to adjust or remove the linked fade, even after a split. Check the partners listed before applying. Manual fades and gain envelopes stay active. A copied crossfade has its own link." },
    { type: "p", text: "Use `Ctrl+Z` to undo and `Ctrl+Shift+Z` to redo. Open **View → Undo History** (`Ctrl+Alt+Z` on Windows or Linux, `Cmd+Ctrl+Z` on macOS) to jump between edits. History from an earlier session is for reference only." },

    { type: "h2", id: "time-selection-razor-ripple", text: "Time selection, razor, and ripple" },
    { type: "p", text: "When you drag on the ruler to set a loop during playback, the view stays still until you release the mouse. Automatic scrolling then resumes if enabled." },
    {
      type: "p",
      text: "The blue **Time selection** shows its start, end and duration. Use its controls to select the clips inside, set the loop or clear the selection. **Edit** offers **Cut within Time Selection**, **Copy within Time Selection**, **Delete within Time Selection (Ripple)**, **Insert Silence** and **Split at Time Selection**. Deleting this way closes the gap. Inserting silence pushes later clips back.",
    },
    {
      type: "p",
      text: "Razor editing cuts a region out of several tracks at once. Hold `Alt`/`Option` and drag on the timeline background, then press `Delete` or **Edit → Delete Razor Edit Content**. **Clear Razor Edits** in the Command Palette dismisses the area without deleting.",
    },
    {
      type: "callout",
      tone: "note",
      label: "Razor leaves a gap",
      text: "Deleting razor content does not apply ripple mode in the current build. Close the gap with a time-selection delete or by moving the clips.",
    },
    {
      type: "p",
      text: "Ripple mode, set from **Options → Ripple Editing** or **Preferences → Editing**, decides whether later clips close a gap. The active mode shows in the transport bar as `Ripple: Track` or `Ripple: All`.",
    },
    {
      type: "table",
      head: ["Mode", "Behaviour"],
      rows: [
        ["**Off**", "Clips stay where they are when content is deleted, leaving gaps."],
        ["**Per Track**", "Later clips on the same track shift to fill the gap."],
        ["**All Tracks**", "Later clips on every track shift to fill the gap."],
      ],
    },

    { type: "h2", id: "clip-tools", text: "Clip properties, grouping, and transients" },
    {
      type: "ul",
      items: [
        "`U` toggles clip mute. **Item → Toggle Clip Lock** stops a clip being moved, resized, or deleted.",
        "`F2` opens Clip Properties, including per-clip volume in dB. **Edit → Normalize Selected Clips** raises the peak to 0 dB. **Edit → Reverse Clip** reverses the audio.",
        "`Ctrl+G` groups selected clips so they move and edit together. `Ctrl+Shift+G` ungroups.",
        "**Edit → Quantize Items to Grid** snaps clip starts to the grid.",
        "**Edit → Dynamic Split…** splits a clip at transients or silence. Set threshold and minimum duration in the dialog.",
        "With an audio clip selected, `Tab` jumps the playhead to the next transient, `Shift+Tab` to the previous one.",
      ],
    },

    { type: "h2", id: "markers-and-regions", text: "Markers and regions" },
    {
      type: "p",
      text: "Press `M` to drop a marker at the playhead, or `Shift+M` to name it as you add it. For a region, make a time selection and press `Shift+R` (or **Insert → Region from selection**). Regions have a name, start, end, and colour, and double as render bounds.",
    },
    {
      type: "p",
      text: `**View → Region/Marker Manager** lists everything in time order with controls to rename, delete, and jump. Rendering by region is in [Rendering & export](${SITE_PATHS.docs}/rendering-and-export).`,
    },
    { type: "p", text: "Open **View → Region/Marker Manager → Tempo Map** to add a BPM change at the playhead, seek to an existing one or change its time and value. These changes save with the project and support Undo." },
    { type: "h3", text: "Find the tempo of a clip" },
    { type: "p", text: "Select one clip and choose **Item → Detect Selected Clip Tempo…**. Set the range and run **Analyze range**. Compare half, double or triplet candidates with **Audition clip + click**. The short dry preview can use a different output from the ASIO device. If the pulse is unclear, tap along or count beat intervals. Beat one to beat five spans four intervals." },
    { type: "p", text: "**Apply Project Tempo** sets the base BPM with one Undo. Absolute clip positions and tempo markers stay in place. Listen across sections before applying a single BPM to a changing performance." },

    { type: "h2", id: "warp-and-grooves", text: "Adjust timing inside a clip" },
    { type: "p", text: "Use **Edit → Quantize Items to Grid** to move whole clips. To move events inside an audio clip, select it and open **Edit → Audio Warp & Grooves…**." },
    {
      type: "ol",
      items: [
        "Choose **Detect transients** or double-click the source waveform to add a marker. Check that each marker lands on the attack you intend to move. Detection replaces interior markers in the draft.",
        "Drag target handles in the lower waveform or enter exact source and target times. To use a grid, set Strength and Swing and choose **Quantise markers**. The final target controls the new duration.",
        "Choose **Apply warp** to hear the changes. It writes a new float WAV and updates the clip in one Undo step. Compare **Audition source** and **Audition current clip** without track effects. The visual draft alone does not change the sound.",
        "Use **Restore original audio** to return to the retained source. If you have edited the result elsewhere, choose **Use current audio as new source** only when you intend to keep those edits as your starting point.",
      ],
    },
    { type: "p", text: "**Capture timing groove** saves a repeating 16-step timing pattern. On another clip, choose it under **Timing groove** and quantise the markers. The project holds up to 64 grooves. Audio anchors use timing only." },
    { type: "p", text: "For MIDI, select one clip and open **Edit → Groove Exchange…** in the main window. Capture a groove or import a `.osgroove` file. Preview timing and velocity changes visually. Stop playback before applying. The edit affects fully visible notes in a single source pass and leaves controllers in place. Convert repeated loops to a single pass first. Export a pattern to share it between projects." },

    { type: "h2", id: "clip-launcher", text: "Perform with the Clip Launcher" },
    {
      type: "ol",
      items: [
        "Open **View → Clip Launcher (Session View)**. Choose **Add lane** and load audio or **Copy selected arrangement clip**. Assign an existing audio, MIDI or Instrument track of the matching type. A copied source is a snapshot. Copy again after editing the original.",
        "Choose **Loop** or **One shot** and launch a slot or a scene. Launches can start immediately or follow the project meter and tempo map. Empty scene cells stop their lanes. Closing the panel leaves playback running. **Stop all / arrangement** returns to the arrangement immediately.",
        "Listen to the destination. Active audio replaces arrangement audio on its track while it plays. MIDI plays alongside the existing notes. Use separate channels for independent controllers and expression.",
        "Choose **Capture performance**, perform, then **Finish capture / stop clips** and **Insert captured arrangement**. Review any partial take before insertion. Mixed insertion uses one Undo. Insert before switching projects or exporting. A live performance by itself stays outside the offline render.",
      ],
    },
    { type: "p", text: "Audio normally plays at source speed. **Audio timing → Tempo stretch** is experimental and requires a single populated audio slot on one lane, 48 kHz output and a mono or stereo source window of 0.1–8 seconds. Set the loop length in quarter notes and the downbeat relative to the trimmed source. Wait for preparation before launching. Editing tempo during a stretched performance or MIDI capture can invalidate the take." },

    { type: "h2", id: "project-versions", text: "Keep sessions and versions organised" },
    { type: "p", text: "**File → Project Tabs** keeps up to eight independent documents. Stop transport and finish active tasks before changing tabs. Only one tab runs audio at a time. Opening the same project again takes you to the existing tab. If you make another edit during a save or tab change, check the unsaved changes prompt before closing. Use **Save Tab Session** to checkpoint the documents and views on this computer. Restore from a single empty workspace and save the recalled projects individually." },
    { type: "p", text: "In **File → Project Manager / Media Pool…**, search tracks and clips, reveal a track in a closed folder, edit linked groups and find floating plugin windows. In **Media**, choose **Check files** and **Search folder…** or **Locate…**. Confirm each replacement, stop playback and choose **Apply relinks**. One Undo reverses the batch." },
    { type: "p", text: "Open **View → Project Versions & Review…** to save a named version with its known media. Compare tracks and clips before restoring. The active Save path stays the same and the restored project needs saving. Collect a portable copy to move it. Transfer plugins and their external resources separately. Exchange `.osreview` files for comments and resolve conflicts before merging." },
    { type: "h3", text: "Review clip positions with another person" },
    { type: "p", text: "The experimental **Shared placement session** lets two people review markers and clip positions in two copies of OpenStudio on the same computer. Each copy has its own playback, routing and effects. It needs Python 3.11 or later. Mac and Linux hosts also need OpenSSL and access to the account’s unlocked Keychain or keyring." },
    {
      type: "ol",
      items: [
        "Start with the same project in both windows. If you both plan to save, use separate project filenames. Stop playback and select the audio clips you want to discuss.",
        "Open **View → Project Versions & Review… → Shared placement session**. Enter your name, review what will be shared and choose **Host selected placements locally**. This shares marker and clip details. Sharing a WAV requires a separate action.",
        "Choose **Viewer** or **Editor** and click **Save private member invitation**. Keep the `.oscollab` file private. In the other window, choose **Join private placement invitation** and open that file.",
        "An editor can move a clip on the board and choose **Share placement edit**. Review the changes. Stop playback before choosing **Apply reviewed placements locally** to update your own project.",
      ],
    },
    { type: "p", text: "If startup times out, use **Refresh local connections** to check for a saved host before starting another. If your host is listed and stopped, select it under **Retained local TLS host** and choose **Resume retained local host**." },
  ],
};

export default doc;
