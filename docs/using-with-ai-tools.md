# Using This Kit with AI Assistants

AI assistants can help a district evaluation team draft, adapt, summarize, and cross-check documents from the **Edtech Vendor Evaluation Kit** faster. They are useful for early public-documentation screening, organizing vendor questions, comparing capability rows, and building first drafts of pilot plans.

This kit stays the source of truth, and district staff make every scoring, privacy, procurement, and adoption decision.

```mermaid
flowchart LR
    A["1. Select Kit Files<br/>+ Public Vendor Docs<br/>(No PII or confidential<br/>contracts/proposals)"] --> B["2. Run Prompt in<br/>District-Approved AI<br/>(Keep placeholders,<br/>list evidence gaps)"]
    B --> C["3. Staff Review &<br/>Side-by-Side Check<br/>(Verify against kit<br/>and state page)"]
    C --> D["4. Leadership &<br/>Legal Review<br/>(Confirm policy, DPA,<br/>and local rules)"]
    D --> E["5. Use in District<br/>Evaluation Packet"]

    classDef primary fill:#1E3A5F,stroke:#152C4A,color:#FFFFFF
    classDef privacy fill:#166534,stroke:#14532D,color:#FFFFFF
    classDef review fill:#FFF7ED,stroke:#9A3412,color:#7C2D12
    classDef done fill:#F0FDF4,stroke:#166534,color:#14532D
    class A,B primary
    class C review
    class D privacy
    class E done
```

*Diagram description: A five-step horizontal workflow for using AI assistants with this kit. Step 1 selects kit files and public vendor documentation without student PII or confidential contracts or proposals. Step 2 runs a grounded prompt in a district-approved AI assistant that keeps placeholders and lists evidence gaps. Step 3 is staff review and side-by-side verification against the kit and the district's state privacy page. Step 4 is leadership and legal review to confirm policy, DPA terms, and local rules. Step 5 is using the verified material in the district evaluation packet.*

## Before You Start

> **Caution: Protect student data and confidential vendor documents**
>
> Never upload student personally identifiable information (PII), staff personal data, or confidential vendor contracts, proposals, pricing sheets, or signed Data Privacy Agreements (DPAs) to consumer AI tools. Use public vendor documentation (such as published privacy policies, trust centers, public security pages, and product help centers) instead, and follow your district's procurement confidentiality rules.

Before uploading any kit files or drafting evaluation materials with an AI assistant:

- **Use only district-approved accounts:** Work inside district-managed education or enterprise tiers of these products rather than personal consumer accounts.
- **Keep sensitive and confidential files out of consumer tools:** Never paste or upload student PII, staff personal data, confidential vendor proposals or pricing, non-public SOC 2 reports shared under NDA, or signed DPAs into consumer AI tools. Use public vendor documentation for early AI-assisted screening.
- **Check data-use, training, and retention settings:** Confirm with your district technology administrator how your approved tool handles uploaded files, chat history, retention windows, and model-training opt-outs.
- **Follow district policy and state law:** Follow your district's AI guidelines, public procurement rules, federal student privacy laws (FERPA, COPPA, PPRA), and your state's student data privacy statutes.
- **Remove identifying details before pasting:** Strip student names, staff names, email addresses, school names, and account IDs from any notes or excerpts before pasting them into a prompt.

## Humans Review All Output

> **Important: Humans review and verify every AI draft**
>
> AI assistants can misread a checklist requirement, overstate what a vendor's public website proves, or omit state-specific legal nuances. Every AI-generated draft, summary, or comparison table must be reviewed and edited by district staff, checked side by side against this kit's source files and your state's requirements, and reviewed by the appropriate district leaders (and legal counsel wherever policies, statutory compliance, contracts, or DPAs are involved) before adoption or sharing.

Keep two core rules of this kit in mind whenever an assistant helps with vendor review:

1. **Public documentation is never full proof:** On the kit's 0 to 5 evidence scale, written vendor claims and public documentation score at most **2** until demonstrated live or verified in a district test.
2. **AI review is never legal clearance:** Another district's adoption, a vendor privacy badge, or an AI summary never replaces review of the contract and DPA by your district's privacy officer and legal counsel.

