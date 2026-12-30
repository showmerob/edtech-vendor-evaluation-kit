#!/usr/bin/env node
/**
 * Static site and printables generator for the Edtech Vendor Evaluation Kit.
 * Run from the repository root: node tools/build-site.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Marked } from "marked";
import { buildStates } from "./build-states.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const KIT_NAME = "Edtech Vendor Evaluation Kit";

const JOURNEY_STEPS = [
  { num: 1, label: "Need & intake" },
  { num: 2, label: "Privacy & policy gate" },
  { num: 3, label: "Rubric & matrix" },
  { num: 4, label: "Live demos" },
  { num: 5, label: "Structured pilot" },
  { num: 6, label: "Decision & board" },
  { num: 7, label: "Ongoing review" }
];

const JOURNEY_MAP = {
  "start-here.md": { steps: [1, 2, 3], pill: "Start Here (15 Min)", tone: "primary" },
  "docs/evaluation-process.md": { steps: [1, 2, 3, 4, 5, 6, 7], pill: "Stages 1 to 7", tone: "primary" },
  "docs/index.md": { steps: [1, 2, 3], pill: "Kit Hub", tone: "primary" },
  "docs/vendor-evaluation-rubric.md": { steps: [1, 3, 4, 6], pill: "Stages 1, 3, 4 & 6", tone: "guidelines" },
  "docs/data-privacy-checklist.md": { steps: [2], pill: "Stage 2 of 7", tone: "adoption" },
  "docs/two-contract-ai-verification.md": { steps: [2, 3], pill: "Stages 2 & 3: AI Privacy", tone: "adoption" },
  "docs/essa-evidence-of-effectiveness.md": { steps: [3, 5, 6], pill: "Stages 3, 5 & 6: Evidence", tone: "standards" },
  "docs/states/index.md": { steps: [2], pill: "Stage 2: State Law", tone: "kansas" },
  "docs/states/VERIFICATION.md": { steps: [2], pill: "Audit Log", tone: "kansas" },
  "docs/pilot-plan-template.md": { steps: [5, 6], pill: "Stages 5 & 6 of 7", tone: "standards" },
  "docs/sample-pilot-plan.md": { steps: [5, 6], pill: "Completed Sample", tone: "standards" },
  "templates/vendor-privacy-questionnaire.md": { steps: [2], pill: "Stage 2 Template", tone: "adoption" },
  "CUSTOMIZE.md": { steps: [1, 7], pill: "Customize & Review", tone: "primary" }
};

const CORE_DOWNLOAD_MAP = {
  "docs/vendor-evaluation-rubric.md": { slug: "vendor-evaluation-rubric", label: "Scored Vendor Evaluation Rubric" },
  "docs/data-privacy-checklist.md": { slug: "data-privacy-checklist", label: "Edtech Data Privacy Checklist" },
  "docs/pilot-plan-template.md": { slug: "pilot-plan-template", label: "Edtech Pilot Plan Template" },
  "docs/evaluation-process.md": { slug: "evaluation-process", label: "Step-by-Step Evaluation Process" },
  "docs/essa-evidence-of-effectiveness.md": { slug: "essa-evidence-of-effectiveness", label: "ESSA Evidence of Effectiveness Module" },
  "docs/two-contract-ai-verification.md": { slug: "two-contract-ai-verification", label: "Two-Contract AI Verification Guide" },
  "templates/vendor-privacy-questionnaire.md": { slug: "vendor-privacy-questionnaire", label: "Short Vendor Privacy Questionnaire" }
};

const WIDE_PAGES = new Set([
  "start-here.md",
  "docs/vendor-evaluation-rubric.md",
  "docs/data-privacy-checklist.md",
  "docs/two-contract-ai-verification.md",
  "docs/essa-evidence-of-effectiveness.md",
  "docs/pilot-plan-template.md",
  "docs/sample-pilot-plan.md",
  "docs/sources.md",
  "docs/states/index.md",
  "docs/states/VERIFICATION.md"
]);

const PRINTABLE_MAP = {
  "start-here.md": {
    base: "getting-started-checklist",
    label: "Getting Started Checklist One-Pager",
    summary: "Print or share a one-page 5-step adoption checklist covering picking your first document, downloading and editing in Word or Google Docs, checking your state reference page, stakeholder and legal review, and annual review."
  },
  "docs/vendor-evaluation-rubric.md": {
    base: "rubric-score-sheet",
    label: "Rubric Score Sheet One-Pager",
    summary: "Print or download a one-page reference with the Step 1 deal-breaker gate, 0 to 5 evidence scale, locked criteria weights, and 4-vendor scoring grid."
  },
  "docs/data-privacy-checklist.md": {
    base: "privacy-checklist-one-pager",
    label: "Data Privacy Checklist One-Pager",
    summary: "Print or download a one-page desk checklist covering FERPA, COPPA, PPRA, state law verification, required DPA clauses, security, AI defaults, and exit terms."
  },
  "docs/two-contract-ai-verification.md": {
    base: "two-contract-ai-verification-checklist",
    label: "Two-Contract AI Verification Checklist",
    summary: "Print or download a one-page desk checklist covering Contract 1 (district DPA), Contract 2 (upstream AI provider enterprise/API, ZDR, and abuse logs), field disclosure, and PII Minimization Tiers A, B, and C."
  },
  "docs/essa-evidence-of-effectiveness.md": {
    base: "essa-evidence-review-checklist",
    label: "ESSA Evidence Review Checklist",
    summary: "Print or download a one-page review sheet summarizing ESSA Tiers 1 to 4, the 8-point district evidence verification checklist, and the Evidence x Privacy x TCO decision matrix."
  },
  "docs/pilot-plan-template.md": {
    base: "pilot-plan-one-pager",
    label: "Pilot Plan One-Pager",
    summary: "Print or download a one-page pilot summary with DPA-first entry criteria, pre-pilot baseline metrics, acceptance test tracking, and Go / No-Go sign-off."
  }
};

const CALLOUT_ICONS = {
  "callout-note": '<svg class="callout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
  "callout-warning": '<svg class="callout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  "callout-attribution": '<svg class="callout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>'
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Google Drive copies of the editable templates (data/google-drive-copies.json).
// Each entry maps a template slug to the native Google Doc or Sheet that backs its
// "Make a Google Docs copy" or "Make a Google Sheets copy" link.
const GOOGLE_DRIVE_COPIES = (() => {
  const file = path.join(ROOT, "data", "google-drive-copies.json");
  if (!fs.existsSync(file)) return { docs: {}, sheets: {} };
  return JSON.parse(fs.readFileSync(file, "utf8"));
})();

function googleDocsCopyButton(slug) {
  const entry = GOOGLE_DRIVE_COPIES.docs && GOOGLE_DRIVE_COPIES.docs[slug];
  if (!entry || !entry.id) return "";
  const href = "https://docs.google.com/document/d/" + entry.id + "/copy";
  return '<a class="btn btn-secondary" href="' + escapeAttr(href) + '" target="_blank" rel="noopener">Make a Google Docs copy</a>';
}

function appendGoogleSheetsCopyLinks(html, mdRelPath) {
  // On the Start Here page, add a "Make a Google Sheets copy" link after each
  // spreadsheet's Excel download link. Other pages keep their Excel links as they are.
  if (mdRelPath !== "start-here.md") return html;
  const sheets = GOOGLE_DRIVE_COPIES.sheets || {};
  return html.replace(/<a\s+href="([^"]*downloads\/excel\/([a-z0-9-]+)\.xlsx)"[^>]*>[\s\S]*?<\/a>/gi, (match, _href, slug) => {
    const entry = sheets[slug];
    if (!entry || !entry.id) return match;
    const href = "https://docs.google.com/spreadsheets/d/" + entry.id + "/copy";
    return match + ' | <a href="' + escapeAttr(href) + '" target="_blank" rel="noopener">Make a Google Sheets copy</a>';
  });
}

function appendGoogleDocsCopyLinks(html, mdRelPath) {
  // On the Start Here page, add a one-click Google Docs copy beside each mapped Word template.
  if (mdRelPath !== "start-here.md") return html;
  const docs = GOOGLE_DRIVE_COPIES.docs || {};
  let featured = false;
  let featuredLink = "";
  let featuredOffset = -1;
  const updated = html.replace(/<strong><a href="downloads\/word\/([a-z0-9-]+)\.docx">[^<]*<\/a><\/strong>|<a href="downloads\/word\/([a-z0-9-]+)\.docx">[^<]*<\/a>/gi, (match, boldSlug, plainSlug, offset) => {
    const slug = boldSlug || plainSlug;
    const entry = docs[slug];
    if (!entry || !entry.id) return match;
    const label = "Make a Google Docs copy of " + (entry.title || slug);
    const href = "https://docs.google.com/document/d/" + entry.id + "/copy";
    const common = ' href="' + escapeAttr(href) + '" target="_blank" rel="noopener" aria-label="' + escapeAttr(label) + '">Make a Google Docs copy</a>';
    if (!featured) {
      featured = true;
      featuredLink = '<a class="btn btn-secondary"' + common;
      featuredOffset = offset + match.length;
      return match;
    }
    return match + ' | <a' + common;
  });
  if (featuredLink) {
    const endOfItem = updated.indexOf("</li>", featuredOffset);
    if (endOfItem !== -1) {
      const insertAt = endOfItem + "</li>".length;
      return updated.slice(0, insertAt) + "<li>" + featuredLink + "</li>" + updated.slice(insertAt);
    }
    return updated.slice(0, featuredOffset) + " " + featuredLink + updated.slice(featuredOffset);
  }
  return updated;
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/'/g, "&#39;");
}

function stripHtml(html) {
  return String(html)
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

function slugify(text) {
  const base = stripHtml(text)
    .toLowerCase()
    .replace(/\{\{|\}\}/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base || "section";
}

function toPosix(p) {
  return p.split(path.sep).join("/");
}

function fileExists(relPath) {
  return fs.existsSync(path.join(ROOT, ...relPath.split("/")));
}

function relHref(fromHtmlPath, targetPath) {
  const fromDir = path.posix.dirname(fromHtmlPath);
  const rel = path.posix.relative(fromDir, targetPath);
  return rel || path.posix.basename(targetPath);
}

/* ============================================================================
 * PRINT-READY ONE-PAGER GENERATORS (printables/*.html)
 * ========================================================================== */

