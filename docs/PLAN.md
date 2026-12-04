# PLAN — Aphorm Landing Page

Ordered tasks. **No code before `SPEC.md` is approved.**

Reference: `docs/SPEC.md` · Figma node `1:3` · design output file
`/home/lucifer/.local/share/opencode/tool-output/tool_20d33282a001AEXeuife3CgiFH` ·
assets in `.figma-assets/`.

---

## Phase 0 — Approval

- [x] **0.1** User reviews `docs/SPEC.md`.
- [x] **0.2** Resolve any open questions before scaffolding.

## Phase 1 — Scaffold

- [x] **1.1** Add `.gitignore` (Node, build output, `.figma-assets/` decision).
- [x] **1.2** Scaffold Vite + React + TypeScript in the repo root. Remove the
      now-superseded static `index.html` / `styles.css` content **only after**
      the new app builds (preserve the old page until proven working).
- [x] **1.3** Configure `tsconfig` strict, path aliases if needed, and scripts:
      `dev`, `build`, `preview`, `lint`, `typecheck`.
- [x] **1.4** Move `.figma-assets/*.svg` → `public/img/`. Give them
      semantic filenames (`icon-plate.svg`, `icon-quill.svg`, …).
- [x] **1.5** Add a linter/formatter (ESLint + Prettier) and verify
      `lint` / `typecheck` run clean on the scaffold.

## Phase 2 — Design tokens & base

- [x] **2.1** Write `src/styles/tokens.css` with the full token set from
      SPEC §5 (colour, type, spacing, radius, shadow).
- [x] **2.2** Load Playfair Display, Newsreader, Inter (weights + italics as
      used) via `@fontsource` packages or a preconnected stylesheet. Include
      the Liberation Serif Italic fallback for roman numerals.
- [x] **2.3** Global/base stylesheet: resets, `:root` defaults, focus-visible
      ring, `prefers-reduced-motion` handling, skip link.
- [x] **2.4** Verify tokens against the palette; confirm `DESIGN.md` prose is
      ignored (its colours are stale).

## Phase 3 — Component library

- [x] **3.1** Layout primitives: `Container`, `Section`, grid helpers.
- [x] **3.2** `Eyebrow`, `Button` (primary / secondary / dark-gold),
      `Chip`, `WaxSeal`, `ThoughtPlate`, `Card`.
- [x] **3.3** Responsive rules authored alongside each component (mobile-first
      media queries, not a final pass).

## Phase 4 — Sections

Build in visual order; read the design file section-by-section rather than
from memory.

- [x] **4.1** **Hero** (file L472–654) — glows, ribbon, H1 with italic/gold
      underline spans, CTAs, plate card, floating marginalia, bottom stamp.
- [x] **4.2** **Five Tenets** (L655–854) — 3-col grid, roman numerals, chips,
      dark spanning card for Peace.
- [x] **4.3** **Four Pillars** (L31–297) — 12-col bento with explicit
      row/column spans, icon boxes, inner preview graphics, Public Salon card.
- [x] **4.4** **Anatomy** (L855–1054) — *layout not yet read; read before
      implementing*.
- [x] **4.5** **Dual Ritual** (L298–471) — reader + writer cards, bullets.
- [x] **4.6** **Sandbox** (L1055–1131) — controlled inputs, live preview,
      seal feedback.
- [x] **4.7** **Grand Invitation** (L1132–1221) — dark section, halo, email
      form with validation, guarantee badges.

## Phase 5 — Responsive

- [x] **5.1** Laptop: reflow marginalia into flow; tighten gutters.
- [x] **5.2** Tablet: collapse bento and tenets; stack dual ritual.
- [x] **5.3** Mobile: single column, stacked CTAs, ≥44px targets, reduced
      plate padding.
- [x] **5.4** Verify **no horizontal overflow at 1440 / 1024 / 768 / 390**.

## Phase 6 — Accessibility

- [x] **6.1** Labels, error messaging, and live-region announcements for the
      two forms.
- [x] **6.2** Keyboard pass on all interactive elements + visible focus.
- [x] **6.3** Contrast audit (flag `#7e747d` on `#fbf9f5`, `#ad81b3` on
      `#26042f`).
