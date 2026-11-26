# SPEC — Aphorm Website

- **Status:** Approved and implemented (landing page shipped; deferred scope in §11)
- **Date:** 2026-11-24
- **Visual source of truth:** Figma `9DSSNDowUjQc7OUk3NmkGp`, node `1:3`
  (`https://www.figma.com/design/9DSSNDowUjQc7OUk3NmkGp/Untitled?node-id=1-3`)
- **Product brief:** "Aphorm — Website Design & Development Brief"

---

## 1. Goals

1. Build the **Aphorm landing page** as a real, deployable website that is
   visually faithful to the Figma reference — not a generic template.
2. Establish a **reusable design-token layer** (colour, type, spacing, radius,
   shadow) derived from the Figma palette, so later screens inherit it.
3. Make the page **responsive across desktop, laptop, tablet, and mobile**
   without shrinking the desktop layout.
4. Meet **accessibility** baselines: contrast, focus states, semantics,
   keyboard navigation, labelled inputs.
5. Keep the architecture **modular and ready for a future Supabase-backed
   product** without inventing any backend now.

## 2. Non-goals (this pass)

- **No authenticated screens.** Sign-up, sign-in, password recovery are out of
  scope for this build. The brief's section 5.2 remains the spec for a later
  phase.
- **No Library/Dashboard, Thought Editor, Thought Detail, Collections detail,
  or Rediscovery screens.** (Brief sections 5.3–5.7 deferred.)
- **No backend of any kind.** No API endpoints, no auth service, no database,
  no Supabase wiring. Mock/local state only.
- **No build-time SEO/SSG framework** (no Next.js). Client-rendered SPA.
- **No dark mode.** The Figma file is light-only; DESIGN.md mentions a
  nocturnal palette that is not in the design. Out of scope.
- **One scroll effect, and one entrance — and no more.** Autonomous motion
  exists in exactly two places. The page's response to input is a third
  kind of movement, but it only ever moves because the visitor moved first.

  1. **On load, the hero arrives.** The two ambient glows bloom; the
     headline rises and fades in on two beats, one line after the other;
     the byline follows; then a gold rule draws itself left to right under
     *plate to be tasted* — the same gesture as the section hairline, so the
     page speaks one vernacular. After it settles the glows drift slowly and
     ten motes turn in the light, so the opening frame keeps breathing
     instead of going dead.
  2. **On scroll, the hero exits** over the first 60vh; each section then
     draws a hairline at its top edge and brings its heading in.
  3. **On interaction, the page answers.** Header and footer links draw
     their gold underline left to right; both CTAs step up 1px on hover and
     press to 0.985 on click; the header mark lifts. Keyboard focus draws
     the same underline as the pointer. This is feedback, never ambient —
     it cannot run unattended.

  Cards, body copy and plates do not animate. Motion is fenced behind
  `.has-js` and `prefers-reduced-motion: no-preference`, and no animation
  library is used (§4.2). See `DECISIONS.md`.

## 3. Users

- **Primary (this build):** a first-time visitor deciding whether Aphorm is
  for them. Must understand the product's identity within a few seconds.
- **Secondary:** the returning visitor who wants the "Taste a Thought" sandbox
  to work — the one interactive affordance on the page.
- **Future (deferred):** the signed-in author capturing, organizing, and
  rediscovering thoughts.

## 4. Constraints

### 4.1 Binding user decisions

| # | Decision | Consequence |
|---|---|---|
| 1 | **Stack: React + TypeScript + Vite** | Introduces `package.json`, `src/`, a build step. `AGENTS.md`, `ROUTINE.md`, `start-server.sh` must be updated. Cloudflare Pages switches from "serve as is" to **build command + output dir**. |
| 2 | **Fourth pillar = "The Public Salon" (Figma wins)** | Do **not** substitute "Rediscovery & Connections" from the brief. Reproduce the Figma card exactly. |
| 3 | **Scope: landing page only, for now** | Build all 7 Figma sections. The rest of the brief is a forward spec, not this sprint's work. |

### 4.2 Technical constraints

- React 18+, TypeScript strict, Vite. **No Tailwind** — the Figma output is
  Tailwind reference code and must be converted to plain CSS with custom
  properties (explicit instruction from the Figma MCP response).
- No unnecessary dependencies. No component library, no CSS framework, no
  animation library.
- Fonts: Playfair Display, Newsreader, Inter — **must be loaded**; no webfonts
  are loaded anywhere in the repo today. Roman numerals fall back to
  Liberation Serif Italic.
- All 25 SVG assets are already downloaded to `.figma-assets/`; they must move
  into the app (they live in `public/img/`) and be referenced by **relative
  path**.
  Never reference `figma.com/api/mcp/asset/...` URLs at runtime — they expire.
