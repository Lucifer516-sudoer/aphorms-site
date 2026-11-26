# DECISIONS

Recorded decisions for Aphorm. Newest first. See `SPEC.md` for requirements and
`PLAN.md` for the task order.

## 2026-11-26 — The hover layer

**Added** the pointer-and-keyboard feedback pass, green-lit after the hero
entrance landed.

**What shipped.**

- Header and footer links now **draw** their gold underline left to right.
  The header previously *appeared* a border; the footer *snapped* to gold
  with no transition at all.
- Both CTAs **step** up 1px on hover and **press** to `scale(0.985)` on
  `:active`.
- The header brand is an `<a>` that answered nothing at all; the mark now
  lifts to 1.08.

**The technique.** `background-size` + `background-origin: content-box`,
rather than a border or a `::after`. Three reasons: it is the same
drawn-rule gesture as the hero's gold rule and each section's hairline, so
the page keeps speaking one vernacular; `content-box` drops the rule *under
the word* instead of at the bottom of the 44px touch target; and it needs
no `position: relative` on the anchor.

**Measured rather than eyeballed.** The first pass left the footer rule
**16px** below a 10px-tall word while the header's was 7px — the footer
links had no padding at all, so their content box collapsed onto the full
44px target. Added `padding-block: 0.5rem` to match the header: gap now
8px, and both targets still measure 44px.

**Deliberately not done: cards do not lift.** The tenets, pillars and
ritual cards are `<article>` elements, not links. A lift would advertise an
affordance that does not exist — the design skill's "linked card lifts 2px"
rule applies only to cards that navigate.

**Deliberately not done: `.btn` is still unused.** No `<Button>` appears
anywhere in `src/`; the hero CTAs were its only callers and were removed
with the hero. Left in place per the earlier decision to keep it while the
hero is under iteration.

**Verification:** `typecheck` + `lint` + `build` green (40 modules, CSS
35.09 → **36.21 kB**) and Playwright **19/19** via
`/tmp/opencode/verify_hover.py` — underline parked at rest and drawn on
hover *and* on keyboard focus, 44px targets surviving the border removal,
footer transitioning at 0.2s, both CTAs stepping and pressing, brand
lifting, zero console errors, reduced motion still showing the underline
with its travel collapsed to 0.01ms, no overflow at 1440/390. The hero
suite still reports **35/35**.

## 2026-11-26 — The opening frame: an entrance, and a display-sized line

**Owner's complaint, verbatim:** *"BRO, I STILL FEEL THAT THE LANDING PAGE IS
NOT EVVEN NEAR ELEGANCE, AND DOESNT HAVE ANY KIND OF SLEEK ANIMATIONS TO
ATTRACT THE CUSTOMERS, WITHIN THAT FIRST 7 SECOND."*

**Measured before guessing.** Playwright sampled the first screen at 1s
intervals with no scrolling: t=1s changed 422,317 pixels (React mounting),
then **t=2s through t=6s changed zero**. `getComputedStyle` over
`.hero, .hero *` returned an empty set for both `animationName !== 'none'`
and `transitionDuration !== '0s'` — there was no motion anywhere in the hero,
because the only motion on the site was scroll-triggered. A visitor who does
not scroll got a frozen frame, indefinitely.

**The composition was also wrong, and the cause was the earlier reduction.**
The hero had been cut to the line alone, but **the line was never rescaled**:
it was still the Figma H1 at 48px, sized for a composition that also held a
plate card, a ribbon and two CTAs. Alone at 48px in a 1440 viewport it read
as body text that had got lost — a thin strip through the middle third with
365px of dead space below it.

**What shipped.**

- *Entrance (~2.2s, then it settles):* glows bloom (scale 0.94→1 + fade,
  1.4s); the headline rises 24px and fades over 0.9s **on two beats**, one
  line after the other, because the h1 is now two explicit block spans; the
  byline follows; at 1.15s a gold rule **draws left to right** under
  *plate to be tasted*. Then the glows drift on a ~30s alternate loop and ten
  fixed motes turn in the light, so the frame keeps breathing instead of
  going dead again the moment the entrance finishes.
- *Composition:* `--text-h1` `clamp(2rem, 5vw, 3rem)` →
  `clamp(2.5rem, 5.5vw, 4.5rem)` (40→72px); the accent's faint 2px
  `text-decoration` replaced with a gradient rule that can actually be
  drawn; glow stops lifted (plum `.1→.16` and `.15→.22`, rose `.1→.15`).

**The constraint that would have silently broken the scroll exit.** The exit
already writes `opacity` and `transform` on `.hero__title`,
`.hero__signature` and both glows, and a CSS `animation` with fill-mode
**outranks normal declarations**. Animating those same properties on those
same elements would have killed the exit with no error and no visual
warning. Resolved by keeping the two layers on separate elements or separate
properties:

