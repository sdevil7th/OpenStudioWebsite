# How I got OpenStudio to narrate its own demo

*The finished walkthrough runs for 20 minutes and 44 seconds. The voice sample I gave OpenStudio was 4.46 seconds long.*

I had my SM58 in front of me and a video to make about voice cloning. It seemed a bit silly to sit there and read the whole script into a microphone.

I recorded a short introduction instead. From the middle of that take, we picked one sentence.

> Let’s bring in a video, record a line, and compare two takes.

There’s a moment in the video where you hear me explain how to clone my voice in OpenStudio. By the time you hear that line, you’re already listening to the clone.

There was one word it kept getting wrong. Unfortunately, it was **Sourav**.

We had better luck with the music lesson. We took one screen recording of a song and used that same voice sample to explain two clicks in English, Hindi and Bengali. The tricky part was knowing when to stop talking.

## The sentence was already on a track

I’d recorded the introduction straight into **OpenStudio 0.1.10**. The clip was sitting right there in the project. I could select the part I wanted and use it as a voice reference without exporting a file and importing it again.

[![Add my voice in OpenStudio with Timeline selection active, a start of 8.08 seconds and a duration of 4.46 seconds.](/assets/blogs/demo-voice-selection.webp)](/assets/blogs/demo-voice-selection.webp)

Here’s how to try it with a recording of your own.

1. Click **AI** at the top right. In [AI Tools Setup](/docs/ai-runtime-setup), install the voice model you need. We used Qwen3-TTS for English.
2. Right-click your recorded clip and choose **Use as voice reference**. You can also get there through **View → Speech & Voices → Narrate → Add my voice → Timeline selection**.
3. Pick 3 to 15 seconds of clear speech. Play it back and check that the written words match what you actually said. Our selection starts at 8.08 seconds because that’s where my sentence begins.
4. Confirm you have permission to use the voice, save it and mute the original track. In **Narrate**, choose the saved voice, type something you didn’t say in the recording and click **Generate speech**.

## What happens when the guitar drops out?

For the lesson, we used BS-RoFormer SW to split a recording into separate parts. We kept the drums, bass and guitar. I wanted to show how to listen to the drummer and bass player together, without the guitar.

In the **song project**, each instrument has its own row, called a track. Click **S** beside Drums and you hear just the drums. Leave that button on and click **S** beside Bass. Now you can hear how the two parts fit together.

We recorded those clicks once. Then we opened the **demo project** and chose **View → Video & Export → Import linked video**. One track showed thumbnails of the screen recording. Another held the music we’d just heard.

In an early cut, we kept switching between those two projects. Even I had trouble following it. That’s why you’ll see **Song project** and **Demo project** on screen when the view changes.

## The button that wasn’t there

Here’s the first instruction we generated.

> Let’s hear just the drums. Click Solo.

Now imagine you’ve never opened a recording app before. You’re looking for a button labelled “Solo”. All you can see is an **S**.

I liked the way the first sentence sounded. I wanted to keep it and change just the second one.

In **Replace a sentence**, we marked the pause after “drums” and played **Selected interval**. Once we could hear just “Click Solo”, we replaced it with this.

> Click the S button on the Drums track.

[![The sentence editor shows the original “Click Solo.” and the replacement “Click the S button on the Drums track.”](/assets/blogs/demo-replace-sentence.webp)](/assets/blogs/demo-replace-sentence.webp)

The new instruction was clearer. It was also longer. By the time I finished saying “Drums track”, the guitar had already dropped out.

We slid the line a little earlier. Now I finish speaking, you see the click, and you get a few beats with the drums to yourself.

## The word I checked in all three languages

The next instruction was to bring in the bass. The easy word to miss was **too**. If you switch off the first S before clicking the second, you end up listening to the bass on its own.

**English** · To hear the bass with the drums, click S on the Bass track too.

**Hindi** · ड्रम्स के साथ बेस सुनने के लिए बेस ट्रैक पर भी एस दबाइए।

**Bengali** · ড্রামসের সঙ্গে বেস শুনতে বেস ট্র্যাকেও এস টিপুন।

[![The Bengali version of the Solo demo with Drums already soloed and the pointer on the S button for Bass.](/assets/blogs/demo-solo-bengali.webp)](/assets/blogs/demo-solo-bengali.webp)

We gave each line a start and end time. OpenStudio calls that a **cue**. We used the same cue for the subtitles and the translation, so we could see how much time each speaker had before the click.

We checked the Hindi and Bengali wording, generated the lines with IndicF5 and listened against the video. A line could look fine on the page and still run over the first bass note. We trimmed pauses, approved the takes we liked and clicked **Insert scene** to put each language on its own track.

For each export we left the music and one voice track on, chose the matching subtitles and played the file from the beginning. The bass comes in at exactly the same moment in all three versions.

## About my name

I put the emphasis on the first syllable of “Sourav”. The generated voice kept stretching the second. We tried ten readings. Changing the spelling helped with one sound and threw off another.

Then we played the very beginning of my mic track.

> Hello folks, I’m Sourav, creator of OpenStudio.

There it was. I’d got it right on the first take.

We lifted just my name, a little under half a second, and used it in all five places. We matched the volume and faded the edges so it sat with the rest of the sentence.

So when you hear my name, that’s me at the SM58. You also hear the original sentence when we play it back for comparison. OpenStudio generated the rest of the narration locally.

If you’d like to try this, pick one thing you often explain to another musician. Record your screen while you do it, [use a sentence from your mic track](/docs/speech-and-dubbing#voice-reference) and write the line you wish you’d said. Then play it back with the music. Leave enough room to hear the difference.

[See what else changed in OpenStudio 0.1.10](/blog/whats-new-in-openstudio-since-0-1-09)
