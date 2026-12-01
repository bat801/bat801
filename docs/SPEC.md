# Portfolio Site — Technical Specification

| Field      | Value                                            |
| ---------- | ------------------------------------------------ |
| Owner      | Batyr Nuriev                                     |
| Version    | 1.2                                              |
| Status     | Approved for implementation                      |
| Updated    | 1 December 2026                                  |
| Repository | `bat801/bat801`                                  |
| Live URL   | <https://bat801.github.io/bat801/>               |
| Languages  | Five: English, Russian, Serbian, German, Bashkir |

> **Implementation status (v1.2).** The English site is deployed and verified; the five-language
> rollout is deployed and verified live. See `SITE.md` for commands and
> `docs/ROADMAP.md` for phase status. Where the build differs from this specification,
> `SITE.md` is authoritative:
>
> - Astro 7 with the `file()` content loader. Projects, publications, credentials, events and
>   education are YAML files, not Markdown collections.
> - ESLint is not used; `astro check` (strict TypeScript) and Prettier replace it.
> - Templates read typed dictionaries from `src/i18n/`; English pages live at the root and
>   `src/pages/[locale]/` reuses them for `ru`, `sr`, `de` and `ba`.
> - Eight case studies are published; seven screenshots cover five projects, architecture
>   diagrams are still pending.
> - The signature interactive element is deferred.

---

## 0. Working agreements

- All project artifacts are written in English: this document, the roadmap, code, comments, commit messages, UI copy.
- Communication with the owner happens in Russian.
- Everything lives inside this repository. Nothing is written to `C:`.
- The repository root is the clone of `bat801/bat801` at `D:\_NoCodeProjects\portfolio\bat801\bat801`. It is a GitHub Pages project site served from `https://bat801.github.io/bat801/`. Sibling folders in `portfolio/` are source materials and are never committed.
- The site is fully static: no server, no database, no runtime secrets.
- Factual content comes from `docs/FACTS.md`. If a fact is missing or contradictory, `docs/FACTS.md` wins and is updated first.

---

## 1. Purpose

Build a static personal website that presents Batyr Nuriev as a C#/.NET developer and
R&D specialist working at the intersection of applied AI, computer vision, GIS, AR and
digital twins.

The site is an evidence-first showcase, not a document archive. Every claim links to a
verifiable artifact: repository, live demo, publication, DOI, registry record or
official event page.

### Success criteria

1. A recruiter understands the profile and downloads a CV within 60 seconds.
2. An R&D reviewer can evaluate publications, methods and engineering decisions within 10 minutes.
3. Every public claim has a working evidence link.
4. No personal or sensitive data is published.
5. Lighthouse mobile scores at least 95 in all four categories.

---

## 2. Audience and reading paths

| Audience                   | Needs                                                  | Path                                      |
| -------------------------- | ------------------------------------------------------ | ----------------------------------------- |
| HR / recruiter             | Role fit, seniority, location, CV                      | Home → CV → Contact                       |
| Tech lead / hiring manager | Engineering depth, decisions, code quality             | Home → Work → case study → repo           |
| R&D center / university    | Research areas, publications, methods, reproducibility | Home → Research → publication → ORCID/DOI |
| Startup ecosystem          | Problem, grant, traction, roadmap                      | Home → Startup                            |

The home page must serve both short and deep reading without duplicating content.

---

## 3. Positioning and key messages

Primary positioning line:

> C#/.NET developer and R&D specialist building applied systems at the intersection of
> GIS, digital twins, computer vision and augmented reality.

Supporting messages:

- Full-cycle delivery: research question → architecture → implementation → shipped product.
- Rare combination: .NET backend, applied AI/CV, geospatial data, AR/3D.
- Verifiable outcomes: registered software, funded grant, peer-reviewed publications.
- International profile: based in Novi Sad, Serbia; five languages.

### Copy rules

