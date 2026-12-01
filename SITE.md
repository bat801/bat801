# Portfolio site (bat801/bat801)

Personal portfolio of **Batyr Nuriev** — C#/.NET developer and R&D specialist in applied AI,
computer vision, GIS, augmented reality and digital twins.

The site is a static Astro build deployed to GitHub Pages. It presents selected engineering
projects as case studies, the research record, the startup and grant, a printable CV and a
grouped list of credentials. The interface is available in five languages — English, Russian,
Serbian, German and Bashkir — with English at the root and every other locale under
`/<locale>/`.

- Production URL: <https://bat801.github.io/bat801/> (live)
- Status: five languages deployed and verified live at the production URL
- Content source of truth: [`docs/FACTS.md`](docs/FACTS.md)
- The repository root also holds the profile `README.md` shown on the GitHub profile page; this
  document covers the site itself.

## Current status

| Area          | State                                                                                                   |
| ------------- | ------------------------------------------------------------------------------------------------------- |
| Pages         | 76 built pages: 16 English routes plus the same set in Russian, Serbian, German and Bashkir             |
| Content       | 8 projects, 6 publications, 7 credentials, 9 events, 5 education entries (English, with a visible note) |
| Checks        | `astro check` clean, build clean, 0 broken links, 0 missing anchors, 0 HTML problems                    |
| Accessibility | Lighthouse 100/100/100 on all five locales and every English page type (desktop preview)                |
| SEO           | Canonical URLs, reciprocal `hreflang`, Open Graph, Twitter cards, JSON-LD `Person`, sitemap, robots.txt |
| CV            | Five two-page A4 PDFs with a selectable text layer, one per locale, in `public/cv/`                     |
| Deployment    | Deployed with GitHub Actions; Pages source is GitHub Actions                                            |
| Languages     | English, Russian, Serbian, German, Bashkir; persistent language switcher                                |

## Requirements

- Node.js 22 or newer (the CI workflow pins Node 22)
- npm 10 or newer
- Any modern browser; a Chromium browser is needed only to regenerate the CV PDF and the
  Open Graph image

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321/
```

Build and inspect the production output:

```bash
npm run build
npm run preview    # serves dist/ on http://localhost:4321/
```

## Scripts

| Command                        | What it does                                                                                                                        |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`                  | Astro development server with hot reload                                                                                            |
| `npm run build`                | Static build into `dist/`, including the sitemap                                                                                    |
| `npm run preview`              | Serves the built `dist/` locally                                                                                                    |
| `npm run check`                | Astro and TypeScript diagnostics in strict mode                                                                                     |
| `npm run check:links`          | Verifies internal links, anchors and external URLs in `dist/`                                                                       |
| `npm run check:links:internal` | Internal links and anchors only, no network access                                                                                  |
| `npm run check:html`           | Structural checks on the built pages: titles, descriptions, canonical links, one `h1`, unique ids, image alt text, JSON-LD, sitemap |
| `npm run verify`               | `check` + `build` + `check:html` + `check:links`, the full local gate                                                               |
| `npm run format`               | Prettier over the repository                                                                                                        |
| `npm run format:check`         | Prettier in check mode                                                                                                              |

### Windows notes

PowerShell may block `npm.ps1` through the execution policy. Use `npm.cmd` instead:

```powershell
npm.cmd run dev
```

Keep the npm cache and temporary files inside the repository, per `AGENTS.md`:

```powershell
$env:npm_config_cache = "$PWD\.cache\npm"
$env:TMP = "$PWD\.tmp"
$env:TEMP = "$PWD\.tmp"
```

Both directories are ignored by git.

## Repository structure

