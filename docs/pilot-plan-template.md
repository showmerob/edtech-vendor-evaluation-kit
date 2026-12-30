# Edtech Pilot Plan Template

Use this fill-in template to run a structured, time-boxed edtech pilot that produces clear go / no-go evidence. Replace bracketed placeholders such as `[District name]` and `[Pilot owner role]` before launching. The structure below synthesizes evidence-based piloting principles from the [Digital Promise EdTech Procurement Framework](https://digitalpromise.org/programs/edtech-procurement-framework/) and context-fit implementation research from the EdTech Evidence Exchange / EdTech Genome Project ([at InnovateEDU](https://www.innovateedunyc.org/success-stories)), paired with FERPA/COPPA data minimization safeguards.

> **Important: Free trials and assessments are evidence, not commitments**
>
> Never transfer student data into a free trial, vendor assessment, or pilot until the district's Data Privacy Agreement (DPA) is signed. Do not let a vendor's trial end date, quarter-end discount, or "reference customer" offer rush your approval process.

## Evaluation and Pilot Flow

```mermaid
flowchart LR
    N["1. Need & Intake<br/>Problem of practice<br/>and current gaps"] --> G["2. Software Approval<br/>& Privacy Gate<br/>DPA + AI/privacy check"]
    G --> R["3. Rubric &<br/>Capability Matrix<br/>Locked weights + demos"]
    R --> P["4. Structured Pilot<br/>Scripted tests +<br/>baseline vs. results"]
    P --> D{"5. Go / No-Go<br/>Decision Meeting<br/>Team review"}
    D -- "Go" --> C["6. Contract &<br/>Board Approval<br/>Multi-year cap + vote"]
    C --> O["7. Ongoing Review<br/>Annual privacy, usage,<br/>and renewal check"]
    D -- "No-Go" --> X["Close Pilot<br/>Export findings +<br/>certified data deletion"]

    classDef primary fill:#1E3A5F,stroke:#152C4A,color:#FFFFFF
    classDef privacy fill:#166534,stroke:#14532D,color:#FFFFFF
    classDef pilot fill:#6D28D9,stroke:#5B21B6,color:#FFFFFF
    classDef decision fill:#FFF7ED,stroke:#9A3412,color:#7C2D12
    classDef exit fill:#FFF1F2,stroke:#9F1239,color:#881337
    class N,R,C,O primary
    class G privacy
    class P pilot
    class D decision
    class X exit
```

*Diagram description: A horizontal seven-stage evaluation workflow. Stage 1 Need and Intake connects to Stage 2 Software Approval and Privacy Gate (DPA plus AI and privacy check), Stage 3 Rubric and Capability Matrix (locked weights plus demos), Stage 4 Structured Pilot (scripted tests plus baseline versus results), and Stage 5 Go or No-Go Decision Meeting. A Go decision flows to Stage 6 Contract and Board Approval (multi-year cap plus board vote) and Stage 7 Ongoing Review (annual privacy, usage, and renewal check). A No-Go decision flows to Close Pilot (export findings and obtain certified data deletion).*

## 1. Pilot Overview and Problem of Practice

| Field | District Entry |
| :--- | :--- |
| **District** | `[District name]` (`{{DISTRICT_NAME}}`) |
| **Product and vendor under review** | `[Product name and vendor name]` |
| **Pilot owner (by role)** | `[Pilot owner role, e.g., Director of Instructional Technology]` |
| **Sponsor / executive lead (by role)** | `[Executive sponsor role, e.g., Assistant Superintendent]` |
| **Problem of practice** | `[Describe the instructional or operational need this pilot is testing. What is not working today?]` |
| **Link to rubric & capability matrix** | `[Link or file name for completed Step 0 to Step 3 evaluation records]` |
| **Pilot dates** | `[Start date]` to `[End date]` (`[e.g., 6 to 8 weeks]`) |
| **Target board / procurement decision date** | `[Date, working backward from contract renewal or school year launch]` |

## 2. Pilot Scope

Define clear boundaries so the pilot tests real school conditions without drifting into an unapproved district-wide rollout.

- **Participating schools or departments:** `[List 2 to 4 representative sites, such as elementary, middle, high, or central office teams]`
- **User groups and estimated headcount:** `[Number of administrators, teachers/staff, students, and parents/guardians]`
- **In-scope features and integrations:** `[List specific modules, SSO, SIS/OneRoster sync, LMS connection, or messaging channels]`
- **Out-of-scope features (disabled for pilot):** `[List AI features turned off by default, paid add-ons not being priced, or integrations deferred]`
- **Current tool status during pilot:** `[Running in parallel / shadow mode / replacing current workflow for pilot cohort only]`

## 3. Entry Criteria (All Must Be Complete Before Launch)

Do not start the pilot or send real user accounts until every entry box is checked:

- [ ] **Signed DPA in place:** District Data Privacy Agreement (or applicable state SDPC NDPA exhibit) is fully executed before any student data moves.
- [ ] **Privacy and security checklist cleared:** [Data Privacy Checklist](data-privacy-checklist.md) and applicable [state student data privacy checklist items](states/index.md) are passed, or any non-statutory residual risks are documented and accepted in writing by `[Privacy / Legal Role]`.
- [ ] **Software approval and AI policy gate passed:** Product cleared district software approval and AI policy review; default AI settings verified in the admin console.
- [ ] **Written pilot terms agreed:** Vendor confirmed in writing that the pilot is free (or fixed-fee with no auto-renewal), does not obligate the district to purchase, and includes data export and certified deletion if the district chooses No-Go.
- [ ] **Success metrics and baseline locked:** Section 4 metrics and baseline measurements are documented **before** day one of the pilot.
- [ ] **Family and staff notice ready:** Required parent/guardian notices or consents (FERPA, COPPA, PPRA, or state law) are prepared in primary home languages and scheduled before student accounts open, aligned to SPPO [FERPA parent guidance](https://studentprivacy.ed.gov/resources/parent-guide-family-educational-rights-and-privacy-act-ferpa) and [website transparency best practices](https://studentprivacy.ed.gov/resources/lea-website-privacy-transparency-review-final-report).

## 4. Baseline and Success Metrics (Set Before Launch)

Set measurable thresholds **before** the pilot begins so the team evaluates results objectively. Following the [Digital Promise EdTech Procurement Framework](https://digitalpromise.org/programs/edtech-procurement-framework/) and EdTech Genome Project context research ([InnovateEDU](https://www.innovateedunyc.org/success-stories)), track not only outcome scores but also implementation dosage, teacher workflow fit, and professional learning readiness so results reflect real classroom conditions.

| Metric Category | Baseline (Current Tool / Process) | Target Success Threshold for Pilot | How and When Measured | Owner Role |
| :--- | :--- | :--- | :--- | :--- |
| **Core workflow outcome** | `[e.g., Current reach rate, threat catch rate, or task time]` | `[e.g., >= X% improvement or verifiable catch rate on district data]` | `[Weekly system log / district audit]` | `[Instructional / Operational Owner]` |
| **User adoption and ease of use** | `[Current staff/family satisfaction or support tickets]` | `[e.g., >= 80% of pilot staff rate daily workflow Clear or Easy]` | `[Midpoint and end-of-pilot survey]` | `[Pilot Owner Role]` |
| **Integration and roster accuracy** | `[Current roster error rate or manual sync hours]` | `[Zero unaddressed sync failures across dual enrollment, transfers, guardian changes]` | `[IT integration log during weeks 1 to 4]` | `[Systems Integration Lead]` |
| **Accessibility and language access** | `[Known barriers in current system]` | `[Passes assistive tech walkthrough and translation spot-check in primary home languages]` | `[Dedicated test session in week 3]` | `[Accessibility / Multilingual Lead]` |
| **Support and reliability** | `[Current average ticket resolution time]` | `[Vendor meets agreed pilot response time; zero unresolved P1 outages]` | `[Support ticket log]` | `[Operations / Support Lead]` |

## 5. Scripted Test Scenarios and Acceptance Tests

Pull every **Not shown or unverified** row and every item from the **"Not proven by any vendor"** risk list in the [Scored Vendor Evaluation Rubric](vendor-evaluation-rubric.md) into scripted tests below.

| Test ID | Source Capability / Risk Row | Scripted Scenario Steps | Pass Condition | Sign-Off Role | Pilot Result (`Pass` / `Conditional pass` / `Fail`) | Notes / Evidence |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **AT-01** | `[CAP / Risk ID]` | `[e.g., Sync anonymized transfer student, dual-enrolled student, and updated guardian record]` | `[All records map accurately within 24 hours with no duplicate accounts]` | `[Systems Integration Lead]` | `[Pass / Conditional pass / Fail]` | `[Screenshot / log ref]` |
| **AT-02** | `[CAP / Risk ID]` | `[e.g., Send bilingual message and test emergency override / fallback channel]` | `[Accurate translation delivered; audit log captures timestamp and recipient]` | `[Communications / Multilingual Lead]` | `[Pass / Conditional pass / Fail]` | `[Log ref]` |
| **AT-03** | `[CAP / Risk ID]` | `[e.g., Verify admin console AI controls and role permissions]` | `[AI features stay off unless enabled by district admin; teachers cannot access other schools]` | `[Privacy / InfoSec Lead]` | `[Pass / Conditional pass / Fail]` | `[Admin audit ref]` |
| **AT-04** | `[CAP / Risk ID]` | `[e.g., Run a full records export for a public records request and test account deletion]` | `[Export produces open, readable format; deleted test record purged per schedule]` | `[Records / IT Lead]` | `[Pass / Conditional pass / Fail]` | `[Export file ref]` |
| **AT-05** | `[CAP / Risk ID]` | `[e.g., Complete core classroom or operational task using keyboard and screen reader]` | `[No critical WCAG 2.1 AA blocker encountered]` | `[Accessibility Lead]` | `[Pass / Conditional pass / Fail]` | `[Test notes]` |

## 6. Roles and Sign-Off Matrix

| Role | Responsibilities During Pilot | Decision Sign-Off Authority |
| :--- | :--- | :--- |
| **`[Pilot Owner Role]`** | Coordinates timeline, runs weekly check-ins, tracks metrics, compiles final recommendation. | Leads Go / No-Go recommendation |
| **`[Instructional / Operational Owner]`** | Selects representative pilot staff, collects classroom or workflow feedback, validates core fit. | Signs off on instructional / operational fit |
| **`[Systems Integration / IT Lead]`** | Configures SSO, rostering, and sandbox; runs edge-case roster tests; logs technical issues. | Signs off on technical and integration readiness |
| **`[Data Privacy / Legal Lead]`** | Verifies executed DPA, monitors data minimization, confirms post-pilot deletion if No-Go. | Signs off on privacy and contract compliance |
| **`[Accessibility / Multilingual Lead]`** | Tests assistive technology compatibility and home-language access with real staff/families. | Signs off on accessibility and language access |
| **`[Finance / Procurement Lead]`** | Validates multi-year pricing, SKU parity across terms, renewal caps, and purchasing thresholds. | Signs off on full-term cost and procurement path |

## 7. Data Handling During the Pilot

Ground pilot data routines in FERPA direct-control and access-control rules (`34 CFR 99.31(a)(1)`), the amended [FTC COPPA Rule](https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule) collection and retention limits (`16 CFR 312.7` and `312.10`), and the [PTAC Data Security Checklist](https://studentprivacy.ed.gov/resources/data-security-checklist):

- **Data minimization:** Share only the exact data fields listed in the signed DPA exhibit (`[list fields, e.g., staff email, anonymized student ID, or minimum roster fields]`). Use synthetic or anonymized test rosters for initial technical smoke tests before syncing live student records.
- **No unapproved side-channel sign-ups:** Pilot teachers must not bypass district rostering by creating individual free teacher accounts or clicking consumer Terms of Service outside the executed DPA.
- **Environment isolation:** Use a dedicated district tenant (`[Sandbox / Production-isolated tenant]`). Confirm no data is mixed with other customers or used to train vendor AI models.
- **Access controls:** Provision accounts through district SSO with MFA enabled for all district administrators. Remove pilot accounts within `[5 business days]` if a participant leaves the pilot.
- **Incident escalation:** Any suspected privacy incident or misrouted record is reported immediately to `[District Privacy Contact]` and `[Vendor Security Contact]` under the DPA breach timeline.

## 8. Training, Support, and Check-In Cadence

- **Pre-launch training:** `[Duration and format, e.g., 45-minute live session plus quick-start guide for pilot staff, delivered before week 1]`.
- **Support channel:** Pilot users submit issues through `[District help desk / shared pilot log]` first so the district tracks true support volume, not just tickets hidden in the vendor's portal.
- **Check-in cadence:**
  - **Week 1:** Technical smoke test (SSO, rostering, permissions, data flows) with `[IT Lead]` and `[Vendor Technical Lead]`.
  - **Weekly (15 to 20 minutes):** Internal district-only huddle (no vendor present) to log friction points, workarounds, and adoption.
  - **Midpoint review (Week `[3 or 4]`):** Joint check with vendor to address bugs and verify remaining acceptance tests.
  - **Final week:** Separate **technical debrief** with operational staff, followed by **leadership review** before any board step.

## 9. Feedback Collection Plan

| Audience | Method | Timing | Questions Covered |
| :--- | :--- | :--- | :--- |
| **Pilot teachers / operational staff** | Short 5-minute survey + structured focus group | Midpoint and final week | Time saved or added, reliability, missing must-haves, training gaps, "would you recommend replacing our current tool?" |
| **IT / security / systems staff** | Acceptance test log + technical debrief | Continuous and final week | Roster edge cases, admin controls, archiving/export, ticket quality, ongoing admin hours required |
| **Students / families (if applicable)** | Brief multilingual feedback form or liaison review | Final two weeks | Clarity of login, mobile usability, translation accuracy, accessibility |
| **Vendor results readout** | Request an **editable results deck** built from the district's own pilot data | At least `[10 business days]` before decision or board packet deadline | Real district pilot metrics, open defects, implementation plan, multi-year pricing with renewal caps |

## 10. Timeline Aligned to Approval Calendars and Renewals

Work backward from your contract renewal notice date or target launch date so approvals never happen under emergency pressure.

| Milestone | Target Date | Calendar Dependency | Owner Role |
| :--- | :--- | :--- | :--- |
| Software approval, privacy & AI policy gate complete | `[YYYY-MM-DD]` | Before any student data moves | `[Privacy / Tech Lead]` |
| Signed DPA and written pilot terms executed | `[YYYY-MM-DD]` | Required for pilot launch | `[Privacy / Legal Lead]` |
| Pilot launch and Week 1 technical smoke test | `[YYYY-MM-DD]` | Aligned to school calendar (avoid testing windows) | `[Pilot Owner / IT Lead]` |
| Midpoint review and acceptance test check | `[YYYY-MM-DD]` | Allows time to re-test fixes | `[Pilot Owner]` |
| Vendor delivers editable results deck with district data | `[YYYY-MM-DD]` | Minimum 10 business days before board packet | `[Vendor / Pilot Owner]` |
| Internal technical review (staff who run the system) | `[YYYY-MM-DD]` | Prior to leadership review | `[IT / InfoSec Lead]` |
| Internal pricing & renewal review (all-in multi-year scope) | `[YYYY-MM-DD]` | Agree on district ask before talking to vendor | `[Finance / Procurement]` |
| Leadership Go / No-Go decision meeting | `[YYYY-MM-DD]` | Prior to board agenda cutoff | `[Executive Sponsor]` |
| Board of Education approval (if full-term value meets threshold) | `[YYYY-MM-DD]` | Check board meeting schedule and packet deadline | `[Superintendent / Sponsor]` |
| Existing contract renewal / non-renewal notice deadline | `[YYYY-MM-DD]` | Must leave buffer after board vote | `[Procurement Lead]` |

## 11. Handling Free Trials, Extensions, and Vendor Deadlines

- **Control the clock:** If board approval can only occur at scheduled meetings, request a written **no-cost pilot extension** so there is no gap in coverage while software approval, privacy/AI review, and board action complete.
- **Ignore artificial urgency:** End-of-quarter discounts, expiring "reference customer" rates, or short trial cutoffs are sales tactics. Decide your district's position as a team before responding to any "best and final" offer.
- **Count the whole term:** Check whether your board approval or competitive bidding threshold applies to the **total multi-year agreement value**, not just year one.

## 12. Exit Criteria and Post-Pilot Data Deletion

If the pilot ends in **No-Go** (or if the district pauses before contracting):

1. **Export pilot findings and district data:** Download all district-generated logs, reports, and test artifacts in an open format by `[Date]`.
2. **Disable integrations and SSO:** Revoke API tokens, OneRoster/SIS connectors, and SSO access on `[Date]`.
3. **Request certified data deletion:** Send formal written deletion notice under the DPA. Confirm vendor deletes all pilot data and backups on the contracted schedule and returns a **written Certificate of Destruction / Deletion** within `[30 days]`.
4. **Archive the evaluation record:** Store the rubric, capability matrix, privacy checklist, pilot results, and deletion certificate in `[District procurement archive]`.

## 13. Go / No-Go Decision Table

Complete this table at the decision meeting before entering final contract signature or board presentation.

| Decision Gate | Status (`Met` / `Conditional` / `Not Met`) | Supporting Evidence | Sign-Off Role |
| :--- | :--- | :--- | :--- |
| **1. Deal-breaker privacy, DPA, and security gate** | `[Met / Not Met]` | `[Signed DPA, completed privacy checklist, state compliance verified]` | `[Privacy / Legal Lead]` |
| **2. Core success metrics met against baseline** | `[Met / Conditional / Not Met]` | `[Pilot metrics vs. pre-pilot baseline]` | `[Pilot Owner]` |
| **3. Scripted acceptance tests passed** | `[Met / Conditional / Not Met]` | `[AT-01 through AT-05 results; any workarounds approved in writing]` | `[IT / Operational Owners]` |
| **4. Accessibility and language access verified** | `[Met / Conditional / Not Met]` | `[ACR / VPAT plus live walkthrough results]` | `[Accessibility Lead]` |
| **5. Full-term TCO, SKU parity, and renewal cap acceptable** | `[Met / Conditional / Not Met]` | `[All-in multi-year quote, renewal cap in writing, funding confirmed]` | `[Finance / Procurement]` |
| **6. Procurement and board timeline aligned** | `[Met / Conditional / Not Met]` | `[Competitive rules satisfied; board packet date confirmed]` | `[Procurement / Sponsor]` |

**Final Decision:** `[ ] GO (Proceed to Contract & Board Approval)` | `[ ] CONDITIONAL GO (Conditions documented below with deadline)` | `[ ] NO-GO (Execute Exit and Certified Deletion)`

**Conditions or next actions:** `[List specific conditions, responsible roles, and target dates]`

## 14. Communication Plan

| Audience | What to Communicate | Channel | Timing | Owner Role |
| :--- | :--- | :--- | :--- | :--- |
| **Pilot staff and site leaders** | Pilot goals, dates, support process, and how feedback will be used | Email + kickoff session | 1 to 2 weeks before launch | `[Pilot Owner]` |
| **Families and guardians (if student-facing)** | Purpose of pilot, data privacy protections, and opt-out/contact info | District messaging / letter | Before student accounts open | `[Communications / Principal]` |
| **Cabinet / leadership** | Midpoint check and final recommendation packet (pilot data + full-term cost + renewal cap) | Executive memo | Before board agenda deadline | `[Executive Sponsor]` |
| **Board of Education** | Problem of practice, pilot results with district data, privacy clearance, full-term cost, approval action | Board packet & presentation | Per board calendar | `[Sponsor / Pilot Owner]` |
| **Vendor(s)** | Clear decision notice, next steps for contracting or formal pilot closeout and deletion request | Written notice from Procurement | After internal team alignment | `[Procurement Lead]` |

## Printable One-Pager and Completed Sample

- **Completed Sample (Fictional District):** [Oak Ridge Public Schools Math Pilot Plan](sample-pilot-plan.md) | [PDF](../downloads/pdf/sample-pilot-plan.pdf)
- **Printable Pilot Plan One-Pager:** [HTML](../printables/pilot-plan-one-pager.html) | [PDF](../printables/pilot-plan-one-pager.pdf)
- **Related tools:** [Scored Vendor Evaluation Rubric](vendor-evaluation-rubric.md) | [Data Privacy Checklist](data-privacy-checklist.md) | [Step-by-Step Evaluation Process](evaluation-process.md)