- the entrance animates **inner wrappers** (`.hero__line` ×2,
  `.hero__signature-inner`) while the exit keeps the **outer** elements;
- for the glows, the entrance uses the **independent** `scale` / `opacity` /
  `translate` properties, which compose with `transform` rather than
  competing with it — so the bloom, the drift and the scroll all coexist.

`docs/SPEC.md` §2 previously read *"One scroll effect, and no more"* — that
line no longer described what ships, so it was rewritten rather than left to
contradict the code, and §5.2's H1 row was updated to the new clamp.

**Deliberately unchanged:** the hero stays the line alone. No CTAs, cards or
ribbon came back — this was a repair of the frame, not a rebuild of the
composition. `SPEC.md` §6 and the Figma node still describe the fuller
original for section 1.

**One bug found while verifying, not in the site but in the toolchain.**
Every entrance animation using `var(--ease-out)` silently failed in dev: the
token was in `src/styles/tokens.css` and in the production build, but Vite's
transform cache was serving a stale copy to the browser, so `--ease-out`
resolved to an empty string and the whole `animation` shorthand became
invalid-at-computed-value-time (`animation-name: none`, `duration: 0s`) —
while `animation-delay`, set by a separate longhand rule, still reported
correctly. Symptom was misleading: the motes, which do not use `--ease-out`,
animated fine. `touch src/styles/tokens.css` invalidated the cache.

**Verification:** `typecheck` + `lint` + `build` green (40 modules, CSS
33.48 → **35.09 kB**) and Playwright **35/35** via
`/tmp/opencode/verify_hero.py`. The frame now moves **571,850 pixels**
between mount and mid-arrival. Also asserts: two lines on different beats,
the rule drawn by a named animation, 10 motes, and — the regression this
whole design exists to prevent — after scrolling to 60vh the *outer* title
is at opacity 0 while the *inner* line is still at 1. Reduced-motion shows a
static, fully visible hero with `--hero-progress` never set. No console
errors. Zero horizontal overflow at 1440/1024/768/390.

## 2026-11-26 — The logo: "The Ruled A"

**Replaced** the app-icon PNG with a purpose-built lettermark, using the
`svg-logo-designer` skill (installed project-locally at
`.agents/skills/svg-logo-designer/`) after the owner rejected the earlier
A/B/C options with *"Designing a logo is a tedious process … use this skill,
to design the logo that suits the projects look."*

Three concepts were drawn and shown on a contact sheet at 96/48/32/24/16 px
on both backgrounds: **The Ruled A**, **Affix Seal** (circular plum disc with
a gold ring) and **The Plate** (the old squircle stripped down). The owner
chose **The Ruled A**.

**What it is:** an A whose crossbar runs *past* both legs — a ledger rule the
letter stands on rather than a strike through it, echoing the hairline that
draws itself at each section edge. Strokes are 7 and 5 units on a 64-unit
grid, so they hold at 16px; no star, no arcs, no pen-nib slit, no hairline
border, no gradient, no shadow.

**What it fixes.** The old mark was a finished app icon used as a logo: its
two near-parallel arcs merged below40px so the crossbar vanished, the star
filled the counter so the A stopped reading as an A, and three effects
(gradient, shadow, border) fought on a 30px element.

**Two files, because there is no container to carry the colour.**
`aphorm-mark.svg` (plum `#26042f`) for parchment, `aphorm-mark-gold.svg`
(`#ffdea5`) for the dark Grand Invitation — the `Insignia` primitive picks
between them with a `variant` prop. `favicon.svg` is the same mark.

**Deliberately kept:** `aphorm_app_icon_brand_logo.png` is now unreferenced
but stays in `public/assets/` as the original artwork. Say the word to
delete it.

## 2026-11-25 — One scroll effect: hero exit and section arrival

**Added** a single scroll effect on the owner's request for "a scrolling
effect, that is done as soon as the user scrolls down, the first 7 seconds
matters". It has two movements:

- **Hero exit.** Over the first 60vh of scroll the line and byline lift 48px
  and fade out, while the two ambient glows translate *downward* and so lag
  the text — depth rather than a uniform slide. `Hero.tsx` writes
  `--hero-progress` on `<html>` from one rAF-throttled scroll listener.
- **Section arrival.** Each section's top edge draws a hairline left to right
  (`background-size` 0% → 100%), then its `h2` rises 10px and fades in. Body
  copy, cards and plates are deliberately left alone.

**Why the cards stay still.** Fading each card up on a stagger is the most
recognisable "generated page" pattern there is, and this design is built on
restraint. A drawn rule and an arriving heading are structural — a ruled line
in a ledger, which is this product's own vernacular. If it reads too quiet,
adding the cards is a small change.

