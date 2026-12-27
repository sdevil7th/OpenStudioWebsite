# Protecting Netlify function usage

Implementation reviewed on 2026-10-08. This is protection against unnecessary
compute and repeated requests, not a guarantee against distributed denial of service.

## Request paths

| Surface | Delivery | Runtime upstream requests |
| --- | --- | --- |
| Repository and release JSON | Static `/github/summary.json`, `/github/repository.json` and `/github/latest-release.json` | 0 |
| Retained raw `/.netlify/functions/*` aliases | One protected Edge compatibility resolver; old GitHub URLs redirect to static JSON | 0 |
| App downloads, Windows runtime, explicit runtime architectures | Build-generated CDN 302 redirects; requests with `Range` receive a bodyless 302 from the existing Edge resolver | 0 |
| Canonical macOS/Linux runtime architecture detection | One `download-resolver` Node function, using bundled manifests | 0 |
| Appcasts and release manifests | Existing static documents, unchanged | 0 |

`scripts/generate-download-routing.mjs` runs after staging and validation, before
TypeScript/build. It creates ignored `shared/generatedDownloadCatalog.ts`; prerendering
uses the same catalog to emit `dist/_redirects`. Never hand-edit either output.
Prerendering also saves app destinations in `dist/.vite/download-routing.json`.
Local production preview reads the built redirects, this snapshot and the runtime
manifest in `dist`; running development data generation afterward does not alter
the preview's downloads. Rebuild to update them. The resolver and local dev/preview
bridges accept mixed-case platform names and trailing slashes. Hosted declarations
retain the exact existing lowercase alias paths.
Published manifests remain the first source for stable download destinations;
the fetched GitHub snapshot supplies the existing app-platform fallback.
The release-publish workflow deploys `dist` and the Node functions together.
Netlify CLI also bundles `netlify/edge-functions` before uploading the same atomic
deployment, including when `--no-build` reuses the already validated website build.
Keep both resolvers and static redirects in that deployment.

## GitHub statistics

The [public stats workflow](../.github/workflows/public-github-stats.yml) is scheduled on `main` for 00:07, 06:07, 12:07 and 18:07 UTC. It reads the public repository named by the `OPENSTUDIO_DESKTOP_REPO` Actions variable (default `sdevil7th/OpenStudio`) and publishes both `github/repository.json` and its compact `github/summary.json` projection on the website's `public-github-stats` branch. A change merged into `develop` takes effect when it reaches `main`. Maintainers can also run the workflow manually from `main`.

Each build [checks both public files](../shared/github-stats-source.ts) without credentials, with redirects disabled and a shared five-second deadline. Both must pass the schema and repository checks, including the release history. A missing branch, timeout or invalid response produces a build warning and selects the existing same-origin `/github` files for browser refreshes. The website still has to collect and validate its own GitHub data under the normal build rules. Installer URLs and appcasts have separate validation.

With the static fallback, visitors see new statistics after a website deployment. The small summary and on-demand history consume ordinary static hosting requests and bandwidth. No new function or scheduled deployment runs. Once the workflow has published both files, the next successful build restores the public source. A failure after deployment follows the normal browser retry policy.

Home, Community and Releases display the collection timestamp of the newest validated snapshot for the configured repository. Home and Community share the compact summary. Releases loads the full history on demand. Each payload has a separate browser cache and refresh deadline. On reload, the browser compares its saved snapshot with the dated build snapshot and displays the newer one. A successful refresh saves the snapshot and its six-hour expiry in local storage. A fresh entry avoids another request on reload. An expired entry stays visible while the browser checks for updates. If storage is unavailable, the current tab keeps the last successful read in memory and a reload starts from the build snapshot.

Components on the same page share in-flight requests. Visible tabs check again six hours after a successful response. A failed request leaves the displayed values and collection timestamp intact. Retries start after 30 seconds and double up to five minutes. Hidden tabs pause polling and check freshness when they become visible. If the collector finds identical data on the same UTC day, it keeps the previous files and timestamps.

The Releases page promotes the installer version offered by the deployed website. A newer GitHub release can appear in the changelog with its own package links before it becomes the website download. Installer metadata, release redirects and appcasts refresh through the [website release process](../RELEASE_SYNC.md).

## Native rate limit

