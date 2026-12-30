#!/usr/bin/env node
/**
 * Generates the State Student Data Privacy Alignment section from data/states-privacy.json:
 *   - docs/states/index.md (tile grid map of 51 jurisdictions, summary counts, sortable table)
 *   - docs/states/<code-lower>.md (51 individual jurisdiction pages: al.md .. wy.md, dc.md)
 *   - docs/states/VERIFICATION.md (full verification ledger for all 51 jurisdictions)
 *
 * Run standalone: node tools/build-states.mjs
 * Also imported and invoked by tools/build-site.mjs.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

/**
 * 11-column by 8-row U.S. tile grid coordinates for all 50 states plus DC.
 * Format: [code, col (1..11), row (1..8)]
 */
const TILE_GRID_POSITIONS = [
  ["AK", 1, 1], ["ME", 11, 1],
  ["WI", 6, 2], ["VT", 10, 2], ["NH", 11, 2],
  ["WA", 1, 3], ["ID", 2, 3], ["MT", 3, 3], ["ND", 4, 3], ["MN", 5, 3],
  ["IL", 6, 3], ["MI", 7, 3], ["NY", 9, 3], ["MA", 10, 3], ["RI", 11, 3],
  ["OR", 1, 4], ["NV", 2, 4], ["WY", 3, 4], ["SD", 4, 4], ["IA", 5, 4],
  ["IN", 6, 4], ["OH", 7, 4], ["PA", 8, 4], ["NJ", 9, 4], ["CT", 10, 4],
  ["CA", 1, 5], ["UT", 2, 5], ["CO", 3, 5], ["NE", 4, 5], ["MO", 5, 5],
  ["KY", 6, 5], ["WV", 7, 5], ["VA", 8, 5], ["MD", 9, 5], ["DE", 10, 5],
  ["AZ", 2, 6], ["NM", 3, 6], ["KS", 4, 6], ["AR", 5, 6], ["TN", 6, 6],
  ["NC", 7, 6], ["SC", 8, 6], ["DC", 9, 6],
  ["OK", 4, 7], ["LA", 5, 7], ["MS", 6, 7], ["AL", 7, 7], ["GA", 8, 7],
  ["HI", 1, 8], ["TX", 4, 8], ["FL", 9, 8]
];

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/'/g, "&#39;");
}

