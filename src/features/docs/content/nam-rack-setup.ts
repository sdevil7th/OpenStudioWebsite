import { REPO, SHOTS, TONE3000_URL } from "@/data/siteContent";
import { SITE_PATHS } from "@/constants/routes";
import type { DocContent } from "../types";

const doc: DocContent = {
  updated: "2026-12-30",
  appReference: { commit: "3f6910e9adfad45d4949405bd30cabf3f139c34b", channel: "release", version: "0.1.10" },
  blocks: [
    {
      type: "p",
      text: `**OpenStudio NAM Rack** is the built-in guitar and bass workspace: Neural Amp Modeler A1 and A2 pedal, amp, and full-rig captures in the track's FX chain, a native pedalboard in front, a cabinet IR and studio effects behind, and the whole tone saved as a preset or with the project. There is no paid tier; third-party captures and IRs keep their creators' licenses. The engineering contract is the [upstream NAM Rack guide](${REPO.namRackDoc}); this page is the setup path.`,
    },
    {
      type: "shot",
      src: SHOTS.namRackOverview,
      alt: "OpenStudio NAM Rack amp view with an A2 capture loaded and the installed capture library open",
      caption:
        "The Amp page with a capture loaded. Input, pedals, cabinet, EQ, and post effects each have their own page.",
    },

    { type: "h2", id: "add-the-rack", text: "Add the rack and pick Guitar or Bass" },
    {
      type: "ol",
      items: [
        "Click **FX** on the guitar track and add **OpenStudio NAM Rack** from the built-in effects list.",
        `Pick the instrument input on the track header. Arm the track to hear the rack and record the dry input with the default Automatic monitoring. In Manual mode, enable **Monitor**. If you hear only the dry instrument, check [Audio input monitoring](${SITE_PATHS.docs}/audio-setup#input-monitoring) and your interface mix. Direct mode bypasses the rack for live inputs.`,
        "Choose **Guitar** or **Bass**.",
        "Set the interface gain once so it never clips, set input trim, and tune.",
      ],
    },
    {
      type: "p",
      text: "The instrument profile changes octave tracking, drive voicing and EQ frequencies. Bass extends tracking to low strings and turns the 65 Hz band into a low shelf. If the Gate threshold still matches the previous profile’s default, switching sets it to −65 dB for Bass or −80 dB for Guitar. Your capture, cabinet IR and manual EQ cuts stay in place.",
    },
    {
      type: "p",
      text: "The tuner observes the dry hardware input without joining the audible chain, so it adds no latency and needs neither record arm nor monitoring. It covers 27.5 to 1320 Hz, B0/E1 bass through upper guitar.",
    },
    { type: "p", text: "Open **Signal chain** and select a stage to jump to its controls. For Gate, Pedal Capture, Room, Mod or Delay, this opens **Device controls**. Press `Esc` to return. In a short window, scroll the device area above the bottom row. In high contrast, a filled dot marks the active oversampling setting." },

    { type: "h2", id: "live-monitoring-performance", text: "Several live NAM Rack tracks" },
    { type: "p", text: "Independent NAM Rack tracks can share the work across CPU cores. Adding another effect, instrument, sidechain or send can change which tracks run in parallel. OpenStudio keeps the selected drive quality. Recordings use the dry input before FX, so a gap in live monitoring can sound different from the recorded take." },
    { type: "h3", text: "If you hear crackles or distortion" },
    {
      type: "ol",
      items: [
        "Replay the loudest section with all instruments. Check the interface input first. If only the master clips, lower the track faders to keep the amp drive intact.",
        "**Output peaks reduced recently** means the rack softened peaks before the fader. Lower the rack’s **Output** in small steps. For a tail that builds up, compare with **Pad** off, then with Reverb off. Let the tails fade between passes.",
        "**Overload** means processing missed a deadline. Open **Buffer** where available, or use [Audio Settings](/docs/audio-setup). Try a larger buffer with the same drive quality. Apply the change and verify **Active audio** before repeating the passage.",
        "Play the dry take with the rack bypassed, then compare the processed playback and an export. This helps separate a recorded input problem from a live processing overload.",
      ],
    },
    { type: "callout", tone: "warn", label: "Check the whole session", text: "In 30-minute tests on Mac and Linux, four monitored racks at 48 kHz with 4× oversampling missed audio deadlines at both 16 and 64 samples. The dry recordings survived those tests, but some effects dropped out of the monitor mix. Try a larger buffer and listen to all active tracks, captures and pedals together before recording." },

    { type: "h2", id: "tone3000-sign-in", text: "Sign in to TONE3000 and return to NAM Rack" },
    {
      type: "p",
      text: `After you sign in, [TONE3000](${TONE3000_URL}) shows a list of tones in your browser. NAM Rack waits for you to finish on that page, even if you only want to sign in.`,
    },
    {
      type: "ol",
      items: [
        "In NAM Rack, open the library from **Amp**, **Pedal NAM** or **Cab**. Choose **Connect TONE3000** or **Browse** beside the T3K logo.",
        "If you see the community introduction, choose **Continue**. Sign in to TONE3000 in your browser.",
        "When the tone list appears, **select a tone** to open its pack in NAM Rack. To **connect without a tone**, click the **×** in TONE3000’s own toolbar. Leave the browser tab open.",
        "Wait for **Connected to OpenStudio** in the browser. Switch back to OpenStudio and look for **Connected** in NAM Rack. You can now close the browser tab.",
      ],
    },
    {
      type: "callout",
      tone: "note",
      label: "Closed the browser tab too soon?",
      text: `Closing the tab before TONE3000 sends the result can leave NAM Rack waiting. See [how to retry the connection](${SITE_PATHS.docs}/troubleshooting#tone3000-return).`,
    },

    { type: "h2", id: "load-a-capture", text: "Load a capture" },
    {
      type: "p",
      text: `You can load a local \`.nam\` file offline without an account. Once you [connect to TONE3000](${SITE_PATHS.docs}/nam-rack-setup#tone3000-sign-in), open the pack you chose in the browser or search for one in NAM Rack. Each pack lists how many captures it contains.`,
    },
    {
      type: "ol",
      items: [
        "Open **View Captures** to see the recordings in a pack. Check the name, NAM architecture and whether the capture includes a cabinet.",
        "Select a capture. Your sound stays the same until you audition or use it.",
        "Click **Audition** to hear the capture through your live input. Try another to compare. **Stop** or **Cancel** restores your previous sound, including cabinet and mix settings.",
        "Click **Use** to keep the capture in the rack. Save the project to recall it next time.",
      ],
    },
    {
      type: "callout",
      tone: "note",
      label: "In development · NAM Rack sign-in",
      text: "The development build (`dd1b1a26`) keeps the browser instructions visible while you wait. If you closed the tab early, choose **Cancel request** and then **Browse**. Closing the picker with **×** after sign-in shows **Connected to TONE3000. No tone selected.** Closing it before sign-in cancels the request.",
    },
    {
      type: "callout",
      tone: "note",
      label: "Find a tone on a small screen",
      text: "Scroll across the library tabs and expand **Selected · details & actions** to reach the capture controls. Filter by creator, license, instrument or character. **Favorites**, **Created** and **Downloaded** belong to your TONE3000 account. **Installed**, **Local Favorites** and the stars on results are local.",
    },
    {
      type: "table",
      head: ["Badge", "What it means for your chain"],
      rows: [
        [
          "**RAW / AMP ONLY**",
          "Amp without a speaker. Load a cabinet IR in the Cab stage or it will sound fizzy and direct.",
        ],
        [
          "**CAB EMBEDDED**",
          "A full rig with the cabinet already captured. The external Cab stage is bypassed automatically, and your chosen IR is kept for later.",
        ],
        [
          "**PEDAL**, **PREAMP**, **STUDIO**",
          "Other topologies the browser labels. A pedal-only capture is not a complete tone by itself; it normally needs an amp or full-rig capture after it.",
        ],
      ],
    },
    {
      type: "shot",
      src: SHOTS.tone3000Browser,
      alt: "The TONE3000 browser inside OpenStudio showing tone packs with capture counts",
      caption: "Packs with more than one capture require you to pick a child before Audition and Use become available.",
    },
    {
      type: "p",
      text: "To replace a capture, reopen the selector and use another child. The Amp power control bypasses it without unloading; **Unload** clears the slot.",
    },
    {
      type: "kv",
      rows: [
        ["Windows", "TONE3000 tokens are stored with DPAPI."],
        ["macOS", "Tokens are stored in the Keychain."],
        [
          "Linux",
          "Tokens go to the Secret Service keyring through `secret-tool`, usually installed by the `libsecret-tools` package. Without it, sign-in fails; local `.nam` loading is unaffected.",
        ],
      ],
    },
    {
      type: "callout",
      tone: "warn",
      label: "TONE3000 availability",
      text: "Whether the connected catalog is enabled in a public build depends on TONE3000's partner approval and the release configuration. Every build stays usable with local captures and IRs.",
    },

    { type: "h2", id: "cabinet", text: "Cabinet IR and Cabinet Space" },
    {
      type: "p",
      text: "With an amp-only capture, the Cab stage convolves a WAV impulse response and shapes it with Level, HPF, LPF, Edge, Damp, Blend, Low Bloom, and a phase switch. Try several IRs before reaching for EQ. With a full-rig capture the external Cab stage is off automatically, since a second IR would double-filter the captured speaker.",
    },
    {
      type: "p",
      text: "**Cabinet Space** sits after the cabinet and before the post effects. **Room** (Amount, Width) adds an early-reflection field so the cab feels less close-miked. **Doubler** (Mix, Spread, Delay 3 to 20 ms) adds two drifting short-delay voices and only generates stereo from a mono source. Room needs a cab source; with an amp-only capture and the external Cab off, the UI reports **No cab source**. Check both in mono.",
    },

    { type: "h2", id: "pedalboard", text: "The pedalboard, before the amp" },
    {
      type: "p",
      text: "The pedals feed the capture in a fixed order. The Gate listens to the clean input and attenuates the signal after the pedals and models, before the cabinet and time effects.",
    },
    {
      type: "code",
      code: "Input trim -> Compressor -> Octaver Fuzz -> EQ Boost (PRE EQ)\n  -> Precision Drive -> Distortion -> optional Pedal NAM\n  -> Amp or Full-Rig NAM -> Gate attenuation",
    },
    {
      type: "table",
      head: ["Stage", "Controls and use"],
      rows: [
        [
          "**Gate**",
          "Set Threshold just above the idle noise. Adjust Release in Device controls so held notes fade without cutting off.",
        ],
        [
          "**Compressor**",
          "Comp, Attack, Release, Tone, an Intensity switch (8:1 or 16:1), parallel Mix, Level, and a detector HPF (Off, 80, or 240 Hz) so low strings do not pump the whole signal.",
        ],
        [
          "**Octaver Fuzz**",
          "Down, Up and Direct blend the polyphonic stereo voices. Fuzz, Tone, Level and Vintage/Sustain/Gated Voice shape the independently switched fuzz stage. Direct is the unshifted voice; it also enters fuzz when Fuzz is on. Turn Clean beside Voice for a parallel contribution from the mixture entering Fuzz. Each stage can operate alone or together.",
        ],
        [
          "**EQ Boost (PRE EQ)**",
          "Eight bands plus HPF/LPF before the gain stages. Cut lows here to stop palm mutes overwhelming a high-gain capture.",
        ],
        [
          "**Precision Drive**",
          "A full-wet overdrive: Drive, Attack, Bright, Volume (default +9 dB), and its own gate. Low Drive with high Volume is the classic tightening boost.",
        ],
        [
          "**Distortion**",
          "A separate gain voice with Heavy, Extreme, and Crunch ranges, Weight (Tight to Thick), Tone, Mix, Level, and a dedicated Dist Gate.",
        ],
        [
          "**Pedal NAM**",
          "An optional captured pedal after the native pedals. Pedal Mix sets its dry/wet balance and acts as its bypass.",
        ],
      ],
    },
    {
      type: "callout",
      tone: "note",
      label: "Using Octaver Fuzz",
      text: "Start with **Octave** off to hear Fuzz alone. Compare Vintage, Sustain and Gated at matching levels. Then add Down or Up and blend in Direct. Gated holds the tail longer in Bass mode. Older presets without a fuzz setting open with Fuzz off.",
    },
    {
      type: "p",
      text: `Start with every pedal off, get the capture and cabinet right, then enable one stage at a time. The [tone-building guide](${SITE_PATHS.blog}/build-guitar-tones-with-openstudio-nam-rack) walks through a clean and a high-gain preset stage by stage.`,
    },
    {
      type: "p",
      text: "Set **CAL** from your interface specification. Use Input trim for creative gain. When stacking Fuzz, Drive and Distortion, lower one pedal’s Level to hear how hard it drives the next stage.",
    },

    {
      type: "p",
      text: "**Clean** blends the signal entering Fuzz, including the octave voices. Press Enter on the knob or right-click for an exact percentage. Escape cancels and double-click resets. **Level** changes the whole mixture before PRE EQ. With 100% Clean and 0 dB Level, you can compare the incoming mixture through the same amp.",
    },

    {
      type: "p",
      text: "The header’s **OS / DRIVE** choice applies to Precision Drive and Distortion across NAM Rack instances. Changing it leaves Fuzz and NAM capture processing alone.",
    },

    { type: "h2", id: "after-the-amp", text: "After the amp" },
    {
      type: "p",
      text: "After Cabinet Space, arrange **Graphic EQ**, **Modulator**, **Stereo Delay** and **Reverb** in the order you want. Output trim, the peak guard and meters follow. Switching Delay off lets its tail drain. Edits to the disabled delay take effect the next time you enable it.",
    },
    {
      type: "p",
      text: "The Graphic EQ has nine bands at 65, 125, 250, and 500 Hz and 1, 2, 4, 8, and 16 kHz, plus or minus 12 dB each, an HPF (20 to 500 Hz), an LPF (3 to 20 kHz), and a Level trim. Double-click a filter to set it Off. The delay has time, feedback, mix, modulation, ducking, ping-pong, sync, and a Tape mode.",
    },
    {
      type: "table",
      head: ["Reverb voice", "Macros shown on the panel"],
      rows: [
        ["**Studio**", "DECAY, TONE, AIR"],
        ["**Plate**", "DECAY, DAMP, SHIMMER"],
        ["**Hall**", "DECAY, DAMP, MOTION"],
        ["**Room**", "SIZE, TONE, EARLY"],
      ],
    },
    {
      type: "p",
      text: "Every voice also has Mix, Pre-delay, Low cut, and a default-off **Pad** texture. Decay runs 0.2 to 12 seconds; Room treats it as Size.",
    },

    { type: "h2", id: "presets-and-recall", text: "Presets, A/B, and recall" },
    {
      type: "p",
      text: "A rack preset (`.ospreset`) is the complete creative tone. The library supports notes, tags, folders, A/B, and export. For A/B, keep the untouched tone in A, edit in B, and match output level before deciding.",
    },
    {
      type: "p",
      text: "Use **Preset Library → Profile review** to find a mismatch between a preset’s label and saved profile. Loading the original preserves its sound settings. To try the other profile, open **Actions**, choose **Create Bass copy…** or **Create Guitar copy…**, give it a new name and confirm **Create copy**. Switch profiles to find the copy and load it yourself. Making the copy leaves your current rack and the original preset untouched.",
    },
    {
      type: "ul",
      items: [
        "Presets reference local NAM and IR files; they do not embed them. On another machine the rack offers **Locate**, **Search in Folder**, or TONE3000 re-download where the source metadata allows.",
        "Factory effect templates contain control settings only, no capture or IR; they shape whatever capture is already loaded.",
        "Device calibration (**CAL**) describes your interface and the capture's reference level. It does not travel inside a preset; the Input knob is the creative trim.",
        "The project stores the exact child capture, its source identity, and every rack parameter. If an asset is missing at load, the in-rack recovery card offers **Locate**, **Replace**, and **Bypass**.",
      ],
    },

    { type: "h3", text: "A drive is missing when you switch projects" },
    {
      type: "p",
      text: "OpenStudio checks the NAM Rack files needed to bring the open project back after a tab switch or queued render. If it stops the switch, reconnect the drive and check the captures and cabinet files for both A and B. Check input FX, track FX and the master. A pending render stays in the queue until you start it again.",
    },

    { type: "h2", id: "rendering", text: "Rendering with the mix" },
    {
      type: "p",
      text: `The rack is a built-in effect in the track's FX chain, so it prints through the normal offline render like any other insert, whether you render the master or the track as a stem. See [Rendering & export](${SITE_PATHS.docs}/rendering-and-export). Record the DI dry and keep the rack on the track, so the tone can change later without replaying the part.`,
    },
  ],
};

export default doc;