## Quick-Start Prompt Pack (5 Minutes)

Prefer not to use AI? Every template works directly in Microsoft Word, Google Docs, and Excel with no AI needed: go to **[Start Here in 15 Minutes](../start-here.md)**.

If you are using a district-approved AI assistant and want to start in five minutes without reading the full guide below:

1. **Download the one-click bundle:** **[Download AI Prompt Bundle (.zip)](../downloads/edtech-vendor-evaluation-kit-ai-prompt-bundle.zip)** (contains all 7 core Markdown templates, all 4 CSV sheets, and a plain-text prompt sheet).
2. **Upload only the 1 or 2 files you need** into your district-approved AI assistant (plus your single state file from `docs/states/` if checking state law).
3. **Click "Copy prompt"** on one of the four short prompts below, fill in the bracketed details (no PII or confidential contracts), and review every word of the output.

### Quick Prompt 1: Screen a Vendor's Public Privacy & Security Pages (2 Minutes)

```text
Use only the uploaded Edtech Vendor Evaluation Kit files (data-privacy-checklist.md and two-contract-ai-verification.md) and the public vendor text below. Do not invent laws, certifications, or features, and remind me this is not legal advice.

1. Check the pasted public vendor text for [Product Name] against the Required items in data-privacy-checklist.md.
2. List what is publicly addressed vs. what still needs written proof (signed DPA, SOC 2 Type II or ISO 27001 report, subprocessor list, WCAG 2.1 AA ACR/VPAT, and upstream AI Contract 2 terms if AI features exist).
3. Cap any claim supported only by public documentation at score 2 out of 5.
4. Keep all bracketed blanks intact and flag items for our privacy officer and counsel.

Public vendor documentation (public web pages only, no NDA reports or signed DPAs):
[Paste public privacy policy, trust center, or security page text here]
```

### Quick Prompt 2: Draft a 6-Week Pilot Plan From Your District's Needs

```text
Use only pilot-plan-template.md and evaluation-process.md from the uploaded kit files and the non-sensitive context below. Do not invent baseline numbers or legal claims.

1. Draft a pilot plan following all sections of pilot-plan-template.md.
2. Keep every mandatory entry criterion intact (especially signed DPA before any student data moves).
3. Turn my unverified risks into scripted acceptance tests with role-based owners.
4. Leave clear [bracketed blanks] wherever I have not supplied a value.

Non-sensitive pilot context (no student or staff PII):
- Product category: [e.g., Middle School Math Practice Platform]
- Pilot scope: [e.g., 2 schools, 6 weeks]
- Problem of practice: [1 to 2 sentences]
- Top 3 risks to test: [e.g., SIS/OneRoster transfer sync, AI features off by default, screen reader access]
```

### Quick Prompt 3: Compare 2 to 3 Finalists on Your Must-Have Capability List

```text
Use only vendor-evaluation-rubric.md and capability-matrix.csv from the uploaded kit files plus my non-confidential demo notes below. Do not invent features or scores.

1. Build a comparison table using the kit's exact status labels (Ships today, Partial, Planned or exploring, Gap, Not shown or unverified) and evidence source labels.
2. Flag any row with Uneven evidence (live demo vs. public docs only).
3. List every Must-have row not proven live by any vendor, and write one demo question or pilot acceptance test for each.

Non-confidential capability needs and vendor notes (no PII or confidential pricing):
[Paste your Must-have items and demo observations here]
```

### Quick Prompt 4: Pull Your State's Student Privacy Checklist Additions

```text
Use only our uploaded state file from docs/states/ (for [State Name]), data-privacy-checklist.md, and dpa-term-checklist.csv. Do not use outside knowledge to add statutes or citations, and remind me this is not legal advice.

1. Summarize what our state file says about K-12 vendor student privacy laws.
2. List the vendor obligations, contract terms, and district checklist additions from that file, and note any items marked for local legal verification.
3. Map those items to data-privacy-checklist.md and dpa-term-checklist.csv so our team can add them to our local screening packet.
```

## Which Files to Load

Load only the kit files relevant to your current evaluation step. Keeping the source set focused makes the assistant's answers clearer and easier for your team to verify.

