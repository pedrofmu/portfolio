# Design system: ink on paper

pedrofm.dev looks like a **sumi-e ink painting on washi paper**: warm paper,
grey-green ink washes and mist, one pine-green accent. Hand-made marks (brush
strokes, a square seal, slightly tilted paper slips) take the place of
generic UI chrome. It should read as calm, crafted and specific. It should
never read as a SaaS template.

The hero (`src/components/Hero.tsx` + `src/components/HeroBackground.tsx`) is
the reference implementation. When in doubt, match it.

## Principles

1. **Paper, not screens.** Surfaces are sheets of paper: warm cream, almost
   square corners, a hairline edge and a long soft shadow when they lift. No
   glassmorphism, no backdrop blur, no pure white panels, no gradient washes.
2. **Ink, not colour.** Everything besides the accent is ink: charcoal text,
   grey-green washes. The brand green is the only colour, and it is used for
   action and emphasis, not decoration. The one exception is the hero
   painting, which is in muted warm gouache (see below); nothing else
   borrows its colours.
3. **One memorable thing per view.** The Barranc del Cinc painting is the
   hero's moment.
   Other sections stay quiet: one accent at most (a seal, a brush stroke, a
   tilted print, the contact ridge).
4. **Hand-made over generic.** If an icon or mark is needed, draw it as a
   brush stroke (uneven length, slightly curved, round caps) rather than a
   perfectly geometric glyph.
5. **Less copy.** Remove noise instead of styling it. No eyebrow labels above
   headings, no meta strings joined with middle dots, no trust-badge rows.

## Tokens

Defined in `src/app/globals.css` (`@theme`). Use the Tailwind names and never
hard-code a new colour without adding it here first.

### Colour

