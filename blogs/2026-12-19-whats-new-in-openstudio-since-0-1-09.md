# What’s new in OpenStudio since 0.1.09

*You can build two versions of a vocal from the same takes, write music to picture, dub a scene in another language and come back tomorrow to render the mix you liked tonight.*

“What if we tried it the other way?”

I love that question halfway through a song. I’m less fond of the one that usually follows it.

“Did we save the first one?”

A lot of the work since 0.1.09 came down to that second question. How do you give someone the freedom to pull a song apart and still make it easy to get back to the version that made them want to finish it?

There’s also a bit of personal news. **I got married!** That’s part of why this release is taking a little longer than planned. Thanks for being patient with me.

Here’s what changed in **OpenStudio 0.1.10**. My favourite example is [the demo we made in three languages](/blog/making-our-demo-in-openstudio). We recorded one sentence, then used that voice to explain how we did it.

## Keep the breath before the chorus

Say the singer nailed the last chorus on take three. Take one has this little intake of breath before the first word, though, and the whole line lands differently with it.

You can now open the [take lanes](/docs/recording-and-editing#takes-and-comping) right under the track and swipe across the bit you want from each performance. Save that combination as a **comp playlist**. Then try the chorus with a completely different lead vocal.

Both playlists use the same recordings. Switching between them recalls the edits and crossfades, so you can compare two interpretations without doubling the audio on disk. If you want a single file to edit, bounce the comp. The original takes are still there.

There’s a related change in the [Pitch Editor](/docs/pitch-editing#recall-and-restore). Open a saved vocal next week and you’ll find your note edits, curves and scale settings where you left them. You can hear the original again without losing the edit.

And if you open another song to remember how you voiced the bridge, **Project Tabs** now keep each arrangement, playhead and Undo history separate. Stop playback, switch tabs and come back to the bar you were working on.

## Borrow the feel of a part

You’ve played a keyboard part that sits just behind the beat. Now you want the bass to lean back with it, but you like the way the bass player accented the notes.

[Groove Exchange](/docs/recording-and-editing#warp-and-grooves) lets you capture the timing and velocities of a MIDI phrase and apply them separately. Bring up the timing strength and leave velocity alone. You can save that groove and take it into another project, too.

The **Clip Launcher** has gained MIDI alongside audio. You can try a looping bass figure against different sections, drop in a one-shot string phrase and hear both through the instruments already in the project. If you’re starting with a blank timeline, the **Starter Library** has playable sounds and original MIDI sessions you can pull apart.

## One knob for the whole sound

The new [OpenStudio FX Rack](/docs/mixing-and-routing) lets you put several built-in devices in one slot, run them in series or split them into parallel paths.

Here’s a patch worth trying. Layer Piano with Basic Synth. Set the synth to come in only when you play harder. Now map the synth level and a filter control to one macro. You’ve got a keyboard sound you can play quietly in the verse and open up for the chorus with one move.

Guitar and bass players have a separate set of changes in [NAM Rack](/docs/nam-rack-setup). The signal chain doubles as navigation. Click a stage to get to its controls, or audition a local pedal capture while keeping the amp and cabinet in place. We’ve also been working on how multiple live racks share processing time.

## Picture changes how you hear a song

Imagine a shot of a taxi pulling away. Start the music as the door closes and the scene feels decisive. Wait until the car has gone and the same music can sound lonely.

That small difference is why I wanted to be able to make the decision inside OpenStudio.

**Video & Export** brings the picture and its original audio onto the timeline as linked tracks. You can trim and split on source frames, check the picture at either end of a clip and decide how much of the location sound to keep. When you’re ready, [export the movie with your mix](/docs/rendering-and-export#video). For a compatible, unedited picture, you can keep the original video stream without encoding it again.

[Speech & Voices](/docs/speech-and-dubbing) grew alongside that work. For narration, write a passage, listen to a few readings and insert the one you want at the playhead. For a film, import subtitles or mark dialogue against the picture. You can record a line yourself with a count-in, keep alternate readings and review each language separately.

One detail matters a lot to me here. **A character can sound different from one scene to the next.** With the speaker’s permission, you can keep several performances from the same person and choose a quieter or more urgent reference for a single line. The character’s usual voice stays in place everywhere else. You can generate Hindi and Bengali speech locally on supported Mac, Linux and Windows computers.

We tried this on our own screen recording. [Here’s how we made a three-language product demo in OpenStudio](/blog/making-our-demo-in-openstudio), including the one word we took straight from the microphone.

Approving a new reading leaves the current cut alone until you choose to replace it. At delivery, you can export just the selected language and include an SRT subtitle file.

## Give a music model the eight bars you actually need

If a song needs a bridge, select those bars or choose a named section. OpenStudio can pass along musical context from the arrangement, including the tempo, meter and key. How much the model follows that guidance depends on the model. **Alternatives & History** keeps the results together so you can listen to two ideas in turn and decide what belongs in the song.

The **AI** button opens [AI Tools Setup](/docs/ai-runtime-setup). Look under **Stem separation** to pull instruments out of a recording with BS-RoFormer SW or DeFormer. Open **Music generation** to turn lyrics and a style description into a song with YuE2. Under **Language**, Qwen4 can help draft words for a song or a dub. Check the model terms before you start. YuE2 and DeFormer are for noncommercial use.

We’ve added [ACE Music V1 Flash](/docs/ai-runtime-setup#ace-music-flash) as an optional way to start an original song from a description, lyrics or a written ABC score. If you choose Flash, OpenStudio can install the local service, start it when you generate and shut it down when it’s idle. **ACE-Step 1.5 XL Turbo remains the default**, with variation, inpainting and continuation available for working on existing material.

We’ve also worked on how MiniMax Music 3 and Stable Audio 3 Medium load their models. On Apple silicon, you can repair their shared runtime while keeping the weights you’ve already downloaded. On supported Windows GPUs, MiniMax can keep more of the original weights in memory by packing them losslessly.

And if you’re working with a recording you already have, **Stem Results & History** lets you bring in the vocal today and come back for the bass tomorrow without running separation all over again.

## Send the version they heard

One last example. You play somebody a mix, they love it, and then you spend another hour changing everything.

**Add to Queue** now captures the mix as it stands when you click it. The job survives closing the project and restarting OpenStudio. You can carry on editing, then open [Render Queue](/docs/rendering-and-export#saved-jobs) and render the earlier version when you’re ready.

For handoffs, there’s audio AAF interchange for moving edited audio between applications and MusicXML export for taking MIDI parts into notation software.

There’s quieter work in this release, too. We’ve reduced the work OpenStudio does to keep waveforms and meters current in big arrangements. Dialogs fit smaller windows and stay a sensible width on large displays. And the [shortcut guide](/docs/keyboard-shortcuts) now spells out what a key does depending on which editor has focus.

If you’d like to dig into the details, the [guides](/docs) and [source changes since 0.1.09](https://github.com/sdevil7th/OpenStudio/compare/ecb2a1f70fb084f43ecb71ff70054ba2e5e0f8a2...9d99538bf0e789d3592ba425c0c1e1a375c70238) are there to explore.

As for the chorus, I’d keep the breath. I’d probably still save both versions.

— Sourav
