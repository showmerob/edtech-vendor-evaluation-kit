#!/usr/bin/env python3
"""
Generate editable Word (.docx), print-ready PDF (.pdf), Excel (.xlsx),
Starter Word Kit (.zip), and AI Prompt Bundle (.zip) files for the
Edtech Vendor Evaluation Kit.

Run from the repository root:
  uv run --with python-docx --with openpyxl python3 tools/build_downloads.py
"""

from __future__ import annotations

import csv
import html
import os
import re
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path
from typing import Any

from docx import Document
from docx.enum.table import WD_ALIGN_VERTICAL, WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_COLOR_INDEX
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn
from docx.shared import Inches, Pt, RGBColor
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

ROOT = Path(__file__).resolve().parent.parent
DOWNLOADS_DIR = ROOT / "downloads"
WORD_DIR = DOWNLOADS_DIR / "word"
PDF_DIR = DOWNLOADS_DIR / "pdf"
EXCEL_DIR = DOWNLOADS_DIR / "excel"

EDGE_BIN = Path("/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge")

REPO_SLUG = "edtech-vendor-evaluation-kit"
KIT_NAME = "Edtech Vendor Evaluation Kit"

CORE_TEMPLATES: list[dict[str, str]] = [
    {
        "source": "docs/vendor-evaluation-rubric.md",
        "slug": "vendor-evaluation-rubric",
        "title": "Scored Vendor Evaluation Rubric",
    },
    {
        "source": "docs/data-privacy-checklist.md",
        "slug": "data-privacy-checklist",
        "title": "Edtech Data Privacy Checklist",
    },
    {
        "source": "docs/pilot-plan-template.md",
        "slug": "pilot-plan-template",
        "title": "Edtech Pilot Plan Template",
    },
    {
        "source": "docs/evaluation-process.md",
        "slug": "evaluation-process",
        "title": "Step-by-Step Vendor Evaluation Process",
    },
    {
        "source": "docs/essa-evidence-of-effectiveness.md",
        "slug": "essa-evidence-of-effectiveness",
        "title": "ESSA Evidence of Effectiveness Review Module",
    },
    {
        "source": "docs/two-contract-ai-verification.md",
        "slug": "two-contract-ai-verification",
        "title": "Two-Contract AI Vendor Verification and PII Minimization",
    },
    {
        "source": "templates/vendor-privacy-questionnaire.md",
        "slug": "vendor-privacy-questionnaire",
        "title": "Short Vendor Privacy and Security Questionnaire",
    },
]

SAMPLE_DOCS: list[dict[str, str]] = [
    {
        "source": "docs/sample-pilot-plan.md",
        "slug": "sample-pilot-plan",
        "title": "Completed Sample: Oak Ridge Public Schools Math Pilot Plan",
    },
]

CSV_SHEETS: list[dict[str, str]] = [
    {
        "source": "templates/ai-data-payload-field-disclosure.csv",
        "slug": "ai-data-payload-field-disclosure",
        "sheet_name": "AI Payload Disclosure",
    },
    {
        "source": "templates/capability-matrix.csv",
        "slug": "capability-matrix",
        "sheet_name": "Capability Matrix",
    },
    {
        "source": "templates/dpa-term-checklist.csv",
        "slug": "dpa-term-checklist",
        "sheet_name": "DPA Term Checklist",
    },
    {
        "source": "templates/vendor-rubric-scoring-sheet.csv",
        "slug": "vendor-rubric-scoring-sheet",
        "sheet_name": "Rubric Scoring Sheet",
    },
]

TOKEN_MAP: dict[str, str] = {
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
    "STATE_NAME": "[Your state]",
}

BRACKET_MAP: dict[str, str] = {
    "[District name]": "[Your district name]",
    "[State]": "[Your state]",
    "[YYYY-MM-DD]": "[Date]",
    "[Product Name]": "[Product name]",
    "[__]": "[Enter value]",
    "[Name]": "[Staff member name]",
    "[Date]": "[Date]",
    "[Role]": "[Owner role]",
}

NAVY_HEX = "1E3A5F"
NAVY_RGB = RGBColor(0x1E, 0x3A, 0x5F)
DARK_TEXT_RGB = RGBColor(0x1F, 0x29, 0x37)
MUTED_RGB = RGBColor(0x4B, 0x55, 0x63)


def sanitize_dashes(text: str) -> str:
    """Ensure zero em dashes (U+2014) or en dashes (U+2013) appear anywhere."""
    text = re.sub(r"\s*\u2014\s*", " - ", text)
    text = text.replace("\u2013", "-")
    return text


def humanize_placeholders(md_text: str) -> str:
    """Replace {{TOKEN}} and technical bracketed placeholders with plain-language blanks."""
    text = sanitize_dashes(md_text)

    # Collapse paired duplicate like `[District name]` (`{{DISTRICT_NAME}}`)
    text = re.sub(
        r"`?\[District name\]`?\s*\(`?\{\{DISTRICT_NAME\}\}`?\)",
        "[Your district name]",
        text,
        flags=re.IGNORECASE,
    )

    def replace_token(match: re.Match[str]) -> str:
        key = match.group(1)
        if key in TOKEN_MAP:
            return TOKEN_MAP[key]
        pretty = key.replace("_", " ").lower()
        return f"[Your {pretty}]"

    # Replace backticked and bare {{TOKENS}}
    text = re.sub(r"`\{\{([A-Z0-9_]+)\}\}`", replace_token, text)
    text = re.sub(r"\{\{([A-Z0-9_]+)\}\}", replace_token, text)

    # Replace backticked bracket placeholders like `[YYYY-MM-DD]` or `[Product Name]`
    def replace_backtick_bracket(match: re.Match[str]) -> str:
        inner = match.group(1)
        if inner in BRACKET_MAP:
            return BRACKET_MAP[inner]
        return inner

    text = re.sub(r"`(\[[^\n`]+\])`", replace_backtick_bracket, text)

    # Replace bare technical brackets in BRACKET_MAP
    for old, new in BRACKET_MAP.items():
        text = text.replace(old, new)

    return text


def strip_markdown_links(text: str) -> str:
    """Convert [label](url) to label (preserving readable text cleanly)."""
    return re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r"\1", text)


