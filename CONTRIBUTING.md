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

## License Agreement

By submitting a contribution to this repository, you agree that written content is licensed under CC BY 4.0 (see [LICENSE-CONTENT.md](LICENSE-CONTENT.md)) and code, scripts, stylesheets, and HTML templates are licensed under the MIT License (see [LICENSE](LICENSE)).
