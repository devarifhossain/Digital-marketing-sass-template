# Webild MCP Components — Full Analysis

Source analysed: <https://webild-mcp-components.vercel.app/> (bundle inspection, 2026-12-12)
Companion inventories in [`webild-inventory/`](./webild-inventory/):
`library.csv` (800 rows) · `library-by-category.md` · `sections-inventory.md` · `chunk-names.txt`

---

## 1. What this site actually is

Not a marketing site and not a shop. It is an **internal MCP component-library browser / picker**
for AI agents and designers:

- Bare homepage (`Webild Components` title only) = index grid of 6 cards:
  **References · Templates · Sections (156) · Components (31) · Animation · Loaders**
- Every card opens a searchable/grid catalogue of live-rendered blocks.
- Each library item has a live demo, import snippet, props list, deps, perf + mobile flags.
- You tick/select items and click **“Export decisions (n)”** → copies a JSON of your
  selection to the clipboard (fallback: prompt) — that JSON is fed to their MCP/agent
  pipeline to assemble a site from sections + effects + a kit palette.
- Everything is a Vite React SPA: the HTML shell is 1.8 KB; content loads from
  ~1,976 lazy JS chunks. Nothing is SSR’d, which is why view-source shows almost nothing.

## 2. Tech stack (from bundles)

| Layer | Evidence |
|---|---|
| Build | Vite (`/assets/index-*.js`, `__vite__mapDeps`, preload helper), React + React DOM split chunks |
| CSS | **Tailwind CSS v4.2.2** (1.7 MB compiled CSS — utilities for *every* chunk), CSS variables for theming |
| Fonts | Google Fonts: **Geist, Inter Tight, Inter, Playfair Display** |
| Animation | **motion** (340 items), **gsap** (192) + **@gsap/react** (154), ScrollTrigger-style pinned/scrub/sticky (66 pinned, 29 scrub tags) |
| Smooth scroll | **lenis + lenis/react** (direct chunks in the shell) |
| 3D / WebGL | **three** (26), **@react-three/fiber** (19), **@react-three/drei** (11), **ogl** (9) |
| Util deps | clsx + tailwind-merge (136 each — the `cn()` pattern), lucide-react (26), @hugeicons (26+28), embla-carousel-react (3), matter-js (3, throwable/physics stacks), @use-gesture/react (1) |
| Video | Custom autoplay helper: force-muted, `playsinline`, retry ×20 @600 ms, MutationObserver for late videos, touch-start unlock, replay on tab-visible |

CSS keyframes shipped globally: `aurora`, `marquee-horizontal/vertical` (+reverse), `spin`,
`ping`, `pulse`, `bounce`, `pulsate`, `progress`, `fadeInOpacity`, `fadeInTranslate`,
`cell-wave-pulse`, `ray-pulse`, `floating-move-*`. Almost everything else is JS-driven
(motion/gsap), not CSS.

## 3. Information architecture / routes (546 route-like paths found)

| Area | Route | Count |
|---|---|---|
| References (curated external inspo library) | `/references`, `/reference-library/:slug` | dynamic |
| Templates | `/templates`, `/templates/:slug` | **152 leaf routes** (see §5) |
| Sections | `/sections`, `/sections/:type/:variant` | **156 curated variants** (see §4) |
| Components | `/components/backgrounds`, `/components/buttons`, `/components/navbars`, `/components/display/accordion` | **31** claimed on homepage |
| Animation | `/animation`, `/animation/:slug` | **45** leaf routes (see §7) |
| Loaders | `/loaders`, `/loaders/:slug` | **16** |
| Library (MCP catalogue) | `/library`, `/library/item/:id`, `/library/flatness`, `/library/immersive`, `/library-lab`, `/library-render` | **800 items** (see §6) |
| Kit previews | `/<kit>-all`, `/<kit>-preview[/a\|b\|c]`, `/mix/<kit>`, `/<kit>-mix[-v1]` | per kit |
| Showcases | `/showcase/architecture\|bakery\|fitness\|garden\|law-firm\|skincare` | 6 |
| Labs / QA | `/lab`, `/lab/code-model`, `/lab/sky`, `/lab/env/:id`, `/free-lab`, `/object-lab`, `/origami`, `/models`, `/kitqa`, `/palettes`, `/demo/:slug`, `/poc/:slug`, `/antiflat/makro` | internal tooling |

