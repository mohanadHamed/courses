// The pictures of a course video on Linux (course_video.py): like record-video.ts,
// but with Playwright, and each picture is taken once and shown for its time.
//   node record-frames.js <page.html> <timing.json> <frames-dir> <fps> <poster.png>
// It writes the pictures and list.txt (ffmpeg concat). SCENE_SHOTS=<dir>: the end of every scene.
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
const [page, timingPath, dir, fpsArg, poster] = process.argv.slice(2), fps = Number(fpsArg), T = JSON.parse(fs.readFileSync(timingPath, "utf8")), PAGES = 4;
(async () => {
  fs.mkdirSync(dir, { recursive: true });
  const b = await chromium.launch({ args: ["--allow-file-access-from-files"] }), c = await b.newContext({ viewport: { width: 1280, height: 720 } });
  const open = async () => { const p = await c.newPage(); p.on("pageerror", (e) => { console.error("video page:", String(e)); process.exitCode = 1; }); await p.goto("file://" + path.resolve(page)); await p.evaluate(async (t) => { await document.fonts.ready; window.TIMING = t; drawAt(0); await videoReady(); }, T); return p; };
  const pages = await Promise.all(Array.from({ length: PAGES }, open));
  // The frames where the picture changes: from the key of drawAt (video-kit.js), without drawing.
  const total = Math.ceil(T.total * fps), key = (t) => { let s = 0; T.scenes.forEach((x, i) => { if (t >= x.start) s = i; }); let k = 0; T.scenes[s].lines.forEach((l, j) => { if (t >= l.start) k = j; }); const p = Math.max(0, t - T.scenes[s].lines[k].start); return s + "|" + k + "|" + (p < 0.5 ? Math.floor(p * 30) : "s"); };
  const shots = []; let last = "";
  for (let i = 0; i < total; i++) { const k = key(i / fps); if (k !== last) shots.push({ i, n: 1 }); else shots[shots.length - 1].n++; last = k; }
  const take = async (p, t, file, clean) => { await p.evaluate(async ([t, c]) => { drawAt(t, c); await videoReady(); }, [t, !!clean]); await p.screenshot({ path: file }); };
  let next = 0;
  await Promise.all(pages.map(async (p) => { while (next < shots.length) { const s = shots[next++]; await take(p, s.i / fps, path.join(dir, String(s.i).padStart(5, "0") + ".png")); } }));
  const name = (s) => String(s.i).padStart(5, "0") + ".png";
  fs.writeFileSync(path.join(dir, "list.txt"), shots.map((s) => `file '${name(s)}'\nduration ${(s.n / fps).toFixed(5)}`).join("\n") + `\nfile '${name(shots[shots.length - 1])}'\n`);
  const end = (i) => (i + 1 < T.scenes.length ? T.scenes[i + 1].start : T.total) - 0.05;
  await take(pages[0], end(0), poster, true);
  if (process.env.SCENE_SHOTS) { fs.mkdirSync(process.env.SCENE_SHOTS, { recursive: true }); for (let i = 0; i < T.scenes.length; i++) await take(pages[0], end(i), path.join(process.env.SCENE_SHOTS, "scene-" + String(i + 1).padStart(2, "0") + ".png"), true); }
  console.log(`record-frames: ${total} frames, ${shots.length} pictures`);
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
