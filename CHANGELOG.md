# Changelog

All notable changes to the Edtech Vendor Evaluation Kit are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.3.0] - 2026-12-25

### Added
- **Two-Contract AI Vendor Verification and PII Minimization (`docs/two-contract-ai-verification.md`):** Explains the two-contract chain (Contract 1: district-to-vendor DPA/AI addendum; Contract 2: vendor-to-upstream AI provider enterprise/API terms) with a Mermaid data-flow diagram, a 10-point Two-Contract AI Verification Checklist (`TC-1` to `TC-10`), a vendor Data Payload and Field-Disclosure Table, and PII Minimization Tiers (`Tier A` / `Tier B` / `Tier C`) grounded in the "less to trust" principle.
- **AI Data Payload and Field-Disclosure CSV Template (`templates/ai-data-payload-field-disclosure.csv`):** Editable 10-column vendor disclosure template pre-populated with clearly fictional example rows.
- **Two-Contract AI Verification Printable Checklist (`printables/two-contract-ai-verification-checklist.html`, `.pdf`, `.png`):** Print-ready one-page desk reference.
- **Evidence of Effectiveness: ESSA Tiers 1 to 4 Starter Module (`docs/essa-evidence-of-effectiveness.md`):** Standalone, open starter module compiling ESSA Section 8101(21) (`20 U.S.C. 7801(21)`) and U.S. Department of Education Non-Regulatory Guidance (*Using Evidence to Strengthen Education Investments*) into a Tier 1 to Tier 4 comparison table, an 8-point District Evidence Verification Checklist (`EV-1` to `EV-8`), an Evidence x Privacy/Security x TCO decision matrix, and Rubric Criterion C5 scoring guidance.
- **ESSA Evidence Review Printable Checklist (`printables/essa-evidence-review-checklist.html`, `.pdf`, `.png`):** Print-ready one-page review sheet.

### Changed
- **Scored Vendor Evaluation Rubric (`docs/vendor-evaluation-rubric.md`):** Added AI-enabled Criterion C2 scoring guidance prioritizing Tier A PII minimization and verified two-contract terms (while keeping default weights summing to 100), and cross-linked the ESSA Evidence-of-Effectiveness module in Criterion C5.
- **Data Privacy Checklist (`docs/data-privacy-checklist.md`):** Updated Section 6 (AI Governance Terms) so `AI-2` and `AI-4` explicitly require verifying both contracts, and added `AI-6` (Data Payload and Field-Disclosure Table) and `AI-7` (PII minimization tier verification).
- **Vendor Privacy & Risk Scorer (`docs/vendor-risk-scorer.html`, `assets/js/vendor-risk-scorer.js`, `assets/css/site.css`):** Added an optional, backward-compatible "AI-Enabled Product Verification" panel with PII Minimization Tier selection, two-contract verification checkboxes, live guidance, transparent recommendation caps (Tier C caps at Hold; incomplete Tier B caps at Conditional), CSV export rows, and 1-page print support.
- **Short Vendor Privacy Questionnaire (`templates/vendor-privacy-questionnaire.md`):** Expanded Part 3 with two-contract verification, upstream enterprise/API ZDR and abuse-log questions, field-disclosure table request, and PII minimization questions (20 questions total).
- **Navigation, Hubs, Process, and Sources (`tools/build-site.mjs`, `index.html`, `docs/index.md`, `docs/evaluation-process.md`, `docs/sources.md`, `README.md`):** Wired both new modules and printables into sidebar navigation, pager order, landing page, documentation hub, evaluation process, and verified federal/research source citations.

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
