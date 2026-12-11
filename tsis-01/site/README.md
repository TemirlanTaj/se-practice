# RUNLOG — personal game journal

Static, single-page personal journal for Hollow Knight, Hollow Knight: Silksong, and future difficult games. English is the default; Kazakh and Russian are available through the language switch. The site has progress summaries, a filterable dated run log, and two locally stored screenshots.

## Run locally

Open `index.html` in a current browser, or start a local static server from this directory:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`. No build step, package installation, external font, or runtime service is required. For InfinityFree, upload the contents of this directory to the subdomain's web root.

## Source and media

- `index.html` contains the semantic page structure.
- `styles.css` contains layout, visual design, and responsive styles.
- `app.js` contains the three locale dictionaries and page-language behavior.
- `assets/hollow-knight.jpg` and `assets/silksong.jpg` are official screenshots from the respective Steam store pages. The images are copyright Team Cherry; the games' owner has confirmed ownership. Team Cherry's [FAQ](https://www.teamcherry.com.au/faq) grants game owners and press a free license to use its games in original media content. These screenshots are used in a non-commercial, original personal game journal, are attributed, and link back to the official Steam listings. This is an unofficial fan site, not endorsed by Team Cherry.
- No external libraries, fonts, templates, or icon packs are used. The RUNLOG mark and CSS decoration are original text/CSS.

## Conventions and acceptance criteria

- Keep all visitor-facing copy and metadata in `app.js` for `kk`, `ru`, and `en`.
- Keep the page in one document; language buttons update text and `lang` without navigating away or resetting the current section.
- Use semantic headings, visible keyboard focus, descriptive image alt text, and honor reduced-motion preferences.
- Keep personal claims limited to information supplied by the site owner. Dates intentionally omit an unconfirmed year; the Hollow Knight start date is marked approximate.
- Keep downloaded media local, attributed, and under the assignment's 25 MB site limit. Do not add credentials, private data, or images of other people without permission.

## Manual checks

- Check navigation anchors and all three language buttons.
- Filter the journal to all entries, Hollow Knight only, and Silksong only.
- Check the layout at desktop and narrow mobile widths.
- Check that both local images load and have meaningful alt text.
- Check external links open in a separate tab with `noopener noreferrer`.
