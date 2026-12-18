import { SHOTS } from "@/data/siteContent";
import { SITE_PATHS } from "@/constants/routes";
import type { DocContent } from "../types";

const doc: DocContent = {
  updated: "2026-12-19",
  appReference: { commit: "f0ad8a45c52e366ba91d34e003438bcc55b011d4", channel: "development" },
  blocks: [
    {"type": "callout", "tone": "note", "label": "Selected MIDI export", "text": "In OpenStudio 0.1.09, select MIDI clips and right-click one of them, then choose Export Selected MIDI Clips (N)..., or use the identically named Command Palette action. This writes one standard MIDI file with a separate track per source track, preserving visible trims/loops, relative gaps, channels and the selected tempo-map interval. The earliest selected clip begins at file time zero; muted clips/notes are omitted. The selection and tempo map are captured before the Save dialog. A blue time selection does not crop this export. Export This MIDI Clip... is the explicit single-clip alternative; joining is unnecessary."},
    { type: "callout", tone: "note", label: "Offline source reads and MIDI timing", text: "OpenStudio 0.1.09 renders audio using complete worker-thread source reads instead of concealing streaming-cache misses, including long sources that exceed the full-decode budget. Source failures stop export with an error. Clip gain envelopes, fade curves, active state and track playback offsets are preserved by the render snapshot. Nondefault track trim, phase, width or channel EQ use the full processing path. MIDI export writes project tempo changes and meter; clip exports rebase timing to the clip start. Listen to the export to check plugin output and the intended mix." },
    { type: "p", text: "OpenStudio 0.1.09 PCM exports support 18-, 20- and 22-bit effective precision inside standard 24-bit files, with unused low bits zero. Primary, secondary and queued outputs preserve the choice. Quantization remains after final conversion even with Dither off; recording precision, float output and lossy quality are unchanged." },
    {
      type: "p",
      text: "Rendering runs your project offline through the same playback and FX engine you hear during playback, and writes the result to disk. This page covers the Render dialog top to bottom, the queue and delivery tools, and the project-level export and cleanup commands. Shortcuts are from the default OpenStudio keyboard profile; `Ctrl` is `Cmd` on macOS.",
    },

    { type: "h2", id: "render-dialog", text: "The Render dialog" },
    {
      type: "p",
      text: "OpenStudio gives hosted plugins an advancing offline playhead at the export sample rate, with tempo changes and integrated quarter-note position. Track Freeze uses the same project-time behavior, and neither moves the live playhead. Hosted state, prepare and reset callbacks are dispatched to the actual UI thread, as required by VST3, while audio rendering stays on its worker. Normal playback also integrates tempo changes for musical position. Live Preview/Punch and prepared AutoJoin holds are restored before export. The AmpliTube first-export discrepancy remains under investigation.",
    },
    {
      type: "p",
      text: "Open it with **File → Render…** or `Ctrl+Alt+R` (macOS: `Cmd+Ctrl+R`). Work down the dialog: pick a source, set the bounds, choose where the file goes and what it is called, pick a format, then decide on processing and what happens afterwards. **Add to Queue** defers the job instead of rendering now.",
    },
    {
      type: "shot",
      src: SHOTS.exportDialog,
      alt: "The OpenStudio Render dialog",
      caption: "Source and bounds at the top, output and format in the middle, processing options below.",
    },

    { type: "h2", id: "source-and-bounds", text: "Source and bounds" },
    {
      type: "table",
      head: ["Source", "Current status"],
      rows: [
        ["Master mix", "Full mix of all tracks through the master bus"],
        ["Selected tracks (stems)", "One file per selected track"],
        ["Master mix + all stems", "The master mix plus a stem for every track"],
        ["Selected media items", "Filters the source to selected audio clips"],
        ["Selected items via master", "Filters the source to selected audio clips"],
        ["Razor edit areas", "Each razor-area time range rendered as a separate stem from the track that owns it"],
      ],
    },
    {
      type: "callout",
      tone: "warn",
      label: "Selected-item sources",
      text: "Selected-item sources filter the render to the selected audio clips. Select audio items first; the app rejects an empty audio selection. The via-master option includes master processing.",
    },
    {
      type: "table",
      head: ["Bounds", "Range rendered"],
      rows: [
        ["Entire project", "Project start (0 seconds) to the last clip end"],
        ["Custom range", "Start and end times you enter"],
        ["Time selection", "The current time selection"],
        ["Project regions", "Each region as a separate file"],
        ["Selected regions", "Each selected region as a separate file"],
      ],
    },
    {
      type: "p",
      text: "**Tail** adds a number of milliseconds after the end time so reverb and delay tails are not cut off. An include-metronome option is available if you want the click in the file.",
    },

    { type: "h2", id: "output-settings", text: "Output directory and file names" },
    {
      type: "p",
      text: "Browse to an output **Directory**, then type a **File name**. Wildcards are replaced per file, which matters for stem and region renders where one job writes many files.",
    },
    {
      type: "table",
      head: ["Wildcard", "Replaced with"],
      rows: [
        ["`$project`", "Project name"],
        ["`$track`", "Track name (stem renders)"],
        ["`$region`", "Region name (region renders)"],
        ["`$date`", "Current date, YYYY-MM-DD"],
        ["`$time`", "Current time, HH-MM-SS"],
        ["`$index`", "Zero-padded sequential index"],
      ],
    },

    { type: "h2", id: "formats", text: "Formats, sample rate, and channels" },
    {
      type: "table",
      head: ["Format", "Notes"],
      rows: [
        ["WAV", "Uncompressed, with bit-depth selection; also supports 18/20/22-bit precision in a 24-bit file"],
        ["AIFF", "Uncompressed, with bit-depth selection; also supports 18/20/22-bit precision in a 24-bit file"],
        ["FLAC", "Lossless compressed: 16/24-bit integer; also supports 18/20/22-bit precision in a 24-bit file"],
        ["MP3", "FFmpeg-encoded at the selected bitrate"],
        ["OGG Vorbis", "0.1.09 uses the built-in Vorbis encoder with quality settings 0–10. Older builds use FFmpeg."],
      ],
    },
    {
      type: "callout",
      tone: "note",
      label: "FFmpeg",
      text: "MP3 encoding and final sample-rate conversion still use FFmpeg as a separate process. On Windows an audited runtime is bundled with the installer; macOS and Linux use a system `ffmpeg` on your `PATH`. OpenStudio 0.1.09 encodes OGG with its built-in Vorbis codec, so OGG encoding no longer requires FFmpeg's optional Vorbis encoder. This does not remove FFmpeg requirements from other stages or from older builds. Failed or cancelled OGG exports cannot replace an existing output file.",
    },
    {
      type: "p",
      text: "Choose the **Sample rate** the file should have; the offline engine renders at that rate and converts source files as needed. **Channels** is stereo or mono.",
    },

    { type: "h2", id: "file-metadata", text: "File metadata" },
    { type: "p", text: "Choose **Embed file metadata** in **File → Render**. Title, Artist, Album, Genre, Year, Comment and ISRC are saved with the project and copied into new queue jobs. WAV and MP3 write all seven fields; Ogg omits ISRC; FLAC, AIFF and RAW omit tags with explicit guidance. Each secondary output uses its own format. Older projects retain their text with embedding off until enabled. Output presets do not include project/artist metadata." },
    { type: "p", text: "Blank fields are omitted. Year requires four digits; a hyphenated ISRC such as GB-AAA-26-12345 is written uppercase without hyphens. Short fields allow 1,024 UTF-8 bytes, Comment 4,096; the dialog also limits short text entry to 256 characters. Invalid supported fields stop rendering before output. Play a short export in the destination player to check its tags." },

    { type: "h2", id: "processing-and-post", text: "Processing, secondary output, and post-render" },
    {
      type: "table",
      head: ["Option", "What it does"],
      rows: [
        ["Normalize", "Peak-normalizes the output to 0 dBFS"],
        ["Dither", "Flat TPDF, first/second-order shaped TPDF or lower-noise RPDF, applied once after mono conversion and final resampling. Shaping raises high-frequency noise; RPDF noise varies with the signal. Integer output only, including 18/20/22-bit effective precision in a 24-bit container; queue jobs retain the selected mode. These original quantizers are not proprietary IDR."],
        [
          "Secondary output",
          "Manual Render runs a second pass. The queue encodes both formats from one float master with independent quality settings and metadata.",
        ],
        ["Add to project after render", "Imports the rendered files back into the project as new clips"],
      ],
    },
    {
      type: "callout",
      tone: "warn",
      label: "Where to change the sample rate",
      text: "Set the output sample rate in Render. Making a project-rate source copy is a separate option for working with imported audio. Neither action requires a Resample Quality menu.",
    },
    {
      type: "p",
      text: `Render in place and consolidate track are also available, alongside track freeze; see [Mixing & routing](${SITE_PATHS.docs}/mixing-and-routing) for freeze.`,
    },

    { type: "h2", id: "queue-matrix-and-ddp", text: "Render queue, region matrix, and DDP" },
    {
      type: "ul",
      items: [
        "**Add to Queue** in the Render dialog stores the job instead of running it. Open **View → Render Queue** to manage and batch-process queued jobs.",
        "**File → Region Render Matrix…** is a grid of tracks against regions. Choose the intersections to render and one output format for the batch.",
        "**File → DDP Disc Image Export…** packages a source WAV with project regions as CD track markers. Render a 44.1 kHz, 16-bit stereo WAV first; this dialog does not render the mix for you.",
      ],
    },
    {
      type: "callout",
      tone: "note",
      label: "Delivery workflows need real-world validation",
      text: "The region matrix, DDP export, and batch conversion have code and UI, but the project's own feature audit lists them as needing focused release smoke tests and hardware validation before strong claims are made. Check the output before sending it to a plant.",
    },

    {type: "h2", id: "saved-jobs", text: "Leave a render for later"},
    {type: "p", text: "**Add to Queue** captures the session, mix, media, selections and output paths at that moment. Open **View → Render Queue** and choose **Render N Jobs**. Editing and playback pause until your active project is restored. Changes you make after queuing require a new job."},
    {type: "p", text: "Up to eight local jobs survive closing a tab or restarting. Each job can retain 2 GiB of collected media, with 8 GiB across the queue. Keep external plugin libraries and licenses available. Check **External resources** and the job error before **Retry**, then start rendering explicitly. Recreate a job if its app build or required media has changed."},
    {type: "p", text: "Queued outputs require a local drive with hard links, such as NTFS on Windows. Rename an existing destination or pick another name. **Cancel queued render** keeps completed files. In a manual render, **Cancel render** skips later outputs and automatic import. Check the folder for any file already being published."},
    {type: "h2", id: "video", text: "Export a picture with your mix"},
    {type: "ol", items: ["Choose **View → Video & Export → Import linked video**. Use a local file up to 8 GiB and one hour. Check the separate picture and source-audio headers. Linked edits follow both. Check sound from the camera before adding a dub.", "In **Export video**, check the range and the stereo 48 kHz mix. For a single complete compatible source up to one hour, original-picture MP4 copy preserves its frame rate and encoded picture.", "For edited SDR, allow up to 30 minutes at Full HD or smaller and up to 60 fps. Larger frames up to 3840 × 2160 in either orientation support up to 60 seconds at 30 fps. Allow space for temporary picture files as well as the destination.", "Eligible static HDR10 HEVC appears in an SDR preview. **Encode edited picture** can write a continuous range from one square-pixel, unrotated progressive source to 10-bit PQ FFV1 Matroska with float PCM. Stay within Full HD, 30 fps and 60 seconds. Check playback on an HDR-capable system that supports FFV1."]},
    { type: "p", text: `The Windows video runtime includes FFmpeg and FFprobe. For a language-specific mix, source exclusions and SRT delivery, see [Speech & dubbing](${SITE_PATHS.docs}/speech-and-dubbing#deliver).` },
    {type: "h2", id: "aaf", text: "Exchange audio with another editor"},
    {type: "p", text: "**File → Export AAF Session…** writes selected audio to a new folder with an embedded PCM24 session, WAV media and a compatibility report. Use 44.1, 48 or 96 kHz. Render transformed clips first. Gain, fades and envelopes are printed without handles. Pan separate left and right mono lanes in the receiving app. Check overlaps and send a reference mix for FX, automation and routing. MIDI, tempo maps and timecode are omitted."},
    {type: "p", text: "Choose **File → Import → AAF session…** to review missing files, unsupported tracks and lane assignments before inserting. Existing track effects stay active. The adapter needs Python 3.10 or newer. Try a short transfer before committing to a delivery format."},
    {type: "p", text: "For another OpenStudio user, **File → Project Manager / Media Pool… → Collect audio copy…** writes a separate session with relative media paths and a collection report. Keep the original session and open the copy to confirm the handoff."},
    { type: "h2", id: "project-tools", text: "Archive, MIDI export, batch conversion, and cleanup" },
    {
      type: "kv",
      rows: [
        [
          "Session archive",
          "**File → Archive Session…** saves the current session and asks for a new ZIP filename. Existing ZIPs are retained. It collects the known retained audio inventory, writes relative media paths and includes collection-report.json. Extract into a new folder and open session.osproj. Plugin binaries, opaque plugin-owned resources and NAM/IR assets still need separate transfer; this is not a complete plugin installation. There is no in-app Unarchive command.",
        ],
        [
          "Export MIDI",
          "**File → Export Project MIDI…** writes one standard MIDI file containing all MIDI clips in the project.",
        ],
        [
          "Batch converter",
          "**File → Batch File Converter…** converts a set of audio files to a chosen output format in one pass.",
        ],
        [
          "Clean project directory",
          "**File → Clean Project Directory…** lists files absent from the top-level audio clips’ paths. It does not account for every take, original pitch-edit source, NAM capture, IR, or plugin dependency. Review each entry and back up the folder before deleting; a listed file may still be needed.",
        ],
        ["Interchange", "Development audio AAF import/export uses the reviewed PCM subset above. RPP/EDL/ALS/OMF remain unsupported workflows. Use rendered stems to preserve source-app processing."],
      ],
    },
    {
      type: "p",
      text: "Live capture of the master output is not exposed as a supported command in the current File menu. Use Render for a mix file.",
    },

    { type: "h2", id: "format-support", text: "Import and export format support" },
    {
      type: "table",
      head: ["Direction", "Formats"],
      rows: [
        ["Import", "WAV, AIFF, FLAC, MP3, OGG Vorbis, MIDI, and audio extracted from video where FFmpeg is available"],
        ["Export", "WAV, AIFF, FLAC, MP3, OGG Vorbis, MIDI, and DDP"],
      ],
    },
    {
      type: "p",
      text: `MP3 encoding, final sample-rate conversion, video extraction and other FFmpeg conversions need the bundled Windows runtime or a system \`ffmpeg\` on macOS and Linux. Older builds also use it for OGG encoding. If a render comes out silent, check the bounds cover the clips, the source is what you meant, and no track or clip is muted; the full checklist is in [Troubleshooting](${SITE_PATHS.docs}/troubleshooting).`,
    },
    { type: "h2", id: "inspect-export", text: "Inspect an incomplete export" },
    {
      type: "p",
      text: "Close the DAW, then open **OpenStudio Support**. Choose **Inspect audio export** to check the file’s duration, format and decoded samples. If you have a render route report, select it to compare the planned tracks and duration. Listen to the mix to confirm that each intended part is audible.",
    },
    {
      type: "p",
      text: "Choose **Inspect MIDI export** to check the file’s tracks, note events and timing. You can also select a saved project that matches the export to compare expected events. Support runs only when you open it. Review its report and choose what to share.",
    },
  ],
};

export default doc;
