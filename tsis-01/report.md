# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Tazhibayev Temirlan
**Group:** Mon 16:00-19:00
**Date:** 11.12.2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | VS Code with Copilot SDK; plan/free-token status not displayed in this session |
| Assistant (tool) | AI assistant using Copilot SDK in VS Code |
| Exact model (with its version, or `not displayed`) | not displayed |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | Semantic HTML, CSS, vanilla JavaScript; no framework or package dependencies |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh, Russian, English; English is the default |
| Hosting (InfinityFree, the subdomain) | Not deployed; no InfinityFree subdomain or HTTPS endpoint configured |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | Visitors interested in the owner's difficult game runs |
| User goals | See current progress, browse dated milestones, filter by game, and identify the next planned challenge |
| Scope | A trilingual static fan journal for Hollow Knight and Silksong, with Celeste listed only as a future plan |
| Constraints | English default with kk/ru/en; desktop and mobile; no paid assets/services; no student ID, address, phone, grades, or documents; truthful owner-supplied claims |
| Risks | Unverified progress claims; translation mistakes; copyright misuse; mobile overflow; missing deployment/evidence; leaked hosting credentials |
| Exclusions | Accounts, analytics, contact collection, backend, comments, leaderboards, and claims about other people |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | Show Hollow Knight completion as 108 of 112 and Pantheon progress as 3 of 5 |
| FR-02 | State that each of the first three Pantheons was completed with all bindings |
| FR-03 | Show the owner's Hollow Knight milestones in a dated chronological journal |
| FR-04 | Show Silksong as 100% complete while separately stating that about 2–3 Hunter's Journal enemies remain |
| FR-05 | Filter the journal to all entries, Hollow Knight, or Silksong |
| FR-06 | Switch between Kazakh, Russian, and English without leaving the current page or losing the active game filter |
| FR-07 | Display two credited game screenshots with source links |
| FR-08 | Present Celeste as a planned challenge, not a started or completed run |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | At 320, 375, 768, and 1365 CSS-pixel viewport widths, the local page must have no horizontal document overflow |
| NFR-02 | Usability | A visitor can reach the journal from the header and filter it using native buttons |
| NFR-03 | Accessibility | All images have non-empty alt text; controls expose pressed state; progress uses progressbar semantics; reduced motion is respected |
| NFR-04 | Privacy | The public site contains no student ID, contact details, grades, documents, input form, analytics, or account |
| NFR-05 | Security | The static site accepts no user input, uses no secrets, and opens external links with `noopener noreferrer` |
| NFR-06 | Performance | No runtime packages or external fonts; the two local image assets total under 1 MB |
| NFR-07 | Maintainability | All localized strings and journal entries are kept in three named locale objects in `site/app.js`; layout is in `site/styles.css` |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a visitor, I want to see the owner's game progress so that I can understand what is complete and what remains |
| US-02 | As a visitor, I want to browse dated milestones so that I can follow the run chronologically |
| US-03 | As a visitor, I want to filter milestones by game so that I can focus on one playthrough |
| US-04 | As a Kazakh-, Russian-, or English-speaking visitor, I want to change language without losing my place |
| US-05 | As a mobile visitor, I want the content to fit my screen so that I can read it without horizontal scrolling |
| US-06 | As a visitor, I want image credits and the planned next game to be clear so that I can distinguish sourced media and future intent |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | The page is loaded | I inspect both progress cards | Hollow Knight shows 108/112 and 3/5; Silksong shows 100% and a separate journal remainder |
| AC-02 | US-02 | The journal is loaded | I inspect all entries | Owner-supplied milestones appear in chronological order, without an unconfirmed year |
| AC-03 | US-03 | All journal entries are visible | I choose a game filter | Hollow Knight shows six entries, Silksong three, and All restores nine |
| AC-04 | US-04 | The page is at a selected section with a filter active | I choose another language | The language, title, labels, and timeline update; the page URL and active filter remain |
| AC-05 | US-05 | The page is opened at a 320 px viewport | I inspect document width | Document width does not exceed the viewport |
| AC-06 | US-06 | The gallery and next-challenge section are visible | I inspect credits and status | Both images link to their Steam sources; Celeste is explicitly described as a plan |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Site structure, content, translations, and responsive verification | FR-01–FR-08, NFR-01–NFR-07 | must | 1 | In progress locally |
| Sitemap, two wireframes, diagrams, and design decisions | US-01–US-06 | must | 1 | Committed in CP2 (`2d6d7ff`) |
| Translation review, test evidence, user test, AI review | AC-01–AC-06 | must | 2 | Partially tested; owner/independent review pending |
| InfinityFree HTTPS deployment and launch evidence | NFR-01, NFR-04, NFR-05 | must | 2 | Not started |
| Optional additional game entry after Celeste is played | FR-08 | could | 2 | Future work |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | `f0fac45` | The owner described a game-achievement journal | Requirements and content/privacy decisions committed in `f0fac45` |
| CP2 Design | 2026-12-11 | `2d6d7ff` | N/A | Sitemap, wireframes, and two editable UML source diagrams committed |
| CP3 Prototype | 2026-12-11 | `b476566` | User requested an English-default site with Hollow Knight/Silksong progress | Static trilingual site, local images, filterable journal; initial unchanged output was not preserved |
| CP4 Quality | 2026-12-11 | `881b0ef` | User requested continuing implementation | 15 test records and traceability; locale wording corrected; owner translation review, user test, AI review incomplete |
| CP5 Launch | Not reached | Not created | N/A | No public deployment, release tag, or launch screenshots |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| RUNLOG page structure, navigation, and interface | yes | yes | yes | Original site content, created with AI assistance and intended for owner review | Original; no third-party template or UI library |
| Hollow Knight progress and journal | yes | yes | yes | Player-provided facts and dates; player owns and verifies the claims | Personal facts; published at the player's request |
| Silksong progress and journal | yes | yes | yes | Player-provided facts and dates; player owns and verifies the claims | Personal facts; published at the player's request |
| Hollow Knight screenshot (`site/assets/hollow-knight.jpg`) | n/a | n/a | n/a | Official screenshot from Team Cherry's Steam store listing | Team Cherry FAQ grants game owners a free license to use its games in original media; non-commercial fan journal; source linked on site |
| Silksong screenshot (`site/assets/silksong.jpg`) | n/a | n/a | n/a | Official screenshot from Team Cherry's Steam store listing | Team Cherry FAQ grants game owners a free license to use its games in original media; non-commercial fan journal; source linked on site |
| RUNLOG mark, graphic motifs, and layout | yes | yes | yes | Original CSS and text, created for this site | Original; no icon pack or font reused |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Gaming progress and completion figures | public | The owner explicitly asked to publish these facts |
| Approximate playtime estimates | public | The owner supplied estimates of about 50–60 hours per game |
| Student ID | omitted | Not needed for the site and must not be public |
| Home address and phone number | omitted | Unnecessary personal contact details |
| Grades and personal documents | omitted | Not relevant to a gaming journal and must remain private |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | A public gaming profile could reveal private identity or contact details | No name, address, phone, student ID, grades, or documents are included |
| Copyright | Reusing game artwork without permission could violate the creator's rights | Used two official game screenshots under Team Cherry's stated license for game owners making original media; linked and credited the sources |
| False claims | AI could embellish progress or turn a plan into a completed achievement | The player supplied and remains responsible for every progress claim; no dates include an unconfirmed year |
| Bias in generated text | Generated descriptions could misstate the player's experience | Keep descriptions neutral and limited to owner-provided facts; owner reviews every language |
| Account security | Hosting account credentials could leak through the repository | No hosting credentials, tokens, or passwords are stored in the site |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->
No public contact channel is included because the owner has not supplied one. This avoids publishing private contact details; a safe public contact option remains to be chosen by the owner.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
RUNLOG (single-page site)
├── Header: progress / journal / next challenge / language switch
├── Hero
├── Progress cards: Hollow Knight / Silksong
├── Journal: game filters + dated milestones
├── Screenshot gallery: attributed images + source links
├── Next challenge: Celeste (planned)
└── Footer: fan-site notice + usage terms
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | `wireframe-desktop.svg` |
| Mobile | `wireframe-mobile.svg` |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | sequence | `journal-sequence.mmd` |
| Structure | class | `site-components.mmd` |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | One semantic HTML page with header, hero, progress cards, filterable journal, gallery, next challenge, footer; CSS in `styles.css`; locale and timeline data in `app.js` |
| Navigation | Same-page anchor links; language and game-filter buttons do not navigate |
| Language switching | Updates visible strings, title, description, `html lang`, accessible labels, and localized timeline; preserves active game filter |
| Storage | None. No cookies, local storage, analytics, backend, or user-generated data |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Use one static document with in-place language switching | Separate HTML page per language | Avoids duplicated layout and preserves the current section/filter; requires complete locale dictionaries and manual language review |
| 2 | Keep screenshot assets local and compressed | Hotlink remote store images | The site works without runtime image requests to Steam; adds about 1 MB to the repository and requires source/licence documentation |
| 3 | Use native buttons and browser APIs without dependencies | Add a UI framework | Smaller static deployment and fewer dependencies; interactions must be implemented and checked directly |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| No framework, external font, or icon library | Layout and controls across the site | Not applicable; original HTML/CSS/JS |
| Hollow Knight screenshot | `site/assets/hollow-knight.jpg` | Team Cherry game-owner media licence; source and FAQ linked in site docs |
| Silksong screenshot | `site/assets/silksong.jpg` | Team Cherry game-owner media licence; source and FAQ linked in site docs |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** Not preserved as an unchanged commit; the prototype was subsequently edited. CP3 contains the later prototype, not the original unmodified output.