def parse_markdown_blocks(md_text: str) -> list[dict[str, Any]]:
    """Parse GFM Markdown into structured blocks for Word and clean PDF rendering."""
    lines = md_text.splitlines()
    blocks: list[dict[str, Any]] = []
    i = 0
    n = len(lines)

    while i < n:
        line = lines[i]
        stripped = line.strip()

        if not stripped:
            i += 1
            continue

        # Horizontal rule
        if re.match(r"^([-*_])\1{2,}$", stripped):
            blocks.append({"type": "hr"})
            i += 1
            continue

        # Fenced code block
        if stripped.startswith("```"):
            lang = stripped[3:].strip().lower()
            code_lines: list[str] = []
            i += 1
            while i < n and not lines[i].strip().startswith("```"):
                code_lines.append(lines[i])
                i += 1
            if i < n:
                i += 1
            if lang == "mermaid":
                # Skip raw Mermaid syntax in Word/PDF; the diagram description paragraph follows
                continue
            blocks.append({"type": "code", "lang": lang, "text": "\n".join(code_lines)})
            continue

        # Heading
        h_match = re.match(r"^(#{1,4})\s+(.*)$", stripped)
        if h_match:
            level = len(h_match.group(1))
            blocks.append({"type": "heading", "level": level, "text": h_match.group(2).strip()})
            i += 1
            continue

        # Blockquote / Callout
        if stripped.startswith(">"):
            q_lines: list[str] = []
            while i < n and lines[i].strip().startswith(">"):
                q_lines.append(re.sub(r"^>\s?", "", lines[i].strip()))
                i += 1
            q_text = "\n".join(q_lines).strip()
            tone = "note"
            if re.search(
                r"\*\*(?:important|warning|caution|not legal advice|hard rule|alert)",
                q_text,
                flags=re.IGNORECASE,
            ):
                tone = "warning"
            blocks.append({"type": "callout", "tone": tone, "text": q_text})
            continue

        # Pipe Table
        if (
            "|" in stripped
            and i + 1 < n
            and re.match(r"^\|?[\s:\-|]+\|[\s:\-|]*$", lines[i + 1].strip())
        ):
            def split_row(row_str: str) -> list[str]:
                r = row_str.strip()
                if r.startswith("|"):
                    r = r[1:]
                if r.endswith("|"):
                    r = r[:-1]
                # Split on unescaped pipes
                cells = re.split(r"(?<!\\)\|", r)
                return [c.replace("\\|", "|").strip() for c in cells]

            headers = split_row(lines[i])
            i += 2  # skip header + separator
            rows: list[list[str]] = []
            while i < n and lines[i].strip().startswith("|"):
                row_cells = split_row(lines[i])
                while len(row_cells) < len(headers):
                    row_cells.append("")
                rows.append(row_cells[: len(headers)])
                i += 1
            blocks.append({"type": "table", "headers": headers, "rows": rows})
            continue

        # Unordered / task list
        if re.match(r"^(\s*)[-*]\s+", line):
            items: list[dict[str, Any]] = []
            while i < n and re.match(r"^(\s*)[-*]\s+", lines[i]):
                m = re.match(r"^(\s*)[-*]\s+(.*)$", lines[i])
                assert m is not None
                indent = len(m.group(1)) // 2
                content = m.group(2).strip()
                task_m = re.match(r"^\[([ xX])\]\s+(.*)$", content)
                if task_m:
                    checked = task_m.group(1).lower() == "x"
                    items.append(
                        {"indent": indent, "task": True, "checked": checked, "text": task_m.group(2)}
                    )
                else:
                    items.append({"indent": indent, "task": False, "text": content})
                i += 1
            blocks.append({"type": "ul", "items": items})
            continue

        # Ordered list
        if re.match(r"^(\s*)\d+\.\s+", line):
            items = []
            while i < n and re.match(r"^(\s*)\d+\.\s+", lines[i]):
                m = re.match(r"^(\s*)(\d+)\.\s+(.*)$", lines[i])
                assert m is not None
                indent = len(m.group(1)) // 2
                items.append({"indent": indent, "num": m.group(2), "text": m.group(3).strip()})
                i += 1
            blocks.append({"type": "ol", "items": items})
            continue

        # Paragraph (collect consecutive plain lines)
        p_lines = [stripped]
        i += 1
        while i < n:
            nxt = lines[i]
            ns = nxt.strip()
            if (
                not ns
                or ns.startswith("#")
                or ns.startswith(">")
                or ns.startswith("```")
                or re.match(r"^([-*_])\1{2,}$", ns)
                or re.match(r"^(\s*)[-*]\s+", nxt)
                or re.match(r"^(\s*)\d+\.\s+", nxt)
                or (
                    "|" in ns
                    and i + 1 < n
                    and re.match(r"^\|?[\s:\-|]+\|[\s:\-|]*$", lines[i + 1].strip())
                )
            ):
                break
            p_lines.append(ns)
            i += 1

        para_text = " ".join(p_lines)
        # Convert standalone diagram description into a neat callout
        if re.match(r"^\*Diagram description:", para_text, flags=re.IGNORECASE):
            clean_desc = para_text.strip("*").strip()
            blocks.append({"type": "callout", "tone": "note", "text": f"**{clean_desc[:20]}**{clean_desc[20:]}"})
        else:
            blocks.append({"type": "paragraph", "text": para_text})

    return blocks


def is_fill_blank(bracket_text: str) -> bool:
    """Identify bracketed fill-in blanks vs. empty checkbox markers."""
    inner = bracket_text[1:-1].strip()
    if not inner or inner in {"x", "X"}:
        return False
    return True


