# Portfolio Site — Development Roadmap

| Field          | Value                                         |
| -------------- | --------------------------------------------- |
| Version        | 1.2                                           |
| Updated        | 29 November 2026                              |
| Estimates      | Part-time working days                        |
| Non-negotiable | Phase 7 (five UI languages) must be completed |

Status markers: **Done**, **In progress**, **Blocked** (needs an owner decision),
**Not started**.

## Summary

| Phase | Scope                                | Status                                 |
| ----- | ------------------------------------ | -------------------------------------- |
| 0     | Facts, policy and content foundation | Done; ORCID and deferred items open    |
| 1     | Repository and scaffold              | Done; deployed                         |
| 2     | Design system and Home               | Done; signature element deferred       |
| 3     | About and CV                         | Done                                   |
| 4     | Work index and case studies          | Done; diagrams and screenshots pending |
| 5     | Research, Recognition, Startup       | Done; ORCID and Scholar missing        |
| 6     | Polish, SEO, accessibility, launch   | In progress                            |
| 7     | Multilingual rollout (mandatory)     | Deployed; native review pending        |
| 8     | Post-launch backlog                  | Optional                               |

## Guiding principles

- Content before code: no layout work before facts and copy are approved.
- Ship early: a deployed site with three good cases beats a perfect unpublished one.
- One signature element, not five.
- Every phase ends with a green deploy and a written definition of done.

---

## Phase 0 — Facts, policy and content foundation

Estimate: 2–3 days · Status: **Done; ORCID and a few deferred items open**

Tasks:

- [x] Canonical facts sheet in `docs/FACTS.md`: education, publications, grant, certificate,
      events, contacts.
- [x] Public/private matrix approved and documented.
- [x] Flagship projects selected with one-line positioning for each.
- [x] English copy written for Home, About, Work, Research, Startup, Recognition and CV.
- [x] Assets collected: portrait, project links, verification links.
- [x] Registration certificate wording corrected: software registration, not a patent.
- [x] Grant wording corrected: funded reserve list, top 21%, not first place.
- [x] Resolve the remaining `TBD` items (email, LinkedIn, display name, MSc wording,
      flagship set, BLZ role, grant verification, company name).
- [x] Case-study screenshots collected and published for five projects.
- [ ] Create an ORCID iD and a Google Scholar profile.
- [ ] Add exact years for school awards and undated events when available.

Definition of done:

- [x] `docs/FACTS.md` written and used by every page.
- [x] `docs/FACTS.md` approved by the owner; remaining items are deferred, not blocking.
- [x] Privacy decisions documented.
- [x] Asset list complete for the current copy.

Remaining non-blocking facts: ORCID/Scholar, school-award years, undated events,
availability wording, custom domain, screenshots for BARS, Fenrir and Dino.

---

## Phase 1 — Repository and scaffold

Estimate: 2–3 days · Status: **Done; deployed to GitHub Pages**

Tasks:

- [x] Git repository initialised in `site/` on branch `main`.
- [x] Astro 7 + TypeScript strict, Prettier with the Astro plugin, folder structure from
      `docs/SPEC.md`.
- [x] Content schemas in `src/content.config.ts`.
- [x] Base layout, header, footer, theme toggle, skip link.
- [x] `404` page.
- [x] GitHub Actions deploy workflow.
- [x] `.gitignore` for caches, temp files and the materials folders.
- [x] First commit created locally.
- [x] Remote `bat801/bat801` added and `main` pushed.
- [x] Pages source switched to GitHub Actions; first workflow run green.

Deviation from the specification: ESLint was not added. Astro check with strict TypeScript
and Prettier cover the same ground for this code base; revisit if the team grows.

Definition of done:

- [x] `https://bat801.github.io/bat801/` serves the site over HTTPS.
- [x] CI is green.
- [x] `git status` shows only the repository content, no source materials.
- [x] No files created outside the repository.

---

## Phase 2 — Design system and Home

Estimate: 3–4 days · Status: **Done; signature element deferred**

Tasks:

- [x] Tokens, typography, light/dark themes, no flash of the wrong theme.
- [x] Component set: SectionHeading, Metric, ProjectCard, ArtifactRow, Tag,
      PublicationItem, CredentialCard.
- [x] Home sections from approved copy.
- [x] Responsive QA at 500 px and 1440 px, plus print review.
- [ ] Signature interactive element (project atlas or capability matrix).

Definition of done:

- [x] Home passes the Lighthouse thresholds used in this project (accessibility,
      best practices, SEO at 100).