const PRINTABLE_BASE_CSS = `
    * { box-sizing: border-box; margin: 0; padding: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    @page { size: letter portrait; margin: 0.35in; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      font-size: 9.6pt;
      line-height: 1.28;
      color: #0F172A;
      background: #E2E8F0;
    }
    @media screen {
      body { min-height: 100vh; display: flex; justify-content: center; align-items: flex-start; padding: 20px 14px; }
      .page { width: 8.5in; min-height: 11in; background: #FFFFFF; padding: 0.35in; display: flex; flex-direction: column; box-shadow: 0 12px 32px rgba(15, 23, 42, 0.16); border-radius: 6px; }
    }
    @media print {
      html, body { background: #FFFFFF !important; color: #0F172A !important; overflow: visible !important; }
      .page { width: 100%; min-height: 10.1in; padding: 0; display: flex; flex-direction: column; box-shadow: none; border-radius: 0; }
      .no-print, .skip-link, nav, button { display: none !important; }
      h1, h2, h3, h4, .panel-head { break-after: avoid; page-break-after: avoid; }
      .card, .callout, .note, .role-card, .checklist, .panel, .strip, .card-header, .card-footer, blockquote, pre, figure, .mermaid { break-inside: avoid; page-break-inside: avoid; }
      .table-wrap { overflow: visible !important; }
      table { width: 100%; border-collapse: collapse; }
      thead { display: table-header-group; }
      tr, td, th { break-inside: avoid; page-break-inside: avoid; }
    }
    .card-header {
      background: var(--accent, #1E3A5F);
      color: #FFFFFF;
      border-radius: 10px 10px 0 0;
      padding: 11px 15px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
    }
    .badge {
      display: inline-block;
      background: #FFFFFF;
      color: var(--accent, #1E3A5F);
      font-size: 7.8pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      padding: 2px 8px;
      border-radius: 999px;
      margin-bottom: 4px;
    }
    h1 { font-size: 16.5pt; font-weight: 800; line-height: 1.12; color: #FFFFFF; }
    .meta { font-size: 8.2pt; color: rgba(255,255,255,0.92); margin-top: 3px; }
    .tagline-box {
      background: rgba(15, 23, 42, 0.25);
      border: 1.5px solid rgba(255,255,255,0.35);
      border-radius: 8px;
      padding: 7px 10px;
      width: 2.45in;
      flex-shrink: 0;
      font-size: 8.6pt;
      line-height: 1.25;
      color: #FFFFFF;
    }
    .stripe { height: 5px; background: var(--accent-border, #BDD3E8); margin-bottom: 9px; border-radius: 0 0 4px 4px; }
    main { flex: 1; display: flex; flex-direction: column; gap: 8px; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .panel {
      border: 1.4px solid #CBD5E1;
      border-top: 3.5px solid var(--panel-accent, var(--accent, #1E3A5F));
      border-radius: 7px;
      padding: 8px 10px;
      background: #FFFFFF;
    }
    .panel--tint { background: var(--accent-bg, #F0F5FA); border-color: var(--accent-border, #BDD3E8); }
    .panel--amber { background: #FFF7ED; border-color: #FED7AA; --panel-accent: #9A3412; }
    .panel--green { background: #F0FDF4; border-color: #BBF7D0; --panel-accent: #166534; }
    .panel--plum { background: #F5F3FF; border-color: #DDD6FE; --panel-accent: #6D28D9; }
    .panel-head {
      font-size: 9.2pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.03em;
      color: var(--panel-accent, var(--accent, #1E3A5F));
      margin-bottom: 5px;
    }
    ul.list, ol.list { padding-left: 15px; display: flex; flex-direction: column; gap: 3.5px; font-size: 8.9pt; }
    table.mini { width: 100%; border-collapse: collapse; font-size: 8.4pt; }
    table.mini th, table.mini td { border: 1px solid #CBD5E1; padding: 3.5px 5px; text-align: left; vertical-align: top; }
    table.mini th { background: #F1F5F9; font-weight: 700; color: #0F172A; }
    table.mini td.num, table.mini th.num { text-align: center; }
    .strip {
      border-radius: 7px;
      padding: 7px 10px;
      border: 1.4px solid #CBD5E1;
      background: #F8FAFC;
      font-size: 8.6pt;
      line-height: 1.28;
    }
    .card-footer {
      margin-top: auto;
      padding-top: 7px;
      border-top: 1.4px solid #CBD5E1;
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 10px;
      font-size: 7.8pt;
      color: #475569;
    }
`;

