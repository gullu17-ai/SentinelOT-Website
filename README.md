# SentinelOT public website

Next.js App Router, TypeScript and Tailwind CSS. The Product Studio redesign (15 November 2026) has separate Home, Product, Research and About pages. Static content with native Next.js deployment on Vercel; no database or monitoring APIs. The operational Flask project is not imported, started or connected to this website.

## Run locally

Dependencies are already installed on this computer:

```sh
cd "$HOME/Desktop/SentinelOT Website"
./start-website.sh
```

Open http://localhost:3000 . For a fresh installation, use Node.js 20.9+ and pnpm:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Build and verify

```sh
node node_modules/typescript/bin/tsc --noEmit
node node_modules/next/dist/bin/next build
python3 scripts/verify-export.py
python3 -m http.server 3001 --bind 127.0.0.1 --directory out
```

The deployable static files are in `out/`. The verification helper checks internal links, anchor targets, image/script/style paths, page metadata, landmarks and the sitemap. It uses only Python's standard library.

After replacing any `public/media/*-current.jpg` screenshot, regenerate its responsive WebP copies (640, 960 and 1280 px), which the pages serve through `srcSet`. This needs Pillow:

```sh
python3 scripts/make-screenshot-variants.py
```

After a production deploy that changes page content, tell Bing and the other IndexNow engines. The script checks that the key file in `public/` is live first; `--dry-run` lists the URLs without submitting:

```sh
node scripts/indexnow.mjs
```

## Pages and public content

- `/`: centered hero with a research-prototype badge, the dashboard gallery directly beneath it, protocol chips, local-by-design principles, capability cards, the network animation in its own section, application tiles and a lab/planned status checklist.
- `/product/`: key-facts intro, sticky section menu, screenshot tabs and original-resolution expansion, capabilities, protocol scope, architecture, optional 3D hardware concept, planned demo sequence, use cases and FAQ.
- `/research/`: public-dataset intro panel, development status with the lab/planned checklist, approach cards, known limitations and a roadmap timeline.
- `/about/`: team-at-a-glance intro, mission, team cards with initials (no portraits) and direct email contact links.
- `/downloads/sentinelot-product-brief.pdf`: two-page customer/investor brief.

Public-facing roles and email mappings were approved by the user. The website lists three team members: Abdullah and Usman are primary contacts; Momin is an additional contact. There is no contact form or backend.

How it works uses the HMI, managed switch, PLC and Raspberry Pi case images from the existing FYP poster. The diagram shows a proposed physical setup, with copied capture traffic and separate management access. The current lab remains virtual; target-hardware deployment is planned. Image provenance is recorded in the asset register.

## Mobile layouts and browser verification

Gallery tabs are wrapping pill buttons with 44px touch targets. On small screens, tapping the screenshot (or Expand screenshot) opens the original-resolution view. Screenshot inspection keeps its Close control above a separately scrollable image. Short landscape menus scroll within the available viewport; dynamic viewport sizes have conventional viewport fallbacks. Page zoom remains enabled.

All four pages were checked in the in-app browser at 320px, 390px, 768px and 844px landscape, without horizontal document overflow. Menu and dialog behavior was also checked at 568 × 320. Desktop and mobile screenshots were reviewed. Actual Safari/iPhone and Android Chrome hardware verification is still pending; these checks do not establish universal browser compatibility. See `docs/VERIFICATION.md`.

The December 2026 design refinement was reviewed in headless Chromium screenshots at 1440px and 390px for all four pages (plus 820px for Home), and the exported site was measured for horizontal overflow at 320px, 390px, 820px and 1440px on all four pages with none found. Interactive behaviour (menus, dialog, sticky section menu, 3D viewer) was not re-tested by hand in that pass.

## Homepage pointer effects

Fine-pointer desktops use a small SVG teal-dot/lime-ring cursor, retaining the native pointer for links and buttons. The headline types one character at a time at 65ms intervals after a 300ms lead-in, with a caret that disappears after completion. Its full accessible heading remains available, and the static exported text remains readable without JavaScript. A decorative field of up to 1,800 short dashes uses a softly breathing, irregular rainbow ring. Particles flow with spring motion, drift and curl, follow the pointer gradually, and settle back into the surrounding field. There is no separate cursor-attached particle halo. Pause background freezes the scene. Canvas painting is capped at 30fps, pauses offscreen or while hidden, and caps pixel ratio at 1.5. Coarse pointers and reduced-motion settings receive the complete static headline with no decorative canvas or custom cursor. No interaction library was added.

## Homepage network animation

The homepage includes, in its own “How it sits on your network” section, an illustrative HMI/switch/PLC network with a mirrored-traffic branch to SentinelOT. It reuses the poster equipment images and explicitly labels the flow as illustrative, not live monitoring. Small CSS signal traces animate without a rendering library, video or monitoring API. Pause/Play is keyboard accessible. Reduced-motion preferences disable the animation, and visibility observers pause it offscreen or while the document is hidden.

## Design system

