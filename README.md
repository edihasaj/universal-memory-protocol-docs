# Universal Memory Protocol - docs site

Astro + [Starlight](https://starlight.astro.build). Distinctive ember-on-ink
theme (Space Grotesk / Hanken Grotesk / JetBrains Mono).

```bash
pnpm install
pnpm dev       # local dev at http://localhost:4321
pnpm build     # static output → ./dist
pnpm preview   # serve the build
```

## Deploy to Cloudflare Pages

Static output, no adapter needed.

- **Build command:** `pnpm build`
- **Build output directory:** `dist`
- **Root directory:** repository root
- **Node version:** 20+ (set `NODE_VERSION=20` if needed)

Production URL: <https://universalmemoryprotocol.io>.

Content lives in `src/content/docs/`. The full specification, rationale, and
adoption pages are generated from the repo-root `SPEC.md`, `docs/RATIONALE.md`,
and `docs/ADOPTION.md` - keep those as the source of truth.

Public crawl configuration lives in `public/robots.txt`. Keep
`public/sitemap.xml` aligned with the canonical routes in `src/content/docs/`
when adding or removing documentation pages.

## Website analytics

Page views are counted by one self-hosted Umami script, declared once in the
Starlight `head` in `astro.config.mjs`. It loads from `insights.applifyer.com`,
uses the fleet's `insights.js` endpoint, is restricted to production domains by `data-domains`, and carries
`data-do-not-track`, `data-exclude-search`, and `data-exclude-hash`. The only
custom events are Compass conversion clicks on the homepage hero actions and
specification card (`data-umami-event` + `data-umami-event-location`, no event
data). The fleet tracker retains only the five
standard UTM attribution fields and removes other query data and fragments.

The visitor-facing notice is `src/content/docs/privacy.md`, reachable from the
footer (`src/components/Footer.astro`) and listed in `public/sitemap.xml`. Change
the tracker, its attributes, or its domains and you must update that page and the
sitemap entry in the same commit - keep the notice to what the embed actually does.