function generatePrintables() {
  const dir = path.join(ROOT, "printables");
  fs.mkdirSync(dir, { recursive: true });
  const generated = [];

  // 1. Rubric Score Sheet One-Pager
  const rubricHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Vendor Rubric Score Sheet One-Pager | ${KIT_NAME}</title>
  <style>
    :root { --accent: #1E3A5F; --accent-bg: #F0F5FA; --accent-border: #BDD3E8; }
${PRINTABLE_BASE_CSS}
  </style>
</head>
<body>
  <div class="page">
    <header class="card-header">
      <div>
        <span class="badge">One-Page Evaluation Worksheet</span>
        <h1>Vendor Evaluation Rubric Score Sheet</h1>
        <div class="meta">District: ________________________ | Category: ________________________ | Date: ____________</div>
      </div>
      <div class="tagline-box"><strong>Core Rule:</strong> Lock local weights (sum = 100) BEFORE demos. Score the evidence, not the promise.</div>
    </header>
    <div class="stripe" aria-hidden="true"></div>

    <main>
      <section class="panel panel--amber">
        <h2 class="panel-head">Step 1: Deal-Breaker Gate (Pass / Fail Before Pricing or Student Data Transfer)</h2>
        <table class="mini">
          <thead>
            <tr><th style="width:42%">Non-Negotiable Requirement</th><th style="width:18%">Owner Role</th><th class="num">Vendor A</th><th class="num">Vendor B</th><th class="num">Vendor C</th><th class="num">Vendor D</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>G1.</strong> Signed district DPA / state NDPA before any student data moves</td><td>Privacy / Legal</td><td class="num">P / F</td><td class="num">P / F</td><td class="num">P / F</td><td class="num">P / F</td></tr>
            <tr><td><strong>G2.</strong> Federal (FERPA, COPPA, PPRA) &amp; state student privacy law compliance</td><td>Privacy / Legal</td><td class="num">P / F</td><td class="num">P / F</td><td class="num">P / F</td><td class="num">P / F</td></tr>
            <tr><td><strong>G3.</strong> Core security (SOC 2 Type II or ISO 27001, encryption, admin MFA)</td><td>InfoSec Lead</td><td class="num">P / F</td><td class="num">P / F</td><td class="num">P / F</td><td class="num">P / F</td></tr>
            <tr><td><strong>G4.</strong> Accessibility commitment &amp; current ACR / VPAT (WCAG 2.1 Level AA)</td><td>Accessibility</td><td class="num">P / F</td><td class="num">P / F</td><td class="num">P / F</td><td class="num">P / F</td></tr>
            <tr><td><strong>G5.</strong> District software approval, AI policy guardrails &amp; purchasing rules</td><td>Tech / Proc.</td><td class="num">P / F</td><td class="num">P / F</td><td class="num">P / F</td><td class="num">P / F</td></tr>
          </tbody>
        </table>
      </section>

      <section class="panel panel--tint">
        <h2 class="panel-head">Evidence Scale (0 to 5) | Weighted Score = Weight x (Score / 5)</h2>
        <div class="grid-2" style="gap:6px">
          <ul class="list">
            <li><strong>5:</strong> Passed district acceptance test signed off by owner</li>
            <li><strong>4:</strong> Shown live with district data (not yet signed off)</li>
            <li><strong>3:</strong> Shown live with vendor sample data</li>
          </ul>
          <ul class="list">
            <li><strong>2:</strong> Written vendor claim or public docs only</li>
            <li><strong>1:</strong> Needs integration, custom work, or future release</li>
            <li><strong>0:</strong> Vendor confirms not available or cannot show</li>
          </ul>
        </div>
      </section>

      <section class="panel">
        <h2 class="panel-head">Step 2: Weighted Scoring Matrix (Kit Defaults Shown; Set Locally and Lock Before Demos)</h2>
        <table class="mini">
          <thead>
            <tr>
              <th style="width:40%">Criterion</th>
              <th class="num" style="width:9%">Kit Def.</th>
              <th class="num" style="width:9%">Local Wt</th>
              <th class="num">V-A (S / W)</th>
              <th class="num">V-B (S / W)</th>
              <th class="num">V-C (S / W)</th>
              <th class="num">V-D (S / W)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>C1.</strong> Instructional / operational fit vs. shared capability list</td><td class="num">25</td><td class="num"></td><td></td><td></td><td></td><td></td></tr>
            <tr><td><strong>C2.</strong> Data privacy &amp; security beyond Step 1 floor</td><td class="num">20</td><td class="num"></td><td></td><td></td><td></td><td></td></tr>
            <tr><td><strong>C3.</strong> Integration with district systems (SIS, SSO, rostering, LMS)</td><td class="num">15</td><td class="num"></td><td></td><td></td><td></td><td></td></tr>
            <tr><td><strong>C4.</strong> Full-term total cost of ownership &amp; renewal cap risk</td><td class="num">15</td><td class="num"></td><td></td><td></td><td></td><td></td></tr>
            <tr><td><strong>C5.</strong> Evidence &amp; demonstrated results (pilot + peer refs)</td><td class="num">10</td><td class="num"></td><td></td><td></td><td></td><td></td></tr>
            <tr><td><strong>C6.</strong> Accessibility (WCAG 2.1 AA) &amp; language access</td><td class="num">5</td><td class="num"></td><td></td><td></td><td></td><td></td></tr>
            <tr><td><strong>C7.</strong> Implementation, support &amp; vendor viability</td><td class="num">5</td><td class="num"></td><td></td><td></td><td></td><td></td></tr>
            <tr><td><strong>C8.</strong> Exit, data return &amp; open-format portability</td><td class="num">5</td><td class="num"></td><td></td><td></td><td></td><td></td></tr>
            <tr><td><strong>TOTAL WEIGHTED SCORE (Max 100)</strong></td><td class="num"><strong>100</strong></td><td class="num"><strong>100</strong></td><td></td><td></td><td></td><td></td></tr>
          </tbody>
        </table>
      </section>

      <section class="panel panel--green">
        <h2 class="panel-head">Step 3: Capability Matrix Check &amp; Team Decision Summary</h2>
        <div class="grid-2">
          <ul class="list">
            <li><strong>Uneven comparison flagged?</strong> Yes / No (label demo vs. doc-only)</li>
            <li><strong>Unproven risk rows captured?</strong> Yes / No (move to pilot tests)</li>
            <li><strong>Recommended vendor / action:</strong> ___________________________</li>
          </ul>
          <ul class="list">
            <li><strong>Full-term TCO &amp; renewal cap checked?</strong> Yes / No</li>
            <li><strong>Board approval required (full-term value)?</strong> Yes / No</li>
            <li><strong>Sign-off (Lead / Privacy / IT / Finance):</strong> __________________</li>
          </ul>
        </div>
      </section>
    </main>

    <footer class="card-footer">
      <span>Edtech Vendor Evaluation Kit | Full rubric &amp; CSV worksheets: docs/vendor-evaluation-rubric.html</span>
      <span>Content: CC BY 4.0 | Not legal advice</span>
    </footer>
  </div>
</body>
</html>
`;
  fs.writeFileSync(path.join(dir, "rubric-score-sheet.html"), rubricHtml, "utf8");
  generated.push("printables/rubric-score-sheet.html");

  // 2. Data Privacy Checklist One-Pager
  const privacyHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Data Privacy Checklist One-Pager | ${KIT_NAME}</title>
  <style>
    :root { --accent: #166534; --accent-bg: #F0FDF4; --accent-border: #BBF7D0; }
${PRINTABLE_BASE_CSS}
  </style>
</head>
<body>
  <div class="page">
    <header class="card-header">
      <div>
        <span class="badge">One-Page Screening Checklist</span>
        <h1>Edtech Data Privacy Checklist</h1>
        <div class="meta">Vendor / Product: ___________________________ | State: ______ | Reviewer Role: _________________</div>
      </div>
      <div class="tagline-box"><strong>Hard Rule:</strong> No student data moves into a trial, pilot, or rollout until the district DPA is signed.</div>
    </header>
    <div class="stripe" aria-hidden="true"></div>

    <main>
      <div class="grid-2">
        <section class="panel panel--tint">
          <h2 class="panel-head">1. Federal &amp; State Legal Baseline (Required)</h2>
          <ul class="list">
            <li><strong>FERPA (34 CFR Part 99):</strong> School official exception, direct control, strict educational use limits, no unauthorized redisclosure.</li>
            <li><strong>COPPA (16 CFR Part 312):</strong> Under-13 data inventory, school authorization vs. verifiable parental consent, amended COPPA Rule compliance.</li>
            <li><strong>PPRA (34 CFR Part 98):</strong> Survey/marketing restrictions and parent notice/opt-out rights verified where applicable.</li>
            <li><strong>State Student Privacy Law:</strong> Checked jurisdiction page in <code>docs/states/</code>; state exhibit or SDPC NDPA attached.</li>
          </ul>
        </section>

        <section class="panel panel--amber">
          <h2 class="panel-head">2. Contract &amp; DPA Must-Haves (Required)</h2>
          <ul class="list">
            <li><strong>Ownership &amp; Minimization:</strong> District owns all student records; schedule lists only necessary data fields.</li>
            <li><strong>No Sale / Ads / Profiling:</strong> Explicit ban on selling data, targeted advertising, and non-educational profiling.</li>
            <li><strong>Subprocessors:</strong> Full list disclosed; advance notice before additions; equal privacy obligations flow down.</li>
            <li><strong>Breach &amp; Successors:</strong> Specific incident notice window (24 to 72 hours or stricter state law); merger/acquisition continuity.</li>
          </ul>
        </section>
      </div>

      <section class="panel">
        <h2 class="panel-head">3. Security, AI Controls, Accessibility &amp; Exit Verification Table</h2>
        <table class="mini">
          <thead>
            <tr><th style="width:22%">Domain</th><th style="width:12%">Level</th><th style="width:46%">Evidence to Request Before Clearance</th><th class="num" style="width:20%">Pass / Partial / Fail</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Security Audits</strong></td><td>Required</td><td>Current SOC 2 Type II report or ISO/IEC 27001 certificate confirming exact product scope</td><td class="num">P / Par / F</td></tr>
            <tr><td><strong>Technical Controls</strong></td><td>Required</td><td>Encryption in transit (TLS 1.2+) &amp; at rest (AES-256), admin MFA, role-based access, hosting location, pen test summary</td><td class="num">P / Par / F</td></tr>
            <tr><td><strong>AI Feature Defaults</strong></td><td>Required</td><td>Inventory of AI tools; off by default or admin-toggleable; no training on district data, inputs, or outputs; clear ownership &amp; human review</td><td class="num">P / Par / F</td></tr>
            <tr><td><strong>Accessibility</strong></td><td>Required</td><td>Current WCAG 2.1 Level AA ACR / VPAT for web and mobile apps + documented remediation plan</td><td class="num">P / Par / F</td></tr>
            <tr><td><strong>Parent / Student Rights</strong></td><td>Required</td><td>Workflow to inspect, amend, or delete student data promptly; public privacy notice matches DPA</td><td class="num">P / Par / F</td></tr>
            <tr><td><strong>Records &amp; Archiving</strong></td><td>Rec.</td><td>Export and retention tools supporting public records requests, FERPA access, and legal holds</td><td class="num">P / Par / F</td></tr>
            <tr><td><strong>Exit &amp; Certified Deletion</strong></td><td>Required</td><td>Open-format data export at contract/pilot end + written Certificate of Deletion on set schedule</td><td class="num">P / Par / F</td></tr>
          </tbody>
        </table>
      </section>

      <section class="strip">
        <strong>Clearance Sign-Off:</strong> [ ] Cleared for Pilot &nbsp; [ ] Cleared for District Rollout &nbsp; [ ] Hold Pending Redlines &nbsp; [ ] Rejected<br>
        <strong>DPA Executed Date:</strong> ____________ &nbsp; <strong>Audit Expiration / Renewal Check Date:</strong> ____________ &nbsp; <strong>Privacy / Legal Owner:</strong> ________________________
      </section>

      <section class="panel panel--amber">
        <h2 class="panel-head">Not Legal Advice Reminder</h2>
        <p style="font-size:8.6pt">Another district's adoption or a vendor privacy badge is never legal clearance. Always confirm statutory applicability, state-specific contract terms, and final DPA redlines with your district's legal counsel.</p>
      </section>
    </main>

    <footer class="card-footer">
      <span>Edtech Vendor Evaluation Kit | Full checklist &amp; 50-state alignment: docs/data-privacy-checklist.html</span>
      <span>Content: CC BY 4.0 | Not legal advice</span>
    </footer>
  </div>
</body>
</html>
`;
  fs.writeFileSync(path.join(dir, "privacy-checklist-one-pager.html"), privacyHtml, "utf8");
  generated.push("printables/privacy-checklist-one-pager.html");

  // 3. Pilot Plan One-Pager
  const pilotHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Pilot Plan One-Pager | ${KIT_NAME}</title>
  <style>
    :root { --accent: #6D28D9; --accent-bg: #F5F3FF; --accent-border: #DDD6FE; }
${PRINTABLE_BASE_CSS}
  </style>
</head>
<body>
  <div class="page">
    <header class="card-header">
      <div>
        <span class="badge">One-Page Pilot Brief</span>
        <h1>Edtech Pilot Plan Summary</h1>
        <div class="meta">District: _____________________ | Product: _____________________ | Pilot Dates: _________ to _________</div>
      </div>
      <div class="tagline-box"><strong>Pilot Principle:</strong> Free trials are evidence, not commitments. Set metrics before day one and control the calendar.</div>
    </header>
    <div class="stripe" aria-hidden="true"></div>

    <main>
      <div class="grid-2">
        <section class="panel panel--green">
          <h2 class="panel-head">1. Mandatory Entry Criteria (Before Launch)</h2>
          <ul class="list">
            <li>[ ] Signed DPA in place before any student data moves</li>
            <li>[ ] Privacy checklist &amp; state law check cleared</li>
            <li>[ ] Software approval &amp; AI policy defaults verified</li>
            <li>[ ] Written no-obligation pilot &amp; deletion terms</li>
            <li>[ ] Pre-pilot baseline &amp; success metrics locked</li>
          </ul>
        </section>

        <section class="panel panel--tint">
          <h2 class="panel-head">2. Scope, Cadence &amp; Calendar Rules</h2>
          <ul class="list">
            <li><strong>Pilot Owner Role:</strong> ______________________________</li>
            <li><strong>Sites / Users:</strong> _________________________________</li>
            <li><strong>Cadence:</strong> Wk 1 IT smoke test; weekly internal huddle; midpoint vendor check; tech debrief before leadership</li>
            <li><strong>Calendar:</strong> Align to board cutoff &amp; renewal notices; ask for written trial extension rather than rushing</li>
          </ul>
        </section>
      </div>

      <section class="panel">
        <h2 class="panel-head">3. Pre-Pilot Baseline, Success Metrics &amp; Scripted Acceptance Tests</h2>
        <table class="mini">
          <thead>
            <tr><th style="width:28%">Metric or Unverified Risk Test</th><th style="width:24%">Baseline (Today)</th><th style="width:28%">Target Pass Condition</th><th class="num" style="width:20%">Result / Owner</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Core workflow outcome</strong></td><td></td><td></td><td class="num">Pass / Cond / Fail</td></tr>
            <tr><td><strong>Roster / SSO edge cases</strong> (transfers, dual-enroll, guardians)</td><td></td><td>Zero orphaned accounts; 24h sync</td><td class="num">Pass / Cond / Fail</td></tr>
            <tr><td><strong>Privacy, AI defaults &amp; archiving</strong></td><td></td><td>AI off by default; clean export</td><td class="num">Pass / Cond / Fail</td></tr>
            <tr><td><strong>Accessibility &amp; language access</strong></td><td></td><td>WCAG 2.1 AA check + home langs</td><td class="num">Pass / Cond / Fail</td></tr>
            <tr><td><strong>Staff / family usability &amp; support</strong></td><td></td><td>Target survey score &amp; SLA met</td><td class="num">Pass / Cond / Fail</td></tr>
          </tbody>
        </table>
      </section>

      <section class="panel panel--amber">
        <h2 class="panel-head">4. Go / No-Go Decision Table &amp; Post-Pilot Exit</h2>
        <table class="mini">
          <thead>
            <tr><th style="width:45%">Decision Gate</th><th class="num" style="width:17%">Status</th><th style="width:38%">Evidence / Sign-Off Role</th></tr>
          </thead>
          <tbody>
            <tr><td>Privacy, DPA, state law &amp; security verified</td><td class="num">Met / Not Met</td><td>Privacy / Legal Lead:</td></tr>
            <tr><td>Pre-pilot metrics &amp; acceptance tests passed</td><td class="num">Met / Cond / No</td><td>Pilot &amp; IT Leads:</td></tr>
            <tr><td>Full-term TCO, SKU parity &amp; written renewal cap verified</td><td class="num">Met / Not Met</td><td>Finance / Procurement:</td></tr>
            <tr><td>Editable vendor results deck received &amp; board date aligned</td><td class="num">Met / Not Met</td><td>Executive Sponsor:</td></tr>
          </tbody>
        </table>
        <p style="font-size:8.4pt;margin-top:5px"><strong>Decision:</strong> [ ] GO (Contract &amp; Board) &nbsp; [ ] CONDITIONAL GO &nbsp; [ ] NO-GO (Export findings, revoke SSO/API tokens, obtain written Certificate of Data Deletion within 30 days).</p>
      </section>
    </main>

    <footer class="card-footer">
      <span>Edtech Vendor Evaluation Kit | Full fill-in template: docs/pilot-plan-template.html</span>
      <span>Content: CC BY 4.0 | Not legal advice</span>
    </footer>
  </div>
</body>
</html>
`;
  fs.writeFileSync(path.join(dir, "pilot-plan-one-pager.html"), pilotHtml, "utf8");
  generated.push("printables/pilot-plan-one-pager.html");

  // 4. Two-Contract AI Verification Checklist One-Pager
  const twoContractHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Two-Contract AI Verification Checklist | ${KIT_NAME}</title>
  <style>
    :root { --accent: #9A3412; --accent-bg: #FFF7ED; --accent-border: #FED7AA; }
${PRINTABLE_BASE_CSS}
  </style>
</head>
<body>
  <div class="page">
    <header class="card-header">
      <div>
        <span class="badge">One-Page AI Privacy Checklist</span>
        <h1>Two-Contract AI Verification &amp; PII Minimization</h1>
        <div class="meta">Vendor / Product: ___________________________ | Reviewer Role: _________________ | Date: ____________</div>
      </div>
      <div class="tagline-box"><strong>Core Rule:</strong> "No training" rests on TWO contracts. Prefer tools where student PII never leaves the district ("less to trust").</div>
    </header>
    <div class="stripe" aria-hidden="true"></div>

    <main>
      <div class="grid-2">
        <section class="panel panel--green">
          <h2 class="panel-head">Contract 1: District to Vendor (DPA / AI Addendum)</h2>
          <ul class="list">
            <li>[ ] <strong>No-training &amp; no-secondary-use:</strong> Covers district data, prompts, outputs, and metadata.</li>
            <li>[ ] <strong>Ownership &amp; retention:</strong> District owns inputs/outputs; fixed retention limit; certified deletion on exit.</li>
            <li>[ ] <strong>Admin controls:</strong> AI features inventoried and off by default or toggleable by school/grade.</li>
            <li>[ ] <strong>Field-Disclosure Table:</strong> Vendor completed <code>ai-data-payload-field-disclosure.csv</code>.</li>
          </ul>
        </section>

        <section class="panel panel--tint">
          <h2 class="panel-head">Contract 2: Vendor to Upstream AI Provider</h2>
          <ul class="list">
            <li>[ ] <strong>Full AI subprocessor list:</strong> Every upstream LLM provider and hosting region named.</li>
            <li>[ ] <strong>Enterprise / API terms:</strong> Commercial API agreement (never consumer tier) with no-training.</li>
            <li>[ ] <strong>ZDR or limited retention:</strong> Written Zero-Data-Retention or exact max retention days.</li>
            <li>[ ] <strong>Abuse logs, human review &amp; notice:</strong> Safety-log retention, human access, breach flow-down, advance switch notice.</li>
          </ul>
        </section>
      </div>

      <section class="panel">
        <h2 class="panel-head">Two-Contract Verification Table (TC-1 to TC-10 Summary)</h2>
        <table class="mini">
          <thead>
            <tr><th style="width:18%">Check</th><th style="width:22%">Contract Boundary</th><th style="width:42%">Evidence to Verify Before Pilot or Approval</th><th class="num" style="width:18%">Pass / Par / Fail</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>TC-1 to TC-2</strong></td><td>Contract 1 (DPA)</td><td>Binding no-training, input/output ownership, retention schedule, certified deletion</td><td class="num">P / Par / F</td></tr>
            <tr><td><strong>TC-3</strong></td><td>Contract 1 (Payload)</td><td>Completed Data Payload &amp; Field-Disclosure Table + live admin off-by-default toggle</td><td class="num">P / Par / F</td></tr>
            <tr><td><strong>TC-4 to TC-5</strong></td><td>Contract 2 (Upstream)</td><td>Named LLM providers/subprocessors; written enterprise/API no-training attestation</td><td class="num">P / Par / F</td></tr>
            <tr><td><strong>TC-6 to TC-7</strong></td><td>Contract 2 (Retention)</td><td>Written ZDR or max retention window; abuse-monitoring log retention exceptions</td><td class="num">P / Par / F</td></tr>
            <tr><td><strong>TC-8</strong></td><td>Human Review</td><td>Vendor/upstream staff access policy + educator human-in-the-loop review &amp; AI labels</td><td class="num">P / Par / F</td></tr>
            <tr><td><strong>TC-9 to TC-10</strong></td><td>Flow-Down &amp; Change</td><td>Upstream breach-notice flow-down + advance written notice before switching models</td><td class="num">P / Par / F</td></tr>
          </tbody>
        </table>
      </section>

      <section class="panel panel--plum">
        <h2 class="panel-head">PII Minimization Tiers (Rubric Criterion C2 Scoring Guide)</h2>
        <table class="mini">
          <thead>
            <tr><th style="width:20%">Tier</th><th style="width:52%">What Leaves the District Environment</th><th style="width:28%">Rubric C2 Guidance</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>[ ] Tier A</strong><br><em>Less to trust</em></td><td><strong>No student PII leaves:</strong> Inputs de-identified, pseudonymized, tokenized, or redacted before AI processing, or AI runs in district infrastructure.</td><td>Eligible for highest C2 scores (<strong>4 to 5</strong>) when verified live / tested.</td></tr>
            <tr><td><strong>[ ] Tier B</strong><br><em>Two-contract verified</em></td><td><strong>Limited PII leaves:</strong> Strictly necessary fields disclosed in Field-Disclosure Table AND both Contract 1 and Contract 2 verified in writing.</td><td>Eligible for <strong>3 to 4</strong> (5 only after passed acceptance test); prefer Tier A.</td></tr>
            <tr><td><strong>[ ] Tier C</strong><br><em>Unverified / high risk</em></td><td><strong>PII leaves unverified:</strong> Upstream model providers, enterprise/API terms, ZDR/retention, or abuse-log rules are undisclosed or absent.</td><td>Cap C2 at <strong>0 to 2</strong>; <strong>Hold at Gate G2/G5</strong> until resolved.</td></tr>
          </tbody>
        </table>
      </section>

      <section class="strip">
        <strong>Field-Disclosure Check:</strong> Student names sent to AI? [ ] No [ ] Yes &nbsp;|&nbsp; Student IDs / emails sent? [ ] No [ ] Yes &nbsp;|&nbsp; IEP/504 flags sent? [ ] No [ ] Yes &nbsp;|&nbsp; Free-text PII scrubber active? [ ] Yes [ ] No<br>
        <strong>Clearance:</strong> [ ] Cleared (Tier A) &nbsp; [ ] Cleared (Tier B Verified) &nbsp; [ ] Hold Pending Contract 2 / Payload Table &nbsp; [ ] Do Not Adopt
      </section>
    </main>

    <footer class="card-footer">
      <span>Edtech Vendor Evaluation Kit | Full guide &amp; CSV payload table: docs/two-contract-ai-verification.html</span>
      <span>Content: CC BY 4.0 | Not legal advice</span>
    </footer>
  </div>
</body>
</html>
`;
  fs.writeFileSync(path.join(dir, "two-contract-ai-verification-checklist.html"), twoContractHtml, "utf8");
  generated.push("printables/two-contract-ai-verification-checklist.html");

  // 5. ESSA Evidence-of-Effectiveness Review Checklist One-Pager
  const essaHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ESSA Evidence Review Checklist | ${KIT_NAME}</title>
  <style>
    :root { --accent: #0F766E; --accent-bg: #F0FDFA; --accent-border: #99F6E4; }
${PRINTABLE_BASE_CSS}
    main { gap: 6px; }
    .panel { padding: 6px 9px; }
    .panel-head { margin-bottom: 4px; font-size: 8.8pt; }
    table.mini { font-size: 8pt; line-height: 1.22; }
    table.mini th, table.mini td { padding: 2.5px 5px; }
    .strip { padding: 5px 9px; font-size: 8.1pt; }
    .card-header { padding: 9px 14px; }
    h1 { font-size: 15.2pt; }
  </style>
</head>
<body>
  <div class="page">
    <header class="card-header">
      <div>
        <span class="badge">One-Page Evidence Starter Module</span>
        <h1>ESSA Evidence-of-Effectiveness Review Checklist</h1>
        <div class="meta">Product / Vendor: _____________________ | Grade / Subject: _______________ | Date: _________</div>
      </div>
      <div class="tagline-box"><strong>Core Rule:</strong> Verify study quality and local context fit. Pair ESSA evidence with Privacy/Security and TCO.</div>
    </header>
    <div class="stripe" aria-hidden="true"></div>

    <main>
      <section class="panel panel--tint">
        <h2 class="panel-head">1. ESSA Evidence Tiers Quick Reference (ESSA Sec. 8101(21) / 20 U.S.C. 7801(21))</h2>
        <table class="mini">
          <thead>
            <tr><th style="width:16%">ESSA Tier</th><th style="width:34%">Study Design Required</th><th style="width:50%">District Context Check &amp; Key Limitation</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>[ ] Tier 1</strong> Strong</td><td>Well-designed, well-implemented <strong>experimental study (RCT)</strong> with favorable effect</td><td>Requires sample <strong>AND</strong> setting overlap with your district; check whether RCT coaching/dosage is replicable.</td></tr>
            <tr><td><strong>[ ] Tier 2</strong> Moderate</td><td>Well-designed, well-implemented <strong>quasi-experimental study</strong> (matched comparison)</td><td>Requires sample <strong>OR</strong> setting overlap; verify baseline equivalence and check for selection bias.</td></tr>
            <tr><td><strong>[ ] Tier 3</strong> Promising</td><td>Well-designed <strong>correlational study</strong> with statistical controls for selection bias</td><td>Shows association, not causation; check prior-achievement controls and whether low-usage users were excluded.</td></tr>
            <tr><td><strong>[ ] Tier 4</strong> Rationale</td><td>High-quality research / logic model <strong>AND</strong> ongoing efforts to examine effects</td><td>Does not prove product efficacy yet; confirm an active evaluation is underway and pilot locally first.</td></tr>
          </tbody>
        </table>
      </section>

      <section class="panel">
        <h2 class="panel-head">2. District Evidence Verification Checklist (EV-1 to EV-8)</h2>
        <table class="mini">
          <thead>
            <tr><th style="width:7%">ID</th><th style="width:26%">Verification Factor</th><th style="width:52%">What District Reviewers Confirm</th><th class="num" style="width:15%">Met / Par / No</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>EV-1</strong></td><td>Population &amp; context match</td><td>Grade band, demographics (ML, SWD, SES), and setting overlap local schools</td><td class="num">M / Par / N</td></tr>
            <tr><td><strong>EV-2</strong></td><td>Study independence</td><td>Independent vs. vendor-funded/conducted; funding &amp; conflict disclosures checked</td><td class="num">M / Par / N</td></tr>
            <tr><td><strong>EV-3</strong></td><td>Peer / third-party review</td><td>Peer-reviewed or vetted by WWC, Evidence for ESSA, or recognized clearinghouse</td><td class="num">M / Par / N</td></tr>
            <tr><td><strong>EV-4</strong></td><td>Fidelity &amp; dosage</td><td>Required weekly minutes, PD hours, and coaching are realistic for district staff</td><td class="num">M / Par / N</td></tr>
            <tr><td><strong>EV-5</strong></td><td>Outcome alignment</td><td>Measured outcomes match district goals (not solely vendor-authored quizzes)</td><td class="num">M / Par / N</td></tr>
            <tr><td><strong>EV-6</strong></td><td>Effect size &amp; significance</td><td>Practically meaningful effect size + statistical significance; null results reported</td><td class="num">M / Par / N</td></tr>
            <tr><td><strong>EV-7</strong></td><td>Recency</td><td>Study data reflect current standards, devices, and classroom conditions</td><td class="num">M / Par / N</td></tr>
            <tr><td><strong>EV-8</strong></td><td>Product version match</td><td>Studied edition and features match the product quoted today (including AI changes)</td><td class="num">M / Par / N</td></tr>
          </tbody>
        </table>
      </section>

      <section class="panel panel--amber">
        <h2 class="panel-head">3. Decision Matrix: Evidence x Privacy/Security Gate x Full-Term TCO (Maps to Rubric C5)</h2>
        <table class="mini">
          <thead>
            <tr><th style="width:21%">Privacy / Security Gate</th><th style="width:31%">Evidence &amp; Context Fit</th><th style="width:24%">Full-Term TCO</th><th style="width:24%">Recommended Action</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Fail</strong> (any blocker)</td><td>Any ESSA tier (1 to 4 or none)</td><td>Any TCO</td><td><strong>Hold / Do Not Adopt</strong></td></tr>
            <tr><td><strong>Pass</strong></td><td>Tier 1-2 verified + local context match</td><td>Sustainable + renewal cap</td><td><strong>Strong Adoption Candidate</strong></td></tr>
            <tr><td><strong>Pass</strong></td><td>Tier 1-3 verified</td><td>High TCO / uncapped renewal</td><td><strong>Negotiate / Scope Pilot</strong></td></tr>
            <tr><td><strong>Pass</strong></td><td>Tier 3-4 or partial context match</td><td>Reasonable pilot-to-scale</td><td><strong>Time-Boxed Pilot First</strong></td></tr>
            <tr><td><strong>Pass</strong></td><td>No credible study or logic model</td><td>Any TCO</td><td><strong>Do Not Adopt at Scale</strong></td></tr>
          </tbody>
        </table>
      </section>

      <section class="strip">
        <strong>Rubric C5 (0-5):</strong> ___/5 (5 = Tier 1/2 + passed pilot; 4 = Tier 1-3 + live district data/refs; 2 = vendor claim only) &nbsp;|&nbsp; <strong>Reviewer:</strong> _________________
      </section>
    </main>

    <footer class="card-footer">
      <span>Edtech Vendor Evaluation Kit | Full module: docs/essa-evidence-of-effectiveness.html</span>
      <span>Content: CC BY 4.0 | Compiles federal guidance &amp; research</span>
    </footer>
  </div>
</body>
</html>
`;
  fs.writeFileSync(path.join(dir, "essa-evidence-review-checklist.html"), essaHtml, "utf8");
  generated.push("printables/essa-evidence-review-checklist.html");

  // 6. Getting Started Checklist One-Pager
  const gettingStartedHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Getting Started Checklist One-Pager | ${KIT_NAME}</title>
  <style>
    :root { --accent: #1E3A5F; --accent-bg: #F0F5FA; --accent-border: #BDD3E8; }
${PRINTABLE_BASE_CSS}
    main { gap: 7px; }
    .step-card {
      border: 1.4px solid #CBD5E1;
      border-left: 5px solid var(--step-color, #1E3A5F);
      border-radius: 7px;
      padding: 7px 11px;
      background: #FFFFFF;
    }
    .step-title {
      font-size: 9.6pt;
      font-weight: 800;
      color: var(--step-color, #1E3A5F);
      margin-bottom: 3px;
    }
    .step-card ul.list { font-size: 8.6pt; gap: 2.5px; }
  </style>
</head>
<body>
  <div class="page">
    <header class="card-header">
      <div>
        <span class="badge">One-Page Quick-Start Checklist</span>
        <h1>Getting Started in 15 Minutes</h1>
        <div class="meta">District: ____________________ | Team Lead: _________________ | Date: __________</div>
      </div>
      <div class="tagline-box"><strong>No GitHub Required:</strong> Download a Word (.docx) or Excel (.xlsx) file, replace the [Your ...] blanks, and share.</div>
    </header>
    <div class="stripe" aria-hidden="true"></div>

    <main>
      <section class="step-card" style="--step-color:#1E3A5F">
        <h2 class="step-title">Step 1: Pick Your First Document</h2>
        <ul class="list">
          <li>[ ] <strong>Default first document:</strong> Download the <strong>Scored Vendor Evaluation Rubric</strong> (<code>vendor-evaluation-rubric.docx</code>) to lock local weights (sum = 100) and run the 5-point Deal-Breaker Gate before vendor demos.</li>
          <li>[ ] Or grab all 7 editable Word templates at once in the <strong>Starter Word Kit (.zip)</strong>, or start with a single need (Data Privacy Checklist, Short Vendor Questionnaire, Pilot Plan Template, Two-Contract AI Guide, or ESSA Evidence Module).</li>
          <li>[ ] Optional: Preview the fictional <strong>Oak Ridge Public Schools Completed Sample Pilot Plan</strong> to see how a finished document looks.</li>
        </ul>
      </section>

      <section class="step-card" style="--step-color:#0F766E">
        <h2 class="step-title">Step 2: Download and Edit (Microsoft Word, Google Docs, or Excel)</h2>
        <ul class="list">
          <li>[ ] <strong>Microsoft Word:</strong> Click <strong>Download Word (.docx)</strong>, open in Word, replace every highlighted <code>[Your ...]</code> blank, delete the top instruction box, and save your district copy.</li>
          <li>[ ] <strong>Google Docs:</strong> Click <strong>Download Word (.docx)</strong>, upload to Google Drive, right-click the file, and select <strong>Open with Google Docs</strong>.</li>
          <li>[ ] <strong>Spreadsheets:</strong> Download the formatted <strong>Excel (.xlsx)</strong> trackers (Rubric Scoring Sheet, Capability Matrix, DPA Term Checklist, AI Payload Table) and open in Excel or Google Sheets.</li>
        </ul>
      </section>

      <section class="step-card" style="--step-color:#9A3412">
        <h2 class="step-title">Step 3: Check Your State's Student Data Privacy Reference Page</h2>
        <ul class="list">
          <li>[ ] Open <strong>50 States + DC Privacy Alignment</strong> (<code>docs/states/index.html</code>) and select your state's tile.</li>
          <li>[ ] Copy any state-specific vendor obligations, mandatory contract terms, or SDPC NDPA exhibit rules into your local copy of the Data Privacy Checklist and DPA Term Checklist.</li>
          <li>[ ] Remember: the core editable templates are the same for every state; your state page tells you what local statutory items to add.</li>
        </ul>
      </section>

      <section class="step-card" style="--step-color:#6D28D9">
        <h2 class="step-title">Step 4: Review with Stakeholders and Legal Counsel</h2>
        <ul class="list">
          <li>[ ] Assign sign-off owners by role: Evaluation Lead, Privacy/Legal, IT/InfoSec, Instructional/Operational, Accessibility/Multilingual, and Finance/Procurement.</li>
          <li>[ ] Hold a working technical debrief (SIS, SSO, security, accessibility) <strong>before</strong> leadership or board review.</li>
          <li>[ ] Confirm final Data Privacy Agreement (DPA) redlines, state statutory duties, and multi-year purchasing thresholds with district legal counsel before moving any student data.</li>
        </ul>
      </section>

      <section class="step-card" style="--step-color:#166534">
        <h2 class="step-title">Step 5: Publish Approved Tools and Set an Annual Review</h2>
        <ul class="list">
          <li>[ ] Add approved software, executed DPA dates, SOC 2 / ISO 27001 expiration dates, and renewal notice deadlines to your public district approved-tools inventory.</li>
          <li>[ ] Schedule an annual check at least <strong>90 days before contract renewal notice cutoffs</strong> to re-verify security audits, AI feature changes, WCAG 2.1 AA progress, and price caps.</li>
        </ul>
      </section>

      <section class="strip">
        <strong>Optional AI Helper (5 Minutes):</strong> You do not need AI to use this kit. If your district uses an approved AI assistant, download the <strong>AI Prompt Bundle (.zip)</strong> and follow the Quick-Start Prompt Pack in <code>docs/using-with-ai-tools.html</code>. Never upload student PII or confidential contracts/pricing to consumer AI tools.
      </section>
    </main>

    <footer class="card-footer">
      <span>Edtech Vendor Evaluation Kit | Full 15-minute guide: start-here.html</span>
      <span>Content: CC BY 4.0 | Not legal advice</span>
    </footer>
  </div>
</body>
</html>
`;
  fs.writeFileSync(path.join(dir, "getting-started-checklist.html"), gettingStartedHtml, "utf8");
  generated.push("printables/getting-started-checklist.html");

  return generated;
}

/* ============================================================================
 * NAVIGATION, BREADCRUMBS, AND MARKDOWN -> HTML RENDERER
 * ========================================================================== */

function listMarkdownFiles() {
  const rootDocs = ["start-here.md", "README.md", "CUSTOMIZE.md", "CONTRIBUTING.md", "AGENTS.md", "CHANGELOG.md", "LICENSE-CONTENT.md"];
  const found = [];
  for (const name of rootDocs) {
    if (!fileExists(name)) {
      throw new Error(`Required Markdown file missing: ${name}`);
    }
    found.push(name);
  }

  function walk(dirRel) {
    const abs = path.join(ROOT, ...dirRel.split("/"));
    if (!fs.existsSync(abs)) return;
    const entries = fs.readdirSync(abs, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      const childRel = `${dirRel}/${entry.name}`;
      if (entry.isDirectory()) {
        walk(childRel);
      } else if (entry.isFile() && entry.name.endsWith(".md")) {
        found.push(childRel);
      }
    }
  }

  walk("docs");
  walk("templates");
  if (fileExists("tools/README.md")) {
    found.push("tools/README.md");
  }
  return found;
}

function buildNavGroups() {
  return [
    {
      title: "Start here",
      tone: "primary",
      items: [
        { label: "Home", href: "index.html" },
        { label: "Start here in 15 minutes", href: "start-here.html" },
        { label: "About this kit", href: "README.html" },
        { label: "Documentation hub", href: "docs/index.html" },
        { label: "Evaluation process", href: "docs/evaluation-process.html" },
        { label: "Customize this kit", href: "CUSTOMIZE.html" },
        { label: "Use with AI assistants", href: "docs/using-with-ai-tools.html" }
      ]
    },
    {
      title: "Core tools",
      tone: "guidelines",
      items: [
        { label: "Scored vendor rubric", href: "docs/vendor-evaluation-rubric.html" },
        { label: "Data privacy checklist", href: "docs/data-privacy-checklist.html" },
        { label: "Two-contract AI verification", href: "docs/two-contract-ai-verification.html" },
        { label: "ESSA evidence of effectiveness", href: "docs/essa-evidence-of-effectiveness.html" },
        { label: "Pilot plan template", href: "docs/pilot-plan-template.html" },
        { label: "Completed sample pilot plan", href: "docs/sample-pilot-plan.html" },
        { label: "Vendor privacy & risk scorer", href: "docs/vendor-risk-scorer.html" }
      ]
    },
    {
      title: "State privacy laws",
      tone: "kansas",
      items: [
        { label: "All 50 states + DC", href: "docs/states/index.html" },
        { label: "Verification audit log", href: "docs/states/VERIFICATION.html" }
      ]
    },
    {
      title: "Templates & sources",
      tone: "adoption",
      items: [
        { label: "Vendor privacy questionnaire", href: "templates/vendor-privacy-questionnaire.html" },
        { label: "Sources and attribution", href: "docs/sources.html" }
      ]
    },
    {
      title: "Project",
      tone: "neutral",
      items: [
        { label: "Contributing", href: "CONTRIBUTING.html" },
        { label: "Changelog", href: "CHANGELOG.html" },
        { label: "Content license", href: "LICENSE-CONTENT.html" }
      ]
    }
  ];
}

function buildPagerOrder() {
  return [
    { href: "start-here.html", label: "Start here in 15 minutes" },
    { href: "README.html", label: "About this kit" },
    { href: "docs/index.html", label: "Documentation hub" },
    { href: "docs/evaluation-process.html", label: "Evaluation process" },
    { href: "docs/vendor-evaluation-rubric.html", label: "Scored vendor evaluation rubric" },
    { href: "docs/data-privacy-checklist.html", label: "Data privacy checklist" },
    { href: "docs/two-contract-ai-verification.html", label: "Two-contract AI verification" },
    { href: "docs/essa-evidence-of-effectiveness.html", label: "ESSA evidence of effectiveness" },
    { href: "docs/states/index.html", label: "State student data privacy alignment" },
    { href: "docs/states/VERIFICATION.html", label: "State verification log" },
    { href: "docs/pilot-plan-template.html", label: "Pilot plan template" },
    { href: "docs/sample-pilot-plan.html", label: "Completed sample pilot plan" },
    { href: "templates/vendor-privacy-questionnaire.html", label: "Short vendor privacy questionnaire" },
    { href: "docs/sources.html", label: "Sources and attribution" },
    { href: "CUSTOMIZE.html", label: "Customize this kit" },
    { href: "docs/using-with-ai-tools.html", label: "Use with AI assistants" },
    { href: "CONTRIBUTING.html", label: "Contributing" },
    { href: "CHANGELOG.html", label: "Changelog" },
    { href: "LICENSE-CONTENT.html", label: "Content license" }
  ];
}

function findNavContext(navGroups, outHtmlPath) {
  for (const group of navGroups) {
    for (const item of group.items) {
      if (item.href === outHtmlPath) {
        return { groupTitle: group.title, tone: group.tone, itemLabel: item.label };
      }
    }
  }
  if (outHtmlPath.startsWith("docs/states/")) {
    return {
      groupTitle: "State privacy laws",
      tone: "kansas",
      itemLabel: null,
      parentHref: "docs/states/index.html",
      parentLabel: "State privacy laws"
    };
  }
  return { groupTitle: "Documentation", tone: "neutral", itemLabel: outHtmlPath };
}

function renderNavHtml(navGroups, currentHtmlPath) {
  const parts = [];
  for (const group of navGroups) {
    parts.push(`<div class="nav-group nav-group--${group.tone}">`);
    parts.push(`<h2 class="nav-group-title">${escapeHtml(group.title)}</h2>`);
    parts.push('<ul class="nav-list">');
    for (const item of group.items) {
      const href = relHref(currentHtmlPath, item.href);
      const current = item.href === currentHtmlPath ? ' aria-current="page"' : "";
      parts.push(`<li><a class="nav-link" href="${escapeAttr(href)}"${current}>${escapeHtml(item.label)}</a></li>`);
    }
    parts.push("</ul>");
    parts.push("</div>");
  }
  return parts.join("\n");
}

function renderJourneyBlock(mdRelPath, navCtx) {
  const journey = JOURNEY_MAP[mdRelPath];
  if (journey) {
    const activeSet = new Set(journey.steps);
    const minStep = Math.min(...journey.steps);
    const maxStep = Math.max(...journey.steps);
    const firstLabel = JOURNEY_STEPS[minStep - 1].label;
    const lastLabel = JOURNEY_STEPS[maxStep - 1].label;
    const stepText = minStep === maxStep ? firstLabel : `${firstLabel} through ${lastLabel}`;
    const ariaLabel = `${journey.pill}: ${stepText}`;
    const pillClass =
      journey.tone === "primary" ? "step-pill" : `step-pill step-pill--${journey.tone}`;
    const barClass =
      journey.tone === "adoption" ? "journey-bar journey-bar--adoption" : "journey-bar";

    const segments = JOURNEY_STEPS.map((s) => {
      let cls = "journey-seg";
      if (activeSet.has(s.num)) cls += " is-current";
      else if (s.num < minStep) cls += " is-done";
      return `<span class="${cls}" title="Stage ${s.num}: ${escapeAttr(s.label)}"></span>`;
    }).join("");

    return `<div class="journey-header">
  <div class="journey-meta">
    <span class="${pillClass}">${escapeHtml(journey.pill)}</span>
    <span class="journey-step-label">${escapeHtml(stepText)}</span>
  </div>
  <div class="${barClass}" role="img" aria-label="${escapeAttr(ariaLabel)}">${segments}</div>
</div>`;
  }

  const toneMap = {
    guidelines: "step-pill step-pill--guidelines",
    kansas: "step-pill step-pill--kansas",
    standards: "step-pill step-pill--standards",
    adoption: "step-pill step-pill--adoption"
  };
  const pillToneClass = toneMap[navCtx.tone] || "step-pill step-pill--neutral";

  return `<div class="journey-header">
  <div class="journey-meta">
    <span class="${pillToneClass}">${escapeHtml(navCtx.groupTitle)}</span>
  </div>
</div>`;
}

function renderBreadcrumbs(currentHtmlPath, navCtx, pageTitlePlain) {
  const homeHref = relHref(currentHtmlPath, "index.html");
  const crumbs = [`<li><a href="${escapeAttr(homeHref)}">Home</a></li>`];
  if (navCtx.parentHref && navCtx.parentHref !== currentHtmlPath) {
    const parentHref = relHref(currentHtmlPath, navCtx.parentHref);
    crumbs.push(`<li><a href="${escapeAttr(parentHref)}">${escapeHtml(navCtx.parentLabel)}</a></li>`);
  } else {
    crumbs.push(`<li><span>${escapeHtml(navCtx.groupTitle)}</span></li>`);
  }
  crumbs.push(`<li aria-current="page"><span>${escapeHtml(navCtx.itemLabel || pageTitlePlain)}</span></li>`);
  return `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol>${crumbs.join("")}</ol></nav>`;
}

function renderPager(currentHtmlPath, pagerOrder) {
  const idx = pagerOrder.findIndex((p) => p.href === currentHtmlPath);
  if (idx === -1) return "";
  const prev = idx > 0 ? pagerOrder[idx - 1] : null;
  const next = idx < pagerOrder.length - 1 ? pagerOrder[idx + 1] : null;
  if (!prev && !next) return "";

  const prevHtml = prev
    ? `<a class="pager-link pager-link--prev" href="${escapeAttr(relHref(currentHtmlPath, prev.href))}"><span class="pager-dir">Previous</span><span class="pager-title">${escapeHtml(prev.label)}</span></a>`
    : "<div></div>";

  const nextHtml = next
    ? `<a class="pager-link pager-link--next" href="${escapeAttr(relHref(currentHtmlPath, next.href))}"><span class="pager-dir">Next</span><span class="pager-title">${escapeHtml(next.label)}</span></a>`
    : "<div></div>";

  return `<nav class="pager" aria-label="Page pagination">\n${prevHtml}\n${nextHtml}\n</nav>`;
}

function renderPrintablePanel(mdRelPath, currentHtmlPath) {
  const info = PRINTABLE_MAP[mdRelPath];
  if (!info) return "";
  const pngRel = `printables/${info.base}.png`;
  const pdfRel = `printables/${info.base}.pdf`;
  const htmlRel = `printables/${info.base}.html`;
  const hasPng = fileExists(pngRel);
  const hasPdf = fileExists(pdfRel);
  const hasHtml = fileExists(htmlRel);
  if (!hasPng && !hasPdf && !hasHtml) return "";

  const thumb = hasPng
    ? `<a class="printable-card-thumb" href="${escapeAttr(relHref(currentHtmlPath, hasPdf ? pdfRel : htmlRel))}"><img src="${escapeAttr(relHref(currentHtmlPath, pngRel))}" alt="Preview of the print-ready ${escapeAttr(info.label)}" loading="lazy"></a>`
    : "";

  const actions = [];
  if (hasPdf) {
    actions.push(`<a class="btn btn-primary" href="${escapeAttr(relHref(currentHtmlPath, pdfRel))}">Download print-ready PDF</a>`);
  }
  if (hasHtml) {
    actions.push(`<a class="btn btn-secondary" href="${escapeAttr(relHref(currentHtmlPath, htmlRel))}">Open printable layout (HTML)</a>`);
  }

  return `<section class="printable-card-panel" aria-label="Print-ready ${escapeAttr(info.label)}">
  ${thumb}
  <div class="printable-card-info">
    <h2>Print-ready ${escapeHtml(info.label)}</h2>
    <p>${escapeHtml(info.summary)}</p>
    <div class="printable-card-actions">
      ${actions.join("\n      ")}
    </div>
  </div>
</section>`;
}

function renderPageToc(tocItems) {
  if (tocItems.length < 3) return "";
  const items = tocItems
    .map((item) => `<li><a class="page-toc-link" href="#${escapeAttr(item.id)}">${escapeHtml(item.text)}</a></li>`)
    .join("\n");
  return `<nav class="page-toc" aria-label="On this page">
  <h2 class="page-toc-title">On this page</h2>
  <ul class="page-toc-list">
    ${items}
  </ul>
</nav>`;
}

function humanizePlainTextForCopy(rawMd) {
  const tokenMap = {
    DISTRICT_NAME: "[Your district name]",
    DISTRICT_SHORT_NAME: "[Short district name]",
    SCHOOL_YEAR: "[School year]",
    EFFECTIVE_DATE: "[Effective date]",
    ANNUAL_REVIEW_DATE: "[Annual review date]",
    CONTACT_EMAIL: "[Contact email]",
    PRIVACY_CONTACT_EMAIL: "[Privacy contact email]",
    PROCUREMENT_CONTACT_EMAIL: "[Procurement contact email]",
    TECH_APPROVAL_URL: "[Approved tools web address]",
    APPROVED_TOOLS_URL: "[Approved tools web address]",
    BOARD_NAME: "[Board name]",
    POLICY_NUMBER: "[Policy number]",
    BOARD_MEETING_DATE: "[Board meeting date]",
    SUPERINTENDENT_NAME: "[Superintendent name]",
    MEMO_AUTHOR: "[Memo author name and title]",
    STUDENT_HANDBOOK_REF: "[Student handbook policy reference]",
    EMPLOYEE_HANDBOOK_REF: "[Employee handbook policy reference]",
    BOARD_THRESHOLD: "[Board approval dollar threshold]",
    STATE_NAME: "[Your state]"
  };
  let text = String(rawMd || "")
    .replace(/\s*\u2014\s*/g, " - ")
    .replace(/\u2013/g, "-")
    .replace(/```mermaid[\s\S]*?```\n*/gi, "")
    .replace(/`?\[District name\]`?\s*\(`?\{\{DISTRICT_NAME\}\}`?\)/gi, "[Your district name]")
    .replace(/`?\{\{([A-Z0-9_]+)\}\}`?/g, (_m, key) => tokenMap[key] || `[Your ${key.replace(/_/g, " ").toLowerCase()}]`)
    .replace(/`(\[[^\n`]+\])`/g, "$1")
    .replace(/\[District name\]/g, "[Your district name]")
    .replace(/\[State\]/g, "[Your state]")
    .replace(/\[YYYY-MM-DD\]/g, "[Date]")
    .replace(/\[Product Name\]/g, "[Product name]")
    .replace(/\[__\]/g, "[Enter value]")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return text;
}

function renderEditableActionBar(mdRelPath, currentHtmlPath, rawMd) {
  const info = CORE_DOWNLOAD_MAP[mdRelPath];
  if (!info) return "";
  const wordRel = `downloads/word/${info.slug}.docx`;
  const pdfRel = `downloads/pdf/${info.slug}.pdf`;
  const hasWord = fileExists(wordRel);
  const hasPdf = fileExists(pdfRel);
  const copyPlain = humanizePlainTextForCopy(rawMd).replace(/<\/script/gi, "<\\/script");

  const buttons = [];
  if (hasWord) {
    buttons.push(
      `<a class="btn btn-primary" href="${escapeAttr(relHref(currentHtmlPath, wordRel))}" download>Download Word (.docx)</a>`
    );
  }
  if (hasPdf) {
    buttons.push(
      `<a class="btn btn-secondary" href="${escapeAttr(relHref(currentHtmlPath, pdfRel))}" download>Download PDF</a>`
    );
  }
  buttons.push(
    googleDocsCopyButton(info.slug),
    `<button type="button" class="btn btn-secondary" data-copy-template>Copy text</button>`
  );

  return `<section class="editable-action-bar" aria-label="Get an editable copy">
  <div class="editable-action-bar-head">
    <strong>Get an editable copy</strong>
    <span class="editable-action-bar-hint">Plain-language [Your ...] blanks, ready for Word or Google Docs.</span>
  </div>
  <div class="editable-action-buttons">
    ${buttons.filter(Boolean).join("\n    ")}
  </div>
  <details class="gdocs-disclosure">
    <summary class="gdocs-summary">Open in Google Docs</summary>
    <ol class="gdocs-steps">
      <li>Click <strong>Download Word (.docx)</strong> above.</li>
      <li>Upload the downloaded file to Google Drive.</li>
      <li>Right-click the file in Google Drive and choose <strong>Open with Google Docs</strong> to get your own editable copy.</li>
    </ol>
  </details>
  <script type="text/plain" class="copy-template-source">${copyPlain}</script>
</section>`;
}

function classifyCallout(blockquoteInnerHtml) {
  const match = blockquoteInnerHtml.match(/^\s*<p>\s*<strong>([^<]+)<\/strong>/i);
  if (!match) return null;
  const lead = match[1].trim();
  if (/important|warning|caution|not legal advice|danger|alert|hard rule|completed sample/i.test(lead)) return "callout-warning";
  if (/attribution|copyright|independence|credit/i.test(lead)) return "callout-attribution";
  if (/^(?:note|summary|key|tip|why|reminder|reference|start here|new to|how this)/i.test(lead)) return "callout-note";
  return null;
}

function transformTextNodes(html, transformer) {
  const skipTags = new Set(["code", "pre", "script", "style"]);
  const tagRegex = /(<\/?[a-zA-Z][^>]*>|<!--[\s\S]*?-->)/g;
  const parts = html.split(tagRegex);
  let skipDepth = 0;

  for (let i = 0; i < parts.length; i++) {
    const token = parts[i];
    if (!token) continue;
    if (token.startsWith("<")) {
      const openMatch = token.match(/^<([a-zA-Z0-9-]+)(?:\s|>|\/)/);
      const closeMatch = token.match(/^<\/([a-zA-Z0-9-]+)\s*>/);
      if (openMatch && !token.endsWith("/>")) {
        if (skipTags.has(openMatch[1].toLowerCase())) skipDepth++;
      } else if (closeMatch) {
        if (skipTags.has(closeMatch[1].toLowerCase()) && skipDepth > 0) skipDepth--;
      }
    } else if (skipDepth === 0) {
      parts[i] = transformer(token);
    }
  }
  return parts.join("");
}

function highlightPlaceholders(html) {
  return transformTextNodes(html, (text) =>
    text.replace(/\{\{[A-Z0-9_]+\}\}/g, (match) => `<mark class="ph">${match}</mark>`)
  );
}

function attachDiagramCaptions(html) {
  return html.replace(
    /(<figure class="diagram">[\s\S]*?<\/div>\s*)<\/figure>\s*<p>\s*(?:<em>\s*\(?(Diagram description:[\s\S]*?)\)?\s*<\/em>|<strong>\s*(Diagram description:)\s*<\/strong>([\s\S]*?))\s*<\/p>/gi,
    (_m, figStart, emText, strongLabel, strongRest) => {
      const captionHtml = emText
        ? emText.replace(/^Diagram description:/i, "<strong>Diagram description:</strong>")
        : `<strong>${strongLabel}</strong>${strongRest}`;
      return `${figStart}<figcaption class="diagram-caption">${captionHtml}</figcaption>\n</figure>`;
    }
  );
}

function rewriteHref(href) {
  if (!href) return href;
  if (/^(?:https?:|mailto:|tel:|#)/i.test(href)) return href;
  const hashIdx = href.indexOf("#");
  const pathPart = hashIdx === -1 ? href : href.slice(0, hashIdx);
  const hashPart = hashIdx === -1 ? "" : href.slice(hashIdx);
  if (pathPart.endsWith(".md")) {
    return pathPart.slice(0, -3) + ".html" + hashPart;
  }
  return href;
}

function renderMermaidScripts(currentHtmlPath) {
  const mermaidSrc = relHref(currentHtmlPath, "assets/vendor/mermaid.min.js");
  return `<script src="${escapeAttr(mermaidSrc)}"></script>
<script>
if (window.mermaid) {
  window.mermaid.initialize({
    startOnLoad: true,
    securityLevel: "strict",
    theme: "base",
    themeVariables: {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      fontSize: "15px",
      primaryColor: "#F0F5FA",
      primaryTextColor: "#1F2937",
      primaryBorderColor: "#1E3A5F",
      secondaryColor: "#F0FDF4",
      secondaryTextColor: "#1F2937",
      secondaryBorderColor: "#166534",
      tertiaryColor: "#FFF7ED",
      tertiaryTextColor: "#1F2937",
      tertiaryBorderColor: "#9A3412",
      lineColor: "#4B5563",
      textColor: "#1F2937",
      mainBkg: "#FFFFFF",
      nodeBorder: "#1E3A5F",
      clusterBkg: "#F8FAFC",
      clusterBorder: "#CBD5E1",
      edgeLabelBackground: "#FFFFFF"
    },
    flowchart: { useMaxWidth: true }
  });
}
</script>`;
}

function convertMarkdownPage(mdRelPath, navGroups, pagerOrder) {
  const mdAbsPath = path.join(ROOT, ...mdRelPath.split("/"));
  const outHtmlPath = mdRelPath.replace(/\.md$/, ".html");
  const outAbsPath = path.join(ROOT, ...outHtmlPath.split("/"));
  const rawMd = fs.readFileSync(mdAbsPath, "utf8");

  const usedIds = new Map();
  const tocItems = [];
  let firstH1Html = null;
  let firstH1Text = null;
  let hasMermaid = false;

  function uniqueId(text) {
    const base = slugify(text);
    const count = usedIds.get(base) || 0;
    usedIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  }

  const marked = new Marked({ gfm: true, breaks: false });
  marked.use({
    renderer: {
      heading(text, level) {
        if (level === 1 && firstH1Html === null) {
          firstH1Html = text;
          firstH1Text = stripHtml(text);
          return "";
        }
        const effectiveLevel = level === 1 ? 2 : level;
        const plain = stripHtml(text);
        const id = uniqueId(plain);
        if (effectiveLevel === 2) {
          tocItems.push({ id, text: plain });
        }
        return `<h${effectiveLevel} id="${escapeAttr(id)}">${text}<a class="heading-anchor" href="#${escapeAttr(id)}" aria-label="Link to section: ${escapeAttr(plain)}">#</a></h${effectiveLevel}>\n`;
      },

      code(code, infostring, escaped) {
        const lang = (infostring || "").trim().split(/\s+/)[0]?.toLowerCase() || "";
        if (lang === "mermaid") {
          hasMermaid = true;
          const safe = escaped ? code : escapeHtml(code.replace(/\n$/, ""));
          return `<figure class="diagram">\n<div class="diagram-canvas">\n<pre class="mermaid">${safe}</pre>\n<noscript><p class="diagram-noscript">Interactive diagram requires JavaScript. See the diagram description below for a text version.</p></noscript>\n</div>\n</figure>\n`;
        }
        const safeCode = escaped ? code : escapeHtml(code.replace(/\n$/, "") + "\n");
        const cls = lang ? ` class="language-${escapeAttr(lang)}"` : "";
        if (mdRelPath === "docs/using-with-ai-tools.md") {
          return `<div class="prompt-code-block">\n<div class="prompt-code-bar"><span class="prompt-code-label">Copy-paste prompt</span><button type="button" class="btn-copy-prompt" data-copy-prompt>Copy prompt</button></div>\n<pre><code${cls}>${safeCode}</code></pre>\n</div>\n`;
        }
        return `<pre><code${cls}>${safeCode}</code></pre>\n`;
      },

      blockquote(quote) {
        const calloutClass = classifyCallout(quote);
        if (calloutClass) {
          const icon = CALLOUT_ICONS[calloutClass] || CALLOUT_ICONS["callout-note"];
          return `<div class="callout ${calloutClass}">\n${icon}<div class="callout-body">\n${quote}</div>\n</div>\n`;
        }
        return `<blockquote>\n${quote}</blockquote>\n`;
      },

      checkbox() {
        return "";
      },

      listitem(text, task, checked) {
        if (task) {
          const boxClass = checked ? "task-box is-checked" : "task-box";
          const mark = checked ? "&#10003;" : "";
          const sr = checked ? "Checked: " : "Unchecked: ";
          return `<li class="task-list-item"><span class="${boxClass}" aria-hidden="true">${mark}</span><span class="sr-only">${sr}</span><span class="task-text">${text.trim()}</span></li>\n`;
        }
        return `<li>${text}</li>\n`;
      },

      list(body, ordered, start) {
        const tag = ordered ? "ol" : "ul";
        const startAttr = ordered && start !== 1 ? ` start="${start}"` : "";
        const cls = !ordered && body.includes('class="task-list-item"') ? ' class="task-list"' : "";
        return `<${tag}${cls}${startAttr}>\n${body}</${tag}>\n`;
      },

      table(header, body) {
        const tbody = body ? `<tbody>\n${body}</tbody>\n` : "";
        return `<div class="table-wrap" role="region" aria-label="Scrollable table" tabindex="0">\n<table>\n<thead>\n${header}</thead>\n${tbody}</table>\n</div>\n`;
      },

      tablecell(content, flags) {
        const align = flags.align ? ` style="text-align:${escapeAttr(flags.align)}"` : "";
        if (flags.header) {
          return `<th scope="col"${align}>${content}</th>\n`;
        }
        const empty = content.trim() === "";
        const cls = empty ? ' class="fill-cell"' : "";
        return `<td${cls}${align}>${empty ? "" : content}</td>\n`;
      },

      link(href, title, text) {
        const rewritten = rewriteHref(href || "");
        const titleAttr = title ? ` title="${escapeAttr(title)}"` : "";
        if (/^https?:\/\//i.test(rewritten)) {
          return `<a href="${escapeAttr(rewritten)}"${titleAttr} rel="noopener">${text}<span class="external-indicator" aria-hidden="true">&#8599;</span><span class="sr-only"> (opens external site)</span></a>`;
        }
        return `<a href="${escapeAttr(rewritten)}"${titleAttr}>${text}</a>`;
      },

      image(href, title, text) {
        const alt = text && text.trim() ? text.trim() : "Illustration";
        const titleAttr = title ? ` title="${escapeAttr(title)}"` : "";
        return `<img src="${escapeAttr(href || "")}" alt="${escapeAttr(alt)}"${titleAttr} loading="lazy">`;
      }
    }
  });

  let bodyHtml = marked.parse(rawMd);
  bodyHtml = appendGoogleDocsCopyLinks(bodyHtml, mdRelPath);
  bodyHtml = appendGoogleSheetsCopyLinks(bodyHtml, mdRelPath);
  bodyHtml = attachDiagramCaptions(bodyHtml);
  bodyHtml = highlightPlaceholders(bodyHtml);

  const navCtx = findNavContext(navGroups, outHtmlPath);
  const pageTitlePlain = firstH1Text || navCtx.itemLabel || KIT_NAME;
  const pageTitleHtml = highlightPlaceholders(firstH1Html || escapeHtml(pageTitlePlain));

  const cssHref = relHref(outHtmlPath, "assets/css/site.css");
  const jsHref = relHref(outHtmlPath, "assets/js/site.js");
  const iconHref = relHref(outHtmlPath, "assets/kit-icon.svg");
  const homeHref = relHref(outHtmlPath, "index.html");
  const licenseHref = relHref(outHtmlPath, "LICENSE");
  const contentLicenseHref = relHref(outHtmlPath, "LICENSE-CONTENT.html");

  const navHtml = renderNavHtml(navGroups, outHtmlPath);
  const breadcrumbsHtml = renderBreadcrumbs(outHtmlPath, navCtx, pageTitlePlain);
  const journeyHtml = renderJourneyBlock(mdRelPath, navCtx);
  const editableActionBarHtml = renderEditableActionBar(mdRelPath, outHtmlPath, rawMd);
  const printablePanelHtml = renderPrintablePanel(mdRelPath, outHtmlPath);
  const pageTocHtml = renderPageToc(tocItems);
  const pagerHtml = renderPager(outHtmlPath, pagerOrder);
  const mermaidHtml = hasMermaid ? renderMermaidScripts(outHtmlPath) : "";
  const bodyClassAttr =
    WIDE_PAGES.has(mdRelPath) || mdRelPath.startsWith("docs/states/") ? ' class="wide-page"' : "";

  const fullTitle = pageTitlePlain === KIT_NAME ? KIT_NAME : `${pageTitlePlain} | ${KIT_NAME}`;

  const docHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(fullTitle)}</title>
  <meta name="description" content="${escapeAttr(`${pageTitlePlain} - ${KIT_NAME}`)}">
  <link rel="icon" href="${escapeAttr(iconHref)}" type="image/svg+xml">
  <link rel="stylesheet" href="${escapeAttr(cssHref)}">