| Kit File | When to Load It |
| :--- | :--- |
| [docs/evaluation-process.md](evaluation-process.md) | When mapping an evaluation timeline, stage handoffs, or team roles across all seven stages. |
| [docs/vendor-evaluation-rubric.md](vendor-evaluation-rubric.md) | When preparing intake, Step 1 deal-breaker gates, weighted scoring, 0 to 5 evidence rules, or demo comparisons. |
| [docs/data-privacy-checklist.md](data-privacy-checklist.md) | When screening a vendor's public privacy and security documentation against federal baseline items and listing gaps to verify. |
| [docs/pilot-plan-template.md](pilot-plan-template.md) | When drafting a time-boxed pilot plan, baseline metrics, scripted acceptance tests, and Go / No-Go criteria. |
| `docs/states/<state>.md` (find your code in [docs/states/index.md](states/index.md)) | Always load **only your own state's file** (for example `docs/states/ca.md` or `docs/states/tx.md`) when checking state student data privacy requirements. |
| [templates/vendor-privacy-questionnaire.md](../templates/vendor-privacy-questionnaire.md) | When preparing or tailoring the short vendor screening questionnaire to send before demos. |
| [templates/capability-matrix.csv](../templates/capability-matrix.csv) ([Excel .xlsx](../downloads/excel/capability-matrix.xlsx)) | When building or reviewing a shared Must / Important / Nice capability matrix across candidate vendors. |
| [templates/vendor-rubric-scoring-sheet.csv](../templates/vendor-rubric-scoring-sheet.csv) ([Excel .xlsx](../downloads/excel/vendor-rubric-scoring-sheet.xlsx)) | When setting local weights summing to 100 or organizing a multi-vendor scoring worksheet. |
| [templates/dpa-term-checklist.csv](../templates/dpa-term-checklist.csv) ([Excel .xlsx](../downloads/excel/dpa-term-checklist.xlsx)) | When listing required DPA clauses to confirm with the vendor and legal counsel. |
| [CUSTOMIZE.md](../CUSTOMIZE.md) | When checking the kit's `{{PLACEHOLDER}}` tokens and local customization steps. |
| [docs/sources.md](sources.md) | Optional: load when checking which official federal statutes, rules, and guidance pages this kit cites. |

### Ways to Give Kit Files to an Assistant

- **Upload individual files:** Download the specific Markdown (`.md`) and CSV (`.csv`) files you need and attach or upload them to your assistant workspace.
- **Download the repository as a ZIP from GitHub:** Download the kit archive from GitHub, unzip it locally, and upload only the files relevant to your current task (including your single state file from `docs/states/`). Avoid uploading all 51 jurisdiction pages at once so the assistant does not mix up state requirements.
- **Paste document text:** If your approved tool does not support file uploads, or if you only need help with one section, copy and paste the text of that single document into your prompt.

## Setting Up Your AI Assistant

The setup guides below cover four assistant families commonly available to school districts. They are listed as neutral examples, not endorsements. Use whichever platform your district has approved, and look for equivalent options if a product's menus or labels change over time.

### Google Gemini

Districts on Google Workspace can work with kit files using a custom **Gem** in Gemini or a grounded notebook in **NotebookLM**.

#### Option A: Create a Gem in Gemini

1. Sign in to Gemini with your district-approved Google Workspace account.
2. Open the option to create a new **Gem** and give it a clear name (for example, "Edtech Vendor Evaluation Helper").
3. In the instructions area, tell the Gem to rely only on the uploaded kit files, keep `{{PLACEHOLDER}}` tokens intact, flag evidence gaps and items needing vendor proof, and never invent laws, citations, or statistics.
4. Look for the option to add files or knowledge, and upload the relevant kit Markdown and CSV files (plus your single state page from `docs/states/`).
5. Save the Gem and start a new conversation for each evaluation task or candidate vendor.

#### Option B: Use NotebookLM

1. Sign in to **NotebookLM** with your district-approved Google account and create a new notebook for your evaluation.
2. Look for the option to add sources, and upload the kit files you need (plus your state file and any public vendor documentation you want to compare).
3. Ask questions, generate summaries, or list checklist gaps grounded in those uploaded sources.
4. Click the inline citations NotebookLM generates to verify every point directly against the kit files before adding it to your working packet.

