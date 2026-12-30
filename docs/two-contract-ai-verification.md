# Two-Contract AI Vendor Verification and PII Minimization

When an AI-enabled edtech vendor promises that it "does not train on student data," that promise rests on **two contracts, not one**:

1. **Contract 1 (District to Vendor):** The district's Data Privacy Agreement (DPA), AI addendum, or state SDPC NDPA exhibit governing what the edtech vendor may collect, store, process, and retain.
2. **Contract 2 (Vendor to Upstream AI Provider and AI Subprocessors):** The commercial or enterprise API agreement between the edtech vendor and every upstream large language model (LLM), foundation model, or AI subprocessor that receives prompts, attachments, audio, or student records.

A district DPA binds the edtech vendor, **not** the upstream model provider. If the vendor routes student inputs through a consumer AI account, an unverified API tier, or an undisclosed subprocessor with default logging or training enabled, Contract 1 alone will not stop upstream retention or model training.

Separately, the strongest privacy safeguard is **architectural minimization**: if student personally identifiable information (PII) - such as names, student IDs, email addresses, demographic records, or IEP/504 flags - never leaves the district environment, there is **less to trust** downstream because student protection does not depend solely on contractual promises.

> **Not legal advice:** This verification guide is an operational screening tool for K-12 district teams. Confirm all contract language, DPA flow-down clauses, and statutory requirements with your district's legal counsel before transferring any student data or enabling AI features.

> **Key Principle: Verify both contracts, and prefer "less to trust"**
>
> Always verify both Contract 1 and Contract 2 before piloting or approving an AI-enabled product. Give higher rubric credit to tools that strip, pseudonymize, or keep student PII inside the district environment before AI processing occurs.

## Companion Tools and Templates