- Static host: **Cloudflare free hosting**. Build output must be a plain
  directory of static files.

### 4.3 Design constraints (from brief §3)

Warm ivory/parchment backgrounds · deep plum/dark purple primary · muted
antique gold accents · soft neutral card surfaces · serif headings + sans
interface · generous whitespace · subtle borders, restrained shadows, careful
radii · minimal meaningful icons.

**Avoid:** generic SaaS dashboard aesthetics · bright gradients and excessive
glassmorphism · loud engagement counters · overcrowded layouts · excessive
animation · unnecessary decoration.

**"Royal" must stay subtle and mature** — no crowns, no luxury-bling gold, no
ornamental excess.

## 5. Design tokens (data model for styling)

Derived from the Figma code, which was verified to match the `DESIGN.md`
YAML frontmatter. **The DESIGN.md prose section is stale and must be ignored.**

### 5.1 Colour

| Token | Value | Use |
|---|---|---|
| `--surface` | `#fbf9f5` | page background |
| `--surface-low` | `#f5f3ef` | alternating sections, secondary buttons |
| `--surface-card` | `#ffffff` | cards, plates |
| `--primary` | `#26042f` | headings, dark section background |
| `--primary-container` | `#3d1a45` | icon boxes, primary buttons, inputs on dark |
| `--tertiary-deep` | `#590017` | wax-seal badges |
| `--on-surface` | `#1b1c1a` | high-contrast body |
| `--body` | `#4d444c` | default body text |
| `--outline` | `#7e747d` | muted text, borders |
| `--gold` | `#775a19` | antique-gold accent |
| `--gold-light` | `#fed488` | underline, gradients, highlights |
| `--gold-pale` | `#ffdea5` | dark-section accents, roman numerals |
| `--ink-on-dark` | `#f2f0ed` | body text on `--primary` |
| `--placeholder` | `#cfc3cd` | input placeholders |
| `--chip` | `#eae8e4` | chip backgrounds |
| `--error-text` | `#ffb2b7` | text on deep-red seals |
| `--on-dark-muted` | `#ad81b3` | guarantee badges in S7 |
| `--tenet-chip` | `rgba(254,212,136,0.3)` | tenet chips |
| `--overlay-40` / `--overlay-50` | `rgba(245,243,239,.4)` / `.5` | tinted card footers |

### 5.2 Typography

| Role | Family | Size / Line-height / Tracking |
|---|---|---|
| Eyebrow | Inter SemiBold | 10 / 14 / `1px`, uppercase |
| Button label | Inter Medium | 13 / 18 / `1.3px`, uppercase |
| Body | Newsreader | 16 / 26 |
| Body large | Newsreader | 19 / 30.88 |
| H1 | Playfair Display | `clamp(40 → 72px)` / 1.12 / `-0.025em` |
| H2 | Playfair Display Medium | 32 / 40 / `-0.8px` |
| H2 (S7) | Playfair Display | 48 / 56 |
| H3 | Playfair Display Medium | 24 / 32 |
| Blockquote | Playfair Italic | 32 / 44 / `-0.8px` |
| Reading sample | Newsreader Italic | 19 / 38 |

### 5.3 Spacing, radii, shadow

- **Radii:** 2px chips · 4px buttons/inputs/small cards · 8px cards ·
  12px pills/badges/icon boxes · 16px large cards.
- **Shadows:** card `0 1px 1px rgba(0,0,0,.05)` · elevated
  `0 20px 25px -5px rgba(0,0,0,.1), 0 8px 10px -6px rgba(0,0,0,.1)` · button
  `0 4px 6px -1px rgba(0,0,0,.1), 0 2px 4px -2px rgba(0,0,0,.1)` · inner
  `inset 0 2px 4px rgba(0,0,0,.05)`.
- **Layout:** content max-width 1280px, side padding 48px, section gap 64px,
  section vertical padding 112px (S1 pt64/pb128, S7 py128).

## 6. Page structure (the deliverable)

Seven sections, alternating `#fbf9f5` / `#f5f3ef`, with S7 dark `#26042f`.

| # | Section | Purpose |
|---|---|---|
| 1 | Hero | **The line, and only the line** — one centred H1 over the ambient glows. The ribbon, subtitle, CTAs, plate card, marginalia note and stamp described in the original Figma composition were removed on the owner's instruction (see `DECISIONS.md`); this row supersedes §6 for section 1. |
| 2 | The Five Royal Tenets | Manifesto grid — Authenticity, Elegance, Understated Regality, Freedom, **Peace** (dark card spanning 2 cols) |
| 3 | The Four Pillars | Bento grid — Private Thought Plate, Living Bookshelves, Distraction-Free Quill, **Public Salon** |
| 4 | Anatomy of a Thought Plate | Three features + annotated plate specimen |
| 5 | The Dual Ritual | Reading Cadence card + Writing Sanctuary card |
| 6 | Interactive Taste Test | The one working widget: title + body inputs with live plate preview |
| 7 | Grand Invitation | Dark CTA with email capture + three guarantee badges |