- First person, calm, factual. No superlatives, no "passionate", no marketing adjectives.
- Numbers must be exact and verifiable.
- Sentence case for headings.
- Each project card contains an artifact row: Repo / Demo / Paper / Certificate.
- Never call the software registration a patent.
- Describe the grant precisely, without implying first place.
- Write English natively; do not machine-translate Russian source texts.

---

## 4. Scope

### In scope (v1)

- Public site in five interface languages: English at the root, Russian, Serbian, German and
  Bashkir under `/<locale>/`.
- Home, Work index, five case studies, Research, Startup, About, Recognition, CV, 404.
- Content stored as data (Markdown/YAML) with typed schemas.
- Static deployment to GitHub Pages at the domain root.
- SEO, structured data, sitemap, Open Graph images.
- Accessibility WCAG 2.2 AA.
- Print-friendly CV in all five languages.

### Out of scope (v1)

- Translated long-form content collections; English project and publication text is shown in
  every locale behind a visible note.
- Blog or notes section.
- Contact forms and any server-side logic.
- User accounts, comments, search backend.
- Hosting of full document scans.

---

## 5. Information architecture

### Global header

- Monogram `BN` linking to home.
- Navigation: Work, Research, Startup, About, Recognition.
- `CV` button.
- Theme toggle (light/dark, persisted, no flash on load).
- Language switcher for English, Russian, Serbian, German and Bashkir, persisted across
  navigation and visits.

### Global footer

- Contact links: email, GitHub, LinkedIn, Telegram.
- Location: Novi Sad, Serbia.
- "Last updated" date and link to the site repository.
- Copyright line.

### 5.1 Home `/`

1. Hero: name, positioning line, portrait, primary CTA (View work), secondary CTA (Download CV).
2. Metrics strip: 6 publications, 1 funded grant, 1 registered software, 6 flagship projects.
3. Selected work: 3 featured case cards.
4. Research areas: 5–6 chips linking to Research.
5. Recent publications: 3 latest entries with venue and year.
6. Short about teaser with link.
7. Contact strip with availability statement.

### 5.2 Work `/work/`

- Domain filters: AI/CV, GIS/AR, .NET/Desktop, Web.
- Cards: title, tagline, status, domains, artifact row.
- Server-rendered list; filters are progressive enhancement.
- "Other projects" compact list at the bottom.

### 5.3 Case study `/work/[slug]/`

Fixed section order:

1. Title, tagline, cover image with caption.
2. Meta table: role, period, status, domains, stack.
3. Problem and constraints.
4. Approach and architecture (diagram plus short explanation).
5. Supporting screenshots with captions, when available.
6. Key decisions and tradeoffs (3–5 items, each with reason and rejected alternative).
7. Outcomes and metrics.
8. Artifacts and links.
9. What I would do next.
10. Related publication or certificate.

Length target: 600–900 words. No README duplication; link to the repository.

### 5.4 Research `/research/`

- Research statement: 3 paragraphs on the unifying research thread.
- Research areas: digital twins, GIS and spatial analysis, AR for industry, environmental
  monitoring, applied computer vision, decision support.
- Publications: filter by type and year; each entry shows the full citation, venue, year,
  DOI/eLibrary ID, collapsible abstract, citation copy (GOST, APA, BibTeX), external link.
- Software registration block: certificate number, date, title, registry link.
- Conferences and schools: chronological list with city, dates, role.
- Links: ORCID, Google Scholar, eLibrary author page.

### 5.5 Startup `/startup/`

- Problem statement.
- Product description and target users (B2G, B2C, B2B).
- Grant facts: program, year, amount, application number, result.
- Role and personal contribution.
- Milestones timeline.
- Current status and metrics.
- Roadmap.
- Links to demo, repository, publications.

### 5.6 About `/about/`

- Portrait and short bio.
- Education timeline: BSc with Honors, three professional retraining diplomas, MSc studies.
- Languages with CEFR levels.
- Skills matrix grouped by domain, not a logo wall.
- "How I work" paragraph.
- Location and availability.

### 5.7 Recognition `/recognition/`