```text
.
├─ README.md                      GitHub profile page, maintained separately
├─ SITE.md                        this document
├─ AGENTS.md                      repository rules
├─ .github/workflows/deploy.yml   verify, build and deploy jobs
├─ docs/
│  ├─ FACTS.md                    canonical facts, corrections, privacy rules
│  ├─ ROADMAP.md                  phases, status, definition of done
│  └─ SPEC.md                     full technical specification
├─ public/
│  ├─ cv/batyr-nuriev-cv.pdf      generated two-page CV (English)
│  ├─ cv/batyr-nuriev-cv-ru.pdf   Russian CV; sr, de and ba follow the same pattern
│  ├─ og/og.png                   generated 1200 × 630 social preview
│  ├─ favicon.svg
│  └─ robots.txt
├─ scripts/
│  ├─ check-html.mjs              structural checks on the built pages
│  ├─ check-links.mjs             link, anchor and external URL checker
│  └─ og.html                     source template for the Open Graph image
├─ src/
│  ├─ assets/portrait.jpg         portrait used on the home and about pages
│  ├─ assets/work/                optimised case-study screenshots
│  ├─ components/                 Header, Footer, SectionHeading, Metric, ProjectCard,
│  │                              PublicationItem, CredentialCard, ArtifactRow, Tag
│  ├─ content/                    YAML collections (see below)
│  ├─ data/profile.ts             name, role, positioning, contacts, languages
│  ├─ data/skills.ts              skill groups and research areas
│  ├─ data/workImages.ts          maps media ids in YAML to imported image files
│  ├─ i18n/en.ts                  English UI strings and the Dictionary type
│  ├─ i18n/{ru,sr,de,ba}.ts       translated dictionaries, typed against English
│  ├─ i18n/index.ts               locale list, dictionary lookup, locale path helpers
│  ├─ layouts/BaseLayout.astro    metadata, hreflang, JSON-LD, theme and locale bootstrap
│  ├─ lib/citations.ts            APA, GOST and BibTeX generation
│  ├─ lib/dates.ts                date range formatting
│  ├─ lib/meta.ts                 page title helper
│  ├─ lib/paths.ts                base prefix, locale prefix, CV PDF path
│  ├─ pages/                      English routes
│  ├─ pages/[locale]/             ru, sr, de and ba routes over the same page views
│  └─ styles/global.css           design tokens, layout, components, print styles
├─ astro.config.mjs               site URL, trailing slashes, i18n, sitemap
├─ package.json                   scripts, dependencies, Node 22 engine
├─ src/content.config.ts          Zod schemas for every collection
└─ tsconfig.json                  strict TypeScript
```

## Routes

| Route           | Purpose                                                                                                                |
| --------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `/`             | Hero, key metrics, three selected projects, research areas, recent publications, about teaser, contact                 |
| `/work/`        | All projects with client-side domain filters and an "Other projects" list                                              |
| `/work/<slug>/` | Case study: cover screenshot, problem, approach, key decisions, outcomes, next steps, stack, artifacts                 |
| `/research/`    | Research statement, areas, filtered publications with abstracts and citations, software registration, events, profiles |
| `/startup/`     | Ufa Air Digital Twin: problem, product, grant facts, role, milestones, roadmap, links                                  |
| `/about/`       | Bio, education timeline, languages, working style, location, skills                                                    |
| `/recognition/` | Degrees, diplomas, certificates, awards, grants, olympiads with verification links                                     |
| `/cv/`          | Printable CV; the same content as the PDF                                                                              |
| `/404.html`     | Not found page                                                                                                         |

All routes use trailing slashes (`trailingSlash: 'always'`). Case studies are generated from
the `projects` collection through `getStaticPaths()`, so adding a project creates its page.

Every route except `/404.html` has a translated twin under `/<locale>/`, where `<locale>` is
`ru`, `sr`, `de` or `ba`. The locale routes import the English page components as views and
pass the active locale down, so there is a single implementation of each page.

`/404.html` is a single catch-all: GitHub Pages answers every missing path, including
`/ru/...`, with that one file. It ships all five translations and applies one before paint —
switching `<html lang>`, title, description, heading, message and button labels — using the
locale in the URL, or the visitor's stored choice when the URL has no prefix. A language row
links to each locale's home page.

## Internationalization

English is served at the root. Astro i18n is configured for `en`, `ru`, `sr`, `de` and `ba`
with `prefixDefaultLocale: false`, so every translated page lives under `/<locale>/`.

- All UI strings are dictionaries in `src/i18n/`. `en.ts` exports the `Dictionary` type and
  the other four files are annotated with it, so a missing or extra key fails `astro check`.
- `src/i18n/index.ts` lists locales and exposes `getDictionary()`, `localizedPath()` and
  `localeFromPath()`. `src/lib/paths.ts` adds `withBase()`, `localeHref()`, `stripLocale()`
  and `cvPdfPath()`.
- `BaseLayout` emits `lang`, a locale-aware canonical URL, reciprocal `hreflang` alternates for
  all five locales plus `x-default`, and `og:locale` / `og:locale:alternate`.
