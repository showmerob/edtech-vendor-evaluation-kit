# Completed Sample: Middle School Math Pilot Plan (Oak Ridge Public Schools)

> **Completed Sample (Fictional District):** This is a filled-in example for Oak Ridge Public Schools showing what a finished document looks like. Do not adopt it as-is; use the blank editable [Pilot Plan Template](pilot-plan-template.md) for your district.

**Use the blank template for your district:** [Download blank Pilot Plan Word (.docx)](../downloads/word/pilot-plan-template.docx) | [Download blank Pilot Plan PDF](../downloads/pdf/pilot-plan-template.pdf) | [Download this completed sample as PDF](../downloads/pdf/sample-pilot-plan.pdf)

This completed sample follows every section of the [Edtech Pilot Plan Template](pilot-plan-template.md) for a fictional K-12 school district (**Oak Ridge Public Schools**, 4,200 students) piloting a fictional middle school math practice platform (**MapleMath Adaptive Practice** by **Northstar Learning Systems**). All district details, staff titles, student counts, vendor names, and test results below are fictional.

## 1. Pilot Overview and Problem of Practice

| Field | District Entry |
| :--- | :--- |
| **District** | Oak Ridge Public Schools *(fictional example)* |
| **Product and vendor under review** | MapleMath Adaptive Practice (Version 4.2) by Northstar Learning Systems *(fictional)* |
| **Pilot owner (by role)** | Director of Instructional Technology |
| **Sponsor / executive lead (by role)** | Assistant Superintendent for Teaching and Learning |
| **Problem of practice** | Grades 6 to 8 math teachers report spending 2.5+ hours per week manually building differentiated practice sets and grading exit tickets. Our legacy math practice tool lacks Spanish and Vietnamese student directions, breaks when students transfer between our two middle schools, and has an upcoming renewal notice deadline on May 1, 2027. We need an accessible, standards-aligned adaptive math practice platform that syncs cleanly via OneRoster and improves weekly mastery completion without adding teacher prep time. |
| **Link to rubric & capability matrix** | `2026-27-MS-Math-Rubric-and-Capability-Matrix.xlsx` (MapleMath passed Step 1 Gates G1 to G5; scored 81/100 preliminary before pilot, with 3 unproven capability rows moved to Acceptance Tests AT-01 to AT-05 below) |
| **Pilot dates** | November 2, 2026 to December 18, 2026 (6 instructional weeks, excluding Thanksgiving break) |
| **Target board / procurement decision date** | Board of Education vote on March 15, 2027 (6 weeks ahead of our May 1, 2027 non-renewal notice deadline for the legacy vendor) |

## 2. Pilot Scope

- **Participating schools or departments:** Cedar Creek Middle School (grades 6 to 8) and Meadowbrook Middle School (grades 6 to 8)
- **User groups and estimated headcount:** 2 building principals, 14 middle school math teachers, 2 special education co-teachers, 1 multilingual learner specialist, and 820 students in grades 6 to 8 (parent/guardian view-only progress reports optional)
- **In-scope features and integrations:** Core adaptive practice pathways aligned to state grades 6 to 8 math standards, teacher formative dashboard, SAML 2.0 single sign-on via district identity provider, automated nightly OneRoster 1.2 sync from district SIS, Spanish and Vietnamese instructional directions, and keyboard/screen-reader accessibility
- **Out-of-scope features (disabled for pilot):** MapleMath's optional generative AI "Step-by-Step Chat Tutor" module is explicitly **disabled at the district admin level** for this pilot pending separate Two-Contract AI verification; parent SMS add-on and paid summer-bridge SKU are excluded from this pilot
- **Current tool status during pilot:** Legacy math practice platform remains active for elementary grades and non-pilot sections; the 14 pilot teachers use MapleMath for daily warm-ups and targeted practice (20 minutes, 3 days per week)

## 3. Entry Criteria (All Must Be Complete Before Launch)