## 4. Sections — the core catalogue

Homepage hard-codes **156 curated section routes**, by type:

| Type | Count | Type | Count |
|---|---:|---|---:|
| Hero | 37 | Pricing | 6 |
| Features | 33 | FAQ | 6 |
| About | 18 | Team | 5 |
| Testimonial | 12 | Metrics | 3 |
| Footer | 11 | Statement | 3 |
| Contact | 10 | Blog | 2 |
| Product | 8 | Menu, Social Proof | 1 + 1 |

Naming pattern is systematic, e.g. Features: `features-bento`, `features-bento-grid-cta`,
`features-sticky-cards`, `features-stacking-cards`, `features-media-carousel`,
`features-video-hotspots`, `features-alternating-split-numbered`, `features-time-of-day`…
Hero: `hero-billboard*` (10 variants), `hero-split*`, `hero-overlay*`, `hero-brand*`,
`hero-video-scroll`, `hero-photo-ring`, `hero-tilted-cards`…
Full curated list is in the route dump (§3) and every variant name in
`webild-inventory/sections-inventory.md`.

**The full variant pool is much larger than the 156 curated routes** — 1,691 non-Page
lazy chunks exist in the bundle. By leading component prefix (component + its preview
`…Page` wrapper removed):

Features 136 · Hero 102 · About 78 · Contact 72 · Navbar 71 · Testimonial 71 ·
Footer 70 · FAQ 63 · Metrics 62 · Pricing 62 · Team 61 · Loader 60 · Statement 42 ·
Gallery 40 · Process 33 · Product 33 · CTA 30 · Blog 28 · Services 21 · SocialProof 18 · Buttons 13

There are 19 `…ListPage` catalogue pages (About, Animation, Backgrounds, Blog, Buttons,
Contact, FAQ, Features, Footer, Hero, Menu, Metrics, Navbars, Pricing, Product,
SocialProof, Statement, Team, Testimonial) and 284 `…Page` preview wrappers — i.e.
*every* variant is individually previewable. `Process`, `Services`, `CTA` and `Gallery`
exist as components but are **not** in the curated 156.

## 5. Templates & Kits

Two layers that are easy to confuse:

### 5a. Kits — 61 named design systems (`/src/templates/<kit>/kit.json`)

alethia, aloft, bendingspoons, brew, buenro, bungee, caden, cobalt, cookingclass, crav,
dennis, designjoy, dockline, dragonfly, drift, elementis, era, esr, facet, fitosauna,
floema, forge, glide, graza, halo, haven, horizon, hydra, jesko, jetex, jettas, joes,
launchfolio, lustre, makro, milk, more, nebula, neutomni, nickho, noho, nudge,
oddritual, oharchitecture, pensatori, pitlane, produx, punchline, resend, riotters,
snellenberg, strand, tengile, terminal, thewatch, toasted, two300, vectura, velorn,
weeby, zenith.

Each kit is previewed at `/templates/<kit>`, `/<kit>-all` (all sections in that kit),
often `/<kit>-preview/a|b|c` and `/mix/<kit>` / `/<kit>-mix-v1` (remix of two kits).

### 5b. Industry templates — 34 (`title → kit` mapping in the bundle)

