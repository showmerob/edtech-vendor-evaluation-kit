# Customizing This Kit

This guide helps your district team turn the **Edtech Vendor Evaluation Kit** into your local vendor intake, scoring, privacy vetting, and pilot governance packet.

## Step 1: Replace District Placeholders

Search the repository for `{{` and `[` placeholders in the templates you adopt and substitute your district's information.

| Placeholder | What to Enter | Example |
| :--- | :--- | :--- |
| `{{DISTRICT_NAME}}` | Official legal name of your school district | Oak Ridge Public Schools |
| `{{DISTRICT_SHORT_NAME}}` | Everyday short name | Oak Ridge Schools |
| `{{SCHOOL_YEAR}}` | Active school year | 2026-2027 |
| `{{PRIVACY_CONTACT_EMAIL}}` | Email for DPA requests and vendor privacy screening | privacy@example.k12.us |
| `{{PROCUREMENT_CONTACT_EMAIL}}` | Email for quotes, bids, and purchasing rules | procurement@example.k12.us |
| `{{TECH_APPROVAL_URL}}` | Internal link to your software approval request form | https://example.k12.us/software-approval |
| `{{BOARD_THRESHOLD}}` | Dollar threshold requiring school board approval (counted across the full multi-year term) | $50,000 total multi-year agreement value |
| `[Pilot owner role]` | Named role leading a specific pilot | Director of Instructional Technology |
| `[State]` | Your state (or District of Columbia) | See [State Privacy Alignment](docs/states/index.md) |

## Step 2: Set and Lock Your Local Rubric Weights

The [Scored Vendor Evaluation Rubric](docs/vendor-evaluation-rubric.md) includes eight criteria with starting weights marked **Kit default (set locally)**:

- Instructional or operational fit against the capability list: **25**
- Data privacy and security: **20**
- Integration with district systems: **15**
- Total cost of ownership over the full term and renewal risk: **15**
- Evidence and demonstrated results: **10**
- Accessibility and language access: **5**
- Implementation, support, and vendor viability: **5**
- Exit, data return, and portability: **5**

Adjust these weights in [docs/vendor-evaluation-rubric.md](docs/vendor-evaluation-rubric.md) and the Rubric Scoring Sheet ([Excel .xlsx](downloads/excel/vendor-rubric-scoring-sheet.xlsx) | [CSV](templates/vendor-rubric-scoring-sheet.csv)) so they reflect the specific category you are buying (for example, an operational security tool may weight privacy/security and integration higher, while a curriculum tool may weight instructional fit and accessibility higher). Confirm the weights sum to **100** and lock them in writing **before** demos begin.

## Step 3: Add Your State's Privacy Requirements

1. Open your jurisdiction's page in [State Student Data Privacy Alignment](docs/states/index.md).
2. Copy the state-specific checklist additions into your local copy of the [Data Privacy Checklist](docs/data-privacy-checklist.md) and DPA Term Checklist ([Excel .xlsx](downloads/excel/dpa-term-checklist.xlsx) | [CSV](templates/dpa-term-checklist.csv)).
3. Verify the official statutory links with your district's legal counsel and attach your state's SDPC National Data Privacy Agreement (NDPA) exhibit if your state participates in SDPC.

## Step 4: Align to Your Local Approval Calendar

Update Section 10 of the [Pilot Plan Template](docs/pilot-plan-template.md) with your district's real schedule:

- Software approval committee meeting dates
- Privacy and AI review turnaround windows
- Purchasing and competitive bidding lead times
- School board agenda submission cutoffs and meeting dates
- Existing vendor contract renewal notice deadlines

## Advanced: For Technical Teams and GitHub Users (Optional Rebuild)

Most district leaders only need the editable Word (`.docx`), PDF, and Excel (`.xlsx`) downloads in [Start Here in 15 Minutes](start-here.md). If your IT team edits Markdown files or `data/states-privacy.json` and hosts an internal copy of the kit, rebuild all downloads, HTML pages, and printables from the repository root:

```bash
cd tools && npm install && cd ..
node tools/build-states.mjs
uv run --with python-docx --with openpyxl python3 tools/build_downloads.py
node tools/build-site.mjs
node tools/render-printables.mjs
node tools/check-site.mjs
```

See [tools/README.md](tools/README.md) for generator details.
