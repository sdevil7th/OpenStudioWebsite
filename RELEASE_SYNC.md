# Website and desktop release order

The rebranding website and desktop release ship together, including MiniMax Music
3 and Stable Audio 3 Medium guided setup. Keep download URLs driven
by GitHub releases and published release metadata, never by the local desktop version or a future tag. Website buttons use the exact GitHub assets for the displayed release; installed-app update feeds and stable redirect endpoints continue to use the published manifests.

## Website-only deployment

1. Push the website changes to the branch connected to the production Netlify site.
2. All Netlify build contexts enable `OPENSTUDIO_FETCH_RELEASE_METADATA=true`
   and `OPENSTUDIO_REQUIRE_RELEASE_METADATA=true`. The normal build downloads the
   newest published stable desktop release's JSON and appcasts from GitHub. Runtime,
   FFmpeg, draft and prerelease tags are excluded. Failure to download or validate
   the complete set fails the deploy, leaving the preceding deploy active.
3. Confirm `/privacy`, `/download`, `/ai`, `/releases/latest.json`,
   `/releases/ai-runtime/latest.json` and `/appcast/windows-stable.xml` respond.
   Check the stable variants and macOS/Linux appcasts too. Runtime redirects must
   resolve to the published platform archive, not merely the GitHub releases page.

For a local build with the same release inputs, run
`npm run fetch-release-publish-inputs` followed by `npm run build`.
Public repository statistics refresh independently every six hours through GitHub Actions. The website build generates the dated fallback snapshot and fixed download redirects. Architecture detection uses the validated manifest bundled with the same deployment. A desktop release must trigger a website deploy to refresh those build outputs. See the [stats refresh schedule and fallback behavior](docs/api-abuse-protection.md).

All dev/build starts run `sync-github-data` for the site's GitHub-derived labels and release history. Clean CI/Netlify builds require a successful fetch; local builds can reuse a verified snapshot less than 24 hours old after a temporary API failure. Published manifests/appcasts use a separate fetch path: builds automatically retrieve them when local inputs are absent, and Netlify refreshes them for every deployment, including previews. Existing valid local inputs are reused; malformed inputs fail validation instead of being silently replaced. The command above explicitly refreshes them.

`GITHUB_TOKEN` authenticates site-data build/runtime requests. `OPENSTUDIO_RELEASE_SOURCE_TOKEN` (falling back to `GH_TOKEN`) authenticates published-metadata discovery. CI supplies its read-only token through both paths. Public release-asset downloads never receive these credentials. Configure the appropriate server-side token for each path when increasing API quota, and do not commit credentials or generated `release-input` files.

## 0.1.10 release preview