- [x] **Signed DPA in place:** Oak Ridge Public Schools executed the SDPC National Data Privacy Agreement (NDPA) with state exhibit on October 14, 2026, signed by Northstar Learning Systems and district counsel before any student accounts were provisioned.
- [x] **Privacy and security checklist cleared:** Completed Data Privacy Checklist and state student privacy additions on October 16, 2026. Verified current SOC 2 Type II report (period ending July 31, 2026, explicitly covering MapleMath v4.2), AES-256 / TLS 1.3 encryption, admin MFA, and subprocessor list.
- [x] **Software approval and AI policy gate passed:** District Software Approval Committee cleared MapleMath on October 19, 2026; Information Security Lead verified live in the admin console that the optional AI Chat Tutor toggle is locked OFF globally.
- [x] **Written pilot terms agreed:** Vendor signed a zero-cost, no-obligation 6-week pilot letter on October 19, 2026 (including written right to a no-cost extension through March 2027 if needed, no auto-renewal, open-format CSV/JSON data export, and certified deletion within 30 days on No-Go).
- [x] **Success metrics and baseline locked:** Section 4 baseline metrics documented and approved by the Assistant Superintendent and Pilot Owner on October 21, 2026.
- [x] **Family and staff notice ready:** Plain-language FERPA/COPPA pilot notice published in English, Spanish, and Vietnamese on October 23, 2026 (10 days before student login), including opt-out workflow and district privacy contact email.

## 4. Baseline and Success Metrics (Set Before Launch)

| Metric Category | Baseline (Current Tool / Process) | Target Success Threshold for Pilot | How and When Measured | Owner Role |
| :--- | :--- | :--- | :--- | :--- |
| **Core workflow outcome** | 58% of grades 6 to 8 students complete at least 45 minutes/week of standards-aligned practice; teachers spend ~2.5 hrs/week manually assigning and grading sets | >= 75% of pilot students meet weekly practice target AND >= 70% of pilot teachers report saving at least 45 minutes/week on assignment setup/grading | Weekly platform usage export + teacher time-log survey in Weeks 3 and 6 | Secondary Math Curriculum Coordinator |
| **User adoption and ease of use** | 52% of middle school math teachers rated legacy tool "Clear or Easy" in spring 2026 survey | >= 80% of pilot teachers rate daily assignment workflow "Clear or Easy" and >= 75% recommend replacing the legacy tool | Midpoint (Nov 20) and end-of-pilot (Dec 17) anonymous staff survey | Director of Instructional Technology |
| **Integration and roster accuracy** | 11 manual roster tickets per month in legacy tool for mid-year transfers and dual-enrolled Algebra I students | Zero unresolved sync failures across mid-year school transfers, section changes, and co-teacher assignments within 24 hours of SIS update | IT integration test log during Weeks 1 to 4 | Systems Integration Manager |
| **Accessibility and language access** | Legacy tool failed keyboard focus order on fraction entry and offered English-only student hints | Zero critical WCAG 2.1 Level AA blockers on core student tasks; Spanish and Vietnamese directions reviewed as accurate by district multilingual specialist | Dedicated assistive-tech and multilingual review session in Week 3 (Nov 18) | Special Education & Multilingual Services Lead |
| **Support and reliability** | Legacy vendor averaged 4.5 business days per support ticket | Vendor responds to pilot tickets within 1 business day; zero unresolved Priority-1 outages during instructional hours | District help desk pilot tag log (Weeks 1 to 6) | Technology Support Lead |

## 5. Scripted Test Scenarios and Acceptance Tests