**No dependencies.** SPEC §4.2 forbids an animation library, so this is one
`IntersectionObserver` (`src/hooks/useReveal.ts`) and one scroll listener.

**Content can never be trapped behind an animation that did not run.** The
hidden rules are fenced twice: under `.has-js` (set on `<html>` by
`main.tsx`, so a page with no scripting shows everything) and inside
`@media (prefers-reduced-motion: no-preference)`, so motion-sensitive
visitors never meet a hidden state at all. Reduced-motion also skips the
scroll listener entirely.

**SPEC amended.** §2 previously read "No animation beyond what the design
implies. Avoid excessive motion." — that is now the opposite of what ships,
so it was rewritten rather than left to contradict the code.

## 2026-11-24 — Hero reduced to the line alone, and the real brand mark adopted

**Two changes on the owner's instruction, both deliberate deviations from the
Figma file.**

**1. The hero is now the quote and nothing else.** Removed: the proclamation
ribbon, the subtitle, both CTAs, the tasting-plate card, the floating
marginalia note and the bottom stamp. What remains is the H1, centred, over
the two ambient glows. `SPEC.md` §6 and the Figma node both describe the full
composition; this supersedes them for section 1. The `<noscript>` block in
`index.html` keeps its subtitle and CTA — without React it is the *entire*
page, not just the hero.

**2. The line itself changed** from "Every thought *deserves* a plate to be
tasted" to "Every thought *needs* a plate to be tasted". Applied everywhere the
line appears: the H1, `<title>`, the `<noscript>` H1, the footer tagline and
the README tagline. ("tsated" in the original instruction was confirmed as a
typo.)

**3. The hand-drawn insignia is gone.** `Insignia` now renders
`public/assets/aphorm_app_icon_brand_logo.png` — the owner's real mark, a
plum squircle carrying a gold quill-compass "A". It was moved from the
repo-root `assets/` folder to `public/assets/` so `vite build` ships it: a
repo-root folder is served in dev and silently404s in `dist/`. This retires
the "header, footer and insignia are inventions" entry below — the header and
footer still are, the insignia no longer is.

**Left alone on purpose:** `Button` and its `.btn*` rules are now unused
(hero CTAs were the only callers) but kept, since the hero is under active
iteration; five icons (`icon-cta-open`, `icon-cta-read`, `icon-lock`,
`icon-clock`, `icon-bookmark`) are likewise unreferenced but retained as
assets.

## 2026-11-24 — Colour tokens adjusted for contrast

**Changed** four colour values away from the Figma originals, because
`SPEC.md` §9.4 asks for WCAG AA and two of the source values failed it:

| Token | Figma | Shipped | Why |
|---|---|---|---|
| `--outline` | `#7e747d` | `#756b74` | 4.05–4.49:1 → 4.61–5.11:1 on `--surface` |
| `--placeholder-on-light` | *(none)* | `#756b74` | Figma `#cfc3cd` is 1.70:1 on white |
| `--gold-deep` | *(none)* | `#5f4815` | was a hard-coded hover hex in `ui.css` |
| `--shadow-lifted` | *(none)* | `0 10px 15px -3px rgba(0,0,0,.1)` | was a hard-coded `drop-shadow` in `Tenets.css` |

`--placeholder` (`#cfc3cd`) is retained for the dark input in the Grand
Invitation, where it measures 8.62:1. The focus ring inside that dark section
was also switched to `--gold-light`, since `--gold` on `--primary` is 2.86:1
and sits under the 3:1 non-text floor.

These are deliberate deviations from the design file, not oversights.

## 2026-11-24 — Unused design tokens kept

**Retained** `--space-xs`, `--space-sm`, `--space-md`, `--space-lg`,
`--space-xl`, `--reading-max` and `--leading-quote` even though no rule uses
them yet. `SPEC.md` §5 promises a spacing scale, and the sections currently
carry the Figma file's own rem values. Retrofitting them now would churn every
section's CSS for no visual change; adopt them when the next section is built.

## 2026-11-24 — Tablet bento stays two-column

**Read** the ambiguous `SPEC.md` §8 line — "bento collapses 2-col → stacked" —
as: two columns through the whole tablet band (768–1023), single column below
768. The Figma grid is 12 columns with A/B on row 1 and C/D on row 2, so
keeping two columns at tablet is the closer match. Recorded because the spec
wording could also be read the other way.

## 2026-11-24 — No-JS fallback and favicon added

**Closed** two gaps the audits found against `SPEC.md`:

- **§10 wants the page readable without JavaScript; §2 says client-rendered
  SPA.** Resolved with a `<noscript>` block in `index.html` carrying the H1,
  the subtitle and the primary CTA, styled from token variables with literal
  fallbacks. It only shows when scripting is off, so it costs nothing at runtime.
