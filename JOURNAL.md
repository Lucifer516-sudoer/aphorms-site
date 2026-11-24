# JOURNAL

## 2026-11-24 20:41
- Built the landing page from Figma node `1:3` as React + TypeScript + Vite, replacing the single static page with seven sections, a design-token layer, and a real build step.
- Moved all 25 Figma SVGs into `public/img/` under semantic names and wired every one into the markup, so there are no dead assets; `.figma-assets/` stays gitignored as staging only.
- Corrected two colours for WCAG AA — `--outline` to `#756b74` and a new `--placeholder-on-light` — and recorded every deviation from the design file in `docs/DECISIONS.md`.
- Deleted the unused `Eyebrow`, `Chip` and `WaxSeal` primitives along with their CSS rather than shipping a dead component layer.
- Added a `<noscript>` fallback and `public/favicon.svg` to close the `SPEC.md` §10 and §9.9 gaps both audits found.
- Corrected the 16:08 entry below: this site now has a build step, so Cloudflare Pages needs build command `npm run build` and output directory `dist`.
- Left `DESIGN.md` untracked on the user's instruction, and edited `ROUTINE.md` so `?? DESIGN.md` in `git status` reads as deliberate rather than unfinished.
- Deferred the security audit's medium finding — the confirmation copy implies a real reservation that never happens — as verbatim Figma copy, noted in `docs/DECISIONS.md` for revisit once a backend exists.

## 2026-11-24 16:08
- Verified and installed three design skills globally via `npx skills add -g -y`: `anthropics/skills@frontend-design`, `vercel-labs/agent-skills@web-design-guidelines`, `leonxlnx/taste-skill@design-taste-frontend`.
- Rejected `101-skills/superpowers@landing-page-design` (35 stars) and `autonnel/autonnel-skills@landing-page-conversion-audit` (9 stars) for failing the source-reputation check despite high install counts.
- Decided to skip `openai/skills@cloudflare-deploy`: this site has no build step, so Cloudflare serves the files as-is.
- Noted most popular web skills assume React/Next.js; this project is plain HTML/CSS, so design-oriented skills were chosen over framework ones.

## 2026-11-24 15:50
- Created AGENTS.md so future sessions ramp up without re-reading the whole repo.
- Created ROUTINE.md defining the recurring ritual and the JOURNAL.md format.
- Decided JOURNAL.md entries are newest-first, `## YYYY-MM-DD HH:MM`, no brackets.
- Noted DESIGN.md remains untracked and unimplemented; palette conflict still unresolved.
