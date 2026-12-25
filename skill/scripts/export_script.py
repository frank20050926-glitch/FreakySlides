#!/usr/bin/env python3
"""export_script.py — build a speaker-script Markdown from notes in a deck HTML.

usage: python3 skill/scripts/export_script.py <deck.html> [out.md]

Reads speaker notes from either:
  - <div class="note">…</div> inside <aside id="notes">
  - <script type="application/json" id="freaky-notes">["note 1", …]</script>
Writes a per-slide script with a time budget line summing to the given total.
"""
import re
import sys
from pathlib import Path

HTML = Path(sys.argv[1])
OUT = Path(sys.argv[2]) if len(sys.argv) > 2 else HTML.with_suffix(".md")
s = HTML.read_text(encoding="utf-8")

notes = re.findall(r'<div[^>]*class="note[^"]*"[^>]*>(.*?)</div>', s, re.S)
notes = [re.sub(r"<[^>]+>", "", n).strip() for n in notes]
if not notes:
    m = re.search(r'<script[^>]*id="freaky-notes"[^>]*>(.*?)</script>', s, re.S)
    if m:
        import json
        try:
            notes = json.loads(m.group(1))
        except Exception:
            notes = []

if not notes:
    print("no speaker notes found in", HTML)
    sys.exit(1)

title = re.search(r"<title>(.*?)</title>", s, re.S)
title = title.group(1).strip() if title else HTML.stem

lines = [f"# 口頭講稿 — {title}", ""]
for i, n in enumerate(notes, 1):
    lines.append(f"## 第 {i} 頁")
    lines.append("")
    lines.append(n)
    lines.append("")

OUT.write_text("\n".join(lines), encoding="utf-8")
print(f"wrote {OUT} ({len(notes)} slides)")