- Grouped cards: degrees, diplomas, certificates, awards, grants, olympiads.
- Card fields: title, issuer, year, type, optional verify link, optional note.
- No scans in v1; thumbnail support is reserved for a later phase.

### 5.8 CV `/cv/`

- HTML version of the CV.
- Download button for an ATS-friendly PDF.
- Print stylesheet: A4, two pages maximum, no clipped text.

### 5.9 404

- Short message, links to Home and Work in the detected locale, plus a language row.
- GitHub Pages serves one `/404.html` for every missing path, so the file carries all five
  translations and applies the right one from the URL prefix or the stored language choice;
  no redirect, the response keeps its 404 status.

---

## 6. Content model

All content lives in `src/content/` and is validated by Zod schemas in
`src/content.config.ts`. Pages never hardcode entries.

### `profile.yaml`

`name, displayName, roles[], location, email, links{github,linkedin,telegram}, languages[], availability, positioning`

### `projects/*.md`

Frontmatter:

`title, slug, tagline, role, period{start,end}, status(prototype|mvp|released|archived), domains[], stack[], links{repo,demo,paper,certificate}, cover, featured, order`

Body sections: Problem, Approach, Decisions, Outcomes, Next.

### `publications.yaml`

`title, authors[], venue, kind(journal|conference|software), year, volume, pages, doi, elibraryId, url, language, abstract, citations{gost,apa,bibtex}, featured`

### `credentials.yaml`

`title, issuer, year, kind(degree|diploma|certificate|award|grant|olympiad), verifyUrl, note`

### `events.yaml`

`name, city, country, start, end, kind(conference|school|forum|hackathon|expo), role(participant|speaker|organizer), url`

### `education.yaml`

`institution, degree, program, code, years, result, thesis, note`

### Example project frontmatter

```yaml
title: ARGUS
slug: argus
tagline: Augmented reality for underground utility inspection
role: Author, architect, developer
period: { start: 2024-09, end: 2025-06 }
status: prototype
domains: [AR, GIS, .NET]
stack: [Unity, C#, AR Foundation, ARCore, ArcGIS Pro, Blender]
links:
  repo: https://github.com/bat801/ARGUS
featured: true
order: 1
```

---

## 7. Repository layout

```text
.
├─ AGENTS.md
├─ SITE.md
├─ astro.config.mjs
├─ package.json
├─ tsconfig.json
├─ public/
│  ├─ cv/
│  ├─ fonts/
│  ├─ img/
│  └─ og/
├─ src/
│  ├─ content.config.ts
│  ├─ content/
│  │  ├─ projects/
│  │  ├─ publications.yaml
│  │  ├─ credentials.yaml
│  │  ├─ events.yaml
│  │  ├─ education.yaml
│  │  └─ profile.yaml
│  ├─ i18n/
│  │  └─ en.ts
│  ├─ components/
│  ├─ layouts/
│  ├─ lib/
│  ├─ styles/
│  └─ pages/
│     ├─ index.astro
│     ├─ work/index.astro
│     ├─ work/[slug].astro
│     ├─ research.astro
│     ├─ startup.astro
│     ├─ about.astro
│     ├─ recognition.astro
│     ├─ cv.astro
│     └─ 404.astro
├─ docs/
│  ├─ SPEC.md
│  ├─ ROADMAP.md
│  └─ FACTS.md
└─ .github/workflows/deploy.yml
```

---

## 8. Design system

### Direction

"Scientific journal meets engineering blueprint": editorial typography, thin rules, a
restrained accent, subtle cartographic motifs.

### Tokens

| Token      | Light     | Dark      |
| ---------- | --------- | --------- |
| Background | `#FAFAF8` | `#101214` |
| Surface    | `#FFFFFF` | `#171A1D` |
| Text       | `#14161A` | `#E8E6E1` |
| Muted      | `#5B616B` | `#9AA1AA` |
| Line       | `#E3E1DA` | `#2A2F34` |
| Accent     | `#0F5B5A` | `#5FB3AE` |

### Typography