def tokenize_inline(text: str) -> list[tuple[str, str]]:
    """
    Tokenize inline markdown into (kind, value) tuples:
    kinds: 'text', 'bold', 'italic', 'code', 'blank'
    """
    cleaned = strip_markdown_links(text)
    cleaned = cleaned.replace("[ ]", "\u2610").replace("[x]", "\u2611").replace("[X]", "\u2611")
    pattern = re.compile(r"(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\[\]]+\])")
    tokens: list[tuple[str, str]] = []
    pos = 0
    for m in pattern.finditer(cleaned):
        if m.start() > pos:
            tokens.append(("text", cleaned[pos : m.start()]))
        tok = m.group(0)
        if tok.startswith("**") and tok.endswith("**"):
            inner = tok[2:-2]
            # Check if bold wraps a blank
            if inner.startswith("[") and inner.endswith("]") and is_fill_blank(inner):
                tokens.append(("blank", inner))
            else:
                tokens.append(("bold", inner))
        elif tok.startswith("*") and tok.endswith("*"):
            tokens.append(("italic", tok[1:-1]))
        elif tok.startswith("`") and tok.endswith("`"):
            tokens.append(("code", tok[1:-1]))
        elif tok.startswith("[") and tok.endswith("]") and is_fill_blank(tok):
            tokens.append(("blank", tok))
        else:
            tokens.append(("text", tok))
        pos = m.end()
    if pos < len(cleaned):
        tokens.append(("text", cleaned[pos:]))
    return tokens


def set_cell_shading(cell: Any, fill_hex: str) -> None:
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    tc_pr.append(shd)


def set_cell_margins(cell: Any, top: int = 80, bottom: int = 80, left: int = 110, right: int = 110) -> None:
    tc_pr = cell._tc.get_or_add_tcPr()
    tc_mar = OxmlElement("w:tcMar")
    for side, val in [("top", top), ("bottom", bottom), ("left", left), ("right", right)]:
        node = OxmlElement(f"w:{side}")
        node.set(qn("w:w"), str(val))
        node.set(qn("w:type"), "dxa")
        tc_mar.append(node)
    tc_pr.append(tc_mar)


def set_table_borders(table: Any, color_hex: str = "CBD5E1") -> None:
    tbl_pr = table._tbl.tblPr
    borders = parse_xml(
        f'<w:tblBorders {nsdecls("w")}>'
        f'<w:top w:val="single" w:sz="4" w:space="0" w:color="{color_hex}"/>'
        f'<w:left w:val="single" w:sz="4" w:space="0" w:color="{color_hex}"/>'
        f'<w:bottom w:val="single" w:sz="4" w:space="0" w:color="{color_hex}"/>'
        f'<w:right w:val="single" w:sz="4" w:space="0" w:color="{color_hex}"/>'
        f'<w:insideH w:val="single" w:sz="4" w:space="0" w:color="{color_hex}"/>'
        f'<w:insideV w:val="single" w:sz="4" w:space="0" w:color="{color_hex}"/>'
        f"</w:tblBorders>"
    )
    tbl_pr.append(borders)


def set_row_repeat_header(row: Any) -> None:
    tr_pr = row._tr.get_or_add_trPr()
    tr_pr.append(OxmlElement("w:tblHeader"))


def set_row_cant_split(row: Any) -> None:
    tr_pr = row._tr.get_or_add_trPr()
    tr_pr.append(OxmlElement("w:cantSplit"))


def add_inline_runs(
    paragraph: Any,
    text: str,
    font_size_pt: float = 10.0,
    base_color: RGBColor = DARK_TEXT_RGB,
    force_bold: bool = False,
) -> None:
    for kind, val in tokenize_inline(text):
        run = paragraph.add_run(val)
        run.font.name = "Calibri"
        run.font.size = Pt(font_size_pt)
        run.font.color.rgb = base_color
        if force_bold:
            run.bold = True
        if kind == "bold":
            run.bold = True
        elif kind == "italic":
            run.italic = True
        elif kind == "code":
            run.font.name = "Consolas"
            run.font.size = Pt(max(font_size_pt - 0.5, 8.5))
            run.font.color.rgb = NAVY_RGB
        elif kind == "blank":
            run.bold = True
            run.font.color.rgb = NAVY_RGB
            run.font.highlight_color = WD_COLOR_INDEX.YELLOW


def add_callout_box_docx(doc: Document, text: str, tone: str = "note") -> None:
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    cell = tbl.cell(0, 0)
    cell.width = Inches(7.0)
    fill = "FFF7ED" if tone == "warning" else "F0F5FA"
    border_left = "9A3412" if tone == "warning" else NAVY_HEX
    border_other = "FED7AA" if tone == "warning" else "BDD3E8"
    set_cell_shading(cell, fill)
    set_cell_margins(cell, top=110, bottom=110, left=160, right=140)
    tc_pr = cell._tc.get_or_add_tcPr()
    borders = parse_xml(
        f'<w:tcBorders {nsdecls("w")}>'
        f'<w:top w:val="single" w:sz="4" w:space="0" w:color="{border_other}"/>'
        f'<w:left w:val="single" w:sz="24" w:space="0" w:color="{border_left}"/>'
        f'<w:bottom w:val="single" w:sz="4" w:space="0" w:color="{border_other}"/>'
        f'<w:right w:val="single" w:sz="4" w:space="0" w:color="{border_other}"/>'
        f"</w:tcBorders>"
    )
    tc_pr.append(borders)
    set_row_cant_split(tbl.rows[0])

    paragraphs = [p.strip() for p in text.split("\n") if p.strip()]
    for idx, p_text in enumerate(paragraphs):
        p = cell.paragraphs[0] if idx == 0 else cell.add_paragraph()
        p.paragraph_format.space_before = Pt(0 if idx == 0 else 4)
        p.paragraph_format.space_after = Pt(2 if idx < len(paragraphs) - 1 else 0)
        p.paragraph_format.line_spacing = 1.15
        add_inline_runs(p, p_text, font_size_pt=9.5)

    spacer = doc.add_paragraph()
    spacer.paragraph_format.space_before = Pt(0)
    spacer.paragraph_format.space_after = Pt(4)


