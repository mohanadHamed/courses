// The practice exam of a paper midterm (courses/<slug>/midterm-prep.qmd).
// It looks like the paper exam: the same parts (A, B, C), the same kinds of
// questions and the same marks, but every exam is a new random set from the
// bank of the course (courses/<slug>/prep/midterm-bank.js, window.PREP_BANK).
//
// The bank:
//   { key, title, units: {1: "Unit 1 · …"}, minutes: 50, words: [[en, ar]],
//     parts: [
//       { id: "A", title, note, kind: "mcq", pick: {unit: count}, pool: [mcq] },
//       { id: "B", title, note, pool: [question] },          // one question
//       { id: "C", title, note, slots: [[question], …] } ] }  // one per slot
//   mcq:      { u, q, o: [right, wrong, …], why }  (the page mixes the options)
//   question: { u, lead, fig, items: [item], steps, why }
//   item:     { kind: "num", text, answer: 15 | [15, 16], tol, unit, marks, u }
//             { kind: "vec", text, answer: [3, 4], tol, marks, u }   // ( x , y )
//             { kind: "pick", text, options: [right, …], marks, order, u }
//               (order: the options in the order to show; else mixed)
//             { kind: "rows", text, choices: […], rows: [{t, a, given}], each, u }
//   Any mcq or question may be a function that returns one (random numbers);
//   the exam keeps what it returned, so a reload shows the same exam.
// One try for each question ("Check"); the page marks it at once and shows
// the right answer and the steps. Unchecked answers are marked at the end.
// Nothing is sent: the attempt stays in this browser (localStorage).
(() => {
  const B = window.PREP_BANK;
  const app = document.getElementById("pp-app");
  if (!B || !app) return;
  const KEY = B.key;
  const MIN = B.minutes || 50;
  const LETTERS = "ABCDE";

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const make = (x) => (typeof x === "function" ? x() : JSON.parse(JSON.stringify(x)));
  const fmt = (m) => (Number.isInteger(m) ? String(m) : m.toFixed(1));
  const ar = (s) => `<span dir="rtl" lang="ar">${s}</span>`;
  let st = null, timer = null;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* private window */ } };
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { return null; } };
  const clear = () => { try { localStorage.removeItem(KEY); } catch (e) { /* nothing */ } };

  // ------------------------------------------------------------ the marks
  const itemMarks = (it) => (it.kind === "rows" ? it.rows.filter((r) => !r.given).length * (it.each || 1) : it.marks);
  const qMarks = (q) => (q.kind === "mcq" ? 1 : q.items.reduce((s, it) => s + itemMarks(it), 0));
  const num = (s) => {
    const t = String(s == null ? "" : s).replace(/[−–]/g, "-").replace(/,/g, ".").replace(/\s+/g, "");
    const m = t.match(/-?\d+(\.\d+)?|-?\.\d+/);
    return m ? parseFloat(m[0]) : NaN;
  };
  const near = (v, a, tol) => !Number.isNaN(v) && Math.abs(v - a) <= (tol || 0) + 1e-9;
  function itemScore(it, v) { // [score, right parts]
    if (it.kind === "num") { const ans = [].concat(it.answer); return near(num(v), ans[0], it.tol) || ans.slice(1).some((a) => near(num(v), a, it.tol)) ? it.marks : 0; }
    if (it.kind === "vec") { const each = it.marks / it.answer.length; return it.answer.reduce((s, a, i) => s + (v && near(num(v[i]), a, it.tol) ? each : 0), 0); }
    if (it.kind === "pick") return v === 0 ? it.marks : 0;
    if (it.kind === "rows") return it.rows.reduce((s, r, i) => s + (!r.given && v && v[i] === r.a ? (it.each || 1) : 0), 0);
    return 0;
  }
  function score(k) {
    const q = st.qs[k], a = st.ans[k];
    if (q.kind === "mcq") return a === 0 ? 1 : 0;
    return q.items.reduce((s, it, i) => s + itemScore(it, a && a[i]), 0);
  }
  const unitOf = (q, it) => (it && it.u) || q.u;

  // ------------------------------------------------------------ start
  function intro() {
    stopTimer();
    const parts = B.parts.map((p) => `<li><b>Part ${p.id} · ${esc(p.title)}</b>: ${p.count} question${p.count > 1 ? "s" : ""}, ${p.marks} marks</li>`).join("");
    app.innerHTML = `
      <div class="pp-card pp-intro">
        <h2>Before you start · قبل أن تبدأ</h2>
        <ul class="pp-facts">
          <li>The practice exam looks like the <b>paper exam</b>: the same parts, the same kinds of questions and the same marks, <b>${B.total} marks</b> in all.</li>
          <li><b>${MIN} minutes</b>. The clock starts when you tap Start, and the exam ends by itself when the time is up.</li>
          <li>Answer a question, then tap <b>Check</b>. You have <b>one try</b>: the page shows your marks, the right answer and the steps.</li>
          <li>Every new exam has new questions and new numbers. Nothing is sent: the mark is only for you.</li>
        </ul>
        <ul class="pp-facts" dir="rtl" lang="ar">
          <li>الامتحان التجريبي يشبه <b>الامتحان الورقي</b>: الأجزاء نفسها وأنواع الأسئلة نفسها والعلامات نفسها، <b>${B.total} علامة</b>.</li>
          <li><b>${MIN} دقيقة</b>، يبدأ الوقت عند الضغط على Start، وينتهي الامتحان تلقائياً عند انتهاء الوقت.</li>
          <li>أجب عن السؤال ثم اضغط <b>Check</b>. لديك <b>محاولة واحدة</b>: تظهر علامتك والإجابة الصحيحة وخطوات الحل.</li>
          <li>في كل امتحان جديد أسئلة وأرقام جديدة، ولا يُرسل شيء: العلامة لك فقط.</li>
        </ul>
        <ul class="pp-parts">${parts}</ul>
        ${words(true)}
        <button type="button" class="pp-btn pp-primary" id="pp-start">Start the exam · ابدأ الامتحان ▶</button>
      </div>`;
    document.getElementById("pp-start").addEventListener("click", begin);
  }
  function words(open) {
    if (!B.words) return "";
    const li = B.words.map(([en, a]) => `<li><b>${esc(en)}</b> · ${ar(esc(a))}</li>`).join("");
    return `<details class="pp-words" ${open ? "open" : ""}><summary>Key words · الكلمات المهمة</summary><ul>${li}</ul></details>`;
  }

  function begin() {
    const qs = [];
    B.parts.forEach((p) => {
      if (p.kind === "mcq") {
        Object.keys(p.pick).sort((a, b) => a - b).forEach((u) => {
          const pool = shuffle(p.pool.filter((x) => (typeof x === "function" ? x.u : x.u) == u));
          pool.slice(0, p.pick[u]).forEach((x) => {
            const m = make(x); m.u = m.u || +u; m.kind = "mcq";
            m.order = shuffle(m.o.map((_, i) => i));
            qs.push({ part: p.id, q: m });
          });
        });
      } else {
        (p.slots || [p.pool]).forEach((slot) => {
          const m = make(slot[Math.floor(Math.random() * slot.length)]);
          m.items.forEach((it) => { if (it.kind === "pick" && !it.order) it.order = shuffle(it.options.map((_, i) => i)); });
          qs.push({ part: p.id, q: m });
        });
      }
    });
    const counts = {};
    st = {
      v: 1, qs: qs.map((x) => x.q),
      labels: qs.map((x) => { const p = B.parts.find((pp) => pp.id === x.part); counts[x.part] = (counts[x.part] || 0) + 1; return p.count > 1 ? x.part + counts[x.part] : x.part; }),
      parts: qs.map((x) => x.part),
      ans: qs.map(() => null), done: qs.map(() => false),
      start: Date.now(), end: null, cur: 0, finished: false,
    };
    save(); render(); startTimer();
  }

  // ------------------------------------------------------------ timer
  const left = () => Math.max(0, st.start + MIN * 60000 - Date.now());
  const clock = (ms) => { const s = Math.ceil(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
  function tick() {
    if (!st || st.finished) return stopTimer();
    const ms = left(), el = document.getElementById("pp-clock");
    if (el) { el.textContent = clock(ms); el.classList.toggle("pp-low", ms < 5 * 60000); }
    if (ms <= 0) finish(true);
  }
  function startTimer() { stopTimer(); tick(); timer = setInterval(tick, 1000); }
  function stopTimer() { if (timer) clearInterval(timer); timer = null; }

  // ------------------------------------------------------------ one question
  const N = () => st.qs.length;
  function cls(k) {
    if (!st.done[k]) return st.ans[k] != null ? " pp-draft" : "";
    const s = score(k), m = qMarks(st.qs[k]);
    return s >= m ? " pp-ok" : s > 0 ? " pp-part" : " pp-no";
  }
  function partHead(id) {
    const p = B.parts.find((x) => x.id === id);
    return `<div class="pp-part-head"><span>Part ${p.id} · ${esc(p.title)}</span><span>${p.marks} marks</span></div>
      <p class="pp-note">${esc(p.note)}</p>`;
  }

  function mcqHTML(k) {
    const q = st.qs[k], a = st.ans[k], done = st.done[k];
    const opts = q.order.map((oi, pos) => {
      let c = "";
      if (done) c = oi === 0 ? " pp-right" : oi === a ? " pp-wrong" : " pp-off";
      else if (oi === a) c = " pp-chosen";
      return `<button type="button" class="pp-opt${c}" data-opt="${oi}" ${done ? "disabled" : ""}><span class="pp-letter">${LETTERS[pos]}</span><span>${q.o[oi]}</span></button>`;
    }).join("");
    return `<p class="pp-q">${q.q}</p>${q.fig || ""}<div class="pp-opts">${opts}</div>`;
  }

  function itemHTML(k, i) {
    const q = st.qs[k], it = q.items[i], a = st.ans[k] || [], v = a[i], done = st.done[k];
    const dis = done ? "disabled" : "";
    const mark = `<span class="pp-mk">(${fmt(itemMarks(it))} mark${itemMarks(it) === 1 ? "" : "s"})</span>`;
    const head = it.text ? `<p class="pp-it">${it.text} ${it.kind === "rows" ? "" : mark}</p>` : "";
    let body = "", res = "";
    const sc = done ? itemScore(it, v) : 0, full = itemMarks(it);
    const tag = done ? `<span class="pp-res ${sc >= full ? "pp-res-ok" : sc > 0 ? "pp-res-part" : "pp-res-no"}">${fmt(sc)} / ${fmt(full)}</span>` : "";
    if (it.kind === "num") {
      body = `<span class="pp-field">${it.before || ""}<input type="text" inputmode="decimal" autocomplete="off" data-i="${i}" value="${esc(v || "")}" ${dis} aria-label="Answer">${it.unit ? ` <span class="pp-unit">${it.unit}</span>` : ""}${it.after || ""}</span> ${tag}`;
      if (done && sc < full) res = `<p class="pp-right-ans">Right answer: <b>${[].concat(it.answer)[0]}${it.unit ? " " + it.unit : ""}</b></p>`;
    } else if (it.kind === "vec") {
      const vv = v || [];
      body = `<span class="pp-field">( ${it.answer.map((_, j) => `<input type="text" inputmode="decimal" autocomplete="off" class="pp-short" data-i="${i}" data-j="${j}" value="${esc(vv[j] || "")}" ${dis} aria-label="Part ${j + 1}">`).join(" , ")} )</span> ${tag}`;
      if (done && sc < full) res = `<p class="pp-right-ans">Right answer: <b>(${it.answer.join(", ")})</b></p>`;
    } else if (it.kind === "pick") {
      body = `<span class="pp-circles">${it.order.map((oi) => {
        let c = "";
        if (done) c = oi === 0 ? " pp-right" : oi === v ? " pp-wrong" : " pp-off";
        else if (oi === v) c = " pp-chosen";
        return `<button type="button" class="pp-circle${c}" data-i="${i}" data-pick="${oi}" ${dis}>${it.options[oi]}</button>`;
      }).join("")}</span> ${tag}`;
    } else if (it.kind === "rows") {
      const vv = v || [];
      const rows = it.rows.map((r, ri) => {
        const btns = it.choices.map((c, ci) => {
          let cl = "";
          if (r.given) cl = ci === r.a ? " pp-given" : " pp-off";
          else if (done) cl = ci === r.a ? " pp-right" : ci === vv[ri] ? " pp-wrong" : " pp-off";
          else if (ci === vv[ri]) cl = " pp-chosen";
          return `<button type="button" class="pp-circle${cl}" data-i="${i}" data-row="${ri}" data-c="${ci}" ${done || r.given ? "disabled" : ""}>${c}</button>`;
        }).join("");
        return `<tr><td class="pp-rt">${r.t}${r.given ? ` <span class="pp-ex">(example)</span>` : ""}</td><td class="pp-rc">${btns}</td></tr>`;
      }).join("");
      body = `<table class="pp-rows"><tbody>${rows}</tbody></table><p class="pp-mk-line">${mark} ${tag}</p>`;
    }
    return `<div class="pp-item">${head}${body}${res}</div>`;
  }

  function render() {
    const k = st.cur, q = st.qs[k], done = st.done[k];
    const nav = st.qs.map((_, i) => `<button type="button" class="pp-num${cls(i)}${i === k ? " pp-here" : ""}" data-go="${i}">${st.labels[i]}</button>`).join("");
    const m = qMarks(q);
    const body = q.kind === "mcq" ? mcqHTML(k)
      : `${q.lead ? `<p class="pp-q">${q.lead}</p>` : ""}${q.fig || ""}${q.items.map((_, i) => itemHTML(k, i)).join("")}`;
    const after = done ? feedback(k) : `<p class="pp-hint">${q.kind === "mcq" ? "Tap one answer, then tap Check." : "Answer every part, then tap Check."} You have one try. · ${ar("أجب ثم اضغط Check، لديك محاولة واحدة.")}</p>`;
    app.innerHTML = `
      <div class="pp-bar">
        <span class="pp-time">⏱ <b id="pp-clock">${clock(left())}</b></span>
        <span>Checked <b>${st.done.filter(Boolean).length}</b> / ${N()}</span>
        <button type="button" class="pp-btn pp-finish" id="pp-end">Finish · إنهاء</button>
      </div>
      <div class="pp-nav">${nav}</div>
      ${words(false)}
      <div class="pp-card">
        ${partHead(st.parts[k])}
        <p class="pp-meta">Question ${st.labels[k]} · ${fmt(m)} mark${m === 1 ? "" : "s"} · ${esc(B.units[q.u] || "Unit " + q.u)}</p>
        ${body}
        ${done ? "" : `<button type="button" class="pp-btn pp-primary pp-check" id="pp-check">Check · تحقّق</button>`}
        <div id="pp-fb">${after}</div>
        <div class="pp-move">
          <button type="button" class="pp-btn" id="pp-prev" ${k === 0 ? "disabled" : ""}>◀ Previous</button>
          ${k < N() - 1 ? `<button type="button" class="pp-btn pp-primary" id="pp-next">Next ▶</button>`
                        : `<button type="button" class="pp-btn pp-primary" id="pp-last">Finish the exam ▶</button>`}
        </div>
      </div>`;
    wire(k);
  }

  function setAns(k, f) { // keep a draft of the answer
    if (st.done[k]) return;
    if (st.qs[k].kind !== "mcq" && !st.ans[k]) st.ans[k] = st.qs[k].items.map(() => null);
    f(); save();
  }
  function wire(k) {
    const q = st.qs[k];
    app.querySelectorAll("[data-go]").forEach((el) => el.addEventListener("click", () => go(+el.dataset.go)));
    app.querySelectorAll("[data-opt]").forEach((el) => el.addEventListener("click", () => { setAns(k, () => { st.ans[k] = +el.dataset.opt; }); render(); }));
    app.querySelectorAll("input[data-i]").forEach((el) => el.addEventListener("input", () => setAns(k, () => {
      const i = +el.dataset.i;
      if (el.dataset.j != null) { const v = st.ans[k][i] || q.items[i].answer.map(() => ""); v[+el.dataset.j] = el.value; st.ans[k][i] = v; } else st.ans[k][i] = el.value;
    })));
    app.querySelectorAll("[data-pick]").forEach((el) => el.addEventListener("click", () => { setAns(k, () => { st.ans[k][+el.dataset.i] = +el.dataset.pick; }); render(); }));
    app.querySelectorAll("[data-row]").forEach((el) => el.addEventListener("click", () => {
      setAns(k, () => { const i = +el.dataset.i, v = st.ans[k][i] || q.items[i].rows.map(() => null); v[+el.dataset.row] = +el.dataset.c; st.ans[k][i] = v; });
      render();
    }));
    const on = (id, f) => { const el = document.getElementById(id); if (el) el.addEventListener("click", f); };
    on("pp-check", () => check(k));
    on("pp-prev", () => go(k - 1));
    on("pp-next", () => go(k + 1));
    on("pp-last", () => finish(false));
    on("pp-end", () => finish(false));
  }

  function empty(k) {
    const q = st.qs[k], a = st.ans[k];
    if (a == null) return true;
    if (q.kind === "mcq") return false;
    return q.items.some((it, i) => {
      const v = a[i];
      if (it.kind === "num") return !v || !String(v).trim();
      if (it.kind === "vec") return !v || v.some((x) => !x || !String(x).trim());
      if (it.kind === "pick") return v == null;
      return !v || it.rows.some((r, ri) => !r.given && v[ri] == null);
    });
  }
  function check(k) {
    if (st.done[k] || st.finished) return;
    if (left() <= 0) return finish(true);
    if (empty(k) && !window.confirm("Some parts have no answer. They get 0 marks. Check now?\nبعض الأجزاء بلا إجابة وستأخذ صفراً. هل تريد التحقق الآن؟")) return;
    st.done[k] = true; save(); render();
    const fb = document.getElementById("pp-fb");
    if (fb && fb.scrollIntoView) fb.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  function feedback(k) {
    const q = st.qs[k], s = score(k), m = qMarks(q);
    const c = s >= m ? "pp-fb-ok" : s > 0 ? "pp-fb-part" : "pp-fb-no";
    const verdict = s >= m ? "✓ Full marks · علامة كاملة" : s > 0 ? "Part of the marks · جزء من العلامة" : "✗ No marks · لا علامة";
    let right = "";
    if (q.kind === "mcq" && s < 1) { const pos = q.order.indexOf(0); right = `<p>The right answer is <b>${LETTERS[pos]}: ${q.o[0]}</b></p>`; }
    return `<div class="pp-fb ${c}">
      <p class="pp-verdict">${verdict} · <b>${fmt(s)} / ${fmt(m)}</b></p>${right}
      ${q.steps ? `<div class="pp-steps"><b>The steps:</b> ${q.steps}</div>` : ""}
      ${q.why ? `<p class="pp-why"><b>Why:</b> ${q.why}</p>` : ""}
    </div>`;
  }
  function go(k) {
    if (k < 0 || k >= N()) return;
    st.cur = k; save(); render();
    const top = app.getBoundingClientRect().top + window.scrollY - 70;
    if (window.scrollY > top) window.scrollTo({ top, behavior: "smooth" });
  }

  // ------------------------------------------------------------ the end
  function finish(timeUp) {
    if (!st || st.finished) return;
    const open = st.done.filter((d) => !d).length;
    if (!timeUp && open > 0 && !window.confirm(`${open} question(s) are not checked yet. The page marks what you wrote; empty parts get 0. Finish the exam now?\n${open} سؤال لم يتم التحقق منه بعد، وستُصحَّح إجاباتك كما هي. هل تريد إنهاء الامتحان الآن؟`)) return;
    st.done = st.done.map(() => true);
    st.finished = true; st.end = Date.now(); st.timeUp = !!timeUp;
    save(); stopTimer(); results();
  }
  function shown(it, v) { // the student's answer of one item, as text
    const none = "no answer";
    if (it.kind === "num") return v && String(v).trim() ? esc(v) : none;
    if (it.kind === "vec") return v && v.some((x) => x && String(x).trim()) ? `(${v.map((x) => esc(x || "?")).join(", ")})` : none;
    if (it.kind === "pick") return v == null ? none : it.options[v];
    return it.rows.map((r, i) => (r.given ? null : v && v[i] != null ? it.choices[v[i]] : "?")).filter((x) => x !== null).join(", ");
  }
  function results() {
    const total = st.qs.reduce((s, q) => s + qMarks(q), 0);
    const mark = st.qs.reduce((s, _, k) => s + score(k), 0);
    const pct = Math.round((mark / total) * 100);
    const used = Math.min(MIN * 60000, (st.end || Date.now()) - st.start);
    const msg = pct >= 80 ? ["Excellent! You are ready.", "ممتاز! أنت جاهز للامتحان."]
      : pct >= 60 ? ["Good. Study the questions you missed, then try a new exam.", "جيد. راجع الأسئلة التي أخطأت فيها، ثم جرّب امتحاناً جديداً."]
      : ["Study the lesson notes of the units below, then try a new exam.", "راجع ملفات المحاضرات للوحدات أدناه، ثم جرّب امتحاناً جديداً."];
    const byUnit = {}, byPart = {};
    st.qs.forEach((q, k) => {
      const p = st.parts[k];
      byPart[p] = byPart[p] || [0, 0]; byPart[p][0] += score(k); byPart[p][1] += qMarks(q);
      const add = (u, s, m) => { byUnit[u] = byUnit[u] || [0, 0]; byUnit[u][0] += s; byUnit[u][1] += m; };
      if (q.kind === "mcq") add(q.u, score(k), 1);
      else q.items.forEach((it, i) => add(unitOf(q, it), itemScore(it, st.ans[k] && st.ans[k][i]), itemMarks(it)));
    });
    const prow = Object.keys(byPart).map((p) => `<tr><td>Part ${p}</td><td><b>${fmt(byPart[p][0])}</b> / ${fmt(byPart[p][1])}</td></tr>`).join("");
    const urow = Object.keys(byUnit).sort((a, b) => a - b).map((u) => `<tr><td>${esc(B.units[u] || "Unit " + u)}</td><td><b>${fmt(byUnit[u][0])}</b> / ${fmt(byUnit[u][1])}</td></tr>`).join("");
    const review = st.qs.map((q, k) => {
      const s = score(k), m = qMarks(q);
      const c = s >= m ? "pp-ok" : s > 0 ? "pp-part" : "pp-no";
      let mine = "";
      if (q.kind === "mcq") mine = `<p>Your answer: <b>${st.ans[k] == null ? "no answer" : q.o[st.ans[k]]}</b>${s ? " ✓" : ""}</p>${s ? "" : `<p>Right answer: <b>${q.o[0]}</b></p>`}`;
      else mine = `<p>Your answers: ${q.items.map((it, i) => `<b>${shown(it, st.ans[k] && st.ans[k][i])}</b> <span class="pp-mk">(${fmt(itemScore(it, st.ans[k] && st.ans[k][i]))} / ${fmt(itemMarks(it))})</span>`).join(" · ")}</p>`;
      return `<li class="${c}"><p class="pp-q">${st.labels[k]}. ${q.kind === "mcq" ? q.q : q.lead || ""} <span class="pp-mk">${fmt(s)} / ${fmt(m)}</span></p>
        ${mine}${q.steps ? `<div class="pp-steps"><b>The steps:</b> ${q.steps}</div>` : ""}${q.why ? `<p class="pp-why"><b>Why:</b> ${q.why}</p>` : ""}</li>`;
    }).join("");
    app.innerHTML = `
      <div class="pp-card pp-result">
        ${st.timeUp ? `<p class="pp-timeup">⏱ Time is up! · انتهى الوقت</p>` : ""}
        <p class="pp-big">Your mark: <b>${fmt(mark)} / ${fmt(total)}</b></p>
        <p class="pp-big-ar" dir="rtl" lang="ar">علامتك: <b>${fmt(mark)} من ${fmt(total)}</b> (${pct}%)</p>
        <p>${msg[0]}<br>${ar(msg[1])}</p>
        <p class="pp-meta">Time used: ${clock(used)} of ${MIN}:00</p>
        <div class="pp-tables">
          <table class="pp-table"><thead><tr><th>Part</th><th>Marks</th></tr></thead><tbody>${prow}</tbody></table>
          <table class="pp-table"><thead><tr><th>Unit</th><th>Marks</th></tr></thead><tbody>${urow}</tbody></table>
        </div>
        <button type="button" class="pp-btn pp-primary" id="pp-again">Start a new exam · امتحان جديد ▶</button>
      </div>
      <details class="pp-card pp-review" open>
        <summary>Review your answers · راجع إجاباتك</summary>
        <ol class="pp-list">${review}</ol>
      </details>`;
    document.getElementById("pp-again").addEventListener("click", () => { clear(); st = null; intro(); app.scrollIntoView({ behavior: "smooth" }); });
    app.scrollIntoView({ behavior: "smooth" });
  }

  // ------------------------------------------------------------ boot
  B.parts.forEach((p) => {
    if (p.kind === "mcq") { p.count = Object.values(p.pick).reduce((a, b) => a + b, 0); p.marks = p.count; }
    else p.count = (p.slots || [p.pool]).length;
  });
  const saved = load();
  st = saved && saved.v === 1 && saved.qs ? saved : null;
  if (!st) intro();
  else if (st.finished) results();
  else if (left() <= 0) { render(); finish(true); }
  else { render(); startTimer(); }
  document.addEventListener("visibilitychange", () => { if (st && !document.hidden) tick(); });
  window.PaperPrep = { score: (k) => score(k), state: () => st, qMarks };
})();