**All copy is taken verbatim from the Figma output.** Where the brief's
suggested copy differs (e.g. brief says "Begin your library." / "Explore
Aphorm."; Figma says "OPEN YOUR PERSONAL LIBRARY" / "READ THE PHILOSOPHY"),
**the Figma copy wins**, per brief §"Most important instruction".

## 7. Interactions (landing page)

| Interaction | Behaviour |
|---|---|
| Sandbox title/body inputs | Controlled React state; typing updates the live plate preview immediately |
| "AFFIX SEAL & TASTE" | Local feedback only — confirms inscription, increments the draft plate number. **No network, no storage claim.** |
| "OPEN YOUR PERSONAL LIBRARY" / "READ THE PHILOSOPHY" / "AFFIX SEAL" | In-page anchors (hero → pillars, hero → manifesto, S7 → top). No auth exists, so they must not dead-end or fake a signup. |
| Email field (S7) | Client-side format validation with an inline, accessible error message. On submit, show an understated confirmation. **Must not imply a real account was created.** |
| Focus states | Visible, keyboard-reachable on every interactive element. Keyboard focus draws the same gold underline as the pointer. |
| Nav / skip link | Keyboard-friendly; semantic landmarks. |
| Hover / press | Header and footer links draw a gold underline left→right (via `background-size`, `background-origin: content-box`, so it sits under the word rather than at the bottom of the 44px target). Both CTAs step up 1px on hover and press to `scale(0.985)` on `:active`. The header mark lifts to 1.08. All transitions collapse under reduced motion rather than being removed. |

## 8. Responsive behaviour

Do not scale the desktop layout down. Per breakpoint:

- **Desktop (≥1280):** 12-col grid, 48px gutters, marginalia note hangs into
  the left margin.
- **Laptop (1024–1279):** 12-col retained, tighter gutters, marginalia note
  moves into flow (it must never cause horizontal overflow).
- **Tablet (768–1023):** bento collapses 2-col → stacked; tenets 3-col → 2-col;
  dual ritual stacks.
- **Mobile (<768):** single column; hero plate padding reduces from 48px;
  CTAs stack full-width; all touch targets ≥ 44px; **no horizontal overflow at
  any width**; type scales down but keeps the editorial character.

## 9. Accessibility & acceptance criteria

The build is accepted when:

1. `npm run build` completes with **zero TypeScript errors** and zero lint
   errors.
2. All 7 sections render and match the Figma screenshot at desktop width
   (verify with a browser screenshot against the reference).
3. Page renders correctly at **1440, 1024, 768, and 390 px** with no
   horizontal scrollbar at any width.
4. Colour contrast meets WCAG AA for all body text and controls (the palette
   was designed for this; verify the muted `#7e747d` on `#fbf9f5` and
   `#ad81b3` on `#26042f` in particular).
5. Every input has a programmatic label; validation errors are announced.
6. All interactive elements are reachable and operable by keyboard, with a
   visible focus ring.
7. Semantic landmarks present (`header`, `main`, `section`, `footer`), one
   `h1`, heading levels not skipped.
8. No runtime request to `figma.com/api/mcp/asset/…`; all assets served
   locally.
9. No console errors or 404s on load.
10. `AGENTS.md`, `ROUTINE.md`, `start-server.sh` reflect the new Vite
    workflow; `docs/DECISIONS.md` records the three decisions.

## 10. Edge cases

- **Sandbox with empty inputs** → preview shows a placeholder state, not a
  broken card.
- **Very long typed input** → preview must not overflow its card; allow
  wrapping/scaling.
- **Marginalia note off-canvas** → clipped on desktop, reflowed on small
  screens.
- **Font loading failure** → serif/sans fallback stacks must keep the page
  legible and not cause layout shift far worse than a fallback swap.
- **S7 dark section contrast** → gold halo is decorative; text contrast must
  hold independently of it.
- **No JS / JS error** → the page's static content should still be readable.

## 11. Deferred (future phases, spec retained)

Brief §5.2–5.7: Authentication · Personal Library/Dashboard · Thought Editor ·
Thought Detail · Collections/Bookshelves · Rediscovery. Plus brief §6's
navigation model (Library, Collections, Rediscovery, Search, Settings) and the
functional interactions (create/edit thoughts, search/filter, create/open
collections, save feedback, empty/loading/error states). These become a new
spec revision when scoped.