- **Vendor field-disclosure spreadsheet:** AI Data Payload and Field-Disclosure Table ([Download Excel .xlsx](../downloads/excel/ai-data-payload-field-disclosure.xlsx) | [CSV](../templates/ai-data-payload-field-disclosure.csv))
- **Full privacy screening checklist:** [Data Privacy Checklist - Section 6: AI Governance Terms](data-privacy-checklist.md#6-artificial-intelligence-ai-governance-terms)
- **Early vendor intake form:** [Short Vendor Privacy Questionnaire](../templates/vendor-privacy-questionnaire.md)
- **Rubric scoring guidance:** [Scored Vendor Evaluation Rubric - Criterion C2](vendor-evaluation-rubric.md#step-2-weighted-evaluation-criteria-total-100)
- **Interactive screening tool:** [Vendor Privacy & Risk Scorer](vendor-risk-scorer.html)
- **Printable desk checklist:** [Two-Contract AI Verification Checklist (HTML)](../printables/two-contract-ai-verification-checklist.html) | [PDF](../printables/two-contract-ai-verification-checklist.pdf)

## How the Two-Contract Chain Works

Every AI feature that calls an external model creates at least two contractual boundaries. Districts should map data flow across both hops and check where PII is removed or transformed before it crosses the district boundary.

```mermaid
flowchart LR
    D["District Environment<br/>SIS, LMS, student records<br/>(Minimize, redact, or<br/>pseudonymize PII here)"] -- "Contract 1:<br/>District DPA and AI Addendum<br/>(Ownership, no training,<br/>retention, breach notice)" --> V["Edtech Vendor Platform<br/>Application logic, prompt<br/>assembly, audit logs"]
    V -- "Contract 2:<br/>Vendor-to-Upstream Enterprise/API Terms<br/>(No training, ZDR or limited retention,<br/>abuse-log limits, breach flow-down)" --> U["Upstream AI Provider and<br/>AI Subprocessors<br/>(LLM APIs, speech/vision models)"]

    classDef district fill:#166534,stroke:#14532D,color:#FFFFFF
    classDef vendor fill:#1E3A5F,stroke:#152C4A,color:#FFFFFF
    classDef upstream fill:#9A3412,stroke:#7C2D12,color:#FFFFFF
    class D district
    class V vendor
    class U upstream
```

*Diagram description: A horizontal three-stage data-flow and contract diagram. On the left, the District Environment (SIS, LMS, and student records, where PII should be minimized, redacted, or pseudonymized) connects via Contract 1 (District DPA and AI Addendum covering ownership, no training, retention, and breach notice) to the Edtech Vendor Platform in the middle (application logic, prompt assembly, and audit logs). The Edtech Vendor Platform connects via Contract 2 (Vendor-to-Upstream Enterprise or API Terms covering no training, zero data retention or limited retention, abuse-log limits, and breach flow-down) to the Upstream AI Provider and AI Subprocessors on the right (LLM APIs and speech or vision models).*

### Why Contract 1 Alone Is Not Enough

- **Privity of contract:** Your district signs a DPA with the edtech vendor, not with the upstream AI provider. Unless the vendor holds matching enterprise or API terms with every upstream provider (Contract 2) and flows down your DPA obligations, the upstream provider operates under its own default terms.
- **Consumer vs. enterprise API terms:** Many model providers prohibit training on enterprise or paid API tiers by default while permitting training or extended retention on consumer, free, or web-wrapped tiers. A vendor's marketing claim must be backed by confirmation of the exact API/enterprise tier in use.
- **Hidden retention exceptions:** Even when an upstream provider commits to "no training," providers commonly retain API inputs and outputs for a temporary window (for example, 30 days) for abuse monitoring or trust-and-safety review unless a written **Zero-Data-Retention (ZDR)** agreement is active.
- **Silent model switching:** Vendors frequently add, swap, or route prompts across multiple LLM providers for cost or latency reasons. Without advance written change notice, a vendor that passed review in October may route student work to a different upstream provider in March.

## Two-Contract AI Verification Checklist

Run this checklist alongside [Section 6 of the Data Privacy Checklist](data-privacy-checklist.md#6-artificial-intelligence-ai-governance-terms) during Step 1 (Deal-Breaker Gate) and Step 2 (Criterion C2 scoring) before any pilot or production student data touches an AI feature.

| ID | Scope | What to Verify | Evidence to Request from the Vendor | Pass / Partial / Fail | Notes |
| :--- | :---: | :--- | :--- | :---: | :--- |
| **TC-1** | **Contract 1 (District-Vendor)** | **No-training and no-secondary-use clauses:** Contract 1 explicitly prohibits the vendor from using district data, student or staff prompts/inputs, AI outputs, or usage metadata to train, fine-tune, or improve general, shared, or third-party AI models. | Executed DPA / AI addendum citing exact no-training and purpose-limitation sections | `[P / Par / F]` | |
| **TC-2** | **Contract 1 (District-Vendor)** | **Retention, deletion, and ownership:** Contract 1 confirms district ownership of inputs and outputs, sets a strict retention limit (no indefinite retention), and requires certified deletion of AI prompts, outputs, and logs upon request or contract/pilot end. | DPA ownership, retention schedule, and Certificate of Deletion clauses | `[P / Par / F]` | |
| **TC-3** | **Contract 1 (District-Vendor)** | **AI feature defaults and field disclosure:** Every AI feature is inventoried, off by default or admin-toggleable by school/grade, and backed by a completed Data Payload and Field-Disclosure Table attached to the review record. | Completed AI Data Payload Table ([Excel .xlsx](../downloads/excel/ai-data-payload-field-disclosure.xlsx) \| [CSV](../templates/ai-data-payload-field-disclosure.csv)) and live admin console toggle demo | `[P / Par / F]` | |
| **TC-4** | **Contract 2 (Vendor-Upstream)** | **Full upstream AI provider and subprocessor disclosure:** Vendor identifies every upstream model provider, model hosting environment (for example direct API vs. cloud-hosted enterprise endpoint), and AI subprocessor that receives district data. | Current AI subprocessor schedule naming each upstream provider, hosting region, and role | `[P / Par / F]` | |
| **TC-5** | **Contract 2 (Vendor-Upstream)** | **Enterprise / API terms (not consumer terms) and upstream no-training:** Vendor confirms in writing that every upstream AI integration runs under binding commercial enterprise or API agreements - never consumer or free-tier accounts - with contractual no-training terms. | Written vendor attestation citing upstream enterprise/API tier and applicable data-processing addendum | `[P / Par / F]` | |
| **TC-6** | **Contract 2 (Vendor-Upstream)** | **Written Zero-Data-Retention (ZDR) or limited-retention terms:** Vendor confirms whether a written ZDR agreement is in place with each upstream model provider; if not ZDR, vendor discloses the exact maximum upstream retention window in days. | Written ZDR confirmation or upstream data-retention specification per provider | `[P / Par / F]` | |
| **TC-7** | **Contract 2 (Vendor-Upstream)** | **Logging and abuse-monitoring retention exceptions:** Vendor discloses whether upstream providers retain prompts/outputs temporarily for safety, fraud, or abuse monitoring, for how long, whether PII is stripped before sending, and who can access those logs. | Written disclosure of upstream trust-and-safety / abuse-logging retention windows and access controls | `[P / Par / F]` | |
| **TC-8** | **Contract 2 (Vendor-Upstream)** | **Human review disclosures and guardrails:** Vendor discloses whether vendor staff or upstream provider staff may ever read prompts/outputs for debugging or safety review, and confirms educator human-in-the-loop review and clear AI labeling for student-facing outputs. | Written human-access boundary policy and live demo of educator review / AI transparency labels | `[P / Par / F]` | |
| **TC-9** | **Contract 2 (Vendor-Upstream)** | **Flow-down of privacy, security, and breach notice:** Contract 1 obligates the vendor to flow down equivalent privacy, security, and incident-notification duties to upstream AI providers so upstream breaches reach the district within the Contract 1 timeline. | DPA subprocessor flow-down and breach notification clauses | `[P / Par / F]` | |
| **TC-10** | **Change Control** | **Advance notice when switching or adding AI providers:** Vendor must give advance written notice (for example 30 days) before adding, replacing, or routing data to a new upstream model provider or AI subprocessor, with a district right to disable AI features or object. | DPA subprocessor change-notification clause and notice subscription channel | `[P / Par / F]` | |

## Data Payload and Field-Disclosure Table

Require every AI-enabled vendor to complete this table before piloting or contracting so your team knows **exactly** which fields enter AI features and which fields cross the district boundary. Download the editable starter spreadsheet: [Download Excel (.xlsx)](../downloads/excel/ai-data-payload-field-disclosure.xlsx) | [CSV](../templates/ai-data-payload-field-disclosure.csv).

The sample rows below use **clearly fictional values** to show the level of specificity districts should require from vendors:

| Field Name | Example Value (Fictional) | Data Category | Sent to AI Feature? | Leaves District Environment? | Transformed Before Sending? | Recipient | Purpose | Retention at Recipient | District Can Disable or Redact? |
| :--- | :--- | :--- | :---: | :---: | :--- | :--- | :--- | :--- | :---: |
| `student_full_name` | `Jordan Rivera` *(fictional)* | Direct identifier | No | No | Removed before AI call | Vendor app only (not sent to LLM) | Account display inside LMS | Term of contract; purged 30 days post-exit | Yes (excluded by default) |
| `student_sis_id` | `STU-00001` *(fictional)* | Direct identifier | No | No | Pseudonymized to random session token (`sess_9f2a`) | Vendor app only; token sent to upstream API | Correlate response to session | ZDR (0 days at upstream API) | Yes (tokenized by default) |
| `student_email` | `student001@example.edu` *(fictional)* | Direct identifier | No | No | Removed before AI call | Vendor SSO only | Authentication | Term of contract | Yes (never sent to AI) |
| `grade_level` | `Grade 7` *(fictional)* | Indirect identifier | Yes | Yes | None (band label only) | Upstream AI provider (Enterprise API) | Match reading level of feedback | ZDR (0 days; no abuse-log retention) | Yes (admin toggle) |
| `writing_draft_text` | `My science lab tested water temperature...` *(fictional)* | Education record content | Yes | Yes | Automated PII scrubber strips names/emails before send | Vendor platform and Upstream AI provider | Generate formative writing feedback | Vendor: school year; Upstream API: ZDR (0 days) | Yes (feature off by default) |
| `iep_or_504_flag` | `Accommodations: extended time` *(fictional)* | Sensitive attribute / education record | Optional | No | Removed (never sent to external LLM) | Vendor app only | Display teacher workflow cue | Term of contract | Yes (excluded from sync) |
| `usage_latency_ms` | `420` *(fictional)* | Metadata | Yes | Yes | Aggregated | Vendor telemetry store | Monitor system reliability | 90 days rolling | No (non-PII operational metric) |

> **Warning: Free-text student inputs can carry PII even when roster fields are excluded**
>
> Even if a vendor excludes `student_full_name` and `student_sis_id` from the API payload, students routinely type their own names, school names, or personal details into open-ended writing prompts or chat boxes. Ask whether the vendor applies automated PII redaction before sending free text upstream, and verify Contract 2 ZDR and no-training terms regardless.

## PII Minimization Tiers and the "Less to Trust" Principle

Contracts are essential, but contracts are reactive: you only discover a breach of a contractual promise after data has already left your control. Under the **"less to trust" principle**, districts award higher privacy credit when student PII is kept inside the district environment (or stripped/pseudonymized before AI processing), because risk drops structurally rather than relying solely on downstream promises.

| Minimization Tier | Architectural & Contractual Posture | What Leaves the District Environment | Guidance for Rubric Criterion C2 (Data Privacy & Security) |
| :--- | :--- | :--- | :--- |
| **Tier A: PII stays in the district environment** *(Highest protection)* | AI processing uses de-identified, pseudonymized, tokenized, or redacted inputs, or runs inside district-controlled cloud/infrastructure; Contract 1 DPA and AI controls are also in place. | **No student PII** (no student names, student IDs, emails, home details, or sensitive attributes) leaves the district boundary for AI processing. | **Eligible for highest C2 scores (4 to 5)** when verified live or passed in a district acceptance test alongside core security controls. |
| **Tier B: Limited PII leaves under verified two-contract protections** | Strictly minimized student data or education record content leaves the district environment for AI processing, AND **both Contract 1 and Contract 2** (upstream enterprise/API no-training, ZDR or short documented retention, abuse-log disclosure, breach flow-down, change notice) plus the Field-Disclosure Table are verified in writing. | **Strictly necessary fields only**, disclosed row by row in the Data Payload Table, with optional/sensitive fields excluded or redacted. | **Eligible for moderate-to-strong C2 scores (3 to 4)** when two-contract terms and live admin/redaction controls are verified; reserve **5** for passed acceptance tests with minimal exposure. |
| **Tier C: PII leaves and upstream protections are unverified or absent** *(High risk / gate blocker)* | Student PII or unredacted student work leaves the district environment, while upstream AI providers are undisclosed, run on consumer terms, lack written no-training/ZDR terms, or rely solely on a vendor's verbal/marketing promise. | **Unminimized or undisclosed student PII** sent to unverified upstream providers or subprocessors. | **Score C2 at 0 to 2 and hold at Step 1 Gate (G2 / G5).** Do not pilot with real student data or approve until upstream terms are verified in writing or PII is eliminated before AI processing. |

## How This Module Fits into the Kit

1. **Step 1 Deal-Breaker Gate ([Data Privacy Checklist](data-privacy-checklist.md#6-artificial-intelligence-ai-governance-terms)):** Screen `AI-1` through `AI-7` and send the [Short Vendor Privacy Questionnaire](../templates/vendor-privacy-questionnaire.md) together with the AI Data Payload Table ([Excel .xlsx](../downloads/excel/ai-data-payload-field-disclosure.xlsx) | [CSV](../templates/ai-data-payload-field-disclosure.csv)).
2. **Step 2 Rubric Scoring ([Scored Vendor Evaluation Rubric](vendor-evaluation-rubric.md#step-2-weighted-evaluation-criteria-total-100)):** Apply the Tier A / Tier B / Tier C guidance when scoring Criterion **C2 (Data privacy and security)**.
3. **Interactive Screening ([Vendor Privacy & Risk Scorer](vendor-risk-scorer.html)):** Enable the optional **AI-Enabled Product: Two-Contract & PII Minimization** panel to log your verification checks, select Tier A / B / C, see live guidance and recommendation caps, and export the results to CSV or a 1-page print review sheet.
4. **Pilot Acceptance Testing ([Pilot Plan Template](pilot-plan-template.md)):** Add a scripted acceptance test confirming AI features are off by default, excluded fields do not appear in network/API payloads, and admin toggles work as documented.

## Authoritative Frameworks Referenced

This guide operationalizes existing federal privacy law and risk frameworks for K-12 AI procurement (full citations in [Sources and Attribution](sources.md)):

- **FERPA** (`20 U.S.C. 1232g`; `34 CFR 99.31(a)(1)(i)(B)` and `99.33(a)`): school official direct control and strict use/redisclosure boundaries across contractors and subprocessors.
- **Amended COPPA Rule** (`16 CFR Part 312`; `90 FR 16918`, compliance date April 22, 2026): strict collection minimization, ban on indefinite retention, and prohibition on non-integral third-party disclosures without separate opt-in consent.
- **NIST AI Risk Management Framework (AI RMF 1.0)** and **NIST Generative AI Profile (NIST AI 600-1)**: mapping third-party model supply chains, managing data privacy and retention boundaries, and enforcing human oversight.
- **SDPC National Data Privacy Agreement (NDPA)**: subprocessor disclosure, advance notice, and contractual flow-down structure.