- **§9.9 requires no 404s on load**, but no `<link rel="icon">` existed, so
  `/favicon.ico` failed on every request. Added `public/favicon.svg` — a
  hand-drawn plum tile with a gold "A", matching the `Insignia` primitive.

## 2026-11-24 — Success copy claims a reservation that never happens (accepted)

**Accepted** a known conflict between `SPEC.md` §7 and the Figma wording, on the
user's instruction to ship as-is. The security audit flagged it: the invitation
form confirms with "Your private vault is reserved. Watch for the seal." and the
sandbox with "Sealed into the private ledger." plus a folio number, while
nothing is stored or transmitted — there is no backend, no `fetch`, no
`localStorage`, no cookies. `SPEC.md` §7 requires that the confirmation "must
not imply a real account was created"; the copy does exactly that.

**Why it stands:** the strings are verbatim from the Figma file, and the
"Figma is the source of truth" decision outranks the spec here. Rewording would
break visual fidelity for a page whose entire purpose this pass is to reproduce
that design.

**What this does not excuse:** it is not a vulnerability — no data is collected,
so nothing can leak. It is a copy-honesty issue only.

**Revisit when** a real backend exists. At that point either wire the form to
it (making the copy true) or rewrite both strings. Until then, do not re-flag
this in review; it is a recorded, deliberate exception.

## 2026-11-24 — Build the landing page from the Figma file

**Decided** to treat the Figma file
(`9DSSNDowUjQc7OUk3NmkGp`, node `1:3`) as the visual source of truth over the
prose in the design brief wherever the two disagreed. The brief is the product
specification; the Figma file is the design specification.

## 2026-11-24 — React + TypeScript + Vite

**Chose** React 19 + TypeScript + Vite when asked to pick the stack. The brief
preferred React and reusable components; Vite keeps the build to a single
command and avoids framework conventions a one-page site does not need. The
project previously had no build step — this adds `package.json`, `src/`, and a
`dist/` output, so Cloudflare deploy settings change to build command
`npm run build`, output directory `dist`.

## 2026-11-24 — Fonts via Google Fonts CDN

**Chose** a single `<link>` in `index.html` over self-hosting the WOFF2 files.
Zero dependencies and no asset pipeline, at the cost of an external runtime
request. `tokens.css` carries serif/sans fallback stacks so the layout holds if
the CDN is unreachable.

## 2026-11-24 — Landing page only, for now

**Scoped** this pass to the seven sections the Figma file actually designs.
Authentication, the library/dashboard, the thought editor, thought detail,
collections and rediscovery from the brief are deliberately not built; the
brief stays on file as the specification for a later phase.

## 2026-11-24 — The Public Salon stays as the fourth pillar

**Kept** "The Public Salon" as Chamber IV because the Figma card is designed
and written, even though the brief lists "Rediscovery & Connections" as the
fourth product pillar. The user confirmed the Figma design wins.

## 2026-11-24 — Header, footer and insignia are inventions

**Added** three elements the Figma file does not contain:

- **Header.** The Figma root reserves an 80px band (`pt-80px`) with nothing in
  it. Filled with a wordmark, the insignia and four anchor links.
- **Footer.** No footer exists in the file. Added one carrying the tagline,
  the same anchor links, and the original `- Lucifer516-sudoer` signature from
  the repo's first commit.
- **Insignia.** Both logo objects in Figma are named "Aphorm Royal Insignia
  Logo" but export as empty boxes — there is no artwork to extract. The
  rendered mark is a hand-drawn inline SVG: a plum `#3d1a45` rounded tile with
  a `#ffdea5` serif "A".

All three are deliberate deviations, not oversights. Each should be re-checked
against Figma if a logo asset is ever added to the file.

## 2026-11-24 — `DESIGN.md` palette conflict left unresolved

**Noted** that `DESIGN.md`'s YAML frontmatter and its prose disagree on the
core palette: frontmatter gives `primary #26042f`, `secondary #775a19`,
`tertiary #320009`; the prose claims `#3D1A45`, `#C5A059`, `#8E2838`. The
frontmatter matches the Figma file exactly, so `src/styles/tokens.css` was built
from the frontmatter/Figma and the prose was ignored. The prose has not been
corrected — that is a separate cleanup.

## 2026-11-24 — `DESIGN.md` stays untracked for now

**Left** `DESIGN.md` untracked (`git status` → `?? DESIGN.md`), continuing the
call recorded in `JOURNAL.md`. It describes an unimplemented design system and
partly contradicts what now exists in `tokens.css`; committing it as-is would
make it look authoritative. Either correct it and commit, or replace it with a
pointer to `tokens.css`.