### ChatGPT

Where your district has access to **ChatGPT Edu** or **ChatGPT for Teachers**, prefer those district-managed options over personal consumer accounts.

#### Option A: Create a Project

1. Sign in to your district-approved ChatGPT account.
2. Create a new **Project** for your edtech evaluation workflow.
3. Look for the option to add files to the Project and upload the relevant kit Markdown and CSV files (plus your state file from `docs/states/`).
4. Look for the option to add project instructions, and direct ChatGPT to use only the uploaded kit files, keep `{{PLACEHOLDER}}` tokens intact, flag anything uncertain or unproven, and never invent laws, citations, or statistics.
5. Start a separate chat inside the Project for each deliverable or candidate vendor.

#### Option B: Create a Custom GPT

1. If your district workspace allows creating Custom GPTs, open the GPT creation area and give the assistant a descriptive name.
2. Add instructions requiring the assistant to stay grounded in the uploaded kit files, preserve placeholders, cap public-documentation claims at score 2 on the rubric scale, and avoid inventing legal or statistical claims.
3. Look for the option to upload knowledge files and attach the selected kit files.
4. Set sharing access according to your district's guidelines (typically private or limited to your evaluation team).

### Claude

1. Sign in to your district-approved Claude account.
2. Create a new **Project** for your vendor evaluation team or procurement review.
3. Look for the option to add files or project knowledge, and upload the relevant kit Markdown and CSV files (plus your single state page from `docs/states/`).
4. Look for the option to set project instructions, and tell Claude to base all responses strictly on the uploaded kit files, keep `{{PLACEHOLDER}}` tokens intact, call out missing evidence or legal review items, and never invent laws, citations, or statistics.
5. Open a new chat inside the Project whenever you begin a new evaluation step or switch to a different vendor.

### Microsoft Copilot

1. Sign in to your district-approved **Microsoft 365 Copilot** account.
2. Save the relevant kit Markdown and CSV files (and your single state page from `docs/states/`) in a dedicated folder in your district's Microsoft 365 environment (for example SharePoint or OneDrive) with permissions limited to your evaluation team.
3. Where available in your Microsoft 365 Copilot environment, look for the option to create an **agent** or **notebook** grounded on that folder or those specific kit files.
4. Add instructions telling Copilot to answer using only the grounded kit files, keep `{{PLACEHOLDER}}` tokens unchanged, list items that still need vendor evidence or legal review, and not invent laws, citations, or statistics.
5. If agents or notebooks are not available in your district's setup, attach or reference the kit files directly inside a Microsoft 365 Copilot chat and use the starter prompts below.

## Starter Prompts

Copy a prompt below, replace bracketed inputs like `[Tool Category]` or `[State]` with non-sensitive context, and paste **only public vendor documentation** when screening a vendor. Never paste confidential proposals, pricing, contracts, or signed DPAs into consumer tools.

### 1. Pre-Score a Vendor Against the Rubric Using Public Documentation

*When to use:* During early screening (Stages 1 to 3) to see what a vendor's public documentation covers against the rubric and what still needs live demo or written proof.

```text
Use only the uploaded Edtech Vendor Evaluation Kit files (specifically docs/vendor-evaluation-rubric.md) and the public vendor documentation I paste below. Do not use confidential contracts, proposals, or pricing, and do not invent laws, citations, vendor features, or statistics.

Task:
1. Review the pasted public vendor documentation for [Product Name] ([Tool Category]) against Step 1 (Deal-Breaker Gate G1 to G5) and Step 2 (Weighted Criteria C1 to C8) in docs/vendor-evaluation-rubric.md.
2. Follow the kit's 0 to 5 evidence scale strictly: any item supported only by public documentation cannot score higher than 2.
3. Output a markdown table with columns: Gate or Criterion, What Public Documentation States, Preliminary Evidence Score (0 to 2 only, or Unverified), and Evidence Gaps / Follow-Up Questions for the Vendor.
4. Keep all {{PLACEHOLDER}} tokens intact wherever they appear.
5. Clearly flag anything you are unsure about, any claim that needs live demonstration or written proof, and any item requiring privacy, security, accessibility, or legal review.

Public vendor documentation (from public web pages only):
[Paste public product, security, accessibility, or privacy overview text here]
```

