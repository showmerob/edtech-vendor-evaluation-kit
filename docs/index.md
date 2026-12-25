# Documentation Hub

Welcome to the **Edtech Vendor Evaluation Kit**, an open-source, district-neutral set of tools for evaluating K-12 software, instructional platforms, communication tools, and operational systems on verified evidence.

This kit sits alongside the **District AI Guidelines Kit** and the **District Technology Guidelines Kit**, providing practical procurement, privacy, and pilot governance that any school district can adapt locally.

> **How this kit is built:** This toolkit is a practical compilation of existing research, technical and accessibility standards, federal and state privacy requirements, and K-12 practitioner guidance, translated into repeatable school workflows. Full references are listed in [Sources and Attribution](sources.md).

> **Not legal advice:** Legal summaries and state alignment pages in this kit are provided for informational and operational planning purposes. Always confirm privacy agreements, procurement rules, and statutory interpretations with your district's legal counsel.

## Three Core Tools

| Core Tool | What It Provides | Companion Templates & Printables |
| :--- | :--- | :--- |
| **[Scored Vendor Evaluation Rubric](vendor-evaluation-rubric.md)** | Step 0 intake, Step 1 deal-breaker gate, Step 2 weighted criteria (summing to 100, Kit default set locally), 0 to 5 evidence scale ("score the evidence, not the promise"), shared capability matrix method, unproven risk list, proof gate option, and 4-vendor scoring worksheet. | [Interactive Risk Scorer](vendor-risk-scorer.html) \| [Scoring Sheet CSV](../templates/vendor-rubric-scoring-sheet.csv) \| [Capability Matrix CSV](../templates/capability-matrix.csv) \| [Printable One-Pager HTML](../printables/rubric-score-sheet.html) \| [PDF](../printables/rubric-score-sheet.pdf) |
| **[Vendor Privacy & Risk Scorer](vendor-risk-scorer.html)** | Interactive, zero-dependency browser tool to score prospective K-12 edtech tools across 5 core dimensions with automatic deal-breaker overrides, optional AI Two-Contract & PII Minimization verification, sample K-12 evaluations, local browser save, formula-safe CSV export, and a 1-page print review sheet. | Runs directly in your browser (no server upload) |
| **[Data Privacy Checklist](data-privacy-checklist.md)** | Complete K-12 vendor privacy, security, AI, accessibility, archiving, and exit checklist aligned to federal FERPA, COPPA (including the amended COPPA Rule), PPRA, and all 50 states plus DC, with Required vs. Recommended labels, vendor questions, and evidence to request. | [Vendor Questionnaire](../templates/vendor-privacy-questionnaire.md) \| [DPA Term Checklist CSV](../templates/dpa-term-checklist.csv) \| [Printable One-Pager HTML](../printables/privacy-checklist-one-pager.html) \| [PDF](../printables/privacy-checklist-one-pager.pdf) |
| **[Two-Contract AI Verification & PII Minimization](two-contract-ai-verification.md)** | Plain-language guide and checklist for verifying both Contract 1 (district-to-vendor DPA/AI addendum) and Contract 2 (vendor-to-upstream AI provider enterprise/API no-training, ZDR, abuse-log, and change-notice terms), plus the vendor Data Payload and Field-Disclosure Table and PII Minimization Tiers (Tier A / B / C). | [AI Data Payload CSV](../templates/ai-data-payload-field-disclosure.csv) \| [Printable Checklist HTML](../printables/two-contract-ai-verification-checklist.html) \| [PDF](../printables/two-contract-ai-verification-checklist.pdf) |
| **[ESSA Evidence of Effectiveness Module](essa-evidence-of-effectiveness.md)** | Standalone starter module compiling ESSA Section 8101(21) Tiers 1 to 4, an 8-point district evidence verification checklist, a decision matrix pairing evidence with Privacy/Security and TCO, and mapping to Rubric Criterion C5. | [Printable Checklist HTML](../printables/essa-evidence-review-checklist.html) \| [PDF](../printables/essa-evidence-review-checklist.pdf) |
| **[Pilot Plan Template](pilot-plan-template.md)** | Fill-in template with entry criteria (signed DPA first), pre-pilot baseline and metrics, scripted acceptance tests from unverified capability rows, role sign-offs, calendar alignment for board and renewal dates, handling free trials and sales deadlines, certified deletion, and Go / No-Go table. | [Printable One-Pager HTML](../printables/pilot-plan-one-pager.html) \| [PDF](../printables/pilot-plan-one-pager.pdf) |

## Supporting Guides and State Reference

| Resource | Purpose |
| :--- | :--- |
| **[Step-by-Step Evaluation Process](evaluation-process.md)** | Seven-stage walkthrough connecting intake, software approval and privacy gate, locked rubric, structured demos, pilot, team pricing negotiation, board approval, and annual review. |
| **[State Student Data Privacy Alignment (50 States + DC)](states/index.md)** | Interactive tile grid map, summary counts, sortable table, and 51 individual jurisdiction pages covering state student data privacy laws for vendors and operators, contract requirements, and checklist additions. |
| **[State Verification Log](states/VERIFICATION.md)** | Full audit ledger listing every jurisdiction's classification, official or secondary sources, date checked, and any unverified items. |
| **[Sources and Attribution](sources.md)** | Verified directory of every federal statute, federal regulation, agency guidance page, accessibility rule, security standard, and privacy consortium cited in the kit. |
| **[Customize This Kit](../CUSTOMIZE.md)** | Step-by-step guide to swapping placeholders, setting local criteria weights, and adapting templates to your district's approval calendar. |
| **[Using This Kit with AI Assistants](using-with-ai-tools.md)** | Data privacy cautions, file-loading instructions, general setup steps for district-approved AI assistants (Gemini, NotebookLM, ChatGPT, Claude, and Copilot), and starter prompts grounded in this kit. |

## Quick Start by Role

- **Instructional or Operational Lead:** Start with [Evaluation Process](evaluation-process.md), complete [Rubric Step 0 Intake](vendor-evaluation-rubric.md#step-0-intake-and-problem-of-practice), review vendor efficacy claims with the [ESSA Evidence-of-Effectiveness Module](essa-evidence-of-effectiveness.md), and draft your shared [Capability Matrix CSV](../templates/capability-matrix.csv).
- **Data Privacy Officer or Counsel:** Review [Data Privacy Checklist](data-privacy-checklist.md) and [Two-Contract AI Verification](two-contract-ai-verification.md), check your jurisdiction in [State Privacy Alignment](states/index.md), and send the [Short Vendor Privacy Questionnaire](../templates/vendor-privacy-questionnaire.md) plus [AI Data Payload CSV](../templates/ai-data-payload-field-disclosure.csv).
- **IT, Systems Integration, and Security Lead:** Review Step 1 Security Gate, test SIS/SSO/rostering edge cases, and build scripted acceptance tests in the [Pilot Plan Template](pilot-plan-template.md).
- **Finance and Procurement Lead:** Verify full-term TCO, SKU consistency across term lengths, renewal caps, and board approval thresholds before responding to vendor quotes.