| Role | Token / value | Use |
|---|---|---|
| Paper | `cream` / `paper` `#FBF8F2` | Page, hero and section background |
| Washi | `washi` `#F5F0E6` | Section background (warm, slightly deeper paper) |
| Mist | `mist` `#EEF1EC` | Section background (grey-green, the landscape's mist) |
| Sheet | `#FFFDF8` | Talk-page "white" sections, cards, quote sheets, print borders |
| Footer paper | `#F3EDE1` | Footer only |
| Ink | `charcoal` `#24312C`, headings `#171915` / `ink` `#16150F` | Text |
| Soft ink | `ink-soft` `#5C5850`, `#4F5852` | Body copy on paper |
| Muted | `muted` `#7B766B`, `#6B746E` | Secondary text |
| Accent | `brand` = `green` `#0F7263` | Buttons, links, seals, emphasis |
| Accent dark | `brand-dark` = `green-dark` `#0A5548` | Hover |
| Accent tints | `green-light` `#D4E7E0`, `green-wash` `#EEF4F0`, seal fill `#E3EEE7` | Quiet fills |
| Paper edge | `line` `#E4E1D8`, slip border `#D6CFBF`, control border `#CBC4B4` | Borders |
| Focus | `#3F9C8A` | `:focus-visible` outline (3px, offset 4px) |

Landscape ink (far → near): `#7D8C87`, `#5F6F69`, `#3D4B45`, `#1F2A26`.
Brush marks: `#26312C` at ~0.8 opacity.

There is **one green**. Don't reintroduce `#1E6B4B` or any other green, and
don't add a second accent colour (no vermilion, no gold).

### Type

- **Display:** Bricolage Grotesque (`font-display`): headings, logo. Bold,
  tight tracking (`-0.035em` to `-0.052em` on large sizes), `text-balance`.
- **Body:** Instrument Sans (`font-body`): everything else, `text-pretty`,
  line-height 1.58–1.72, lines under ~70ch.
- Sentence case everywhere. **No all-caps labels and no tracked-out
  eyebrows.** A small label is 13.5–15px semibold in sentence case.
- The only highlighted phrase on the page is the hero's brush-underlined
  "por personas" in "Software certificado por personas" (the positioning:
  software anyone can build with AI, checked and looked after by a person).
  Keep it short enough to fit on one line at 360px: the brush underline
  spans the phrase's box, so a highlight that wraps gets a stroke wider than
  its text. Don't add more single-word colour/italic accents to headings.

### Shape and depth

| Element | Radius |
|---|---|
| Paper slips (cards, menus, quote sheets) | `rounded-[6px]`–`rounded-md` (8px) |
| Image cards | `rounded-lg` (10px) |
| Primary/secondary buttons | `rounded-[13px]` (`rounded-[11px]` in compact bars) |
| Icon buttons (menu, carousel arrows) | `rounded-[10px]`–`rounded-[12px]` |
| Seal | `rounded-[5px]` |

Don't use `rounded-full` on buttons or icon buttons. Dots and tiny markers
may stay round.

Shadow: `shadow-soft` = hairline edge `0 1px 0 rgba(36,49,44,.05)` + long
drop `0 26px 40px -26px rgba(31,42,38,.45)`. It is the only card shadow. A
resting sheet may use only the hairline.

Paper slips may tilt slightly (`-1.2deg` to `+0.8deg`), alternating, and
straighten on hover (`hover:[rotate:0deg]`, a lift of `-translate-y-1`).

## Components and patterns

Reuse these before inventing new ones.

- **Section shell:** `Section` / `SectionHeading` / `containerClass` in
  `src/components/ui.tsx`. Each home section sets a `tone` so that two
  neighbours never share a background and the reader can tell where one
  ends: `washi`, `paper` and `mist` rotate in that order after the hero
  (Servicios washi, Casos paper, Opiniones mist, De qué me encargo washi,
  Sobre mí paper, Donde me has visto mist), then the green Contacto and the
  footer paper. «Donde me has visto» is not in the nav (the menu holds the
  other sections plus «Blog»). Every toned section starts with a top `border-line`
  hairline. A new section takes the next tone in the rotation. A fill
  inside a toned section is a lighter paper laid on it (`paper` on `washi`;
  `#FFFDF8` sheets on `mist`, as in Opiniones), never the cool
  `green-wash` band, which clashes with washi and disappears on mist. Talk pages still
  alternate `paper` and `white` (= sheet `#FFFDF8`).
- **Buttons:** primary = `bg-brand text-cream rounded-[13px] px-7 py-[15px]
  font-bold` with a `shadow-[0_12px_30px_rgba(15,114,99,0.2)]` and the
  `ink-button` class (`globals.css`): on hover or keyboard focus a drop of
  darker ink (`--ink`, default `brand-dark`) spreads from the centre and
  fills the button (`scale`, ~600ms, no bounce); on leaving it fades out. On
  press it gives way (`scale: 0.97`). No lift. Every primary uses it (hero,
  TopBar, mobile menu, 404, talk pages). On green, the cream email button in
  Contacto takes `ink-button-plain` instead: no ink and no colour change
  (green ink would melt it into the section), only the arrow swap and the
  press.
  The full-size primaries (hero, Contacto email, 404, talk pages) wrap their
  text in `InkButtonLabel` for the arrow swap: at rest a brush arrow sits
  right of the text; on hover or focus a second one slides in from the left,
  the text shifts 12px right and the first leaves through the edge
  (`transform`, 600ms, no bounce). Only with a mouse: on touch screens there
  are no arrows, except on the hero's «Cuéntame tu caso» (`touchArrow`),
  which keeps the resting arrow, still, beside its text. Not in the compact TopBar and mobile-menu buttons (no
  room). It needs at least 26px of side padding.
  Secondary = `border border-[#CBC4B4] bg-cream/70` with brand on hover and
  `active:scale-[0.97]`, no lift. On green backgrounds, invert: cream fill,
  or a cream outline at 55% opacity. Icon buttons (☰, carousel arrows) give
  way a little more on press (`active:scale-[0.94]`).
- **Text links:** `text-green font-semibold no-underline` with the
  `ink-link` class and the text inside `InkLabel` (`ui.tsx`): on hover or
  focus a 1.5px underline is drawn left to right under the text and leaves
  to the right (`scaleX`, 320ms). Internal links that take you somewhere on
  the page («Ver proyectos», a service's case, Proceso's CTA) use
  `arrow="internal"`: a brush arrow → that appears beside the text on hover,
  out of the flow so it never shifts a centred link. External links use
  `arrow="external"` (`ExternalArrow`, which nudges diagonally) plus an
  sr-only `newTab` from the dictionary ("(se abre en una pestaña nueva)").
  Links that change state or language («Leer más», footer languages) and
  footer contact links get the underline only (a bare `ink-link-label`
  span). Not in the top nav, which only changes colour. Links inside
  running text (talk pages' `Rich`) keep the native underline: the drawn
  one can't follow a wrapped line.
- **Language switcher (`LanguageSwitcher`):** discreet, never a flag or a
  code. The current language's own name (sentence case, `#5E6B64`, 14px
  semibold) plus a brush chevron, 44px tall, sitting before the ☰ button on
  phones and after the nav on desktop, in both the hero header and the
  TopBar. It opens a paper slip (same as the mobile menu) listing the three
  languages, each written in itself, the current one in brand with the
  seal's brush check. The footer repeats the three as text links. Every
  language link is a `LanguageLink`: a real `<a>` with `lang`, `hrefLang`
  and `translate="no"` that remembers the choice and keeps the section being
  read.
- **Paper slip card:** `rounded-[6px] border border-[#D6CFBF]
  bg-[rgba(251,248,242,0.93)] shadow-soft`, optional tilt.
- **Seal:** a small square hanko (`h-8 w-8 rounded-[5px] border-[1.5px]
  border-brand/70 bg-[#E3EEE7] -rotate-3`) holding a brush check. Use it for
  "done / result" markers instead of round check badges.
- **Brush marks:** inline SVG paths with round caps, uneven lengths and a
  slight curve (see the `MobileNavigation` icons and the hero underline with
  `filter="url(#ink-edge)"`).
- **Hero painting (`HeroBackground`):** the Barranc del Cinc (Alcoy) in flat,
  muted gouache on paper, the one raster image used as decoration and the
  only place with colour besides the brand green: cream sky, pale grey-beige
  limestone with peach/ochre streaks on the crag, sage pines, cream and ochre
  apartment blocks with terracotta roofs. It must be recognisable to people
  from Alcoy: paint only what the real view has, never invented landmarks
  (no mill chimneys, viaducts or made-up peaks). It carries a caption in
  the bottom-right corner, like a signature: "Barranc del Cinc, Alcoy"
  (a proper name, the same in every language), 13.5px (12.5px on phones)
  semibold italic `#3E4641`, aligned with the page padding. It is the only
  italic outside quotes. Text laid on the painting (this caption and the
  demo print's «Ver proyectos») takes `.on-painting`: a tight halo of
  `paper` around the letters (stacked `text-shadow`, `drop-shadow` on its
  brush marks), as if the paint were thinner there. Without it the ink is
  lost in the limestone and the roofs. It is server-rendered
  as a `<picture>` (AVIF + WebP, widths from 640px up to the source width,
  capped at 3840px, `fetchPriority="high"`) with a 24px inline placeholder
  as its background, so the page never waits for it. `scripts/hero-image.mjs`
  builds the files from `scripts/assets/barranc-del-cinc.png` at high
  quality (AVIF q74, WebP q88) and writes `src/components/heroPainting.json`
  (widths, size, placeholder), which `HeroBackground` reads. It measures the
  painting's paper and maps it to `paper`, and flattens the paper grain
  (codecs turn grain into visible blocks in the sky). The source is a 3:1
  panorama: its middle two thirds are the original 2:1 painting and the
  sides continue it (left: Sant Cristòfol, a pine-capped cone with its
  hermitage and cross; right: the crag's ridge past a pale quarry scar and
  the long, flat Serra de Mariola; apartment blocks along the bottom),
  generated by outpainting from real photos and blended at the seams,
  then upscaled 2× (5320×1774) with Upscayl's `high-fidelity-4x` model. `scripts/assets/barranc-del-cinc-1x.png` is the panorama before
  upscaling (edit that one, then upscale again) and
  `barranc-del-cinc-original.png` the 2:1 original. Up to 920px (where the
  sides are off-screen) `<source media>` serves the centre crop (2:1)
  instead of the panorama, and a 960px low-quality preview of it (~16kB,
  preloaded, as the `<img>` background) paints first: it is the LCP, and
  the sharp image, the same size, paints over it. Keep the preview above
  ~0.05 bits per pixel or Chrome ignores it as an LCP candidate. Sizing lives in `.hero-painting` (`globals.css`): the original
  part spans the window width at 2:1, at least 460px tall (phones crop the
  sides, centred on the crag), and the sides stay off-screen; on very wide,
  short desktops it scales by height, centred, and the panorama's sides fill
  the width (its outer edges fade into the paper beyond about 2.5:1). Its
  top edge always fades into the paper. On phones (and short
  landscape screens) the hero text leaves the bottom band free (`pb` in
  `Hero`), so the buttons never cover the crag; the hero grows instead. A
  new hero painting goes through the same script and keeps the sky clear
  where the text sits.
- **Ink ridges:** `src/lib/inkRidge.ts` (`ridgePoints` + `toPath`) draws
  deterministic mountain ridges that are safe for SSR. Contacto uses two
  static silhouettes. Reuse it for any
  new landscape motif instead of drawing new mountains by hand. Static
  ridges at the foot of a section use `ridgeFrame` for their `viewBox` and
  a height of `max(<design height>, <heightVw>vw)`: with a fixed maximum
  height, `slice` crops the peaks flat on wide screens.
- **Prints (photos of people):** `rounded-[6px]`, a 6px `#FFFDF8` border as
  the paper margin, a hairline `#D6CFBF` ring, `shadow-soft`, slight tilt.
  No offset block shadows.
- **Servicios, by problem (`Servicios`, `ServiciosPasos`, `ServiciosDemos`):**
  four steps, each titled with the client's problem (display type), then
  the service that solves it (its 30px brush icon from `ServicioIcon` and
  the name, 15px semibold), one line in soft ink, the guide price («Desde
  1.000 €», semibold ink) and timescale («Listo en 2–4 semanas», `muted`)
  as two separate small items (no dot between them) and, when a real case
  proves it, a `CasoLink` (`self-start`, or the flex column stretches it and
  its arrow lands at the far edge). One `muted` line under the steps says
  the prices are guides, without VAT. Each step has a demo: a simplified real interface
  (chat, email turning into a table row, a document with detected boxes, a
  quotes board) inside a paper slip, built from `#FFFDF8` sheets with
  hairlines, grey ink bars for text, brand only for detections and checks,
  the seal for the result. Labels in the demos are small body text in
  `muted`: no monospace, no `key: value` strings. Demos are `aria-hidden`
  (the step's text carries the meaning). From 1024px: page-scroll sticky
  scroll, each step `min-h-[55svh]` (so the neighbours show, greyed, while
  the active demo plays), the active one (nearest the viewport centre, tracked with `useScroll` + `useMotionValueEvent`) at full opacity
  and the rest at 0.3, the demo in a `sticky top-0 h-svh` column swapping
  with `AnimatePresence mode="wait"` (opacity + 24px), four thin progress
  strokes under it, and a click on a problem scrolls to it. Never a
  container with its own scroll. Below 1024px the steps stack (demo above
  the text) and each demo plays once in view. Both versions are in the HTML
  and swap with `lg:hidden` / `hidden lg:grid`, never a media-query hook.
  Then one soft-ink line with the other services, and the **featured
  service** (`ServicioDestacado`, «Mantener y escalar tu app hecha con IA»):
  a full-width `paper` sheet with `shadow-soft`, a bigger heading, the
  primary button to `#contacto` and, as its demo, the list of what it
  includes as a review sheet whose lines turn from a muted ink brush ✗
  into a brand brush ✓ one after another, closed by the seal. No red.
  It links to the service's own page (see Service pages). `groups` in the
  dictionaries is no longer drawn but stays as the full service catalogue
  for the JSON-LD. The sticky scroll lives in `StickySteps` (shared with
  the service pages) and the review sheet in `AuditCard`.
- **Brush icons:** 2–4 strokes on a 28-unit grid drawn at 30px, slightly curved, of uneven
  length and width (2.2–2.6), round caps, in `#26312C` at 80% opacity, no SVG
  filter (at this size `#ink-edge` breaks the strokes). Never
  a library icon set (Lucide, Heroicons…): their perfect geometry reads as a
  template. New icons go in `ServicioIcon` (or next to it, drawn the same
  way).
- **Case index (`Casos`):** the cases as an accordion with exactly one open
  (its header is `aria-disabled`). Closed names in `muted`, the open one in
  ink, each with its one-line result. The open case shows a before/after
  `dl` ("Antes" in `muted`, "Ahora" in `green-dark`), its link and «Leer el
  caso completo», whose full text always stays in the HTML. Its demo print
  sits in the right column on desktop and above the text on phones.
- **Video prints:** a square, muted demo in the print frame. Encode it
  without an audio track (H.264, 720px, CRF 25, `-preset slow`,
  `+faststart`, in `public/assets/casos/`). The captions are burned in, so
  each demo exists twice: `<id>-es.mp4` (shown on es and ca) and
  `<id>-en.mp4` (shown on en), see `VIDEO_LOCALE`. The
  project's screenshot is the cover whenever the video isn't playing:
  cropped with `object-cover` + position, or contained on the screenshot's
  own background colour when a crop would cut its text.
- **Hero demo print (`HeroDemo`):** the hero's right column (below the
  button on tablet and phones) is one large square video print (column
  `clamp(360px,29vw,430px)`, so on desktop the headline mostly stacks on
  three lines; up to 420px when it drops below), centred vertically on the
  text block from the h1 to the button («Ver proyectos» hangs under it,
  outside the box, so it doesn't shift that centre), that plays the three
  demos in turn (BioCultura, Signature
  recognition, APCoatings) and starts after the page's `load`, so it never
  competes with the painting or the headline. On page load the first
  demo skips its title card (`INICIO`, through a `#t=` fragment): a second
  headline in the video would fight the h1 right then. Every change of demo
  (when one ends or a tick is chosen) starts from 0, title card included.
  Each cover is the `INICIO` frame, the first view of the app,
  `<id>-<es|en>-portada.webp` (~10–40kB, ffmpeg at the `INICIO` second),
  never the large Casos screenshot. Inside the video, near its bottom
  centre, a small slip of nearly opaque paper (`rgba(255,253,248,0.9)` with a
  `rgba(214,207,191,0.7)` hairline, no blur, no shadow: the video must not
  show through) holds one 28px
  brush tick per demo, the current one in brand. No project name: it made
  the slip long. With a mouse the slip only shows while hovering the print
  or when a keyboard focus is inside it (`.hero-demo-picker`, a 200ms
  fade); on touch screens, which have no hover, it is not shown at all (it
  would sit on the video all the time, and the demos follow each other on
  their own). Each tick is a button (a group «Elegir demo», each named
  after its project, `aria-current` on the one playing), 40×28px with an
  `after` that stretches its hit area to 44px tall. Choosing a demo starts
  it, even if paused, because it is the visitor's own gesture.
  The whole print is the pause button (a real `<button>` whose name is
  «Pausar vídeo» / «Reproducir vídeo», described by the demo's
  `videoLabel`), a `#FFFDF8` 6px frame with a 10px corner, so the video
  inside is rounded at 4px, concentric with it; a 48px square of the same paper with the
  brush play/pause icon shows in its centre when paused and on hover or
  focus while playing. The `<video>`s are `aria-hidden` and
  `tabIndex={-1}` (Chrome would otherwise stop on each). Under it,
  centred, a text link «Ver proyectos» opens the demo being shown in Casos.
- **Reviews (`Opiniones`):** the real Google reviews, copied by hand into
  `src/lib/reviews.ts` (rating, count, author, date) and the dictionaries
  (the words, exactly as on Google; translated and marked as such in `en`).
  Under the heading: five **brush stars** in brand green (one curved,
  uneven star path, each tilted a little; never yellow or gold and never an
  icon-set star), the rating as text («5,0 de 5 en Google, con 2 reseñas») and
  a text link to the Google profile. Each review is a `#FFFDF8` quote sheet
  (`OpinionCard`) cut to five lines with «Leer más», the author and the month.
  No stars on each card and no owner replies.
- **Horizontal strips on mobile:** `useMarquee` for an auto-drifting loop,
  `useCarousel` for stepped carousels with arrows and dots.
- **Breadcrumbs (`Breadcrumbs`):** on blog and talk pages only, above the
  `h1`: 14px semibold links in `#5E6B64` (brand on hover, 44px tall), a
  muted `›` between them and the current page in `muted`, unlinked. It
  renders its own `BreadcrumbList` JSON-LD from the same list.
- **Blog (`src/components/blog/`, `src/content/blog/<lang>/*.md`):** the
  same quiet header as the talk pages (wordmark, «Blog», language switcher)
  and plain paper and ink. The index and «Sigue leyendo» are ruled lists
  like the talk's resource index (type and date in small `muted` text, the
  title in display type, the description in soft ink), never a card grid.
  A post: breadcrumbs, `h1`, the description as lead, then type, date and
  reading time as separate small items (no dot separators), a line in soft
  ink saying the article is also on Medium (linked, for posts copied from
  there; the listings say the same about the articles), the cover as an
  image card (`rounded-lg`, hairline) and the body in `.blog-prose`
  (`globals.css`): 70ch, native underlined links, brand list markers, no
  italics. Code is the one place with monospace (the system stack: it is
  code, not a data label), on a `#FFFDF8` sheet with a hairline, highlighted
  by Shiki with an ink theme (charcoal, brand green for keywords,
  `brand-dark` for strings, ink greys for the rest: no other colours). The
  closing CTA is a short centred prompt on a sheet section with the primary
  button. Technical articles are in English: the es and ca indexes list them
  in their own block, with `lang` on each entry. «Blog» is the last item of
  the hero nav, the TopBar and the mobile menu.
- **Service pages (`src/components/appIa/`, route `[lang]/[servicio]`):**
  a service with its own page and its own slug per language (`APP_IA_SLUGS`
  in `src/lib/appIa.ts`: `/es/mantenimiento-app-hecha-con-ia/`,
  `/ca/manteniment-app-feta-amb-ia/`, `/en/ai-built-app-maintenance/`). It
  reads as part of the home, not as a document: the blog's quiet header
  with «Servicios» (to `/<lang>/#servicios`) instead of «Blog», plus the
  compact primary to `#contacto` from 640px; breadcrumbs (Inicio ›
  Servicios › service); a hero with the `h1`, a lead, the guide prices as
  two lines, the primary button and the `AuditCard` report tilted beside it
  (it runs on load, its list is real content); then toned `Section`s in the
  home's rotation (washi, paper, mist, washi, paper): symptoms as a ruled
  two-column list with muted brush ✗, the tools as display-type names on
  ruled rows (content, not logos or badges), the process as
  `StickySteps` with its own demos, prices as two tilted paper sheets with
  brand brush checks, the secondary button and the VAT note, and the FAQ as
  native `<details>` (a brush + that turns into ✗, the answers always in
  the HTML) beside its `h2`. It closes with the home's green Contacto and
  the footer. Its JSON-LD: WebPage, Service with its offers (prices without
  VAT) and FAQPage; the breadcrumbs bring their own. It goes in the sitemap
  with its own `*_UPDATED` date and in `llms.txt`. The home links to it from
  the featured service.
- **Talk pages (`src/components/charla/`):** a quiet static header (wordmark,
  the talk's name, language switcher; no TopBar), breadcrumbs
  (Inicio › Blog › IA sin humo › resource), a link back to the talk's blog
  post next to «Ver más de Pedro», a hub whose one accent is
  two static mist ridges under the title, and resource pages that are plain
  paper and ink. Content is data, drawn by `Blocks`: ruled `defs` lists like
  the slides, a **copy sheet** (a sheet slip with its title, a compact
  secondary «Copiar» button and the text in the body font, never monospace)
  for prompts, templates and skills, tables that become labelled stacks on
  phones, a pale `green-wash` slip for notes, seals for the three closing
  ideas and tilted prints for the posters. Links inside copy use the
  `**bold**` / `[text](@resource#anchor)` markup of `Rich`. Checklists and
  templates print cleanly: header, footer and buttons are `print:hidden`.

## Motion

- **One orchestrated moment.** The hero text settles in once (CSS
  `animate-fade-up`, the headline's brush underline, the demo print); the
  painting itself is still, and the demo print is the hero's only motion.
  Below the hero, motion is allowed when it explains something (the
  Servicios demos, the sticky scroll); otherwise use the `Reveal` fade.
  Don't add entrance animations to every element for decoration, or hover
  effects to every card.
- **Ambient motion is slow and natural:** a carousel drifting at ~28px/s.
  Nothing pulses, glows or follows the cursor. Don't add ambient motion to
  the hero (the flock of birds was removed so nothing competes with the
  demo print).
- **Animate `transform` and `opacity` only.** Anything that repaints per
  frame (mask-position, clip-path, SVG attributes, filters) makes the page
  stutter.
- **Scroll-linked motion goes through Motion's accelerated path:**
  `useScroll({ target, offset })` with a preset offset, then
  `useTransform(progress, [0, 1], [...])` into `opacity` or a `transform`
  string. That runs on a native `ScrollTimeline`/`ViewTimeline` instead of JS.
- **Use `m.*`, not `motion.*`.** `MotionProvider` wraps the app in
  `LazyMotion` (`domAnimation`, `strict`) to keep the bundle small.
- **Above-the-fold entrances use CSS** (`animate-fade-up`, `animate-card-in`)
  so they run before hydration; Motion `initial` would keep them invisible
  until the JS loads.
- **No loading screen.** The hero is server HTML, CSS and a small image, so
  the page shows as soon as it arrives: no cover, no wait for fonts or
  hydration. The hero stays a server component; only its interactive bits
  (`MobileNavigation`, `LanguageSwitcher`, the demo print in `HeroDemo`)
  hydrate. Don't add JS-driven hero motion or parallax, and
  don't reintroduce a loader.
- **Start with CSS:** use CSS keyframes in `globals.css`, not SMIL, which
  waits for the `load` event.
- **Always respect `prefers-reduced-motion`.** The global rule in
  `globals.css` stops CSS animation. JS-driven motion (motion/react,
  `requestAnimationFrame`) must check `useReducedMotion` or `matchMedia`.
  Don't swap to a different element without `initial` when motion is
  reduced: the server HTML ships the hidden `initial` style and React
  doesn't patch it on hydration. Keep the same `m.*` and show it with
  `animate` and `duration: 0` (see `Reveal`). Never make a rendered `style`
  depend on `useReducedMotion` either: it is `null` on the server and `true`
  on the first client render, so hydration fails. Scroll-linked transforms
  always pass the same `style` and are switched off in CSS with
  `motion-reduce:transform-none!`.
- **Answers to the visitor:** primary buttons fill with ink, text links
  draw their underline, buttons give way on press, menus (language, ☰)
  drop in from their corner (`animate-menu-in`, 180ms) and a case's text
  fades in when it opens (`animate-fade-in`, opacity only: a transform would
  make the panel the containing block of the absolute print). The TopBar
  slides in in 0.3s with a static shadow (it hides far enough up that the
  shadow never peeks in).
- **Auto-moving content pauses** on hover, touch and focus, and clones are
  `aria-hidden` and `inert`.
- **Demo videos** play muted, one at a time and only while on screen, and
  can always be paused: in Casos they loop, with a visible «Pausar vídeo»
  button; in the hero they play in turn and the print itself is the button. With reduced motion they
  don't autoplay: the cover shows with «Reproducir vídeo». Opening another
  case settles its print in with `animate-print-in`, an answer to the click
  and not an entrance.

## Copy

- Three languages, each with its own URL (`/es/`, `/ca/`, `/en/`).
  Spanish is the main one: `/` is a 301 to `/es/` (in `firebase.json`) and
  `/es/` is the `x-default` of every `hreflang`. Language pages never
  redirect. All copy lives in
  `src/i18n/dictionaries/`: change a text in all three, and never hard-code a
  string in a component.
- **Talk pages follow the same URL rule:** every language under its prefix
  (`/es/ia-sin-humo-biocultura-madrid-2026/`, `/ca/…`, `/en/…`). The QR code
  in the slides points at the bare URL (`/ia-sin-humo-biocultura-madrid-2026/`),
  which Firebase 301s to the Spanish page, subpages included. Each talk has
  a blog post that summarises it and links to its pages. Their copy lives apart from the home's, in
  `src/i18n/charla/` (texts) and `src/content/charla/<lang>/` (templates,
  the single source for the page and for the .docx that
  `scripts/charla-downloads.mjs` builds). Recommended skills are public ones,
  linked to their source, never written or repackaged by us. The talk's own title stays as it
  was announced in every language; slides and posters stay in the language
  they were made in and are marked as such.
- Each language speaks to its own audience:
  - **es:** SMEs across Spain, from Alcoy and remote. Informal *tú*.
  - **ca (valencià, AVL norm: treballe, teua, hui, faena):** Valencian SMEs
    in l'Alcoià, el Comtat and the Comunitat Valenciana; lead with being
    close by and meeting in person. Informal *tu*.
  - **en (British spelling):** companies abroad hiring remotely, and
    English-speaking businesses in Spain; mention remote work, Central
    European Time, GDPR and quotes in euros where they answer a doubt.
- Translations of a client's words are always marked as translations
  ("Translated from Spanish."). The valencià page keeps the original Spanish
  quote with `lang="es"`.
- Typography per language: curly apostrophes (’), a non-breaking space
  between a number and its unit (`24\u00a0h`).
- Plain, direct, from the client's point of view ("Cuéntame tu caso", "Ver
  proyectos"). CTAs say what happens.
- One job per text element. Before adding a line, ask whether removing it
  would lose anything. If not, leave it out.
- No arrows appended to button text, no "WORD — fragment" labels, no middle
  dot meta strings for decoration. The exceptions are the brush arrows of
  internal text links and of the full-size primary buttons (see Buttons and
  Text links): they are marks, not part of the copy.

## Layout and responsiveness

- Desktop content is left-aligned. Centring is reserved for the contact block
  and short closing prompts.
- Every new section must work at 360px, in all three languages (English
  labels run longer than Spanish; check the TopBar at 1024px too).
  Check: 16–20px gutters, no horizontal page scroll, tap targets ≥ 44px,
  buttons that don't wrap their label (let them stack instead).
- On phones, show content instead of hiding it: a peeking or drifting strip
  is better than `hidden`.

## Never

- Glassmorphism, backdrop blur, blurred colour blobs, cursor glows.
- Gradient backgrounds or gradient text.
- Pure white (`#FFF`) panels or near-black (`#0B0B0B`/`#111`) backgrounds.
- `rounded-full` buttons, identical rounded cards in a grid, one radius for
  everything.
- All-caps eyebrows, tracked labels, monospace data labels.
- A second accent colour, or a second green.
- Raster images for decoration, except the hero painting. Other decorative
  art is SVG generated in code; photos are reserved for real people and real
  projects.

## Checklist for a new page or section

1. Does it only use the tokens above (colour, radius, shadow, type)?
2. Is it paper and ink, with green used only for actions and emphasis?
3. Is there at most one accent element, and is it hand-made (seal, brush,
   tilt, ridge)?
4. Did you reuse `Section`, the buttons, the slips, `inkRidge`,
   `useMarquee` / `useCarousel` before writing new ones?
5. Is the copy cut to the minimum, in sentence case, without eyebrows or dot
   strings?
6. Does it work at 360px and with reduced motion, with visible focus?
