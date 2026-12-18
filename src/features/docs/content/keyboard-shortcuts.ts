import { REPO } from "@/data/siteContent";
import { SITE_PATHS } from "@/constants/routes";
import type { DocContent } from "../types";

const doc: DocContent = {
  updated: "2026-12-19",
  appReference: { commit: "f0ad8a45c52e366ba91d34e003438bcc55b011d4", channel: "development" },
  blocks: [
    { type: "p", text: "Want to find a command without looking up the key? Open **Help → Command Palette** with `Ctrl+Shift+P` on Windows or Linux, or `Cmd+Shift+P` on macOS. Search by name, description, keyword or binding. Use the arrow keys to choose a result and press `Enter`. An unavailable action tells you what it needs." },
    { type: "h2", id: "how-to-read-this-page", text: "How to read this page" },
    {
      type: "p",
      text: "The keyboard tables show the **OpenStudio** profile active on a fresh install, with separate Windows/Linux and macOS columns. The app's portable keyboard `Ctrl` maps to Cmd on macOS, and its legacy keyboard `Alt` maps to physical Ctrl on macOS. Mouse gestures use `Primary` for Ctrl/Cmd and `Alt/Option` for physical Alt/Option.",
    },
    {
      type: "p",
      text: "Other built-in profiles, per-platform bindings, custom overrides, and the active editor scope can change or deliberately unassign any of these keys. Open **Options → Keyboard, Mouse & Trackpad** for the effective map on your machine. The action list there is searchable and shows each binding's scope.",
    },
    {
      type: "callout",
      tone: "note",
      label: "Help and guided setup",
      text: "`F1` opens the **Help Reference**, a searchable guide to the app. Choose **Help → Keyboard, Mouse & Trackpad** to search bindings, or open **Actions** to revisit recent commands. **Help → Getting Started Guide** walks through navigation gestures and the first-session hotkeys.",
    },

    { type: "h2", id: "default-profile", text: "Default keyboard profile" },
    {
      type: "p",
      text: "Choose a shortcut by the part of the app you are working in. With a track header selected, `S` solos that track. On the timeline it splits clips at the playhead. Menus and the Command Palette use the editor you opened them from.",
    },

    { type: "h3", text: "Transport" },
    {
      type: "table",
      head: ["Action", "Windows / Linux", "macOS"],
      rows: [
        ["Play / Stop", "`Space`", "`Space`"],
        ["Stop", "No separate default", "No separate default"],
        ["Record / Finish Recording", "`R`, `Ctrl+R`, numpad `*`", "`R`, `Cmd+R`, numpad `*`"],
        ["Go to Absolute Start", "`1`, `Home`", "`1`, `Home`"],
        ["Arm / Disarm Selected Tracks (track controls / mixer)", "`Ctrl+Shift+R`", "`Cmd+Shift+R`"],
        ["Toggle Loop", "`L`", "`L`"],
        ["Toggle Metronome Enable", "`K`", "`K`"],
        ["Start / Stop Click-Only Metronome", "`Ctrl+Shift+Space`", "`Cmd+Shift+Space`"],
        ["Set Loop to Selection", "`Ctrl+L`", "`Cmd+L`"],
        ["Tap Tempo", "`T`", "`T`"],
      ],
    },

    {
      type: "callout",
      tone: "note",
      label: "Click-only shortcut",
      text: "Ctrl+Shift+Space (Cmd+Shift+Space on macOS) mirrors Play click only / Stop click only in Metronome Settings, including with the dialog closed. It is assigned in all 19 built-in profiles and can be customized or disabled. It changes standalone practice only. Transport, recording and Enable remain unchanged. If Enable is on during playback or recording, Stop click only can leave the transport-driven click sounding. Plain Space continues to start/stop transport, including an active recording. The Play/Pause button can pause separately.",
    },

    { type: "h3", text: "File" },
    {
      type: "table",
      head: ["Action", "Windows / Linux", "macOS"],
      rows: [
        ["New Project", "`Ctrl+N`", "`Cmd+N`"],
        ["Open Project", "`Ctrl+O`", "`Cmd+O`"],
        ["Open (Safe Mode)", "`Ctrl+Shift+O`", "`Cmd+Shift+O`"],
        ["Import Audio", "`Ctrl+I`", "`Cmd+I`"],
        ["Import MIDI", "`Ctrl+Alt+I`", "`Cmd+Ctrl+I`"],
        ["Save Project", "`Ctrl+S`", "`Cmd+S`"],
        ["Save As", "`Ctrl+Shift+S`", "`Cmd+Shift+S`"],
        ["Close Project", "`Ctrl+F4`", "`Cmd+F4`"],
        ["Render / Export", "`Ctrl+Alt+R`", "`Cmd+Ctrl+R`"],
        ["Project Settings", "`Alt+Enter`", "`Ctrl+Enter`"],
        ["Quit", "`Ctrl+Q`", "`Cmd+Q`"],
      ],
    },

    { type: "h3", text: "Edit" },
    {
      type: "table",
      head: ["Action", "Windows / Linux", "macOS"],
      rows: [
        ["Undo", "`Ctrl+Z`", "`Cmd+Z`"],
        ["Redo", "`Ctrl+Shift+Z` or `Ctrl+Y`", "`Cmd+Shift+Z` or `Cmd+Y`"],
        ["Cut", "`Ctrl+X`", "`Cmd+X`"],
        ["Copy", "`Ctrl+C`", "`Cmd+C`"],
        ["Paste", "`Ctrl+V`", "`Cmd+V`"],
        ["Duplicate", "`Ctrl+D`", "`Cmd+D`"],
        ["Delete selected clips", "`Delete` or `Backspace`", "`Delete` or `Backspace`"],
        ["Select All Tracks", "`Ctrl+A`", "`Cmd+A`"],
        ["Select All Clips", "`Ctrl+Shift+A`", "`Cmd+Shift+A`"],
        ["Deselect All", "`Esc`", "`Esc`"],
        ["Split at Playhead", "`S`", "`S`"],
        ["Group Selected Clips", "`Ctrl+G`", "`Cmd+G`"],
        ["Ungroup Selected Clips", "`Ctrl+Shift+G`", "`Cmd+Shift+G`"],
        ["Toggle Clip Mute", "`U`", "`U`"],
        ["Nudge Left", "`Left`", "`Left`"],
        ["Nudge Right", "`Right`", "`Right`"],
        ["Nudge Left (Fine)", "`Ctrl+Left`", "`Cmd+Left`"],
        ["Nudge Right (Fine)", "`Ctrl+Right`", "`Cmd+Right`"],
      ],
    },

    { type: "h3", text: "Timeline clip commands" },
    {
      type: "table",
      head: ["Action", "Windows / Linux", "macOS"],
      rows: [
        ["Join Selected MIDI Clips", "`Ctrl+J`", "`Cmd+J`"],
        ["Crossfade Selected Audio Clips", "`Shift+X`", "`Shift+X`"],
        ["Edit Selected Crossfade...", "Context menu or Command Palette", "Context menu or Command Palette"],
        ["Detect Selected Clip Tempo...", "Context menu or Command Palette", "Context menu or Command Palette"],
        ["Export Selected MIDI Clips...", "Context menu or Command Palette", "Context menu or Command Palette"],
      ],
    },
    {
      type: "p",
      text: "These defaults apply to the OpenStudio profile in timeline scope. Join requires compatible same-track MIDI clips. Crossfade requires overlapping audio clips. The menu shows the effective binding, selection count and disabled reason. Vendor profiles and custom mappings can differ. Assign unbound actions in **Keyboard, Mouse & Trackpad**. `X` remains the Mute Tool.",
    },

    { type: "h3", text: "Tools" },
    {
      type: "table",
      head: ["Tool", "Windows / Linux", "macOS"],
      rows: [
        ["Select Tool", "`V`", "`V`"],
        ["Split Tool", "`B`", "`B`"],
        ["Mute Tool", "`X`", "`X`"],
        ["Smart Tool", "`Y`", "`Y`"],
      ],
    },

    { type: "h3", text: "Insert" },
    {
      type: "table",
      head: ["Action", "Windows / Linux", "macOS"],
      rows: [
        ["New Audio Track", "`Ctrl+T`", "`Cmd+T`"],
        ["New AI Track", "`Ctrl+Alt+T`", "`Cmd+Ctrl+T`"],
        ["New MIDI Track", "`Ctrl+Shift+T`", "`Cmd+Shift+T`"],
        ["Quick Add Instrument Track", "`Ctrl+Shift+I`", "`Cmd+Shift+I`"],
        ["Import Media File", "`Insert`", "`Insert`"],
        ["Add Marker", "`M`", "`M`"],
        ["Add Named Marker", "`Shift+M`", "`Shift+M`"],
        ["Add Region from Selection", "`Shift+R`", "`Shift+R`"],
      ],
    },

    { type: "h3", text: "View" },
    {
      type: "table",
      head: ["Action", "Windows / Linux", "macOS"],
      rows: [
        ["Toggle Mixer", "`Ctrl+M`", "`Cmd+M`"],
        ["Toggle Virtual MIDI Keyboard", "`Alt+B`", "`Ctrl+B`"],
        ["Toggle Undo History", "`Ctrl+Alt+Z`", "`Cmd+Ctrl+Z`"],
        ["Clip Properties", "`F2`", "`F2`"],
        ["Edit Pitch", "`P`", "`P`"],
        ["Help Reference", "`F1`", "`F1`"],
        ["Keyboard, Mouse & Trackpad", "Options or Help menu", "Options or Help menu"],
        ["Zoom to Time Selection", "`Ctrl+Shift+E`", "`Cmd+Shift+E`"],
        ["Zoom In", "`+`, `=`, numpad `+`, `Ctrl++` retained", "`+`, `=`, numpad `+`, `Cmd++` retained"],
        ["Zoom Out", "`-`, numpad `-`, `Ctrl+-` retained", "`-`, numpad `-`, `Cmd+-` retained"],
        ["Zoom to Full Project", "`Ctrl+0`", "`Cmd+0`"],
        ["Save Screenset 1", "`Ctrl+Shift+1`", "`Cmd+Shift+1`"],
        ["Save Screenset 2", "`Ctrl+Shift+2`", "`Cmd+Shift+2`"],
        ["Save Screenset 3", "`Ctrl+Shift+3`", "`Cmd+Shift+3`"],
        ["Load Screenset 1", "`Ctrl+1`", "`Cmd+1`"],
        ["Load Screenset 2", "`Ctrl+2`", "`Cmd+2`"],
        ["Load Screenset 3", "`Ctrl+3`", "`Cmd+3`"],
        ["Command Palette", "`Ctrl+Shift+P`", "`Cmd+Shift+P`"],
      ],
    },
    {
      type: "p",
      text: "Screensets store the visible panels and their layout. Try one for editing and another for mixing. If `Ctrl/Cmd+0` has no effect in the mixer, choose **View → Zoom to Full Project**. It fits the clips and active recording within the zoom limits. Very long recordings may still need scrolling.",
    },

    { type: "h3", text: "Navigation" },
    {
      type: "table",
      head: ["Action", "Windows / Linux", "macOS"],
      rows: [
        ["Next Transient", "`Tab`", "`Tab`"],
        ["Previous Transient", "`Shift+Tab`", "`Shift+Tab`"],
      ],
    },

    { type: "h3", text: "Options" },
    {
      type: "table",
      head: ["Action", "Windows / Linux", "macOS"],
      rows: [
        ["Preferences", "`Ctrl+,`", "`Cmd+,`"],
        ["Tap Tempo", "`T`", "`T`"],
      ],
    },

    { type: "h3", text: "MIDI" },
    {
      type: "table",
      head: ["Action", "Windows / Linux", "macOS"],
      rows: [
        ["Quantize Notes Using Last Settings", "`Q`", "`Q`"],
        ["Transpose +1 Semitone", "via menu or command palette", "via menu or command palette"],
        ["Transpose -1 Semitone", "via menu or command palette", "via menu or command palette"],
        ["Transpose Octave Up (+12)", "via menu or command palette", "via menu or command palette"],
        ["Transpose Octave Down (-12)", "via menu or command palette", "via menu or command palette"],
        ["Velocity +10%", "via menu or command palette", "via menu or command palette"],
        ["Velocity -10%", "via menu or command palette", "via menu or command palette"],
        ["Reverse MIDI Notes", "via menu or command palette", "via menu or command palette"],
        ["Invert MIDI Note Pitches", "via menu or command palette", "via menu or command palette"],
        ["Select All Notes", "`Ctrl+A`", "`Cmd+A`"],
        ["Piano Roll Range Tool", "`Ctrl+Shift+R`", "`Cmd+Shift+R`"],
        ["Pitch Editor Select Tool", "`V`", "`V`"],
        ["MIDI Panic", "`Ctrl+Alt+P`", "`Cmd+Ctrl+P`"],
      ],
    },
    {
      type: "p",
      text: `Run the unassigned MIDI transforms from the menu or Command Palette. See [MIDI & piano roll](${SITE_PATHS.docs}/midi-and-piano-roll) for note editing, step input and hardware setup.`,
    },

    { type: "h2", id: "editor-shortcuts", text: "Keys that depend on focus" },
    { type: "p", text: "The table uses `Primary` for `Ctrl` on Windows and Linux or `Cmd` on macOS. Select the track, lane or notes you want to edit first." },
    {
      type: "kv",
      rows: [
        ["Track controls or mixer · Mute / Solo / Arm selected tracks", "`M` / `S` / `Primary+Shift+R`"],
        ["Track controls or mixer · Select all / deselect / delete tracks", "`Primary+A` / `Esc` / `Delete`"],
        ["Timeline or automation · Show or hide arrangement automation", "`A`"],
        ["Automation lane · Next or previous point", "`Tab` or `Shift+Tab`"],
        ["Automation point · Adjust time or value", "`Left` / `Right` or `Up` / `Down`"],
        ["Automation lane · Add a point at the playhead", "`Primary+Enter`"],
        ["Automation lane · Delete selected point / clear lane", "`Delete` or `Backspace` / `Primary+Delete`"],
        ["Piano Roll · Draw / Select / Erase / Trim", "`D` / `V` / `E` / `T`"],
        ["Piano Roll · Split / Glue / Mute / Velocity", "`B` / `G` / `M` / `Y`"],
        ["Piano Roll · Line / Zoom / Pan / Range", "`L` / `Z` / `H` / `Primary+Shift+R`"],
        ["Piano Roll · Repeat the selection or range", "`Shift+R`"],
        ["Piano Roll · Move notes left or right by the step size", "`Shift+Left` or `Shift+Right`"],
        ["Piano Roll · Transpose a semitone / octave", "`Up` or `Down` / hold `Shift` for octaves"],
        ["Step Input · Enter notes / add a sharp", "`A` to `G` / hold `Shift`"],
        ["Step Input · Move cursor / change octave", "`Left` or `Right` / `Up` or `Down`"],
        ["Pitch Editor · Select / Drift / Vibrato", "`V` / `2` / `3`"],
        ["Pitch Editor · Transition / Draw / Split", "`4` / `5` / `6`"],
        ["Pitch Editor · Move a semitone / 10 cents", "`Up` or `Down` / hold `Shift` for 10 cents"],
        ["Pitch Editor · Select all / correct to scale / merge notes", "`Primary+A` / `Q` / `Primary+J`"],
        ["Piano Roll or Pitch Editor · Close active editor", "`Esc`"],
        ["Script editor · Run current script", "`Primary+Enter`"],
      ],
    },
    { type: "p", text: "After a complete recording, a timeline `Delete` removes the new clips together. Check the focus first. In track controls or the mixer that key can remove tracks. Use **View → Undo History** to inspect your edits. The Pitch Editor uses its own Undo history." },

    { type: "h2", id: "workspace-navigation", text: "Navigate with the keyboard" },
    { type: "p", text: "Open **View → Navigate Workspace & Clips…**. Choose a panel, track or clip. **Reveal** expands any closed parent folders, which you can undo. **Edit MIDI** opens or focuses the Piano Roll. Search for **Focus Track Controls**, **Focus Timeline**, **Focus Transport**, **Focus Mixer**, **Focus MIDI Editor** or **Focus Main Toolbar** to give those destinations keys of their own. These commands start unassigned." },
    { type: "p", text: "Tab to the track-panel separator and use `Left` or `Right`. On a docked MIDI or mixer divider, use `Up` or `Down`. Hold `Shift` for larger steps or use `Home` and `End` to reach the limits. In a dialog, `Space` activates a focused button or checkbox and `Esc` closes the active dialog." },

    { type: "p", text: "In **Options → Preferences → Display**, choose **UI Font Scale**, **Interface motion** and **Larger toolbar and navigation controls** to suit your screen. The app can follow your system motion setting or use reduced or full motion." },

    { type: "h2", id: "mouse-and-scroll-gestures", text: "Mouse and scroll gestures" },
    {
      type: "p",
      text: "Most gestures live on the timeline. `Primary+Scroll` zooms around the pointer, from 1 to 1000 pixels per second. The rest are in the table.",
    },
    {
      type: "table",
      head: ["Surface / action", "OpenStudio mouse gesture"],
      rows: [
        ["Vertical workspace scroll", "Scroll"],
        ["Timeline zoom", "Primary+Scroll"],
        ["Horizontal timeline scroll", "Shift+Scroll"],
        ["Resize track height", "Alt/Option+Scroll"],
        ["Zoom waveform height", "Primary+Shift+Scroll"],
        ["Move / copy clip", "Drag / Primary+Drag"],
        ["Slip-edit clip contents", "Primary+Shift+Drag"],
        ["Axis-lock clip move", "Shift+Drag locks to the first axis that crosses the threshold"],
        ["Move clip without snap", "Alt/Option+Drag"],
        ["Resize / fine resize clip edge", "Drag / Primary+Drag edge"],
        ["Symmetric resize / stretch clip", "Shift+Drag / Alt/Option+Drag edge"],
        ["Seek on empty timeline", "Click"],
        ["Select range / extend selection", "Primary+Click-drag / Shift+Click-drag"],
        ["Create a razor edit", "Alt/Option+Drag empty timeline"],
        ["Select / toggle / range-select track", "Click / Primary+Click / Shift+Click track header"],
        ["Solo track", "Alt/Option+Click track header"],
        ["Move / fine-move automation point", "Drag / Primary+Drag"],
        ["Constrain automation point vertically / delete", "Shift+Drag / Alt/Option+Click point"],
        ["Adjust / fine-adjust fade handle", "Drag / Primary+Drag"],
        ["Symmetric fade / cycle fade shape", "Shift+Drag / Alt/Option+Click handle"],
        ["Seek from ruler", "Click ruler"],
        ["Project/loop range from ruler", "Plain horizontal drag or Primary+Drag"],
        ["Edit time selection from ruler", "Shift+Drag sets or extends the selection"],
        ["Time zoom from ruler", "Drag up to zoom out or down to zoom in"],
        ["Fit zoom range", "Alt/Option+Drag ruler"],
        ["Copy selected clips", "Primary+Drag a selected clip. The full selection follows at 50% opacity"],
        ["Copy selected track rows", "Primary+Drag a track header. Copies settings, FX and content, including collapsed folder children"],
        ["Move MIDI notes in time only", "Primary+Drag note body. Pitch is held and snap is bypassed"],
        ["Move MIDI notes in pitch only", "Shift+Drag note body. Exact start times are held"],
        ["Piano Roll or Pitch Editor time zoom", "Primary+Scroll over the grid"],
        ["Piano Roll or Pitch Editor horizontal scroll", "Shift+Scroll over the grid"],
        ["Adjust a parameter / fine adjustment", "Scroll / Shift+Scroll on the control"],
        ["Context menu", "Right-click"],
      ],
    },
    {
      type: "p",
      text: "In the OpenStudio mouse profile, `Primary+Drag` on the timeline background creates an edit time selection. `Shift+Drag` on the ruler sets or extends it. Plain horizontal ruler drag sets the separate project/loop range without changing that edit selection. With the default Seek mapping, a plain ruler drag locks direction after a small threshold. Vertical movement changes time zoom, with up showing more time and down showing less, while track height stays unchanged. Explicit profile/custom actions keep their selection, loop or zoom-range roles. Disabled mappings remain inactive. Razor edits come from `Alt/Option+Drag` on the background. Keyboard, Mouse & Trackpad shows the effective profile and overrides.",
    },

    { type: "h2", id: "input-profiles", text: "Input profiles" },
    {
      type: "p",
      text: "The Cubase profile maps `F6` to the envelope panel, `Alt/Option+R` to all-track Read and `Alt/Option+W` to all-track Write. Write also enables Read, and switching Write off leaves Read on. Master R/W is controlled separately.",
    },

    {
      type: "p",
      text: "OpenStudio can adopt another DAW's input conventions without changing the project or the audio engine. Keyboard and mouse/scroll behaviour are separate choices, so Cubase-style keys with REAPER-style timeline scrolling is a valid combination.",
    },
    {
      type: "ol",
      items: [
        "Open **Options → Keyboard, Mouse & Trackpad** (also available in **Help**).",
        "Choose a **Keyboard profile**.",
        "Choose a separate **Mouse & scroll profile**. Open **Mouse & gestures** to inspect wheel actions. To change individual gestures, use **Options → Preferences → Mouse**.",
        "Search the action list to see the effective keys and their active scope.",
      ],
    },
    {
      type: "p",
      text: "You can choose both profiles at first launch. OpenStudio includes 19 built-in profile families.",
    },
    {
      type: "table",
      head: ["Built-in profile families", "", "", ""],
      rows: [
        ["OpenStudio", "Pro Tools", "Cubase / Nuendo", "REAPER"],
        ["Audacity", "Logic Pro", "FL Studio", "Ableton Live"],
        ["Studio One", "Bitwig Studio", "Reason", "Cakewalk / Sonar"],
        ["GarageBand", "Digital Performer", "Ardour", "Adobe Audition"],
        ["Mixcraft", "Waveform", "Renoise", ""],
      ],
    },
    {
      type: "p",
      text: "A profile maps documented source-DAW conventions onto equivalent OpenStudio actions. It does not claim to reproduce commands OpenStudio has no match for. Most profiles keep the OpenStudio binding where the source defines no override. Explicit empty mappings prevent known collisions. Digital Performer, Waveform, and Renoise use a strict policy, so commands without a verified mapping stay unassigned. `Esc` for closing an active modal and the OpenStudio-specific click-only metronome shortcut are deliberately bound everywhere.",
    },
    {
      type: "p",
      text: "Every profile is selectable on every platform. When the source DAW is not native to your operating system, the selector labels it as **cross-platform emulation**. Printed key names are normalised for the current platform, including the Command/Control and Option/Alt distinctions.",
    },
    {
      type: "callout",
      tone: "note",
      label: "Published defaults only",
      text: `Profiles follow published shortcut sheets. They do not reproduce a customised map you built in the other DAW. Source links are listed in the [upstream profiles document](${REPO.inputProfilesDoc}).`,
    },

    { type: "h2", id: "custom-profiles", text: "Custom keyboard profiles" },
    { type: "p", text: "Open **Options → Keyboard, Mouse & Trackpad** and choose a base keyboard profile. Create a named copy if you want to switch between maps. You can duplicate, rename or delete a custom profile and transfer it as JSON. Mouse settings stay with the selected mouse profile." },
    {
      type: "ol",
      items: [
        "Search for the action and check its scope. For example, `Primary+J` in the Pitch Editor merges pitch notes. On the timeline `Ctrl/Cmd+J` joins selected MIDI clips.",
        "Expand **Custom profiles & platform overrides**, choose **Edit overrides for** and select **All platforms**, one operating system or **Other / fallback**. A platform-specific list replaces the shared list on that platform.",
        "Choose **Add key**, press your combination and review conflicts. Repeat to give the same command several bindings.",
        "Use **Disable** to leave it unassigned or **Inherit** to go back to the base mapping.",
      ],
    },
    {
      type: "p",
      text: "Bindings resolve by scope, so the same key can mean different things in different editors. The scopes are global, Timeline/ruler, track controls, Mixer, Piano Roll, Pitch Editor, automation, browser, plug-in, modal, and contextual surfaces. Ordinary typing, native text-editing shortcuts, input-method composition and active shortcut capture take precedence. Recognized global modifier shortcuts can still run while a text field is focused. Focus does not disable every command.",
    },
    {
      type: "p",
      text: "OpenStudio checks the size and structure of an imported profile and rejects unknown actions or unreachable key combinations. A successful import appears as a new local copy.",
    },
    { type: "h2", id: "custom-actions", text: "Give a sequence of edits one key" },
    { type: "p", text: "Stop playback in the main window and choose **Options → Custom Actions…**. Name the sequence and arrange 1–32 steps such as Duplicate, Nudge and Quantize to Grid. Choose **Save custom action**. Select clips and try **Run saved action**. One Undo reverses the completed sequence. If a step fails, check Undo History for any incomplete edits." },
    { type: "p", text: "Search for your saved sequence in the shortcut window or Command Palette. Renaming it keeps its shortcut. Up to 128 sequences are saved on this computer. Only the listed arrangement edits can be combined." },
    { type: "p", text: "For a clickable version, choose **View → Toolbar Editor… → New Toolbar**. Name the toolbar, choose the **Action** and click **Add**. Show or hide the toolbar as needed. The trash icon beside a button removes that button." },
    { type: "h2", id: "printing-a-cheat-sheet", text: "Printing a cheat sheet" },
    {
      type: "p",
      text: "In **Help → Keyboard, Mouse & Trackpad**, choose **Export Cheat Sheet** in the desktop app. Save the HTML file, open it in a browser and print it or save as PDF. In a browser build choose **Print Cheat Sheet**. Both use your current profile, platform, overrides and unassigned keys.",
    },
    {
      type: "p",
      text: `If a key stops working, check which window and editor have focus first (ordinary typing belongs to text fields, and native plug-in editors may consume their own keys), then confirm the selected profile, the platform override, and the action's scope in the shortcut window. The full checklist is in [Troubleshooting](${SITE_PATHS.docs}/troubleshooting).`,
    },
  ],
};

export default doc;
