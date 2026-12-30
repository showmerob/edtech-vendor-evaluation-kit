# Scored Vendor Evaluation Rubric

Use this rubric to evaluate edtech software, instructional platforms, communication tools, and operational systems on verified evidence rather than sales promises. Every candidate vendor is checked against the same deal-breaker gate, scored against the same locked criteria weights, and measured against the same capability list.

> **Important: Lock weights before vendor demos**
>
> Set and approve your district's local weights, must-have capabilities, and named sign-off roles **before** any vendor sees the rubric, runs a demo, or sends a pricing proposal. Changing weights after demos undermines fairness, procurement defensibility, and internal trust.

## Step 0: Intake and Problem of Practice

Complete intake before contacting vendors. Starting from a clear problem of practice and an inventory of existing tools (a core step in the [Digital Promise EdTech Procurement Framework](https://digitalpromise.org/programs/edtech-procurement-framework/)) prevents the district from buying features it does not need, duplicating tools it already owns, or allowing unvetted "shadow IT" apps to bypass FERPA and COPPA safeguards.

| Intake Field | District Entry |
| :--- | :--- |
| **District** | `{{DISTRICT_NAME}}` |
| **Evaluation title / category** | `[Evaluation name, e.g., Family Communication Platform or Email Security]` |
| **Problem of practice** | `[What instructional or operational problem are we solving? Who is affected and how do we measure success?]` |
| **Current tools and gap analysis** | `[What tools does the district use today? What works, what fails, and when do current contracts renew?]` |
| **Target decision date and renewal calendar** | `[Board meeting date, procurement deadline, and existing contract renewal notice date]` |
| **Purchasing threshold check** | `[Does total multi-year agreement value trigger competitive bidding, RFP, or board approval?]` |
| **Evaluation lead (by role)** | `[e.g., Director of Instructional Technology]` |
| **Privacy and legal review owner (by role)** | `[e.g., Data Privacy Officer / General Counsel]` |
| **Technical and security review owner (by role)** | `[e.g., Information Security Lead / Systems Integration Manager]` |
| **Instructional or operational owner (by role)** | `[e.g., Executive Director of Curriculum / Communications Director]` |
| **Accessibility and language access owner (by role)** | `[e.g., Special Education / Multilingual Services Lead]` |
| **Finance and procurement owner (by role)** | `[e.g., Chief Financial Officer / Purchasing Director]` |

> **Tip: Separate technical review from leadership review**
>
> Schedule a working technical session with the staff who actually operate district systems (SIS, SSO, security, support) before holding a leadership review or presenting a recommendation to the board.

## Step 1: Deal-Breaker Gate (Pass / Fail)

Run the deal-breaker gate **before** pricing negotiation and **before** any student data moves into a trial or pilot environment. A high weighted score in Step 2 cannot hide a failed non-negotiable in Step 1.

| Gate ID | Non-Negotiable Requirement | Owner Role | Evidence Required | Vendor A | Vendor B | Vendor C | Vendor D |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: | :---: |
| **G1** | **Signed DPA before student data moves:** Vendor agrees to sign the district's Data Privacy Agreement (or applicable state SDPC NDPA exhibit) prior to any pilot or production student data transfer. | `[Privacy / Legal]` | Executed DPA or written redline acceptance | `[Pass / Fail]` | `[Pass / Fail]` | `[Pass / Fail]` | `[Pass / Fail]` |
| **G2** | **Federal and state student privacy compliance:** Vendor meets FERPA school official requirements, COPPA (where applicable), PPRA, and applicable [state student data privacy law](states/index.md), with no sale of student data or targeted advertising. | `[Privacy / Legal]` | Completed [Data Privacy Checklist](data-privacy-checklist.md) | `[Pass / Fail]` | `[Pass / Fail]` | `[Pass / Fail]` | `[Pass / Fail]` |
| **G3** | **Core security controls:** Current independent security audit covering the exact product (such as SOC 2 Type II or ISO 27001), encryption in transit and at rest, MFA for administrative accounts, and documented breach notification. | `[InfoSec Lead]` | Current audit report / bridge letter and security documentation | `[Pass / Fail]` | `[Pass / Fail]` | `[Pass / Fail]` | `[Pass / Fail]` |
| **G4** | **Accessibility commitment:** Vendor provides a current Accessibility Conformance Report (ACR / VPAT) aligned to [WCAG 2.1 Level AA](https://www.w3.org/TR/WCAG21/) (per the DOJ [ADA Title II Web Rule](https://www.ada.gov/resources/2024-03-08-web-rule/) and [Section508.gov ACR guidance](https://www.section508.gov/sell/acr/)) and a documented roadmap for any gaps. | `[Accessibility Lead]` | Current ACR / VPAT and accessibility testing notes | `[Pass / Fail]` | `[Pass / Fail]` | `[Pass / Fail]` | `[Pass / Fail]` |
| **G5** | **Software approval, AI policy, and procurement gate:** Product clears the district's software approval workflow (no click-wrap bypass of district control), AI policy guardrails aligned to the [NIST AI RMF](https://www.nist.gov/itl/ai-risk-management-framework) (default AI settings off or admin-controlled, no training on district data), and public purchasing rules. | `[Tech / Procurement]` | Software approval record and procurement sign-off | `[Pass / Fail]` | `[Pass / Fail]` | `[Pass / Fail]` | `[Pass / Fail]` |

**Gate rule:** Any vendor with a **Fail** on G1 through G5 is paused or eliminated until the gap is resolved in writing. Do not average a failed gate into Step 2.

```mermaid
flowchart LR
    S0["Step 0: Intake<br/>Problem of practice,<br/>current tools, owners"] --> S1{"Step 1: Deal-Breaker Gate<br/>DPA, privacy, security,<br/>accessibility, policy"}
    S1 -- "Any Fail" --> HOLD["Hold or Disqualify<br/>Do not move student data<br/>or negotiate pricing"]
    S1 -- "All Pass" --> S2["Step 2: Capability Matrix<br/>and Weighted Scoring<br/>(Weights sum to 100)"]
    S2 --> PG{"Proof Gate<br/>Unverified rows tested<br/>in demo or pilot"}
    PG -- "Pass / Conditional Pass" --> DEC["Decision Summary<br/>Team recommendation<br/>and board packet"]
    PG -- "Fail" --> HOLD

    classDef primary fill:#1E3A5F,stroke:#152C4A,color:#FFFFFF
    classDef gate fill:#FFF7ED,stroke:#9A3412,color:#7C2D12
    classDef stop fill:#FFF1F2,stroke:#9F1239,color:#881337
    classDef go fill:#F0FDF4,stroke:#166534,color:#14532D
    class S0,S2 primary
    class S1,PG gate
    class HOLD stop
    class DEC go
```

*Diagram description: A horizontal evaluation gate flowchart. Step 0 Intake (problem of practice, current tools, owners) feeds into Step 1 Deal-Breaker Gate (DPA, privacy, security, accessibility, policy). Any Fail sends the vendor to Hold or Disqualify with no student data transfer or pricing negotiation. Passing all gates advances to Step 2 Capability Matrix and Weighted Scoring (weights sum to 100), followed by a Proof Gate where unverified rows are tested in a demo or pilot. Passing leads to the Decision Summary for team recommendation and board packet; failing returns to Hold or Disqualify.*

## Step 2: Weighted Evaluation Criteria (Total = 100)

Weights below are **Kit default (set locally)**. Adjust them to match your district's priorities so that the Local Approved Weights add to exactly **100**, then lock them before demos.

### Evidence Scale (0 to 5): Score the Evidence, Not the Promise

Every criterion is scored from **0 to 5** based on the **strength of verified evidence**, not marketing language:

| Score | Evidence Standard | What Counts |
| :---: | :--- | :--- |
| **5** | **Passed a district acceptance test** | Verified in a scripted test with district scenarios and signed off by the named requirement owner. |
| **4** | **Shown live with district data (not yet signed off)** | Demonstrated live using district data, roster edge cases, or a live district sandbox, pending formal owner sign-off. |
| **3** | **Shown live with vendor sample data** | Demonstrated live in a controlled vendor demo environment without district data. |
| **2** | **Written vendor claim only** | Supported only by public documentation, RFP answers, marketing pages, or vendor emails. |
| **1** | **Needs integration, custom work, or a future release** | Not available out of the box today; requires custom engineering, paid add-ons, or a roadmap item. |
| **0** | **Not available or cannot show** | Vendor confirms the capability does not exist, or declines to demonstrate it. |

**Formula:** `Weighted Score = Weight x (Evidence Score / 5)`

### Weighted Criteria Definitions

| ID | Criterion | Kit Default Weight (Set Locally) | Local Approved Weight | What Reviewers Evaluate |
| :--- | :--- | :---: | :---: | :--- |
| **C1** | **Instructional or operational fit against the capability list** | **25** | `[__]` | Coverage of prioritized Must-have, Important, and Nice-to-have capabilities from the shared capability matrix; daily usability for teachers, staff, students, or families. |
| **C2** | **Data privacy and security** | **20** | `[__]` | Strength of privacy posture beyond the Step 1 floor: data minimization, subprocessor transparency, AI controls and default settings (including [Two-Contract AI Verification and PII Minimization](two-contract-ai-verification.md) for AI-enabled tools), breach timeline, hosting location, penetration testing, and role-based access. |
| **C3** | **Integration with district systems** | **15** | `[__]` | Verified integration with district systems of record (SIS, SSO and rostering such as OneRoster or ClassLink, LMS, identity provider, website, phone/SMS), including real roster edge cases such as dual enrollment, mid-year transfers, and guardian changes. |
| **C4** | **Total cost of ownership over the full term and renewal risk** | **15** | `[__]` | All-in multi-year cost on an apples-to-apples scope (base license, required add-ons, implementation, data migration, training, support, internal staff time), SKU consistency across term lengths, volume pricing drivers, and written multi-year renewal caps. |
| **C5** | **Evidence and demonstrated results** | **10** | `[__]` | Measured results from a district pilot or assessment using district data, independent evidence markers reviewed through the [ESSA Evidence-of-Effectiveness Review Module](essa-evidence-of-effectiveness.md) (such as [What Works Clearinghouse](https://ies.ed.gov/ncee/wwc/) ESSA evidence reviews or [Digital Promise Product Certifications](https://digitalpromise.org/programs/product-certifications/)), and reference calls with districts of comparable context (informed by EdTech Evidence Exchange context-fit research at [InnovateEDU](https://www.innovateedunyc.org/success-stories)). Peer adoption is context, not proof of local fit. |
| **C6** | **Accessibility and language access** | **5** | `[__]` | Verified [WCAG 2.1 Level AA](https://www.w3.org/TR/WCAG21/) usability confirmed through hands-on evaluation ([W3C WAI Evaluation Guidance](https://www.w3.org/WAI/test-evaluate/): keyboard navigation, screen readers, contrast, captions), assistive technology compatibility, and multilingual access for families and students. |
| **C7** | **Implementation, support, and vendor viability** | **5** | `[__]` | Realistic onboarding timeline, training quality, live support responsiveness and SLAs, incident escalation, and vendor organizational stability. |
| **C8** | **Exit, data return, and portability** | **5** | `[__]` | Contractual and tested ability to export all district data and archives in open, standard formats at contract end, transition support, and certified data deletion. |
| **Total** | **Must sum to 100** | **100** | **`100`** | Lock before vendor demos. |

> **Note on pricing and renewal traps:** Compare price per period across term lengths (for example, a short initial term versus a full year) and confirm SKUs and quantities match. Large differences between terms, or a steep drop from first quote to discounted quote, are warning signs of sharp renewal jumps. Request written multi-year renewal caps and verify how usage volume (users, mailboxes, messages, students) changes price.

### AI-Enabled Products: Criterion C2 Scoring Guidance (Two-Contract & PII Minimization)

When evaluating an AI-enabled product under **Criterion C2 (Data privacy and security)**, do not award top scores based solely on a vendor's promise that it "does not train on student data." Apply the [Two-Contract AI Verification and PII Minimization](two-contract-ai-verification.md) tiers without changing the criterion weight (still summing to 100):

- **Higher credit (Score 4 to 5):** Award **5** (after district acceptance test) or **4** (live verification) when student PII **never leaves the district environment** (**Tier A - "less to trust"**: inputs are de-identified, pseudonymized, tokenized, or redacted before AI processing, or AI runs in district-controlled infrastructure) OR when limited PII leaves under **both verified contracts** (**Tier B**: executed Contract 1 district DPA/AI addendum AND verified Contract 2 vendor-to-upstream enterprise/API no-training and ZDR/limited-retention terms, plus a completed Data Payload and Field-Disclosure Table ([Download Excel .xlsx](../downloads/excel/ai-data-payload-field-disclosure.xlsx) | [CSV](../templates/ai-data-payload-field-disclosure.csv))). Prefer Tier A over Tier B when comparing finalists.
- **Moderate credit (Score 3):** Live demo of AI admin controls and written Contract 1 terms are in place, with Contract 2 upstream terms partially documented and scheduled for written confirmation before pilot.
- **Lower credit (Score 0 to 2, and flag Step 1 Gate G2 / G5):** Cap C2 at **2 or below** when the only assurance is a downstream vendor contractual promise without upstream model-provider verification, or when upstream AI providers, API vs. consumer terms, ZDR/retention windows, or abuse-logging exceptions are undisclosed (**Tier C**). Do not move real student data into an AI feature until Contract 2 is verified or student PII is removed before processing.

## Step 3: Shared Capability Matrix Method

Before scoring Criterion C1, build **one shared capability list** grounded in your current-tool gap analysis and evaluate every candidate against that exact list. Download the starter spreadsheet: [Download Excel (.xlsx)](../downloads/excel/capability-matrix.xlsx) | [CSV](../templates/capability-matrix.csv).

### Standard Labels

Use consistent labels so reviewers never mix marketing claims with live verification:

- **Priority levels:** `Must` (required for go-live), `Important` (high value, workaround possible), `Nice` (helpful bonus). Compare candidates head to head on **Must** rows first.
- **Capability status labels:**
  - `Ships today`: Available in general release today without custom work.
  - `Partial`: Meets part of the need or requires a manual workaround.
  - `Planned or exploring`: On a future roadmap (do not score as shipping today).
  - `Gap`: Not supported.
  - `Not shown or unverified`: Claimed or unknown; has not been demonstrated.
- **Evidence source labels:**
  - `Seen live with district data`
  - `Seen live with vendor sample data`
  - `Public documentation only`
  - `Unverified`

> **Warning: Label uneven comparisons explicitly**
>
> If Vendor A completed a live district demo while Vendor B was reviewed only through public documentation, mark the comparison **Uneven evidence** until Vendor B completes the same live walkthrough. Never let an undocumented assumption beat a verified demo, or vice versa.

### Domain Grouping and Coverage Summary

Group capabilities by functional domain (adapt the domains to your software category, such as mass communication, language access, classroom communication, safety and records, attendance, enrollment and forms, staff communication, or security monitoring) and count Must-have coverage by domain:

| Domain | Total Must-Haves | Vendor A (`Ships today`) | Vendor B (`Ships today`) | Vendor C (`Ships today`) | Vendor D (`Ships today`) | Uneven Evidence Flag |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `[Domain 1, e.g., Core Workflow]` | `[__]` | `[__]` | `[__]` | `[__]` | `[__]` | `[Even / Uneven]` |
| `[Domain 2, e.g., Language Access & Accessibility]` | `[__]` | `[__]` | `[__]` | `[__]` | `[__]` | `[Even / Uneven]` |
| `[Domain 3, e.g., Integrations & Rostering]` | `[__]` | `[__]` | `[__]` | `[__]` | `[__]` | `[Even / Uneven]` |
| `[Domain 4, e.g., Privacy, Safety & Records]` | `[__]` | `[__]` | `[__]` | `[__]` | `[__]` | `[Even / Uneven]` |
| `[Domain 5, e.g., Reliability & Edge Cases]` | `[__]` | `[__]` | `[__]` | `[__]` | `[__]` | `[Even / Uneven]` |
| **Total Must-Haves** | **`[__]`** | **`[__]`** | **`[__]`** | **`[__]`** | **`[__]`** | |

### "Not Proven by Any Vendor" Risk List

Track every Must or Important capability that **no candidate has proven yet**. This list is your district's real risk register. Convert every row below into a **scripted demo question** or a **pilot acceptance test** in the [Pilot Plan Template](pilot-plan-template.md).

| Risk ID | Unproven Capability | Priority | Why It Matters Locally | Scripted Demo Question / Acceptance Test | Owner Role |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **R1** | `[Example: Dual-enrollment and mid-year guardian transfer sync]` | Must | `[Avoids lost messages or misrouted student records]` | `[Import anonymized edge-case roster and verify exact guardian mapping]` | `[Systems Integration Lead]` |
| **R2** | `[Example: Emergency delivery override and carrier outage fallback]` | Important | `[Ensures critical alerts reach opted-out families]` | `[Walk through outage runbook and inspect delivery logs]` | `[Operations / Comms Lead]` |
| **R3** | `[Example: Public records archiving and full data export]` | Must | `[Supports state public records requests and clean exit]` | `[Run live export of sample records in open format]` | `[Records / Tech Lead]` |
| **R4** | `[Add district-specific unproven capability]` | `[Must / Important]` | `[Impact]` | `[Pass condition]` | `[Role]` |

## Step 4: Proof Gate Option (Scripted Scenarios)

For high-stakes or district-wide purchases, require finalists to pass a scripted proof gate during demos or a pilot before final scoring.

| Scenario ID | Scripted Test Scenario | Pass Condition | Sign-Off Role | Result (`Pass` / `Conditional pass` / `Fail`) | Written Workaround (If Conditional) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **P1** | `[e.g., Roster sync with transfers and guardian edits]` | `[Zero orphaned accounts; changes sync within 24 hours]` | `[Systems Integration Lead]` | `[Pass / Conditional pass / Fail]` | `[Approved in writing by role]` |
| **P2** | `[e.g., Core classroom or staff task end to end]` | `[Completed in under 5 minutes without IT intervention]` | `[Instructional Owner]` | `[Pass / Conditional pass / Fail]` | `[Approved in writing by role]` |
| **P3** | `[e.g., Admin console privacy and AI default check]` | `[AI features off by default; role permissions enforced]` | `[Privacy / InfoSec Lead]` | `[Pass / Conditional pass / Fail]` | `[Approved in writing by role]` |

- **Pass:** Met the pass condition live without workarounds.
- **Conditional pass:** Workaround exists and is approved **in writing** by the named sign-off role.
- **Fail:** Not met, or depends on a future release.

## Step 5: Scoring Worksheet (Up to 4 Vendors)

Use this table or the downloadable spreadsheet ([Download Excel .xlsx](../downloads/excel/vendor-rubric-scoring-sheet.xlsx) | [CSV](../templates/vendor-rubric-scoring-sheet.csv)) to compute weighted totals. Every weighted score equals `Local Weight x (Score / 5)`.

| ID | Criterion | Locked Weight | Vendor A Score (0-5) | Vendor A Weighted | Vendor B Score (0-5) | Vendor B Weighted | Vendor C Score (0-5) | Vendor C Weighted | Vendor D Score (0-5) | Vendor D Weighted |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **C1** | Instructional / operational fit | `[25]` | | | | | | | | |
| **C2** | Data privacy and security | `[20]` | | | | | | | | |
| **C3** | Integration with district systems | `[15]` | | | | | | | | |
| **C4** | Total cost of ownership & renewal risk | `[15]` | | | | | | | | |
| **C5** | Evidence and demonstrated results | `[10]` | | | | | | | | |
| **C6** | Accessibility and language access | `[5]` | | | | | | | | |
| **C7** | Implementation, support & viability | `[5]` | | | | | | | | |
| **C8** | Exit, data return, and portability | `[5]` | | | | | | | | |
| **Total** | **Weighted Score (Max 100)** | **`100`** | | **`[__]`** | | **`[__]`** | | **`[__]`** | | **`[__]`** |

## Step 6: Decision Summary and Sign-Off

Agree internally as a team before responding to any vendor's "best and final" offer or deadline pressure.

| Decision Field | Summary |
| :--- | :--- |
| **Recommended vendor (or No Award)** | `[Vendor name or No Award / Renew Current Tool]` |
| **Step 1 Gate status** | `[All 5 gates passed: attach signed DPA and Privacy Checklist]` |
| **Highest weighted score & margin** | `[Score out of 100 and key differentiators]` |
| **Full-term cost summary** | `[Total multi-year agreement value including implementation, add-ons, and renewal cap]` |
| **Approval body required** | `[Administrative approval / Board of Education threshold based on full multi-year value]` |
| **Open risks or conditional passes** | `[Any remaining conditions, owners, and due dates]` |
| **Target board / contract date** | `[Date aligned to board calendar and existing renewal deadline]` |

| Sign-Off Role | Name | Decision (`Concur` / `Do Not Concur`) | Date |
| :--- | :--- | :--- | :--- |
| Evaluation Lead | `[Name]` | `[Concur / Do Not Concur]` | `[YYYY-MM-DD]` |
| Data Privacy / Legal Lead | `[Name]` | `[Concur / Do Not Concur]` | `[YYYY-MM-DD]` |
| Information Security / IT Lead | `[Name]` | `[Concur / Do Not Concur]` | `[YYYY-MM-DD]` |
| Instructional / Operational Owner | `[Name]` | `[Concur / Do Not Concur]` | `[YYYY-MM-DD]` |
| Finance / Procurement Lead | `[Name]` | `[Concur / Do Not Concur]` | `[YYYY-MM-DD]` |

## Downloadable Templates and Printable One-Pager

- **Scoring worksheet:** [Download Excel (.xlsx)](../downloads/excel/vendor-rubric-scoring-sheet.xlsx) | [CSV](../templates/vendor-rubric-scoring-sheet.csv)
- **Capability matrix:** [Download Excel (.xlsx)](../downloads/excel/capability-matrix.xlsx) | [CSV](../templates/capability-matrix.csv)
- **Printable one-page rubric sheet:** [HTML](../printables/rubric-score-sheet.html) | [PDF](../printables/rubric-score-sheet.pdf)
- **Next step:** Run the [Data Privacy Checklist](data-privacy-checklist.md) and set up your [Pilot Plan Template](pilot-plan-template.md).
