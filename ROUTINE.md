# ROUTINE.md

Standing ritual for the agent. Run it **once in a while** — when a session has
finished meaningful work, when you notice drift, or when the user says to do
the routine. Nothing here is urgent; nothing here should block a normal task.

## Context to carry
- This is a **React + TypeScript + Vite** app rendering one landing page.
  Source lives in `src/`, shared tokens in `src/styles/tokens.css`, copy in
  `src/data/content.ts`, icons in `public/img/`.
- It is hosted on **Cloudflare Pages**. There **is** a build step: command
  `npm run build`, output directory `dist`. There is no server runtime and no
  deploy config in this repo. `start-server.sh` and `npm run dev` are local
  preview only.
- `DESIGN.md` is a full design system that partly contradicts itself and is
  **untracked**. `src/styles/tokens.css` is the implementation; when they
  disagree, `tokens.css` wins (it came from the Figma file).

## The ritual
1. **Look at state.**
   ```bash
   git status
   git log --oneline -10
   git diff            # plus unstaged/untracked review
   ```
2. **Decide if anything is wrong or was decided.** Typical finds: files left
   untracked, `DESIGN.md` drifting further from the implementation, a choice
   made mid-session that nobody wrote down, the deployed site differing from
   local.
3. **Write the decision down** in `JOURNAL.md` (format below).
4. **Commit** if step 1–3 produced something worth keeping. One concern per
   commit.
5. **Push** when the user wants it live on Cloudflare.

## JOURNAL.md
Create it if missing. Append entries; never rewrite or delete past entries.

- Entries are **newest first** (insert directly under the `# JOURNAL` heading).
- One entry per decision or notable observation — not a running chat log.

Format:

```markdown
# JOURNAL

## 2026-11-24 15:42
- Decided to keep DESIGN.md untracked until the palette conflict is resolved.
- Noted theme-color still matches styles.css, not the spec.

## 2026-11-20 09:15
- Set up ROUTINE.md and JOURNAL.md.
```

Rules:
- Heading is `## YYYY-MM-DD HH:MM` — local time, **no square brackets**.
- Each bullet is one complete sentence, starting with a verb where possible
  (`Decided`, `Noted`, `Fixed`, `Tried`).
- Skip the entry entirely if nothing was decided and nothing changed.

## Git expectations
- Prefix style already in use: `init:`, `feat:`, `fix:`, `docs:`, `chore:`.
- Branch for anything non-trivial; keep `main` deployable.
- Before committing: `git status` — no stray files, no secrets, no editor junk.
- `DESIGN.md` is deliberately untracked (see `docs/DECISIONS.md`). Do not
  commit it, and do not treat `?? DESIGN.md` in `git status` as a mistake.
  deliberately; don't let it sit in `??` for weeks without a decision.