- [x] **6.4** Semantic landmarks and heading hierarchy check.

## Phase 7 — Verification

- [x] **7.1** `npm run typecheck` → clean.
- [x] **7.2** `npm run lint` → clean.
- [x] **7.3** `npm run build` → zero errors.
- [x] **7.4** Screenshot each breakpoint; compare against the Figma reference.
- [x] **7.5** Confirm zero console errors / 404s; confirm no `figma.com/api`
      runtime requests.
- [x] **7.6** **Code review** (`reviewer`) + **security review** (`security`)
      before declaring done, per global AGENTS.md.
- [ ] **7.7** Run `web-design-guidelines` / `design-taste-frontend` finish gate
      against the built page. *(Not run — see Divergences.)*

## Phase 8 — Project docs & deploy

- [x] **8.1** Write `docs/DECISIONS.md` (stack, Public Salon, landing-only).
- [x] **8.2** Update `AGENTS.md` — new file map, Vite run commands, token
      guidance, "Figma is source of truth" note.
- [x] **8.3** Update `ROUTINE.md` — build/lint/typecheck become the
      post-change verification instead of "load the page".
- [x] **8.4** Update `start-server.sh` to run `npm run dev` (keep a
      static-preview fallback for `dist/`).
- [x] **8.5** Add `README.md` with run + build instructions.
- [ ] **8.6** Configure Cloudflare Pages: build `npm run build`, output `dist`.
      *(Settings documented in README/AGENTS/ROUTINE; dashboard config is the
      user's, and the user reviews locally before any push.)*
- [ ] **8.7** Append dated entry to `JOURNAL.md`; commit one concern per
      commit; push only when the user asks. *(Journal entry and commit split
      still pending.)*

## Explicitly out of scope

Auth · Dashboard · Thought Editor · Thought Detail · Collections detail ·
Rediscovery · any backend · dark mode. See SPEC §2 and §11.

## Divergences from this plan

Recorded so the checkboxes above stay honest.

- **1.4** assets went to `public/img/`, not `public/assets/`. The staging dir
  `.figma-assets/` stays gitignored; `public/img/` is the committed source of
  truth. Semantic names (`icon-quill.svg`, …) were applied.
- **1.5** ESLint only — **Prettier was not added**. Formatting a large
  first-time diff just before the initial commit would bury the real changes;
  introduce it separately if the repo ever gains a second contributor.
- **3.2** `Eyebrow`, `Chip` and `WaxSeal` were built, then **deleted** as dead
  code — every section styles its own eyebrow and chip inline, so the shared
  versions had no callers. The primitive layer is `Container`, `Button`,
  `Icon`, `Insignia`. `ThoughtPlate` / `Card` were never separate components;
  each section owns its markup.
- **7.7** the design finish gate was not run. Both audits (`reviewer`,
  `security`) plus Playwright verification and a manual screenshot comparison
  against the Figma reference covered the same ground.
- **8.6** Cloudflare Pages settings are documented but not configured; no
  deploy config file exists in-repo by design (dashboard-configured).
- **Colour tokens were adjusted for contrast**, which SPEC §5 did not
  anticipate: `--outline` `#7e747d` → `#756b74`, and a separate
  `--placeholder-on-light` `#756b74` (the Figma `#cfc3cd` was 1.70:1 on white).
  See `docs/DECISIONS.md`.

## Phase 9 — Polish & Ship (bounded pass, no redesign)

Scope: verify + ship the existing landing page to Cloudflare Pages on
`aphorms.casa`. No new sections, no rewritten copy, no new dependencies, no
backend, no dark mode. See `docs/SPEC-POLISH.md` for goals and acceptance
criteria.

- [ ] **9.1** Re-verify production hygiene: `npm run typecheck`, `npm run lint`,
      `npm run build` all exit 0 with no errors.
      Test: run all three; assert zero errors and `dist/` produced.
- [ ] **9.2** Responsive / overflow audit at 1440, 1024, 768, 390, 320 px.
      Test: `body { overflow-x: hidden }` present; media queries at 768px
      cover every section; no `width`/`min-width` that can exceed the viewport
      at 320px; manual browser check at each width for horizontal scrollbar.
- [ ] **9.3** Accessibility audit.
      Test: every `<input>`/`<textarea>` has a programmatic label (visible or
      `.visually-hidden` + `htmlFor`/`id`); status messages use `role="status"`
      + `aria-live="polite"`; `:focus-visible` styles exist on all interactive
      elements; semantic landmarks (`header`, `main`, `section`, `footer`);
      exactly one `<h1>`; heading levels not skipped (`h1` → `h2`, no `h3`
      directly under `h1`).
- [ ] **9.4** No `figma.com/api` runtime requests; all assets local.
      Test: `grep -rn "figma.com/api" src public index.html` returns nothing;
      icons referenced as `/img/<name>.svg`, mark as `/assets/aphorm-mark*.svg`.
- [ ] **9.5** Deploy documentation present.
      Test: `README.md` documents Cloudflare Pages build command
      `npm run build`, output directory `dist`, and `AGENTS.md` documents
      `npm install` / `npm run dev` / `npm run build`.
- [ ] **9.6** Commit all changes on `main` and push to GitHub.
      Test: `git status` clean after commit; `git push origin main` succeeds.

## Divergences from Phase 9

- **9.2** No Playwright installed in this environment, so breakpoint
  verification is CSS-level inspection plus a manual browser check at each
  width, not an automated screenshot diff.
- **DESIGN.md** and `IDEA.md` are left **untracked** per the existing
  `DECISIONS.md` / `AGENTS.md` record (`DESIGN.md` is deliberately not
  committed; `IDEA.md` is the user's idea doc, kept beside the repo but not
  part of the shipped site).

## Phase 10 — Whole-page parallax theme

Scope: add scroll-linked parallax on decorative layers across all 7 sections.
Content (text, cards, inputs) never moves. See `docs/SPEC-PARALLAX.md`.

No test framework exists and `SPEC-PARALLAX.md` forbids new dependencies, so
the parallax math is a pure, exported function covered by an assert-based
self-check run with plain `node` (not a test runner).

- [ ] **10.1** Pure parallax math: `parallaxOffset(scrollY, speed, clampPx)`
      exported from a new module, plus an assert-based self-check covering
      zero scroll, mid scroll, clamped bounds, negative scroll, and speed 0.
      Test: `node` self-check exits 0 with all asserts passing.
- [ ] **10.2** `useParallax` hook: rAF-throttled scroll listener; reads
      `--speed` from each `[data-parallax-layer]`; writes clamped
      `translateY` via inline style; guards `prefers-reduced-motion: reduce`
      and touch (`@media (hover: none)`) by skipping; cleans up listeners.
      Test: hook present, sections opt in via `data-parallax`.
- [ ] **10.3** Opt all 7 sections in: add `data-parallax` to each section in
      `App.tsx`; add `data-parallax-layer` + `--speed` to decorative elements
      (glows, hairlines, icons/emblems) per section CSS.
      Test: grep counts 7 `data-parallax` and ≥7 `data-parallax-layer`.
- [ ] **10.4** Parallax CSS: `will-change: transform` on layers; contain
      layout/paint so drifting layers never cause overflow; layers clamped to
      container.
      Test: build clean; `overflow-x: hidden` on body retained.
- [ ] **10.5** Coexistence with hero exit: hero glows parallax at
      `--speed: 0.15` while the hero line keeps its `--hero-progress` exit;
      no property conflict (separate elements / independent properties).
      Test: build clean; inspect Hero.css/Hero.tsx.
- [ ] **10.6** Re-verify: `npm run typecheck`, `npm run lint`, `npm run build`,
      plus the parallax self-check — all exit 0.
      Test: run all; assert zero errors.
- [ ] **10.7** Commit all changes on `main` and push to GitHub.
      Test: `git status` clean after commit; `git push origin main` succeeds.

## Divergences from Phase 10

- **Tests:** no test runner installed; parallax math covered by an
  assert-based self-check executed with `node`, per the no-new-dependencies
  constraint.
- **Touch disable:** handled via `@media (hover: none)` in CSS and a
  `matchMedia` guard in the hook; no separate touch library.
