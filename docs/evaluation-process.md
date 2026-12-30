# Step-by-Step Vendor Evaluation Process

This walkthrough ties the three core tools in the Edtech Vendor Evaluation Kit together into one repeatable seven-stage process: the [Scored Vendor Evaluation Rubric](vendor-evaluation-rubric.md), the [Data Privacy Checklist](data-privacy-checklist.md) (paired with [50-State and DC Privacy Alignment](states/index.md)), and the [Pilot Plan Template](pilot-plan-template.md).

> **Key Principle: Gate before negotiation, and score evidence over promises**
>
> Run software approval, privacy review, and AI policy screening **before** pricing talks or trials. Never move student data until a Data Privacy Agreement (DPA) is signed, and never let a trial expiration date or sales discount rush a board or procurement decision.

## End-to-End Process Map

```mermaid
flowchart TD
    S1["Stage 1: Need & Intake<br/>Define problem of practice,<br/>audit current tools, name owners by role"] --> S2["Stage 2: Software Approval & Privacy Gate<br/>Run Data Privacy Checklist + state law check<br/>Confirm DPA, security, accessibility, AI policy"]
    S2 --> S3["Stage 3: Capability Matrix & Locked Rubric<br/>Approve weights summing to 100 before demos<br/>Build shared Must / Important / Nice list"]
    S3 --> S4["Stage 4: Structured Demos & Unproven Risk List<br/>Test candidates on identical scenarios<br/>Flag uneven evidence and unproven rows"]
    S4 --> S5["Stage 5: Time-Boxed Pilot & Acceptance Tests<br/>Signed DPA first; set baseline and metrics<br/>Run scripted tests with district data"]
    S5 --> S6["Stage 6: Team Decision, Pricing & Board Approval<br/>Technical review first, then leadership review<br/>Verify multi-year TCO, renewal caps, board threshold"]
    S6 --> S7["Stage 7: Onboarding & Ongoing Annual Review<br/>Track adoption, annual privacy/audit renewals,<br/>and renewal notice deadlines"]

    classDef navy fill:#1E3A5F,stroke:#152C4A,color:#FFFFFF
    classDef green fill:#166534,stroke:#14532D,color:#FFFFFF
    classDef plum fill:#6D28D9,stroke:#5B21B6,color:#FFFFFF
    classDef amber fill:#9A3412,stroke:#7C2D12,color:#FFFFFF
    class S1,S3,S4 navy
    class S2 green
    class S5 plum
    class S6,S7 amber
```

*Diagram description: A vertical seven-stage flowchart of the vendor evaluation lifecycle. Stage 1 Need and Intake leads to Stage 2 Software Approval and Privacy Gate, Stage 3 Capability Matrix and Locked Rubric, Stage 4 Structured Demos and Unproven Risk List, Stage 5 Time-Boxed Pilot and Acceptance Tests, Stage 6 Team Decision, Pricing and Board Approval, and Stage 7 Onboarding and Ongoing Annual Review.*

## Stage 1: Need, Intake, and Calendar Check

