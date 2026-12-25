#!/usr/bin/env python3
"""make-course-video.sh on Linux (a cloud session): the same video, with Python,
ffmpeg and Playwright in place of the macOS tools.

  python3 shared/sims/recordings/course_video.py <videos folder> <name> [recordings-dir]

It follows make-voice.swift: the first number of a recording's name is the scene
where it starts; the silence around each scene is cut; a pause inside a scene
longer than MAX_PAUSE (0.8 s) is shortened to it; the times of the lines come
from the pauses of the speaker; a recording of ONE scene is never cut. The voice
is twice as loud (LOUDER, +6 dB) and never clipped. A scene without a recording
is silent for about the time that its text needs (a draft: there is no Arabic
voice here). A file lines.json in the recordings dir gives the pauses between the
lines of a scene ({"6": [[8.2, 8.9], …]}, seconds in its recording), when the
pauses alone put a caption at the wrong sentence. SCENE_SHOTS=<dir> also saves the last picture of every scene.
Needs: ffmpeg, numpy, node with playwright.
"""
import json, os, re, subprocess, sys, tempfile
from pathlib import Path
import numpy as np

RATE = 48000
LEAD, PAUSE, SCENE_PAUSE, TAIL = 0.6, 0.35, 0.6, 1.2
MAX_PAUSE = float(os.environ.get("MAX_PAUSE", "0.8"))
FPS = int(os.environ.get("FPS", "30"))
LETTERS = 7.1  # letters a second of the teacher (Lab 5)


def weight(s):
    return max(1, sum(c.isalnum() for c in s))