[Website PR 38](https://github.com/sdevil7th/OpenStudioWebsite/pull/38)
accompanies [desktop PR 42](https://github.com/sdevil7th/OpenStudio/pull/42).
Before tagging, review the current desktop release notes against the merged
source. Confirm that the [demo article](blogs/2026-12-28-making-our-demo-in-openstudio.md)
and guide links work in the website preview. Keep the demo video and voice
recordings private until there is an approved public video link.

The current guide revisions describe development builds. Keep the preview
labels on Features, AI, Roadmap and the guides until the public tag includes
those features. Then compare the tag with each guide's reviewed revision,
update the applicable guide references and version labels, and move only
the shipped models into the released catalog. Recheck hardware notes,
download links and license notices. Verify a keyboard lookup, voice selection
from a timeline clip, sentence replacement, translation and an export with the
matching subtitle language. Check the published installer URLs and appcasts
against the release assets before advertising the update.

## Desktop release

Merge the reviewed website guides through the website's `develop` and `main` branches. Keep public version labels generated from the published app release. The Windows download card also links to the existing Microsoft Store product. Add the Ubuntu App Center link only after the public `openstudio` entry serves the expected amd64 stable revision. Microsoft certification, Snap review and website deployment can finish at different times.

Wait for the website's `main` build to finish and verify its live feeds before issuing the desktop tag. Production builds verify the desktop manifest with the public Ed25519 key in the app's `Source/UpdatePublicKey.h` and compare the visible metadata with the signed payload. Coordinate any change to this public key with the desktop updater. Before deployment the workflow matches the built download links, sizes and version to GitHub's most recently published stable desktop release. It also checks the signed installer hashes against GitHub's asset digests when available. A replay of a superseded dispatch stops before deployment.

For 0.1.09, an outstanding Canonical review defers only Snap delivery. The desktop repository's `OPENSTUDIO_SNAP_ENABLED=false` setting allows its tagged GitHub installers, website feeds and Microsoft Store submission to proceed. Keep `OPENSTUDIO_STORE_ENABLED=true`. The Windows Store and direct Linux downloads are independent of Ubuntu App Center. Show the AppImage bundle only if that exact published tag includes it.

After Canonical grants classic confinement, record the decision post in `OPENSTUDIO_SNAP_CLASSIC_APPROVAL_URL`. If approval precedes the tag, re-enable Snap before tagging for the combined workflow. If the desktop release has already shipped, qualify or verify the Snap for that same published app commit, then submit it and verify its stable revision and listing separately. Re-enable Snap for subsequent tags. Keep the original desktop tag and leave the public Snap link off until stable is verified.

1. Push the app source. A source push alone does not publish new installers or runtimes.
2. If runtime inputs changed, publish and validate the separate AI runtime release
   first, then set the desktop release's runtime tag/version to that published pair.
3. Publish the desktop release. Its manifests carry the real runtime URLs, sizes,
   checksums and backend install plans. The existing `openstudio_release_published`
   dispatch workflow stages those exact assets and deploys the website.
4. Ship the rebranding website with the desktop build that includes the documented
   MiniMax Music 3 and Stable Audio 3 Medium workflows. Their shared catalog in
   `src/data/aiSetup.ts` describes guided setup as part of this release. Verify
   Download, AI and AI Tools setup against the published build; keep guide source
   references honest and do not invent a release tag. No separate manual archive
   is advertised for an install plan.

The website validates and preserves Windows CUDA/DirectML and Linux CUDA/ROCm
plans; it does not execute them or rewrite package pins. The currently published
runtime metadata layouts remain supported so deploying this repository first is safe.

## Redesign and branding release checks

1. Include the canonical-route redirects and serverless functions with the website deployment. Verify the public privacy page without JavaScript, consent controls, a legacy `/v2` link, a blog/doc deep link, a real 404, and all metadata/download endpoints in the README.
2. Check `/github/latest-release.json` for a successful small static JSON response with the current stable tag, matching installer sizes/URLs and cache headers. Check that `/.netlify/functions/github-release` redirects to it. Confirm fallback labels remain usable if it is unavailable. Verify metadata/appcasts separately; a successful HTML page does not prove they were published.
3. Check fresh and returning-browser favicon/PWA/social images. Follow the [branding inventory](docs/branding-and-download-audit.md) for generated Store artwork and external upload locations.
4. Rebuild and qualify new Windows/macOS/Linux app packages before publishing the app rebrand. A successful website or Debug build does not change existing installers or prove native icon/installer behavior on every platform. Use the app's `docs/branding.md` and release smoke checklist.
5. Recapture the three plugin-window/FX-chain screenshots listed in the inventory when replacing their baked-in old title-bar icons. Historical screenshots and released binaries are not changed by icon generation.

## Historical baseline (September 9, 2026)

The GitHub desktop release is `v0.1.01`, referencing AI runtime `0.0.13` with a
Windows x64 base ZIP, macOS arm64 ZIP and Linux x64 CPU ZIP. No macOS x64 runtime
archive is advertised by that manifest even though the DAW itself is universal.
The app's new in-app Hugging Face downloads, Stable Audio conversion and optional local model imports are
documented as awaiting the next desktop release; uploading the website does not
make those features available in an older installed app.

At inspection, the live app/runtime metadata URLs returned 404. The production
fetch step addresses the missing-input path on the next successful website deploy;
it does not change the live site until deployed.
