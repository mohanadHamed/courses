#!/usr/bin/env python3
"""usage: python3 tools/medical_bank/setqa.py <file-id> <translations.txt>

Writes qa (the question in Arabic) into medical/bank/<file-id>.js: line k of
the text file is the Arabic of question k. It replaces an existing qa line or
inserts one after the q line."""
import json
import pathlib
import sys

fid, txt = sys.argv[1:3]
f = pathlib.Path(__file__).resolve().parents[2] / "medical" / "bank" / (fid + ".js")
ar = [s.strip() for s in pathlib.Path(txt).read_text(encoding="utf-8").split("\n") if s.strip()]
out, k = [], 0
for line in f.read_text(encoding="utf-8").split("\n"):
    if line.startswith("qa: "):
        continue
    out.append(line)
    if line.startswith("q: "):
        if k >= len(ar):
            sys.exit(f"{fid}: no translation for question {k + 1}")
        out.append("qa: " + json.dumps(ar[k], ensure_ascii=False) + ",")
        k += 1
if k != len(ar):
    sys.exit(f"{fid}: {len(ar)} translations for {k} questions")
f.write_text("\n".join(out), encoding="utf-8")
print(f"{fid}: {k} questions translated")