def build_docx(md_path: Path, out_docx: Path, is_sample: bool = False) -> None:
    raw = md_path.read_text(encoding="utf-8")
    friendly_md = humanize_placeholders(raw)
    blocks = parse_markdown_blocks(friendly_md)

    doc = Document()

    # Configure page setup (US Letter, 0.75 inch margins)
    for section in doc.sections:
        section.page_width = Inches(8.5)
        section.page_height = Inches(11.0)
        section.top_margin = Inches(0.7)
        section.bottom_margin = Inches(0.7)
        section.left_margin = Inches(0.75)
        section.right_margin = Inches(0.75)

        # Clean footer
        footer = section.footer
        fp = footer.paragraphs[0]
        fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
        frun = fp.add_run(
            f"{KIT_NAME}  |  Content: CC BY 4.0  |  Not legal advice"
        )
        frun.font.name = "Calibri"
        frun.font.size = Pt(8.5)
        frun.font.color.rgb = MUTED_RGB

    normal_style = doc.styles["Normal"]
    normal_style.font.name = "Calibri"
    normal_style.font.size = Pt(10.5)
    normal_style.font.color.rgb = DARK_TEXT_RGB

    first_heading_done = False

    def add_instruction_banner() -> None:
        if is_sample:
            note = (
                "**Completed Sample (Fictional District):** This document shows a filled-in example "
                "for Oak Ridge Public Schools. Do not adopt it as-is. Use the blank editable template "
                "for your district."
            )
            add_callout_box_docx(doc, note, tone="warning")
        else:
            note = (
                "**How to use this editable Word template:** Replace every highlighted [bracketed blank] "
                "with your district's information, delete this instruction box when finished, and save "
                "your copy. Prefer Google Docs? Upload this .docx file to Google Drive, right-click it, "
                "and select Open with Google Docs."
            )
            add_callout_box_docx(doc, note, tone="note")

    for block in blocks:
        btype = block["type"]

        if btype == "heading":
            level = block["level"]
            text = strip_markdown_links(block["text"])
            p = doc.add_paragraph()
            p.paragraph_format.keep_with_next = True
            if level == 1:
                p.paragraph_format.space_before = Pt(0)
                p.paragraph_format.space_after = Pt(8)
                run = p.add_run(text)
                run.font.name = "Calibri"
                run.font.size = Pt(18)
                run.bold = True
                run.font.color.rgb = NAVY_RGB
                # Add bottom accent border to Title
                p_pr = p._p.get_or_add_pPr()
                p_bdr = parse_xml(
                    f'<w:pBdr {nsdecls("w")}><w:bottom w:val="single" w:sz="12" w:space="4" w:color="{NAVY_HEX}"/></w:pBdr>'
                )
                p_pr.append(p_bdr)
                if not first_heading_done:
                    first_heading_done = True
                    add_instruction_banner()
            elif level == 2:
                p.paragraph_format.space_before = Pt(13)
                p.paragraph_format.space_after = Pt(4)
                run = p.add_run(text)
                run.font.name = "Calibri"
                run.font.size = Pt(13)
                run.bold = True
                run.font.color.rgb = NAVY_RGB
            elif level == 3:
                p.paragraph_format.space_before = Pt(9)
                p.paragraph_format.space_after = Pt(3)
                run = p.add_run(text)
                run.font.name = "Calibri"
                run.font.size = Pt(11)
                run.bold = True
                run.font.color.rgb = RGBColor(0x15, 0x2C, 0x4A)
            else:
                p.paragraph_format.space_before = Pt(7)
                p.paragraph_format.space_after = Pt(2)
                run = p.add_run(text)
                run.font.name = "Calibri"
                run.font.size = Pt(10.5)
                run.bold = True
                run.font.color.rgb = DARK_TEXT_RGB

        elif btype == "paragraph":
            if not first_heading_done:
                first_heading_done = True
                add_instruction_banner()
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(0)
            p.paragraph_format.space_after = Pt(6)
            p.paragraph_format.line_spacing = 1.15
            add_inline_runs(p, block["text"], font_size_pt=10.0)

        elif btype == "callout":
            add_callout_box_docx(doc, block["text"], tone=block["tone"])

        elif btype == "ul":
            for item in block["items"]:
                p = doc.add_paragraph()
                left_in = 0.22 + (item["indent"] * 0.22)
                p.paragraph_format.left_indent = Inches(left_in)
                p.paragraph_format.first_line_indent = Inches(-0.18)
                p.paragraph_format.space_before = Pt(0)
                p.paragraph_format.space_after = Pt(3)
                p.paragraph_format.line_spacing = 1.13
                if item.get("task"):
                    prefix = "\u2611  " if item.get("checked") else "\u2610  "
                else:
                    prefix = "\u2022  "
                prun = p.add_run(prefix)
                prun.font.name = "Calibri"
                prun.font.size = Pt(10.0)
                prun.font.color.rgb = NAVY_RGB
                add_inline_runs(p, item["text"], font_size_pt=10.0)
            if doc.paragraphs:
                doc.paragraphs[-1].paragraph_format.space_after = Pt(6)

        elif btype == "ol":
            for item in block["items"]:
                p = doc.add_paragraph()
                left_in = 0.25 + (item["indent"] * 0.22)
                p.paragraph_format.left_indent = Inches(left_in)
                p.paragraph_format.first_line_indent = Inches(-0.22)
                p.paragraph_format.space_before = Pt(0)
                p.paragraph_format.space_after = Pt(3)
                p.paragraph_format.line_spacing = 1.13
                nrun = p.add_run(f"{item['num']}. ")
                nrun.font.name = "Calibri"
                nrun.font.size = Pt(10.0)
                nrun.bold = True
                nrun.font.color.rgb = NAVY_RGB
                add_inline_runs(p, item["text"], font_size_pt=10.0)
            if doc.paragraphs:
                doc.paragraphs[-1].paragraph_format.space_after = Pt(6)

        elif btype == "table":
            headers = block["headers"]
            rows = block["rows"]
            ncols = len(headers)
            if ncols == 0:
                continue

            tbl = doc.add_table(rows=1 + len(rows), cols=ncols)
            tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
            tbl.autofit = True
            set_table_borders(tbl, "CBD5E1")

            # Font size scales gently for wider tables
            table_font = 8.2 if ncols >= 7 else (8.8 if ncols >= 5 else 9.3)

            # Header row
            hdr_row = tbl.rows[0]
            set_row_repeat_header(hdr_row)
            set_row_cant_split(hdr_row)
            for c_idx, h_text in enumerate(headers):
                cell = hdr_row.cells[c_idx]
                cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
                set_cell_shading(cell, NAVY_HEX)
                set_cell_margins(cell, top=75, bottom=75, left=80, right=80)
                p = cell.paragraphs[0]
                p.paragraph_format.space_before = Pt(0)
                p.paragraph_format.space_after = Pt(0)
                p.paragraph_format.line_spacing = 1.08
                clean_h = strip_markdown_links(h_text).replace("**", "")
                run = p.add_run(clean_h)
                run.font.name = "Calibri"
                run.font.size = Pt(table_font)
                run.bold = True
                run.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)

            # Body rows
            for r_idx, r_data in enumerate(rows):
                row = tbl.rows[r_idx + 1]
                set_row_cant_split(row)
                bg = "F8FAFC" if r_idx % 2 == 1 else "FFFFFF"
                for c_idx, c_text in enumerate(r_data):
                    cell = row.cells[c_idx]
                    cell.vertical_alignment = WD_ALIGN_VERTICAL.TOP
                    set_cell_shading(cell, bg)
                    set_cell_margins(cell, top=65, bottom=65, left=80, right=80)
                    p = cell.paragraphs[0]
                    p.paragraph_format.space_before = Pt(0)
                    p.paragraph_format.space_after = Pt(0)
                    p.paragraph_format.line_spacing = 1.1
                    add_inline_runs(p, c_text, font_size_pt=table_font)

            spacer = doc.add_paragraph()
            spacer.paragraph_format.space_before = Pt(0)
            spacer.paragraph_format.space_after = Pt(5)

        elif btype == "code":
            add_callout_box_docx(doc, block["text"], tone="note")

        elif btype == "hr":
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(4)
            p.paragraph_format.space_after = Pt(4)
            p_pr = p._p.get_or_add_pPr()
            p_bdr = parse_xml(
                f'<w:pBdr {nsdecls("w")}><w:bottom w:val="single" w:sz="6" w:space="2" w:color="CBD5E1"/></w:pBdr>'
            )
            p_pr.append(p_bdr)

    out_docx.parent.mkdir(parents=True, exist_ok=True)
    doc.save(str(out_docx))


