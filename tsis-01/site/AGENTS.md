# Site contribution guide

## Scope

This directory is a static trilingual personal game journal. It records only the owner's supplied Hollow Knight and Silksong progress and a planned Celeste run. It is not affiliated with or endorsed by Team Cherry.

## Commands

- Local preview: `python -m http.server 8000` from this directory.
- No install, build, or test dependencies are required.
- Before release, open `index.html` locally and check desktop, mobile, all language choices, navigation anchors, and both local image files.

## Conventions

- Keep text, page metadata, and timeline entries in `app.js` translation dictionaries for `kk`, `ru`, and `en`.
- Keep layout and responsive behavior in `styles.css`; keep semantic document structure in `index.html`.
- Keep journal filters keyboard-operable and update their `aria-pressed` state and live entry count.
- Use native HTML and browser APIs. No framework or third-party font is needed.
- Do not add unverified personal claims, unlicensed art, credentials, or private details. Preserve image attribution in `README.md`.
- Maintain keyboard focus visibility, meaningful image alt text, reduced-motion support, and a usable 320 px viewport.

## Acceptance criteria

- The page starts in English with UTF-8 metadata and a declared `lang`.
- Each language button updates the page text, metadata, `lang`, and journal entries without navigating away.
- Each journal filter shows only the selected game's entries and updates the announced count.
- Hollow Knight shows 108/112 progress, three of five Pantheons, all bindings on the first three, and the stated approximate playtime.
- Silksong shows 100% game completion separately from the approximately 2–3 remaining Hunter's Journal entries.
- The journal includes only the owner-provided milestones and marks the start date as approximate.
- Celeste appears as a future plan, not as a completed or started run.
- Both sourced screenshots load locally and link to their Steam store sources.