</head>
<body${bodyClassAttr}>
  <a class="skip-link" href="#main-content">Skip to main content</a>

  <header class="site-header">
    <div class="header-inner">
      <a class="site-brand" href="${escapeAttr(homeHref)}">
        <img class="site-brand-icon" src="${escapeAttr(iconHref)}" alt="Edtech Vendor Evaluation Kit emblem" width="34" height="34">
        <span>${escapeHtml(KIT_NAME)}</span>
      </a>
      <div class="header-nav">
        <a class="header-link header-link-primary" href="${escapeAttr(relHref(outHtmlPath, "start-here.html"))}">Start here in 15 min</a>
        <a class="header-link" href="${escapeAttr(relHref(outHtmlPath, "docs/vendor-evaluation-rubric.html"))}">Rubric</a>
        <a class="header-link" href="${escapeAttr(relHref(outHtmlPath, "docs/data-privacy-checklist.html"))}">Privacy</a>
        <a class="header-link" href="${escapeAttr(relHref(outHtmlPath, "docs/states/index.html"))}">States</a>
        <a class="header-link" href="${escapeAttr(relHref(outHtmlPath, "docs/pilot-plan-template.html"))}">Pilot</a>
        <a class="header-link" href="${escapeAttr(relHref(outHtmlPath, "docs/vendor-risk-scorer.html"))}">Risk Scorer</a>
      </div>
    </div>
  </header>

  <div class="mobile-nav-wrap">
    <details class="mobile-nav-details">
      <summary class="mobile-nav-summary">Browse kit navigation</summary>
      <div class="mobile-nav-body">
        <nav aria-label="Site navigation (mobile)">