The first request that led to the prototype:

```text
Добавь туда пару фоток из самой игры из интернета, скажи что я прошел 3 из 5 пантеонов и у меня 108 процентов из 112 и силконг на 100% закрыт, но нужно дописать журнал
```

The implementation also used the earlier site concept/style answers and later owner clarifications: first three Pantheons with all bindings; the dated milestones; Silksong's three acts, 100% completion, and about 2–3 remaining journal entries; about 50–60 hours per game; and Celeste as a future plan.

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | No framework or package dependency was introduced; `node --check site/app.js` passed. A separate dead-code audit has not been run. |
| Placeholder text | Searched the current local page for placeholder text; no Lorem ipsum or invented personal identity remains. |
| Fabricated claims | Removed the unsupported “no speedruns” statement; dates omit an unconfirmed year; Celeste is labelled as a plan. Owner must verify every progress claim. |
| Exposed secrets | `check_tsis.py` W2 found no key-like strings, `.env`, nested `.git`, or `node_modules` in `site/`. |
| Unnecessary packages | None; the site uses native HTML/CSS/JavaScript and has no package manifest. |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Progress navigation | navigation | Прогресс | Прогресс | Progress |
| Journal navigation | navigation | Журнал | Журнал | Journal |
| Next challenge navigation | navigation | Келесі сынақ | Следующий вызов | Next challenge |
| Open journal | button | Журналды ашу | Открыть журнал | Open the journal |
| All journal entries | button | Барлық жазба | Все записи | All entries |
| Silksong filter | button | Silksong | Silksong | Silksong |
| Page title | metadata | RUNLOG — ойын журналы | RUNLOG — игровой журнал | RUNLOG — game journal |
| Hollow Knight status | content | 112-ден 108; 5-тен 3 пантеон | 108 из 112; 3 из 5 пантеонов | 108/112; 3/5 Pantheons |
| Silksong status | content | 100%; журналда 2–3 қарсылас қалды | 100%; в журнале осталось 2–3 противника | 100%; 2–3 journal enemies remain |
| Playtime estimate | content | Әр ойынға шамамен 50–60 сағат | Около 50–60 часов на каждую игру | About 50–60 hours per game |
| Validation message | validation | Not applicable: this site has no form or user input | Не применяется: на сайте нет формы или пользовательского ввода | Not applicable: the site has no form or user input |
| Image-source link | content | Дереккөз ↗ | Источник ↗ | Source ↗ |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | AI-assisted drafts are present. The site owner has not yet reviewed every translation; this requirement remains incomplete. |
| How the switch keeps the visitor on the same page | The client-side handler updates text, metadata, `html lang`, and timeline entries without navigation; local browser checks confirmed the URL and active game filter are preserved. |
| `lang` attribute per language | The language handler sets `kk`, `ru`, or `en`; the document starts with `lang="en"`. |
| UTF-8 and Kazakh letters checked on the deployed site | UTF-8 metadata and Kazakh Cyrillic were checked in the local browser; no deployed site exists yet, so the deployed check is not done. |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01, FR-02, FR-04 | T-01 | PASS |
| AC-02 | FR-03 | T-02 | PASS |
| AC-03 | FR-05 | T-07 | PASS |
| AC-04 | FR-06 | T-06 | PASS |
| AC-05 | NFR-01 | T-08 | PASS |
| AC-06 | FR-07, FR-08 | T-09 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | content | Read both progress cards | HK 108/112 and 3/5; Silksong 100% and journal remainder | All four facts and the separate remainder were visible | PASS | Local page in VS Code Chromium, 2026-12-11 |
| T-02 | content | Read timeline entries in display order | Nine dated entries in chronological order; no unconfirmed year | Nine entries appeared from approximately June 9 through November 26, with no year | PASS | Local page in VS Code Chromium, 2026-12-11 |
| T-03 | navigation | Click header Progress | URL fragment becomes #progress | Fragment became #progress | PASS | Local page in VS Code Chromium, 2026-12-11 |
| T-04 | navigation | Click header Journal | URL fragment becomes #journal | Fragment became #journal | PASS | Local page in VS Code Chromium, 2026-12-11 |
| T-05 | navigation | Click header Next challenge | URL fragment becomes #next | Fragment became #next | PASS | Local page in VS Code Chromium, 2026-12-11 |
| T-06 | language switching | Select Silksong filter, switch KAZ, RUS, ENG | Each language updates metadata and timeline text while keeping the filter, entry count, and URL | lang/title/first entry changed for kk, ru, en; Silksong remained pressed with 3 entries and the URL stayed unchanged | PASS | Local page in VS Code Chromium, 2026-12-11 |
| T-07 | journal filtering | Select Hollow Knight, Silksong, then All | Counts are 6, 3, then 9 | Counts were 6, 3, then 9 | PASS | Local page in VS Code Chromium, 2026-12-11 |
| T-08 | responsive layout | Set viewport widths to 320, 375, 768, and 1366 px; compare document and viewport widths | No horizontal overflow at each width | English document widths were 320, 360, 753, and 1351 px respectively; none exceeded the viewport | PASS | Local page in VS Code Chromium, 2026-12-11 |
| T-09 | links | Inspect source links and the next-challenge section | Source links use HTTPS and noopener noreferrer; Celeste is a future plan | All three new-tab links met both conditions; Celeste is explicitly described as not started | PASS | Local page in VS Code Chromium, 2026-12-11 |
| T-10 | forms | Inspect document for forms and input controls | No user-data collection controls | Zero forms and zero input, textarea, or select elements | PASS | Local page in VS Code Chromium, 2026-12-11 |
| T-11 | accessibility | Inspect progressbar roles, labels and values; inspect image alt text | Progress values expose a name and correct min/max/current; all images have alt text | Values were 108/112 and 100/100 with labels and min 0; all images had non-empty alt text | PASS | Local page in VS Code Chromium, 2026-12-11 |
| T-12 | browser compatibility | Reload page and inspect runtime errors and loaded assets | Page loads in the tested browser without JavaScript page errors | VS Code Chromium 150 loaded the page and both images; zero page errors. Other browsers were not tested | PASS | VS Code 1.150.0 / Electron 43.8.13 / Chromium 150, 2026-12-11 |
| T-13 | error handling | Temporarily point the first gallery image to a missing local file | Image fallback state is applied instead of leaving the frame unchanged | The expected image-unavailable class appeared after the deliberate 404; original source was restored and page reloaded | PASS | Local page in VS Code Chromium, 2026-12-11 |
| T-14 | deployed-site | Attempt launch checks for language, navigation, assets, forms, and mobile | A public HTTPS build is available for those checks | No public URL/deployment exists; checks on a deployed build could not be run | FAIL | No deployed environment, 2026-12-11 |
| T-15 | translation and responsive layout | Switch each locale; inspect screenshot headings and Pantheon unit at 320, 375, 768, and 1366 px | Localized text identifies the existing game screenshots; no viewport overflows | EN/RU/KK captions updated as expected; every locale fit all four widths; Russian unit rendered as “пантеонов” | PASS | Local page in VS Code Chromium, 2026-12-11 |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| `node --check site/app.js` | JavaScript syntax | PASS (exit code 0) |
| `python tests/check_tsis.py` | Assignment structure and evidence requirements | 17 PASS, 9 FAIL, 0 ERROR; run at HEAD `881b0ef` |

