# Studio website development log

Record the date, starting revision, changed behavior, checks, failures and follow-up after each batch. Keep raw screenshots and generated data outside Git. [Activation and rollback](studio-platform.md#verify-the-optional-studio-entry).

## 2026-12-27 · Phase 0 and 1

**Scope.** Started at `d0285fc` on `codex/web-mobile-platform` in the isolated website worktree. The active product checkout and its unpublished guide edits were left untouched. Existing Netlify hosting, DNS, updater endpoints and download destinations remain in place. No new hosted services, account registration, dependency, payment or deployment.

**Implementation.** Added a fixed external Studio destination in the existing header, mobile navigation, Home and Download. Only `VITE_STUDIO_ENABLED=true` at build time exposes it. Prerendering now reads the production environment alongside the client build. The link appears first in the Home and Download action groups for phones and tablets reporting mobile platforms. Supported desktops retain the primary installer action. The website now recognizes desktop-mode iPadOS and honors explicit desktop platform hints before older browser signals.

**Checks and findings.**

- Windows, macOS and Linux appcasts, the four app and AI runtime JSON feeds, the generated header and redirect files and the download routing catalog matched the local pre-change build byte for byte in both configurations. All 22 local HTTP checks matched, including 11 download redirects and two unknown paths. The [regression tests](../test/studio-entry.test.mjs) check served bytes against the staged inputs, reject runtime URL overrides, protect the genuine 404, verify keyboard navigation with a local intercepted destination, and check that Studio receives no preloading requests.
- The external npm cache lacked one dependency for an offline install. Compared lockfiles, then reused an isolated external copy of the existing dependencies and already installed Chromium. Both builds used the validated published release inputs. A Vite scan noticed temporary HTML snapshots in the worktree. Moved the comparison copies to the external QA cache and disabled unneeded client dependency scanning in the isolated constant test.
- The initial 901 px header wrapped two labels. Adjusted spacing in the enabled state and added a one-line check. Inspected the approved navigation and CTA source at `97a3f2e`. Compared the actual desktop, tablet and phone geometry with the local branch baseline at eleven widths from 320 to 1440 px, including both sides of 900 px. No horizontal overflow on Home or Download. Default header measurements remained unchanged.
- Two failures also reproduced on the pre-change build. The installer chooser preferred a legacy Mac signal over an explicit Windows platform hint. The mobile guide check could sample desktop disclosures before a same-fragment navigation completed its responsive change. Corrected signal priority and waited for both disclosures to collapse before the deep-link assertion.
- The first suite run overlapped a rebuild, invalidating delayed release data checks. Use separate build directories for comparisons. In the next run a reduced-motion scroll check still timed out. A trace on the untouched baseline showed the simulated scroll arriving between native fragment navigation and the router's next frame. The test now waits for navigation to settle and retains all original assertions. Eight repetitions passed. Disabling the test-only Vite WebSocket avoids a parallel port collision.
- Chromium and WebKit both passed the entry checks with the link on and off. WebKit reserved 4 px for its scrollbar at 901 px. The test now follows the CSS media query and also exercises 905 px. The additional WebKit run used locally installed Playwright from the application workspace, with no new dependency on the app in website builds or tests.
- `npm run build` including strict TypeScript and 42 prerendered routes passed. `npm run lint` passed. The final default `npm test` run passed all 264 tests. The 13 focused tests covering Studio, download routing, release selection and guide navigation passed on both builds. Another 17 opt-in checks passed for delayed initial loading, uncached navigation, header fit and error recovery. Evidence is stored locally under `output/review/studio/` in `full-stable.log`, `opt-in-final.log` and `enabled-delay.log`.
- `npm run verify:perf` failed on Home in both profiles. All measured timing and layout budgets passed, but the existing remote [GitHub statistics summary](https://raw.githubusercontent.com/sdevil7th/OpenStudioWebsite/public-github-stats/github/summary.json) returned 404. The other eight route/profile checks passed. `git ls-remote origin refs/heads/public-github-stats` returned no matching branch. The bundled fallback and the HTTP error gate remain in place. Verify the separate statistics publishing workflow before rollout. See `output/review/studio/perf.json`.

**Outstanding.** The launch flag remains off. Confirm deployed CDN headers, DNS, TLS, endpoint availability, physical devices, accessibility and recovery before activation. Editor and creator development is tracked separately in the application repository. Browser checks here used simulated device signals.

## 2026-12-27 · Statistics refresh follow-up

**Starting point.** At `cd31d6f`, the Home performance failure above came from an unconditional link to the separate statistics branch. The remote advertised `main` and no `public-github-stats` head. Anonymous requests for both branch files and the workflow path on `main` returned 404.

**Change.** The existing GitHub synchronization step now checks both public files anonymously against the configured repository and expected schemas. When either check fails, a build warning identifies the issue and refreshes use the website's existing static files. The normal collector, local cache, six-hour deadlines, offline fallback, installer data and performance budgets remain intact. [Source selection and limitations](api-abuse-protection.md#github-statistics).

**Evidence.** With Studio disabled, the production build warned about the missing public file and selected `/github`. Build, lint, all 265 website tests and all ten unmodified performance checks passed. The 22 local HTTP comparisons and the hashes of seven update feeds, redirect rules and download catalog still matched the pre-implementation build. Chromium at widths 390, 768 and 1440 retrieved the actual static summary once across Home and Community, loaded history only on Releases and retained it after an offline refresh. See `output/review/studio/stats/` for `full.log`, `perf.json`, `cold.log` and `http-checks.log`.

**Remaining.** The public branch remains absent. Statistics can change with website deployments in this mode. After the scheduled workflow publishes both files, a subsequent website build can enable independent refreshes. No remote changes, new services, deployments or fees.

## 2026-12-27 · Studio preview and creator kit verification

**Starting point.** Website `691754d` on `codex/web-mobile-platform`. See [maintainer preview guide](studio-preview.md) for application references, invited device checks, local-only creator actions and rollback. No website routes, announcements, installs or services were added. The Studio entry remains off by default.

**Coverage.** Expanded [Studio entry tests](../test/studio-entry.test.mjs) to check every prerendered HTML page for accidental Studio or community exposure and exact editor destinations. The private guide and a sample release path must continue to return HTTP 404 with noindex. Both the disabled build and a separate enabled test copy passed all four Studio tests. Lint, release input validation, type checking, Vite compilation and prerendering of 42 routes passed using existing local release inputs. No remote refresh was required.

**Troubleshooting.** The initial full test run found that the generated social card in the existing build differed from the tracked image. Regenerating the card and rebuilding locally resolved that mismatch. The OG and Studio checks passed together. A concurrent suite run passed 265 of 266 tests with one Vite port 5173 conflict during the OG tool test. A serial rerun of all 12 related tests passed. Generated social and SEO differences are excluded from this change.

**Final checks.** The full serial `VITE_STUDIO_ENABLED=false npm test` run passed all 266 tests. The only regenerated SEO difference was the local social card hash. After restoring the tracked image and index, a fresh disabled Vite build, prerender, byte comparison and all six social and Studio checks passed. Local evidence is under `output/review/studio/creator/` in `full.log`, `rebuild.log`, `retest.log`, `final.log`, `suite.log`, `tracked.log`, `disabled.log`, `opt-in.log` and `lint.log`. No deployment, DNS, provider, fee or public availability changes.

## 2026-12-27 · private build reference

Updated the internal device guide from e7b1ccb to identify application build 6dbe900 and its editor, backup and model boundaries. Kept the page outside the public catalog. Rechecked all four Studio entry, route and release-contract tests against the disabled website build. No public link, redirect, metadata or hosting change.

## 2026-12-27 · offline build 3964892

Checked the app source and the private device guide. Updated long-session limits, range and punch checks, monitoring and MIDI, automatic Android folder backup, release page export and the new rollback boundary. Reviewed the public-release contracts. All four Studio entry, opt-in and route checks passed against the disabled website build. Local evidence is in output/review/studio/engine/entry.log. No marketing, appcast, redirect, domain, billing or deployment change.

## 2026-12-27 · offline build f60662d

Updated the private walkthrough from website commit 9c665db. Added stereo input, Android routing, mixer group export, MIDI and longer local transcription, user-mirrored folders, single-job encrypted stem exchange and listener feedback. Checked the app source and recorded separate hardware and model gates. The local website build with the Studio opt-in disabled passed all four entry, route and release file checks. See output/review/studio/continuation/entry.log. No changes to public copy, launch settings, redirects, product metadata, hosting, enrollment or billing.

## 2026-12-27 · development build fb82948

Updated the private preview guide from website commit 6f55f19. Recorded the Google Drive working-project and private Hugging Face bucket setup, separate folder permissions, automatic pickup, version choices, conflict decisions and limits. Added longer synthetic transcription evidence and timed feedback checks. Live sign-in, billing status, hardware and unattended sync remain distinct gates. The four Studio entry, opt-in, route and public file checks passed on the existing disabled build. See output/review/studio/providers/entry.log. No public copy, release metadata, hosting settings, deployment, subscriptions or credentials changed.

## 2026-12-27 · development build 33a7468

Updated the private walkthrough from website commit 5e11259. Separated direct Google Drive and Hugging Face sign-in from the optional computer companion. Documented per-project consent, codes, synchronization on reopen, Android network constraints, retained history and the remaining authorization and hardware gates. The app's offline update and rollback rehearsal used fb82948 as the prior build. All four disabled-launcher website checks passed, including byte comparisons for appcasts and manifests. See output/review/studio/direct/entry.log. No public guide, release file, redirect, hosting, identity, credential or billing changes.

## 2026-12-27 · Owner-only Google Drive pilot

Added a stand-alone project sync privacy supplement and maintainer guidance at 48fd183. Passed 18 script-free offline layout checks across Chromium, Firefox and WebKit at six widths each. See output/review/studio/privacy-pilot/layout.log. The application stages the reviewed notice on the separate Studio origin. Its local Pages check returned the exact bytes with no-store and noindex at /privacy. The consent link uses that path. The Netlify site, public launcher, product metadata, DNS and payment settings remain unchanged. No live sign-in or public privacy deployment is claimed.

## 2026-12-27 · Sign-in simplification for the private pilot

Reviewed the temporary cookie notice and fallback code instructions for the Google web sign-in change in the sibling Studio worktree (editor 5b5c6d5). All four website launcher and compatibility checks passed in output/review/studio/activation/entry.log. The new separate pilot deployment served the pinned notice on its assigned Pages hostname with no-store and noindex. A live provider round trip still requires the custom hosts and the approved pilot account. The production Netlify website, public launcher, appcasts and redirects have not changed.

After verifying assigned Pages hosts, added only auth.openstudio.org.in and studio.openstudio.org.in CNAMEs in the existing Netlify DNS zone. Verified all six prior record lines remained present, both new targets matched on all four authoritative nameservers and the main site returned 200. No nameserver or main site deployment change.

## 2026-12-27 · Drive verification and restricted Hugging Face pilot

OpenStudio 22a770e restored an earlier Drive revision after a fresh login in Chrome, with the newer version retained. The private editor now caches the canonical home URL, covering Pages redirects. Updated the maintainer preview and disclosed the Hugging Face tester profile check and the billing usage read permission. The only change in the last staged editor deployment was privacy.html. The live notice matched the reviewed SHA-256 pin with no-store and noindex. The four Netlify site checks passed in output/review/studio/live-activation/entry.log. No public launcher change.

## 2026-12-27 · Personal Hugging Face pilot verified

Reviewed the privacy notice against OpenStudio `60736b4`. The temporary browser confirmation cookie now covers both providers. The separate pilot deployment served the pinned notice `995d8c5db99f`. All 18 script-free checks passed at six viewport widths in Chromium, Firefox and WebKit. All four website compatibility checks passed in `output/review/studio/hf-live/entry.log`. The main Netlify site, public launcher, DNS and updater feeds were unchanged.

The approved personal Free profile completed live sign-in without organization access. Automatic saves, two forced access renewals, reconnection, earlier-version recovery and sign-out passed on one Mac in Chrome. The app log records the retained disposable versions and test limits. The native Android origin and general sign-in remain disabled. No paid service or billing change.

## 28 December 2026 · Private development guide

App source `24f9084`, website base `0a93644`. Updated the private [walkthrough](studio-preview.md) to distinguish local work from the live pilot. Added desktop controls and metronome, non-destructive clip settings, alternate takes, range mixes, instrument starters, personal storage defaults, managed Drive history, private collaboration, stems and split sheets. The private room runs on a local computer. The hosted site, its public documentation, downloads and billing are unchanged.

Four Studio entry tests passed with the public flag disabled. They cover the explicit opt-in, release metadata, download routing and separation of the creator and Studio surfaces. No site build or deployment was needed for private Markdown changes.

Follow-up · App `bce4d17` prevents the provider list from refreshing while signing out, after a repeat WebKit simulation exposed an intermittent prompt. Updated the private guide reference. The live pilot build remains unchanged.

## 28 December 2026 · Private Android and portable editor follow-up

- Started at `4d91277` on the external `codex/web-mobile-platform` worktree. Updated only this log and the private Studio maintainer guide against OpenStudio `2f604ef`. The editor, download links, app metadata, DNS, Netlify configuration and public guide catalog remain unchanged.
- Recorded the separate Android pilot and ordinary APK, provider-specific login, restart behavior, offline editor settings, range operations, NAM timing gate, collaboration pairing and local split sheets. The native pilot uses a registered debug client. Live authorization routing was checked separately. No Android account round trip or physical device verification is claimed.
- With `VITE_STUDIO_ENABLED=false` all four cases in `test/studio-entry.test.mjs` passed, including the built site's browser and desktop entry split. No public deployment or new recurring service.

### Startup checks · 28 December 2026

Updated the private guide from `2f604ef` to `79eeb06` for the startup status, reload control and offline shell fallback. All four website entry checks passed again with public opt-in disabled. No change to site implementation, desktop downloads or the public editor.

### 28 December 2026 · Editor and desktop transfer

Updated the private guide from OpenStudio `79eeb06` to `b3b3feb` on the existing website development branch at `55cfaf6`. It now covers the wide mixer, Touch passes, locks, timeline controls, expression, offline rack order and the distinction between editable backups and desktop arrangements. The four entry checks passed with `VITE_STUDIO_ENABLED=false` using the existing website build. No public catalog, download, metadata, provider, Netlify or domain changes.

### 28 December 2026 · Advanced editing

Updated the private maintainer checklist from app `b3b3feb` to `7813f15` on the web and mobile development branch, starting from website `e114319`. Reviewed track-specific selection edits, playlist and warp workflows, clock changes, mixer automation, pitch, desktop transfer, local review and encrypted listener feedback. The compatibility project inside an editable ZIP has reduced mix controls. The desktop arrangement and added overdub tracks now preserve clip mutes and use sampled gain envelopes for fades cut through their interiors.

The [preview guide](studio-preview.md) remains outside the public catalog. Website promotion stays off. No landing page, production deployment, stable download metadata, pricing or account change.

### 28 December 2026 · Private instrument and mixer check

Advanced the maintainer preview from OpenStudio `7813f15` to `91dc7cd` on `codex/web-mobile-platform`, starting from website `9779a91`. The [preview guide](studio-preview.md) covers instrument editing, separate drum tracks, clip FX, nested groups, send automation, Android USB input, MIDI Learn, offline FLAC, queue recovery and consented mix review. Verified the labels and limits against the portable source and tests. Physical controllers, mobile file providers, listening and device qualification remain open.

Kept all changes in private documentation. No live links, public catalog updates, hosting, release surfaces, billing or account changes.

### 28 December 2026 · Meter, layers and patch controls

Updated the internal [preview guide](studio-preview.md) for application revision `c439e05`, starting from website `e61c1e9` on `codex/web-mobile-platform`. Added phone and larger-screen checks for section accents, overlapping clips and fades, modulation routes, A/B preview, output changes, local note-range separation and private timed mix review. Clarified desktop, MIDI and editable ZIP timing differences. Four local entry checks passed with Studio disabled. No public guide, release feed, hosting, DNS, billing or download changes.

### 28 December 2026 · Hardware, clock and fader checks

Updated the [maintainer preview](studio-preview.md) on the integration branch from website `1d97854`. Application client `0f30218` adds MIDI output, tempo capture, synchronization, audio pairs and feedback for supported absolute CC mappings. Added the local installation check for the optional transfer tool at `48abf68`. The offline Android phone and tablet checks used emulated devices with no MIDI output attached. External instruments, motorized surfaces, multichannel interfaces and Apple hardware still require qualification. No public route, policy, hosting, billing or release metadata changed.

## 2026-12-28 · External timing and expression

Updated the private [preview guide](studio-preview.md) from website `ae954f4` for app client `76c4816`. Covered multiple outputs and separate feedback, external clock following, recording limits, lower and upper MPE zones and the editable project handoff. Added the local model inventory and private room report revisions. Checked control names in the client source. All four Studio entry tests passed with the public entry disabled. Only internal documentation changed. No publishing, release metadata, DNS, accounts or costs changed.

## 2026-12-28 · Clocked recording and MPE import

Updated the private [preview guide](studio-preview.md) from website `8c3ba44` for app client `8c39cef`. Checked the Follow speed choices, record and punch flow, MIDI interpretation menu, model preflight at `9745b14` and independent review at `c33d6ed` against app source. All four Studio entry tests passed with the public entry disabled. Physical MIDI, listening, model inference and provider longevity remain unverified. Only internal documentation changed. No public exposure, hosting, identity or billing changes.

## 2026-12-28 · Local model exchange

Updated the [maintainer guide](studio-preview.md) on top of `9cbf3ce` for editor `d035a5b` and helper `f6fc145`. Described individual and grouped DeFormer results, permissions, the paired desktop boundary and the real synthetic-input exchange. Checked controls against the private source. The disabled-entry suite passed four tests. No public route, deployment, account, subscription, model file or download metadata changed.

## 2026-12-28 · Private delivery and room limits

Updated the maintainer draft from `f7ac05b` for app helper `eae6311` and private room `3deb212`. Added the private installation reference, same-disk delivery and separate-drive copy guidance and the distinction between the daily report budget and retained case capacity. Four Studio entry checks passed with the public entry disabled. No deployed changes, new service, billing or public guide entry.

## 2026-12-28 · On-device separation and private transfer recovery

Started at `d7fb09f` in the isolated platform worktree. Updated the [private editor draft](studio-preview.md) for client `5896dbf`. Documented local file selection, optional session reuse, worker GPU limits, model rights, review, the separate helper and a three-minute retry for the same encrypted file. Android phone emulation exercised BS-RoFormer. Mobile DeFormer hardware, Apple devices and listening quality remain unqualified. The live pilot stays on its prior build. No public page, navigation, download, DNS, hosting, sign-in, appcast, billing or store change.

- **pass** · `env -u VITE_STUDIO_ENABLED node --test test/studio-entry.test.mjs` passed all four cases with the optional entry disabled. `git diff --check` passed. Only the two maintainer documents changed.

## 2026-12-28 · Live review on a phone

Updated the private preview from client `5896dbf` to `929691c`. Incoming messages, cue and navigation controls now stay below the reply form. The 320×640 pointer regression failed on the earlier WebKit build and passed in all three browser engines on the update. Public links and deployment stayed unchanged.

- **pass** · All four disabled-entry checks passed on the updated draft. The public website stayed on its current deployment.

## 2026-12-28 · Portable editor and hardware workflow checks

- Updated the [private Studio preview](studio-preview.md) against OpenStudio source `3e696e5` on `codex/web-mobile-platform`. Added checks for bend gestures, phrase previews, editable native instrument handoff, track and group interface outputs, MIDI thru, stopped transport locate and continued local mixer review.
- The development APK, web archive, hashes and QA limits are listed in `docs/platform/portable-editing-checkpoint.md` in the application checkout. No APK, OAuth credentials, native states or model weights were copied here.
- **pass** · `env -u VITE_STUDIO_ENABLED node --test test/studio-entry.test.mjs` passed four disabled-entry cases. Only private documentation changed. Public routes, downloads, DNS, billing, the website launcher and the restricted live pilot are unchanged. Physical device and listening results remain open.

### Follow-up for WebKit · a34379b

The preview now references the app revision with native range dragging preserved in the Pitch tab. Confirm one Undo per drag and no saved change for a cancelled stroke. The earlier `3e696e5` result exposed a pointer capture issue in WebKit. All 12 isolated pitch cases passed against the corrected preview. Rechecked all four disabled-entry cases. Only this log and the private preview changed.

### 28 December 2026 · Private desktop return and collaboration checks

Updated the [private preview](studio-preview.md) for OpenStudio `a100816` on `codex/web-mobile-platform`. Documented the measured VST3 scope, optional musical grid exchange, marker replies, continuing live review and one-time private appeals. The app checkpoint records the signed debug APK and web ZIP. Six two-profile runs each covered 32 simulated days against local provider fixtures. No live availability or hardware claim.

**pass** · All four disabled-entry tests passed with `env -u VITE_STUDIO_ENABLED node --test test/studio-entry.test.mjs`. Documentation only. No public guides, launcher, website deployment, pilot service, app metadata or billing changes.

### 28 December 2026 · Instrument and direct sync preview

Updated [private preview guidance](studio-preview.md) for app `bcb1ecf` on `codex/web-mobile-platform`. Included the measured macOS instruments and effects, instrument sharing controls and a way to open a local copy immediately during sync. With the `93638f6` editor isolated in two temporary browser profiles per service, both approved real accounts passed synthetic restore and receipt of an offline split. Earlier restricted-editor failures, timing and scope are recorded in the app's `docs/platform/work-log.md`. No live editor upgrade was performed.

**pass** · All four disabled-entry, routing and metadata checks passed with `env -u VITE_STUDIO_ENABLED node --test test/studio-entry.test.mjs`. Private documentation only. Public content, billing, DNS, distribution and listing settings remain unchanged.

### 28 December 2026 · Private editor checklist and client 3c737aa

Updated the maintainer preview against the application worktree, including the new capture, arrangement, mix, timed text and trusted desktop workflows. Documented local-only template copies, whole project privacy, the unqualified ACE-Step path and the difference between room curation and a public identity badge. No public route, domain, pricing, release feed, binary, credential or visibility changes. The 99-workflow checklist and QA records are in the app repository under `docs/platform`.

### 28 December 2026 · Recording and ruler controls

- Updated the [maintainer guide](studio-preview.md) to match OpenStudio `f3e0e43`. Covered one-take input destinations, protection, reversible overlap replacement, interruption recovery and loop edges during capture.
- **pass** Four website entry, build and public metadata checks with Studio disabled. The only website changes are private documentation. No changes to public access, payment, domain configuration, pilot or hosting.

### 28 December 2026 · Private build 9f36e9b

The desktop build caught a type dependency in the portable sampler. The app worktree separated the project schema from browser storage. Updated the preview revision to match the rebuilt web and Android packages. No change to public pages, editor access or hosting.

### Desktop compatibility note

Clarified the scope of the earlier Apple instrument and filter tests in the maintainer preview. Desktop `9d99538` rejects Audio Unit instantiation. The isolated development host used by those tests predates that change. Preserve a printed track when moving projects. No public website changes.

### 28 December 2026 · Local reliability and instruments · 3c71a34

Updated the maintainer-only [preview](studio-preview.md) from website `18b91cc`. OpenStudio `3c71a34` adds stalled-save recovery, input patching, layout colors, comp handoffs, reversible track prints, personal kits, factory sessions, beat packs, mix exchange, mastering and optional private remix attribution. The mixed account check used client `38c7a82` with two profiles on the same computer. Real-device and elapsed-time tests remain open.

All four `test/studio-entry.test.mjs` checks passed with the public entry opt-in unset, including the web build, appcasts and manifests. No DNS, sign-in configuration, public content, update feed, hosted editor, billing or store changes.

### 28 December 2026 · Mobile creation review · 0599b61

The [maintainer preview](studio-preview.md) follows the local OpenStudio editor at `0599b61` and the website branch from `8ba9655`. Added the adjacent standalone click, Create panel, project timing, backing takes, saved master switch and device export instructions. Checked the labels against the shared client source. No public guide, opt-in change, appcast, DNS, billing, deployment or store submission.

**pass** All four studio entry checks ran with the public editor flag unset. The hosted private pilot still uses its earlier build. Device support and listening checks remain separate.

### 28 December 2026 · Private encoder update · 462e64e

The local editor now checks AAC timing before making M4A or still MP4 files. Updated the private build reference and encoder requirements. The four studio entry checks passed again with the opt-in unset. The public website stays on its current deployment.

The owner also deferred Voice Trainer and camera-based Video Mix. The preview covers still-cover sharing only and adds no camera permission.

## 29 December 2026 · Timing and assisted mastering

Updated the private [preview notes](studio-preview.md) for local OpenStudio `8306e44`. Checked menu names and controls against the shared tempo and finish panels, portable Mastering view and desktop mixer. This documentation change leaves the live editor, public navigation, account settings, DNS, manifests and store links unchanged. No publishing or paid services. Physical-device and listening approval remain outstanding.

**Pass** · All four `node --test test/studio-entry.test.mjs` checks passed against the existing private checkout, including the built site, opt-in behavior and public metadata.

## 29 December 2026 · Private qualification · 6438e6c

Updated [Studio preview](studio-preview.md) against the private app worktree. Covered the tap review, saved and proposed mix comparison, channel EQ and compression, per-channel removal, interrupted takes and arrangement transfer limits. A physical Android checkpoint exercised synthetic imports, saved state and master preparation. Later recovery and narrow-layout changes require separate physical verification. No public guide, installer, metadata, deployment, account, billing or production changes.

**Pass** · Four existing `node --test test/studio-entry.test.mjs` checks passed. This change affects private documentation only.

## 29 December 2026 · Private desktop return · 343ea14

- Updated the unlisted guide for the private web and Android client. It describes the account and recovery steps, desktop reference and muted tracks, explicit stereo return, recovery, manual sync, local loops and delivery kit. Linked accounts stay in Studio. Native desktop Save remains local.
- App QA exercised private Google Drive restore with an offline edit and private Hugging Face return through the native JUCE probe on a synthetic fixture. Android retained both channels after the final upgrade. Live provider work used intermediate builds. No claim of Apple testing, universal model suitability, desktop GUI sign-in or sound quality.
- No website code, public navigation, application feed, DNS, provider configuration or hosting changed. Keep the private guide out of the public build.
- Validation passed all four tests in `test/studio-entry.test.mjs`, including built website separation and byte-for-byte public appcast and manifest checks.

## 29 December 2026 · Private Mac, phone and tablet preview · e9bb073

- Checked the private Mac Debug route in the app source, including recovery, the Save trigger and the separate desktop copy for phone overdubs. Retained manual transfer instructions. Added compact controls, mixer and note navigation to the unlisted guide.
- The app's private authorization Worker and gateway were updated with approval. This website remains unchanged outside drafts. The approved providers, private audience and scopes are unchanged. No release, website publish, DNS or billing operation. No claim of a live desktop account transfer or physical Apple testing.

## 29 December 2026 · Private development guide · 5390e27

- Updated [the private draft](studio-preview.md) for sign-in and recovery, icon-only practice, ruler selection, range rendering, channel controls and the limited join operations. Kept the live pilot separate.
- Checked the website entry and public metadata on the existing branch. No public guide, deployed editor, authentication permissions, paid plan, domain or distribution changes.

## 29 December 2026 · Private editor guide for 61b8eec

- Continued from website `cb7320d` on `codex/web-mobile-platform`. Updated the [maintainer draft](studio-preview.md) for OpenStudio `61b8eec`. It explains independent edit and transport bounds, short exports, reviewed razor edits, whole clips, moving and pasting to chosen tracks, managing channels, audio joins, batch import and recovery.
- Added comparison and storage-limit guidance, Android Quick recorder handoff, and the differences between checked backups and older editable ZIPs. The checked format is unencrypted, requires a current Studio reader and preserves strict desktop-link recovery rules.
- Entry tests cover local website contracts. The app repository records separate browser, host and emulator evidence. The production editor, website routes, public guides, policy, billing, DNS and sign-in service are unchanged.

## 29 December 2026 · Private editor guide for 0a81f45b

- From website `c245743a` on `codex/web-mobile-platform`. Updated the maintainer draft for direct sync, skippable startup, two desktop return choices, failed Android takes, clip keyboard focus, arrangement and mixing, dialogue, creator privacy and recovery.
- The matching desktop option creates a separate project and shares the original media. Added phone takes start muted. Keep the regular reference option for listening. Real plug-in loading, device use and sustained sync still require qualification.
- No public catalog, destination, sign-in, tracking, billing or deployment changes.
- All four local Studio entry tests passed. These cover the existing website entry points. The editor and APK checks are recorded in the app repository.

### Private transfer recovery through OpenStudio `678350c7`

- Documented the difference between verifying a completed upload and choosing to stop retries for an interrupted one. The latter keeps the original and its named hidden WAV on the Mac when the user opens the phone copy. Remote chunks can still use the user's quota.
- Staff checked this guide against the private branch. All four website entry tests passed. Final helper and browser checks used local providers and a simulated native bridge respectively. No hosted content or settings changed.

### Private development through OpenStudio `ee0873ab`

- Updated [Studio preview](studio-preview.md) for saved ranges, folders, sidechains, macros, assigned samples, scene recording, desktop returns, empty-take recovery, picture trim and private version comparisons. Added the matching room host requirement for showcase actions.
- Staff reviewed the private draft. All four local Studio entry tests passed. The source checklist records 58 local baselines, 30 partial workflows, five desktop-only workflows and six deferrals. Local evidence excludes physical devices and fresh account transfers.
- The site entry remains closed. No change to public guides, addresses, deployments, billing or access.

## 2026-12-29 · Private editor follow-up from 74dc6718

- Updated the development preview for OpenStudio `58c668ba`. It now covers ripple review, fixed timeline data, saved rack pairs, filtering and auditioning the key track.
- The app branch includes additional layout checks for touch tablets. These are simulated browser checks. The private deployment, live site, store listings and public entry remain unchanged.
- Staff reviewed the draft against the app changes. Four local Studio entry tests passed.

## 2026-12-29 · Private guide for OpenStudio `fa3f2a2a`

- Updated [Studio preview](studio-preview.md) from website `0200e911` after reviewing the app's private branch and manual. Described linked mixing and routing, job returns, reversible edits, local release-kit import and device-only controls. Kept the older instructions as history.
- Checked command names, local reference behavior, the separate reconnect decision, guide links and the four passing Studio entry tests. The app audit counts 63 local, 25 partial, five desktop and six deferred workflows. The hardware and provider limits still apply.
- Only maintainer documentation changed. The hosted editor, public guides, domain configuration, billing and release metadata are unchanged.

## 2026-12-29 · Private guide for OpenStudio `25bb0e9b`

- Reviewed the app manual and current source from the development branch. Updated [Studio preview](studio-preview.md) for the one-take Android background setting, recovery, overlap controls, input and MIDI changes, separation pause, picture and export fallback, private room ownership and storage safeguards.
- On the V2309, private APK `107cd2862153…` received the recording check. The final `25bb0e9b` APK received the control and project-integrity checks with microphone and notification permissions off. Staff reviewed the guide and all four local Studio entry tests passed. Physical MIDI, iOS and full-duration sync qualification are still open. The hosted site, public guide catalog, distribution channels and account configuration remain unchanged.

## 2026-12-29 · Desktop compatibility follow-up at `d26363de`

- Updated the private guide for the reviewed Apple Audio Units warning. Desktop branch `0963568e` rejects these plug-ins. The earlier private host's instrument checks cannot guarantee playback on that branch. The guide still describes development only.

## 2026-12-29 · Private workflow review at `a3e339b1`

- Updated the maintainer guide for workspace navigation, Android Back, input checks, desktop Automation Safe review, returning spoken lines, picture handoff and protected stem progress.
- Clarified the desktop storage pause, matched room totals and limited withdrawal allowance. No public listing, authorization, hosting, release or DNS change.

## 2026-12-30 · Private editor source `2b0bd123`

- Website base `5ee265f`. Updated the maintainer draft for account pauses, recording routes, MIDI originals and articulation maps, muted dialogue return, local jobs, separation recovery and delivery.
- The guide records remaining field checks. Public pages, the deployed private pilot, account permissions and billing were left alone.
- Staff checked the private draft against the editor labels. Included the supported range and languages for word drafts. All four private entry tests passed.

## 2026-12-30 · Private input and return checks at `99694975`

From website `6761a58`, updated the private maintainer guide only. Covered named input discovery, Quick return, provider and model review, dashboard expiry and showcase permissions. The app ledger records 68 Local, 20 Testing, five desktop and six deferred workflows. Two private V2309 captures stayed on the phone. The Audient stereo meter opened, eight-channel access failed and no loopback was connected. Both sync pilots stayed offline. No homepage, deployment, public listing or billing changes.

## 2026-12-30 · Editor controls at `5fd7fd1a`

Updated the private guide from website `38e9a0d`. Covered the desktop merge, clip tools, paste and slip, track keyboard focus, per-strip effects, numeric levels, Solo Safe, import tempo and desktop transfer notices. Documentation only. No public claims, deploy, download or sign-in changes.

## 2026-12-30 · Node 26 LTS and platform branch integration

Merged website develop `0aac708` into the private platform branch at `9b64c35`, preserving the opt-in Studio link and iPad desktop mode detection. The former local guide checkout only fetched a retired topic branch. The local origin now tracks all branches. Public main and develop already used 26.15.1 for CI and Netlify builds. No publishing or hosting settings changed.

The project now requires Node 26 LTS from 26.15.1 with npm 11. The toolchain regression checks the lockfile, manifest, CI, statistics, publishing and Netlify. A Node 24 npm command was rejected. The clean build used Node 26.15.1, npm 11.21.3 and the published 0.1.10 inputs. An offline install lacked cached packages. The regular locked install succeeded. A source archive needed the real checkout's Git ignore checks. Lint, production build and all 269 tests then passed with no skips.

The original checkout had pre-merge generated GitHub data and older local update files. Preserved the old generated inputs, refreshed the GitHub summary, staged and validated the published manifests locally, then reran type checking, lint and all five toolchain and Studio entry checks. Staff review covered both merge resolutions and toolchain enforcement. Provider-managed production runtimes were not changed.

### 30 December 2026 · Website branch handoff

- The website changes through `f3d525e` include the Node 26 check and the opt-in Studio guide. The independent website branch is `codex/web-mobile-platform`. This checkpoint changes only the log. The [app PR](https://github.com/sdevil7th/OpenStudio/pull/44) at `cfa09f1d` has its own [verification run](https://github.com/sdevil7th/OpenStudio/actions/runs/52715003770).
- This website push uses [Netlify's skip marker](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/#skip-a-deploy) on its final commit. No website PR, deployment or release dispatch is part of the handoff. The site runs GitHub CI for pull requests and pushes to `main` or `develop`. The feature branch keeps the same default Studio visibility, public release feeds and deployment settings.

### 30 December 2026 · TONE3000 return instructions

- Updated the NAM Rack setup guide against the desktop development commit `dd1b1a26`. The guide covers selecting a tone, connecting with the provider toolbar ×, closing the browser tab early and switching back after confirmation.
- Passed strict application TypeScript, the guide lint check and all four NAM Rack content tests. The local guide rendered with normal and reduced motion at widths of 360, 768, 899, 901 and 1366 pixels. Checked the ordered instructions and horizontal fit. No public rollout or live provider sign-in.

- The website's independent `develop` update at `12be99f` also documented the released 0.1.10 flow. Matched those setup instructions and brought across the linked TONE3000 troubleshooting section. Kept the new wording and **Cancel request** clearly marked as development work for desktop `dd1b1a26`. Verified the old status text against the release tag.
- Repeated the content checks and both browser motion settings at all five widths. Followed the retry link and its return link in each mode. A three-way comparison against `12be99f` showed no conflict in either guide. The prior download page conflict is separate. No website merge, push or deployment.
- A full Git tree check found ambiguity in the repeated guide blocks that the file-only check missed. Moved the development notice below the small-screen tip and repeated the tests. The simulated merge now reproduces the intended guide bytes and preserves the other branch's troubleshooting text. Only the existing Download page conflict remains.

### 30 December 2026 · Download help and Studio entry

- Merged website `develop` at `12be99f` into `codex/web-mobile-platform`. Both branches updated the Download page import list. Kept `SmartLink` for platform installation help and `StudioCta` for the optional browser editor. No change to the default Studio visibility. Verified the development NAM Rack guide against `48943ea` and troubleshooting against `12be99f`.
- Verified an isolated copy of the staged source on Node 26.15.1. An initial archive-only build stopped at Git’s ignore check. Repeated with a separate Git index using the same source and ignore rules. Both builds passed type checks, launch readiness, release validation and prerendering. Studio enabled passed 34 focused tests. Default settings passed lint and all 273 tests, including responsive layouts, installation links and JavaScript-disabled guidance. The three stable appcasts and both latest manifests matched the release inputs byte for byte.
- Staff reviewed the merge and branch push. Archived the detached QA checkout, verified all 13,602 entries and tested restoring both generated edits before removing the linked checkout without force. One primary checkout remains in each repo.
- The website feature branch has no open PR. The merge message carries [Netlify’s branch skip marker](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/#skip-a-deploy). No production branch or deployment settings changed. The desktop application has a separate [PR 44 verification run](https://github.com/sdevil7th/OpenStudio/actions/runs/52778537396) for `a34d4a2b`.

### 1 January 2027 · Development instrument guides and shortcut audit

- The instrument guide and private preview notes through `c78b5f7` cover the playing surfaces, articulation controls and scoring pad timing. The instrument guide cites the reviewed development source `7b835092`. The six input guides retain their coordinated 0.1.10 review.
- Website type checking, lint and the documentation navigation browser test passed with Node 26.15.1. The [app validator update](https://github.com/sdevil7th/OpenStudio/commit/d339d9cca5f05c3268f7d7eb7e124c1d86b914af) passed all 12 tests and the combined audit of the manual, six guides and preview header.
- The website feature branch has no open PR. The tip carries the [Netlify branch skip marker](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/#skip-a-deploy) for this four-commit push. No production branch, hosting setting, pilot or release metadata changes.
