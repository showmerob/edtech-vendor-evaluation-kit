# Short Vendor Privacy and Security Questionnaire

Send this short questionnaire to every candidate vendor during **Step 1 (Deal-Breaker Gate)** before scheduling deep demos, moving any student data, or negotiating pricing. Request written answers accompanied by supporting evidence (DPA, SOC 2 Type II or ISO 27001 report, subprocessor list, ACR/VPAT).

> **Not legal advice:** This questionnaire supports district screening and documentation. Have your district's legal counsel or data privacy officer review vendor responses and final contract terms against federal and state law.

**District:** `{{DISTRICT_NAME}}` | **Contact:** `{{PRIVACY_CONTACT_EMAIL}}` | **Product Name:** `[Product Name]` | **Date Sent:** `[YYYY-MM-DD]`

## Part 1: Privacy Agreements and Legal Compliance

1. **Data Privacy Agreement (DPA):** Will you execute the district's Data Privacy Agreement or the applicable state Student Data Privacy Consortium (SDPC) National Data Privacy Agreement (NDPA) exhibit **before** any student data is transferred for a trial, pilot, or paid rollout? *(Attach redlines if any.)*
2. **State Student Data Privacy Law:** Does your product comply with `[State]` student data privacy laws governing vendors and operators? Please list any state-specific exhibits or addenda you offer.
3. **Data Ownership and Use Limits:** Do you confirm in writing that the district retains sole ownership of all student records and district data, and that your company acts as a FERPA "school official" under the district's direct control using data solely to deliver the contracted educational service?
4. **No Sale, Profiling, or Targeted Advertising:** Do you confirm you never sell or rent student data, never serve targeted advertising to students or families, and never build non-educational student profiles?
5. **COPPA and Children Under 13:** If the product is used by students under age 13, what personal information is collected directly from students, how do you support school authorization versus verifiable parental consent, and do you hold a current FTC-approved COPPA Safe Harbor certification covering this specific product? *(Attach certificate if yes.)*
6. **Subprocessors:** Please attach or link your current list of subprocessors that receive, store, or process district data. How many days of advance written notice do you give the district before adding a new subprocessor?

## Part 2: Security and Hosting

7. **Independent Security Audits:** Do you hold a current **SOC 2 Type II** report or **ISO/IEC 27001** certification that explicitly covers this exact product? *(Attach current report, certificate, or bridge letter.)*
8. **Encryption and Access Controls:** Confirm encryption standards used in transit (for example TLS 1.2+) and at rest (for example AES-256), whether multi-factor authentication (MFA) is supported and enforced for district administrators, and how role-based access controls isolate schools and user roles.
9. **Hosting Location and Testing:** Where (country and cloud provider) is district data hosted and backed up? When was your most recent independent third-party penetration test, and can you share an executive summary?
10. **Breach Notification:** What is your contractual notification timeline (in hours) upon discovering a security incident or unauthorized disclosure involving district data?

## Part 3: Artificial Intelligence (AI) Features, Two-Contract Verification, and PII Minimization

11. **AI Feature Inventory and Defaults:** Does this product include generative AI, machine learning, or automated decision features? List each AI feature and state whether it is **off by default** or **on by default**, and whether district administrators can disable AI features globally or by school/grade level.
12. **Contract 1 (District-to-Vendor) No-Training and Ownership:** Will your district DPA / AI addendum prohibit using district data, student or staff prompts/inputs, AI outputs, or usage metadata to train, fine-tune, or improve general or third-party AI models, and confirm district/user ownership of inputs and outputs?
13. **Contract 2 (Vendor-to-Upstream AI Provider) Terms and Retention:** Identify every upstream AI model provider (LLM API) and AI subprocessor that receives district data. Confirm in writing whether each runs under **enterprise/API terms** (never consumer terms) with contractual **no-training** terms, whether a written **Zero-Data-Retention (ZDR)** agreement is active (or state exact maximum retention in days), describe any **abuse-monitoring or safety logging retention exceptions**, confirm **breach-notice flow-down**, and state how many days of **advance written notice** you give before switching or adding AI model providers.
14. **Data Payload and Field Disclosure:** Please complete and return the AI Data Payload and Field-Disclosure Table ([Excel .xlsx](../downloads/excel/ai-data-payload-field-disclosure.xlsx) | [CSV](ai-data-payload-field-disclosure.csv)) specifying every data field sent to AI features, whether it leaves the district environment, any transformation applied (removed, pseudonymized, tokenized, redacted, aggregated), the recipient, retention period, and whether the district can disable or redact each field.
15. **PII Minimization ("Less to Trust"):** Can the product operate AI features without student names, student IDs, email addresses, or sensitive attributes (such as IEP/504 or demographic flags) ever leaving the district environment? Describe any automated PII scrubbing or pseudonymization applied before prompts are sent upstream.
16. **Human Review and Transparency:** Where AI generates content, alerts, or recommendations affecting students or staff, how is educator human review supported and logged? Also disclose whether vendor staff or upstream AI provider staff can ever view prompts or outputs for debugging or trust-and-safety review.

## Part 4: Accessibility, Archiving, and Exit

17. **Accessibility (WCAG 2.1 Level AA):** Please attach your current Accessibility Conformance Report (ACR / VPAT) for this product covering both web and mobile apps, along with a remediation timeline for any partial or non-conforming criteria.
18. **Records Requests and Archiving:** How can the district archive, search, and export messages, logs, or student records to fulfill state public records requests, FERPA inspection requests, or legal holds?
19. **Exit, Data Return, and Certified Deletion:** At the end of a pilot or contract, in what open format can the district export all its data, how long do we have to retrieve it, what is the fee (if any), and within how many days will you provide written certification that all district data and backups have been permanently deleted?
20. **Acquisitions and Successors:** If your company is acquired or transfers assets, does your contract bind the successor entity to the same privacy and deletion commitments?

---

**Related kit resources:** [Data Privacy Checklist](../docs/data-privacy-checklist.md) | [Two-Contract AI Verification](../docs/two-contract-ai-verification.md) | AI Data Payload Table ([Excel .xlsx](../downloads/excel/ai-data-payload-field-disclosure.xlsx) | [CSV](ai-data-payload-field-disclosure.csv)) | DPA Term Checklist ([Excel .xlsx](../downloads/excel/dpa-term-checklist.xlsx) | [CSV](dpa-term-checklist.csv)) | [State Privacy Alignment](../docs/states/index.md)
