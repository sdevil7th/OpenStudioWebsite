import { SHOTS } from "@/data/siteContent";
import { SITE_PATHS } from "@/constants/routes";
import type { DocContent } from "../types";

const doc: DocContent = {
  updated: "2026-12-28",
  appReference: { commit: "9d99538bf0e789d3592ba425c0c1e1a375c70238", channel: "coordinated", version: "0.1.10" },
  blocks: [
    {"type": "callout", "tone": "note", "label": "Selected MIDI export", "text": "Select MIDI clips and right-click one of them, then choose Export Selected MIDI Clips (N)..., or use the identically named Command Palette action. This writes one standard MIDI file with a separate track per source track, preserving visible trims/loops, relative gaps, channels and the selected tempo-map interval. The earliest selected clip begins at file time zero; muted clips/notes are omitted. The selection and tempo map are captured before the Save dialog. A blue time selection does not crop this export. Export This MIDI Clip... is the explicit single-clip alternative; joining is unnecessary."},
    { type: "callout", tone: "note", label: "Offline source reads and MIDI timing", text: "OpenStudio renders audio using complete worker-thread source reads instead of concealing streaming-cache misses, including long sources that exceed the full-decode budget. Source failures stop export with an error. Clip gain envelopes, fade curves, active state and track playback offsets are preserved by the render snapshot. Nondefault track trim, phase, width or channel EQ use the full processing path. MIDI export writes project tempo changes and meter; clip exports rebase timing to the clip start. Listen to the export to check plugin output and the intended mix." },
    { type: "p", text: "OpenStudio PCM exports support 18-, 20- and 22-bit effective precision inside standard 24-bit files, with unused low bits zero. Primary, secondary and queued outputs preserve the choice. Quantization remains after final conversion even with Dither off; recording precision, float output and lossy quality are unchanged." },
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
      type: "callout", tone: "note", label: "Protect source audio",
      text: "Choose a separate file for a manual audio render. Even when exporting one stem or selected items, OpenStudio rejects paths used by other clips, including missing media and the original recording behind a pitch correction. A link to the same file also conflicts.",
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
        ["OGG Vorbis", "OpenStudio uses the built-in Vorbis encoder with quality settings 0–10. Older builds use FFmpeg."],
      ],
    },
    {
      type: "callout",
      tone: "note",
      label: "FFmpeg",
      text: "MP3 encoding and final sample-rate conversion still use FFmpeg as a separate process. On Windows an audited runtime is bundled with the installer; macOS and Linux use a system `ffmpeg` on your `PATH`. OpenStudio encodes OGG with its built-in Vorbis codec, so OGG encoding no longer requires FFmpeg's optional Vorbis encoder. This does not remove FFmpeg requirements from other stages or from older builds. Failed or cancelled OGG exports cannot replace an existing output file.",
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
    {type: "p", text: "**Add to Queue** captures the session, mix, media, selections and output paths at that moment. Stop playback, open **View → Render Queue** and choose **Render N Jobs**. If you start the queue during playback, the jobs stay pending. Stop and start the queue again. Wait for your active project to return before editing. Changes you make after queuing require a new job."},
    {type: "p", text: "Up to eight local jobs survive closing a tab or restarting. Each job can retain 2 GiB of collected media, with 8 GiB across the queue. Keep external plugin libraries and licenses available. Check **External resources** and the job error before **Retry**, then start rendering explicitly. Recreate a job if its app build or required media has changed."},
    {type: "p", text: "Queued outputs require a local drive with hard links, such as NTFS on Windows. Rename an existing destination or pick another name. **Cancel queued render** keeps completed files. In a manual render, **Cancel render** skips later outputs and automatic import. Check the folder for any file already being published."},
    {
      type: "p",
      text: "Use an ordinary output folder outside OpenStudio’s render queue storage. Give each job a distinct filename. Changing only the case or using another path to the same folder can still cause a conflict. If a folder link now points elsewhere, restore the original destination before **Retry** or create a new job.",
    },
    { type: "p", text: `If an external drive is disconnected, a [NAM Rack](${SITE_PATHS.docs}/nam-rack-setup#presets-and-recall) in the open project can prevent a queued render from starting. Reconnect the drive, check both A and B settings, then start the pending job. If the app, encoder or required files have changed since you queued the job, check the project and add a new job.` },
    { type: "h2", id: "video", text: "Turn a screen recording into a video with narration" },
    { type: "p", text: "Suppose you recorded a whole mixing session and want to share just the moment you brought in the bass. You can keep the music, trim the video to that section and record your explanation on a separate track." },
    {
      type: "ol",
      items: [
        "Stop playback. Put the playhead where you want the video to start. Open **View → Video & Export…** and choose **Import linked video**. Use a local file up to 8 GiB and one hour.",
        "On the timeline, the video row shows thumbnails. The linked audio row holds the sound from the recording. Drag either row’s clip to move the pair. Drag a video edge to trim both to the nearest frame.",
        "For a precise cut, select the segment in **Linked video tracks**, expand **Edit selected video clip** and choose **Split linked clip at cursor**. Check the selected segment before choosing **Delete linked segment**. To zoom in on a control, set the edges under **Picture crop** and click **Apply picture crop**.",
        "Keep the original sound if it demonstrates the change. If you need to silence only one segment, choose **Remove selected source audio**. Use **Restore original audio** to bring it back. The source file stays intact.",
        `Add an audio track for your voice. [Record a take](${SITE_PATHS.docs}/recording-and-editing#recording) or use [Speech & Voices](${SITE_PATHS.docs}/speech-and-dubbing) to generate the narration. Play the section back and leave a pause so the listener can hear the bass.`,
      ],
    },
    { type: "h3", text: "Choose your video and caption files" },
    {
      type: "ol",
      items: [
        "In **Export video delivery**, click **Choose video destination** and name a new folder. Select **Use picture bounds** to cover the video, or set a start and end for an edited export.",
        "Choose **Encode edited picture** for trims, cuts or crops. Select the format, frame rate and frame size. Choose **Copy unchanged full picture** to keep one complete, compatible video at its original frame rate and replace only the soundtrack.",
        `For the sound you hear on the timeline, leave **Audio delivery** on **Arrangement mix**. To export one language with a separate music track, see [language-specific delivery](${SITE_PATHS.docs}/speech-and-dubbing#deliver).`,
        "To supply subtitles separately, check **Include timed cues as SRT sidecar** and choose **Primary captions**. Use **Export video package**. Play the exported movie, load its SRT in your player and check that the words match the action. The delivery folder also contains the stereo 48 kHz mix and a report.",
      ],
    },
    {
      type: "p",
      text: "The Windows video runtime includes FFmpeg and FFprobe. On Mac and Linux, check that the app can find both tools. H.264 with AAC is available with a compatible encoder. If unavailable, try MPEG-4 Part 2 with AAC or lossless Matroska with float PCM. Leave room for temporary video files.",
    },
    {
      type: "kv",
      rows: [
        ["Edited SDR video", "Up to 30 minutes at Full HD or smaller, up to 60 fps. Above Full HD, up to 60 seconds at 30 fps, with a maximum of 3840 × 2160 in landscape or portrait."],
        ["Unchanged video", "Up to one hour for a compatible, uncropped H.264, HEVC or MPEG-4 source starting at source time zero. The MP4 keeps the encoded video."],
        ["Edited HDR10", "Eligible static HDR10 HEVC has an SDR preview. A continuous range from one square-pixel, unrotated progressive source can use 10-bit PQ FFV1 Matroska with float PCM. Stay within Full HD, 30 fps and 60 seconds. Check playback on an HDR display with a player that supports FFV1."],
      ],
    },
    { type: "h3", text: "Repair a missing movie or its sound" },
    {
      type: "p",
      text: "Choose the segment, then expand **Edit selected video clip → Source files**. If the movie moved, use **Locate original picture** and select the same file. If the prepared WAV is missing, choose **Rebuild linked audio** after OpenStudio verifies the original. If you deliberately removed the sound, use **Restore original audio** instead.",
    },
    {
      type: "p",
      text: "For a different recording, choose **Replace footage…**. Review the length, dimensions and frame rate before clicking **Apply replacement footage**. This changes the picture and source audio for every matching segment on that track. Check each cut and crop before saving.",
    },
    {type: "h2", id: "aaf", text: "Exchange audio with another editor"},
    {type: "p", text: "**File → Export AAF Session…** writes selected audio to a new folder with an embedded PCM24 session, WAV media and a compatibility report. Use 44.1, 48 or 96 kHz. Render transformed clips first. Gain, fades and envelopes are printed without handles. Pan separate left and right mono lanes in the receiving app. Check overlaps and send a reference mix for FX, automation and routing. MIDI, tempo maps and timecode are omitted."},
    {type: "p", text: "Choose **File → Import → AAF session…** to review missing files, unsupported tracks and lane assignments before inserting. Existing track effects stay active. Use **Check AAF adapter** to verify Python 3.10 or newer. On Mac and Linux, make sure the app can find python3 on its own PATH. A Finder launch can use a different PATH from Terminal. Try a short transfer before committing to a delivery format."},
    {type: "p", text: "For another OpenStudio user, **File → Project Manager / Media Pool… → Collect audio copy…** writes a separate session with relative media paths and a collection report. Keep the original session and open the copy to confirm the handoff."},
    { type: "h2", id: "project-tools", text: "Archive, MIDI export, batch conversion, and cleanup" },
    {
      type: "kv",
      rows: [
        [
          "Session archive",
          "**File → Archive Session…** saves the current session and asks for a new ZIP filename. Existing ZIPs are retained. It collects the project’s audio and linked video, writes relative media paths and includes collection-report.json. Wait for **Archive created** while OpenStudio verifies the ZIP. Extract it into a new folder and open session.osproj. If extraction changed a video timestamp, OpenStudio checks the contents. Relink the original if the contents differ. Plugin binaries, opaque plugin-owned resources and NAM/IR assets still need separate transfer; this is not a complete plugin installation. There is no in-app Unarchive command.",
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
        ["Interchange", "Audio AAF import/export uses the reviewed PCM subset above. RPP/EDL/ALS/OMF remain unsupported workflows. Use rendered stems to preserve source-app processing."],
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
        ["Import", "WAV, AIFF, FLAC, MP3, OGG Vorbis, MIDI, supported AAF audio sessions and linked video with FFmpeg and FFprobe"],
        ["Export", "WAV, AIFF, FLAC, MP3, OGG Vorbis, MIDI, DDP, audio AAF and video packages with optional SRT subtitles"],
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