function cleanText(str) {
  return String(str ?? "")
    .replace(/\s*[\u2014]\s*/g, ": ")
    .replace(/[\u2013]/g, "-")
    .replace(/\r?\n+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanCell(str) {
  return cleanText(str).replace(/\|/g, "\\|");
}

function categoryMeta(category) {
  if (category === "specific_vendor_law") {
    return {
      tileCls: "state-tile--specific",
      badgeCls: "state-badge--specific",
      shortTileLabel: "Law",
      label: "Specific student privacy law for vendors"
    };
  }
  if (category === "limited_or_related") {
    return {
      tileCls: "state-tile--limited",
      badgeCls: "state-badge--limited",
      shortTileLabel: "Limited",
      label: "Limited or related law only"
    };
  }
  return {
    tileCls: "state-tile--none",
    badgeCls: "state-badge--none",
    shortTileLabel: "Federal",
    label: "No specific vendor law found"
  };
}

function verificationBadgeClass(status) {
  if (status === "Verified at official source") return "state-badge--verified";
  if (status === "Found only in secondary source") return "state-badge--secondary";
  return "state-badge--unverified";
}

function renderTileGridHtml(statesByCode, counts) {
  const tiles = [];
  for (const [code, col, row] of TILE_GRID_POSITIONS) {
    const s = statesByCode.get(code);
    if (!s) continue;
    const meta = categoryMeta(s.category);
    const primaryLaw = s.laws && s.laws.length > 0 ? s.laws[0].name : "No specific state vendor law found (federal laws apply)";
    const title = `${s.name} (${code}): ${meta.label} (${primaryLaw})`;
    tiles.push(
      `  <a class="state-tile ${meta.tileCls}" href="${code.toLowerCase()}.html" style="grid-column:${col};grid-row:${row}" title="${escapeAttr(title)}" aria-label="${escapeAttr(title)}"><span class="state-tile-code">${escapeHtml(code)}</span><span class="state-tile-count">${escapeHtml(meta.shortTileLabel)}</span></a>`
    );
  }

  return `<div class="state-map-block">
<div class="state-map-legend" aria-label="State student privacy law status legend">
  <span class="state-legend-item"><span class="state-legend-swatch state-tile--specific" aria-hidden="true"></span>Specific student privacy law for vendors (${counts.specific})</span>
  <span class="state-legend-item"><span class="state-legend-swatch state-tile--limited" aria-hidden="true"></span>Limited or related student data law only (${counts.limited})</span>
  <span class="state-legend-item"><span class="state-legend-swatch state-tile--none" aria-hidden="true"></span>No specific vendor law found (${counts.none})</span>
</div>
<div class="state-tile-scroll" role="region" aria-label="Interactive tile grid map of all 50 states and DC" tabindex="0">
<div class="state-tile-grid">
${tiles.join("\n")}
</div>
</div>
<p class="state-map-caption">Select any jurisdiction tile to view its student data privacy law summary, vendor obligations, contract requirements, district checklist additions, and official source links.</p>
</div>`;
}

function generateStatesIndexMd(data) {
  const states = [...data.states].sort((a, b) => a.name.localeCompare(b.name));
  const statesByCode = new Map(states.map((s) => [s.code, s]));

  const counts = {
    total: states.length,
    specific: 0,
    limited: 0,
    none: 0,
    verifiedOfficial: 0,
    secondaryOnly: 0,
    unverified: 0
  };

  for (const s of states) {
    if (s.category === "specific_vendor_law") counts.specific++;
    else if (s.category === "limited_or_related") counts.limited++;
    else counts.none++;

    if (s.verification_status === "Verified at official source") counts.verifiedOfficial++;
    else if (s.verification_status === "Found only in secondary source") counts.secondaryOnly++;
    else counts.unverified++;
  }

  const tileGridHtml = renderTileGridHtml(statesByCode, counts);

  const rows = states.map((s) => {
    const meta = categoryMeta(s.category);
    const slug = `${s.code.toLowerCase()}.md`;
    const stateLink = `[${cleanCell(s.name)} (${s.code})](${slug})`;
    const lawNames =
      Array.isArray(s.laws) && s.laws.length > 0
        ? s.laws
            .map((l) => (l.citation ? `${cleanCell(l.name)} (${cleanCell(l.citation)})` : cleanCell(l.name)))
            .join("; ")
        : "No state-specific vendor law found (FERPA, COPPA, PPRA apply)";
    return `| ${stateLink} | ${cleanCell(meta.label)} | ${lawNames} | ${cleanCell(s.verification_status)} |`;
  });

  return `# State Student Data Privacy Alignment (50 States and DC)

Every K-12 edtech vendor evaluation must satisfy both federal student privacy law (FERPA, COPPA, and PPRA) and applicable state student data privacy statutes. Select your jurisdiction below to see the specific state laws governing edtech vendors, operators, or district contracts, what to add to the [Data Privacy Checklist](../data-privacy-checklist.md), and links to official statutory sources.

> **Not legal advice:** State statutes change during legislative sessions and often have companion regulations or state education agency rules. Confirm current requirements and contract language with your district's legal counsel before executing any Data Privacy Agreement (DPA).

## National Summary (${counts.total} Jurisdictions)

| Coverage Category | Count | Meaning for District Evaluation |
| :--- | :---: | :--- |
| **Specific student privacy law for vendors** | **${counts.specific}** | State statute directly regulates K-12 edtech operators/vendors (for example SOPIPA-style restrictions, mandatory vendor contract/DPA clauses, or vendor breach duties). |
| **Limited or related student data law only** | **${counts.limited}** | State law addresses district student data governance, agency safeguards, or narrow contract/privacy provisions without a broad operator/vendor statute. |
| **No specific vendor law found** | **${counts.none}** | No state-specific student data privacy law for edtech vendors was found as of ${cleanText(data.date_checked)}. Federal FERPA, COPPA, and PPRA still apply, and districts should still require a signed DPA. |
| **Verification status** | **${counts.verifiedOfficial} official / ${counts.secondaryOnly} secondary / ${counts.unverified} unverified** | See the complete audit log in [VERIFICATION.md](VERIFICATION.md). Date checked: **${cleanText(data.date_checked)}**. |

## Jurisdiction Map (50 States and DC)

${tileGridHtml}

## All 50 States and DC Directory

Select any column header to sort the directory, or select a jurisdiction to open its full alignment page.

<div class="states-directory-wrap" data-sortable-table="true">

| Jurisdiction | Status | Primary Student Privacy Law(s) | Verification Status |
| :--- | :--- | :--- | :--- |
${rows.join("\n")}

</div>

## Auditability and Maintenance

- **Single auditable dataset:** Every page in this section is generated from \`data/states-privacy.json\` by \`tools/build-states.mjs\`.
- **Verification log:** Review [VERIFICATION.md](VERIFICATION.md) for the complete source ledger, URL status, and any items requiring local legal verification.
- **Core checklist:** Pair your state page with the [Data Privacy Checklist](../data-privacy-checklist.md), the [Short Vendor Privacy Questionnaire](../../templates/vendor-privacy-questionnaire.md), and the [DPA Term Checklist CSV](../../templates/dpa-term-checklist.csv) ([Excel .xlsx](../../downloads/excel/dpa-term-checklist.xlsx)).
- **Companion reference:** For monthly archive snapshots and side-by-side state comparisons of state K-12 policy, see the [50-state K-12 research dashboard](https://showmerob.com/research/), especially the K-12 Interoperability topic (28 states) and the K-12 Cybersecurity Floor topic (5 states) in the December 2026 archive.
`;
}

function generateStatePageMd(s) {
  const meta = categoryMeta(s.category);
  const verCls = verificationBadgeClass(s.verification_status);

  let lawSection = "";
  if (Array.isArray(s.laws) && s.laws.length > 0) {
    const blocks = s.laws.map((l) => {
      const yearPart = l.year_enacted ? ` (enacted ${cleanText(l.year_enacted)})` : "";
      const citationPart = l.citation ? `**Citation:** \`${cleanText(l.citation)}\`${yearPart}` : (l.year_enacted ? `**Year enacted:** ${cleanText(l.year_enacted)}` : "");
      const srcLine = l.official_url
        ? `- **Official source:** [${cleanText(l.official_source_label || l.name)}](${l.official_url})`
        : `- **Source note:** Official statute link not verified directly; see Sources below.`;
      return `### ${cleanText(l.name)}

${citationPart ? `- ${citationPart}\n` : ""}- **Summary:** ${cleanText(l.summary)}
${srcLine}`;
    });
    lawSection = blocks.join("\n\n");
  } else {
    lawSection = `No state-specific student data privacy law for vendors found. Federal FERPA, COPPA and PPRA still apply.

Districts in ${cleanText(s.name)} should still require every vendor to sign a district Data Privacy Agreement (such as the SDPC National Data Privacy Agreement) and pass the full [Data Privacy Checklist](../data-privacy-checklist.md) before any student data moves.`;
  }

  const obligationsBlock =
    Array.isArray(s.vendor_obligations) && s.vendor_obligations.length > 0
      ? s.vendor_obligations.map((o) => `- ${cleanText(o)}`).join("\n")
      : "- No state-specific statutory vendor obligations found beyond federal FERPA, COPPA, and PPRA. Enforce core privacy obligations (no sale, no targeted advertising, security, deletion, and breach notification) through your district DPA.";

  const checklistBlock =
    Array.isArray(s.district_checklist_additions) && s.district_checklist_additions.length > 0
      ? s.district_checklist_additions.map((item) => `- [ ] ${cleanText(item)}`).join("\n")
      : `- [ ] Complete the core [Data Privacy Checklist](../data-privacy-checklist.md) covering FERPA, COPPA, and PPRA.\n- [ ] Require a signed Data Privacy Agreement before any student data is transferred.`;

  const otherLawsSection = s.other_related_laws_note
    ? `\n## Other Related State Laws (Separate from Student Privacy)\n\n> **Note:** The laws noted below are general state laws (such as general data breach notification or consumer privacy statutes), not K-12 student privacy statutes. They are listed separately for awareness and should not be treated as a substitute for a student-specific DPA.\n\n${cleanText(s.other_related_laws_note)}\n`
    : "";

  const sourcesBlock =
    Array.isArray(s.sources) && s.sources.length > 0
      ? s.sources
          .map((src) => {
            const tag = src.type === "official" ? "Official source" : "Secondary reference";
            return `- [${cleanText(src.label)}](${src.url}) (${tag})`;
          })
          .join("\n")
      : "- Federal baseline references: see [Sources and Attribution](../sources.md).";

  const unverifiedSection =
    Array.isArray(s.unverified_notes) && s.unverified_notes.length > 0
      ? `\n## Items Needing Local Verification\n\n> **Important:** The following details could not be fully verified at an official state source on ${cleanText(s.date_checked)}. Confirm directly with state officials or district legal counsel.\n\n${s.unverified_notes.map((n) => `- ${cleanText(n)}`).join("\n")}\n`
      : "";

  return `# ${cleanText(s.name)} (${s.code}): Student Data Privacy Alignment

<div class="state-badges" aria-label="Jurisdiction privacy status badges">
  <span class="state-badge ${meta.badgeCls}">${escapeHtml(meta.label)}</span>
  <span class="state-badge ${verCls}">${escapeHtml(s.verification_status)}</span>
  <span class="state-badge state-badge--muted">Checked: ${escapeHtml(s.date_checked)}</span>
</div>

> **Reference page for your state:** This page shows how this kit connects to your state's standards and laws. The editable district templates are the same for every state. Start with [Start here in 15 minutes](../../start-here.md) or download the [Starter Word Kit (.zip)](../../downloads/edtech-vendor-evaluation-kit-starter-word-kit.zip), then use this page to add your state's specific requirements.

[Back to all 50 states and DC](index.md) | [Data Privacy Checklist](../data-privacy-checklist.md) | [Verification Log](VERIFICATION.md)

> **Not legal advice:** This summary is for district operational planning and vendor screening. Confirm current statutory text, agency rules, and contract language with your district's legal counsel.

## Applicable State Law(s)

${lawSection}

## Who Is Covered

${cleanText(s.covered_entities || "No state-specific vendor coverage statute found. Federal FERPA covers educational agencies and institutions receiving federal funds (and school officials acting under their direct control); COPPA covers operators of child-directed online services; PPRA covers applicable surveys and student privacy rights.")}

## Key Vendor Obligations Stated in Law

${obligationsBlock}

## Contract and Agreement Requirements

${cleanText(s.contract_requirements || "No state-specific vendor contract statute found. Require the district's Data Privacy Agreement (or the SDPC National Data Privacy Agreement) before sharing any student data.")}

## What to Add to Your District Checklist for ${cleanText(s.name)}

${checklistBlock}
${otherLawsSection}
## Sources and Verification

- **Date checked:** ${cleanText(s.date_checked)}
- **Verification status:** ${cleanText(s.verification_status)}

${sourcesBlock}
${unverifiedSection}
---

[Back to all 50 states and DC](index.md) | [State Verification Log](VERIFICATION.md) | [Core Data Privacy Checklist](../data-privacy-checklist.md)
`;
}

function generateVerificationMd(data) {
  const states = [...data.states].sort((a, b) => a.name.localeCompare(b.name));

  const noSpecificList = states.filter((s) => s.category === "no_specific_law");
  const secondaryOrUnverified = states.filter((s) => s.verification_status !== "Verified at official source");
  const withNotes = states.filter((s) => Array.isArray(s.unverified_notes) && s.unverified_notes.length > 0);

  const tableRows = states.map((s) => {
    const meta = categoryMeta(s.category);
    const link = `[${cleanCell(s.name)} (${s.code})](${s.code.toLowerCase()}.md)`;
    const srcLinks =
      Array.isArray(s.sources) && s.sources.length > 0
        ? s.sources.map((src) => `[${cleanCell(src.label)}](${src.url}) (${src.type})`).join("; ")
        : "Federal baseline only";
    const notes =
      Array.isArray(s.unverified_notes) && s.unverified_notes.length > 0
        ? s.unverified_notes.map(cleanCell).join("; ")
        : "None";
    return `| ${link} | ${cleanCell(meta.label)} | ${cleanCell(s.verification_status)} | ${srcLinks} | ${notes} |`;
  });

  const noLawBlock =
    noSpecificList.length > 0
      ? noSpecificList.map((s) => `- [${cleanText(s.name)} (${s.code})](${s.code.toLowerCase()}.md)`).join("\n")
      : "- None";

  const unverifiedBlock =
    secondaryOrUnverified.length > 0 || withNotes.length > 0
      ? states
          .filter(
            (s) =>
              s.verification_status !== "Verified at official source" ||
              (Array.isArray(s.unverified_notes) && s.unverified_notes.length > 0)
          )
          .map((s) => {
            const notesStr =
              Array.isArray(s.unverified_notes) && s.unverified_notes.length > 0
                ? s.unverified_notes.map(cleanText).join(" ")
                : "Relies on secondary tracker; verify directly at state legislature portal.";
            return `- **[${cleanText(s.name)} (${s.code})](${s.code.toLowerCase()}.md)** (${cleanText(s.verification_status)}): ${notesStr}`;
          })
          .join("\n")
      : "- All 51 jurisdictions verified at official sources with no open unverified notes.";

  return `# State Student Data Privacy Verification Log

This audit log records the verification status, source links, and any open verification items for all **${states.length} jurisdictions** (50 U.S. states plus the District of Columbia) in \`data/states-privacy.json\`.

- **Date checked:** ${cleanText(data.date_checked)}
- **Dataset:** \`data/states-privacy.json\`
- **Generator:** \`tools/build-states.mjs\`

> **Important:** Statutory citations and state education agency URLs were verified directly where available. Where an official state legislature site blocked automated checks or could not be independently confirmed, the jurisdiction is transparently flagged below rather than guessed.

## Jurisdictions with No Specific Student Data Privacy Law for Vendors Found (${noSpecificList.length})

${noLawBlock}

## Items Flagged Secondary or Requiring Local Verification

${unverifiedBlock}

## Complete 51-Jurisdiction Verification Ledger

| Jurisdiction | Status | Verification | Sources | Unverified / Open Notes |
| :--- | :--- | :--- | :--- | :--- |
${tableRows.join("\n")}

---

[Back to State Privacy Alignment Index](index.md) | [Sources and Attribution](../sources.md)
`;
}

export function buildStates() {
  const dataPath = path.join(ROOT, "data", "states-privacy.json");
  const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  if (!Array.isArray(data.states) || data.states.length !== 51) {
    throw new Error(`Expected exactly 51 jurisdictions in data/states-privacy.json, found ${data.states?.length}`);
  }

  const statesDir = path.join(ROOT, "docs", "states");
  fs.mkdirSync(statesDir, { recursive: true });

  const generated = [];

  // 1. docs/states/index.md
  const indexPath = "docs/states/index.md";
  fs.writeFileSync(path.join(ROOT, indexPath), generateStatesIndexMd(data), "utf8");
  generated.push(indexPath);

  // 2. docs/states/VERIFICATION.md
  const verPath = "docs/states/VERIFICATION.md";
  fs.writeFileSync(path.join(ROOT, verPath), generateVerificationMd(data), "utf8");
  generated.push(verPath);

  // 3. 51 per-jurisdiction pages
  const sorted = [...data.states].sort((a, b) => a.code.localeCompare(b.code));
  for (const s of sorted) {
    const fileRel = `docs/states/${s.code.toLowerCase()}.md`;
    fs.writeFileSync(path.join(ROOT, fileRel), generateStatePageMd(s), "utf8");
    generated.push(fileRel);
  }

  return generated;
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  try {
    const files = buildStates();
    console.log(`Generated ${files.length} files in docs/states/ (index, VERIFICATION, and 51 jurisdiction pages).`);
  } catch (err) {
    console.error("Failed to build state privacy pages:", err);
    process.exit(1);
  }
}
