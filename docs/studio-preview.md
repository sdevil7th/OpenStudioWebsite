# Studio preview and release kits

**Maintainer draft · 27 December 2026.** The integrated development build is OpenStudio `f60662d`. Individual source references are `bd4e8b4` for release kits and `fd04e11` for the disconnected moderation prototype. These development commits are on `codex/web-mobile-platform`. This page lives outside the public guide catalog. It does not announce a release, a live community service or a supported device list.

## Private test scope

The current Android debug package and static web preview accept up to 30 minutes, 32 tracks, 512 clips and 1 GiB of source audio. Browser profiles without persistent Blob support have a 64 MiB limit. These are admission limits. Actual device performance and available disk space can be lower. Use PCM WAV above 32 MiB. A local session can include instrument patterns, gain automation, comped takes, offline effects, a compatible NAM A1 capture render and Basic Pitch note review. Use the session title to find **Project library & backup** and **Device check**. The device check reports local capabilities without recording or uploading audio. A positive capability result does not qualify latency or recording reliability.

Keep the recovery code for a private project file separate from the file itself. Folder backup is a single-workspace trial in compatible browsers and on Android 10 or later. After the user grants access it runs automatically while the editor is open and idle. On Android, verify that a new encrypted copy survives a cold restart and another edit. The app keeps older files and pauses at 128 copies or 256 MiB. Disconnect should keep all existing copies. A copy in a local sync folder does not establish delivery to the provider. No direct cloud connector or public creator service is enabled. Six-stem file exchange accepts selections up to three minutes within available track and storage limits. It requires authorized weights and a separately configured desktop worker. DeFormer is restricted to eligible noncommercial use. Preserve the original ZIP when changing versions.

The local rehearsal verified offline Chromium updates and rollback against development build `3964892` with short audio sessions. New group settings, extended instruments or more than 16 tracks can require the newer reader. Save a ZIP before any downgrade. It did not test a live domain, Apple hardware, or older builds editing new settings. Android test results come from emulated devices. Keep the launcher disabled.

### Checkpoints for build `f60662d`

- In **Input monitoring & latency**, find inputs and try the supported channels. Left, Right and Stereo require a confirmed two-channel device. Confirm refusal without a valid input. Reset any manual timing correction before changing devices. On Android, the separate Quick recorder has an input picker and requires a verified wired route for direct monitoring. Check a stereo WAV outside the app.
- Choose **Mixer, metronome & recording**, assign two tracks to a named group and move its level and balance. Check solo, group mute and Undo. Export a group WAV and compare its length to the full session. Desktop transfers fold group mute and level into the channel. Studio ZIPs also preserve independent group controls. Export a WAV for the exact mix.
- Choose **Import song** for a supported multipart, constant-tempo 4/4 MIDI file. Check that each part is editable in sections. Use **Export → Session notes · MIDI** for editable notes. In **Audio to notes & stems**, try a clip longer than four bars. Preview before adding a new track, or use **Save detected notes · MIDI**.
- On a computer that mirrors a directory, choose **Synced folder** under **Project library & backup**. Save the recovery code outside that folder. Allow delivery to finish before connecting a second computer. Check automatic saves, a conflict, both versions and a canceled restore. A folder pauses at its limit and keeps shared history. Android local backup and private file transfer remain separate.
- For a one-time encrypted stem request, use the desktop instructions in `tools/platform/stem-handoff.md` in the app repo. Keep the desktop code separate from the .osjob and .osreply files. Confirm the model, selection, rights, 15-minute approval window and output review. DeFormer requires eligible noncommercial use. The tests used synthetic groups. They establish file compatibility only.

## Device walkthrough for an invited test

Use only an approved test origin or a development build, a disposable recording and public text cleared for testing. Do not enter account credentials or open an irreplaceable session. Confirm the app build and origin before using any instructions below.

| Device | First session | Check before leaving |
|---|---|---|
| Browser on a computer | Open Studio in a secure context. Import a short audio clip or choose Record. Allow microphone access when prompted. Stop and listen back. | Wait for a successful local save. Download an editable project ZIP and reopen it. Verify offline reload after the app has finished caching. |
| iPhone and iPad | In Safari use Share → Add to Home Screen if available. Start the test from that icon. Try portrait and landscape. On iPad resize the window while stopped. | Confirm that the playhead, selected clip and controls remain usable. Test reopening from the same icon. Check the actual downloaded file in Files. |
| Android phone and tablet | Test a reviewed Android build separately from the browser app. Record a take in Studio. If the build offers Quick recorder, save a second take there and bring it into the editor. | Check microphone denial, device rotation and interrupted capture. Verify the selected document destination and reopen the exported file. Record whether the host and picker support JSON kits. |

