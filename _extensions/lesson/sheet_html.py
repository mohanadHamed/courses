#!/usr/bin/env python3
"""Make the downloadable HTML worksheets: <prefix>_lectureN_sheet.html.

The teacher's request of 2026-12-12: students copied code and text from the
worksheet PDF by selecting it with the mouse, which is slow and drops words
and lines. The HTML worksheet has the same steps and pictures as the PDF,
and a copy button on every text that the student types in the real app
(sheet_html.lua says which), so nobody selects text with the mouse.

- One self-contained file (the pictures, styles and script inside it): the
  teacher downloads it once and sends it to the desktops of the lab
  computers, and it opens without the Internet.
- Only from `course.worksheet-html-from: N` (courses/<slug>/_metadata.yml):
  the worksheets of Lecture N and later get one. Older worksheets keep only
  their PDF. The PDF stays for every worksheet (its links are already on the
  university platform).
- banner.lua shows "Worksheet (HTML)" next to "Worksheet (PDF)" on the page,
  and shortcodes.lua an "HTML" link on the course page, for the same files.

Project post-render step: after download_names.py, before build_stamp.py.
It runs `quarto pandoc` (the pandoc of Quarto) on lesson-NN-sheet.qmd with
sheet_html.lua and sheet-template.html. Only the Python standard library.
"""

import glob
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SITE_URL = "https://mohanadhamed.github.io/courses/"


def course_setting(text, key):
    m = re.search(r'^\s+%s:\s*"?([^"\s#]+)"?' % re.escape(key), text, re.M)
    return m.group(1) if m else None


def pandoc_cmd():
    quarto = os.environ.get("QUARTO_BIN_PATH")
    if quarto:
        for name in ("quarto", "quarto.cmd", "quarto.exe"):
            exe = os.path.join(quarto, name)
            if os.path.exists(exe):
                return [exe, "pandoc"]
    return ["quarto", "pandoc"]


def build(qmd, out_path, metadata, page_url):
    week_dir = os.path.dirname(qmd)
    cmd = pandoc_cmd() + [
        qmd,
        "--from", "markdown",
        "--to", "html5",
        "--standalone",
        "--embed-resources",
        "--template", os.path.join(HERE, "sheet-template.html"),
        "--lua-filter", os.path.join(HERE, "sheet_html.lua"),
        "--metadata-file", metadata,
        "--resource-path", week_dir,
        "--metadata", "page-url=" + page_url,
        "--output", out_path,
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    for line in (res.stderr or "").splitlines():
        if line.strip():
            print("  " + line)
    if res.returncode != 0:
        print("sheet_html: FAILED for %s (exit %d)" % (qmd, res.returncode))
        return False
    return True


def main():
    project_dir = os.environ.get("QUARTO_PROJECT_DIR") or os.getcwd()
    out_dir = os.path.join(project_dir, os.environ.get("QUARTO_PROJECT_OUTPUT_DIR", "_site"))
    made, failed = 0, 0
    for meta_path in sorted(glob.glob(os.path.join(project_dir, "courses", "*", "_metadata.yml"))):
        with open(meta_path, encoding="utf-8") as f:
            text = f.read()
        start = course_setting(text, "worksheet-html-from")
        if not start:
            continue
        slug = os.path.basename(os.path.dirname(meta_path))
        prefix = course_setting(text, "file-prefix") or slug.replace("-", "_")
        for qmd in sorted(glob.glob(os.path.join(project_dir, "courses", slug, "week-*", "lesson-*-sheet.qmd"))):
            n = int(re.search(r"lesson-(\d+)-sheet\.qmd$", qmd).group(1))
            if n < int(start):
                continue
            week = os.path.basename(os.path.dirname(qmd))
            target_dir = os.path.join(out_dir, "courses", slug, week)
            # Only where the site was rendered (a render of one page skips the others).
            if not os.path.isdir(target_dir):
                continue
            name = "%s_lecture%d_sheet.html" % (prefix, n)
            page_url = "%scourses/%s/%s/lesson-%02d.html" % (SITE_URL, slug, week, n)
            print("sheet_html: %s/%s/%s" % (slug, week, name))
            if build(qmd, os.path.join(target_dir, name), meta_path, page_url):
                made += 1
            else:
                failed += 1
    print("sheet_html: made %d HTML worksheet(s)" % made)
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