- The header language switcher links to the same page in every locale, records the choice in
  `localStorage`, and marks the current language with `aria-current`. A stored non-English
  choice redirects the root URL to that locale on the next visit.
- SEO metadata (titles, descriptions, Open Graph) is translated; the social preview image is
  shared and its alt text is localized.
- Content collections remain English. Non-English pages show a localised note
  (`common.contentNote`) stating that project details, publications and documents are in
  English. The startup page is fully translated and omits the note.
- One CV PDF exists per locale. The download button on each localized page points at that
  locale's file; all five are generated from the built CV pages.

Translations are implementation-complete but still need native review, which remains open in
`docs/ROADMAP.md`.

## Content model

Collections are YAML files loaded with Astro's `file()` loader and validated by Zod in
`src/content.config.ts`. A schema violation fails the build.

| File                            | Collection     | Entries | Key fields                                                                                                                                                                        |
| ------------------------------- | -------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/content/projects.yaml`     | `projects`     | 8       | title, tagline, role, period, status, domains, stack, links, summary, problem, approach, decisions, outcomes, next, media, featured, order, relatedPublication, relatedCredential |
| `src/content/publications.yaml` | `publications` | 6       | title, titleEn, authors, venue, kind (`journal`/`conference`/`software`), year, pages, doi, elibraryId, url, language, abstract                                                   |
| `src/content/credentials.yaml`  | `credentials`  | 7       | title, issuer, year, kind (`degree`/`diploma`/`certificate`/`award`/`grant`/`olympiad`), verifyUrl, note                                                                          |
| `src/content/events.yaml`       | `events`       | 9       | name, city, country, start, end, kind, role, url                                                                                                                                  |
| `src/content/education.yaml`    | `education`    | 5       | institution, degree, program, years, result, thesis, note                                                                                                                         |

Profile-level data lives in `src/data/profile.ts` and `src/data/skills.ts` because it is used
by several pages at once.

### Content rules

These rules come from `docs/FACTS.md` and are not negotiable:

- Six publications (three journal, three conference) plus **one software registration**
  (RU 2025684125). The registration is **not** a patent, and the word "patent" must not
  appear on the site.
- The Student Startup grant is a **funded place on the reserve list**, top 21% of 12,600
  applications. Never imply first place or "winner".
- CellHunter uses Cellpose 3.0.7. YOLO is experimental and does not detect cells with stock
  weights.
- Documents appear as names with verification links. No scans, no phone number, no postal
  address, no identity data.
- One canonical email only: `bat20039@gmail.com`. The legacy address is private.
- The flagship set is six projects, including TTS Postcard. BLZ is the owner's own project,
  published under the BlizzardBrotherhood alias.
- Company naming: `ООО «БИИКС» (BeeX)` on first mention, then `BeeX`. Never publish company
  registration numbers or the registered address.
- Case-study screenshots come from `main_projects/` and are copied into `src/assets/work/`.
  Alt text and captions are content and live in `projects.yaml`; the file map is
  `src/data/workImages.ts`.

When a fact changes, update `docs/FACTS.md` first, then the content file.

## Design system

"Scientific journal meets engineering blueprint": warm paper background, serif display type,
teal accent, hairline rules, numbered section headings and monospaced metadata.

- Fonts are self-hosted through Fontsource: Inter (sans), Source Serif 4 (display),
  JetBrains Mono (metadata). No external font requests.
- Light and dark themes are driven by `data-theme` on `<html>`; the choice is stored in
  `localStorage` and applied before first paint to avoid a flash.
- Tokens, components and print rules live in a single `src/styles/global.css`.
- Motion is minimal and respects `prefers-reduced-motion`.
- No UI framework: the only JavaScript is a theme toggle, mobile menu, project and
  publication filters, citation copy, the print button and the 404 locale switch.

## SEO and metadata

- Unique `<title>` and description per page through `BaseLayout`.
- Canonical URL on every page, `hreflang` alternates, `og:url`, `og:image` with dimensions,
  `og:locale`, Twitter `summary_large_image`.
- JSON-LD `Person` with name, role, location, email, languages and profile links.
- `sitemap-index.xml` generated by `@astrojs/sitemap`; `robots.txt` points at it.
- `noindex` is applied to the 404 page.
- Social preview image: `public/og/og.png`, 1200 × 630.

## Accessibility and performance

Verified with Lighthouse against the production preview. All English page types were audited,
including every case study and the 404 page, and the five locale home pages were audited
separately. The table lists one row per page type:

| Page        | Accessibility | Best practices | SEO |
| ----------- | ------------- | -------------- | --- |
| Home        | 100           | 100            | 100 |
| Work        | 100           | 100            | 100 |
| Case study  | 100           | 100            | 100 |
| Research    | 100           | 100            | 100 |
| Startup     | 100           | 100            | 100 |
| About       | 100           | 100            | 100 |
| Recognition | 100           | 100            | 100 |
| CV          | 100           | 100            | 100 |
| RU/DE/BA/SR | 100           | 100            | 100 |

Implementation notes:

- Skip link, one `<main>`, semantic landmarks, sequential headings (`h1` → `h2` → `h3`).
- The brand link has a visible text label, so its accessible name matches the visible text.
- Filter buttons use `aria-pressed`; the mobile menu is a native `<details>` element.
- Touch targets are at least 24 px; focus states are always visible.
- Contrast meets 4.5:1 for body text in both themes.
- The portrait has descriptive alt text; decorative icons are `aria-hidden`.
- Images are served as WebP with width descriptors; the hero image is eager, others lazy.
- No render-blocking third-party requests; fonts are self-hosted through Fontsource and served
  with `font-display: swap`.
- Performance was not benchmarked in this pass; the in-app Lighthouse tool audits
  accessibility, best practices and SEO only.

## CV PDF

Five PDFs live in `public/cv/`: `batyr-nuriev-cv.pdf` for English and
`batyr-nuriev-cv-{ru,sr,de,ba}.pdf` for the other locales. Each is generated from that
locale's `/cv/` page with the print stylesheet in `src/styles/global.css`. Every document is
exactly two A4 pages and contains a selectable text layer (ToUnicode maps are embedded), so
ATS parsers can read it.

Regenerate after any CV content change:

```powershell
$env:TMP = "$PWD\.tmp"; $env:TEMP = $env:TMP
npm.cmd run build
npm.cmd run preview   # keep running in a second terminal
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
foreach ($locale in 'ru', 'sr', 'de', 'ba') {
  & $edge --headless=new --disable-gpu --no-pdf-header-footer `
    --print-to-pdf="public\cv\batyr-nuriev-cv-$locale.pdf" `
    "http://localhost:4321/bat801/$locale/cv/"
}
& $edge --headless=new --disable-gpu --no-pdf-header-footer `
  --print-to-pdf="public\cv\batyr-nuriev-cv.pdf" "http://localhost:4321/bat801/cv/"
```