| Test ID | Source Capability / Risk Row | Scripted Scenario Steps | Pass Condition | Sign-Off Role | Pilot Result | Notes / Evidence |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **AT-01** | Risk R1 (OneRoster edge cases) | Sync 3 anonymized test students: (a) mid-year transfer from Cedar Creek to Meadowbrook, (b) 8th-grade student dual-enrolled in Algebra I and Math Support, (c) co-teacher added mid-week. | All 3 records map cleanly within 24 hours with zero duplicate accounts and preserved historical scores. | Systems Integration Manager | **Pass** | Verified Nov 5, 2026 (`AT01-oneroster-log.png`). Transfer retained history; co-teacher synced in 18 hours. |
| **AT-02** | CAP-03 (Multilingual access) | Switch student interface to Spanish and Vietnamese on 5 representative 7th-grade ratio and equation problems; review math terminology with bilingual specialist. | Accurate grade-appropriate math terms with no untranslated buttons or broken symbols. | Multilingual Services Lead | **Conditional pass** | Spanish passed fully. Vietnamese had 2 mistranslated geometry terms (`AT02-lang-notes.pdf`). Vendor logged fix for v4.3 (Jan 2027); glossary sheet approved as interim workaround in writing. |
| **AT-03** | CAP-08 (Admin AI controls & RBAC) | Log in as teacher and building principal; attempt to turn on AI Chat Tutor and attempt to view student records from the other middle school. | AI Chat Tutor remains hidden/disabled; principal and teacher access strictly isolated to assigned school/sections. | Information Security Lead | **Pass** | Verified Nov 6, 2026 (`AT03-rbac-audit.pdf`). Admin lock held across web and iPad app. |
| **AT-04** | Risk R3 (Data export & deletion) | Run full student progress export in CSV/JSON for a test section and trigger deletion of 2 synthetic student accounts. | Open, readable CSV/JSON downloads cleanly; synthetic accounts purged from active UI immediately and confirmed removed from backups per DPA schedule. | Systems Integration Manager | **Pass** | Verified Dec 4, 2026 (`AT04-export-sample.csv`). |
| **AT-05** | CAP-04 (WCAG 2.1 AA accessibility) | Complete 5-problem fraction/equation assignment using keyboard only (Tab/Shift+Tab/Enter), NVDA screen reader on Chromebook/Windows, and 200% browser zoom. | No keyboard trap; math equations read cleanly via MathML/ARIA; zoom does not clip buttons. | Special Education & Accessibility Lead | **Pass** | Verified Nov 18, 2026 (`AT05-wcag-notes.pdf`). One minor contrast issue on optional timer badge noted for vendor roadmap. |

## 6. Roles and Sign-Off Matrix

| Role | Responsibilities During Pilot | Decision Sign-Off Authority |
| :--- | :--- | :--- |
| **Director of Instructional Technology (Pilot Owner)** | Coordinates timeline, chairs weekly 15-minute internal huddles, tracks survey and usage metrics, compiles final board packet. | Leads Go / No-Go recommendation |
| **Secondary Math Curriculum Coordinator** | Supports the 14 pilot teachers, verifies standards alignment and reporting usefulness, co-leads teacher focus group. | Signs off on instructional fit |
| **Systems Integration Manager** | Configures SAML SSO and nightly OneRoster sync, executes AT-01 and AT-04, tracks all technical tickets. | Signs off on integration and technical readiness |
| **Data Privacy Officer & District Counsel** | Executes SDPC NDPA, verifies SOC 2 Type II and subprocessor disclosures, monitors data minimization and post-pilot deletion if No-Go. | Signs off on privacy and legal compliance |
| **Special Education & Multilingual Services Lead** | Runs Week 3 hands-on WCAG 2.1 AA walkthrough (AT-05) and Spanish/Vietnamese translation check (AT-02). | Signs off on accessibility and language access |
| **Chief Financial Officer / Purchasing Director** | Audits 3-year all-in quote, SKU parity, student-count volume tiers, written renewal caps, and competitive bidding thresholds ($50,000 full-term threshold). | Signs off on full-term TCO and procurement compliance |

## 7. Data Handling During the Pilot

- **Data minimization:** Sync restricted via OneRoster filter to 6 required fields only: district-generated student ID, first name, last name, school ID, grade level, and math section enrollment. Student email, home address, demographics, free/reduced lunch status, IEP/504 flags, and student photos are **excluded** from sync.
- **No unapproved side-channel sign-ups:** Pilot teachers access MapleMath strictly via district SSO; individual free teacher sign-up is disabled on the district domain.
- **Environment isolation:** Dedicated Oak Ridge Public Schools tenant hosted in U.S. cloud region; confirmed zero cross-tenant data sharing and zero AI model training under executed NDPA.
- **Access controls:** Admin accounts require district SSO with MFA; 1 teacher who went on leave in Week 2 was de-provisioned automatically via nightly SIS sync within 24 hours.
- **Incident escalation:** Suspected privacy or misrouting incidents escalate within 2 hours to `privacy@oakridge-example.edu` and Northstar Security Desk under the 48-hour NDPA breach clause.

## 8. Training, Support, and Check-In Cadence

- **Pre-launch training:** 45-minute live after-school kickoff session on October 28, 2026 plus a 2-page quick-start guide for all 14 pilot teachers and 2 co-teachers.
- **Support channel:** All issues routed first through the Oak Ridge IT Help Desk (`Pilot: MapleMath` category) so the district logged true support volume (9 total tickets over 6 weeks; average resolution 14 business hours).
- **Check-in cadence:**
  - **Week 1 (Nov 2 to Nov 6):** Technical smoke test completed (SSO, OneRoster, RBAC, AI lock-off).
  - **Weekly Tuesdays (15 minutes):** Internal district-only huddle (no vendor present) tracking classroom friction and student login speed.
  - **Midpoint review (Nov 20):** Joint review with Northstar Solutions Engineer to confirm fix timeline for AT-02 Vietnamese geometry terms and review usage data.
  - **Final week (Dec 14 to Dec 18):** Technical debrief with IT and accessibility staff held December 15 before Executive Cabinet review on January 14, 2027.

