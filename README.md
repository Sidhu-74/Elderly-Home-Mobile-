# Elderly Wellness — Mobile Homepage

Mobile-first Next.js implementation of the Elderly Wellness homepage, rebuilt from the desktop design reference
`Elderly Home page.pdf` (kept locally; not committed to the public repository).

Live (GitHub Pages): https://sidhu-74.github.io/Elderly-Home-Mobile-/

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (static prerender)
npm start
npm run lint
GITHUB_PAGES=true npm run build   # static export to ./out (GitHub Pages)
```

Stack: Next.js 16 (App Router, Turbopack, Cache Components), React 19, TypeScript, Tailwind CSS 4, lucide-react.
No other runtime dependencies. GSAP was not needed: the drawer and carousels use native `<dialog>`, CSS transitions
and CSS scroll-snap.

## Structure

```
src/
  app/
    layout.tsx            fonts, metadata, Open Graph, viewport
    page.tsx              section order, skip link, JSON-LD
    globals.css           design tokens (@theme), base styles, drawer + carousel utilities
    icon.svg              favicon (brand "E" mark)
    actions/enquiry.ts    server action — callback-request integration point
  content/site.ts         ALL homepage copy, links and image mapping (edit content here)
  lib/enquiry.ts          shared form model + validation (client and server)
  components/
    layout/               MobileHeader, MobileNavigation (dialog drawer), Footer, StickyContactBar
    sections/             Hero, About (Who We Are + trust), Services, HowItWorks, WhyChooseUs,
                          Testimonials, App, Blog, Contact (+ ContactForm)
    ui/                   Button, SectionHeading, Carousel, ServiceCard, BlogCard, TestimonialCard,
                          FormField, Checkbox, Logo, LogoMark, WhatsAppIcon
  assets/images/          photography extracted from the design PDF
```

Server Components by default. Only five client components: `MobileHeader`, `MobileNavigation`, `Carousel`,
`ContactForm`, `StickyContactBar`.

## Design system

Tokens follow **"Elderly — Design System"** (design foundations, desktop). Colours are used exactly as
specified; type roles keep the system's faces, weights and line-height ratios, with heading sizes scaled for
mobile. Everything lives in `src/app/globals.css` (`@theme` + `type-*` utilities).

### Colour

| Token | Value | Use |
|---|---|---|
| `brand-900` | `#083b4a` | dark surfaces (Why section, footer, image fallbacks), photo scrims |
| `brand-800` | `#0c5063` | primary hover, cards on dark |
| `brand-700` / `action` | `#11657d` | primary brand · Action: buttons, links, eyebrows, icons (6.6:1 on white) |
| `brand-600` | `#328096` | large italic accent only (4.5:1) |
| `brand-300` / `brand-200` | `#a0c8d1` / `#c9e1e7` | decorative rules, inactive carousel dots |
| `brand-100` / `surface` | `#e7f3f6` | Surface: tinted sections and cards |
| `secondary` | `#5dc6e4` | secondary brand, **on dark brand surfaces only** (1.9:1 on white; 6.2:1 on `brand-900`) |
| `ink` (gray/900) | `#111111` | Primary text (18.9:1) |
| `muted` (gray/600) | `#595959` | Secondary text (7.0:1) |
| `field` (gray/500) | `#737373` | Border: form controls (4.7:1) |
| `line` (gray/200) | `#d4d4d4` | decorative dividers |
| `page` / `white` | `#ffffff` | Page, Action text |

Not covered by the design system (its Alerts set is empty), kept from the earlier build: `danger` `#b42318`
(6.6:1) with `danger-soft` `#fdecea`, and `star` `#c27400` for rating glyphs (3.6:1, plus a text alternative).

### Typography

**Cormorant Garamond** (primary: headings) and **Geist** (secondary: body and UI), self-hosted through
`next/font`. Use the role utilities, never raw sizes:

| Utility | Desktop spec | Mobile (390–440px) | Weight | Used for |
|---|---|---|---|---|
| `type-display` | 48/56 | 40–43px | Regular | "500+" figure |
| `type-h1` | 40/48 | 34–36px | Regular | (available; the hero H1 is the Figma SVG) |
| `type-h2` | 32/40 | 30–31px | Regular | section titles, menu links, footer tagline |
| `type-h3` | 28/36 | 24–25px | Regular | card statements, long section titles, quotes, form titles |
| `type-h4` | 24/32 | 21–22px | Bold | service, step and "Why" card titles |
| `type-h5` | 20/28 | 20px | Bold | blog titles |
| `type-h6` | 18/26 | 18px | Bold | (available) |
| `type-body-lg` | 16/24 | 16px | Regular | body copy, intros, inputs (≥16px avoids iOS zoom) |
| `type-body` | 14/22 | 14px | Regular | card descriptions, errors, footer links |
| `type-label` | 14/20 | 14px | Bold | eyebrows, form labels, tags, names |
| `type-button` | 14/20 | 14px | Bold | buttons |
| `type-caption` | 14/20 | 14px | Regular | meta, hints, counters, legal |

Mobile heading sizes use the same `clamp()` scaling as before (H2 and H3 are unchanged), with line heights at the
system's ratios. H5, H6 and the Geist roles are already phone-sized, so they are used as specified.

Exceptions: the hero follows its Figma frame ("Elderly" › "iPhone 16 - 1"): SVG headline, 20/24 Geist supporting
line and a 14.5px Medium CTA. The logo wordmark stays Cormorant 500.

### Layout