### 2. Walk Through the Data Privacy Checklist and List Needed Vendor Answers

*When to use:* During Stage 2 (Software Approval and Privacy Gate) to identify which privacy, security, AI, and exit checklist items still require written vendor answers or formal artifacts.

```text
Use only the uploaded Edtech Vendor Evaluation Kit files (specifically docs/data-privacy-checklist.md) and the public vendor privacy or trust-center text I paste below. Do not invent laws, citations, certifications, or statistics, and remind me that this review is not legal advice.

Task:
1. Walk through each section of docs/data-privacy-checklist.md (both Required and Recommended items, keeping the kit's exact item IDs such as DM-1, FED-1, ST-1).
2. Compare the checklist against the pasted public vendor documentation.
3. Create two lists:
   a. Items partially or publicly addressed on the vendor's public site (note what still needs a signed DPA, current SOC 2 Type II or ISO 27001 report, subprocessor list, or ACR/VPAT to verify).
   b. Items with no public evidence that require direct written vendor answers before any pilot or pricing talk.
4. Keep all {{PLACEHOLDER}} tokens intact.
5. Flag every item you are unsure about and mark every statutory or contract item for verification by our district privacy officer and legal counsel.

Public vendor privacy / security documentation (do not paste signed DPAs or confidential NDA reports):
[Paste public privacy policy, trust center, or AI FAQ text here]
```

### 3. Prepare Vendor Questions from the Short Privacy Questionnaire

*When to use:* Early in Stage 2 before contacting finalists, to assemble a clean screening packet tailored to your tool category without dropping any core kit questions.

```text
Use only the uploaded Edtech Vendor Evaluation Kit files (specifically templates/vendor-privacy-questionnaire.md, docs/data-privacy-checklist.md, and our uploaded state page in docs/states/ if attached). Do not invent laws, citations, or statistics.

Task:
1. Prepare a clean screening questionnaire for a vendor in the [Tool Category, e.g., K-8 Literacy Platform or Family Communication Tool] category serving [Grade Bands, e.g., grades K to 12].
2. Keep all 17 core questions from templates/vendor-privacy-questionnaire.md intact and in order.
3. Add a brief "Additional Questions to Consider" section at the end listing only category-relevant follow-ups drawn directly from docs/data-privacy-checklist.md or our uploaded state file (for example under-13 COPPA items, AI defaults, or state contract terms).
4. Keep all {{PLACEHOLDER}} tokens intact (including {{DISTRICT_NAME}} and {{PRIVACY_CONTACT_EMAIL}}) and keep bracketed fill-in fields for staff to complete.
5. Flag any item where you are unsure whether it applies to this tool category, and note that our privacy officer and legal counsel should review the final questions before sending.
```

### 4. Compare Vendors in the Shared Capability Matrix

*When to use:* During Stages 3 and 4 to compare two to four candidate vendors on the same capability list, flag uneven evidence, and extract the "not proven by any vendor" risk list.

```text
Use only the uploaded Edtech Vendor Evaluation Kit files (specifically docs/vendor-evaluation-rubric.md and templates/capability-matrix.csv) and the non-confidential vendor notes I paste below. Do not invent features, test results, laws, citations, or statistics.

Task:
1. Build a comparison table matching the structure of templates/capability-matrix.csv for [Vendor A], [Vendor B], and [Vendor C, if applicable].
2. For every vendor cell, include both the kit's exact status label (Ships today, Partial, Planned or exploring, Gap, Not shown or unverified) and exact evidence source label (Seen live with district data, Seen live with vendor sample data, Public documentation only, Unverified).
3. Explicitly flag any row where comparison is "Uneven evidence" (for example, one vendor showed a workflow live while another was reviewed only via public documentation).
4. Extract a separate "Not Proven by Any Vendor" risk list for all Must and Important rows that no vendor has demonstrated live, and suggest one scripted demo question or pilot acceptance test for each row.
5. Keep all {{PLACEHOLDER}} tokens intact and flag anything in my notes that is ambiguous or incomplete.

Non-confidential capability requirements and demo/public-doc notes (no student PII, no confidential pricing):
[Paste prioritized capability rows and vendor observation notes here]
```

