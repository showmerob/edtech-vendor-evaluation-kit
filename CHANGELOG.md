# Changelog

All notable changes to the Edtech Vendor Evaluation Kit are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.2.0] - 2026-12-16

### Added
- **Using This Kit with AI Assistants (`docs/using-with-ai-tools.md`):** Step-by-step guide for district teams using district-approved AI assistants (including Google Gemini, NotebookLM, ChatGPT, Claude, and Microsoft Copilot) with this kit, covering data privacy and confidentiality cautions, mandatory human review, which kit files to load, general setup instructions, six ready-to-paste starter prompts grounded in the kit, and practical tips.
- Added navigation, landing page, documentation hub, and README links to the new AI assistants guide (`tools/build-site.mjs`, `index.html`, `docs/index.md`, `README.md`).

## [0.1.0] - 2026-12-14

### Added
- Initial release of the open-source, district-neutral **Edtech Vendor Evaluation Kit**, a sibling kit to the District AI Guidelines Kit and the District Technology Guidelines Kit.
- **Scored Vendor Evaluation Rubric (`docs/vendor-evaluation-rubric.md`):** Step 0 intake, Step 1 deal-breaker gate, Step 2 weighted criteria summing to 100 (Kit default, set locally), 0 to 5 evidence scale ("Score the evidence, not the promise"), shared capability matrix method with status and evidence source labels, "not proven by any vendor" risk list, scripted proof gate option, 4-vendor scoring worksheet, Mermaid gate diagram, and companion CSV templates (`templates/vendor-rubric-scoring-sheet.csv`, `templates/capability-matrix.csv`).
- **Data Privacy Checklist (`docs/data-privacy-checklist.md`):** K-12 vendor privacy, security, AI, accessibility, archiving, and exit checklist aligned to federal FERPA, COPPA (including the amended COPPA Rule), PPRA, and state student data privacy laws, plus `templates/vendor-privacy-questionnaire.md` and `templates/dpa-term-checklist.csv`.
- **Pilot Plan Template (`docs/pilot-plan-template.md`):** Fill-in pilot plan covering entry criteria (signed DPA before any student data moves), baseline and success metrics set before launch, scripted acceptance tests, role sign-offs, approval-calendar alignment, handling free trials and sales pressure, certified post-pilot deletion, Go / No-Go table, and Mermaid evaluation flow diagram.
- **50-State plus DC Student Data Privacy Alignment (`docs/states/`):** Auditable dataset (`data/states-privacy.json`), generator (`tools/build-states.mjs`), index page with 51-jurisdiction tile grid map, summary counts, and sortable table (`docs/states/index.md`), 51 per-jurisdiction pages (`docs/states/al.md` through `wy.md` plus `dc.md`), and full verification audit log (`docs/states/VERIFICATION.md`).
- **Step-by-Step Evaluation Process (`docs/evaluation-process.md`)**, **Documentation Hub (`docs/index.md`)**, **Sources and Attribution (`docs/sources.md`)**, **Customization Guide (`CUSTOMIZE.md`)**, **Contributing Guide (`CONTRIBUTING.md`)**, **Landing Page (`index.html`)**, and **404 Page (`404.html`)**.
- **Print-ready one-pagers (`printables/`):** Rubric Score Sheet, Data Privacy Checklist One-Pager, and Pilot Plan One-Pager in printable HTML, US Letter PDF, and PNG formats.
- **Static site generator and verification tooling (`tools/`):** `build-site.mjs`, `build-states.mjs`, `render-printables.mjs`, and `check-site.mjs`.
