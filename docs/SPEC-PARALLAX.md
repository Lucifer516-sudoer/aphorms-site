# SPEC — Aphorm Landing Page: Whole-Page Parallax Theme

Base spec: `docs/SPEC.md` (the landing page — approved and implemented).
This document scopes the **parallax theme**: a cohesive, scroll-linked depth
layer across all seven sections, inspired by mkdocs-material's neat/clean/
fluid/fast aesthetic, tuned to Aphorm's five adjectives (Authenticity,
Elegance, Royal, Freedom, Peace).

## 1. Goals

1. **Whole-page parallax theme.** Every section carries subtle scroll-linked
   parallax on decorative layers (glows, hairlines, icons, background shapes)
   so content feels like it lives at different depths. The parallax is the
   core visual theme carried forward into the app.
2. **mkdocs-material qualities:** neat, clean, fluid, fast. No dizzying
   motion, no layout shift, no jank. Parallax is restrained and secondary to
   the typography.
3. **Five adjectives honored:** Peace (calm, not dizzying), Elegance
   (refined typography leads, motion supports), Royal (understated richness,
   no bling), Authenticity (content first), Freedom (no pressure, no forced
   motion).
4. **Reduced motion respected:** `prefers-reduced-motion: reduce` disables
   parallax entirely; nothing is hidden behind it.
5. **No new dependencies.** React 19 + TypeScript + Vite only.

## 2. Non-goals

- **No redesign of copy or structure.** The seven sections, their copy, and
  their composition stay as-is. Only decorative layers move.
- **No new sections.** Parallax is applied within existing section markup.
- **No backend, no auth.** Unchanged from the landing page spec.
- **No dark mode.** Light-only.
- **No mouse-follow parallax on content.** (Mouse-follow was Q1's default
  but conflicts with a cohesive scroll theme; if desired it can be added to
  the hero glow only as a later refinement.)

## 3. Users

Same as the landing page: first-time visitor on `aphorms.casa` deciding
whether Aphorm is for them, plus the sandbox user. Parallax must never
distract from reading the line or using the sandbox.

## 4. Constraints

- Stack: React 19 + TypeScript + Vite; build output `dist/`.
- Host: Cloudflare Pages free, custom domain `aphorms.casa`.
- Fonts: Playfair Display / Newsreader / Inter from Google Fonts CDN.
- All SVG assets local under `public/img/` and `public/assets/`.
- `color-scheme: light` only.
- No horizontal overflow at 1440 / 1024 / 768 / 390 / 320 px.
- WCAG AA contrast unchanged.

## 5. Design — parallax layers

Each section opt
s in with `data-parallax`. Inside, decorative layers get
`data-parallax-layer` with a `--speed` custom property (fraction of scroll
distance, 0 = fixed, 1 = moves with scroll). Recommended speeds:

| Layer type | `--speed` | Example |
|---|---|---|
| Background glow | 0.10–0.25 | hero glows, invitation halo |
| Hairline rule | 0.30–0.45 | section top edge rule |
| Icon / emblem | 0.40–0.60 | insignia, guarantee icons |
| Content (text, cards) | 0.00 | never moves — text stays readable |

Parallax is applied via `transform: translateY(...)` computed from
`window.scrollY`, throttled on rAF, clamped so layers never drift outside
their container. On touch devices (`@media (hover: none)` or below 768px)
parallax is disabled — touch scrolling already gives motion.

The existing hero scroll-exit (`--hero-progress` over first 60vh) coexists:
hero line exits as before; hero glows also parallax at `--speed: 0.15`.

## 6. Acceptance criteria (done = all true)

1. `npm run typecheck`, `npm run lint`, `npm run build` all exit 0 with zero
   errors.
2. All 7 sections have `data-parallax` and at least one `data-parallax-layer`
   with a `--speed` value.
3. No horizontal scrollbar at 1440 / 1024 / 768 / 390 / 320 px.
4. Under `prefers-reduced-motion: reduce`, parallax is fully disabled and
   no content is hidden or shifted.
5. On touch devices / below 768px, parallax is disabled.
6. No console errors or 404s on load.
7. WCAG AA contrast unchanged (parallax doesn't affect colour).
8. Content (text, cards, inputs) never moves — only decorative layers.

## 7. Edge cases

- **Fast scrolling:** parallax clamps to container bounds; layers never
  drift out of view or leave empty space.
- **Resize mid-scroll:** parallax recomputes on rAF; no stuck offsets.
- **No JS:** all layers static, content fully readable.
- **Reduced motion:** parallax off instantly, no transition fight.

## 8. What "core theme for the app" means

This parallax pattern (decorative layers at `--speed`, content fixed,
reduced-motion off, clamp to bounds) becomes the template reused when the
app (feed, library, editor) is built later. The landing page is the
reference implementation.

---

**To approve:** reply "approved" or list changes. On approval I will write
docs/PLAN.md parallax tasks and execute them one by one.
