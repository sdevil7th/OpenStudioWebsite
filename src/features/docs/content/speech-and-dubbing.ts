import { SITE_PATHS } from "@/constants/routes";
import type { DocContent } from "../types";

const doc: DocContent = {
  updated: "2026-12-19",
  appReference: { commit: "f0ad8a45c52e366ba91d34e003438bcc55b011d4", channel: "development" },
  blocks: [
    { type: "p", text: "Use **Insert → Text to Speech…** to make a new clip. For a film, open **View → Speech & Voices…** and choose **Dub to picture**. You can try a reading, change your mind and keep the previous take before touching the arrangement." },
    { type: "callout", tone: "note", label: "Before you start", text: "This guide covers the Windows development build. Start with an installed Windows voice if you want to try the workflow without downloading a model. Opening the workspace leaves the microphone off. Other providers have their own setup, language and hardware requirements." },
    { type: "h2", id: "first-reading", text: "Put a line on the timeline" },
    { type: "ol", items: [
      "Stop playback and set the playhead where the clip should begin. In **Narrate**, choose the output language and a voice. Type a short line. Separate longer paragraphs with blank lines.",
      "Choose **Generate speech**. With the workspace active and transport idle, a finished take previews automatically. Select its name to listen again. Try **New take** to keep both readings.",
      "Compare the start, last word, names and numbers. **Match levels** turns louder previews down for comparison. It leaves the recording and export level alone.",
      "Pick a destination and choose **Insert at playhead**. If you created a track, one Undo removes the insertion and the new track together. Choose **Play in mix** to hear the line with the track effects and the rest of the project.",
    ] },
    { type: "h2", id: "voice-reference", text: "Record a reference in Hindi or Bengali" },
    { type: "p", text: "A reference guides a reading. It does not train a private model. Use your own voice or a speaker who has agreed to this use. Keep their original file and permission records private." },
    { type: "kv", rows: [
      ["IndicF5", "Choose Hindi or Bengali for the output. Supply a recording and an exact transcript in the language of the recording. Start with a speaker performing in the target language."],
      ["BanglaBox", "Choose Bengali. Supply a recording. This voice pack does not require a transcript."],
      ["Qwen voice cloning", "For another supported language, check the output choices for the selected voice. Choose the language you want to hear independently of the reference."],
    ] },
    { type: "ol", items: [
      "In **Narrate**, choose the language and **Add my voice**. Record one speaker or import a clean WAV. You can also select a passage in a dry timeline WAV and right-click **Use as voice reference…**. Render a comp, reversed clip or warped clip to WAV first.",
      "Choose **Review excerpt**. Trim to 3–15 seconds of complete words without music or a second voice. For IndicF5, listen again and confirm the exact words after trimming. **Use reading prompt** gives you an editable starting point.",
      "Choose **Continue to save**, name the performance, specify the permitted use and confirm permission. Another speaker requires evidence. **Save voice** returns you to the script. Removing the reference later leaves previously placed audio in the arrangement.",
      "In **Local models**, check the pack and device. For the Indian packs on Windows, use 64-bit Python 3.10 or 3.11. IndicF5 also requires model access on Hugging Face. Choose **Install to…** to pick a drive, or **Choose local model folder** to reuse downloaded files. Initial dependency setup still needs internet access.",
      "Generate a short test. If the words drift, open **Review words** and check the transcript against the excerpt before changing speed. **Reproduce** can reuse a compatible seed. Keep the WAV for the exact performance.",
    ] },
    { type: "h2", id: "direct-a-line", text: "Give a character a different delivery" },
    { type: "p", text: "Imagine the same character saying “You’re here” through a door, then saying it again after opening the door. Record a guarded reference and a relieved one. Name both so you can tell which is which a week later." },
    { type: "ul", items: [
      "On a saved line, choose **Direct line**. Start with a suggestion such as **Afraid** or **Relieved**. Write who the character is talking to and which word matters. **Save direction** puts that note in the project where collaborators can read it. It does not change the sound of an existing take or instruct a stock or cloned voice.",
      "In **Voice library**, use **This line** for a one-off performance or **Use for character** to set the default. **Clear line override** returns the line to the character voice. Reopen an approved line before changing its casting.",
      "For an original voice in a supported language, **Design a new voice** can use the description and direction together. Check the speaker and duration before **Keep as take**. A new design can change the speaker. Use performed references for Hindi and Bengali.",
    ] },
    { type: "h2", id: "dub-to-picture", text: "Time, approve and replace a dub" },
    { type: "ol", items: [
      "Choose **View → Video & Export → Import linked video**. Open **Dub to picture** from the video track or Speech & Voices. Import SRT subtitles, add a line at the cursor or open **Import or edit cues** for the detailed session.",
      "Assign a speaker and language. Use **Speakers & translation** to review variants and channel assignments. Read every translation before generating. Watch the neighboring lines and compare the measured duration with the cue.",
      "If a line runs long, try fewer words or extend the cue. Use **Fit to cue** when available and listen to the ending again. A file can start with silence even when its clip is exactly on the cue boundary.",
      "Use **Approve & next** to review the selected language. **Approved** marks your choice. **On timeline** marks what is playing. To place a whole scene, resolve existing placements first, then choose **Insert scene**. The approved lines go onto a new track together in one Undo step.",
      "To change a placed line, choose **Reopen line**, make and approve a new take, then choose **Replace on timeline → Confirm replacement**. Undo restores the earlier placement. Both takes stay available.",
    ] },
    { type: "h2", id: "deliver", text: "Check the language you’re sending" },
    { type: "p", text: `In **Export**, expand **Export video**. Choose the language under **Audio delivery**. **Dub only** excludes camera sound and the rest of the arrangement, including your music. Add the SRT sidecar if requested. Open the exported movie independently and check the first and last lines, overlaps, subtitle timing and any places where you expect silence. See [Rendering & export](${SITE_PATHS.docs}/rendering-and-export) for picture formats and limits.` },
    { type: "callout", tone: "warn", label: "Keep the source drive available", text: "For a failed pack update, reconnect the installation drive and retry setup before removing anything. Save the project and collect placed audio before moving it. Voice references, permissions and model installations are separate from the clips your collaborators need to hear." },
  ],
};

export default doc;
