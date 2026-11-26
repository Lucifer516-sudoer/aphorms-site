# AGENTS.md

Website for **Aphorm** — React + TypeScript + Vite. One landing page, no backend.

## Files
- `index.html` — Vite entry point (loads Google Fonts, `#root`, `/src/main.tsx`).
- `src/App.tsx` — page composition: `<Header/>`, seven `<section>`s, `<Footer/>`.
- `src/main.tsx` — `createRoot`, imports tokens + global CSS.
- `src/sections/*` — one `.tsx` + one `.css` per landing-page section
  (Header, Hero, Tenets, Pillars, Anatomy, DualRitual, Sandbox, Invitation, Footer).
- `src/components/ui.tsx` — shared primitives: `Container`, `Button`, `Icon`,
  `Insignia`. (`Eyebrow`, `Chip` and `WaxSeal` were removed as dead code —
  each section styles its own eyebrow/chip inline.)
- `src/styles/tokens.css` — the design tokens. **Source of truth for colour,
  type, spacing, radius, shadow.**
- `src/styles/global.css` — reset, body defaults, focus ring, `.skip-link`.
- `src/data/content.ts` — all copy (tenets, pillars, anatomy features, quotes).
- `public/img/*.svg` — 25 icons exported from Figma. Reference as `/img/<name>.svg`.
- `public/assets/aphorm-mark.svg` + `aphorm-mark-gold.svg` — the Aphorm mark
  ("The Ruled A"), plum for light backgrounds and gold for the dark Grand
  Invitation. Rendered by the `Insignia` primitive, which picks by `variant`.
- `public/favicon.svg` — same mark, plum on transparent.
- `public/assets/aphorm_app_icon_brand_logo.png` — the original app-icon
  artwork. **Unreferenced**; kept as the source asset.
- `docs/SPEC.md`, `docs/PLAN.md`, `docs/DECISIONS.md` — spec, plan, decisions.
- `DESIGN.md` — original design-system spec. **Untracked in git.**
- `start-server.sh` — local dev-server wrapper.
- `ROUTINE.md` / `JOURNAL.md` — recurring ritual and decision log.

## Run
```bash
npm install        # once
npm run dev        # http://localhost:5173
./start-server.sh  # same, plus xdg-open
./start-server.sh 3000
```

## Verify (run after every change)
```bash
npm run typecheck && npm run lint && npm run build
```
Build output goes to `dist/`. There are **no unit tests** — for UI behaviour,
drive it with Playwright (see `docs/SPEC.md` acceptance criteria).

## Read this before touching colours or fonts
- `DESIGN.md` is **not** what the site renders, and it contradicts itself: its
  YAML frontmatter matches the real Figma palette, its prose section does not
  (frontmatter `primary #26042f` vs prose `#3D1A45`). **Trust `tokens.css`,
  which was derived from the Figma file, not DESIGN.md's prose.**
- `src/styles/tokens.css` now implements the type, spacing, radius and shadow
  scales that DESIGN.md only described. Do not hard-code hex values in a
  section's CSS — add a token.
- Fonts load from the Google Fonts CDN in `index.html` (Playfair Display,
  Newsreader, Inter), so a build works offline but a **browser** needs network
  for webfonts. Fallback stacks are in `tokens.css`.
- `<meta name="theme-color">` is `#fbf9f5`, matching the Figma surface.

## Gotchas
- **This is no longer a build-less static site.** Cloudflare Pages needs
  build command `npm run build` and output directory `dist`.
- No `.gitignore`-less: a `.gitignore` exists (covers `node_modules/`,
  `dist/`, `.figma-assets/`). Don't commit those.
- Never reference `figma.com/api/mcp/asset/...` at runtime — those URLs expire
  in ~7 days. Always use `/img/<name>.svg`.
- `start-server.sh` is mode `755`. Keep it executable.
- CSS only bundles when its component is imported by `App.tsx` — a forgotten
  import silently produces unstyled markup.
- `src/styles/global.css` sets `scroll-behavior: smooth`; anchor-scroll tests
  need a wait of ≥2500ms (or `prefers-reduced-motion`).

## Git
Remote: `git@github.com:Lucifer516-sudoer/aphorms-site.git`.
Prefixes in use: `init:`, `feat:`, `fix:`, `docs:`, `chore:`.
Global instructions at `~/.config/opencode/AGENTS.md` require
`docs/SPEC.md`, `docs/PLAN.md`, `docs/DECISIONS.md` for non-trivial work —
all three now exist.