def read_audio(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-f", "f32le", "-ac", "1", "-ar", str(RATE), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32)


def speech(x):
    """True for every 10 ms that is loud."""
    n = RATE // 100
    f = x[: len(x) // n * n].reshape(-1, n)
    db = 20 * np.log10(np.sqrt((f.astype(np.float64) ** 2).mean(axis=1)) + 1e-9)
    s = np.sort(db)
    floor, peak = s[int((len(s) - 1) * 0.10)], s[int((len(s) - 1) * 0.98)]
    loud = db > max(floor + 6, floor + 0.3 * (peak - floor))
    for a, b in runs(~loud):  # a dip under 80 ms is not a pause
        if a > 0 and b < len(loud) and b - a < 8:
            loud[a:b] = True
    return loud


def runs(mask):
    d = np.diff(np.concatenate([[0], mask.astype(np.int8), [0]]))
    return list(zip(np.flatnonzero(d == 1), np.flatnonzero(d == -1)))


def pauses(loud, a, b, least):
    return [((a + p) / 100, (a + q) / 100) for p, q in runs(~loud[a:b]) if (q - p) / 100 >= least]


def cuts_at(start, end, weights, gaps, reach):
    """Each cut goes to the pause nearest to where the text puts it."""
    total, acc, last, cuts = sum(weights), 0.0, start, []
    per = (end - start) / total
    for w in weights[:-1]:
        acc += w
        want = start + (end - start) * acc / total
        near = [g for g in gaps if g[0] > last + 0.3 and abs(sum(g) / 2 - want) < reach and sum(g) / 2 - last >= 0.5 * w * per and end - sum(g) / 2 >= 0.5 * (total - acc) * per]
        cut = min(near, key=lambda g: abs(sum(g) / 2 - want)) if near else (want, want)
        cuts.append(cut)
        last = cut[1]
    return cuts


def split_scenes(x, name, sc, may_drop_tail):
    """Where each scene of a recording starts and ends, and the times of its lines."""
    loud = speech(x)
    idx = np.flatnonzero(loud)
    if not len(idx):
        sys.exit("course_video: no speech in %s" % name)
    first, last = int(idx[0]), int(idx[-1]) + 1
    t0, t1 = first / 100, last / 100
    gaps = pauses(loud, first, last, 0.8)
    w = [sum(map(weight, s)) for s in sc]
    rate = (t1 - t0) / sum(w)
    m, g = len(sc), len(gaps)
    cost = lambda a, b, j: (b - a - rate * w[j]) ** 2 / (rate * w[j])
    bonus = lambda k: 4 * (gaps[k][1] - gaps[k][0])
    inf = float("inf")
    if m == 1:
        ends = [None]
        if may_drop_tail:
            best = cost(t0, t1, 0)
            for k in range(g):
                v = cost(t0, gaps[k][0], 0) - bonus(k)
                if v < best:
                    best, ends = v, [k]
    elif g >= m - 1:
        dp = [[inf] * g for _ in range(m)]
        back = [[-1] * g for _ in range(m)]
        for k in range(g):
            dp[0][k] = cost(t0, gaps[k][0], 0) - bonus(k)
        for j in range(1, m - 1):
            for k in range(g):
                for h in range(k):
                    v = dp[j - 1][h] + cost(gaps[h][1], gaps[k][0], j) - bonus(k)
                    if v < dp[j][k]:
                        dp[j][k], back[j][k] = v, h
        best, prev, at = inf, -1, None
        for h in range(g):
            if dp[m - 2][h] == inf:
                continue
            v = dp[m - 2][h] + cost(gaps[h][1], t1, m - 1)
            if v < best:
                best, prev, at = v, h, None
            if may_drop_tail:
                for k in range(h + 1, g):
                    d = dp[m - 2][h] + cost(gaps[h][1], gaps[k][0], m - 1) - bonus(k)
                    if d < best:
                        best, prev, at = d, h, k
        chain = [prev]
        for j in range(m - 2, 0, -1):
            chain.append(back[j][chain[-1]])
        ends = chain[::-1] + [at]
    else:
        print("course_video: %s: %d pauses for %d scenes; the scenes are split by their text" % (name, g, m))
        cuts, parts, frm = cuts_at(t0, t1, w, [], 0), [], t0
        for j, lines in enumerate(sc):
            to = cuts[j][0] if j < len(cuts) else t1
            parts.append({"x": x, "a": frm, "b": to, "cuts": cuts_at(frm, to, [weight(s) for s in lines], pauses(loud, int(frm * 100), int(to * 100), 0.18), 1.6), "long": [], "name": name})
            frm = to
        return parts
    parts, frm = [], first
    for j, lines in enumerate(sc):
        to = int(round(gaps[ends[j]][0] * 100)) if ends[j] is not None else last
        k = np.flatnonzero(loud[frm:to])
        a, z = frm + int(k[0]), frm + int(k[-1]) + 1
        parts.append({"x": x, "a": a / 100, "b": z / 100, "name": name, "cuts": cuts_at(a / 100, z / 100, [weight(s) for s in lines], pauses(loud, a, z, 0.18), 1.6),
                      "long": pauses(loud, a, z, MAX_PAUSE + 0.01) if MAX_PAUSE > 0 else []})
        if ends[j] is not None:
            frm = int(round(gaps[ends[j]][1] * 100))
    return parts


def stamp(s):
    ms = round(s * 1000)
    return "%02d:%02d:%02d.%03d" % (ms // 3600000, ms // 60000 % 60, ms // 1000 % 60, ms % 1000)


def main():
    if len(sys.argv) not in (3, 4):
        sys.exit(__doc__)
    folder, name = Path(sys.argv[1]), sys.argv[2]
    scenes = [b.split("\n") for b in re.split(r"\n\s*\n", (folder / (name + "-script.txt")).read_text(encoding="utf-8").strip())]
    scenes = [[l.strip() for l in s if l.strip()] for s in scenes]
    recs = {}
    if len(sys.argv) == 4:
        for f in sorted(Path(sys.argv[3]).iterdir()):
            n = re.search(r"\d+", f.name)
            if f.suffix.lower() in (".m4a", ".mp3", ".wav", ".aif", ".aiff", ".caf", ".mp4", ".ogg", ".opus", ".aac", ".m4b") and n:
                if int(n.group()) in recs:
                    sys.exit("course_video: two recordings for scene %s: %s and %s" % (n.group(), recs[int(n.group())].name, f.name))
                recs[int(n.group())] = f
    parts, starts = {}, sorted(s for s in recs if 1 <= s <= len(scenes))
    for j, s in enumerate(starts):
        upto = min(starts[j + 1] - 1, len(scenes)) if j + 1 < len(starts) else len(scenes)
        for o, part in enumerate(split_scenes(read_audio(recs[s]), recs[s].name, scenes[s - 1:upto], upto > s and upto < len(scenes))):
            parts[s + o] = part
    exact = Path(sys.argv[3]) / "lines.json" if len(sys.argv) == 4 else None
    for s, cuts in (json.loads(exact.read_text()) if exact and exact.exists() else {}).items():
        if int(s) in parts and len(cuts) == len(scenes[int(s) - 1]) - 1:
            parts[int(s)]["cuts"] = [tuple(c) for c in cuts]
    voice, t, end, n, timing, vtt = [], LEAD, 0.0, 0, [], "WEBVTT\n"  # voice: (start, samples)
    for i, scene in enumerate(scenes):
        if i:
            t += SCENE_PAUSE
        start, lines, part = t, [], parts.get(i + 1)
        if part:
            x = part["x"]
            a, b = max(0, part["a"] - 0.12), min(len(x) / RATE, part["b"] + 0.2)
            pieces, frm = [], a
            for q in part["long"]:
                if q[0] > a and q[1] < b:
                    pieces.append((frm, q[0] + MAX_PAUSE / 2))
                    frm = q[1] - MAX_PAUSE / 2
            pieces.append((frm, b))
            at, places = t, []
            for p, q in pieces:
                places.append(at)
                voice.append((at, x[int(p * RATE):int(q * RATE)]))
                at += q - p

            def place(v):
                for (p, q), s0 in zip(pieces, places):
                    if v <= q:
                        return s0 + max(0, v - p)
                return at
            bounds = [(part["a"],) * 2] + part["cuts"] + [(part["b"],) * 2]
            for j, line in enumerate(scene):
                lines.append({"text": line, "start": place(bounds[j][1]), "end": place(bounds[j + 1][0])})
            end = at
        else:
            for line in scene:
                lines.append({"text": line, "start": t, "end": t + 0.4 + weight(line) / LETTERS})
                end = lines[-1]["end"]
                t = end + PAUSE
        t = end + PAUSE
        for l in lines:
            n += 1
            vtt += "\n%d\n%s --> %s\n%s\n" % (n, stamp(l["start"]), stamp(l["end"]), l["text"])
        timing.append({"start": start, "lines": lines})
    total = end + TAIL
    mix = np.zeros(int(total * RATE) + 1, dtype=np.float32)
    for at, x in voice:
        k = int(at * RATE)
        fade = min(len(x) // 2, RATE // 200)  # 5 ms: no click at a cut
        x = x.copy()
        if fade:
            x[:fade] *= np.linspace(0, 1, fade)
            x[-fade:] *= np.linspace(1, 0, fade)
        mix[k:k + len(x)] += x[: len(mix) - k]
    with tempfile.TemporaryDirectory(prefix="course-video-") as tmp:
        tmp = Path(tmp)
        (folder / (name + ".vtt")).write_text(vtt, encoding="utf-8")
        (tmp / "timing.json").write_text(json.dumps({"total": total, "scenes": timing}, ensure_ascii=False), encoding="utf-8")
        mix.tofile(tmp / "voice.f32")
        subprocess.run(["node", str(Path(__file__).with_name("record-frames.js")), str(folder / (name + ".html")), str(tmp / "timing.json"), str(tmp / "frames"), str(FPS), str(folder / (name + ".png"))], check=True)
        gain = os.environ.get("LOUDER", "+6") if parts else "+0"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(tmp / "frames" / "list.txt"), "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", str(tmp / "voice.f32"),
                        "-af", "volume=%sdB,alimiter=limit=0.7:level=false" % gain.lstrip("+"), "-c:a", "aac", "-b:a", "48k", "-c:v", "libx264", "-preset", "medium", "-crf", "24", "-tune", "stillimage", "-pix_fmt", "yuv420p",
                        "-vf", "fps=%d,tpad=stop_mode=clone:stop_duration=30" % FPS, "-r", str(FPS), "-t", "%.3f" % total, "-movflags", "+faststart", str(folder / (name + ".mp4"))], check=True)
    print("course_video: %d lines in %d scenes (%d recorded), %d:%02d" % (n, len(scenes), len(parts), total // 60, total % 60))
    for i, s in enumerate(timing):
        print("  scene %2d: %5.1f s  %s" % (i + 1, s["lines"][-1]["end"] - s["start"], parts[i + 1]["name"] if i + 1 in parts else "(silent draft)"))


if __name__ == "__main__":
    main()