On Windows the browser binary is usually at
`C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`. Remember to rebuild after
generating the PDFs so they are copied into `dist/` and the link checker can resolve them.

Keep every output at two pages with no clipped text. If a translation grows the layout,
tighten the print block (font size, section spacing, `@page` margins) rather than deleting
content.

## Social preview image

`public/og/og.png` is a 1200 × 630 screenshot of `scripts/og.html`:

```bash
msedge --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,630 --screenshot=public/og/og.png scripts/og.html
```

The template uses Georgia and Courier New so it can be reproduced on any machine without
the project fonts.

## Verification

Run the full local gate:

```bash
npm run verify
```

This checks types and templates, builds all 76 pages across five locales, verifies the HTML
structure of every generated page and then checks links in `dist/`: internal targets, `id`
anchors and external URLs. The checker reads `base` from `astro.config.mjs` and strips it
before resolving an internal link to a file in `dist/`. Own-origin URLs that are not live yet
are reported as pending instead of failing; once deployed, the check runs with 0 broken and
0 pending. After the multilingual deploy it reported 76 pages, 82 internal targets, 97
external links, 0 broken, 0 missing anchors, 0 unverified and 0 pending.

The external check knows five special cases:

- LinkedIn answers automated requests with HTTP 999, or 429 when it rate-limits. It is reported
  as blocked or unverified and checked by hand.
- `elibrary.ru` throttles bots. Its URLs are fetched one by one with a longer timeout and one
  retry; a host that still never answers is reported as unverified, not broken.
- Throttling answers (429 and 5xx) are retried once before they count. A persistent 429 is
  reported as unverified, because it describes the checker rather than the target; a
  persistent 5xx is a real failure.
- Inside GitHub Actions every broken or unverified link also becomes a run annotation, since
  the raw step log is not reachable without an account. Hosts, timeouts and retries live in
  `HOST_RULES` in `scripts/check-links.mjs`.