- Display: Source Serif 4 (fallback Georgia, serif).
- Body and UI: Inter (fallback system sans).
- Mono and metadata: JetBrains Mono (fallback ui-monospace).
- Base size 18px, line height 1.6, measure 68–72 characters.
- Self-hosted WOFF2, `font-display: swap`, subset per script.
- Before launch verify glyph coverage for Bashkir letters `ә ө ү һ ҫ ҙ ҡ ң`;
  fall back to Noto Sans if any glyph is missing.

### Layout and components

- 12-column grid, maximum content width 1200px, text column 720px.
- Spacing scale based on 4px; section spacing 64–96px.
- Components: Header, Footer, SectionHeading, Metric, ProjectCard, ArtifactRow,
  PublicationItem, CredentialCard, Timeline, Tag, Callout, Prose.
- One signature interactive element only: either a schematic "atlas" of projects or a
  capability matrix. Budget: under 25 KB of JavaScript, degrades without JS.
- Motion: 150–200 ms, respects `prefers-reduced-motion`.

### Explicitly avoided

Neon developer dark themes, purple glassmorphism, emoji-heavy badges, heavy 3D scenes,
stock photos, stock dashboard mockups.

---

## 9. Technical architecture

### Stack

- Astro 7, TypeScript strict mode.
- Content collections with the `file()` loader and Zod schemas.
- `@astrojs/sitemap`, `astro:assets` with sharp.
- No UI framework; vanilla scripts only where interaction is required.
- Astro check and Prettier.

### Configuration

```js
export default defineConfig({
  site: 'https://bat801.github.io',
  base: '/bat801',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ru', 'sr', 'de', 'ba'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [sitemap()],
});
```

`base` matches the repository name because GitHub Pages serves project sites from
`/<repo>/`. Internal links use `withBase()` in `src/lib/paths.ts`, and the link checker strips
the prefix before resolving files in `dist/`.

### i18n implementation

- Dictionaries live in `src/i18n/`: `en.ts` defines the `Dictionary` type, and
  `ru.ts`, `sr.ts`, `de.ts` and `ba.ts` are annotated with it, so a missing key fails the
  type check and the build.
- `getDictionary()` returns the dictionary for a locale; `localizedPath()`, `localeHref()`,
  `stripLocale()` and `cvPdfPath()` build locale-aware URLs. `withBase()` still applies the
  GitHub Pages prefix.
- English pages stay at the root. `src/pages/[locale]/` imports them as views with a `locale`
  prop for `ru`, `sr`, `de` and `ba`.
- `BaseLayout` emits `lang`, a locale-aware canonical URL, reciprocal `hreflang` for all five
  locales plus `x-default`, and `og:locale`.
- Content collections remain English. Non-English pages show the localized
  `common.contentNote` banner; the startup page is fully translated and omits it.
- Each locale has its own two-page CV PDF in `public/cv/`.

### Progressive enhancement

- Filters and citation copy work without JavaScript where possible; JavaScript only
  upgrades the experience.

### Deployment

- Repository `bat801/bat801`, branch `main`.
- GitHub Actions with `withastro/action`, permissions `pages: write`, `id-token: write`.
- Node 22, `npm ci`, build, deploy to Pages.
- Settings: Pages source = GitHub Actions.

### SEO and metadata

- Unique title and description per page.
- Canonical URL, Open Graph and Twitter cards, generated OG images.
- JSON-LD: `Person`, `ScholarlyArticle`, `SoftwareApplication`.
- `sitemap.xml` and `robots.txt`.

### Analytics

- Optional, privacy-friendly, no cookies (GoatCounter or Plausible).
- Disabled by default; enabled only by explicit decision.

### Security

- No secrets in the repository.
- Meta CSP suitable for GitHub Pages, self plus analytics host only.
- Dependencies pinned; `npm audit` checked before launch.

---

## 10. Non-functional requirements

### Accessibility