| Template | Kit | Template | Kit |
|---|---|---|---|
| Burger Restaurant | crav | AI Company | drift |
| Brunch Cafe | toasted | Real Estate Broker | dragonfly |
| Specialty Coffee Shop | joes | Medical Clinic | alethia |
| Craft Soda Brand / Prebiotic Soda | brew / weeby | Financial Planning | glide |
| Matcha Cafe | more | Accounting Software | cobalt |
| Plumber | makro | Management Consulting | strand |
| Roofing Contractor | hydra | Law Firm | jetex |
| Cleaning Company | nudge | Web Design Agency | resend |
| Photography Studio | bungee | SaaS Product | velorn |
| Gym | nickho | Solar Installer | nebula |
| Designer Portfolio | launchfolio | Watch Maison | thewatch |
| Seaside Hotel | era | Fine Jewellery | lustre |
| Construction Company | terminal | Day Spa | halo |
| Logistics Company | dockline | Supplements Brand | facet |
| Property Developer | zenith | Sports Car Brand | two300 |
| Music Artist / Pro Athlete | jettas | Racing Driver | pitlane |

### 5c. What a `kit.json` contains (sampled: *zenith*)

```
title, description            → "Real estate kit with a live 3D property hero…"
fitFor                        → industries the kit suits (prose)
photoAppetite                 → low | medium | high
colourRoles {--background:{l:[.93,1],c:[0,.03]}, --foreground, --card, --primary,
             --secondary, --muted, --accent, --deep, --border, --ring …}  (OKLCH-ish l/c ranges)
pairs [{text:--foreground, on:--background}, …]   → enforced contrast pairs
accent [{var:--accent, on:--accent-foreground}]
sceneProp                     → e.g. HeroSkylineStage.variant (8 hero scenes, each w/ paired palette)
palettes [{name, mode:light|dark, scene, vars:{--background:#faf8f5, --foreground:#1a1a1a, …},
           fonts:{heading, body}, …}] ×16 in zenith
editorPalettes                → extra palettes only shown in their editor
presets [{key, palette, category, title, fonts:{heading,body}, component, button/card styleOptions}]
styleOptions {button, card, pattern, brand, role}
sections […]                  → ordered section list for the template
footer
```

Palette helpers: `#rgb→#rrggbb` normalisation, relative luminance (sRGB) to auto-pick
`dark` mode when background luminance < 0.18, and a var-mapping layer
(`--popover ← --card`, `--input ← --muted`, …). **This CSS-variable palette system is
the single most reusable idea here** — one DOM, 16 looks per kit.

## 6. The MCP Library — 800 catalogued items (`libraryData`)

Every item: `id, name, kind, category, roles[], tags[], description, usage (import path),
props, deps[], perf, mobileOk, source, licence, verdict + verdictReason, excluded (+reason),
file, thumb (/library-thumbs/<id>.jpg), renderStatus, use, lines, title`.

| Dimension | Breakdown |
|---|---|
| kind | effect 461 · scene 194 · component 145 |
| source | effects 220 · osmo 211 · react-bits 203 · webild 95 · kit 71 |
| verdict | keep 561 · maybe 182 · drop 57 |
| perf | low 513 · medium 156 · high 131 |
| renderStatus | ok 578 · blank 165 · error 44 |
| licence | partnership 414 · “Webild original” 383 · own 3 |
| use | adapt 705 · as-is 22 |
| excluded | **619 excluded** (duplicates/rejected, e.g. “Duplicate of fx-appear-on-scroll”), 178 live |
| mobileOk | true 783 · false 17 |

Top categories: text 74 · backgrounds 63 · scroll 61 · scenes 60 · components 48 ·
3d-css 42 · hover 41 · animations 38 · micro 35 · loader 32 · gallery 24 · navigation 22 ·
sliders 22 · cursor 21 · sections 20 · mask 16 · image 16 · buttons 15 · page-transitions 15 ·
video 14 · loaders 12 · utilities 12 · gimmicks 11 · navbar 10 · dropdowns 9 · marquee 6 ·
parallax 5 · filters 4 · forms 4.

Top roles (where a block is meant to be used): hero 253 · gallery 148 · any 127 ·
features 119 · about 100 · cta 81 · background 69 · nav 63 · product 49 · statement 48 ·
loader 41 · transition 40 · footer 29 · team 21 · pricing 19 · process 17 · contact 20 ·
testimonials 16 · portfolio 14 · faq 7 · metrics 6 · services 11.

