# SPEC — Aphorm Landing Page: Polish Phase

Base spec: `docs/SPEC.md` (the landing page itself — approved and implemented).
This document scopes the **polish pass**: ship what exists, cleanly, on
`aphorms.casa` via Cloudflare Pages (free tier), with no redesign and no
backend.

## 1. Goals

1. **Ship the landing page to Cloudflare Pages** on the custom domain
   `aphorms.casa`, free tier. Build command `npm run build`, output directory
   `dist`.
2. **Verify visual fidelity** at 1440 / 1024 / 768 / 390 / 320 px: every one of
   the seven sections renders, no horizontal overflow, type keeps its editorial
   character at each width.
3. **Verify accessibility baseline**: WCAG AA colour contrast, every input
   programmatically labelled, validation errors announced, keyboard reachable
   with visible focus, semantic landmarks, one `h1`, no skipped heading levels.
4. **Verify production hygiene**: `typecheck` + `lint` + `build` all clean, no
   console errors or 404s on load, no `figma.com/api` runtime requests (all
   assets local).
5. **Document how to run/build/deploy** in `README.md` and `AGENTS.md`.

## 2. Non-goals

- **No redesign.** No new sections, no rewritten copy, no changed composition.
  The Figma file remains the visual source of truth; this pass refines edges,
  not structure.
- **No new dependencies.** React 19 + TypeScript + Vite only.
- **No backend, no auth.** No API, no database, no sign-up/sign-in. The
  invitation form stays client-side with an honest confirmation (already
  recorded as a deliberate exception in `docs/DECISIONS.md`).
- **No dark mode.** Light-only, per the existing spec.
- **No unit-test suite.** The page has none; behaviour is verified by the
  build + Playwright-style checks described in `docs/SPEC.md` §9.

## 3. Users

- Primary: first-time visitor on `aphorms.casa` deciding whether Aphorm is for
  them. Must grasp the identity within seconds.
- Secondary: the visitor using the "Taste a Thought" sandbox — the one working
  widget.

## 4. Constraints

- Stack stays React 19 + TypeScript + Vite; build output `dist/`.
- Host: Cloudflare Pages free, custom domain `aphorms.casa`.
- Fonts from Google Fonts CDN (already in `index.html`); fallback stacks in
  `tokens.css`.
- All SVG assets local under `public/img/` and `public/assets/`; no
  `figma.com/api` URLs.
- `color-scheme: light` only.

## 5. Acceptance criteria (done = all true)

1. `npm run build` completes with zero TypeScript errors, zero lint errors,
   zero vite-build errors.
2. All 7 sections render at 1440, 1024, 768, 390 and 320 px with no horizontal
   scrollbar at any width.
3. Colour contrast meets WCAG AA for body text and controls (in particular
   `--outline`/`--placeholder-on-light` on `--surface`, `--on-dark-muted` on
   `--primary`).
4. Every input has a programmatic label; validation errors are announced
   (`role="status"`, `aria-live="polite"`).
5. All interactive elements reachable and operable by keyboard with visible
   focus ring.
6. Semantic landmarks present (`header`, `main`, `section`, `footer`), one
   `h1`, heading levels not skipped.
7. No runtime request to `figma.com/api/mcp/asset/…`; all assets served locally.
8. No console errors or 404s on page load.
9. Cloudflare Pages deploy config present: build `npm run build`, output
   `dist` (documented; dashboard config is the user's).
10. `README.md` + `AGENTS.md` document `npm install`, `npm run dev`, `npm run
    build`, and the Cloudflare Pages settings.

## 6. Edge cases

- Sandbox empty inputs → preview shows placeholder state, not a broken card.
- Long typed input → preview wraps/scales, never overflows its card.
- No JS → `<noscript>` block shows the H1, subtitle and CTA; page stays
  readable.
- Font CDN unreachable → serif/sans fallback stacks keep the page legible.

## 7. What "polish" means here

Fix edges that keep the page from being ship-ready, scoped to:
- deploy configuration + documentation,
- accessibility + responsive verification at the five breakpoints,
- production hygiene checks.

Anything beyond this list (new animation, new section, rewritten copy, auth)
is a new spec, not this pass.

---

**To approve:** reply "approved" or list changes. On approval I will write
`docs/PLAN.md` polish tasks and execute them one by one.