- WCAG 2.2 AA.
- Skip link, semantic landmarks, logical heading order.
- Visible focus states; full keyboard operation.
- Contrast at least 4.5:1 for body text, 3:1 for large text.
- `prefers-reduced-motion` respected.
- Meaningful alt text; decorative images have empty alt.

### Performance

- Lighthouse mobile: Performance, Accessibility, Best Practices, SEO at least 95.
- LCP under 2.0 s on simulated 4G, CLS under 0.05, INP under 200 ms.
- JavaScript per page under 30 KB gzipped.
- Images in AVIF/WebP with width descriptors and lazy loading below the fold.

### Compatibility

- Last two versions of Chrome, Firefox, Safari, Edge.
- iOS Safari and Android Chrome mobile layouts verified.
- All content readable without JavaScript.

### Content quality

- No lorem ipsum, no placeholder links.
- Every external link returns HTTP 200.
- Grammar and spelling checked by the owner before launch.

---

## 11. Acceptance checklist

- [ ] Site builds from a clean clone with `npm ci && npm run build`.
- [x] Deployed at `https://bat801.github.io/bat801/` with HTTPS.
- [x] All pages reachable; 404 page works on Pages and localizes itself from the URL or the
      stored language choice.
- [ ] Lighthouse thresholds met on mobile and desktop.
- [ ] Keyboard-only navigation completes every flow.
- [ ] Print of `/cv/` produces a two-page A4 PDF without clipping.
- [ ] JSON-LD validates; sitemap submitted.
- [ ] Link check passes with zero errors.
- [ ] No PII in the repository (manual and automated check).
- [ ] No mention of "patent" for the software registration.
- [ ] Publication count and grant wording match `docs/FACTS.md`.
- [x] i18n scaffolding present: strings in `src/i18n/en.ts`, locale-aware links.
- [x] Five locale routes deployed and verified live; sitemap lists every locale with alternates.
- [ ] No files from the materials folders are tracked by git.
- [ ] Profile README updated with the portfolio URL.

---

## 12. Risks and mitigations

| Risk                                   | Impact                  | Mitigation                                                                                                                         |
| -------------------------------------- | ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Content writing takes longer than code | Launch delay            | Phase 0 produces copy before development                                                                                           |
| Five languages expand scope            | Abandoned translations  | Five typed dictionaries, shared page components, English content collections with a visible note; native review tracked in Phase 7 |
| Broken demo or registry links          | Credibility loss        | Automated link check in CI before each deploy                                                                                      |
| Accidental PII publication             | Legal and personal risk | Separate materials folder, explicit denylist, repository check                                                                     |
| Design perfectionism                   | No launch               | Fixed component set, one signature element, timeboxed polish                                                                       |
| Factual inconsistency across documents | Reviewer distrust       | Single canonical facts file used by every page                                                                                     |

---

## 13. Open questions

1. ORCID iD and Google Scholar profile.
2. Availability wording: keep the current sentence or make it more specific.
3. Exact years for the school awards and the undated events.
4. Public verification link for the grant result, if one exists.
5. Whether a custom domain is planned after launch.
6. Screenshots for BARS, Fenrir and Dino.

---

## 14. Appendix — case study template

```markdown
# <Project name>

**Role:** ...
**Period:** ...
**Status:** ...

## Problem

What was broken, for whom, and why existing solutions failed.

## Approach

System boundary, architecture, data flow. One diagram.

## Key decisions

1. Decision — reason — alternative rejected.
2. Decision — reason — alternative rejected.

## Outcomes

Measurable results, what shipped, what was validated.

## Artifacts

Repo, demo, publication, certificate.

## Next

What would be improved with more time.
```

## 15. Appendix — publication entry template

```yaml
title: Development of a web-based platform for urban air quality monitoring
authors: [Nuriev B.]
venue: Foreign Language in Professional Communication - 16
kind: conference
year: 2026
pages: 117-121
elibraryId: 91295975
url: https://elibrary.ru/item.asp?id=91295975
language: en
abstract: ...
citations:
  apa: ...
  gost: ...
  bibtex: ...
```
