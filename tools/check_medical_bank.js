// Check the OB/GYN question bank (medical/bank/*.js) and count its questions.
// Run: node tools/check_medical_bank.js   (exit 1 when a question is broken)
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const dir = path.join(__dirname, "..", "medical", "bank");
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(dir, "chapters.js"), "utf8"), ctx);
const B = ctx.window.MEDBANK;
ctx.MEDBANK = B;
const errors = [];
for (const c of B.chapters) {
  for (let k = 1; k <= (c.parts || 1); k++) {
    const name = c.id + (k > 1 ? "-" + k : "") + ".js";
    const f = path.join(dir, name);
    if (!fs.existsSync(f)) { errors.push(`${name}: missing`); continue; }
    try { vm.runInContext(fs.readFileSync(f, "utf8"), ctx, { filename: f }); }
    catch (e) { errors.push(`${name}: ${e.message}`); }
  }
}
const AR = /[؀-ۿ]/;
const stems = new Map();
for (const q of B.questions) {
  const bad = (m) => errors.push(`${q.id}: ${m}`);
  if (typeof q.q !== "string" || q.q.length < 20) bad("question text");
  // Five options, except past-exam questions (keep: true), which keep the
  // exam's own options and order (3 to 15 options).
  const nO = Array.isArray(q.o) ? q.o.length : 0;
  if (q.keep ? nO < 3 || nO > 15 : nO !== 5) bad(q.keep ? "needs 3 to 15 options" : "needs 5 options");
  else if (new Set(q.o.map((x) => x.trim().toLowerCase())).size !== nO) bad("two options are the same");
  if (!Number.isInteger(q.a) || q.a < 0 || q.a >= nO) bad("answer index");
  for (const k of ["r", "ra"]) if (!Array.isArray(q[k]) || q[k].length !== nO || q[k].some((x) => !x || typeof x !== "string")) bad(k + " needs one reason per option");
  for (const k of ["x", "xa", "s"]) if (typeof q[k] !== "string" || q[k].length < 10) bad(k + " missing");
  if (q.ra && q.ra.some((x) => !AR.test(x))) bad("ra not Arabic");
  const isHard = (B.chapters.find((c) => c.id === q.ch) || {}).src === "HARD";
  if (isHard && (typeof q.qa !== "string" || !AR.test(q.qa))) bad("qa (the question in Arabic) missing");
  if (isHard && (!Array.isArray(q.oa) || q.oa.length !== nO || q.oa.some((x, k) => typeof x !== "string" || !x.trim() || (!AR.test(x) && x.toLowerCase() !== String(q.o[k]).toLowerCase())))) bad("oa (the options in Arabic) missing; an option may stay in English only when it is the same text, such as a drug name or a number");
  if (!AR.test(q.xa || "") || !AR.test(q.s || "")) bad("xa or s not Arabic");
  const key = (q.q || "").toLowerCase().replace(/\W+/g, " ").trim();
  if (stems.has(key)) bad("same question as " + stems.get(key));
  stems.set(key, q.id);
}
const by = {};
B.questions.forEach((q) => { by[q.ch] = (by[q.ch] || 0) + 1; });
const pos = [0, 0, 0, 0, 0];
B.questions.filter((q) => !q.keep).forEach((q) => pos[q.a]++);
let o = 0, g = 0, bp = 0, hard = 0;
for (const c of B.chapters) {
  const n = by[c.id] || 0;
  if (c.book === "O") o += n; else g += n;
  if (c.src === "BP") bp += n;
  if (c.src === "HARD") hard += n;
  console.log(`${c.id}  ${String(n).padStart(4)}  ${c.en}`);
}
console.log(`\nObstetrics ${o} · Gynaecology ${g} · Total ${o + g} (hard ${hard}, Ten Teachers ${o + g - bp - hard}, Blueprints ${bp})`);
console.log(`Right answer position A-E (before shuffling): ${pos.join(" ")}`);
// In the hard bank, the right answer should not stand out as the longest
// option (a cue a test-wise candidate would use).
const hardQ = B.questions.filter((q) => !q.keep && (B.chapters.find((c) => c.id === q.ch) || {}).src === "HARD");
const longest = hardQ.filter((q) => { const L = q.o.map((x) => x.length); return L[q.a] === Math.max(...L); });
if (hardQ.length) {
  const share = longest.length / hardQ.length;
  const shortest = hardQ.filter((q) => { const L = q.o.map((x) => x.length); return L[q.a] === Math.min(...L); });
  console.log(`Hard bank: right answer is the longest option in ${longest.length}/${hardQ.length} (${Math.round(100 * share)}%), the shortest in ${shortest.length} (${Math.round(100 * shortest.length / hardQ.length)}%); by chance about 20% each`);
  if (shortest.length / hardQ.length > 0.35) errors.push("hard bank: the right answer is too often the shortest option");
  if (share > 0.35) errors.push("hard bank: the right answer is too often the longest option: " + longest.map((q) => q.id).join(" "));
}
if (errors.length) { console.log("\nErrors:\n" + errors.join("\n")); process.exit(1); }
console.log("OK");
