import { SHOTS } from "@/data/siteContent";
import { SITE_PATHS } from "@/constants/routes";
import type { DocContent } from "../types";

const doc: DocContent = {
  updated: "2027-01-01",
  appReference: { commit: "7b83509221da9b85193f17e67eca78f0cdbe021f", channel: "development" },
  blocks: [
    {
      type: "p",
      text: "Click **FX** on a track to add an effect. Built-in devices are ready to use. For an installed plugin, start with [Formats and scan paths](/docs/plugins-and-scanning#formats-and-scan-paths). Shortcuts use the default OpenStudio profile. On macOS use `Cmd` for `Ctrl`.",
    },

    { type: "h2", id: "fx-chain-architecture", text: "FX chain positions" },
    {
      type: "table",
      head: ["Chain", "Where it sits", "Typical use"],
      rows: [
        ["Input FX", "Before the track fader", "Input conditioning: EQ, compression, gating"],
        ["Track FX", "Before the track fader", "Standard insert effects"],
        ["Master FX", "On the master bus output", "Mastering chain"],
        ["Monitor FX", "Listening path only", "Headphone or speaker correction excluded from export"],
      ],
    },
    {
      type: "p",
      text: "The FX Chain panel switches between **Input FX** and **Track FX**. Click **FX** on the master strip for the master chain. For parallel branches, keyboard splits or macros, see [FX Rack in Mixing and routing](/docs/mixing-and-routing#routing-matrix).",
    },

    {"type": "h2", "id": "built-in-effects", "text": "Built-in effects"},
    {"type": "p", "text": "Built-in processors carry the OpenStudio prefix and are independently insertable and reorderable. Choose an effect in the FX browser, then open its editor from the chain. NAM Rack has its own editor and [setup guide](/docs/nam-rack-setup)."},
    { type: "p", text: "In **Plugin options → Signal path**, EQ, Preamp, Saturator, Chorus, Pitch Correct and the original controls of the four stock instruments offer **Legacy** and **Corrected**. New instances with this option use Corrected. Older states without a saved choice retain Legacy. Stop playback before changing the path because it resets processing history." },
    {"type": "table", "head": ["Processor", "Main use"], "rows": [["EQ / Graphic EQ", "24-band parametric editing and dynamics, or independent 10/31-band graphic banks"], ["Compressor / Gate / Limiter", "Compression characters, keyed gating/expansion and output limiting"], ["Preamp / Saturator / Gain Phase", "Tone and drive, nonlinear colour, or timing/polarity/phase alignment"], ["Reverb / Delay / Chorus", "41 reverb types including convolution; stereo delay; chorus/flanger/phaser"], ["Basic Synth / Piano / Clean Guitar / Drums", "Four synthesized instruments requiring no sample packs"], ["Pitch Correct", "Existing graphical clip editor entry and compatible realtime correction settings"]]},
    {"type": "h3", "text": "Controls, presets and history"},
    {"type": "p", "text": "Drag a knob vertically, hold Shift for fine adjustment, double-click to reset, or type a value and press Enter. Escape cancels typed entry. Keyboard and wheel behavior follow the active input profile. One continuous gesture creates one editor Undo step. Detail pages show controls relevant to the selected engine; hidden engine settings remain saved."},
    { type: "p", text: "Click **Find** to jump to a parameter or page without changing the active sound. Compact editors separate controls into pages. Enlarge the window for **Overview** on instruments and more detail in Reverb." },
    { type: "p", text: "Use **A/B** to compare complete settings during this editor session. Copy the current slot to the other before editing. **Host bypass** belongs to the slot in the chain. A preset can also restore a processor’s own bypass, so check both when an effect goes quiet." },
    { type: "p", text: "Use **Plugin options** to import or export an `.ospreset` for the same processor. Complete state includes MIDI maps, family memories and embedded impulse responses where applicable." },
    {"type": "h3", "text": "Parametric and graphic EQ"},
    {"type": "p", "text": "The standalone EQ has 24 bands, per-band Stereo/L/R/Mid/Side targets, extended cuts and tilt shapes. Select a band in the graph for its applicable frequency, gain, Q and dynamics controls. The default first/last bands are disabled HPF/LPF filters; their power buttons enable them. Dragging a cutoff handle changes frequency without changing gain. The embedded channel-strip EQ retains its separate eight-band scope."},
    {"type": "p", "text": "Choose Minimum, Linear or Minimum FIR processing above the graph. Ordinary band dynamics, opt-in Linear band dynamics and Spectral dynamics are distinct paths. Dynamics supports internal/external detector choices where applicable. Phase changes preserve supported active dynamics through a prepared transition. Processing changes can alter latency; the host aligns dry/wet and bypass accordingly."},
    {"type": "p", "text": "Use Group for linked selections and relative frequency/gain/Q offsets, or the selected-band menu for Copy, Duplicate, Reset and Remove. Draw and Match can audition a proposal before Apply; Cancel restores the saved sound. Match learns a current output and a reference from another EQ or an audio file. Saved spectrum references live on this device/browser profile and are separate from projects and presets. Grab freezes a spectrum for peak editing. Display controls resolution, source, range, tilt, Hold and Pause without changing audio."},
    {"type": "p", "text": "Instances opens another running EQ or a paged graph overview. References overlays spectra from up to two other instances. Files & startup in the preset library manages complete state and startup choices. MIDI programs stores up to 32 bank/program settings; edit the map while transport is stopped. Mixed processing configurations are prepared before recall, reserve the bank's largest latency and warm/crossfade the incoming setting. Disable recall before manually changing processing configuration; a MIDI target change does not make that audible transition instantaneous."},
    {"type": "p", "text": "Graphic EQ keeps separate 10-band and 31-band banks, with grouped gestures, relative offsets, cuts and channel targets. Wide windows expose the full bank; compact windows page through frequencies. Flat bank resets the active bank; Reset selected resets only its selected bands in one grouped edit. The graph and analyzer are native data, not a simulated response."},
    {"type": "h3", "text": "Dynamics and colour"},
    {"type": "p", "text": "Compressor provides Clean/Legacy, FET, two opto and two VCA profiles with contextual timing, detector and channel controls. Its meter can show gain reduction or input/output average; these digital displays are not calibrated hardware meters. Gate offers filtered internal/external keys, detector audition and envelope shaping. New standalone Gate instances use Transient response: Peak/Auto rise is immediate before Attack in Gate mode, while RMS integrates and Expansion keeps its continuous response. Old state and NAM retain Legacy. There is no lookahead guarantee for instantaneous pulses."},
    {"type": "p", "text": "Limiter offers eight original responses, audio oversampling, aligned bypass and reconstructed-peak/loudness history. Oversampling is a processing choice, not proof of a ceiling for every possible signal. Export dither and effective bit depth are separate final-output settings in [Rendering and export](/docs/rendering-and-export). Saturator provides original drive voices, mix and estimated compensation; judge the level-matched result by listening."},
    { type: "p", text: "For extra colour, try **Audio stages → Original stages** in Compressor and Preamp. Legacy is the default. Original uses more CPU and adds latency. In Preamp, use **Output drive** for colour and **Output trim** for the final level. Compare at matching levels." },
    {"type": "h3", "text": "Reverb, delay and modulation"},
    { type: "p", text: "Choose one of 41 Reverb types, set decay and mix, then open its detail pages. Switching types remembers your edits. **Load voice preset** replaces the current type’s settings, while **Load voiced collection** replaces every type’s bank. Both support Undo. Save your changes under a new preset name." },
    { type: "p", text: "In **Setup**, choose **Calibrated** return level for fixed wet-level adjustments or **Original** to preserve earlier gain. **Output** adjusts the whole dry/wet mix from −60 to +12 dB, including tails. **Lock balance** protects routing when loading a preset, which can still change Output." },
    { type: "p", text: "Use **Corrected** controls to smooth Wet and Dry changes. **Legacy** preserves older behavior. Some engines also offer **Character → Processing → Refined** for a different texture. Compare at a matched level on your own material." },
    { type: "p", text: "For Spectral Shimmer, **Spread** distributes the pitch processing over time and adds 30 ms to the pitched path. Try **Input** for a single shift before the reverb tank. In Vowel hall, raise **Broadband body** if the resonances sound thin." },
    { type: "p", text: "Watch the level during Hold. **Infinite** can keep adding new input while **Freeze** holds what is already there. Lower the send if the reverb builds up or distorts. Lowering Output after the tank cannot undo that distortion." },
    {"type": "p", "text": "For Convolution, import a mono, stereo or four-path IR. Preparation reports progress and can be cancelled; a failed/cancelled preparation leaves the previous applied response usable. Apply/Revert separates source/shaping edits from the active sound. Original IR bytes travel in complete state. Shaping, source blend, synthetic tail enhancement, wet EQ/modulation and isolated audition are available in their detail pages. Declared room geometry and diagnostic decay plots are not measured venue reconstruction or certified acoustics."},
    {"type": "p", "text": "With a four-channel IR, Balance > Output layout > Four outputs splits diagonal paths to Main 1/2 and cross paths to auxiliary 3/4. Route the auxiliary pair through a track send; adding the pairs recovers the stereo matrix before independent destination processing. This is a matrix-path split, not arbitrary surround. Mono/stereo IRs keep stereo-sum behavior. The four-path channel-order selector remains separate."},
    {"type": "p", "text": "Delay separates Digital, Tape, Analog, Multi and Dual modes from left/right timing and sync. Effective milliseconds and host/fallback/retained tempo status come from the processor. Motion, tone/colour, ducking, diffusion and routing live on contextual pages. Diffusion currently adds span after the repeat; pitch, reverse and frequency-shift delay families are not implemented. Chorus switches between Chorus, Flanger and Phaser with applicable voices/stages, waveform, sync, feedback and tone. Ensemble reports its effective minimum voices and cutoff; inactive settings remain saved."},
    {"type": "h3", "text": "Gain, polarity and alignment"},
    {"type": "p", "text": "Gain Phase combines manual fractional timing, polarity, all-pass and saved spectral FIR with Align tracks. Capture a group of two to eight instances, review a proposal, audition it, then Apply with whole-group Undo. Short/fixed captures use declared sparse windows. To-project-end continuously analyzes the selected span for up to 30 minutes through a bounded queue. Changed routes, sources or latency and missing coverage invalidate Apply. A confidence threshold is a heuristic, not an acoustic correctness probability."},
    { type: "h3", text: "Synthesized instruments and audition" },
    { type: "p", text: "The desktop development build has 30 **Factory - Starter** sounds across four instruments, including 18 new Studio voices. Add an instrument from **FX** and open **Preset** to see its sounds. Projects keep their preset choices. The tone of Studio voices can change between development builds." },
    { type: "p", text: "For an editable phrase, choose **File → Starter Library / Stock Sounds…**. Stop playback, pick a sound or session, then **Insert into current project** at the playhead or **Open as new project**. Opening a new project prompts you about unsaved edits." },
    { type: "h3", text: "Playing Studio voices" },
    { type: "p", text: "Try the same key or pad at four **Audition velocity** settings. Soft (48), Medium (80), Firm (100) and Accent (127) affect the next preview without editing recorded notes. Open **Playing guide** for the selected sound. In Basic Synth and Clean Guitar, the grouped buttons recall a full preset. **Undo** restores your edits." },
    {
      type: "ul",
      items: [
        "**Basic Synth** opens on Analogue poly. Try a chord, then overlap two notes on Analogue lead for a slide. On a keyboard with polyphonic aftertouch, press harder on just one held key to shape that note.",
        "Overlap notes on Solo violin for one bow. Compare short Spiccato violin strokes with plucked Pizzicato strings. Swell a String section chord with expression (CC11). Add pressure to a soft Concert flute or Tenor sax note to bring out higher harmonics.",
        "Under **Ambient**, try the stereo pads Velvet horizon, Glass aurora and Distant tide. Set **Rise** for the swell and **Release** for the tail. Turn on **Hold keys**, tap a chord and drag in **Audition motion**. Move right for brightness and up for movement, or use the arrow keys on the **Colour** and **Motion** sliders. **Reset** returns to Colour 64 and Motion 0. This previews the gesture without recording it.",
        "**Clean Guitar** opens on Steel acoustic. Try Clean electric, Driven electric, Palm-muted drive or Fingerstyle bass. Lower **Colour** to pluck near the neck or raise it toward the bridge. Choose **Chords** for independent notes, **Hammer / pull** for connected notes at 1–25 ms, or **Slide** for a longer glide. Overlap the notes to hear the transition. Use the pitch wheel to bend a held note.",
        "**Piano** opens on Concert grand. A continuous damper pedal (CC64) eases damping at 1–63. At 64 or above it sustains notes and can catch a fading chord. For a melody over one ringing chord, press sostenuto (CC66) while holding the chord, then lift your fingers and play with sustain off.",
        "**Drums** opens on Acoustic kit. Choose **Core**, **Shells**, **Cymbals**, **Hand drums** or **Percussion** for 49 sounds across General MIDI notes 35–81 and hi-hat edges 22 and 26. Strike an open hat (46 or 26), then choose **Closed** in **Audition hat · CC4** while it rings. On a controller, move CC4 from open (0) toward closed (127). Crossing 112 closes a ringing hat. Note 44 plays a foot strike.",
        "Try an open triangle (81), then mute it with 80. The muted cuica (78) and high conga (62) also damp their open strokes (79 and 63) on the same MIDI channel.",
      ],
    },
    { type: "p", text: "On melodic Studio voices, use **Glide** at zero for chords. Raise it to play one note per MIDI channel. Leave a gap for a fresh attack." },
    { type: "h3", text: "Playing on web and mobile in the private preview" },
    { type: "p", text: "In **Instruments & drums**, choose a **Starter sound** or use the magnifying glass to browse. On compact screens, use the arrows to see the other four shortcuts. Choose **Play** on a Studio voice. With **Touch**, tap low on a key or pad for a stronger hit. On a wind or string voice, drag vertically on a held key for pressure." },
    { type: "p", text: "For guitar or bass, choose **Frets** and drag along one string. **Bend** keeps one note. **Hammer / pull** and **Slide** connect separate notes. Changing techniques or starting a recording keeps your fret position. Use **Tone** to choose transitions between overlapping keys. **Frets** keeps its own technique. Fingerstyle bass starts with **Bend** on the fretboard and a 78 ms slide on keys. Patterns with independent MPE bends turn off Glide. Overdubbing keeps those bends. Replacing the pattern with an ordinary keyboard take restores the saved Glide." },
    { type: "p", text: "On Concert grand, compare **Half pedal**, **Sustain** and **Sostenuto**. When you start a take, **Record** keeps your damper position and expression. On winds and strings it also carries over breath or bow pressure. Play the notes again to capture them." },
    { type: "p", text: "For a moving chord, choose Distant tide and tap **XY**. Move right for brightness and up for motion. Tap **Record**, play and drag, then choose **Stop take → Keep take** on an empty pattern. Revisit the movement in **MIDI → Edit controllers** under **Colour · CC74** and **Mod wheel · CC1**. The take keeps the last value per step." },
    { type: "p", text: "Select a drum hit, tap **Edit**, then choose **Flam, drag or roll**. Set up to eight hits per step and adjust the timing and velocity of each hit. When importing MIDI, clear **Snap drum hits to 1/16** to keep the first hit off the grid too. **Separate drum tracks** keeps each muted piece with its open sound." },
    { type: "p", text: "The 12 classic starters use their factory settings from the first preview. Applying unchanged controls keeps the same sound. Compare Felt sketch and Bright keys at two velocities, then try adjacent notes on Clean pick. Earlier projects keep their rendered audio and saved controls. Render a copy of an older pattern and compare tone and level before replacing the original." },
    { type: "h3", text: "Original instrument controls" },
    { type: "p", text: "Choose **Default** in **Preset** to return to the original controls, including individual drum outputs." },
    {"type": "p", "text": "Basic Synth includes two selectable oscillators, sub/noise, filter/amplitude envelopes, shared or per-note LFO, an eight-route Matrix and four CC-learn macros. Matrix pages retain all routes. MPE lower/upper zones and member/master bend ranges are opt-in; keep track MIDI channel on All for member-channel expression. Live controller targets are shown separately from saved base knobs. Presets save mappings and base values, not transient performance positions."},
    {"type": "p", "text": "Piano and Clean Guitar provide expressive releases and pedals, with optional coupled-body resonance. Guitar adds a Plucked loop engine, pick/pickup position, damping, palm mute and nine articulations/keyswitches. Play > Performance shows actual native string allocations, latched articulation and held/pedal/releasing roles, plus next-note overrides. Note labels precede bend/slide and resonance tails are separate. Finished voices disappear; unavailable feedback is explicit."},
    {"type": "p", "text": "Drums has sixteen audition pads and eight shared piece inspectors. Select a pad or Drum piece to edit level, tuning, pan, voice/articulation and output. The 128-note map can redirect incoming MIDI or Ignore it; pad names reflect the effective mapping. Articulated voices and choke behavior are synthesized, with Legacy retained for older state. These instruments require no sample library."},
    { type: "p", text: "On desktop, hold an audition key with the pointer or Enter. Focused Studio keys and pads also accept Space. Drum hits can ring after you let go. Audition stays out of recording and export. Closing the editor or switching away releases held previews. Export allows time for finite tails and lifts sustain and sostenuto at the end. For sounds that ring indefinitely, choose an export length." },
    {"type": "h3", "text": "Routing individual drum outputs"},
    {"type": "p", "text": "With the original Drums controls, use **Kit → Selected piece → Output** or the **Outputs** page to assign each piece exclusively to Main 1/2 or one of eight auxiliary stereo pairs, 3/4 through 17/18. In Track routing, create a send to a destination track and select matching Source channels. Add effects or render a stem on that destination. An unassigned pair is silent. Following stereo effects process the main pair while retaining auxiliaries. Send pre/post-fader choices apply to the selected pair. Old states restore every piece to Main 1/2."},
    {"type": "p", "text": "Projects, full state, Compare and Undo retain output routing. Isolated pad/keyboard audition folds its clone to stereo without changing the saved route. Stereo Freeze rejects tracks with enabled auxiliary sends; render destination buses as stems instead. Complete send restoration publishes the intended channels, gain and enabled state together. General bus and send workflows are in [Mixing and routing](/docs/mixing-and-routing)."},
    {"type": "h3", "text": "Pitch correction"},
    {"type": "p", "text": "Pitch Correct opens the existing Edit Pitch session for a chosen eligible audio clip. It checks for active realtime correction on the playback route without silently bypassing effects. The compatible realtime processor keeps Legacy Humanize and adds opt-in Sustained notes. Graphical Apply and realtime correction are different operations; there is no second pitch canvas or duplicated graphical Humanize control. See [Pitch editing](/docs/pitch-editing) for source selection, editing and docked/detached operation."},

    { type: "h2", id: "formats-and-scan-paths", text: "Formats and scan paths" },
    {
      type: "callout",
      tone: "warn",
      label: "Before you upgrade a Mac project",
      text: "OpenStudio 0.1.10 disables AU and AUv3 hosting and adds Mac CLAP bundle support. Before switching, keep the previous app, back up the project and its media, render tracks that use Audio Units with their effects, and save the vendor presets.",
    },
    {
      type: "p",
      text: "Install a 64-bit VST3, CLAP or LV2 plugin built for your operating system and processor. Select an audio track for effects or an instrument track for instruments. Choose **Track → Open Plug-in Browser for Selected Track**. Open **Folders** to see supported formats and active locations.",
    },
    {
      type: "p",
      text: "If an older project uses an Audio Unit, OpenStudio keeps the unavailable plugin’s identity, saved state and automation. Add a compatible version separately and check each preset, route and automation assignment. OpenStudio cannot translate AU settings automatically.",
    },
    {
      type: "p",
      text: "For a custom location, choose **Folders → Add Folder** and select the directory containing the plugin. **Scan** reuses unchanged entries. **Deep Scan** inspects every configured plugin again. For JSFX, use the effects-folder button, copy the `.jsfx` file there and run **Scan**.",
    },
    {
      type: "kv",
      rows: [
        ["macOS", "`/Library/Audio/Plug-Ins/` or `~/Library/Audio/Plug-Ins/` with VST3, CLAP or LV2 subfolders"],
        ["Windows", "`C:\\Program Files\\Common Files` with VST3, CLAP or LV2 subfolders"],
        ["Linux", "`~/.vst3`, `~/.clap`, `~/.lv2` or the corresponding folders under `/usr/lib` or `/usr/local/lib`"],
      ],
    },
    {
      type: "shot",
      src: SHOTS.fxChainBrowser,
      alt: "The OpenStudio FX chain panel with the plugin browser open",
      caption: "Scanned plugins listed by manufacturer and category beside the track's chain.",
    },

    { type: "p", text: "On Mac, install the complete `.clap` bundle in a search folder such as `~/Library/Audio/Plug-Ins/CLAP`. Scan the folder containing the bundle. Each plugin inside it gets a separate listing. If **Scan details** reports a missing executable, reinstall the whole bundle from its vendor." },
    { type: "p", text: "CLAP supports one compatible MIDI 1 or MPE note port per direction. When a plugin supplies MIDI output, it replaces the incoming stream, so a filter can intentionally silence notes. MIDI 2, native-note-only input and multiple independent note ports are unsupported. Reload after an audio port layout change. Set an explicit export tail for delay or reverb. A plugin that requires real-time processing can reject offline export." },
    { type: "h2", id: "adding-and-editing", text: "Adding a plugin, editors, presets, and A/B" },
    {
      type: "ol",
      items: [
        "Open the FX Chain panel for the track.",
        "Select the intended chain and search the plugin list by name, maker or category.",
        "Click **Add** beside the plugin.",
        "Use the editor button on the loaded effect to show its controls.",
      ],
    },
    {
      type: "p",
      text: "Open **File → Project Manager / Media Pool… → FX & windows** to find effects and instruments across a project. Refresh the list of floating editors and choose **Focus window** or **Close window**. Closing an editor leaves the processor in the chain.",
    },
    {
      type: "shot",
      src: SHOTS.pluginHosting,
      alt: "A third-party plugin editor hosted by OpenStudio",
      caption: "A hosted VST3 editor in its own native window.",
    },
    {
      type: "p",
      text: "Use **Show last touched** to find an eligible automation control. Track and input FX also support MIDI Learn for controller messages. See [Mixing and routing](/docs/mixing-and-routing#automation) for Read, Write, Automation Safe and Punch Preview.",
    },
    {
      type: "p",
      text: "To save a preset, set the parameters, click the preset save icon in the FX Chain panel, and name it. Load one from the plugin's preset browser. Plugin state is also stored in the project. For VST3 plugins, A/B comparison gives you two independent slots: set up A, switch to B, adjust, and toggle between them to compare by ear.",
    },

    { type: "h3", text: "Run a plugin in a separate process" },
    {
      type: "p",
      text: "A separate worker lets the rest of the project keep running if a plugin crashes. You can use it on Windows, Mac and Linux. Workers have your account’s file access, so use only plugins you trust.",
    },
    {
      type: "ol",
      items: [
        "Select a track and choose **Track → Open Plug-in Browser for Selected Track**. Select **Separate process (crash protection)** and check the added latency.",
        "Choose **Add**. To use another chain, close the browser after setting the preference and choose **Add** in that chain’s **Available Plugins** list.",
        "Open the loaded effect’s editor and choose **Open isolated native editor** for the vendor’s controls.",
        "If the plugin stops responding, choose **Restart worker** in its editor. The worker restores its last confirmed state. Recent changes may be lost.",
      ],
    },
    {
      type: "p",
      text: "The checkbox saves a preference for that plugin on this computer. It applies on the next load, including when you reopen a project. Existing instances keep their current mode. Separate process supports up to 32 active audio channels, 16 buses per direction and 8,192 parameters. Reload after a bus layout change. Clear the checkbox before loading a larger layout or using ARA.",
    },

    { type: "h2", id: "bypass-reorder-safe-mode", text: "Bypass, reordering, and safe mode" },
    {
      type: "ul",
      items: [
        "**FX Bypass** on the track header bypasses the whole chain without removing anything. The FX button turns from green (active) to red (bypassed). Individual plugins bypass from inside the FX Chain panel.",
        "Drag a loaded FX row's grip handle onto another row in a track, input or master chain to reorder it; signal flows top to bottom. The order changes in native audio processing as well as the list. Focus the grip and press Up or Down to move an effect one position with the keyboard. Dropping outside or cancelling retains the order. Undo and Redo restore the processing order and envelopes remain attached to their plugin. Track/input MIDI Learn references follow reorder; removal Undo restores the saved mappings.",
        "**File → Open Project (Safe Mode)…** (`Ctrl+Shift+O`) skips saved instruments and FX. Close any other tab holding this file first. Diagnose the problem on a copy to protect the original project.",
      ],
    },

    { type: "h3", text: "Recover unavailable effects" },
    {
      type: "p",
      text: "Save a copy with **File → Save Project As…**. If two instances of the same effect appear in a chain, OpenStudio keeps their settings and automation separate, including when an effect is unavailable. Check each instance after reopening the copy.",
    },
    {
      type: "p",
      text: "Restore the original plugin and its resources, then stop playback. Select the track and run **Open Selected Track Envelope Manager** from the Command Palette. Choose **Retry FX** for the missing effect. Listen to the track and check its automation before saving. For an Audio Unit, use the earlier Mac build to render a reference or add a supported format separately.",
    },

    { type: "h2", id: "bridges-ara-sidechain", text: "32-bit bridge, ARA2, and sidechain" },
    {
      type: "p",
      text: "Route a sidechain to a plugin that accepts a sidechain input. For ARA, clear **Separate process (crash protection)** before loading a compatible VST3 plugin in a track FX chain. An ARA-enabled build attempts to initialize ARA, attach the track’s audio clips and open its editor. Compatibility varies by plugin.",
    },
    {
      type: "callout",
      tone: "warn",
      label: "Use 64-bit plugins",
      text: "A bridge action exists internally, but there is no supported 32-bit hosting workflow. Install the 64-bit version of the plugin.",
    },

    { type: "h2", id: "troubleshooting", text: "When a plugin will not show up or misbehaves" },
    { type: "h3", text: "Plugin not in the list" },
    {
      type: "ol",
      items: [
        "Check **Folders** for supported formats and the directory containing the plugin. If a previous readable catalogue was recovered, run **Scan** to refresh it.",
        "Expand **Scan details** to see the path and failure reason. For a missing Linux CLAP library, check the plugin vendor’s dependency instructions.",
        "After correcting the problem, use **Retry** on the skipped entry. Use **Deep Scan** if the installed plugin changed but the list is still stale.",
        "Check the plugin file is not corrupted, for example by reinstalling it.",
      ],
    },
    { type: "h3", text: "Plugin crashes, hangs, or makes noise" },
    {
      type: "ol",
      items: [
        "Open a copy in Safe Mode (`Ctrl+Shift+O`) to skip loading saved instruments and FX.",
        "Add plugins one at a time in the copy until the problem returns.",
        "Check the plugin's documentation for channel configuration requirements; some expect a specific layout.",
        "Update the plugin to its latest version.",
        "Remove the plugin from the chain and add it again to reset its state.",
      ],
    },
    {
      type: "p",
      text: `More symptoms, including audio dropouts caused by heavy plugins, are indexed in [Troubleshooting](${SITE_PATHS.docs}/troubleshooting).`,
    },
  ],
};

export default doc;
