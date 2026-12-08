#!/usr/bin/env python3
"""usage: python3 tools/medical_bank/setoa.py <file-id> <translations.txt>

Writes oa (the five options in Arabic, in the order of o) into
medical/bank/<file-id>.js: line k of the text file is question k, its five
translations separated by " | ". It replaces an existing oa line or inserts
one after the o line."""
import json
import pathlib
import sys

fid, txt = sys.argv[1:3]
f = pathlib.Path(__file__).resolve().parents[2] / "medical" / "bank" / (fid + ".js")
rows = [s.strip() for s in pathlib.Path(txt).read_text(encoding="utf-8").split("\n") if s.strip()]
ar = []
for n, row in enumerate(rows, 1):
    parts = [p.strip() for p in row.split("|")]
    if len(parts) != 5 or not all(parts):
        sys.exit(f"{fid}: line {n} has {len(parts)} options, not 5")
    ar.append(parts)
out, k = [], 0
for line in f.read_text(encoding="utf-8").split("\n"):
    if line.startswith("oa: "):
        continue
    out.append(line)
    if line.startswith("o: "):
        if k >= len(ar):
            sys.exit(f"{fid}: no translation for question {k + 1}")
        out.append("oa: " + json.dumps(ar[k], ensure_ascii=False) + ",")
        k += 1
if k != len(ar):
    sys.exit(f"{fid}: {len(ar)} translations for {k} questions")
f.write_text("\n".join(out), encoding="utf-8")
print(f"{fid}: options of {k} questions translated")
