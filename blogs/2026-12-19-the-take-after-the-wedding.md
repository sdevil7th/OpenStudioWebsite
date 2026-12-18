# I got married. Then I hit Record.

*The next OpenStudio release took a little longer than planned. Some of the reasons are lovely. One involved a perfectly good drum kit and two empty recordings.*

I’ve written quite a few posts here about things like plugin hosting and guitar amps. I never expected to get to write this one.

I got married!

That’s the happy reason this release slipped a bit. Thanks for being patient with me while I took some time away from OpenStudio.

Now, about the drums.

## I could hear the old take just fine

The plan for the session was simple enough. Guitar on input one, bass on two, stereo drums on three and four, vocal on five. I wanted to hear the guitar and bass through NAM Rack. I could play back what I’d already recorded through the speakers, but when I armed a track and played, I heard nothing.

I went looking at the output routing. Of course I did. It turned out the output was fine. I’d armed the track and OpenStudio was waiting for me to turn monitoring on separately.

There’s a perfectly good reason to leave software monitoring off if you’re listening through your interface. But I was trying to play through an amp in the DAW. Making me hunt down a second switch on every track was a pretty effective way to interrupt a session.

In the build on my desk, **Automatic** follows the arm button again. If you use your interface’s own mixer, you can choose **Direct**. If you like to make that decision yourself on each track, choose **Manual**.

Then the drum kit gave me a much better bug report than anything I could have written.

## Two empty takes

My Roland TD-17 had been sending MIDI. I’d seen the meter move. I had a good take. A little later I recorded twice and got nothing.

Windows had reconnected the kit between takes. The input name was still familiar. The connection OpenStudio had been listening to was gone.

That distinction matters if you’re sitting at a kit, because the screen is probably a couple of metres away and you’ve got a stick in each hand. I want to play a few notes, see the meter move and get on with it.

OpenStudio now watches for the input to come back and tries to reopen it. If an armed MIDI track gets through a recording without receiving any events, it tells you which track was empty.

One small detail sent us back through the whole recording path. When you grab a cymbal to choke it, a kit can send pressure information for that particular note. A pressure value of zero can mean you let go. Throw it away and you’ve lost part of the performance.

We took a real recording from the kit through import, save, reopen and MIDI export. All 141 events came back, including 15 zero-pressure messages. I still want to check the feel of a fresh performance and hear those chokes through the instrument. Counting messages only answers one of those questions.

## The key I press after a bad take

It’s Delete.

If I’ve just recorded guitar and bass together and we both came in a bar early, I want to stop, hit Delete and try again. I don’t want to zoom out, select both clips and double-check whether I caught something from the previous pass.

A successful take now leaves its new clips selected. Delete clears those clips, the tracks stay armed and Undo brings the clips back. The interesting case is the empty recording. You definitely don’t want that same keystroke to delete yesterday’s good take.

That’s probably my favourite change in this whole build.

## Another kind of take

Try saying “You’re here” twice. The first time you’re relieved. The second time you’ve just spotted somebody who was supposed to be a thousand miles away.

That’s the problem I keep coming back to with dubbing. You can get every word right and still ruin the scene.

In [Speech & Voices](/docs/speech-and-dubbing), you can keep different performances from a consenting speaker, give one line its own reference and compare readings against the picture. You can also record a replacement yourself. Approving a reading and replacing the one in the cut are separate decisions. I like being able to change my mind with the old version still there.

There’s room for improvement here. I’ve heard Bengali readings where the rhythm was off or there seemed to be extra material. A shorter take can look better on a timing chart and still swallow the last word. I’m listening for that before calling a performance good.

## What I’d try first

If you play, [record ten seconds](/docs/recording-and-editing), stop and listen back. Make a bad take on purpose. Delete it. Undo. It sounds like a silly test until you’ve lost something you meant to keep.

If you’re building an arrangement, try a second idea in another project tab, or keep two generated versions side by side in your history. [ACE Music V1 Flash](/docs/ai-runtime-setup#ace-music-flash) is an optional way to start a song. You can keep using ACE-Step for the parts you want to vary or extend. If you’re scoring a scene, [export a short section](/docs/rendering-and-export#video) and play the movie outside OpenStudio before doing the whole thing.

This is a preview of the [work going into the next release](https://github.com/sdevil7th/OpenStudio/pull/42). The current download won’t have all of it yet. I’m also keeping the tiny-buffer tests open. Four heavily oversampled guitar rigs can still miss audio deadlines on the test machine. I’d rather tell you that here than have you discover it with everyone plugged in.

Thanks for sticking around while I got married, went quiet for a bit and came back with a very particular opinion about the Delete key.

— Sourav