## 9. Feedback Collection Plan

| Audience | Method | Timing | Summary of Collected Pilot Results |
| :--- | :--- | :--- | :--- |
| **Pilot teachers (14 math + 2 SpEd)** | 5-minute survey + 30-minute focus group | Nov 20 and Dec 17, 2026 | 14 of 16 responded (88%). 86% rated daily workflow "Clear or Easy"; 81% reported saving 50 to 90 minutes/week; 13 of 14 recommended replacing legacy tool. |
| **IT / security / systems staff** | Acceptance test log + Dec 15 technical debrief | Continuous and Dec 15, 2026 | Zero roster errors across 820 students; 0.5 hrs/week ongoing admin overhead (down from 3 hrs/week). |
| **Students / families** | Brief 3-question exit check + multilingual liaison review | Dec 7 to Dec 16, 2026 | 79% of students completed >= 45 min/week (up from 58% baseline); families reported clear progress summaries; 2 Vietnamese term fixes logged. |
| **Vendor results readout** | Editable PowerPoint/Slides deck using Oak Ridge pilot data | Delivered Jan 6, 2027 (6 weeks before board packet) | Included district usage breakdown, open defect status for AT-02, 3-year all-in quote ($38,400 total; $12,800/yr), and written 3% annual renewal cap. |

## 10. Timeline Aligned to Approval Calendars and Renewals

| Milestone | Target Date | Calendar Dependency | Owner Role |
| :--- | :--- | :--- | :--- |
| Software approval, privacy & AI policy gate complete | 2026-10-19 | Completed before any student data moved | Privacy Officer & IT Lead |
| Signed SDPC NDPA and written pilot terms executed | 2026-10-19 | Required prior to roster sync | Data Privacy Officer |
| Pilot launch and Week 1 technical smoke test | 2026-11-02 | Scheduled after fall state benchmark window | Pilot Owner & Systems Manager |
| Midpoint review and acceptance test check | 2026-11-20 | Allowed 4 weeks to verify fixes before close | Pilot Owner |
| Pilot closes; final staff survey and technical debrief | 2026-12-18 | Prior to winter break | Pilot Owner & IT Lead |
| Vendor delivers editable results deck with district data | 2027-01-06 | Ahead of internal pricing and cabinet review | Vendor & Pilot Owner |
| Internal technical review (staff who run the system) | 2027-01-08 | Held prior to leadership review | Systems & InfoSec Leads |
| Internal pricing & renewal review (3-year all-in scope) | 2027-01-12 | Confirmed 3-year TCO ($38,400) & 3% renewal cap | CFO / Purchasing Director |
| Leadership Go / No-Go decision meeting | 2027-01-14 | Prior to board packet cutoff | Assistant Superintendent |
| Board of Education approval (informational + vote) | 2027-03-15 | Meets board packet cutoff (Mar 5, 2027) | Superintendent & Sponsor |
| Legacy vendor non-renewal written notice deadline | 2027-05-01 | Leaves 6-week buffer after March 15 board vote | Purchasing Director |

## 11. Handling Free Trials, Extensions, and Vendor Deadlines

- **Controlled the clock:** Northstar initially offered a 10% "December 31 year-end discount" requiring signature before our January technical debrief. Oak Ridge declined the artificial deadline and requested a written **no-cost pilot extension** through March 31, 2027 so the district could complete internal pricing review and regular Board calendar steps without rushing. Vendor agreed in writing on December 11, 2026 and honored the same multi-year pricing through April 15, 2027.
- **Counted the whole term:** Total 3-year all-in value is $38,400 ($12,800/year for 850 student seats including onboarding and PD). While below the district's $50,000 formal RFP threshold, the district obtained 3 written quotes per policy and scheduled a full Board of Education consent vote on March 15, 2027.

## 12. Exit Criteria and Post-Pilot Data Deletion (Prepared for Both Outcomes)

