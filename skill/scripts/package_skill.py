#!/usr/bin/env python3
"""package_skill.py — build the distributable FreakySlides skill ZIP.

usage: python3 skill/scripts/package_skill.py [version]

Produces dist/freakyslides-skill-v<version>.zip containing the whole skill/
tree plus LICENSE, README and a manifest, with paths relative to the zip root
(skill/SKILL.md, skill/references/…). Never includes node_modules, tests/out,
private files or secrets.
"""
import re
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
VERSION = sys.argv[1] if len(sys.argv) > 1 else "1.0.0"
OUT_DIR = ROOT / "dist"
OUT_DIR.mkdir(exist_ok=True)
OUT = OUT_DIR / f"freakyslides-skill-v{VERSION}.zip"

SKIP_DIRS = {"node_modules", ".git", "out", "export", "dist", "blind", "preview"}
SKIP_FILES = {".DS_Store"}

files = []
for p in sorted(ROOT.rglob("*")):
    if not p.is_file():
        continue
    rel = p.relative_to(ROOT)
    parts = set(rel.parts)
    # match directory segments (a path like tests/out has segment 'out'), not a slash string
    if parts & SKIP_DIRS or p.name in SKIP_FILES:
        continue
    if "tests" in parts:
        continue
    if not (str(rel).startswith("skill/") or str(rel).startswith("workflows/")
            or str(rel).startswith("resources/") or p.name in {"LICENSE", "README.md"}):
        continue
    files.append(rel)

with zipfile.ZipFile(OUT, "w", zipfile.ZIP_DEFLATED) as z:
    for rel in files:
        z.write(ROOT / rel, str(rel))
    z.writestr("MANIFEST.txt",
               f"FreakySlides skill v{VERSION}\n"
               f"files: {len(files)}\n"
               "Entry: skill/SKILL.md\n")

print(f"wrote {OUT} ({OUT.stat().st_size} bytes, {len(files)} files)")
for rel in files:
    print(" ", rel)