- [x] No layout shift on font or image load.
- [x] Components have typed props; separate usage comments were not added because each
      component has a single call pattern.

The signature element is deferred to Phase 6 or Phase 8 so it does not block launch.

---

## Phase 3 — About and CV

Estimate: 2–3 days · Status: **Done**

Tasks:

- [x] About page: bio, education timeline, languages, skills matrix, availability.
- [x] CV HTML page with a print button and a direct PDF download.
- [x] Print stylesheet tuned to exactly two A4 pages.
- [x] PDF committed at `public/cv/batyr-nuriev-cv.pdf`.
- [x] CV accessible from the header, hero, about page and footer.
- [x] PDF contains a selectable text layer (ToUnicode maps verified).

Definition of done:

- [x] Print output is two A4 pages with no clipping.
- [x] PDF parses as text (no rasterised pages, no multi-column layout).
- [x] No PII in the CV or repository.

---

## Phase 4 — Work index and case studies

Estimate: 5–7 days · Status: **Done; architecture diagrams pending**

Tasks:

- [x] Work index with domain filters and progressive enhancement.
- [x] Eight case studies instead of five, following the template in `docs/SPEC.md`.
- [ ] One architecture diagram per case, exported as SVG.
- [x] Project screenshots for ARGUS, Ufa Air, CellHunter, TTS Postcard and BLZ.
- [x] Artifact rows with verified links.
- [x] "Other projects" compact list.
- [x] Case studies generated from the `projects` collection.
- [x] Media ids in YAML mapped to optimised images through `src/data/workImages.ts`.

Definition of done:

- [x] Each case has problem, approach, key decisions, outcomes, next steps and artifacts.
- [x] All repository and demo links return 200 (checked after the build).
- [x] No README text copied verbatim.

Architecture diagrams and screenshots for BARS, Fenrir and Dino are still missing. The
layout is text-first and does not break without images.

---

## Phase 5 — Research, Recognition, Startup

Estimate: 4–6 days · Status: **Done; ORCID and Scholar missing**

Tasks:

- [x] Research statement and research areas.
- [x] Publications list with kind and year filters, abstracts, and citation copy for APA,
      GOST and BibTeX.
- [x] Software registration block with registry references.
- [x] Conferences and schools timeline (nine events).
- [x] Recognition page grouped by type, names and verification links only.
- [x] Startup page with grant facts, role, milestones and roadmap.
- [ ] ORCID and Google Scholar links in the profiles block.

Definition of done:

- [x] Citation copy works and matches the publication metadata.
- [x] Publication count matches `docs/FACTS.md`: six publications plus one registration.
- [x] All verification links checked.

---

## Phase 6 — Polish, SEO, accessibility, launch

Estimate: 3–4 days · Status: **Deployed; proofread and announcement pending**

Tasks:

- [x] OG image, JSON-LD, canonical URLs, sitemap, robots.
- [x] Full accessibility audit and fixes (heading order, accessible names, touch targets).
- [x] Metadata audit: unique titles and descriptions, Twitter cards, OG dimensions.
- [x] Link checker implemented in `scripts/check-links.mjs`.
- [x] Structural HTML checker implemented in `scripts/check-html.mjs`.
- [x] Link and HTML checks wired into CI before deploy.
- [ ] Proofread every page by the owner.
- [ ] Performance benchmark with Lighthouse mobile (report only accessibility, best
      practices and SEO so far).
- [ ] Optional: privacy-friendly analytics.
- [ ] Update the GitHub profile README with the portfolio link.
- [ ] Signature interactive element (optional).
- [ ] Publish and announce.

Definition of done:

- [x] The technical acceptance checklist in `docs/SPEC.md` is satisfied locally.
- [x] Deployed to production.
- [ ] Site announced on LinkedIn and Telegram.
- [ ] Post-launch backlog created.

### Acceptance checklist status