Additional manual checks used for v1:

- Lighthouse on the production preview for every English page type and for the five locale
  home pages.
- Visual review at 1440 px, 960 px and 500 px widths in German and Bashkir, including the
  Bashkir glyphs `ә ө ү һ ҫ ҙ ҡ ң`.
- CV PDFs: page count, file size and text layer for all five locales.
- PNG dimensions of `public/og/og.png`.
- Privacy review: no scans, phone number, address or identity data in tracked files.

## Deployment

The workflow `.github/workflows/deploy.yml` has two stages. The `verify` job installs
dependencies with `npm ci` and runs type checks, the build, the HTML check and the link
check. The `build` job then builds with `withastro/action@v3` on Node 22, and
`actions/deploy-pages@v4` publishes the artifact.

The repository is a GitHub Pages project site: `bat801/bat801` is served from
`https://bat801.github.io/bat801/`. That is why `astro.config.mjs` sets `base: '/bat801'` and
every internal link goes through `withBase()` in `src/lib/paths.ts`. The build still writes the
site root to `dist/`; GitHub Pages adds the `/bat801` prefix.

First deploy (done):

1. The repository `bat801/bat801` already exists and the profile `README.md` lives in it.
2. Push `main`.
3. In **Settings → Pages**, set **Source** to **GitHub Actions**.
4. Run the workflow, or push again; the site appears at `https://bat801.github.io/bat801/`.

Deploying changes: commit to `main` and push. The `verify` job gates the deploy, and
`actions/deploy-pages@v4` publishes the new build.

If the site ever moves to the root domain (a repository named `bat801.github.io`), set
`base: '/'` in `astro.config.mjs`, point the `Sitemap:` line in `public/robots.txt` at the new
sitemap URL, and update the links in `SITE.md`, `AGENTS.md` and `docs/`.

No custom domain or server runtime is required. `trailingSlash: 'always'` matches GitHub Pages
directory URLs.

If the site moves to a custom domain, update `site` in `astro.config.mjs` and the URLs in
`src/data/profile.ts`, `scripts/og.html` and this document.

## Troubleshooting

| Symptom                                           | Fix                                                               |
| ------------------------------------------------- | ----------------------------------------------------------------- |
| `npm.ps1 cannot be loaded`                        | Use `npm.cmd` on Windows                                          |
| `Another astro preview server is already running` | `npx astro preview stop` or `npx astro preview --force`           |
| Preview serves old pages                          | `npm run build` again; preview reads `dist/` from disk            |
| Build fails on a content entry                    | Read the Zod message; the field and file are named in the error   |
| CV PDF spills to three pages                      | Tighten the `@media print` block in `global.css`, then regenerate |
| OG image is 1200 × 630 but blurry                 | Add `--force-device-scale-factor=1` and re-render                 |
| External link check times out                     | Re-run; `elibrary.ru` is slow by design and is retried once       |

## Conventions

- Repository artifacts are in English: code, comments, docs, commit messages, UI copy.
  Conversation with the owner is in Russian.
- Work only inside this repository; caches and temporary files stay in `.cache/` and `.tmp/`.
- Never commit the parent materials (`articles/`, `main_projects/`, `other_documents/`,
  scans, personal documents).
- Static site only: no server, no database, no secrets.
- Keep UI strings in the `src/i18n/` dictionaries; do not hardcode interface copy in templates.
  When adding a string, add it to `en.ts` first — the other four dictionaries fail the type
  check until they match.
- Keep `docs/FACTS.md` in sync with every public claim.

## Documentation

| File              | Purpose                                               |
| ----------------- | ----------------------------------------------------- |
| `README.md`       | Profile page shown on GitHub; not part of the site    |
| `AGENTS.md`       | Short rules for AI agents working in the repository   |
| `docs/SPEC.md`    | Full technical specification and acceptance checklist |
| `docs/ROADMAP.md` | Phases, current status, estimates, definition of done |
| `docs/FACTS.md`   | Canonical facts, corrections and privacy rules        |

## Open content items

Tracked in `docs/FACTS.md` section 13. These need an owner decision:

1. ORCID iD and Google Scholar profile.
2. Availability wording: keep the current sentence or make it more specific.
3. Exact years for the school awards and the undated events.
4. Public verification link for the grant, if one appears later.
5. Custom domain and custom email.
6. Screenshots for BARS, Fenrir and Dino.
