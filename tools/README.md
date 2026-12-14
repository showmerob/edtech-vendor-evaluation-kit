# Site Build and Verification Tools

These scripts generate the static HTML site, the 51-jurisdiction state privacy alignment pages, and the print-ready one-pagers from Markdown and JSON sources.

## Commands

Run from the repository root:

```bash
cd tools && npm install && cd ..
node tools/build-site.mjs
node tools/render-printables.mjs
node tools/check-site.mjs
```

## Scripts

- `tools/build-states.mjs`: Reads `data/states-privacy.json` and generates `docs/states/index.md`, `docs/states/VERIFICATION.md`, and 51 per-jurisdiction Markdown pages (`docs/states/al.md` through `wy.md` plus `dc.md`).
- `tools/build-site.mjs`: Runs `build-states.mjs`, builds the three print-ready HTML one-pagers in `printables/`, and converts every Markdown file into a sibling HTML page with navigation, breadcrumbs, callouts, accessible tables, and Mermaid diagrams.
- `tools/render-printables.mjs`: Uses headless Microsoft Edge to export US Letter PDFs and PNG previews for every file in `printables/*.html`.
- `tools/check-site.mjs`: Verifies Markdown-to-HTML parity, 51 state pages, printable PDF/PNG outputs, relative links, Mermaid diagrams, and content hygiene rules.