| Item                                                      | Status                                                  |
| --------------------------------------------------------- | ------------------------------------------------------- |
| Builds from a clean clone with `npm ci && npm run build`  | Verified locally with `npm install` and `npm run build` |
| Deployed at `https://bat801.github.io/bat801/` with HTTPS | Verified                                                |
| All pages reachable; 404 works on Pages                   | Verified live; unknown paths return the 404 page        |
| Lighthouse thresholds                                     | 100/100/100 on every page                               |
| Keyboard-only navigation                                  | Verified                                                |
| Print of `/cv/` produces two A4 pages                     | Verified                                                |
| JSON-LD validates; sitemap submitted                      | JSON-LD valid; sitemap generated, not submitted         |
| Link check passes with zero errors                        | Passed live: 0 broken, 0 pending                        |
| Link check runs in CI                                     | Link and HTML checks run in the `verify` job            |
| No PII in the repository                                  | Verified                                                |
| No mention of "patent"                                    | Verified                                                |
| Publication count and grant wording match FACTS           | Verified                                                |
| i18n scaffolding present                                  | Verified                                                |
| No materials folders tracked                              | Verified                                                |
| Profile README updated                                    | Pending                                                 |

---

## Phase 7 — Multilingual rollout (MANDATORY)

Estimate: 10–15 days · Status: **Deployed; native review pending**
Dependency: Phase 6 complete. Translation work can start in parallel after Phase 5.

Requirement: the site must support five interface languages — English, Russian, Serbian,
German and Bashkir. This phase is not optional and must not be dropped.

Tasks:

- [x] i18n routing configured for `en`, `ru`, `sr`, `de`, `ba`; English at the root.
- [x] All UI strings moved into `src/i18n/en.ts`; no hardcoded strings in templates.
- [x] Locale-aware path helper and dictionary lookup in `src/i18n/index.ts`.
- [x] `hreflang` alternates and locale-aware canonical URLs in the layout.
- [x] Translate the interface into Russian, Serbian, German and Bashkir.
- [x] Translate long-form content. Interface must be fully translated in all five languages;
      long-form content may be summary-level per locale, with a visible note and an English
      fallback. Implemented as: static copy is translated, English content collections stay in
      English behind the visible `common.contentNote` banner. The startup page is fully
      translated and omits the banner.
- [x] Add a language switcher with persistent choice and English fallback.
- [x] Localize the CV: at minimum English and Russian PDFs; ideally all five. Five PDFs are in
      `public/cv/`.
- [x] Verify font coverage for Cyrillic and Bashkir glyphs, including `ә ө ү һ ҫ ҙ ҡ ң`.
      Checked in 500 px and 1440 px screenshots of `/ba/` pages; Inter, Source Serif 4 and
      JetBrains Mono cover the glyphs.
- [ ] Native review of Russian, Serbian, German and Bashkir texts.
- [x] Extend the link checker and Lighthouse checks to every locale. 76 pages checked; five
      locale home pages audited at 100/100/100.
- [x] Update the sitemap to include all locales, with `xhtml:link` alternates.
- [x] Localize the 404 page. It is one `404.html` with all five translations applied from the
      URL prefix or the stored language choice, because GitHub Pages serves a single file for
      every missing path.

Definition of done:

- [x] Five locales are live and reachable. Deployed and verified on GitHub Pages: the five
      home pages, localized case studies, localized PDFs and the sitemap alternates answer 200.
- [x] No missing translation keys; the build fails on a missing key.
- [x] `hreflang` is valid and reciprocal.
- [x] Every internal link stays inside the current locale.
- [x] Language choice persists across navigation and visits.
- [x] No layout breakage on long German or Serbian strings.
- [ ] Native speaker review completed for each locale.

---

## Phase 8 — Post-launch backlog (optional)

- Technical notes or short articles.
- Interactive project atlas or capability matrix.
- Architecture diagrams and screenshots for case studies.
- Custom domain and email.
- JSON Resume export and additional structured data.
- RSS feed.
- Document thumbnails with redaction, if ever needed.
- Dark-mode refinements.

---

## Milestones

| Milestone | Scope                  | Status                      |
| --------- | ---------------------- | --------------------------- |
| M1        | Scaffold deployed      | Done                        |
| M2        | Home, About, CV live   | Done                        |
| M3        | Work and Research live | Done                        |
| M4        | Public launch, English | Pending owner sign-off      |
| M5        | Five languages live    | Done; native review pending |

## Immediate next actions

1. Arrange native review of the Russian, Serbian, German and Bashkir copy.
2. Close the nine open facts in `docs/FACTS.md`.
3. Collect the remaining screenshots and decide whether case studies need diagrams.
4. Create ORCID and Google Scholar profiles, add them to the profiles block.
5. Publish and announce the site once the owner signs off.

## Dependency notes

- Phase 7 must not start before the content model is stable, otherwise translations will
  have to be redone.
- Every phase must keep the i18n scaffolding intact: no hardcoded UI strings, no
  locale-specific assumptions in components.
- Any content type added later must include a translation path from day one.