`app/globals.css` starts with design tokens in `:root`: colour (ink, teal, lime, surfaces, lines, on-dark text), a type scale with a 12px minimum, tracking and radius values. Use the tokens instead of new hex values or pixel font sizes. IBM Plex Sans and Mono load through `next/font/local` from `app/fonts/` in `app/layout.tsx`; the CSS reads them through `--sans` and `--mono`. Icons are inline SVG components in `components/Icons.tsx`, sharing one 1.7px stroke style; arrows nudge on hover. Text colours meet WCAG AA contrast on their backgrounds. The lab/planned checklist (`components/StatusPanel.tsx`) restates the Research roadmap from `projectStatus` in `lib/content.ts`; keep both in step.

## Hardware and motion

A static illustrative board is shown first. Clicking Explore in 3D loads the existing Three.js concept. Mouse, touch and keyboard support turning, zooming, flipping and resetting. Auto-rotation starts paused; user controls include Pause and Static view. Rendering runs during interaction or requested rotation and pauses offscreen or when the browser tab is hidden. Pixel ratio is capped at 1.25.

This is a Raspberry Pi-inspired concept, not exact CAD or built hardware. If WebGL is unavailable, the static illustration remains. The local preview browser could not create a WebGL context, so successful rotation needs verification in a capable browser.

CSS uses short opacity/transform transitions with no ongoing decorative animation. Reduced-motion preferences remove transitions and entrance animation.

## Product brief

The ready-to-download PDF is included under `public/downloads/`. Its editable generation source is `scripts/generate-brief.py`. It uses the site's design system (see `DESIGN.md`): the Geist fonts are instanced from `app/fonts/` at build time, and the page shows the genuine Overview capture. Regeneration requires Python with ReportLab, fontTools and brotli:

```sh
python3 -m venv .venv-brief && .venv-brief/bin/pip install reportlab fonttools brotli
.venv-brief/bin/python scripts/generate-brief.py
```

Its copy mirrors `lib/content.ts`; update both together.

## Remaining media and production configuration

See `docs/ASSET-AND-EVIDENCE-REGISTER.md`. Still needed: a verified demo MP4, poster and reviewed captions/transcript. Team portraits are optional. All five product views now have genuine captures taken from the running dashboard on 15 November 2026, including Vulnerabilities. They show retained lab data with the Data Stale indicator preserved; this is not fresh traffic validation. Capture sources and file hashes are recorded in `docs/SCREENSHOT-CAPTURES-2026-11-15.md`.

`lib/content.ts` contains the optional `demoMedia` configuration. Enable it only after supplying all four media/transcript inputs. The player supports native playback controls, captions and transcript; no video is currently advertised as available.

The confirmed public origin is `https://www.sentinelot.site` (the bare `sentinelot.site` redirects to it). The project's `https://sentinel-ot-website.vercel.app` address redirects permanently to the custom domain in the hosted build. A duplicate Vercel project that served `sentinel-ot-website-test.vercel.app` was deleted on 15 December 2026. Canonical URLs, social previews, structured data, project facts and the sitemap use that origin by default. Override `NEXT_PUBLIC_SITE_URL` only when moving to another confirmed domain. Production pages allow indexing; Vercel previews, development and explicit `SENTINELOT_NOINDEX=1` opt out. `robots.txt` is generated by `app/robots.ts`: public production allows all crawling and lists the sitemap, while previews and development disallow everything.

## Notes

- `docs/DESIGN.md`: approved visual direction.
- `docs/REDESIGN-REVIEW.md`: original-site assessment and redesign decisions.
- `docs/VERIFICATION.md`: checks and limitations.
- The upgraded circuit monogram is reproduced from the existing FYP poster's vector source; historical dashboard screenshots preserve their original branding.
- All work stays local. Do not push or publish until explicitly requested by the user.

## Vercel and optional static preview

The default build retains native Next.js deployment for Vercel. To refresh the local static preview, run `SENTINELOT_STATIC_EXPORT=1 node node_modules/next/dist/bin/next build --webpack`, followed by `python3 scripts/verify-export.py`. The default build can be checked with `node node_modules/next/dist/bin/next build --webpack`. Former page URLs redirect to the corresponding Product, Research or About sections.

## Search and AI discovery

The four public pages include canonical/social metadata and JSON-LD for the research team, website, software and individual pages. Product FAQs use the same source for visible answers and FAQ structured data. `/llms.txt` provides an optional plain-text project summary; it is not a ranking requirement or a promise of AI citations. The product remains described as a research prototype.

Run `node scripts/verify-indexing.cjs`, build the optional static export, then run `python3 scripts/verify-export.py`. These checks cover production/preview indexing policy, canonical origin, structured data, FAQ agreement, sitemap and robots.txt. Search Console and Bing Webmaster ownership verification and sitemap submission require the owner's accounts; see `docs/SEARCH-DISCOVERY.md`. No search-volume, ranking or AI-visibility measurements are claimed.

## Framework security maintenance

Next.js is pinned to `16.4.6`, including the November 2026 security fixes, with matching compiler packages recorded in `pnpm-lock.yaml`. Use a frozen-lockfile install for deployment and rerun the production dependency audit after updates. The public website remains separate from the Flask monitoring project.
