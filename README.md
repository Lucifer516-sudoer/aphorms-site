# Aphorm

> Every thought deserves a plate to be tasted.

A landing page for **Aphorm**, a quiet personal library of thoughts. Built as a
single responsive page from the Figma design reference, with no backend.

## Requirements

- Node.js 20+ and npm

## Run

```bash
npm install        # once
npm run dev        # http://localhost:5173
```

Or use the wrapper, which installs dependencies on first run and opens a
browser:

```bash
./start-server.sh          # port 5173
./start-server.sh 3000     # custom port
```

`xdg-open` fails silently when headless; the server still works.

## Verify

```bash
npm run typecheck    # tsc --noEmit, strict
npm run lint         # eslint
npm run build        # typecheck + vite build → dist/
```

There are no unit tests. UI behaviour is checked with Playwright against the
acceptance criteria in [`docs/SPEC.md`](docs/SPEC.md).

## Build and deploy

```bash
npm run build        # outputs static files to dist/
npm run preview      # serve the built output locally
```

Hosting is **Cloudflare Pages**:

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | 20+ |

There is no server runtime, no API, and no database. The site is a static
bundle.

## Project layout

```
index.html              Vite entry (fonts, #root)
src/
  main.tsx              createRoot + global styles
  App.tsx               section order for the page
  components/ui.tsx     Container, Eyebrow, Button, Chip, Icon, Insignia, WaxSeal
  sections/*.tsx|css    one pair per landing-page section
  styles/tokens.css     design tokens — source of truth for colour/type/space
  styles/global.css     reset, body defaults, focus ring, skip link
  data/content.ts       all page copy
public/img/*.svg        25 icons exported from Figma
docs/                   SPEC, PLAN, DECISIONS
```

## Design reference

The visual source of truth is the Figma file
[`9DSSNDowUjQc7OUk3NmkGp`, node `1:3`](https://www.figma.com/design/9DSSNDowUjQc7OUk3NmkGp/Untitled?node-id=1-3).
Where the written brief and the Figma file disagree, the Figma file wins.

**Do not** reference `figma.com/api/mcp/asset/...` URLs at runtime — they
expire after about a week. Icons live in `public/img/` and are referenced as
`/img/<name>.svg`.

## Notes for agents

See [`AGENTS.md`](AGENTS.md) for the file map, gotchas and verification
commands, [`ROUTINE.md`](ROUTINE.md) for the recurring ritual, and
[`docs/DECISIONS.md`](docs/DECISIONS.md) for why things are the way they are.

## Author

- Lucifer516-sudoer
