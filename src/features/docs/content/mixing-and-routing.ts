import { SHOTS } from "@/data/siteContent";
import { SITE_PATHS } from "@/constants/routes";
import type { DocContent } from "../types";

const doc: DocContent = {
  updated: "2026-12-28",
  appReference: { commit: "9d99538bf0e789d3592ba425c0c1e1a375c70238", channel: "coordinated", version: "0.1.10" },
  blocks: [
    {
      type: "p",
      text: "Build the balance on channel strips, send tracks to a shared effect and use automation to change the mix over time. Shortcuts here use the default OpenStudio profile. On macOS use `Cmd` for `Ctrl`. Check **Options → Keyboard, Mouse & Trackpad** for other profiles.",
    },

    { type: "h2", id: "mixer-panel", text: "The mixer panel" },
    {
      type: "p",
      text: "Toggle the mixer with `Ctrl+M`, **View → Show Mixer**, or the mixer icon in the main toolbar. It can also be detached into its own window. The **Master** strip is fixed on the left behind a divider; track strips follow in track order and can be reordered by dragging.",
    },
    {
      type: "shot",
      src: SHOTS.mixerMeters,
      alt: "The OpenStudio mixer panel with channel strips and meters",
      caption: "Master on the left, one strip per track, snapshots along the top.",
    },
    {
      type: "p",
      text: "Use **FX** to open the chain and the send controls to route signals. The strip also has pan, level, a peak meter, Solo, Mute, Record Arm and phase inversion. Right-click a strip or track header to open its menu. Navigate with the arrow keys and press Enter to choose.",
    },
    { type: "p", text: "Resize the mixer by dragging its header grip. For keyboard adjustments, Tab to the grip and use the arrow keys, Home or End. The pop-out button gives the mixer its own window." },
    {
      type: "p",
      text: "The master strip controls the final output volume and pan, shows the master peak meter, and has its own FX chain. It includes master mute; it has no track solo or record arm buttons. **View → Show Master Track in TCP** also shows it in the track control panel.",
    },

    { type: "h2", id: "volume-pan-solo-mute", text: "Volume, pan, solo, and mute" },
    {
      type: "ul",
      items: [
        "**Volume** — Drag a fader or double-click to reset to 0 dB. Click the dB readout to enter an exact level or `-inf` for silence. Enter or leaving the field commits. Escape cancels.",
        "**Pan** runs from L100 through C to R100 with the selected pan law; equal-power is the default.",
        "**Mute** silences the track output, including soloed and Solo Safe tracks. When any track is soloed, tracks that are neither soloed nor Solo Safe are silenced. Several tracks can be soloed at once.",
        "To keep a return audible while soloing its source, right-click the return’s **Solo** button and enable **Solo Safe**. The slashed Solo indicator marks protected channels. Mute still wins.",
        "Use **Toggle Solo Safe on Selected Tracks** for several buses or returns at once.",
      ],
    },

    { type: "h3", text: "Listen to just the drums and bass" },
    {
      type: "ol",
      items: [
        "Start with Drums, Bass and Guitar on separate tracks. Check that all three are audible, no Solo buttons are on and the tracks are ungrouped.",
        "Click **S** on Drums. That button means **Solo**. Leave it on and click **S** on Bass. You should hear the two parts together.",
        "Click **S** again on both tracks to bring back the guitar. If the guitar stayed audible throughout, check its **Solo Safe** setting. If several buttons changed together, check which controls are linked in the track group.",
      ],
    },

    { type: "h2", id: "sends-and-buses", text: "Sends, buses, and groups" },
    {
      type: "p",
      text: "A send copies a track's signal to a bus track: a shared reverb, a delay return, or parallel compression.",
    },
    {
      type: "ol",
      items: [
        "Create a bus with **Insert → New Bus/Group Track**.",
        "On the source track, open the sends area and choose the bus as the destination.",
        "Choose **Source channels** and set the send level, pan and phase. For a multi-output instrument, match the source pair to the instrument output you assigned.",
        "Choose **Pre-fader** (send level ignores the track fader) or **Post-fader** (send follows it).",
        "Add effects to the bus. Its output feeds the master.",
      ],
    },
    {
      type: "p",
      text: "Sends can be enabled and disabled individually. If you already have the source tracks selected, **Insert → Create Bus from Selected Tracks** makes the bus and adds a send from each selected track in one step.",
    },

    { type: "h2", id: "groups-vca-freeze", text: "Track groups, VCA faders, and freeze" },
    {
      type: "p",
      text: "Select tracks, right-click and choose **Create Group from Selected**. In **File → Project Manager / Media Pool… → Groups**, edit the name, leader and members. Choose which controls to link, including volume, pan, mute, solo, record arm and FX bypass.",
    },
    {
      type: "p",
      text: "VCA-style grouping controls the volume of several tracks from one fader without creating a submix bus; the linked tracks move proportionally and keep their relative levels.",
    },
    {
      type: "p",
      text: "Stop the transport and finish recording before using **Freeze Track**. Freezing renders the track’s processing to a temporary file. **Unfreeze Track** brings the live plugins back. For an instrument sending extra output pairs to separate buses, render those destinations as stems instead of freezing the stereo track.",
    },

    { type: "h2", id: "snapshots-and-gain-staging", text: "Mixer snapshots and gain staging" },
    {
      type: "p",
      text: "Snapshots save and recall track volumes, pans, mutes, and solos. Click **Save** in the snapshots toolbar at the top of the mixer and name it. Click a snapshot button to recall it (undoable), or the trash icon to delete it. Use them to A/B two balances, keep several mix passes, or store reference levels.",
    },
    {
      type: "p",
      text: "Hover the gain readout to see the active clip gain, track fader, master gain, and their sum. These are gain settings, not measured audio levels at each stage.",
    },

    { type: "h2", id: "routing-matrix", text: "Routing matrix and signal flow" },
    {
      type: "p",
      text: "**View → Routing Matrix** shows every route between tracks, buses, and the master in one grid. A track routing modal is also available; output channel selection and channel count are set per track. Sidechain routing into plugins is supported. Processing order on a track:",
    },
    {
      type: "code",
      code: "Audio input -> Input FX -> Track FX -> Fader / Pan -> Track output\n                                 -> pre-fader send\n                                               -> post-fader send",
    },
    {
      type: "p",
      text: `Input FX are pre-fader, so fader automation does not affect them; track insert FX are also pre-fader. The master receives tracks and buses routed to it. Chains and plugins are covered in [Plugins & scanning](${SITE_PATHS.docs}/plugins-and-scanning).`,
    },
    { type: "h3", text: "Layer instruments and split effects with FX Rack" },
    { type: "ol", items: [
      "Add **OpenStudio FX Rack** from the built-in list on a track, input or master chain. Choose **Serial** to process in order or **Parallel** to mix aligned branches.",
      "For a keyboard split, use a MIDI or instrument track. Put two stock instruments in parallel branches and give them different note ranges. You can also split by velocity or MIDI channel.",
      "Set gain and balance for each branch. Map an available control to one of eight macros and choose its range, direction and curve.",
      "Stop playback and click **Apply rack** to commit the draft in one Undo step. Applying resets voices and tails. Closing the editor discards unapplied changes.",
    ] },
    { type: "p", text: "Use **Set** to adjust a macro live from 0 to 1, or **Automate** to create its envelope. **Export applied rack preset** writes an `.osrack` file with the applied settings and macro values. **Import rack preset** recalls them while stopped." },
    { type: "p", text: "The rack accepts selected stock devices, including Basic Synth, Piano and Drums. Use the outer FX chain for third-party plugins, ARA and JSFX. Each rack supports up to 16 devices across five levels. Child MIDI output stays inside the rack." },

    { type: "h2", id: "automation", text: "Automation" },
    {
      type: "p",
      text: "The Monitor FX picker includes built-in effects such as EQ, Gain Phase, Reverb and NAM Rack alongside installed effect plugins. Instruments are excluded from this listening-only chain.",
    },
    {
      type: "p",
      text: "Open the envelope panel on a track or the master and pick a control. You can automate mix levels, pan, width, mute, Trim, sends, MIDI controls and eligible plugin parameters. Monitor FX affect listening only and stay out of exports.",
    },
    {
      type: "shot",
      src: SHOTS.automationLanes,
      alt: "Automation lanes under a track in the OpenStudio timeline",
      caption: "Points are joined by lines with the area below filled to show the value.",
    },
    {
      type: "ol",
      items: [
        "Click on the lane to add a point; click and drag to draw several.",
        "Drag existing points to change their time or value.",
        "Select points and press `Delete` to remove them, or right-click the lane and choose **Clear Automation** to clear the parameter.",
      ],
    },
    {
      type: "table",
      head: ["Mode", "Behaviour"],
      rows: [
        ["Read", "Automation plays back; manual changes are temporary."],
        ["Write", "Arms controls for capture while playback or recording runs. Enabling it also enables Read; switching Write off leaves Read on."],
        ["Touch", "Records only while you hold a control, then reverts to the existing curve."],
        ["Latch", "Like Touch, but keeps writing the last value after release until the transport stops."],
        ["Touch/Latch", "Track or master volume follows Touch; other eligible controls follow Latch."],
        ["Cross-Over", "After release, keeps writing; retouch and cross the original curve to return to Read. With no crossing it writes until Stop."],
        ["Overwrite", "Writes armed lanes continuously across the traversed range."],
      ],
    },
    {
      type: "p",
      text: "Enable **Read** for playback and **Write** for capture on the intended track or master. The write behavior applies across the project. **Visible** shows a lane even with Read off. **Options → Move Envelopes with Items** controls whether points travel with a moved clip. A write pass makes one Undo step. If Stop reports an editor timeout, check the last envelope value before saving.",
    },
    {
      type: "p",
      text: "Use **Show last touched** to reveal an eligible parameter you just moved. **Automation Safe** protects it from recording while allowing Read. Host automation depends on the controls exposed by each plugin. JSFX numeric and choice sliders need `slider_automate()` for script edits. Plugin file selectors, calibration and MIDI maps stay outside automation.",
    },
    {
      type: "p",
      text: "If a knob is missing, check the plugin’s host assignments. In AmpliTube 5, assign it to a DAW slot in the Automation panel and select that slot in OpenStudio. Kontakt libraries may need their own host assignments. Komplete Kontrol exposes its mapped controls.",
    },
    {
      type: "p",
      text: "Continuous lanes use straight segments; discrete controls use stair steps and retain their value until the next point. Known choices snap during point editing. Plugin lanes retain parameter names, units and choices; compatible generic labels refresh without replacing custom labels. Plugin tooltips request the host's formatted value; unknown formatting falls back to an explicitly normalized percentage.",
    },
    {
      type: "p",
      text: "A touched control can update a Punch or AutoJoin pass even when ordinary Write is off. Other controls continue reading. The timing of gestures depends on the plugin. Some VST3 and CLAP controls provide sample offsets, while other values arrive once per audio block.",
    },
    {
      type: "p",
      text: "Select a lane in the current track or master envelope panel, stop transport and expand **Envelope range tools**. Trim range offsets normalized values, Fill range sets a value over the timeline time selection, and Thin lane reduces continuous points with a bounded vertical error (0–5% of range). Preview edit shows original/proposed curves without changing playback; Apply edit commits one undoable change. Boundary guards preserve values outside the selection.",
    },
    { type: "h3", text: "Realtime Trim" },
    {
      type: "p",
      text: "Choose volume or a send under **Realtime Trim → Trim target**. Adjust the offset while stopped or enable **Arm Trim** to record it separately from the base curve. Stop ends the pass. With both lanes in Read, **Freeze Trim** combines them if the result fits the available range. **Coalesce Trim** can do this manually, after each pass or when leaving Trim.",
    },
    { type: "h3", text: "Audible Preview and Capture" },
    {
      type: "p",
      text: "Disarm Write and Trim. In **Audible Preview & Capture**, choose **Audition selected envelope** and adjust the value. Add more controls from the same track or master, then choose **Capture values**. While stopped, select a timeline range and choose **Commit captured range**. Use **Cancel Preview** to restore playback without losing the capture. **Discard capture** clears it.",
    },
    { type: "p", text: "To write only the controls you are auditioning, choose **Punch Preview** during playback, then **End Punch** or Stop. You cannot start a punch during audio recording. Closing Envelope Manager with the active Close Active Dialog binding (`Esc` by default) also releases Preview." },
    {
      type: "p",
      text: "Open **Writing & AutoJoin** to extend an active pass with **Write to start** or **Write to end**. Enable **AutoJoin latched controls** while stopped. After a Latch, Touch-Latch or Punch pass, restart before its stop point to resume the held values there. Touch alone does not rejoin. A loop must include that point.",
    },
    {
      type: "p",
      text: "If a track or input FX is missing, restore the plugin, stop transport and retry. Compatible envelopes, MIDI Learn assignments and Safe protection reconnect. Changed controls stay unavailable for review. If restoration fails and Save is blocked, reopen the original project with the compatible plugin installed. For CLAP references explicitly cleared by the plugin, create a new lane.",
    },

    {
      type: "callout", tone: "warn", label: "Check your first AmpliTube export",
      text: "A first export on Windows with a newly loaded AmpliTube instance has differed from later renders with the same settings. Compare the first file with playback and a second export before delivery.",
    },
    { type: "h2", id: "metering", text: "Metering panels" },
    {
      type: "p",
      text: "Track strips and the master strip have peak meters. **View → Metering** lists Loudness Meter and Phase Correlation as unavailable; there is no standalone Spectrum Analyzer panel in the current workspace.",
    },
    {
      type: "callout",
      tone: "note",
      label: "Metering limits",
      text: "Peak meters show level, not integrated loudness or phase correlation. Use a suitable metering plugin when you need those measurements.",
    },
  ],
};

export default doc;