Top tags (animation vocabulary): scroll 74 · 3d 67 · pinned 66 · webgl 49 · sticky 47 ·
hover 45 · cursor 41 · cards 39 · marquee 27 · parallax 27 · gsap 26 · scrub 29 · stack 24 ·
counter 22 · loop 21 · clip-path 21 · wipe 20 · video 19 · draggable 19 · flip 18 · stagger 15 ·
blur 16 · pixel 16 · carousel 16 · magnetic 15 · glow 14 · gradient 14 · tilt 14.

Example item (first in catalogue):

> **AnimatedContent** (`rb-animated-content`, effect/animations, react-bits, partnership, keep)
> “Wrapper that slides, blurs or tilts its children into view on scroll, with optional
> stagger for grids.” Usage: `import AnimatedContent from "@/components/library/reactbits/animations/AnimatedContent"`.
> Deps: gsap · perf: low · mobileOk · 249 lines. Excluded as duplicate of the Webild-original
> `fx-appear-on-scroll` — the catalogue deliberately keeps near-duplicates flagged, not deleted.

Full 800-row table (name, description, deps, perf, verdict, file path, thumb):
[`webild-inventory/library.csv`](./webild-inventory/library.csv), grouped version in
[`library-by-category.md`](./webild-inventory/library-by-category.md).

## 7. Animation system

`/animation` index + 45 live routes:
appear-on-scroll, arched-scrolling-text, bending-line-grid, card-edge-glow,
card-shuffle-loop, card-wheel-slider, confetti-burst, cursor-label, cursor-photo-trail,
cursor-spinning-photos, curved-band-section, curved-edge-image, dissolving-dot-image,
endless-image-wall, expanding-panel-slider, hero-zoom-card, horizontal-scroll-section,
image-scroll-parallax, lanyard-badge, letter-color-wave, letter-spotlight-card,
logo-grid-swap, morphing-particle-words, photo-tunnel-on-scroll, pixel-reveal,
project-rows-preview, scroll-paced-video, shape-mask-zoom, slide-over-sections,
smooth-cursor-line, spinning-photo-ring, spiral-card-column, spreading-card-stack,
sticky-media-steps, swipe-card-deck, text-color-fill-on-scroll, throwable-photo-stack,
throwable-tag-pile, tilted-card-slideshow, velocity-text-rows, warping-video-player,
weight-shifting-heading, window-zoom-reveal, word-by-word-reveal, word-swap-headline.

Patterns that recur across the 800 items (the house animation vocabulary):

- **Scroll-driven**: appear/fade-unblur wrappers, pinned sections, sticky stacks,
  scrubbed parallax, clip-path wipes, horizontal-scroll sections, text-fill-on-scroll,
  photo-tunnel, slide-over-sections. One shared reveal primitive reused everywhere.
- **Type animation**: word-by-word reveal, char stagger, weight-shifting headings,
  velocity/skew rows, marquee bands, arched scrolling text, morphing particle words.
- **Cursor layer**: custom cursor label, photo trail, spinning photos, smooth trailing
  line, magnetic buttons (15), glare-hover.
- **Cards/media**: shuffle loop, wheel slider, spreading stack, spiral column, tilted
  slideshow, coverflow, throwable stacks (matter-js physics), expanding panels.
- **3D/WebGL scenes**: 194 `scene` items — hero skylines/stages picked by
  `sceneProp.variant`, particle fields, contour/aurora/gradient backgrounds (ogl/three).
- **Micro**: confetti burst, lanyard badge, pixel reveal, dissolving dot image,
  card edge glow/shine, letter spotlight.
- **Page/section transitions**: page-transitions 15 + transitions 8 + loader-family
  (16 routed loaders: circle, columns, counter, cube, curve, letters, percent,
  pixel-wipe, pixels, progress, shutter, spinner, stack-expand, swirl, tiles, words).
- **Performance discipline is metadata, not vibes**: every item carries `perf`
  (low/med/high), `mobileOk`, `lines`, and a human `verdictReason`. 513/800 are “low”.