Spacing is on an 8px grid. Page gutter (`--gutter`) is 20px up to 414px and 24px from 415px. Sections use 64px
vertical rhythm, buttons are at least 48px tall, and every interactive target is at least 44×44px.

## Callback form integration

The form validates on the client and again on the server (`src/lib/enquiry.ts`). Submission goes through the
server action `src/app/actions/enquiry.ts`:

- Set **`ENQUIRY_WEBHOOK_URL`** (optionally **`ENQUIRY_WEBHOOK_TOKEN`**, sent as a Bearer token). Requests are
  POSTed as JSON: `{ name, email|null, phone: "+91XXXXXXXXXX", bestTime, consent, newsletter, source, submittedAt }`.
  Any 2xx response counts as delivered.
- **Without the variable in production**, the visitor sees a clear "couldn't send" message with the phone and
  WhatsApp links. Requests are never silently dropped.
- Without the variable in development, the payload is logged to the server console and the success state is
  shown, so the UI can be tested.

Required fields: name, Indian mobile (10 digits, starting 6–9; `+91`/`0` prefixes and spaces are accepted) and
contact consent. Email, best time and newsletter are optional. The PDF marked the newsletter box as required.
It is optional here, because marketing consent should not be a condition of requesting care.

## Deployment (GitHub Pages)

Every push to `main` runs `.github/workflows/deploy-pages.yml`: lint, static export with `GITHUB_PAGES=true`,
then publish `./out` to the `gh-pages` branch, which GitHub Pages serves at `/<repository-name>/`.

The Pages build differs from a server build in three ways (all in `next.config.ts`):

- `output: "export"` with the repository `basePath`, and `images.unoptimized` (Pages has no image optimiser).
- `cacheComponents` / `partialPrefetching` are off (not supported with static export; the page is static anyway).
- The enquiry server action is swapped for `src/app/actions/enquiry.static.ts`, which posts from the browser to
  **`NEXT_PUBLIC_ENQUIRY_ENDPOINT`**, taken from the repository variable `ENQUIRY_ENDPOINT`. It must accept a
  cross-origin JSON POST, and nothing secret can be sent from the browser. Until it is set, the hosted form shows
  the "couldn't send" message with the phone and WhatsApp links.

For a server deployment (e.g. Vercel or `npm start`), build without `GITHUB_PAGES` and use `ENQUIRY_WEBHOOK_URL`.

## Content sources and decisions

- All headings, copy, statistics, steps, differentiators, blog metadata and footer text come from the PDF.
- **Link destinations** (service pages, blog posts, blog index, careers, brochure PDF, App Store, Google Play,
  Instagram, Facebook, LinkedIn) were taken from the live site, www.theelderlywellness.com.
- **Service descriptions 2–5** come verbatim from the live homepage. The PDF showed only the first, which
  matches the live site word for word.
- **Testimonials:** the PDF showed one story card (Rajesh K.), with an editorial summary of his story. The live
  homepage carries three complete testimonials with attribution, used verbatim in one structured panel: the photo,
  then a swipeable review (author, location and rating first, then the quote), with pagination in the footer.
  Rajesh K.'s full quote replaces the PDF's summary sentence, which is no longer shown.
- The hero keeps the PDF's display line "Caring for Elders *Like Family*". The H1 contains it together with
  "Compassionate elderly care and recovery support at home.", so the heading is both on-brand and descriptive.
- Small editorial changes: "Care you can Count on." → "Care you can count on."; "Company Brouchere" →
  "Company Brochure"; "Copyrights" → "Copyright".

## Missing assets

| Item | Status | Action |
|---|---|---|
| Photos for services 2–5 | Only one service photo exists in the PDF | Each card uses other genuine brand photography (mapping in `content/site.ts`). Replace with service-specific photos when available. |
| YouTube channel URL | Not in the PDF or on the live site | Not rendered, to avoid a dead link. Add it to `footerLinks.social` in `content/site.ts`. |
| Logo source file | Traced from the PDF's vector paths | Swap in the master SVG if the brand team has one. |
| Store badges | Raster badges from the PDF (305×90) | Replace with the official Apple/Google SVG badges for sharper rendering. |
| "Care is Personal" photo | 621px source | Acceptable at 2× density on phones; a larger original would be sharper. |

## QA (production build, Chromium via Playwright)

Tested at 390, 393, 402, 414, 430 and 440px. Screenshots and the raw report are in `qa-screenshots/`.

- Horizontal page overflow: **0px at every width**. Only the carousel tracks scroll sideways, by design.
- Broken images, failed requests, console errors, hydration warnings: **none** (production and `npm run dev`).
- Touch targets under 44×44px: **none**.
- axe-core (WCAG 2.0/2.1/2.2 A+AA + best practice): **0 violations**, on the page and inside the open menu.
- Text over photography, measured from rendered pixels (5th percentile): every text run passes; lowest is 5.3:1.
- 200% zoom (195px CSS viewport): no horizontal overflow, nothing clipped.
- Keyboard: skip link; the menu traps focus, closes with Esc and returns focus; nav links scroll to the section
  and move focus there; carousels have labelled previous/next buttons, arrow-key scrolling and position
  announcements.
- Form: required-field errors, first invalid field focused, live re-validation, loading state, success state
  (focused), webhook payload verified against a mock endpoint, honest failure state without a webhook.
- Sticky contact bar: appears after the hero; hidden over the contact form and footer.

Not tested: real iOS/Android devices and Safari/WebKit (Chromium only), and screen-reader runs with VoiceOver,
TalkBack or NVDA. These are recommended before launch.