Browser profiles, standalone installations and native apps can have different storage. A saved workspace can disappear if site data is removed or the device evicts browser storage. Export a backup before switching browsers, changing origins, installing a separate client or replacing a project. Keep the app foregrounded while recording. Use headphones for overdubs. Test monitoring, latency and input routing separately on each device.

## Choose the correct file

- **Stereo mix** gives a listener an audio file. Check playback and levels before sharing.
- **Editable project** keeps source recordings, including audio hidden by trims. Keep this ZIP private unless every source is intended for the recipient.
- **Return to desktop** is for a collected desktop project and a matching reference mix rendered from time zero. Verify alignment. Keep the reference track locked, add a new take, then select the unchanged collected descriptor when returning. Extract the result into a duplicate of the collection. Confirm that the original desktop tracks and effects remain and that the new take plays once. A mismatch should stop the return.
- **Range** opens Loop and punch. Check a nonaligned duration, let playback cross the loop end, then punch a new take and undo it. The original track should survive.
- **Input monitoring & latency** enables a single headphone take. Leave it off without wired headphones. Live NAM accepts a compatible A1 file only after a local timing check. A wired line loopback is required to measure recording delay. No quality or latency claim is approved.
- **MIDI** lets a musician import a part, review its step conversion and save a MIDI file. Compatible browsers can request a controller for audition and step input. Test the note count button for copy, transpose and undo.
- **Export web page** saves a standalone HTML file. Only the approved artist and title are included by default. Extras need separate selection. Test that it opens offline and loads no third-party resources.
- **Export release kit** downloads public metadata and a listening link. It does not contain music or a project. Anyone who obtains the file can read and redistribute the fields.

## Try a release with a second listener

1. Open **Artist preview → My release**. Enter a stage name, title and a public SoundCloud track or YouTube video link. Include credits and tags only when approved. Check the link's audience on the hosting service. Studio cannot determine whether a link is public or unlisted.
2. Save the preview, read the card and confirm permission. Export the kit. Check `openstudio-release.json` before sending it yourself. No public listing is created. Changing the form should require a refreshed preview and fresh confirmation.
3. On the listener's device, open **Discover → Import kit**. Review the file, then choose **Add to library**. The maximum file size is 8 KiB. Search by title, artist, credits or tags. Follow an artist, add a release to Playlist or write a private comment. Copying a listening URL does not play it.
4. Test a report on the imported card. It should disappear from discovery until the listener dismisses the report in **Safety** or removes the kit. Blocking hides kits with that artist name. Unverified names can collide. Local actions do not notify artists, hosting services or moderators.
5. **Unpublish preview** hides the creator's local card and keeps the draft. It cannot recall a downloaded file, remove another listener's copy or take down an external song. **Safety → Delete artist data** removes the local draft, library, comments, follows, playlist, blocks and reports after confirmation. Confirm that the music workspace survives.

To test feedback across devices, choose **Give feedback** on the listener's imported kit. Review the section, highlight and suggestion, then choose **Export feedback**. Transfer the JSON yourself. Under **My release → Listener feedback → Import feedback**, review the choices before saving. A changed release kit, an extra field or a repeated response ID should be rejected. Test deleting a response. Feedback has no verified identity and does not include typed comments. Copies shared outside the app remain outside its control.

The prototype moderation store is disabled and has no public transport or identity service. Keep public posting, public comments and public reporting unavailable. Before enabling them, verify a staffed escalation route, identity checks, retention, appeals, deletion, traffic limits and hard spending controls. A local report is never an abuse or copyright filing.

## Launch and rollback

- Keep `VITE_STUDIO_ENABLED` unset or false by default. [Review the launch checks](studio-platform.md#verify-the-optional-studio-entry). The opt-in enables the single approved editor destination only. It grants no permission to register services, change DNS, expose an API or publish this guide.
- Before a release, replace the development references with the exact reviewed build and verify every label and device step. Capture results for first install, offline reopening, permission failure, data export and recovery. Confirm free capacity, TLS, headers and service-worker updates on the intended origin. Verify the website's existing installer redirects, appcasts, manifests, navigation and genuine 404s.
- If editor launch fails, stop invitations and rebuild the website with the flag disabled and the same validated release inputs. Confirm link removal across prerendered pages and browser navigation. Keep the original editor origin reachable for recovery. Removing a link does not update existing installed apps.
- If the editor itself regresses, restore a previously reviewed build only after checking that it can read the current workspace format. Otherwise provide a compatible recovery build on the same origin. Never clear user storage during rollback. Verify an offline reopen, export and desktop return with a disposable session. Record the build identifiers, symptoms, affected clients and disposition in the [work log](studio-work-log.md).