def inline_to_html(text: str) -> str:
    """Render inline markdown tokens to clean HTML with highlighted blanks."""
    parts: list[str] = []
    for kind, val in tokenize_inline(text):
        esc = html.escape(val)
        if kind == "bold":
            parts.append(f"<strong>{esc}</strong>")
        elif kind == "italic":
            parts.append(f"<em>{esc}</em>")
        elif kind == "code":
            parts.append(f"<code>{esc}</code>")
        elif kind == "blank":
            parts.append(f'<span class="blank">{esc}</span>')
        else:
            parts.append(esc)
    return "".join(parts)


def blocks_to_pdf_html(blocks: list[dict[str, Any]], title: str, is_sample: bool = False) -> str:
    body_parts: list[str] = []
    first_heading_done = False

    def instruction_html() -> str:
        if is_sample:
            return (
                '<div class="callout callout-warning">'
                "<strong>Completed Sample (Fictional District):</strong> This is a filled-in example "
                "for Oak Ridge Public Schools showing what a finished document looks like. Do not adopt "
                "it as-is; use the blank editable template for your district."
                "</div>"
            )
        return (
            '<div class="callout callout-note">'
            "<strong>How to use this template:</strong> Download the Word (.docx) version to fill in "
            "each highlighted <span class=\"blank\">[bracketed blank]</span> with your district's details, "
            "or print this PDF for team review and note-taking."
            "</div>"
        )

    for block in blocks:
        btype = block["type"]
        if btype == "heading":
            lvl = block["level"]
            text_html = inline_to_html(block["text"])
            body_parts.append(f"<h{lvl}>{text_html}</h{lvl}>")
            if lvl == 1 and not first_heading_done:
                first_heading_done = True
                body_parts.append(instruction_html())
        elif btype == "paragraph":
            if not first_heading_done:
                first_heading_done = True
                body_parts.append(instruction_html())
            body_parts.append(f"<p>{inline_to_html(block['text'])}</p>")
        elif btype == "callout":
            cls = "callout-warning" if block["tone"] == "warning" else "callout-note"
            paras = [
                f"<p>{inline_to_html(p.strip())}</p>"
                for p in block["text"].split("\n")
                if p.strip()
            ]
            body_parts.append(f'<div class="callout {cls}">{"".join(paras)}</div>')
        elif btype == "ul":
            lis: list[str] = []
            for item in block["items"]:
                if item.get("task"):
                    box = "&#9745;" if item.get("checked") else "&#9744;"
                    lis.append(
                        f'<li class="task-item"><span class="task-box">{box}</span> {inline_to_html(item["text"])}</li>'
                    )
                else:
                    lis.append(f"<li>{inline_to_html(item['text'])}</li>")
            cls = ' class="task-list"' if any(i.get("task") for i in block["items"]) else ""
            body_parts.append(f"<ul{cls}>{''.join(lis)}</ul>")
        elif btype == "ol":
            lis = [f"<li>{inline_to_html(item['text'])}</li>" for item in block["items"]]
            body_parts.append(f"<ol>{''.join(lis)}</ol>")
        elif btype == "table":
            headers = block["headers"]
            rows = block["rows"]
            wide_cls = ' class="compact-table"' if len(headers) >= 7 else ""
            ths = "".join(
                f"<th>{html.escape(strip_markdown_links(h).replace('**', ''))}</th>"
                for h in headers
            )
            trs: list[str] = []
            for r in rows:
                tds = "".join(f"<td>{inline_to_html(c)}</td>" for c in r)
                trs.append(f"<tr>{tds}</tr>")
            body_parts.append(
                f"<table{wide_cls}><thead><tr>{ths}</tr></thead><tbody>{''.join(trs)}</tbody></table>"
            )
        elif btype == "code":
            body_parts.append(f"<pre><code>{html.escape(block['text'])}</code></pre>")
        elif btype == "hr":
            body_parts.append("<hr>")

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>{html.escape(title)} | {html.escape(KIT_NAME)}</title>
  <style>
    @page {{ size: letter portrait; margin: 0.6in 0.65in; }}
    * {{ box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }}
    body {{
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      font-size: 9.8pt;
      line-height: 1.42;
      color: #1F2937;
      margin: 0;
    }}
    h1 {{
      font-size: 17.5pt;
      color: #1E3A5F;
      border-bottom: 2.5px solid #1E3A5F;
      padding-bottom: 6px;
      margin: 0 0 10px;
    }}
    h2 {{
      font-size: 12.5pt;
      color: #1E3A5F;
      margin: 15px 0 6px;
      border-bottom: 1px solid #CBD5E1;
      padding-bottom: 3px;
      break-after: avoid;
      page-break-after: avoid;
    }}
    h3 {{
      font-size: 10.6pt;
      color: #152C4A;
      margin: 11px 0 4px;
      break-after: avoid;
      page-break-after: avoid;
    }}
    h4 {{
      font-size: 10pt;
      color: #1F2937;
      margin: 8px 0 3px;
      break-after: avoid;
    }}
    p {{ margin: 0 0 7px; }}
    ul, ol {{ margin: 0 0 8px; padding-left: 20px; }}
    li {{ margin-bottom: 3px; }}
    ul.task-list {{ list-style: none; padding-left: 4px; }}
    li.task-item {{ padding-left: 2px; }}
    .task-box {{ color: #1E3A5F; font-weight: 700; margin-right: 4px; }}
    .callout {{
      border-radius: 5px;
      padding: 8px 11px;
      margin: 8px 0 10px;
      font-size: 9.2pt;
      break-inside: avoid;
      page-break-inside: avoid;
    }}
    .callout p:last-child {{ margin-bottom: 0; }}
    .callout-note {{
      background: #F0F5FA;
      border: 1px solid #BDD3E8;
      border-left: 4px solid #1E3A5F;
    }}
    .callout-warning {{
      background: #FFF7ED;
      border: 1px solid #FED7AA;
      border-left: 4px solid #9A3412;
    }}
    table {{
      width: 100%;
      border-collapse: collapse;
      margin: 7px 0 11px;
      font-size: 8.6pt;
      line-height: 1.3;
    }}
    table.compact-table {{
      font-size: 7.4pt;
    }}
    thead {{ display: table-header-group; }}
    tr {{ break-inside: avoid; page-break-inside: avoid; }}
    th, td {{
      border: 1px solid #CBD5E1;
      padding: 4.5px 6px;
      text-align: left;
      vertical-align: top;
      word-wrap: break-word;
    }}
    th {{
      background: #1E3A5F;
      color: #FFFFFF;
      font-weight: 700;
    }}
    tbody tr:nth-child(even) td {{
      background: #F8FAFC;
    }}
    code {{
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 8.8pt;
      background: #F1F5F9;
      padding: 1px 3px;
      border-radius: 3px;
      color: #1E3A5F;
    }}
    pre {{
      background: #F8FAFC;
      border: 1px solid #CBD5E1;
      border-radius: 4px;
      padding: 8px;
      white-space: pre-wrap;
      font-size: 8.5pt;
      break-inside: avoid;
    }}
    .blank {{
      background: #FEF3C7;
      color: #1E3A5F;
      font-weight: 700;
      padding: 0 3px;
      border-radius: 2px;
    }}
    hr {{ border: 0; border-top: 1px solid #CBD5E1; margin: 10px 0; }}
    footer {{
      margin-top: 14px;
      padding-top: 6px;
      border-top: 1px solid #CBD5E1;
      font-size: 8pt;
      color: #4B5563;
      display: flex;
      justify-content: space-between;
    }}
  </style>
</head>
<body>
{"".join(body_parts)}
<footer>
  <span>{html.escape(KIT_NAME)}</span>
  <span>Content: CC BY 4.0 | Not legal advice</span>
</footer>
</body>
</html>
"""


def render_pdf_with_edge(html_content: str, out_pdf: Path, tmp_dir: Path, slug: str) -> None:
    if not EDGE_BIN.exists():
        raise RuntimeError(f"Microsoft Edge binary not found at {EDGE_BIN}")
    tmp_html = tmp_dir / f"{slug}.html"
    tmp_html.write_text(html_content, encoding="utf-8")
    out_pdf.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [
            str(EDGE_BIN),
            "--headless=new",
            "--disable-gpu",
            "--no-sandbox",
            "--run-all-compositor-stages-before-draw",
            "--no-pdf-header-footer",
            "--print-to-pdf-no-header",
            f"--print-to-pdf={out_pdf}",
            f"file://{tmp_html}",
        ],
        check=True,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
    )


def build_excel_from_csv(csv_path: Path, out_xlsx: Path, sheet_name: str) -> None:
    wb = Workbook()
    ws = wb.active
    ws.title = sheet_name[:31]

    with csv_path.open("r", encoding="utf-8", newline="") as f:
        rows = list(csv.reader(f))

    if not rows:
        return

    header_fill = PatternFill(start_color=NAVY_HEX, end_color=NAVY_HEX, fill_type="solid")
    zebra_fill = PatternFill(start_color="F8FAFC", end_color="F8FAFC", fill_type="solid")
    white_fill = PatternFill(start_color="FFFFFF", end_color="FFFFFF", fill_type="solid")

    header_font = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
    body_font = Font(name="Calibri", size=10, color="1F2937")
    bold_body_font = Font(name="Calibri", size=10, bold=True, color="1E3A5F")

    thin = Side(border_style="thin", color="CBD5E1")
    border = Border(left=thin, right=thin, top=thin, bottom=thin)

    ncols = max(len(r) for r in rows)
    col_max_lens = [12] * ncols

    for r_idx, row in enumerate(rows, start=1):
        # Pad row to ncols
        padded = list(row) + [""] * (ncols - len(row))
        is_header = r_idx == 1
        is_total = (not is_header) and len(padded) > 0 and padded[0].strip().lower() == "total"
        max_lines = 1

        for c_idx, raw_val in enumerate(padded, start=1):
            val = sanitize_dashes(raw_val)
            cell = ws.cell(row=r_idx, column=c_idx, value=val)
            cell.border = border
            if is_header:
                cell.fill = header_fill
                cell.font = header_font
                cell.alignment = Alignment(horizontal="left", vertical="center", wrap_text=True)
            else:
                cell.fill = zebra_fill if (r_idx % 2 == 1) else white_fill
                cell.font = bold_body_font if (is_total or c_idx == 1) else body_font
                cell.alignment = Alignment(horizontal="left", vertical="top", wrap_text=True)

            val_len = len(val)
            if val_len > col_max_lens[c_idx - 1]:
                col_max_lens[c_idx - 1] = val_len

        # Track approximate wrapped height after computing widths later

    # Set clean auto-fitted column widths
    final_widths: list[float] = []
    for c_idx, max_len in enumerate(col_max_lens, start=1):
        width = max(14, min(max_len + 4, 42))
        ws.column_dimensions[get_column_letter(c_idx)].width = width
        final_widths.append(width)

    # Set comfortable row heights so wrapped text is never clipped
    for r_idx in range(1, len(rows) + 1):
        max_lines = 1
        for c_idx in range(1, ncols + 1):
            val = str(ws.cell(row=r_idx, column=c_idx).value or "")
            if not val:
                continue
            eff_w = max(final_widths[c_idx - 1] - 3, 10)
            lines_needed = sum(max(1, (len(seg) + int(eff_w) - 1) // int(eff_w)) for seg in val.splitlines())
            if lines_needed > max_lines:
                max_lines = lines_needed
        if r_idx == 1:
            ws.row_dimensions[r_idx].height = max(26, max_lines * 16 + 8)
        else:
            ws.row_dimensions[r_idx].height = max(20, max_lines * 15 + 6)

    ws.freeze_panes = "A2"
    ws.auto_filter.ref = f"A1:{get_column_letter(ncols)}{len(rows)}"
    ws.page_setup.orientation = ws.ORIENTATION_LANDSCAPE
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True

    out_xlsx.parent.mkdir(parents=True, exist_ok=True)
    wb.save(str(out_xlsx))


def build_starter_word_zip(word_files: list[Path], out_zip: Path) -> None:
    out_zip.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(out_zip, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for wf in word_files:
            zf.write(wf, arcname=wf.name)


def build_ai_prompt_bundle_zip(out_zip: Path) -> None:
    readme_text = sanitize_dashes(
        f"""EDTECH VENDOR EVALUATION KIT - AI PROMPT BUNDLE
================================================

WHAT IS IN THIS ZIP
-------------------
This bundle contains the 7 core Markdown templates and 4 CSV worksheets from the
{KIT_NAME} so you can upload only the files you need into your district-approved
AI assistant (such as Google Gemini, NotebookLM, ChatGPT Edu, Claude, or
Microsoft 365 Copilot).

IMPORTANT PRIVACY AND REVIEW RULES
----------------------------------
1. NEVER upload student personally identifiable information (PII), staff personal
   data, confidential vendor contracts, proposals, pricing sheets, or signed
   Data Privacy Agreements (DPAs) to consumer AI tools.
2. Use only PUBLIC vendor documentation (published privacy policies, trust
   centers, public security pages, and help centers) for early AI screening.
3. Humans review all output: check every draft side by side against this kit
   and your state's student data privacy page, and confirm legal/contract terms
   with your district's privacy officer and legal counsel.
4. On this kit's 0 to 5 evidence scale, public documentation alone scores at
   most 2 until verified live or tested with district data.

QUICK-START COPY-PASTE PROMPTS
------------------------------

PROMPT 1: Screen a Vendor's Public Privacy & Security Pages (2 Minutes)
-----------------------------------------------------------------------
Use only the uploaded Edtech Vendor Evaluation Kit files (data-privacy-checklist.md
and two-contract-ai-verification.md) and the public vendor text below. Do not invent
laws, certifications, or features, and remind me this is not legal advice.

1. Check the pasted public vendor text for [Product Name] against the Required items
   in data-privacy-checklist.md.
2. List what is publicly addressed vs. what still needs written proof (signed DPA,
   SOC 2 Type II or ISO 27001 report, subprocessor list, WCAG 2.1 AA ACR/VPAT, and
   upstream AI Contract 2 terms if AI features exist).
3. Cap any claim supported only by public documentation at score 2 out of 5.
4. Keep all bracketed blanks intact and flag items for our privacy officer and counsel.

Public vendor documentation (public web pages only, no NDA reports or signed DPAs):
[Paste public privacy policy, trust center, or security page text here]


PROMPT 2: Draft a 6-Week Pilot Plan From Your District's Needs
--------------------------------------------------------------
Use only pilot-plan-template.md and evaluation-process.md from the uploaded kit files
and the non-sensitive context below. Do not invent baseline numbers or legal claims.

1. Draft a pilot plan following all sections of pilot-plan-template.md.
2. Keep every mandatory entry criterion intact (especially signed DPA before any
   student data moves).
3. Turn my unverified risks into scripted acceptance tests with role-based owners.
4. Leave clear [bracketed blanks] wherever I have not supplied a value.

Non-sensitive pilot context (no student or staff PII):
- Product category: [e.g., Middle School Math Practice Platform]
- Pilot scope: [e.g., 2 schools, 6 weeks]
- Problem of practice: [1 to 2 sentences]
- Top 3 risks to test: [e.g., SIS/OneRoster transfer sync, AI features off by default, screen reader access]


PROMPT 3: Compare 2 to 3 Finalists on Your Must-Have Capability List
--------------------------------------------------------------------
Use only vendor-evaluation-rubric.md and capability-matrix.csv from the uploaded kit
files plus my non-confidential demo notes below. Do not invent features or scores.

1. Build a comparison table using the kit's exact status labels (Ships today, Partial,
   Planned or exploring, Gap, Not shown or unverified) and evidence source labels.
2. Flag any row with Uneven evidence (live demo vs. public docs only).
3. List every Must-have row not proven live by any vendor, and write one demo question
   or pilot acceptance test for each.

Non-confidential capability needs and vendor notes (no PII or confidential pricing):
[Paste your Must-have items and demo observations here]


PROMPT 4: Pull Your State's Privacy Requirements to Confirm
-----------------------------------------------------------
Also upload ONLY your own state's file from docs/states/<state>.md (never all 51 at once),
alongside data-privacy-checklist.md and dpa-term-checklist.csv.

Use only our uploaded state file, data-privacy-checklist.md, and dpa-term-checklist.csv.
Do not use outside knowledge to add statutes or citations, and remind me this is not
legal advice.

1. Summarize what our state file says about K-12 vendor student privacy laws.
2. List the vendor obligations, contract terms, and district checklist additions from
   that file, and note any items marked for local legal verification.
3. Map those items to data-privacy-checklist.md and dpa-term-checklist.csv so our
   team can add them to our local screening packet.
"""
    )

    out_zip.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(out_zip, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("README-AI-PROMPTS.txt", readme_text)
        for item in CORE_TEMPLATES:
            src = ROOT / item["source"]
            if src.exists():
                zf.write(src, arcname=src.name)
        for item in CSV_SHEETS:
            src = ROOT / item["source"]
            if src.exists():
                zf.write(src, arcname=src.name)


def main() -> int:
    WORD_DIR.mkdir(parents=True, exist_ok=True)
    PDF_DIR.mkdir(parents=True, exist_ok=True)
    EXCEL_DIR.mkdir(parents=True, exist_ok=True)

    word_outputs: list[Path] = []
    pdf_outputs: list[Path] = []
    excel_outputs: list[Path] = []

    with tempfile.TemporaryDirectory() as tmp_str:
        tmp_dir = Path(tmp_str)

        # 1. Core templates -> .docx + .pdf
        for item in CORE_TEMPLATES:
            src = ROOT / item["source"]
            if not src.exists():
                raise FileNotFoundError(f"Core template missing: {src}")
            slug = item["slug"]
            out_docx = WORD_DIR / f"{slug}.docx"
            out_pdf = PDF_DIR / f"{slug}.pdf"

            build_docx(src, out_docx, is_sample=False)
            word_outputs.append(out_docx)

            friendly_md = humanize_placeholders(src.read_text(encoding="utf-8"))
            blocks = parse_markdown_blocks(friendly_md)
            pdf_html = blocks_to_pdf_html(blocks, item["title"], is_sample=False)
            render_pdf_with_edge(pdf_html, out_pdf, tmp_dir, slug)
            pdf_outputs.append(out_pdf)
            print(f"  built word/{out_docx.name} and pdf/{out_pdf.name}")

        # 2. Sample document (if present) -> .pdf + .docx (kept outside Starter Word ZIP)
        for item in SAMPLE_DOCS:
            src = ROOT / item["source"]
            if not src.exists():
                continue
            slug = item["slug"]
            out_docx = WORD_DIR / f"{slug}.docx"
            out_pdf = PDF_DIR / f"{slug}.pdf"

            build_docx(src, out_docx, is_sample=True)
            friendly_md = humanize_placeholders(src.read_text(encoding="utf-8"))
            blocks = parse_markdown_blocks(friendly_md)
            pdf_html = blocks_to_pdf_html(blocks, item["title"], is_sample=True)
            render_pdf_with_edge(pdf_html, out_pdf, tmp_dir, slug)
            pdf_outputs.append(out_pdf)
            print(f"  built sample word/{out_docx.name} and pdf/{out_pdf.name}")

    # 3. CSV -> Excel (.xlsx)
    for item in CSV_SHEETS:
        src = ROOT / item["source"]
        if not src.exists():
            raise FileNotFoundError(f"CSV file missing: {src}")
        out_xlsx = EXCEL_DIR / f"{item['slug']}.xlsx"
        build_excel_from_csv(src, out_xlsx, item["sheet_name"])
        excel_outputs.append(out_xlsx)
        print(f"  built excel/{out_xlsx.name}")

    # 4. Starter Word Kit ZIP (ONLY the 7 core .docx files)
    starter_zip = DOWNLOADS_DIR / f"{REPO_SLUG}-starter-word-kit.zip"
    build_starter_word_zip(word_outputs, starter_zip)
    print(f"  built {starter_zip.name} ({len(word_outputs)} core .docx files)")

    # 5. AI Prompt Bundle ZIP
    ai_zip = DOWNLOADS_DIR / f"{REPO_SLUG}-ai-prompt-bundle.zip"
    build_ai_prompt_bundle_zip(ai_zip)
    print(f"  built {ai_zip.name}")

    print(
        f"Downloads build complete: {len(word_outputs)} core Word files, "
        f"{len(pdf_outputs)} PDFs, {len(excel_outputs)} Excel workbooks, 2 ZIP bundles."
    )
    return 0



def check_drive_copy_mapping() -> None:
    """Warn when a downloadable template has no Google Drive copy mapped.

    The Google Docs and Google Sheets copy links come from
    data/google-drive-copies.json. Completed sample documents are not hosted in Drive.
    """
    import json

    mapping_path = ROOT / "data" / "google-drive-copies.json"
    if not mapping_path.exists():
        print("WARNING: data/google-drive-copies.json is missing; no Google Drive copy links can be built.")
        return
    mapping = json.loads(mapping_path.read_text(encoding="utf-8"))
    docs = set((mapping.get("docs") or {}).keys())
    sheets = set((mapping.get("sheets") or {}).keys())
    word_dir = DOWNLOADS_DIR / "word"
    excel_dir = DOWNLOADS_DIR / "excel"
    word = {p.stem for p in word_dir.glob("*.docx") if not p.stem.startswith("sample-")} if word_dir.exists() else set()
    excel = {p.stem for p in excel_dir.glob("*.xlsx")} if excel_dir.exists() else set()
    problems = []
    for slug in sorted(word - docs):
        problems.append(f"Word template '{slug}' has no Google Doc ID in data/google-drive-copies.json")
    for slug in sorted(excel - sheets):
        problems.append(f"Excel tracker '{slug}' has no Google Sheet ID in data/google-drive-copies.json")
    for slug in sorted(docs - word):
        problems.append(f"Google Doc mapping '{slug}' has no matching downloads/word/{slug}.docx")
    for slug in sorted(sheets - excel):
        problems.append(f"Google Sheet mapping '{slug}' has no matching downloads/excel/{slug}.xlsx")
    for kind in ("docs", "sheets"):
        for slug, entry in (mapping.get(kind) or {}).items():
            if not (entry or {}).get("id"):
                problems.append(f"Mapping '{slug}' has an empty Drive ID")
    if problems:
        for p in problems:
            print(f"WARNING: {p}")
        print("WARNING: Update the Drive copies and data/google-drive-copies.json (see AGENTS.md).")
    else:
        print(f"Google Drive copy mapping OK: {len(docs)} Docs and {len(sheets)} Sheets mapped.")

if __name__ == "__main__":
    code = main()
    check_drive_copy_mapping()
    sys.exit(code)