Because the district reached **Conditional Go**, pilot data remains under the active NDPA during contract finalization. If either condition below is not met by February 19, 2027, Oak Ridge will execute the pre-agreed No-Go closeout:

1. **Export pilot findings and district data:** Download full CSV/JSON pilot usage archive by February 24, 2027.
2. **Disable integrations and SSO:** Revoke SAML app and OneRoster API credentials on February 26, 2027.
3. **Request certified data deletion:** Issue formal deletion notice under NDPA Section 7; collect written Certificate of Deletion within 30 days (by March 28, 2027).
4. **Archive the evaluation record:** Store rubric, capability matrix, privacy checklist, pilot metrics, and final decision memo in the District Procurement Archive folder `2026-27-MS-Math`.

## 13. Go / No-Go Decision Table

| Decision Gate | Status | Supporting Evidence | Sign-Off Role |
| :--- | :--- | :--- | :--- |
| **1. Deal-breaker privacy, DPA, and security gate** | **Met** | Executed SDPC NDPA (Oct 14, 2026), SOC 2 Type II verified, AI Chat Tutor locked OFF | Data Privacy Officer |
| **2. Core success metrics met against baseline** | **Met** | 79% student weekly completion (target >= 75%), 86% teacher ease rating (target >= 80%), 14-hour ticket average | Director of Instructional Technology |
| **3. Scripted acceptance tests passed** | **Conditional** | 4 of 5 passed fully (AT-01, AT-03, AT-04, AT-05); AT-02 Conditional pass awaiting v4.3 Vietnamese term fix | Systems Integration & Multilingual Leads |
| **4. Accessibility and language access verified** | **Conditional** | WCAG 2.1 AA keyboard/screen reader passed; Spanish passed; 2 Vietnamese terms patched in v4.3 | Special Education & Multilingual Lead |
| **5. Full-term TCO, SKU parity, and renewal cap acceptable** | **Met** | 3-year all-in quote $38,400 ($12,800/yr), exact SKU match across years, written 3% annual renewal cap | CFO / Purchasing Director |
| **6. Procurement and board timeline aligned** | **Met** | 3 quotes documented; March 15, 2027 board agenda reserved; 6-week buffer before May 1 legacy notice deadline | Purchasing Director & Sponsor |

**Final Decision:** `[ ] GO` | `[x] CONDITIONAL GO (Conditions documented below with deadline)` | `[ ] NO-GO`

**Conditions and next actions:**
1. **Condition 1 (AT-02 fix verification):** Vendor deploys MapleMath v4.3 correcting the 2 Vietnamese geometry terms and district Multilingual Services Lead verifies live by **February 19, 2027**.
2. **Condition 2 (AI addendum wording):** Final order form explicitly states that the optional AI Chat Tutor module remains disabled and excluded from scope unless separately approved via the district's Two-Contract AI verification process (verified by Data Privacy Officer by **February 19, 2027**).

## 14. Communication Plan

| Audience | What to Communicate | Channel | Timing | Owner Role |
| :--- | :--- | :--- | :--- | :--- |
| **Pilot teachers and principals** | Thank-you note, summary of pilot survey results, and board vote date | Email + brief department update | Jan 19, 2027 | Director of Instructional Technology |
| **Families and guardians** | Update on approved math practice tool and link to public approved-software privacy listing | District newsletter (English, Spanish, Vietnamese) | After March 15 board approval | Communications Director |
| **Cabinet / leadership** | Final recommendation memo (pilot data, conditions, 3-year TCO, 3% renewal cap) | Executive memo | Feb 22, 2027 | Assistant Superintendent |
| **Board of Education** | Problem of practice, Oak Ridge pilot results, NDPA privacy clearance, $38,400 3-year cost, recommendation | Board packet & 5-minute slide summary | March 5 packet / March 15 vote | Assistant Superintendent & Pilot Owner |
| **Vendors (Northstar & legacy vendor)** | Conditional award notice with Feb 19 verification deadline to Northstar; formal non-renewal notice to legacy vendor after board vote | Written notice from Purchasing | Jan 20, 2027 / March 22, 2027 | Purchasing Director |

---

**Ready to build your own district's pilot plan?** Start with the blank editable [Pilot Plan Template (Word .docx)](../downloads/word/pilot-plan-template.docx), [PDF](../downloads/pdf/pilot-plan-template.pdf), or [view the blank template online](pilot-plan-template.md).