**Tool:** [Scored Vendor Evaluation Rubric (Step 0)](vendor-evaluation-rubric.md#step-0-intake-and-problem-of-practice)

1. **Name the problem of practice:** Write down what instructional or operational problem needs solving, who is affected, and how current tools fall short. Following the [Digital Promise EdTech Procurement Framework](https://digitalpromise.org/programs/edtech-procurement-framework/), analyze existing student or operational data and inventory current tools before shopping for a new product.
2. **Channel classroom app requests (preventing shadow IT):** Make the district's software intake form the single, fast path for teachers requesting free, freemium, or paid apps, and publish an easy-to-browse approved-app list with vetted alternatives. U.S. Department of Education PTAC guidance on [Online Educational Services](https://studentprivacy.ed.gov/resources/protecting-student-privacy-while-using-online-educational-services-requirements-and-best) and [Model Terms of Service](https://studentprivacy.ed.gov/resources/protecting-student-privacy-while-using-online-educational-services-model-terms-service) warns that individual staff clicking "I Agree" on consumer click-wrap terms can bypass district "direct control" required under FERPA (`34 CFR 99.31(a)(1)(i)(B)`) and expose under-13 students to unauthorized commercial data collection under COPPA.
3. **Audit existing contracts and renewal dates:** Check when current agreements renew, how many days of non-renewal notice are required, and whether existing district tools already cover part of the need.
4. **Check procurement and board thresholds:** Confirm whether the **total multi-year agreement value** (not just year one) triggers competitive quotes, a formal RFP, or school board approval.
5. **Assign sign-off owners by role:** Name the Evaluation Lead, Privacy/Legal Lead, Information Security/IT Lead, Instructional/Operational Owner, Accessibility/Language Access Lead, and Finance/Procurement Lead before contacting vendors.

## Stage 2: Software Approval and Privacy Gate (Before Negotiation)

**Tools:** [Data Privacy Checklist](data-privacy-checklist.md), [Two-Contract AI Verification](two-contract-ai-verification.md), [State Student Data Privacy Alignment](states/index.md), [Short Vendor Privacy Questionnaire](../templates/vendor-privacy-questionnaire.md), AI Data Payload Table ([Excel .xlsx](../downloads/excel/ai-data-payload-field-disclosure.xlsx) | [CSV](../templates/ai-data-payload-field-disclosure.csv)), DPA Term Checklist ([Excel .xlsx](../downloads/excel/dpa-term-checklist.xlsx) | [CSV](../templates/dpa-term-checklist.csv))

1. **Send the short privacy questionnaire early:** Ask every candidate vendor for their DPA posture, current SOC 2 Type II or ISO 27001 report, subprocessor list, AI feature defaults, and WCAG 2.1 Level AA Accessibility Conformance Report (ACR / VPAT). Independent ratings from the [Common Sense Privacy Program](https://privacy.commonsense.org/) can provide a useful early triage signal, while district review follows the [PTAC Data Governance Checklist](https://studentprivacy.ed.gov/resources/checklist-data-governance) and CoSN Trusted Learning Environment (TLE) partner-management practices.
2. **Verify federal and state compliance:** Check FERPA, COPPA (where students under 13 are served), PPRA, and your jurisdiction's page in [State Privacy Alignment](states/index.md). Another district's use, a privacy rating, or a vendor badge is never a substitute for legal clearance and an executed DPA.
3. **Check AI policy alignment and both contracts:** Apply the [NIST AI Risk Management Framework (AI RMF)](https://www.nist.gov/itl/ai-risk-management-framework), [NIST Generative AI Profile (AI 600-1)](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence), and [Two-Contract AI Vendor Verification and PII Minimization](two-contract-ai-verification.md) to confirm which AI features are off by default, verify **both** Contract 1 (district-to-vendor DPA) and Contract 2 (vendor-to-upstream-AI-provider enterprise/API no-training and ZDR/retention terms), require a completed Data Payload and Field-Disclosure Table ([Excel .xlsx](../downloads/excel/ai-data-payload-field-disclosure.xlsx) | [CSV](../templates/ai-data-payload-field-disclosure.csv)), and favor products where student PII never leaves the district environment.
4. **Enforce Step 1 Deal-Breaker Gate:** Any vendor that refuses a compliant DPA, lacks core security controls, fails to document WCAG 2.1 Level AA accessibility conformance, or violates privacy or AI non-negotiables is paused before demos or pricing talks advance.

## Stage 3: Build the Shared Capability Matrix and Lock Weights

**Tools:** [Scored Vendor Evaluation Rubric (Steps 2 and 3)](vendor-evaluation-rubric.md#step-2-weighted-evaluation-criteria-total-100), Capability Matrix ([Excel .xlsx](../downloads/excel/capability-matrix.xlsx) | [CSV](../templates/capability-matrix.csv)), Rubric Scoring Sheet ([Excel .xlsx](../downloads/excel/vendor-rubric-scoring-sheet.xlsx) | [CSV](../templates/vendor-rubric-scoring-sheet.csv))

1. **Create one capability list for all candidates:** Group capabilities by domain and label every row `Must`, `Important`, or `Nice`.
2. **Approve criteria weights summing to 100:** Start from the kit default weights (25% fit, 20% privacy/security, 15% integration, 15% full-term TCO and renewal risk, 10% evidence/results, 5% accessibility/language access, 5% implementation/support/viability, 5% exit/portability), adjust locally, and lock them in writing.
3. **Require uniform evidence labels:** Every cell in the matrix tracks both **status** (`Ships today`, `Partial`, `Planned or exploring`, `Gap`, `Not shown or unverified`) and **evidence source** (`Seen live with district data`, `Seen live with vendor sample data`, `Public documentation only`, `Unverified`).

## Stage 4: Run Structured Demos and Build the Unproven Risk List

**Tool:** [Scored Vendor Evaluation Rubric (Steps 3 and 4)](vendor-evaluation-rubric.md#step-3-shared-capability-matrix-method)

1. **Compare Must-haves first:** Give every finalist the same agenda and require live walkthroughs of Must-have workflows rather than canned slide decks.
2. **Flag uneven evidence:** If Vendor A demoed live while Vendor B was reviewed only through public documentation, mark the comparison **Uneven evidence** until both are tested on equal footing.
3. **Extract the "not proven by any vendor" risk list:** Every Must or Important capability that no candidate has proven live becomes a scripted demo question or a pilot acceptance test.
4. **Separate technical review from leadership review:** Have the staff who run SIS, SSO, security, and daily workflows debrief first, before presenting candidates to leadership.

## Stage 5: Execute a Time-Boxed Pilot

**Tools:** [Pilot Plan Template](pilot-plan-template.md), [ESSA Evidence-of-Effectiveness Review Module](essa-evidence-of-effectiveness.md)

Research from the [Digital Promise EdTech Procurement Framework](https://digitalpromise.org/programs/edtech-procurement-framework/) and the EdTech Evidence Exchange / EdTech Genome Project ([at InnovateEDU](https://www.innovateedunyc.org/success-stories)) shows that whether an edtech tool works depends heavily on local school context, teacher workflow fit, professional learning, and implementation fidelity, not just vendor claims. Pair independent research screening via the [ESSA Evidence-of-Effectiveness Review Module](essa-evidence-of-effectiveness.md) with a structured local pilot context test:

1. **Sign the DPA first and minimize pilot data:** No student data moves into a free trial, vendor assessment, or pilot until the DPA is signed. Limit sync to the minimum required fields per FERPA access-control rules and the amended COPPA Rule's retention and collection limits.
2. **Lock baseline and success metrics before day one:** Record what the current tool or process achieves today, define objective pass/fail thresholds, and prepare family transparency notices in primary home languages before student accounts open.
3. **Run scripted acceptance tests on real edge cases:** Test dual enrollment, mid-year transfers, guardian updates, live accessibility with keyboard navigation and screen readers ([W3C WAI Evaluation Guidance](https://www.w3.org/WAI/test-evaluate/)), multilingual accuracy, emergency overrides or outage fallbacks, public records archiving, and data export.
4. **Treat free assessments as evidence, not commitments:** Capture what a free assessment discovers in your real environment as pilot evidence. If approval calendars take longer than the trial window, ask for a written no-cost extension rather than rushing.
5. **Request an editable results deck:** Ask the vendor for an up-to-date pilot results deck containing the district's own data in an editable format well ahead of leadership and board deadlines.

## Stage 6: Team Decision, Full-Term Pricing, and Board Approval

**Tools:** [Scored Vendor Evaluation Rubric (Steps 5 and 6)](vendor-evaluation-rubric.md#step-5-scoring-worksheet-up-to-4-vendors), [ESSA Evidence-of-Effectiveness Review Module](essa-evidence-of-effectiveness.md), [Pilot Plan Go / No-Go Table](pilot-plan-template.md#13-go-no-go-decision-table)

1. **Score evidence 0 to 5:** Apply the evidence scale (`Weighted Score = Weight x Score / 5`) so verified district tests outscore written vendor claims, and pair [ESSA evidence tiers](essa-evidence-of-effectiveness.md) with privacy/security clearance and multi-year TCO.
2. **Inspect pricing structure and renewal risk:** Ask every finalist for an all-in multi-year quote on the exact same scope (base licenses, required add-ons, implementation, migration, training, support). Compare price per period across term lengths, check SKU parity, understand usage-volume drivers, and ask for written multi-year renewal caps.
3. **Negotiate as one team:** Agree internally on the district's target price, contract terms, and walk-away point before anyone replies to a vendor's "best and final" offer.
4. **Build the leadership and board packet:** Lead with five facts: (a) what the pilot or assessment found on district data, (b) privacy, security, and accessibility clearance, (c) how full-term pricing is structured across years, (d) written renewal expectations, and (e) approval timing relative to trial expiration and current contract renewals.
5. **Close out No-Go vendors cleanly:** If the decision is No-Go, revoke access, export artifacts, and collect written certification of data deletion.

## Stage 7: Onboarding and Ongoing Annual Review

1. **Maintain a public approved-tool inventory:** Record the executed DPA, subprocessor list, audit report expiration date, and contract renewal notice deadline in your district software registry, and publish a clear family-facing approved-app directory with privacy links aligned to the SPPO [LEA Website Privacy Transparency Review](https://studentprivacy.ed.gov/resources/lea-website-privacy-transparency-review-final-report) and CoSN Trusted Learning Environment (TLE) transparency practices.
2. **Monitor post-launch metrics:** Re-check adoption, integration accuracy, support responsiveness, and actual costs against pilot expectations after the first semester.
3. **Review annually before renewal notice:** Re-verify current SOC 2 Type II / ISO 27001 reports, state law changes, AI feature changes, WCAG 2.1 Level AA remediation progress, and price cap terms at least 90 days before any auto-renewal window closes.

---

**Ready to start?** Open the [Scored Vendor Evaluation Rubric](vendor-evaluation-rubric.md), the [Data Privacy Checklist](data-privacy-checklist.md), or [50-State and DC Privacy Alignment](states/index.md).
