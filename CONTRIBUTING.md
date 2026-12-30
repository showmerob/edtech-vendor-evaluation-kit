# Contributing

Contributions from K-12 technology leaders, data privacy officers, procurement specialists, school legal reviewers, instructional leaders, and accessibility practitioners are welcome.

## How to Suggest Changes

- **Small fixes:** Open a pull request for broken statutory links, typos, clearer table wording, or formatting fixes.
- **State privacy law updates:** Open an issue or pull request updating `data/states-privacy.json` with an **official** state legislature or state education agency source link, then run `node tools/build-states.mjs` and `node tools/build-site.mjs`.
- **District adaptations:** Keep district-specific policies, vendor names, and pricing details in your own local fork. Share back only improvements that work for any school district.

## Style and Accuracy Rules

Follow these rules in every file:

1. **Never invent citations, statutes, dates, or URLs.** Every legal reference must link to a verified official government source whenever available, or be explicitly marked as secondary or unverified in `data/states-privacy.json` and `docs/states/VERIFICATION.md`.
2. **Stay district-neutral and vendor-neutral.** Never include specific school district names, real staff or vendor contact names, specific vendor endorsements, or pricing/quote figures.
3. **Label local choices clearly.** Operational recommendations that are not mandated by law (such as default rubric weights) must be labeled **Kit default (set locally)**.
4. **Plain, warm, practitioner voice.** Write clearly for busy district teams. Keep paragraphs short and tables easy to scan.
5. **No em dashes or en dashes.** Do not use em dash or en dash characters anywhere. Use commas, colons, parentheses, hyphens, or "to" for ranges.
6. **Accessible by default.** Include clear column headers in tables, meaningful `alt` text on images, and plain-text diagram descriptions below every Mermaid diagram.

## Google Docs and Google Sheets Copies

Template pages include a "Make a Google Docs copy" button. Each button opens the matching native Google Doc in the shared Google Drive folder [K-12 Toolkits Editable Templates](https://drive.google.com/drive/folders/1jZ1i-xzju28hl9Fc5HghKKdTjDM1gt_P), where a visitor can save a personal copy. The "Make a Google Sheets copy" links sit next to the Excel download links for the spreadsheet trackers on the Start Here page.

The mapping from each template to its Drive file ID lives in `data/google-drive-copies.json`, and `tools/build-site.mjs` reads it when it builds the pages.

Keep the Drive copies in sync: whenever a template changes, update the matching Google Doc or Google Sheet in that folder (for example, upload the rebuilt Word or Excel file and replace the contents, keeping the same file so its ID and link stay the same). If a Drive file is replaced with a new ID, update `data/google-drive-copies.json` and rebuild the site with `node tools/build-site.mjs`.

Coding agents should follow the same rule in AGENTS.md. `tools/build_downloads.py` warns when a downloadable template has no Drive ID mapped.

If a change alters the steps, buttons, page layout, or wording shown in the walkthrough video, flag that the walkthrough video needs a refresh. The refreshed video must be approved before it replaces the published one.

## License Agreement

By submitting a contribution to this repository, you agree that written content is licensed under CC BY 4.0 (see [LICENSE-CONTENT.md](LICENSE-CONTENT.md)) and code, scripts, stylesheets, and HTML templates are licensed under the MIT License (see [LICENSE](LICENSE)).