`netlify/functions/download-resolver.ts` protects the two canonical dynamic
runtime URLs. `netlify/edge-functions/download-compatibility.ts` protects the
16 exact retained raw function aliases, including the old app `?platform=` URL.
The same Edge function handles requests with a `Range` header on the nine fixed
public shortcuts. Netlify can return a slice of its static redirect text as a
`206`; the function returns an empty, non-cacheable `302` so downloaders follow
the redirect and resume at GitHub. Requests without `Range` use the static rules.
Each resolver has a native limit of 60 requests per 60 seconds, aggregated by IP
and domain. The Edge resolver runs before dispatch in Netlify's reserved functions
namespace and shares the same pure resolver and validated catalog. It has no
all-site wildcard, does not overlap the Node routes, and makes no upstream fetches.
Netlify disables the implicit `/.netlify/functions/download-resolver` URL when
custom paths are configured. Netlify rejects `/.netlify/*` as a CDN redirect
source. The old GitHub aliases return cacheable 302s to the
static JSON documents; standard fetch clients follow them automatically. Unknown
paths never invoke the resolver. Non-GET/HEAD requests to the resolver return 405 without reading bodies or contacting upstream services.

All methods remain included in the native rule, so POST floods are also counted.
The handler's 405 alone is not quota protection: it still runs code for allowed
requests. Header-dependent redirects use `Cache-Control: no-store` so an ARM
response cannot be replayed to an Intel client.

Deployed Node custom paths in the reserved namespace returned static 404s for some
aliases despite a valid local bundle. A finite custom-path alternative did not
repair this reliably on deploy previews. Moving compatibility handling before
Node namespace dispatch is a workaround based on Netlify's documented request
order; its routing must be confirmed on the real deploy preview before publication.

Netlify Free supports two code-defined rules; this uses one Node rule and one Edge
rule. Their counters are independent. The
advanced dashboard rule editor is an Enterprise feature. Enforcement occurs before
function execution, but can lag by up to ten seconds. Per-IP rules do not impose
a global spending or invocation cap. Shared-IP users share a limit; different
domains have separate counters. Static requests still consume applicable bandwidth
and request quotas. See [Netlify rate limiting](https://docs.netlify.com/manage/security/secure-access-to-sites/rate-limiting/),
[function configuration](https://docs.netlify.com/build/functions/configuration/) and
[request processing order](https://docs.netlify.com/resources/troubleshooting/request-chain/).

## Verification

Run `npm run build`, `npm run lint`, `npm test` and `npm run verify:perf`.
`node --test test/download-routing.test.mjs` includes a bounded 5,000-call local
handler test with all upstream fetches forbidden. It tests legacy URLs, query/header/UA
architecture precedence, HEAD, unsupported methods and generated static rules.
This verifies zero upstream amplification; it does not emulate Netlify's limiter.

To inspect Netlify's actual bundle metadata without deploying:

```sh
npx @netlify/zip-it-and-ship-it netlify/functions output/review/function-bundle --manifest output/review/function-manifest.json
```

Expect one Node function, the two canonical dynamic routes and a `trafficRules` entry
with `windowLimit: 60`, `windowSize: 60`, and IP/domain aggregation. Store local
logs in ignored `output/review/`.

After deployment:

1. Check deploy post-processing logs for acceptance of both rate-limit rules.
   Confirm the Node `download-resolver` and Edge `download-compatibility` are
   deployed, with no per-alias Node functions or all-site Edge wildcard.
2. Check static JSON, the legacy JSON redirects and all download URLs with redirects disabled.
   For each fixed shortcut send a GET with `Range: bytes=65536-65567`: expect a
   bodyless 302 to the published destination. Repeat after warming the ordinary CDN
   redirect. Following the redirect for an available binary must return the same
   32 bytes and Content-Range as requesting that range directly from GitHub.
   Check manifest versions against redirect targets.
3. On a deploy preview, make a capped single-IP test of 61 HEAD requests to a dynamic
   URL over about 30 seconds, allow 10 seconds for enforcement, then make at most
   three probes. Expect 429; stop immediately on 429 or service errors. Do not
   use rotating IPs, prolonged loops or production load tests. Check recovery after
   the window expires and inspect function usage. The initial requests can count
   against quota, and this cap cannot prove behavior under distributed load.
4. If Netlify rejects the rule or returns no 429 in that bounded check, investigate
   the deployment configuration rather than increasing traffic.

These rules apply to deployments containing this code. Previously published immutable
deploy URLs can still expose their original functions; restrict unpublished deploy
access where available and account for those URLs when investigating continued usage.

Production remains unprotected by these changes until this code is deployed.
Dashboard traffic totals alone do not prove code-rule enforcement.