```text
PASS   W1   site/: an entry page and a README
FAIL   E1   evidence/: launch screenshots, desktop and mobile
FAIL   L4   report 2.4-2.5: a prioritized backlog in 2+ iterations; checkpoints CP1-CP5  section 2.5: the date, the commit hash and what changed for CP5
PASS   L10  report 7.2: 12+ executed tests in the nine categories  15 tests, nine categories, 14 PASS
FAIL   L11  report 7.3-7.4: automated checks with output; a test with another person
SUMMARY pass=17 fail=9 error=0   (26 checks)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

No independent-person test has been performed. The table is intentionally left empty; no user-test
results are claimed.

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Not deployed | No public URL or HTTPS endpoint exists; local testing used HTTP on loopback only |
| Input validation | Not applicable | The static page has no forms or input controls; T-10 confirmed none are present |
| Secret handling | No site secrets used | W2 found no `.env`, nested `.git`, `node_modules`, or key-like strings in `site/`; no hosting credentials were entered |
| Authentication (`none`, or the threat model) | None | Static public content; no accounts or protected information |
| Graceful failure | Checked locally | T-13 intentionally triggered an image 404 and observed the fallback state |
| Backup of source files | Partly in local Git history | CP1–CP4 are committed locally; no remote backup was confirmed |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | The assignment brief and its required deliverables/checkpoints were supplied in the conversation |
| Repository map | Existing repository and `tsis-01/` assignment structure were inspected while working |
| Constraints | English default, Kazakh/Russian/English support, owner-supplied progress claims, no fabricated evidence, privacy rules, free hosting requirement, and no commit without owner approval |
| Relevant files | `tsis-01/site/` implementation, `design/` artefacts, `report.md`, `AI_USAGE.md`, `ai-evidence.md`, `submission.yml`, and `tests/` |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
No separate reviewing agent was used. I did not send an agent-review prompt, so none is claimed.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| — | Agentic review not performed | Pending | Do not invent a review prompt, agent response, or findings; complete this with a real review before submission | No reviewing-agent exchange is present in `ai-evidence.md` |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | Not deployed; no public URL |
| Final commit | Not created; owner approval is required before any commit |
| Release tag | Not created |
| Launch date | Not launched |
| Hosting limitations | InfinityFree account, subdomain, and deployment are not configured; no credentials were provided or requested |
| Known limitations | No public deployment or deployed screenshots; translations await owner review; no independent user test or agentic review; first unchanged prototype commit was not preserved; reflection remains for the owner |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | FAIL | Not checked on a deployed URL; local language switching passed in T-06 |
| Every navigation path | FAIL | Not checked on a deployed URL; local navigation passed in T-03–T-05 |
| Every asset (images, fonts, styles) | FAIL | No deployed assets to inspect; local images loaded in T-12 |
| Every form | FAIL | No deployed form to inspect; the local page has none (T-10) |
| Mobile layout | FAIL | No deployed mobile page to inspect; local viewport checks passed in T-08 |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| E1 | No real launch desktop/mobile screenshots; there is no deployed site |
| E2 | No per-language launch screenshots; there is no deployed site |
| A1 | Six complete, unedited prompt/response exchanges with evaluations have not been assembled |
| L4 | CP1–CP4 hashes are recorded; CP5 does not yet have a commit |
| L7 | The unchanged first prototype output was not preserved as a commit |
| L11 | No independent-person user test was performed |
| L13 | No separate agentic review or verified review findings were produced |
| L14 | No public HTTPS URL, final commit, release tag, or deployed checks exist |
| L15 | The 400–600 word reflection must be written by the owner |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- The owner must write this reflection in their own words. It is intentionally not generated here. -->