## 8. Components (non-section primitives)

- **Backgrounds (11)**: aurora, column-wave, corner-glow, floating-gradient, gradient-bars,
  grid-lines, horizon-glow, light-rays-center, light-rays-corner, noise, noise-gradient.
- **Buttons (12)**: arrow, bounce, bubble, circle-arrow, elastic, expand, flip, magnetic,
  shift, stagger, text-link, selector-button (+ char-stagger variant in chunks).
- **Navbars (10)**: centered, centered-overlay, dropdown, floating, floating-logo,
  fullscreen, fullscreen-static, inline, links-static, store.
- **Display**: accordion. **Loaders**: 16 above. Plus in the 800: cursor 21, hover 41,
  sliders 22, dropdowns 9, forms 4, marquee 6, gallery 24, video 14, mask 16, image 16.

## 9. Site features worth stealing

1. **Live catalogue, not screenshots** — each block renders for real (with a
   `renderStatus` audit: 44 items are flagged “error”, 165 “blank” — they know their debt).
2. **MCP-ready metadata** — import path (`@/components/library/…`), props signature,
   deps, licence, verdict, duplicate-of pointer for every block. An agent can assemble
   a page from this JSON alone.
3. **Export decisions** — selection → clipboard JSON (the human-in-the-loop step).
4. **Kit palette engine** — CSS-variable themes + contrast pairs + per-scene palettes +
   font presets; one component tree, many skins, light/dark by luminance.
5. **Flatness/immersive audits** — `/library/flatness`, `/library/immersive` shortlists
   (anti-generic-UI curation).
6. **Labs** — code-model, sky/env creator, origami canvas, 3D model stage, kit QA.
7. **Showcases** — 6 finished vertical demos (architecture, bakery, fitness, garden,
   law-firm, skincare) proving the blocks compose.

## 10. Reusing this for Dimon (your Gatsby clone)

Your current Dimon stack: Gatsby 5 + React 18, Swiper, react-countup, react-modal-video,
22 hand-written components (`src/components`: NavOne/Two, Banner, Features, Faq, Pricing,
Testimonial, News, Footer, …). Theirs: Vite + Tailwind v4 + motion/gsap + three.

Recommended adoption order (no code copied — licences: 414 items are “partnership”,
383 are Webild originals; rebuild equivalents instead):

1. **Section-variant taxonomy** — adopt their naming/counts as your build checklist:
   Hero 37 / Features 33 / About 18 / Testimonial 12 / Footer 11 / Contact 10 / Product 8 /
   FAQ 6 / Pricing 6 / Team 5 is a sane target matrix for Dimon pages.
2. **Kit palette system** — port the CSS-var token set
   (`--background/--foreground/--card/--primary/--secondary/--muted/--accent/--deep/--border/--ring`
   + `--popover/--input` mapping) and light/dark-by-luminance rule; pair with contrast pairs.
3. **Library metadata schema** — keep a `library.csv`-style registry for Dimon blocks
   (kind/category/roles/tags/deps/perf/mobileOk/verdict) so blocks stay composable.
4. **Animation primitives first** — one appear-on-scroll wrapper, marquee, magnetic button,
   sticky-stack cards, text-fill-on-scroll (all “low perf, mobileOk” in their data);
   add lenis smooth-scroll + gsap ScrollTrigger, defer three/WebGL scenes.
5. **Catalogue page** — a `/library`-style internal page with live previews + export-json
   is cheap in Gatsby (one page listing your components) and gives you the same workflow.

## 11. Caveats

- Counts come from the production bundles on the analysis date; the site is a moving
  internal tool (e.g. homepage counts for References/Templates/Animation are computed
  at runtime, Sections/Components are hard-coded 156/31).
- 619 of 800 catalogue entries are *excluded* duplicates — the live, non-excluded core
  is 178 items. Chunk-name counts (1,691) include per-kit duplicates of the same block.
- Descriptions/names quoted here are catalogue metadata; no component source was copied
  into this repo.
