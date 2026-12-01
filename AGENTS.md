# AGENTS.md

## Rules

- Work only inside this repository. Never write to `C:`.
- Keep caches and temp files inside the repo (`.cache/`, `.tmp/`).
- Static site only: no server, no database, no secrets in the repo.
- Never commit personal documents or unredacted scans.
- Chat with the owner in Russian. All project artifacts are in English: specs, docs, code, comments, commit messages, UI copy.

## Stack

- Astro + TypeScript (strict) + content collections (Markdown/YAML).
- Five UI languages: English, Russian, Serbian, German, Bashkir. English at the root, the
  others under `/<locale>/`; all UI strings live in `src/i18n/`.
- Target URL `https://bat801.github.io/bat801/` (repo `bat801/bat801`), GitHub Pages via Actions.
  The `base` in `astro.config.mjs` must match the repository name; internal links use
  `withBase()` from `src/lib/paths.ts`.
- The root `README.md` is the GitHub profile page. This document and `SITE.md` cover the site.

## Languages

Five UI languages are implemented: English, Russian, Serbian, German, Bashkir. Native review
of the non-English copy is still open.

## Docs

- `docs/SPEC.md` — specification.
- `docs/ROADMAP.md` — phases and definition of done.
- `docs/FACTS.md` — canonical facts, corrections, privacy rules.
