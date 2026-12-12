// OB/GYN practice exam (medical/index.html).
// A practice copy of the obstetrics and gynaecology part of the Jordan
// Medical Council comprehensive exam, at MRCOG Part 2 level or above:
// single-best-answer questions with five options. Before each exam the
// student chooses the number of questions (20–150, default 50) and the pass
// mark (40–80%, default 60%) and the time (30–300 minutes in steps of 10,
// default 120 for 50 questions; until the student moves the time slider it
// follows the number of questions at that rate). Unlike the real exam it teaches:
// each answer is checked once, then the Arabic translation of the question,
// one card for each option (its Arabic translation and why it is right or
// wrong, in English and Arabic) and the final result with the explanation
// are shown, and the student can only go on to the next question.
// The questions are in bank/*.js (bank/chapters.js lists the chapters).
(() => {
  const N_MIN = 20, N_MAX = 150, N_DEFAULT = 50;
  const PASS_CHOICES = [40, 50, 60, 70, 80], PASS_DEFAULT = 60;
  const T_MIN = 30, T_MAX = 300, T_STEP = 10, T_DEFAULT = 120;
  // The suggested time for n questions: 120 minutes for the default 50,
  // rounded to the slider's step and kept within its ends.
  const minutesFor = (n) => Math.min(T_MAX, Math.max(T_MIN, Math.round(n * T_DEFAULT / N_DEFAULT / T_STEP) * T_STEP));
  const validMinutes = (m) => Number.isFinite(m) && m >= T_MIN && m <= T_MAX && m % T_STEP === 0;
  const SHARE = { O: 30, G: 20 };
  const BOOK = {
    O: { en: "Obstetrics", ar: "التوليد", ref: "Obstetrics by Ten Teachers, 20th ed." },
    G: { en: "Gynaecology", ar: "أمراض النساء", ref: "Gynaecology by Ten Teachers, 20th ed." },
  };
  // The exam uses only the advanced bank (chapters with src "HARD"): long
  // cases, close options and guideline detail, at MRCOG Part 2 level or
  // above. The older, easier chapters (Ten Teachers and Blueprints) are kept
  // in bank/ but are not loaded.
  const REF = "RCOG Green-top guidelines, NICE guidance and Ten Teachers, 20th ed.";
  const refOf = () => REF;
  const nameOf = (c) => BOOK[c.book].en;
  const KEY = "medexam.obgyn.v1.";
  const LETTERS = "ABCDEFGHIJKLMNO";

  const app = document.getElementById("mx-app");
  const B = window.MEDBANK;
  B.chapters = B.chapters.filter((c) => c.src === "HARD");
  const store = {
    get(k, d) { try { const v = localStorage.getItem(KEY + k); return v ? JSON.parse(v) : d; } catch (_) { return d; } },
    set(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (_) {} },
    del(k) { try { localStorage.removeItem(KEY + k); } catch (_) {} },
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const chapter = (id) => B.chapters.find((c) => c.id === id);
  const byId = {};
  let timerId = null;

  // ---- Loading the bank files (each one adds the questions of a chapter) ----
  const version = (() => {
    const s = document.currentScript && document.currentScript.src;
    const m = s && s.match(/[?&]v=([^&#]+)/);
    return m ? "?v=" + m[1] : "";
  })();
  // A chapter's questions may be split over several files: <id>.js, then
  // <id>-2.js ... <id>-<parts>.js when the chapter has "parts".
  const files = (c) => [c.id].concat(Array.from({ length: (c.parts || 1) - 1 }, (_, i) => c.id + "-" + (i + 2)));
  const loadAll = () => Promise.all(B.chapters.flatMap((c) => files(c)).map((f) => new Promise((done) => {
    const el = document.createElement("script");
    el.src = "bank/" + f + ".js" + version;
    el.onload = el.onerror = () => done();
    document.head.appendChild(el);
  })));

  // ---- Choosing the questions of one exam ----
  // Each book gets its share (30 + 20). Inside a book, each chapter gets
  // questions in proportion to its weight; the fractions are given at random,
  // so every exam covers the whole subject but no two are the same. Inside a
  // chapter, the questions seen fewest times come first.
  const pickExam = (N_QUESTIONS) => {
    const seen = store.get("seen", {});
    const pool = {};
    B.questions.forEach((q) => { (pool[q.ch] = pool[q.ch] || []).push(q); });
    Object.values(pool).forEach((list) => {
      shuffle(list);
      list.sort((a, b) => (seen[a.id] || 0) - (seen[b.id] || 0));
    });
    const picked = [];
    const books = Object.keys(SHARE);
    const totalShare = books.reduce((t, b) => t + SHARE[b], 0);
    let spare = 0;
    books.forEach((b, bi) => {
      const chs = B.chapters.filter((c) => c.book === b && pool[c.id] && pool[c.id].length);
      let want = Math.round(N_QUESTIONS * SHARE[b] / totalShare) + (bi === books.length - 1 ? spare : 0);
      if (!chs.length) { spare += want; return; }
      const wsum = chs.reduce((t, c) => t + c.w, 0);
      const alloc = chs.map((c) => ({ c, k: Math.floor(want * c.w / wsum), f: (want * c.w / wsum) % 1 }));
      let left = want - alloc.reduce((t, x) => t + x.k, 0);
      while (left > 0) {
        const fsum = alloc.reduce((t, x) => t + x.f, 0);
        let r = Math.random() * (fsum || 1), x = alloc[alloc.length - 1];
        for (const y of alloc) { r -= fsum ? y.f : 1 / alloc.length; if (r <= 0) { x = y; break; } }
        x.k++; x.f = 0; left--;
      }
      // A chapter with too few questions passes the rest to the others.
      let over = 0;
      alloc.forEach((x) => { const have = pool[x.c.id].length; if (x.k > have) { over += x.k - have; x.k = have; } });
      while (over > 0) {
        const room = alloc.filter((x) => pool[x.c.id].length > x.k);
        if (!room.length) break;
        room[Math.floor(Math.random() * room.length)].k++; over--;
      }
      spare += over;
      alloc.forEach((x) => picked.push(...pool[x.c.id].slice(0, x.k)));
    });
    // If one part is short of questions, the other part fills the exam.
    if (picked.length < N_QUESTIONS) {
      const have = new Set(picked.map((q) => q.id));
      const rest = shuffle(B.questions.filter((q) => !have.has(q.id)));
      rest.sort((a, b) => (seen[a.id] || 0) - (seen[b.id] || 0));
      picked.push(...rest.slice(0, N_QUESTIONS - picked.length));
    }
    // Past-exam questions (keep: true) show their options in the exam's own
    // order; all others are shuffled. Questions may have 3 to 15 options.
    return shuffle(picked).map((q) => {
      const idx = q.o.map((_, i) => i);
      return { id: q.id, order: q.keep ? idx : shuffle(idx), chosen: null };
    });
  };

  // Rounded-down counts for the home page ("2000+", "100+", "20+"), so exact
  // totals are not shown: tens below 100, fifties below 1000, then five hundreds.
  const approx = (n) => {
    if (n < 10) return String(n);
    const step = n < 100 ? 10 : n < 1000 ? 50 : 500;
    return `${Math.floor(n / step) * step}+`;
  };

  // ---- Screens ----
  const header = (inner) => `<div class="mx-top">${inner}</div>`;

  const startScreen = () => {
    stopTimer();
    const cur = store.get("current", null);
    const hist = store.get("history", []);
    const count = B.questions.length;
    const per = B.chapters.map((c) => ({ c, n: B.questions.filter((q) => q.ch === c.id).length }));
    const nO = per.filter((x) => x.c.book === "O").reduce((t, x) => t + x.n, 0);
    const nG = count - nO;

    const resume = cur && !cur.done && Date.now() < cur.endAt;
    app.innerHTML = `
      <section class="mx-card mx-stats">
        <div><b>${approx(count)}</b><span>questions in the bank<br><span dir="rtl" lang="ar">سؤالاً في البنك</span></span></div>
        <div><b>${approx(nO)}</b><span>Obstetrics<br><span dir="rtl" lang="ar">التوليد</span></span></div>
        <div><b>${approx(nG)}</b><span>Gynaecology<br><span dir="rtl" lang="ar">أمراض النساء</span></span></div>
        <div><b>${approx(B.chapters.length)}</b><span>chapters<br><span dir="rtl" lang="ar">فصلاً</span></span></div>
      </section>
      <section class="mx-card mx-intro">
        <h2>Practice exam</h2>
        <ul class="mx-facts">
          <li>You choose the number of questions: <b>${N_MIN}–${N_MAX}</b> (default ${N_DEFAULT}), at MRCOG Part 2 level or above (long cases, close options, guideline detail, numbers), a new random set each time</li>
          <li>You choose the time: <b>${T_MIN}–${T_MAX}</b> minutes (default ${T_DEFAULT} minutes for ${N_DEFAULT} questions)</li>
          <li><b>5</b> options, one best answer</li>
          <li>You choose the pass mark: <b>${PASS_CHOICES[0]}–${PASS_CHOICES[PASS_CHOICES.length - 1]}%</b> (default ${PASS_DEFAULT}%)</li>
          <li>One try per question: choose, press <b>Check answer</b>, read the Arabic translation of the question and the explanation, go on. You cannot go back.</li>
        </ul>
        <div class="mx-ar" dir="rtl" lang="ar">
          <ul class="mx-facts">
            <li>تختار عدد الأسئلة: من <b>${N_MIN}</b> إلى <b>${N_MAX}</b> (الافتراضي ${N_DEFAULT})، بمستوى MRCOG Part 2 أو أعلى (حالات طويلة، خيارات متقاربة، تفاصيل الإرشادات والأرقام)، مجموعة عشوائية جديدة في كل مرة</li>
            <li>تختار الوقت: من <b>${T_MIN}</b> إلى <b>${T_MAX}</b> دقيقة (الافتراضي ${T_DEFAULT} دقيقة لـ ${N_DEFAULT} سؤالاً)</li>
            <li><b>5</b> خيارات، إجابة واحدة هي الأفضل</li>
            <li>تختار علامة النجاح: من <b>${PASS_CHOICES[0]}%</b> إلى <b>${PASS_CHOICES[PASS_CHOICES.length - 1]}%</b> (الافتراضي ${PASS_DEFAULT}%)</li>
            <li>محاولة واحدة لكل سؤال: اختر الإجابة، ثم اضغط <b>Check answer</b>، فتظهر ترجمة السؤال بالعربية والشرح بالإنجليزية والعربية، ثم انتقل إلى السؤال التالي. لا يمكن الرجوع إلى سؤال سابق.</li>
          </ul>
        </div>
        <div class="mx-actions">
          ${resume ? `<button class="mx-btn mx-main" data-act="resume">Resume the exam · متابعة الامتحان (${cur.items.filter((x) => x.chosen !== null).length}/${cur.items.length})</button>` : ""}
          <button class="mx-btn${resume ? "" : " mx-main"}" data-act="new"${count ? "" : " disabled"}>Start a new exam · ابدأ امتحاناً جديداً</button>
        </div>
      </section>
      ${hist.length ? `<section class="mx-card"><h3>Your last exams · نتائجك السابقة</h3>
        <table class="mx-table"><tr><th>Date</th><th>Score</th><th>%</th><th>Pass mark</th><th></th></tr>
        ${hist.slice(-10).reverse().map((h) => `<tr><td>${new Date(h.at).toLocaleString()}</td><td>${h.score}/${h.total}</td><td>${Math.round(100 * h.score / h.total)}%</td><td>${Math.round(100 * (h.pass || 0.6))}%</td><td>${h.score / h.total >= (h.pass || 0.6) ? '<span class="mx-pass">Pass</span>' : '<span class="mx-fail">Fail</span>'}</td></tr>`).join("")}
        </table></section>` : ""}
      <section class="mx-card">
        <details>
          <summary>The question bank: <b>${approx(count)}</b> questions (Obstetrics ${approx(nO)}, Gynaecology ${approx(nG)}) · بنك الأسئلة</summary>
          <table class="mx-table">
            <tr><th>Part</th><th>Topic</th><th>Questions</th></tr>
            ${per.map((x) => `<tr><td>${BOOK[x.c.book].en}</td><td>${esc(x.c.en)}<div class="mx-ar-small" dir="rtl" lang="ar">${esc(x.c.ar)}</div></td><td>${approx(x.n)}</td></tr>`).join("")}
          </table>
          <p class="mx-note">Level: MRCOG Part 2 or above. Sources: RCOG Green-top guidelines, NICE guidance and <i>Ten Teachers</i> (20th editions), the references of the Jordan Medical Council; where US (ACOG) practice differs, the explanation says so. The questions are new, written for practice; they are not the council's or the RCOG's questions.</p>
        </details>
      </section>`;
    app.querySelector('[data-act="new"]').onclick = () => {
      if (resume && !confirm("Stop the exam you started and begin a new one?")) return;
      setupScreen();
    };
    const r = app.querySelector('[data-act="resume"]');
    if (r) r.onclick = () => questionScreen();
  };

  // ---- Choosing the number of questions, the time and the pass mark ----
  const setupScreen = () => {
    stopTimer();
    const max = Math.max(N_MIN, Math.min(N_MAX, B.questions.length));
    const saved = store.get("settings", {});
    const n0 = Math.min(max, Math.max(N_MIN, saved.n || N_DEFAULT));
    const p0 = PASS_CHOICES.includes(saved.pass) ? saved.pass : PASS_DEFAULT;
    // The time follows the number of questions until the student sets it.
    let timeSet = !!saved.timeSet && validMinutes(saved.minutes);
    const t0 = timeSet ? saved.minutes : minutesFor(n0);
    app.innerHTML = `
      <section class="mx-card mx-setup">
        <h2>Exam settings · إعدادات الامتحان</h2>
        <label class="mx-field" for="mx-n">
          <span>Number of questions · عدد الأسئلة: <b id="mx-n-val">${n0}</b></span>
          <input type="range" id="mx-n" min="${N_MIN}" max="${max}" step="1" value="${n0}">
          <span class="mx-range-ends"><span>${N_MIN}</span><span>${max}</span></span>
        </label>
        <label class="mx-field" for="mx-t">
          <span>Time in minutes · الوقت بالدقائق: <b id="mx-t-val">${t0}</b></span>
          <input type="range" id="mx-t" min="${T_MIN}" max="${T_MAX}" step="${T_STEP}" value="${t0}">
          <span class="mx-range-ends"><span>${T_MIN}</span><span>${T_MAX}</span></span>
        </label>
        <label class="mx-field" for="mx-pass">
          <span>Pass mark · علامة النجاح</span>
          <select id="mx-pass">${PASS_CHOICES.map((p) => `<option value="${p}"${p === p0 ? " selected" : ""}>${p}%</option>`).join("")}</select>
        </label>
        <p class="mx-setup-sum" id="mx-setup-sum"></p>
        <div class="mx-actions">
          <button class="mx-btn mx-main" data-act="go">Start the exam · ابدأ الامتحان</button>
          <button class="mx-btn" data-act="back">Back · رجوع</button>
        </div>
      </section>`;
    const nEl = document.getElementById("mx-n"), tEl = document.getElementById("mx-t"), pEl = document.getElementById("mx-pass");
    const upd = () => {
      const n = +nEl.value, p = +pEl.value, need = Math.ceil(n * p / 100);
      if (!timeSet) tEl.value = minutesFor(n);
      const m = +tEl.value;
      document.getElementById("mx-n-val").textContent = n;
      document.getElementById("mx-t-val").textContent = m;
      document.getElementById("mx-setup-sum").innerHTML =
        `<b>${n}</b> questions in <b>${m}</b> minutes; to pass you need <b>${need}</b> of ${n} (${p}%).` +
        `<span class="mx-ar-line" dir="rtl" lang="ar"><b>${n}</b> سؤالاً في <b>${m}</b> دقيقة؛ للنجاح تحتاج <b>${need}</b> من ${n} (${p}%).</span>`;
    };
    nEl.oninput = upd; pEl.onchange = upd;
    tEl.oninput = () => { timeSet = true; upd(); };
    upd();
    app.querySelector('[data-act="go"]').onclick = () => {
      const settings = { n: +nEl.value, minutes: +tEl.value, timeSet, pass: +pEl.value };
      store.set("settings", settings);
      newExam(settings);
    };
    app.querySelector('[data-act="back"]').onclick = startScreen;
    window.scrollTo(0, 0);
  };

  const newExam = (settings) => {
    const now = Date.now();
    const n = Math.min(B.questions.length, settings.n);
    const items = pickExam(n);
    store.set("current", { items, idx: 0, startAt: now, endAt: now + (validMinutes(settings.minutes) ? settings.minutes : minutesFor(items.length)) * 60000, done: false, pass: settings.pass / 100 });
    const seen = store.get("seen", {});
    items.forEach((it) => { seen[it.id] = (seen[it.id] || 0) + 1; });
    store.set("seen", seen);
    questionScreen();
  };

  const startTimer = () => {
    stopTimer();
    const tick = () => {
      const cur = store.get("current", null);
      const el = document.getElementById("mx-timer");
      if (!cur || !el) return stopTimer();
      const left = Math.max(0, cur.endAt - Date.now());
      const m = Math.floor(left / 60000), s = Math.floor((left % 60000) / 1000);
      el.textContent = `${m}:${String(s).padStart(2, "0")}`;
      el.classList.toggle("mx-low", left < 5 * 60000);
      if (left <= 0) { stopTimer(); finish(true); }
    };
    tick();
    timerId = setInterval(tick, 1000);
  };
  const stopTimer = () => { if (timerId) clearInterval(timerId); timerId = null; };

  // Before the check: the options as buttons (English only, as in the
  // real exam). After the check: one separate card for each option, with the
  // option, its Arabic translation (oa) and a box that says why it is right
  // or wrong (r in English, ra in Arabic). The frame of the right option is
  // green with ✓, the frames of the wrong ones red with ✗.
  const optionsHtml = (q, it, checked) => {
    if (!checked) return it.order.map((oi, k) => {
      const cls = "mx-opt" + (it.chosen === oi ? " mx-chosen" : "");
      return `<button class="${cls}" data-oi="${oi}"><span class="mx-letter">${LETTERS[k]}</span><span class="mx-otext">${esc(q.o[oi])}</span></button>`;
    }).join("");
    return it.order.map((oi, k) => {
      const ok = oi === q.a, mine = it.chosen === oi;
      const ar = q.oa && q.oa[oi];
      return `
        <div class="mx-oc ${ok ? "mx-oc-right" : "mx-oc-wrong"}${mine ? " mx-oc-mine" : ""}">
          <div class="mx-oc-top">
            <span class="mx-letter">${LETTERS[k]}</span>
            <span class="mx-badge">${ok ? "✓ Correct answer · الإجابة الصحيحة" : "✗ Incorrect · خيار خاطئ"}</span>
            ${mine ? `<span class="mx-mine">Your answer · إجابتك</span>` : ""}
          </div>
          <p class="mx-oc-en">${esc(q.o[oi])}</p>
          ${ar ? `<div class="mx-oc-ar" dir="rtl" lang="ar"><span class="mx-lab">ترجمة الخيار</span><p>${esc(ar)}</p></div>` : ""}
          <div class="mx-oc-why">
            <h5>${ok ? "Why this option is correct" : "Why this option is wrong"} · <span dir="rtl" lang="ar">${ok ? "لماذا هذا الخيار صحيح" : "لماذا هذا الخيار خاطئ"}</span></h5>
            <p class="mx-why-en">${esc(q.r[oi])}</p>
            <p class="mx-why-ar" dir="rtl" lang="ar">${esc(q.ra[oi])}</p>
          </div>
        </div>`;
    }).join("");
  };

  // The Arabic translation of the question is shown only after the answer is
  // checked: the real exam is in English only.
  const stemArHtml = (q) => q.qa ? `<div class="mx-stem-ar" dir="rtl" lang="ar"><h4>ترجمة السؤال</h4><p>${esc(q.qa)}</p></div>` : "";

  // Under the option cards: the final result, that is the verdict, the right
  // option and why it is right, then the explanation and the summary.
  const explanationHtml = (q, it) => {
    const c = chapter(q.ch);
    const right = it.chosen === q.a;
    const L = LETTERS[it.order.indexOf(q.a)];
    const mineL = it.chosen === null ? "" : LETTERS[it.order.indexOf(it.chosen)];
    return `
      <section class="mx-final">
        <h4 class="mx-final-h">Final result · <span dir="rtl" lang="ar">النتيجة النهائية</span></h4>
        <div class="mx-verdict ${right ? "mx-v-right" : "mx-v-wrong"}">
          ${right ? `<div>✓ Correct: you chose ${L}.</div><div dir="rtl" lang="ar">إجابة صحيحة: اخترت ${L}.</div>`
            : it.chosen === null ? `<div>✗ Not answered. The right answer is ${L}.</div><div dir="rtl" lang="ar">لم تُجب عن السؤال. الإجابة الصحيحة هي ${L}.</div>`
            : `<div>✗ Wrong: you chose ${mineL}. The right answer is ${L}.</div><div dir="rtl" lang="ar">إجابة خاطئة: اخترت ${mineL}، والإجابة الصحيحة هي ${L}.</div>`}
        </div>
        <div class="mx-answer">
          <div class="mx-oc-top"><span class="mx-letter">${L}</span><span class="mx-badge">✓ The right answer · الإجابة الصحيحة</span></div>
          <p class="mx-oc-en">${esc(q.o[q.a])}</p>
          ${q.oa ? `<p class="mx-answer-ar" dir="rtl" lang="ar">${esc(q.oa[q.a])}</p>` : ""}
          <div class="mx-oc-why">
            <h5>Why it is right · <span dir="rtl" lang="ar">لماذا هي الإجابة الصحيحة</span></h5>
            <p class="mx-why-en">${esc(q.r[q.a])}</p>
            <p class="mx-why-ar" dir="rtl" lang="ar">${esc(q.ra[q.a])}</p>
          </div>
        </div>
        <div class="mx-exp"><h4>Explanation</h4><p>${esc(q.x)}</p></div>
        <div class="mx-exp mx-ar" dir="rtl" lang="ar"><h4>الشرح</h4><p>${esc(q.xa)}</p></div>
        <div class="mx-sum" dir="rtl" lang="ar"><h4>الخلاصة</h4><p>${esc(q.s)}</p></div>
        <p class="mx-src">${q.tag ? `<b>${esc(q.tag)}</b> · ` : ""}${refOf(c)} · ${BOOK[c.book].en}: ${esc(c.en)}</p>
      </section>`;
  };

  const questionScreen = () => {
    const cur = store.get("current", null);
    if (!cur) return startScreen();
    if (cur.done) return resultScreen();
    if (Date.now() >= cur.endAt) return finish(true);
    const it = cur.items[cur.idx];
    const q = byId[it.id];
    const checked = it.chosen !== null && it.checked;
    const last = cur.idx === cur.items.length - 1;
    const dots = cur.items.map((x, i) => {
      const qq = byId[x.id];
      const st = x.checked ? (x.chosen === qq.a ? "r" : "w") : i === cur.idx ? "c" : "";
      return `<span class="mx-dot ${st ? "mx-d-" + st : ""}"></span>`;
    }).join("");
    app.innerHTML = `
      ${header(`<span>Question <b>${cur.idx + 1}</b> of ${cur.items.length}</span>
        <span class="mx-clock">⏱ <b id="mx-timer">--:--</b></span>
        <button class="mx-link" data-act="end">End exam</button>`)}
      <div class="mx-dots">${dots}</div>
      <section class="mx-card mx-q">
        <p class="mx-stem">${esc(q.q)}</p>
        ${checked ? stemArHtml(q) : ""}
        <div class="mx-opts">${optionsHtml(q, it, checked)}</div>
        ${checked ? explanationHtml(q, it) : ""}
        <div class="mx-actions">
          ${checked ? `<button class="mx-btn mx-main" data-act="next">${last ? "Finish and see the result · النتيجة" : "Next question · السؤال التالي"} →</button>`
                    : `<button class="mx-btn mx-main" data-act="check"${it.chosen === null ? " disabled" : ""}>Check answer · تحقق من الإجابة</button>`}
        </div>
      </section>`;
    startTimer();
    if (!checked) {
      app.querySelectorAll(".mx-opt").forEach((b) => {
        b.onclick = () => {
          const c2 = store.get("current", null);
          c2.items[c2.idx].chosen = +b.dataset.oi;
          store.set("current", c2);
          app.querySelectorAll(".mx-opt").forEach((x) => x.classList.toggle("mx-chosen", x === b));
          app.querySelector('[data-act="check"]').disabled = false;
        };
      });
      app.querySelector('[data-act="check"]').onclick = check;
    } else {
      app.querySelector('[data-act="next"]').onclick = next;
    }
    app.querySelector('[data-act="end"]').onclick = () => {
      if (confirm("End the exam now? Questions you have not answered count as wrong.")) finish(false);
    };
    window.scrollTo(0, 0);
  };

  const check = () => {
    const cur = store.get("current", null);
    const it = cur.items[cur.idx];
    if (it.chosen === null) return;
    it.checked = true;
    store.set("current", cur);
    const y = window.scrollY;
    questionScreen();
    window.scrollTo(0, y);
  };

  const next = () => {
    const cur = store.get("current", null);
    if (cur.idx >= cur.items.length - 1) return finish(false);
    cur.idx++;
    store.set("current", cur);
    questionScreen();
  };

  const finish = (timeUp) => {
    stopTimer();
    const cur = store.get("current", null);
    if (!cur) return startScreen();
    if (!cur.done) {
      cur.done = true;
      cur.timeUp = !!timeUp;
      cur.finishedAt = Math.min(Date.now(), cur.endAt);
      store.set("current", cur);
      const score = cur.items.filter((x) => x.checked && x.chosen === byId[x.id].a).length;
      const hist = store.get("history", []);
      hist.push({ at: cur.finishedAt, score, total: cur.items.length, pass: cur.pass || 0.6 });
      store.set("history", hist.slice(-50));
    }
    resultScreen();
  };

  const resultScreen = () => {
    stopTimer();
    const cur = store.get("current", null);
    if (!cur) return startScreen();
    const items = cur.items.map((x) => ({ x, q: byId[x.id], ok: x.checked && x.chosen === byId[x.id].a }));
    const score = items.filter((i) => i.ok).length;
    const total = items.length;
    const PASS = cur.pass || 0.6;
    const pass = score / total >= PASS;
    const used = Math.round(((cur.finishedAt || Date.now()) - cur.startAt) / 1000);
    const part = (b) => { const l = items.filter((i) => chapter(i.q.ch).book === b); return `${l.filter((i) => i.ok).length}/${l.length}`; };
    const chRows = B.chapters.map((c) => {
      const l = items.filter((i) => i.q.ch === c.id);
      return l.length ? `<tr><td>${nameOf(c)}: ${esc(c.en)}</td><td>${l.filter((i) => i.ok).length}/${l.length}</td></tr>` : "";
    }).join("");
    app.innerHTML = `
      <section class="mx-card mx-result ${pass ? "mx-r-pass" : "mx-r-fail"}">
        <h2>${pass ? "Pass · ناجح" : "Fail · راسب"}</h2>
        <p class="mx-big">${score} / ${total} · ${Math.round(100 * score / total)}%</p>
        <p>Pass mark ${Math.round(PASS * 100)}% (${Math.ceil(total * PASS)} of ${total}) · Time used ${Math.floor(used / 60)}:${String(used % 60).padStart(2, "0")}${cur.timeUp ? " · the time ran out · انتهى الوقت" : ""}</p>
        <p>Obstetrics · التوليد: <b>${part("O")}</b> &nbsp; · &nbsp; Gynaecology · أمراض النساء: <b>${part("G")}</b></p>
        <div class="mx-actions">
          <button class="mx-btn mx-main" data-act="new">New practice exam · امتحان جديد</button>
          <button class="mx-btn" data-act="home">Home · الرئيسية</button>
        </div>
      </section>
      <section class="mx-card"><h3>By chapter · حسب الفصل</h3><table class="mx-table">${chRows}</table></section>
      <section class="mx-card"><h3>Review · مراجعة الأسئلة</h3>
        <label class="mx-filter"><input type="checkbox" id="mx-only-wrong" checked> Only the questions I got wrong · الأسئلة الخاطئة فقط</label>
        <div id="mx-review">${items.map((i, n) => `
          <details class="mx-rev ${i.ok ? "mx-rev-ok" : "mx-rev-bad"}">
            <summary>${i.ok ? "✓" : "✗"} ${n + 1}. ${esc(i.q.q.length > 140 ? i.q.q.slice(0, 140) + "…" : i.q.q)}</summary>
            <p class="mx-stem">${esc(i.q.q)}</p>
            ${stemArHtml(i.q)}
            <div class="mx-opts">${optionsHtml(i.q, Object.assign({}, i.x, { chosen: i.x.checked ? i.x.chosen : null }), true)}</div>
            ${explanationHtml(i.q, Object.assign({}, i.x, { chosen: i.x.checked ? i.x.chosen : null }))}
          </details>`).join("")}</div>
      </section>`;
    const filt = () => {
      const only = document.getElementById("mx-only-wrong").checked;
      app.querySelectorAll(".mx-rev-ok").forEach((d) => { d.hidden = only; });
    };
    document.getElementById("mx-only-wrong").onchange = filt;
    filt();
    app.querySelector('[data-act="new"]').onclick = setupScreen;
    app.querySelector('[data-act="home"]').onclick = () => { store.del("current"); startScreen(); };
    window.scrollTo(0, 0);
  };

  // Keys: a letter or 1-9 chooses, Enter checks or goes on.
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const btns = [...app.querySelectorAll(".mx-q .mx-opt:not([disabled])")];
    const k = e.key.toUpperCase();
    const n = "123456789".indexOf(k) >= 0 ? "123456789".indexOf(k) : LETTERS.indexOf(k);
    if (btns.length && n >= 0 && k.length === 1) { btns[n] && btns[n].click(); return; }
    if (e.key === "Enter") {
      const b = app.querySelector('.mx-q [data-act="check"]:not([disabled]), .mx-q [data-act="next"]');
      if (b) { e.preventDefault(); b.click(); }
    }
  });

  loadAll().then(() => {
    B.questions.forEach((q) => { byId[q.id] = q; });
    // An exam saved with questions that are no longer in the bank is dropped.
    const cur = store.get("current", null);
    if (cur && cur.items.some((x) => !byId[x.id])) store.del("current");
    if (cur && !cur.done && byId[cur.items[0].id] && Date.now() < cur.endAt) questionScreen();
    else if (cur && !cur.done && byId[cur.items[0].id]) finish(true);
    else startScreen();
  });
})();