${navHtml}
        </nav>
      </div>
    </details>
  </div>

  <div class="site-shell">
    <aside class="sidebar-desktop" aria-label="Kit sections">
      <nav aria-label="Site navigation">
${navHtml}
      </nav>
    </aside>

    <main id="main-content" class="main-column">
      <article class="doc-card">
        ${breadcrumbsHtml}
        <div class="page-header">
          ${journeyHtml}
          <h1 class="page-title">${pageTitleHtml}</h1>
        </div>
        ${editableActionBarHtml}
        ${printablePanelHtml}
        ${pageTocHtml}
        <div class="doc-content">
${bodyHtml}
        </div>
        ${pagerHtml}
      </article>
    </main>
  </div>

  <footer class="site-footer">
    <div class="footer-inner">
      <p>Content: CC BY 4.0. Code: MIT.</p>
      <div class="footer-links">
        <a href="${escapeAttr(licenseHref)}">Code License (MIT)</a>
        <a href="${escapeAttr(contentLicenseHref)}">Content License (CC BY 4.0)</a>
      </div>
    </div>
  </footer>

  <script src="${escapeAttr(jsHref)}" defer></script>
  ${mermaidHtml}
</body>
</html>
`;

  fs.writeFileSync(outAbsPath, docHtml, "utf8");
  return { outHtmlPath, hasMermaid };
}

// Show the same plain-language blanks as the Word downloads on every rendered page.
// Source Markdown keeps its customization tokens for maintainers.
const READER_TOKEN_LABELS = {
  "DISTRICT_NAME": "[Your district name]",
  "DISTRICT_SHORT_NAME": "[Short district name]",
  "SCHOOL_YEAR": "[School year]",
  "EFFECTIVE_DATE": "[Effective date]",
  "ANNUAL_REVIEW_DATE": "[Annual review date]",
  "CONTACT_EMAIL": "[Contact email]",
  "PRIVACY_CONTACT_EMAIL": "[Privacy contact email]",
  "PROCUREMENT_CONTACT_EMAIL": "[Procurement contact email]",
  "TECH_APPROVAL_URL": "[Approved tools web address]",
  "APPROVED_TOOLS_URL": "[Approved tools web address]",
  "BOARD_NAME": "[Board name]",
  "POLICY_NUMBER": "[Policy number]",
  "BOARD_MEETING_DATE": "[Board meeting date]",
  "SUPERINTENDENT_NAME": "[Superintendent name]",
  "MEMO_AUTHOR": "[Memo author name and title]",
  "STUDENT_HANDBOOK_REF": "[Student handbook policy reference]",
  "EMPLOYEE_HANDBOOK_REF": "[Employee handbook policy reference]",
  "BOARD_THRESHOLD": "[Board approval dollar threshold]",
  "STATE_NAME": "[Your state]"
};
const READER_BRACKET_LABELS = {
  "[District name]": "[Your district name]",
  "[State]": "[Your state]",
  "[YYYY-MM-DD]": "[Date]",
  "[Product Name]": "[Product name]",
  "[__]": "[Enter value]",
  "[Name]": "[Staff member name]",
  "[Role]": "[Owner role]"
};

function readerPlaceholderLabel(key) {
  if (Object.prototype.hasOwnProperty.call(READER_TOKEN_LABELS, key)) {
    return READER_TOKEN_LABELS[key];
  }
  return "[Your " + key.replace(/_/g, " ").toLowerCase() + "]";
}

function renderReaderPlaceholders(source) {
  let out = source
    .replace(/<code>\[District name\]<\/code>\s*\(<code>\{\{DISTRICT_NAME\}\}<\/code>\)/gi, "[Your district name]")
    .replace(/Search the repository for <code>\{\{<\/code> and <code>\[<\/code> placeholders in the templates/g,
      "Search for bracketed fill-in blanks in the templates")
    .replace(/([Ss]earch (?:the entire repository|the repository) for|run a quick search for) <code>\{\{<\/code>/g,
      "$1 any remaining bracketed fill-in blanks, such as [Your district name],")
    .replace(/(<code>\{\{(?:PLACEHOLDER|\.\.\.)\}\}<\/code>|\{\{(?:PLACEHOLDER|\.\.\.)\}\}) (tokens|token|placeholders|placeholder)\b/g,
      (_m, _token, noun) => noun.endsWith("s") ? "bracketed fill-in blanks" : "bracketed fill-in blank")
    .replace(/<code>\{\{(?:PLACEHOLDER|\.\.\.)\}\}<\/code>|\{\{(?:PLACEHOLDER|\.\.\.)\}\}/g, "[Your ...]");

  out = out.replace(/<code>(\[[^<>\n]+\])<\/code>/g, (whole, inner) =>
    Object.prototype.hasOwnProperty.call(READER_BRACKET_LABELS, inner)
      ? '<mark class="ph">' + READER_BRACKET_LABELS[inner] + "</mark>"
      : whole
  );
  out = out.replace(/<code>\s*\{\{([A-Z0-9_]+)\}\}\s*<\/code>/g,
    (_m, key) => '<mark class="ph">' + readerPlaceholderLabel(key) + "</mark>");

  const parts = out.split(/(<!--[\s\S]*?-->|<style\b[^>]*>[\s\S]*?<\/style>|<script\b(?![^>]*type="text\/plain")[^>]*>[\s\S]*?<\/script>|<\/?[a-zA-Z][^>]*>)/gi);
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (!part) continue;
    let next = part.replace(/\{\{([A-Z0-9_]+)\}\}/g, (_m, key) => readerPlaceholderLabel(key));
    if (i % 2 === 0) {
      for (const [oldValue, newValue] of Object.entries(READER_BRACKET_LABELS)) {
        next = next.split(oldValue).join(newValue);
      }
    } else if (!/^<(?:style|script|!--)/i.test(part)) {
      next = next.replace(/\b((?:aria-label|title|alt|content)=")([^"]*)(")/g, (_m, start, value, end) => {
        let updated = value;
        for (const [oldValue, newValue] of Object.entries(READER_BRACKET_LABELS)) {
          updated = updated.split(oldValue).join(newValue);
        }
        return start + updated + end;
      });
    }
    parts[i] = next;
  }
  out = parts.join("");
  return out;
}

function renderAllReaderPlaceholders() {
  function visit(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === ".git" || entry.name === "node_modules") continue;
      const abs = path.join(dir, entry.name);
      const rel = path.relative(ROOT, abs).split(path.sep).join("/");
      if (rel === "assets/vendor") continue;
      if (entry.isDirectory()) {
        visit(abs);
      } else if (entry.isFile() && entry.name.endsWith(".html")) {
        const before = fs.readFileSync(abs, "utf8");
        const after = renderReaderPlaceholders(before);
        if (after !== before) fs.writeFileSync(abs, after, "utf8");
      }
    }
  }
  visit(ROOT);
}

function main() {
  const genStates = buildStates();
  const genPrint = generatePrintables();

  const mdFiles = listMarkdownFiles();
  const navGroups = buildNavGroups();
  const pagerOrder = buildPagerOrder();

  const results = [];
  for (const mdRelPath of mdFiles) {
    results.push(convertMarkdownPage(toPosix(mdRelPath), navGroups, pagerOrder));
  }

  renderAllReaderPlaceholders();

  console.log(
    `Generated ${genStates.length} state privacy Markdown files, ${genPrint.length} printable HTML one-pagers, and ${results.length} rendered site HTML pages.`
  );
}

try {
  main();
} catch (err) {
  console.error("Build failed:", err);
  process.exit(1);
}
