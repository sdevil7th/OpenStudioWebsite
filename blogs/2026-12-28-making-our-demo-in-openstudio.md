# How we used OpenStudio to make its own demo in three languages

*We took 4.46 seconds from my microphone track and used that one sentence to narrate a lesson in English, Hindi and Bengali. The hardest word to get right was my name.*

“Click Solo.”

I knew what that meant. Then I watched the screen recording with the sound off and tried to find a button that said **Solo**.

There wasn’t one. There was a tiny **S** next to the track name.

We were making a demo for someone opening a music app for the first time. If we couldn’t explain where to click, it didn’t matter how much the voice sounded like me. So we changed the line.

> Let’s hear just the drums. Click the S button on the Drums track.

The part I’m excited about is how we made that change. We kept the first sentence, replaced the second, and never went back to the microphone.

We made this with the **0.1.10 development build**. If you’re using 0.1.09, the [release preview](/blog/whats-new-in-openstudio-since-0-1-09) explains what’s coming.

## A song to listen to and a screen recording to explain

We wanted a question you could answer with your ears. How do the drums and bass sound together without the guitar?

In the **song project**, we used BS-RoFormer SW to separate the instruments in a recording. We put drums, bass and guitar on three tracks. Each track is one row of sound. Click **S** on Drums and you hear only the drums. Leave it on and click **S** on Bass too. Now you can hear how those two parts fit together.

That was the screen recording we wanted to explain. We brought it into a **demo project** using **View → Video & Export → Import linked video**. One row showed little previews of the video. Another held the sound that came with it. That meant we could turn the music down while I spoke, then let you hear it clearly after the click.

In an early cut we kept jumping between the two projects. It was hard to tell which one you were hearing. In the finished walkthrough we label the views **Song project** and **Demo project**.

## The 4.46 seconds we used

I recorded a short introduction with my SM58. We picked one sentence from the middle.

> Let’s bring in a video, record a line, and compare two takes.

That sentence was the voice sample for the whole walkthrough. It was already on a track, so we used the clip directly. There was no need to export a WAV and bring it back in.

[![Add my voice in OpenStudio with Timeline selection active, a start of 8.08 seconds and a duration of 4.46 seconds.](/assets/blogs/demo-voice-selection.webp)](/assets/blogs/demo-voice-selection.webp)

If you want to try it with your own recording, here’s the route we used.

1. Click **AI** at the top right. In [AI Tools Setup](/docs/ai-runtime-setup), check the voice model and install what it needs. We used Qwen3-TTS for English.
2. Select your recorded clip. Open **View → Speech & Voices → Narrate**, then **Add my voice → Timeline selection**. You can also right-click the clip and choose **Use as voice reference**.
3. Pick a clear stretch of speech between 3 and 15 seconds. Listen to it. Check that the written words match the recording, including anything you said differently.
4. Confirm whose voice it is and what you have permission to use it for. Save the voice, mute the original track and type a new line in **Narrate**. Click **Generate speech** to hear it.

Your recording will have its own start time. Listen for a complete sentence with a little space at either end. We left out the music and every other voice.

## Fixing two words without losing a good take

We liked how “Let’s hear just the drums” sounded. We selected the reading, chose **Replace a sentence**, picked the second sentence and marked the pause after “drums”.

Playing **Selected interval** let us check exactly what we were about to lose. All we heard was “Click Solo.” We typed the new instruction, generated it and listened to both sentences together.

[![The sentence editor shows the original “Click Solo.” and the replacement “Click the S button on the Drums track.”](/assets/blogs/demo-replace-sentence.webp)](/assets/blogs/demo-replace-sentence.webp)

Then we moved the words a little earlier. If I’m still talking when the guitar drops out, you miss the very thing I’m asking you to listen for.

## One click, three languages

We gave each instruction a start and end time. OpenStudio calls that a **cue**. We used those cues for subtitles and as the starting point for each translation.

The word we kept coming back to was **too**. The first S has to stay on when you click the second one. Otherwise you hear the bass by itself.

**English** · To hear the bass with the drums, click S on the Bass track too.

**Hindi** · ड्रम्स के साथ बेस सुनने के लिए बेस ट्रैक पर भी एस दबाइए।

**Bengali** · ড্রামসের সঙ্গে বেস শুনতে বেস ট্র্যাকেও এস টিপুন।

[![The Bengali version of the Solo demo with Drums already soloed and the pointer on the S button for Bass.](/assets/blogs/demo-solo-bengali.webp)](/assets/blogs/demo-solo-bengali.webp)

We reviewed each translation before generating speech with IndicF5. We listened for extra syllables and long pauses, trimmed the takes and approved the readings we wanted. **Insert scene** put them on the timeline. We kept a separate voice track for each language.

For each export we left the music and one voice track on, chose the matching subtitle language and played the file from the beginning. The bass comes in at the same moment in all three versions.

## The one word we took from the microphone

The voice sounded like me, but “Sourav” kept coming out wrong. I stress the first syllable. The generated voice kept stretching the second. We tried ten readings. Changing the spelling helped with one sound and threw off another.

Then we went back to the first few seconds of the recording. I’d already said my name.

We took that one word, just under half a second long, and put it on its own track in all five places. We matched the level and faded the edges. The pitch and timing are mine.

That’s the edit you hear in the finished film. We also play the original sample so you can hear where we started. OpenStudio generated the rest of the speech locally, including the voice explaining how we made the voice.

If you have a screen recording you’d like to explain, try it with one instruction first. [Use a clip from your timeline](/docs/speech-and-dubbing#voice-reference), play the result with the video, and see if someone can follow along without asking where to click.
