// The midterm exam of 29 November 2026 on midterm-prep.qmd: a button shows
// the 45 questions of the exam (midterm-exam-data.js), by unit, each with its
// right answer and the reason in English and Arabic, in the look of the
// review at the end of the practice exam (midterm-quiz.js).
(() => {
  const EXAM = window.MIDTERM_EXAM || [];
  const UNITS = window.MIDTERM_UNITS || {};
  const LETTERS = ["A", "B", "C", "D"];
  const app = document.getElementById("me-app");
  if (!app) return;

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const count = (u) => EXAM.filter((b) => b.u == u).length;
  const units = [...new Set(EXAM.map((b) => b.u))];

  function intro() {
    app.innerHTML = `
      <div class="mq-card mq-intro">
        <h2>The questions of the exam · أسئلة الامتحان</h2>
        <ul class="mq-facts">
          <li>The midterm exam was on <b>29 November 2026</b>: <b>${EXAM.length} questions</b> on Units 1–4.</li>
          <li>Here you see every question with its <b>right answer</b> and the <b>reason</b> in English and Arabic.</li>
          <li>In your exam the options may have had another order (other letters).</li>
        </ul>
        <ul class="mq-facts" dir="rtl" lang="ar">
          <li>عُقد الامتحان النصفي يوم <b>29 تشرين الثاني 2026</b>: <b>${EXAM.length} سؤالاً</b> عن الوحدات من 1 إلى 4.</li>
          <li>هنا تجد كل سؤال مع <b>إجابته الصحيحة</b> و<b>السبب</b> بالعربية والإنجليزية.</li>
          <li>قد يكون ترتيب الخيارات (الأحرف) في امتحانك مختلفاً.</li>
        </ul>
        <p class="mq-units">${units.map((u) => `<span>${esc(UNITS[u] || "Unit " + u)}: ${count(u)} questions</span>`).join("")}</p>
        <button type="button" class="mq-btn mq-primary" id="me-show">Show the ${EXAM.length} questions and answers · اعرض الأسئلة والإجابات ▼</button>
      </div>`;
    document.getElementById("me-show").addEventListener("click", show);
  }

  function show() {
    let n = 0;
    const parts = units.map((u) => {
      const items = EXAM.filter((b) => b.u == u).map((b) => {
        n += 1;
        const opts = b.o.map((o, i) => `<div class="mq-opt ${i === b.a ? "mq-right" : "mq-off"}"><span class="mq-letter">${LETTERS[i]}</span><span>${esc(o)}${i === b.a ? " ✓" : ""}</span></div>`).join("");
        return `<li class="mq-ok" id="me-q${n}">
          <p class="mq-q">${n}. ${esc(b.q)}</p>
          <div class="mq-opts">${opts}</div>
          <div class="mq-fb mq-fb-ok">
            <p class="mq-verdict">✓ Right answer: ${LETTERS[b.a]}</p>
            <p class="mq-why"><b>Why:</b> ${esc(b.en)}</p>
            <p class="mq-why" dir="rtl" lang="ar"><b>السبب:</b> ${esc(b.ar)}</p>
          </div></li>`;
      }).join("");
      return `<h3 class="me-unit">${esc(UNITS[u] || "Unit " + u)} · ${count(u)} questions</h3><ol class="mq-list me-list">${items}</ol>`;
    }).join("");
    app.innerHTML = `
      <div class="mq-card">
        <p class="mq-meta">Midterm exam · 29 November 2026 · ${EXAM.length} questions with their answers · الامتحان النصفي مع الإجابات</p>
        ${parts}
        <button type="button" class="mq-btn" id="me-hide">Hide the questions · إخفاء الأسئلة ▲</button>
      </div>`;
    document.getElementById("me-hide").addEventListener("click", () => { intro(); app.scrollIntoView({ behavior: "smooth" }); });
  }

  intro();
})();
