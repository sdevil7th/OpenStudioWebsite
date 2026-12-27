# OpenStudio web and mobile launch plan

**Development · 27 December 2026.** The local W0 checks and W1 entry points are implemented behind a build flag. [Work log](studio-work-log.md). Keep [openstudio.org.in](https://openstudio.org.in) and its current website on Netlify. Preserve Studio Paper styling, performance and the updater contracts in the [README](../README.md) and [release instructions](../RELEASE_SYNC.md). No deployment, DNS change, account enrollment or product availability is implied.

The application plan is in `OpenStudio/docs/platform/README.md` on the matching `codex/web-mobile-platform` branch. This website branch starts at `codex/december-studio-guides` commit `884e955`. Reconcile any later guide edits from that parent before editing the same pages. Coordinate through versioned links and an approved release checklist. The website must keep building without a sibling application checkout.

## Hosting decision

| Address | Responsibility | Implementation |
|---|---|---|
| `openstudio.org.in` | Marketing, help, community landing page, policies, support, appcasts and installer links | Current website and Netlify configuration. Keep all canonical routes and redirects. |
| `studio.openstudio.org.in` | Installable editor for browsers, iPhone and iPad. Also a fallback on Android. | Stable isolated origin built by the app repository. Use a static free host with separate capacity. Keep this hostname through host changes so browser storage stays reachable. |
| `community.openstudio.org.in` | Artist pages, public links and optional capped social UI | Separate static bundle from the app repository. Keep untrusted content and embeds out of Studio. The existing `/community` website route remains a landing page. |
| API and token endpoints | Optional limited metadata and explicitly authorized credential renewal | App repository. No proxy for recordings, playback or model downloads. Keep API failures independent from the homepage and app shell. |

**Why isolate the editor?** Netlify [can set the required headers](https://docs.netlify.com/manage/routing/headers/). The issue is shared capacity. On the current [credit-based Free plan](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/credit-based-pricing-plans/) the team has a hard limit of 300 monthly credits. [Credit accounting](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/how-credits-work/) lists 15 per successful production deployment, 20 per GB and 2 per 10,000 requests. The whole team's sites can pause together. An illustrative 4 deployments plus 10 GB and 200,000 requests use 60 + 200 + 40 = 300 credits before any additional services. A paused website would affect installed clients checking for updates. The actual account plan and remaining budget were not accessed. Confirm whether it uses legacy or credit pricing before launch.

**Recommended pilot.** Keep the main site where it is. Put just the new static app on [Cloudflare Pages Free](https://developers.cloudflare.com/pages/functions/pricing/) with no functions intercepting static requests. Observe the [file, build and asset limits](https://developers.cloudflare.com/pages/platform/limits/). Use a free testing URL for disposable synthetic projects. Register the final [custom subdomain in Pages](https://developers.cloudflare.com/pages/configuration/custom-domains/) first, then set only the dedicated CNAME at the current DNS provider. Check name availability, existing records, TLS issuance and rollback first. The apex, existing nameservers, mail and update URLs stay unchanged. A Netlify deployment remains viable if verified independent free capacity protects existing endpoints. Any new provider must have a hard limit and no metered fallback.

## Work packages

| Order | Website changes | Evidence before enabling |
|---|---|---|
| W0 · baseline | Inventory every existing appcast, JSON and download URL, current redirects, cache headers, 404 responses, desktop and mobile menus. Keep [release synchronization](../RELEASE_SYNC.md) intact. | Save a response snapshot from an approved deployed version. Check data, target URLs and hashes as well as status codes. No production toggle. |
| W1 · navigation | Add a typed, validated HTTPS Studio destination to [site constants](../src/constants/site.ts). Add a normal external **Open Studio** link in [header](../src/components/layout/SiteHeader.tsx), [home](../src/pages/HomePage.tsx) and [download](../src/pages/DownloadPage.tsx). Keep desktop download primary for supported desktops. | Compile-time off by default. Show it only after the app compatibility gate. Existing routes, download metadata and rendering work if the app is unavailable. Never use the illustrative DAW preview as the editor. |
| W2 · device guides | Use [guide conventions](../src/features/docs/README.md) and a verified app commit. Cover Safari → Share → Add to Home Screen on iPhone and iPad, Android Play installation on phones and tablets, browser audio permission, local recovery, shared project limits, storage setup and export. | Verify each instruction on physical devices. Distinguish an installed web app from an App Store download. Show Android store links only after release. Include practical fallback steps for suspended sync or unavailable live monitoring. |
| W3 · policies and support | Update [legal content](../src/data/legal.ts), storage instructions, account deletion, moderation and support paths before collecting data. Explain local-only use, the optional token service, provider access, revocation, retention, working offline and external listening links. | Confirm a listener cannot access a private session. Test report and deletion routes logged out and during an API outage. Keep external escalation instructions available. |
| W4 · public launch | Update the existing [community page](../src/pages/CommunityPage.tsx) with a curated example and a link to the separate experience after moderation approval. Add new website routes only where needed. | Check mobile navigation, keyboard order, accessible names, touch spacing, dark and light presentation where supported, reduced motion and no new eager animation or editor downloads. |

For a new website route, change [canonical paths](../src/constants/routes.ts), [client routing](../src/App.tsx), [prerendering](../src/prerender.tsx), route metadata and [Netlify rules](../netlify.toml) together. Preserve old aliases and real HTTP 404 plus noindex on unknown pages. Keep the existing [source structure](source-structure.md), type checks, Tailwind conventions, published branding and lazy routes. Do not import the app's React build, runtime or audio assets into this site.

The [private test guide](studio-preview.md) covers device checks, backup and recovery, local release kits and rollback. Keep it outside the public guide catalog while the editor and creator workflows are in development.

## Verify the optional Studio entry

The only enabled value is the literal string `true` for `VITE_STUDIO_ENABLED`. The destination is fixed at `https://studio.openstudio.org.in/`. The website never loads editor code, checks its availability, or forwards page parameters. Visitors follow a regular link with no referrer. Existing Netlify routing and download endpoints remain independent. There is no local `/studio` route.

For an isolated local build with access to the normal release inputs, run these checks from the website root. Keep the flag consistent across the client build, prerendering and tests. The examples use POSIX shell syntax.

```sh
VITE_STUDIO_ENABLED=true npm run build
VITE_STUDIO_ENABLED=true node --test --test-concurrency=1 test/studio-entry.test.mjs test/download-routing.test.mjs test/github-release-browser.test.mjs test/docs-navigation-browser.test.mjs
VITE_STUDIO_ENABLED=false npm run build
VITE_STUDIO_ENABLED=false npm test
npm run lint
```

Keep the public build disabled until the editor origin, installation and recovery workflows pass their release gates. Roll back by disabling the flag and rebuilding with the validated current appcasts and manifests. This removes entry links while leaving local editor projects at their own origin. Do not replace the editor with a redirect.

## Isolation and rollout checks

- Configure [static response headers](https://developers.cloudflare.com/pages/configuration/headers/) on the **editor origin only**. Require HTTPS. Verify COOP `same-origin` and COEP `require-corp`, actual [cross-origin isolation](https://developer.mozilla.org/en-US/docs/Web/API/Window/crossOriginIsolated), correct WASM MIME type, microphone permissions, CSP, worker loading, CORS and authorized model fetches. Check full-page OAuth return and installed mode. Keep public embeds outside this boundary.
- Scope the editor service worker to its origin. Fingerprint immutable assets, revalidate shell HTML and worker scripts. Activate a new build only after the current take is sealed and the user has a recoverable checkpoint. Test rollback with a previous app build and preserve existing OPFS and IndexedDB data. No broad cache clearing, storage reset or recording data in analytics. Never prompt users to uninstall as routine recovery.
- For implementation changes run `npm run build`, `npm run lint` and `npm test` against the actual release inputs in this repository. Confirm `npm run typecheck`, prerendered routes, compatibility redirects, [mobile performance](../README.md), Playwright coverage, asset loading and canonical URLs. Exercise the existing manifest, appcast and download families from the README before and after any activation. Preserve exact metadata for already shipped clients.
- Roll out in this order. Verify stable editor origin with invited users, enable guides, enable approved links, then expand community access. If Studio breaks, restore the previous application assets at the same origin, disable the website entry separately and keep a recovery/export path for existing local projects. A website rollback must never roll back published release metadata. Do not redirect Studio traffic onto the updater site during an outage.
- There is no authorization in this document to change DNS or spend money. Use existing domain renewal arrangements. Keep all new hosting free with bounded load, and defer activation if compatible capacity is unavailable.
