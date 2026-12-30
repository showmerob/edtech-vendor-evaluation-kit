# Edtech Data Privacy Checklist

Use this checklist during **Step 1 (Deal-Breaker Gate)** before negotiating pricing or moving any student data into a trial, pilot, or district-wide deployment. Every checklist item specifies whether it is **Required** or **Recommended**, the exact question to ask the vendor, the concrete evidence to request, and columns for **Pass / Partial / Fail** and reviewer notes.

> **Not legal advice:** This checklist is an operational screening tool for K-12 district teams. It is not legal advice. Confirm all statutory interpretations, state-specific requirements, and Data Privacy Agreement (DPA) redlines with your district's legal counsel before executing any agreement.

> **Hard Rule: No student data moves before a signed DPA (and no click-wrap bypasses)**
>
> Never upload student rosters, emails, IDs, or records into a free trial, vendor assessment, classroom "free" app, or pilot until the district's Data Privacy Agreement (or applicable state SDPC NDPA exhibit) is signed. Per U.S. Department of Education PTAC guidance on [Online Educational Services](https://studentprivacy.ed.gov/resources/protecting-student-privacy-while-using-online-educational-services-requirements-and-best) and [Model Terms of Service](https://studentprivacy.ed.gov/resources/protecting-student-privacy-while-using-online-educational-services-model-terms-service), individual teachers accepting consumer click-wrap Terms of Service can undermine district "direct control" under FERPA and expose students under 13 to unauthorized commercial collection under COPPA. Another district's adoption, an independent privacy rating (such as the [Common Sense Privacy Program](https://privacy.commonsense.org/)), or a vendor privacy badge is a screening signal, never legal clearance.

## Companion Tools and Templates

- **Send early to vendors:** [Short Vendor Privacy Questionnaire](../templates/vendor-privacy-questionnaire.md) and AI Data Payload and Field-Disclosure Table ([Download Excel .xlsx](../downloads/excel/ai-data-payload-field-disclosure.xlsx) | [CSV](../templates/ai-data-payload-field-disclosure.csv))
- **AI two-contract guide:** [Two-Contract AI Vendor Verification and PII Minimization](two-contract-ai-verification.md)
- **Contract review tracker:** DPA Term Checklist ([Download Excel .xlsx](../downloads/excel/dpa-term-checklist.xlsx) | [CSV](../templates/dpa-term-checklist.csv))
- **State-specific requirements:** [50 States and DC Student Data Privacy Alignment](states/index.md)
- **Printable desk reference:** [Data Privacy Checklist One-Pager (HTML)](../printables/privacy-checklist-one-pager.html) | [PDF](../printables/privacy-checklist-one-pager.pdf)

## 1. Data Inventory and Minimization

Collect only the minimum student or staff data strictly needed to deliver the educational or operational service. This routine operationalizes FERPA access controls (`34 CFR 99.31(a)(1)(ii)`), the amended COPPA Rule's strict limits on personal data collection and retention (`16 CFR 312.7` and `312.10`), and the U.S. Department of Education [PTAC Data Governance Checklist](https://studentprivacy.ed.gov/resources/checklist-data-governance) and [PTAC Data Security Checklist](https://studentprivacy.ed.gov/resources/data-security-checklist).

| ID | Level | Question to Ask the Vendor | Evidence to Request | Pass / Partial / Fail | Notes |
| :--- | :---: | :--- | :--- | :---: | :--- |
| **DM-1** | **Required** | What exact student, staff, and family data fields are collected, ingested via SIS/rostering, or generated automatically (including metadata and logs)? | Complete Data Elements Schedule (DPA exhibit) listing every field | `[P / Par / F]` | |
| **DM-2** | **Required** | Can optional fields (such as demographics, free/reduced meal status, IEP/504 flags, home addresses, or student photos) be turned off or excluded from sync? | Live rostering filter settings or OneRoster/SIS mapping guide | `[P / Par / F]` | |
| **DM-3** | **Required** | Does the product collect biometric identifiers (voiceprints, faceprints, fingerprints) or government-issued IDs from students? | Written data inventory confirmation and DPA restriction | `[P / Par / F]` | |
| **DM-4** | **Recommended** | Does the vendor run a separate pilot/sandbox tenant using synthetic or anonymized test data before production sync? | Written sandbox configuration plan | `[P / Par / F]` | |

## 2. Federal Student Privacy Laws (FERPA, COPPA, and PPRA)

### Federal Baseline Summary (Official Sources)

- **FERPA (Family Educational Rights and Privacy Act, [20 U.S.C. 1232g](https://uscode.house.gov/us/usc/t20/s1232g/), [34 CFR Part 99](https://www.govinfo.gov/link/cfr/34/99)):** Administered by the U.S. Department of Education's [Student Privacy Policy Office (SPPO)](https://studentprivacy.ed.gov/ferpa). Under the **school official exception** (`34 CFR 99.31(a)(1)(i)(B)`), an edtech vendor may receive personally identifiable information (PII) from education records without prior written parental consent only if the vendor: (1) performs an institutional service or function the district would otherwise use employees to perform, (2) remains under the **direct control** of the district regarding use and maintenance of education records, and (3) obeys strict **use and redisclosure limits** (`34 CFR 99.33(a)`), using PII only for the contracted purpose. Districts must also use reasonable access controls (`34 CFR 99.31(a)(1)(ii)`) and include school official criteria in their annual FERPA notice (`34 CFR 99.7(a)(3)(iii)`). See PTAC's [Online Educational Services: Requirements and Best Practices](https://studentprivacy.ed.gov/resources/protecting-student-privacy-while-using-online-educational-services-requirements-and-best) and [Model Terms of Service](https://studentprivacy.ed.gov/resources/protecting-student-privacy-while-using-online-educational-services-model-terms-service).
- **COPPA (Children's Online Privacy Protection Act, [15 U.S.C. 6501](https://uscode.house.gov/us/usc/t15/s6501/), [16 CFR Part 312](https://www.govinfo.gov/link/cfr/16/312)):** Administered by the Federal Trade Commission (FTC). Applies to commercial operators of online services directed to children under 13 (or general-audience services with actual knowledge of collecting personal information from children under 13). Under FTC edtech guidance, a school may act as the parent's agent to authorize collection **only** when the vendor collects, uses, and discloses student data strictly for the school's educational benefit and for no commercial purpose, after giving full direct notice to the school.
  - **Amended COPPA Rule (2025 Final Rule, [90 FR 16918](https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule), published April 22, 2025, effective June 23, 2025, general compliance date April 22, 2026):** Now fully enforceable. While the FTC declined to finalize separate edtech school-authorization rule text (continuing enforcement under existing FTC guidance), the amended rule imposes stricter requirements directly on covered operators: (1) expanded definition of personal information (`16 CFR 312.2`) explicitly adding **biometric identifiers** and **government-issued identifiers**, (2) **separate opt-in verifiable parental consent** for non-integral third-party disclosures such as targeted advertising (`16 CFR 312.5(a)(2)`), (3) a mandatory **written information security program** with designated coordinator(s) and annual risk assessments (`16 CFR 312.8(b)`), and (4) a strict **ban on indefinite retention** plus a mandatory published **written data retention policy** (`16 CFR 312.10` and `312.4(d)`).
- **PPRA (Protection of Pupil Rights Amendment, [20 U.S.C. 1232h](https://uscode.house.gov/us/usc/t20/s1232h/), [34 CFR Part 98](https://www.govinfo.gov/link/cfr/34/98)):** Administered by the U.S. Department of Education's [SPPO PPRA Portal](https://studentprivacy.ed.gov/topic/protection-pupil-rights-amendment-ppra). Protects students in surveys, analyses, or evaluations touching eight sensitive areas (political beliefs, mental/psychological problems, sex behavior/attitudes, illegal/anti-social/self-incriminating/demeaning behavior, critical appraisals of close family, legally privileged relationships, religious beliefs, and certain income details) and restricts collecting or disclosing student personal information for marketing or sale (with narrow educational product evaluation rules requiring LEA policy and parent notice/opt-out).

### Federal Compliance Checklist Items

| ID | Level | Question to Ask the Vendor | Evidence to Request | Pass / Partial / Fail | Notes |
| :--- | :---: | :--- | :--- | :---: | :--- |
| **FED-1** | **Required** | Does the vendor contractually agree to act as a FERPA "school official" under the district's direct control (`34 CFR 99.31(a)(1)(i)(B)`) and abide by `34 CFR 99.33(a)` use and redisclosure limits? | Executed DPA / contract clause citing FERPA school official duties | `[P / Par / F]` | |
| **FED-2** | **Required** | If used by students under 13, does the vendor restrict collection and use strictly to educational purposes for the school (supporting school authorization) and provide direct written notice of data practices? | Written direct notice for schools and DPA commercial-use prohibition | `[P / Par / F]` | |
| **FED-3** | **Required** | Does the vendor comply with the amended COPPA Rule (`90 FR 16918`, compliance date April 22, 2026), including a written information security program, a published written data retention policy with no indefinite retention, and no non-integral third-party disclosures? | Published retention policy, written security program summary, and DPA confirmation | `[P / Par / F]` | |
| **FED-4** | **Recommended** | If the vendor advertises a COPPA Safe Harbor or third-party privacy certification, is the certificate currently active and scoped to this exact product? | Current certificate from FTC-approved Safe Harbor listing exact product name | `[P / Par / F]` | |
| **FED-5** | **Required** | Does the product administer surveys, screeners, or questionnaires touching any of PPRA's eight protected areas, or collect student data for commercial marketing? | Sample instruments/questions for parent inspection and written no-marketing covenant | `[P / Par / F]` | |

## 3. State Student Data Privacy Law Alignment

Federal law is only the floor. Most U.S. states enforce additional statutes governing K-12 edtech operators, mandatory DPA clauses, profiling bans, or vendor breach timelines.

> **Important: Retired Student Privacy Pledge notice**
>
> The Future of Privacy Forum (FPF) officially **retired the Student Privacy Pledge on April 25, 2025** ([FPF Official Notice](https://fpf.org/student-privacy-pledge/)). Do **not** accept a vendor's historical Pledge signatory claim as active privacy assurance or a substitute for a signed DPA and state statutory compliance.

| ID | Level | Question to Ask the Vendor | Evidence to Request | Pass / Partial / Fail | Notes |
| :--- | :---: | :--- | :--- | :---: | :--- |
| **ST-1** | **Required** | Have we reviewed our jurisdiction's page in [State Student Data Privacy Alignment (50 States + DC)](states/index.md) and added all state-specific statutory terms to this review? | Completed state checklist additions from `docs/states/<state>.md` | `[P / Par / F]` | |
| **ST-2** | **Required** | Will the vendor sign the [SDPC National Data Privacy Agreement (NDPA)](https://privacy.a4l.org/national-dpa/) with our state's specific exhibit (or the district's state-compliant DPA)? | Signed state NDPA exhibit / district DPA (verify prior agreements in the [SDPC Resource Registry](https://sdpc.a4l.org/) as reference only; still execute locally) | `[P / Par / F]` | |
| **ST-3** | **Required** | Do the vendor's online Terms of Service or Privacy Policy conflict with our state law or DPA, and does the DPA explicitly supersede click-wrap terms? | Order-of-precedence clause in executed DPA | `[P / Par / F]` | |

## 4. Contract and Data Privacy Agreement (DPA) Terms

Track redlines across every required clause using the DPA Term Checklist ([Download Excel .xlsx](../downloads/excel/dpa-term-checklist.xlsx) | [CSV](../templates/dpa-term-checklist.csv)).

| ID | Level | Question to Ask the Vendor | Evidence to Request | Pass / Partial / Fail | Notes |
| :--- | :---: | :--- | :--- | :---: | :--- |
| **DPA-1** | **Required** | Does the contract confirm the district retains sole ownership and intellectual property rights over all student records and district-provided data? | DPA ownership clause | `[P / Par / F]` | |
| **DPA-2** | **Required** | Does the contract prohibit selling or renting student data, serving targeted advertising to students or families, and building non-educational student profiles? | DPA use-limitation and prohibition clauses | `[P / Par / F]` | |
| **DPA-3** | **Required** | Does the vendor disclose all subprocessors that handle district data, notify the district in advance before adding new ones, and flow down equal privacy terms? | Current subprocessor list and DPA flow-down + notice clause | `[P / Par / F]` | |
| **DPA-4** | **Required** | Are de-identified or aggregated data uses strictly limited, with a binding promise never to attempt re-identification? | DPA de-identification clause | `[P / Par / F]` | |
| **DPA-5** | **Required** | Does the DPA set a clear retention schedule and require full data return and certified deletion upon district request or contract/pilot end? | DPA retention, export, and Certificate of Deletion clause | `[P / Par / F]` | |
| **DPA-6** | **Required** | Does the DPA specify a prompt breach notification timeline (for example 24 to 72 hours, or shorter if required by state law), investigation cooperation, and notice cost responsibility? | DPA security incident / breach clause | `[P / Par / F]` | |
| **DPA-7** | **Recommended** | Does the contract grant the district a right to review annual independent security audit reports or verify compliance? | DPA audit / compliance verification clause | `[P / Par / F]` | |
| **DPA-8** | **Required** | If the vendor is acquired, merges, or transfers assets, is the successor bound to the same DPA terms (or must the vendor allow termination with full data return and deletion)? | DPA successor and assignment clause | `[P / Par / F]` | |

## 5. Information Security Controls

Verify independent third-party assurance rather than relying on self-attestation. Reference frameworks include the [AICPA SOC Suite of Services](https://www.aicpa-cima.com/resources/landing/system-and-organization-controls-soc-suite-of-services), the [NIST Cybersecurity Framework (CSF) 2.0](https://www.nist.gov/cyberframework) ([NIST CSWP 29](https://www.nist.gov/publications/nist-cybersecurity-framework-csf-20)), and the [PTAC Data Security Checklist](https://studentprivacy.ed.gov/resources/data-security-checklist).

| ID | Level | Question to Ask the Vendor | Evidence to Request | Pass / Partial / Fail | Notes |
| :--- | :---: | :--- | :--- | :---: | :--- |
| **SEC-1** | **Required** | Does the vendor maintain a current **SOC 2 Type II** report or **ISO/IEC 27001:2022** certification whose scope explicitly covers this exact product and student data environment? | Current SOC 2 Type II report (plus bridge letter if >90 days old) or accredited ISO/IEC 27001 certificate and Statement of Applicability | `[P / Par / F]` | |
| **SEC-2** | **Required** | Is all district data encrypted in transit (for example TLS 1.2 or 1.3) and at rest (for example AES-256), including backups? | Security architecture overview / SOC 2 control confirmation | `[P / Par / F]` | |
| **SEC-3** | **Required** | Does the product support district SSO (SAML 2.0 / OIDC), enforce multi-factor authentication (MFA) for administrative accounts, and provide role-based access control (RBAC) isolating schools and roles? | Live admin console walkthrough and SSO/MFA documentation | `[P / Par / F]` | |
| **SEC-4** | **Required** | Where (country, cloud region, and data center provider) is district data hosted and backed up? | Hosting and data residency disclosure | `[P / Par / F]` | |
| **SEC-5** | **Recommended** | Does an independent third party perform at least annual penetration testing and vulnerability remediation? | Recent penetration test executive summary / attestation letter | `[P / Par / F]` | |
| **SEC-6** | **Recommended** | Does the vendor document incident response, disaster recovery, and uptime reliability (including emergency delivery fallbacks for communication tools)? | Business continuity / outage runbook and SLA | `[P / Par / F]` | |

## 6. Artificial Intelligence (AI) Governance Terms

Complete this section for every product that includes generative AI, machine learning, automated scoring, translation, or AI-assisted monitoring. Align with district AI policy, the [NIST AI Risk Management Framework (AI RMF)](https://www.nist.gov/itl/ai-risk-management-framework) ([AI RMF 1.0](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10)), and the [NIST Generative AI Profile (NIST AI 600-1)](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence). Organize vendor vetting around the AI RMF functions (**Govern, Map, Measure, Manage**): confirm governance and off-by-default controls, map every AI feature and model subprocessor, measure accuracy and age-appropriate safety, and manage risk through human-in-the-loop review, PII minimization, and verified two-contract boundaries.

For the full two-contract verification workflow, PII Minimization Tiers (Tier A / B / C), and downloadable field-disclosure table, see [Two-Contract AI Vendor Verification and PII Minimization](two-contract-ai-verification.md).

| ID | Level | Question to Ask the Vendor | Evidence to Request | Pass / Partial / Fail | Notes |
| :--- | :---: | :--- | :--- | :---: | :--- |
| **AI-1** | **Required** | Which AI features exist in the product, which are **off by default** versus **on by default**, and can district administrators disable AI features globally or by school/grade level? | AI feature inventory and live admin console toggle verification | `[P / Par / F]` | |
| **AI-2** | **Required** | Are district data, student or staff prompts/inputs, or AI-generated outputs ever used to train, fine-tune, or improve general, foundation, or third-party AI models under **both** Contract 1 (district-to-vendor DPA/AI addendum) **and** Contract 2 (vendor-to-upstream AI provider enterprise/API agreement)? | Executed Contract 1 no-training clause AND written vendor attestation confirming upstream Contract 2 enterprise/API no-training terms | `[P / Par / F]` | |
| **AI-3** | **Required** | Who owns the inputs submitted by staff or students and the outputs generated by the AI feature? | Written contract clause confirming district/user ownership of inputs and outputs | `[P / Par / F]` | |
| **AI-4** | **Required** | Are all upstream AI model providers (LLM APIs) and AI subprocessors disclosed, bound by enterprise/API terms (not consumer terms) with written zero-data-retention (ZDR) or strictly limited retention, disclosed abuse-monitoring log exceptions, breach-notice flow-down, and advance notice before switching providers? | AI subprocessor list, Contract 2 ZDR/retention and abuse-log disclosure, breach flow-down clause, and advance change-notice terms | `[P / Par / F]` | |
| **AI-5** | **Required** | Where AI generates student feedback, alerts, translations, or recommendations, is human review supported, logged, and clearly labeled to users, and are any vendor/upstream human-access exceptions for safety or debugging disclosed? | Live demo of educator human-in-the-loop review and transparency labels plus written human-access policy | `[P / Par / F]` | |
| **AI-6** | **Required** | Has the vendor completed the **Data Payload and Field-Disclosure Table** specifying every field sent to AI features, whether it leaves the district environment, any transformation applied, the recipient, retention window, and whether the district can disable or redact it? | Completed AI Data Payload Table ([Excel .xlsx](../downloads/excel/ai-data-payload-field-disclosure.xlsx) \| [CSV](../templates/ai-data-payload-field-disclosure.csv)) attached to review packet | `[P / Par / F]` | |
| **AI-7** | **Required** | Does the product minimize PII exposure by avoiding sending student names, student IDs, email addresses, and sensitive attributes (such as IEP/504 or demographic flags) to external AI processing (via removal, pseudonymization, tokenization, redaction, or in-district hosting)? | Documented PII Minimization Tier (Tier A, B, or C per [Two-Contract AI Verification](two-contract-ai-verification.md)) and live verification of redaction/exclusion settings | `[P / Par / F]` | |

## 7. Accessibility and Language Access

Under the DOJ **ADA Title II Web and Mobile App Accessibility Rule** (`28 CFR Part 35, Subpart H`; [28 CFR Part 35](https://www.govinfo.gov/link/cfr/28/35), [2024 Final Rule, 89 FR 31320](https://www.federalregister.gov/documents/2024/04/24/2024-07758/nondiscrimination-on-the-basis-of-disability-accessibility-of-web-information-and-services-of-state)), public school districts must ensure web content and mobile apps provided directly **or through third-party vendor contracts and licenses** meet [WCAG 2.1 Level AA](https://www.w3.org/TR/WCAG21/). Per the DOJ **April 20, 2026 Interim Final Rule** ([91 FR 20902](https://www.federalregister.gov/documents/2026/04/20/2026-07663/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web)) and the updated [ADA.gov Web Rule Fact Sheet](https://www.ada.gov/resources/2024-03-08-web-rule/), compliance deadlines are **April 26, 2027** for public entities with populations of 50,000 or more and **April 26, 2028** for public entities with populations under 50,000 or special district governments (confirm local government classification with counsel). [Section 504 of the Rehabilitation Act](https://uscode.house.gov/us/usc/t29/s794/) ([34 CFR Part 104](https://www.govinfo.gov/link/cfr/34/104)) also applies immediately to equal access for students with disabilities. Per [Section508.gov ACR guidance](https://www.section508.gov/sell/acr/) and [W3C WAI Evaluating Web Accessibility](https://www.w3.org/WAI/test-evaluate/), treat a vendor's Accessibility Conformance Report (ACR / VPAT) as a starting disclosure and always verify core student, teacher, and family tasks hands-on with keyboard navigation and assistive technology before contracting.

| ID | Level | Question to Ask the Vendor | Evidence to Request | Pass / Partial / Fail | Notes |
| :--- | :---: | :--- | :--- | :---: | :--- |
| **ACC-1** | **Required** | Does the product (both web and mobile apps) conform to WCAG 2.1 Level AA, and will the vendor include accessibility conformance and remediation commitments in the contract? | Current Accessibility Conformance Report (ACR / VPAT) completed within last 12 to 18 months + remediation roadmap | `[P / Par / F]` | |
| **ACC-2** | **Required** | Do core student, teacher, and family workflows work via keyboard navigation, screen readers, captioning, and common district assistive technology? | Live assistive-technology spot-check by district accessibility staff | `[P / Par / F]` | |
| **ACC-3** | **Recommended** | For family- or student-facing tools, how are primary district home languages supported, and how is translation quality reviewed? | Supported language list and multilingual test by district liaison | `[P / Par / F]` | |

## 8. Parent and Student Rights and Transparency

Grounded in the U.S. Department of Education SPPO [LEA Website Privacy Transparency Review Final Report](https://studentprivacy.ed.gov/resources/lea-website-privacy-transparency-review-final-report), [A Parent Guide to FERPA](https://studentprivacy.ed.gov/resources/parent-guide-family-educational-rights-and-privacy-act-ferpa), PPRA notice/opt-out rules (`34 CFR Part 98`), COPPA direct-notice and parental-consent limits (`16 CFR 312.4` and `312.5(a)(2)`), and CoSN Trusted Learning Environment (TLE) transparency practices, districts should publish an accessible list of approved digital tools and verify that every vendor supports parent inspection, correction, and deletion workflows.

| ID | Level | Question to Ask the Vendor | Evidence to Request | Pass / Partial / Fail | Notes |
| :--- | :---: | :--- | :--- | :---: | :--- |
| **PAR-1** | **Required** | How quickly does the vendor assist the district when a parent or eligible student requests to inspect, correct, or delete student information under FERPA, COPPA, or state law? | Documented support workflow and contractual SLA | `[P / Par / F]` | |
| **PAR-2** | **Required** | Are the vendor's public privacy notice and data practices clear, accurate, and ready for listing in the district's public approved-software inventory? | Public privacy notice URL matching DPA commitments | `[P / Par / F]` | |
| **PAR-3** | **Required** | If the tool serves students under 13 or uses optional non-educational features, does the vendor provide plain-language direct notice for schools and families and keep non-integral third-party disclosures disabled by default (respecting COPPA separate opt-in consent rules)? | Written school/family notice text and verified default settings | `[P / Par / F]` | |

## 9. Records Requests, Archiving, and Retention

| ID | Level | Question to Ask the Vendor | Evidence to Request | Pass / Partial / Fail | Notes |
| :--- | :---: | :--- | :--- | :---: | :--- |
| **REC-1** | **Recommended** | Can the district archive, search, and export messages, student communications, and activity logs to answer state public records requests or legal holds? | Live demonstration of archiving/export and retention settings | `[P / Par / F]` | |
| **REC-2** | **Required** | Do automated deletion schedules align with the district's records retention policy without permanently deleting records under active legal hold? | Retention configuration documentation and legal hold capability | `[P / Par / F]` | |

## 10. Exit Plan, Data Return, and Certified Deletion

Plan your exit before you sign the contract.

| ID | Level | Question to Ask the Vendor | Evidence to Request | Pass / Partial / Fail | Notes |
| :--- | :---: | :--- | :--- | :---: | :--- |
| **EX-1** | **Required** | At the end of a pilot or contract, can the district export all its data in an open, machine-readable format (such as CSV, JSON, or standard archive) without punitive exit fees? | Sample export file and contractual export window (for example 30 to 60 days) | `[P / Par / F]` | |
| **EX-2** | **Required** | After export or termination, within how many days will the vendor permanently purge all district data (including backups and subprocessor copies) and deliver a written Certificate of Deletion? | DPA deletion timeline and sample Certificate of Deletion | `[P / Par / F]` | |

## Screening Outcome Summary

| Review Field | Entry |
| :--- | :--- |
| **Product & vendor** | `[Product / Vendor]` |
| **State law checked** | `[State page link from docs/states/]` |
| **All Required items passed?** | `[Yes / No: list open redlines or blockers]` |
| **Clearance decision** | `[Cleared for Pilot / Cleared for Rollout / Hold Pending DPA Redlines / Rejected]` |
| **Privacy / Legal Reviewer (Role & Date)** | `[Role, Name, YYYY-MM-DD]` |
| **Information Security Reviewer (Role & Date)** | `[Role, Name, YYYY-MM-DD]` |

---

**Next steps:** Check your state's specific requirements in [State Student Data Privacy Alignment](states/index.md), review [Sources and Attribution](sources.md), or launch your structured [Pilot Plan Template](pilot-plan-template.md).