### 5. Draft a Pilot Plan from the Pilot Plan Template

*When to use:* Entering Stage 5 (Structured Pilot) to turn your evaluation goals, non-sensitive scope details, and unverified capability risks into a structured first draft.

```text
Use only the uploaded Edtech Vendor Evaluation Kit files (specifically docs/pilot-plan-template.md and docs/evaluation-process.md) and the non-sensitive pilot details I provide below. Do not invent baseline numbers, laws, citations, or statistics.

Task:
1. Draft a pilot plan following all sections of docs/pilot-plan-template.md.
2. Preserve every mandatory entry criterion in Section 3, especially the requirement that a signed DPA is in place before any student data moves.
3. Convert the unverified risks I list below into scripted acceptance tests with clear pass/fail criteria and role-based owners (do not invent individual people's names).
4. Keep every {{PLACEHOLDER}} token intact and leave bracketed placeholders (such as [Start date], [Baseline], or [Pilot owner role]) wherever I have not supplied a value.
5. End with a short list of open decisions and missing inputs the evaluation team must finalize before launching the pilot, and flag anything you are unsure about.

Non-sensitive pilot context (no student or staff PII):
- Product category: [e.g., Instructional Assessment Platform]
- General scope: [e.g., 3 schools across elementary, middle, and high; 6 to 8 weeks]
- Problem of practice: [Brief non-sensitive summary]
- Unverified capability risks to test: [List 3 to 5 items from your capability matrix]
```

### 6. Check Your State's Privacy Page for Requirements to Confirm

*When to use:* During Stage 2 and local kit customization to pull state-specific privacy obligations and checklist additions for your district's legal and privacy review.

```text
Use only our uploaded state file from docs/states/ (for [State Name / Two-Letter Code]), docs/data-privacy-checklist.md, and templates/dpa-term-checklist.csv. Do not use outside knowledge to add statutes, do not invent laws, citations, or effective dates, and remind me that this summary is not legal advice.

Task:
1. Summarize what our state page in docs/states/ says about applicable K-12 vendor or operator student data privacy laws (or clearly state if the page indicates no vendor-specific statute exists and federal baseline rules apply).
2. List the key vendor obligations, contract or DPA terms, and state checklist additions documented on that state page.
3. Map those state items to the relevant sections of docs/data-privacy-checklist.md and templates/dpa-term-checklist.csv so our team knows what to add to our local screening packet.
4. Keep all {{PLACEHOLDER}} tokens intact.
5. Flag any item marked as unverified, pending verification, or requiring confirmation with our district's legal counsel, and list any open questions our counsel should confirm against current state code.
```

## Tips for Better Results

- **Ask for one document or step at a time:** Focusing each prompt on a single checklist, matrix, or pilot plan produces cleaner structure and fewer omissions than asking for an entire procurement packet in one reply.
- **Provide local context without PII:** Share non-sensitive operational details such as grade bands, tool category, general pilot length, or your two-letter state code. Leave out student names, staff names, account numbers, and confidential vendor pricing.
- **Ask the assistant to surface open questions:** Instructing the assistant to list evidence gaps, unverified claims, and questions for IT or legal counsel reduces guesswork and gives your team a ready-made agenda for vendor calls.
- **Compare output side by side against the kit:** Check rubric weights, checklist IDs, statutory references, and placeholder tokens directly against the repository's Markdown and CSV files before sharing drafts internally.
- **Start a new chat for each candidate vendor:** Even inside the same Project or Gem, opening a fresh conversation per vendor helps prevent one vendor's features or privacy answers from blending into another vendor's summary.

## Related Kit Resources

- [Documentation Hub](index.md)
- [Step-by-Step Evaluation Process](evaluation-process.md)
- [Scored Vendor Evaluation Rubric](vendor-evaluation-rubric.md)
- [Data Privacy Checklist](data-privacy-checklist.md)
- [50 States and DC Student Data Privacy Alignment](states/index.md)
- [Pilot Plan Template](pilot-plan-template.md)
- [Short Vendor Privacy Questionnaire](../templates/vendor-privacy-questionnaire.md)
- [Customizing This Kit](../CUSTOMIZE.md)
