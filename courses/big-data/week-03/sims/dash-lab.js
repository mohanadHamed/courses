// Dashboard Lab: a simulator that looks like the editor of Looker Studio
// (Big Data Lab 3, Tasks 2 and 3). The student adds the table shop.sales as
// the data, adds charts (a scorecard, a time series, a bar chart) and a
// drop-down control, chooses for each chart a dimension and a metric in the
// Properties panel, filters by a country and switches to View. The numbers
// are summed up by dash-charts.js: no SQL to type (business students,
// courses/big-data/NOTES.md). The steps under it have their details and
// Show me; the work stays in this browser (localStorage).
//
// ?shot=<name> draws one screen of the worksheet with its orange numbers.
(() => {
  const SHOT = new URLSearchParams(location.search).get("shot");
  const DATA = "../../week-02/sims/online_retail_2010.csv";
  const KEY = "dash-lab3";
  const C = () => window.DashCharts;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const root = $("#dash");
  const TYPES = { scorecard: "Scorecard", series: "Time series", bar: "Bar chart" };
  let rows = null, st;
  const fresh = () => ({ data: false, charts: [], control: null, sel: null, menu: null, dialog: null, pick: [], mode: "edit", done: [] });
  const done = (k) => st.done.includes(k);
  const mark = (k) => { if (!done(k)) st.done.push(k); };
  const has = (f) => st.charts.some(f);

  // ---------- The steps: a title, the details, Show me ----------
  const step = (task, title, detail, shots) => '<span class="b-task">' + task + "</span> <b>" + title + '</b><span class="b-detail">(' + detail + ")</span>" +
    (shots ? '<details class="b-show"><summary>Show me</summary>' + shots.map((f) => '<img src="../images/' + f + '" alt="The screen of this step" loading="lazy">').join("") + "</details>" : "");
  const MISSIONS = [
    [step("Task 2", "Add the data: the table sales",
      "Click <b>Add data</b> (at the top). Choose <b>BigQuery</b>, then <b>big-data-lab</b> › <b>shop</b> › <b>sales</b>. Click <b>Add</b>.", ["dash-add.png"]),
      () => st.data],
    [step("Task 2", "A scorecard: the total revenue",
      "Click <b>Add a chart</b>, then <b>Scorecard</b>. In <b>Properties</b> on the right, <b>Metric</b>: choose <b>Revenue</b>.", ["dash-menu.png", "dash-score.png"]),
      () => has((c) => c.type === "scorecard" && c.metric === "revenue")],
    [step("Task 2", "A time series: the revenue of each month",
      "Click <b>Add a chart</b>, then <b>Time series</b>. In <b>Properties</b>: <b>Dimension</b>: <b>InvoiceDate (Month)</b>; <b>Metric</b>: <b>Revenue</b>.", ["dash-series.png"]),
      () => has((c) => c.type === "series" && c.metric === "revenue")],
    [step("Task 2", "A bar chart: the revenue of each country",
      "Click <b>Add a chart</b>, then <b>Bar chart</b>. In <b>Properties</b>: <b>Dimension</b>: <b>Country</b>; <b>Metric</b>: <b>Revenue</b>.", ["dash-bar.png"]),
      () => has((c) => c.type === "bar" && c.dim === "country" && c.metric === "revenue")],
    [step("Task 3", "A filter: a list of the countries",
      "Click <b>Add a control</b>, then <b>Drop-down list</b>. In <b>Properties</b>: <b>Control field</b>: <b>Country</b>.", ["dash-control.png"]),
      () => !!st.control && st.control.field === "country"],
    [step("Task 3", "Use the filter: Germany",
      "On the report, click the drop-down list <b>Country</b> and choose <b>Germany</b>. Every chart now shows only Germany: the same rows as your WHERE in Task 1.", ["dash-filter.png"]),
      () => done("filter-de")],
    [step("Task 3", "View the dashboard",
      "Click <b>View</b> (top right): the dashboard as a manager sees it, with no editing. <b>Edit</b> takes you back.", ["dash-view.png"]),
      () => done("view")],
    [step("Finished early?", "One more scorecard: Customers",
      "Click <b>Add a chart</b>, then <b>Scorecard</b>. <b>Metric</b>: <b>Customers</b>, the number of different customers. Then try <b>Orders</b>."),
      () => has((c) => c.type === "scorecard" && c.metric === "customers"), "extra"],
  ];
  const showOpen = new Set();
  function steps() {
    const ol = $("#jobs"); if (!ol) return;
    ol.innerHTML = ""; let k = 0, n = 0, extra = 0;
    MISSIONS.forEach(([t, ok, kind], i) => {
      const li = document.createElement("li"); li.innerHTML = t;
      const d = li.querySelector("details");
      if (d) { d.open = showOpen.has(i); d.addEventListener("toggle", () => { if (d.open) showOpen.add(i); else showOpen.delete(i); }); }
      const yes = ok();
      if (yes) li.className = "ok";
      if (kind === "extra") { if (yes) extra++; } else { n++; if (yes) k++; }
      ol.appendChild(li);
    });
    $("#progress").textContent = k + " of " + n + " done" + (extra ? " (+ the extra step)" : "");
  }
  const allDone = () => MISSIONS.every(([, ok, kind]) => kind === "extra" || ok());
  function say(t, bad) {
    const m = $("#msg"), end = !bad && allDone();
    m.innerHTML = t + (end ? "<br><b>All done: your first dashboard. Show your teacher.</b>" : "");
    m.className = "message" + (bad ? " bad" : end ? " good" : "");
  }
  function save() { if (SHOT) return; try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* fine */ } }

  // ---------- Drawing ----------
  const filtered = () => (st.control && st.control.value ? rows.filter((r) => r[st.control.field] === st.control.value) : rows);
  function chartBody(c) {
    const D = C(), rs = filtered();
    if (c.type === "scorecard") return D.scorecard(rs, c.metric);
    if (c.type === "series") return c.dim === "month" ? D.line(rs, c.metric) : '<div class="dc-empty">A time series needs a date: Dimension InvoiceDate (Month).</div>';
    return D.bars(rs, c.dim, c.metric);
  }
  function cardHtml(c, i) {
    const t = c.type === "scorecard" ? "" : '<div class="d-ct">' + esc(C().METRICS[c.metric].label) + " by " + esc(C().DIMENSIONS[c.dim].label) + "</div>";
    return '<div class="d-card d-' + c.type + (st.sel === i && st.mode === "edit" ? " sel" : "") + '" data-card="' + i + '" data-mk="card-' + c.type + '">' + t + chartBody(c) + "</div>";
  }
  function controlHtml() {
    if (!st.control) return "";
    const c = st.control, vals = [...new Set(rows.map((r) => r[c.field]))].sort();
    return '<div class="d-ctrl' + (st.sel === "ctrl" && st.mode === "edit" ? " sel" : "") + '" data-card="ctrl" data-mk="ctrl"><label>' + esc(C().DIMENSIONS[c.field].label) +
      ' <select id="d-filter" data-mk="filter"><option value="">All</option>' + vals.map((v) => "<option" + (v === c.value ? " selected" : "") + ">" + esc(v) + "</option>").join("") + "</select></label></div>";
  }
  function propsHtml() {
    if (st.mode !== "edit") return "";
    const D = C();
    if (st.sel === "ctrl" && st.control) {
      return '<aside class="d-props"><div class="d-ph">Drop-down list</div><div class="d-pt">Setup</div><label class="d-f" data-mk="p-field"><span>Control field</span><select id="p-field">' +
        Object.entries(D.DIMENSIONS).filter(([k]) => k !== "month").map(([k, v]) => '<option value="' + k + '"' + (k === st.control.field ? " selected" : "") + ">" + esc(v.label) + "</option>").join("") + "</select></label>" +
        '<div class="d-note">The list on the report shows every value of this field. Choosing one filters every chart.</div></aside>';
    }
    const c = st.charts[st.sel];
    if (!c) return '<aside class="d-props"><div class="d-ph">Properties</div><div class="d-note">' + (st.data ? "Click a chart on the report to see its properties." : "No data yet: click <b>Add data</b>.") + "</div></aside>";
    const dimSel = c.type === "scorecard" ? "" : '<label class="d-f" data-mk="p-dim"><span>Dimension</span><select id="p-dim">' +
      Object.entries(D.DIMENSIONS).map(([k, v]) => '<option value="' + k + '"' + (k === c.dim ? " selected" : "") + ">" + esc(v.label) + "</option>").join("") + "</select></label>";
    return '<aside class="d-props"><div class="d-ph">' + TYPES[c.type] + '</div><div class="d-pt">Setup</div><div class="d-f"><span>Data source</span><b>sales</b></div>' + dimSel +
      '<label class="d-f" data-mk="p-metric"><span>Metric</span><select id="p-metric">' +
      Object.entries(D.METRICS).map(([k, v]) => '<option value="' + k + '"' + (k === c.metric ? " selected" : "") + ">" + esc(v.label) + " (" + esc(v.hint) + ")</option>").join("") + "</select></label>" +
      (c.type === "bar" ? '<div class="d-note">Sort: the metric, biggest first; the top 10.</div>' : "") +
      '<div class="d-note"><b>Dimension</b> = the groups (one for each country, each month). <b>Metric</b> = the number of each group.</div>' +
      '<button class="d-del" data-act="del">Delete this chart</button></aside>';
  }
  function menuHtml() {
    if (!st.menu) return "";
    const items = st.menu === "chart" ? [["add-scorecard", "Scorecard", "▣"], ["add-series", "Time series", "📈"], ["add-bar", "Bar chart", "📊"], ["x", "Table", "▦"], ["x", "Pie chart", "◔"]]
      : [["add-ctrl", "Drop-down list", "▾"], ["x", "Date range control", "📅"], ["x", "Input box", "⌨"]];
    return '<div class="d-menu" style="left:' + (st.menu === "chart" ? 150 : 270) + 'px">' + items.map(([a, t, ic]) => '<button data-act="' + a + '" data-mk="m-' + a + '"><span>' + ic + "</span>" + t + "</button>").join("") + "</div>";
  }
  function dialogHtml() {
    if (!st.dialog) return "";
    const p = st.pick, lvl = [["BigQuery", "Google Sheets", "File upload (CSV)", "PostgreSQL"], ["big-data-lab", "bigquery-public-data"], ["shop"], ["sales", "customers"]];
    const col = (i) => '<div class="d-col"><div class="d-colh">' + ["Connectors", "Projects", "Datasets", "Tables"][i] + "</div>" +
      (i === 0 || p[i - 1] ? lvl[i].map((v) => '<button data-pick="' + i + '" data-v="' + v + '" data-mk="pick-' + v + '" class="' + (p[i] === v ? "on" : "") + '">' + esc(v) + "</button>").join("") : "") + "</div>";
    return '<div class="d-dim"><div class="d-dialog"><div class="d-dh"><b>Add data to report</b><button class="d-x" data-act="close" aria-label="Close">✕</button></div>' +
      '<div class="d-cols">' + [0, 1, 2, 3].map(col).join("") + '</div><div class="d-df">' + (p[3] === "customers" ? '<span class="d-warn">customers has 0 rows: choose sales.</span>' : "") +
      '<button class="d-btn" data-act="close">Cancel</button><button class="d-primary" data-act="add" data-mk="add">Add</button></div></div></div>';
  }
  function draw() {
    const edit = st.mode === "edit";
    root.innerHTML = '<div class="d-addr"><span>&#8592; &#8594;</span><b>lookerstudio.google.com/reporting/shop-sales/edit</b></div>' +
      '<div class="d-top"><span class="d-logo">Looker Studio</span><b class="d-title">Shop sales dashboard</b>' +
      '<span class="d-mode"><button data-act="edit" class="' + (edit ? "on" : "") + '">Edit</button><button data-act="view" class="' + (!edit ? "on" : "") + '" data-mk="view">View</button></span></div>' +
      (edit ? '<div class="d-tool"><button data-act="data" data-mk="t-data">⊕ Add data</button><button data-act="chart" data-mk="t-chart">Add a chart ▾</button><button data-act="ctrl" data-mk="t-ctrl">Add a control ▾</button><span class="d-sep"></span><span class="d-src">Data: ' + (st.data ? "<b>sales</b>" : "none") + "</span></div>" + menuHtml() : "") +
      '<div class="d-body' + (edit ? "" : " view") + '"><div class="d-canvas">' + controlHtml() +
      (st.charts.length ? '<div class="d-grid">' + st.charts.map(cardHtml).join("") + "</div>" : '<div class="d-blank">' + (st.data ? "Click <b>Add a chart</b> to put a chart on the report." : "An empty report. Start with <b>Add data</b>.") + "</div>") +
      "</div>" + propsHtml() + "</div>" + dialogHtml();
    const on = (id, ev, f) => { const el = $("#" + id, root); if (el) el.addEventListener(ev, () => f(el)); };
    on("p-metric", "change", (el) => { st.charts[st.sel].metric = el.value; save(); draw(); say(changedSay(st.charts[st.sel])); });
    on("p-dim", "change", (el) => { st.charts[st.sel].dim = el.value; save(); draw(); say(changedSay(st.charts[st.sel])); });
    on("p-field", "change", (el) => { st.control.field = el.value; st.control.value = ""; save(); draw(); say("The list now shows every <b>" + esc(C().DIMENSIONS[el.value].label) + "</b>."); });
    on("d-filter", "change", (el) => {
      st.control.value = el.value; if (el.value === "Germany") mark("filter-de"); save(); draw();
      say(el.value ? "Every chart shows only <b>" + esc(el.value) + "</b>: " + C().fmt(C().metricValue(filtered(), "revenue"), "revenue") + " of revenue, " + filtered().length + " rows. A filter = a WHERE without typing." : "All the countries again.");
    });
    steps();
    if (SHOT) shotMarks();
  }
  function changedSay(c) {
    const D = C(), m = D.METRICS[c.metric].label;
    if (c.type === "scorecard") return "The scorecard shows one number: <b>" + m + "</b> = " + D.fmt(D.metricValue(filtered(), c.metric), c.metric) + ". A <b>KPI</b>: one number that tells how the business is doing.";
    if (c.type === "series") return c.dim === "month" ? "<b>" + m + "</b> month by month. Which month is the best? Look at November: people buy gifts before Christmas." : "A time series needs a date: choose <b>InvoiceDate (Month)</b>.";
    return "<b>" + m + "</b> for each <b>" + D.DIMENSIONS[c.dim].label + "</b>, the biggest first." + (c.dim === "country" && c.metric === "revenue" ? " The United Kingdom brings most of the money." : "");
  }

  // ---------- Clicks ----------
  function addChart(type) {
    if (!st.data) return say("First the data: click <b>Add data</b>. A chart needs data.", true);
    const c = { type, metric: "count", dim: type === "series" ? "month" : "product" };
    st.charts.push(c); st.sel = st.charts.length - 1; st.menu = null; save(); draw();
    say("A new <b>" + TYPES[type] + "</b>. It shows <b>Record Count</b> (the number of rows) for now. In <b>Properties</b> on the right, choose the " + (type === "scorecard" ? "<b>Metric</b>." : "<b>Dimension</b> and the <b>Metric</b>."));
  }
  function act(a) {
    if (a === "data") { st.dialog = true; st.pick = []; st.menu = null; draw(); return say("Choose where the data is: <b>BigQuery</b>, then your project, dataset and table."); }
    if (a === "close") { st.dialog = null; draw(); return; }
    if (a === "add") {
      if (st.pick[3] !== "sales") return say("Choose the table <b>sales</b> (BigQuery › big-data-lab › shop › sales).", true);
      st.data = true; st.dialog = null; save(); draw();
      return say("The table <b>sales</b> is the data of the report: " + rows.length.toLocaleString("en-US") + " rows. Now <b>Add a chart</b>.");
    }
    if (a === "chart" || a === "ctrl") { if (!st.data) return say("First the data: click <b>Add data</b>.", true); st.menu = st.menu === a ? null : a === "chart" ? "chart" : "ctrl"; draw(); return; }
    if (a === "add-scorecard") return addChart("scorecard");
    if (a === "add-series") return addChart("series");
    if (a === "add-bar") return addChart("bar");
    if (a === "add-ctrl") {
      if (st.control) { st.menu = null; st.sel = "ctrl"; draw(); return say("The report has its drop-down list already: change its <b>Control field</b> on the right.", true); }
      st.control = { field: "product", value: "" }; st.sel = "ctrl"; st.menu = null; save(); draw();
      return say("A <b>drop-down list</b> on the report. In <b>Properties</b>: <b>Control field</b>: choose <b>Country</b>.");
    }
    if (a === "x") { st.menu = null; draw(); return say("Not in this lab.", true); }
    if (a === "del") { st.charts.splice(st.sel, 1); st.sel = null; save(); draw(); return say("The chart is deleted."); }
    if (a === "view") { st.mode = "view"; st.menu = null; mark("view"); save(); draw(); return say("<b>View</b>: the dashboard as a manager sees it. No menus, no properties: only the numbers. The filter still works."); }
    if (a === "edit") { st.mode = "edit"; draw(); return say("<b>Edit</b>: back to the editor."); }
  }
  root.addEventListener("click", (e) => {
    const t = e.target.closest("[data-act],[data-pick],[data-card]");
    if (!t) { if (st.menu) { st.menu = null; draw(); } return; }
    if (t.dataset.act) return act(t.dataset.act);
    if (t.dataset.pick !== undefined) { const i = Number(t.dataset.pick); st.pick = st.pick.slice(0, i); st.pick[i] = t.dataset.v; draw();
      if (i === 0 && t.dataset.v !== "BigQuery") return say("Our data is in <b>BigQuery</b>: choose BigQuery.", true);
      return; }
    if (t.dataset.card !== undefined && st.mode === "edit" && !e.target.closest("select")) { st.sel = t.dataset.card === "ctrl" ? "ctrl" : Number(t.dataset.card); draw(); }
  });
  $("#reset").addEventListener("click", () => { try { localStorage.removeItem(KEY); } catch (e) { /* fine */ } st = fresh(); draw(); say("Start: click <b>Add data</b> (at the top)."); });

  // ---------- The screens of the worksheet (?shot=…) ----------
  const base = () => { st.data = true; };
  const chart = (type, metric, dim) => { st.charts.push({ type, metric, dim }); st.sel = st.charts.length - 1; };
  const SHOTS = {
    "add": { go: () => { st.dialog = true; st.pick = ["BigQuery", "big-data-lab", "shop", "sales"]; }, marks: ['[data-mk="pick-BigQuery"]', '[data-mk="pick-big-data-lab"]', '[data-mk="pick-shop"]', '[data-mk="pick-sales"]', '[data-mk="add"]'] },
    "menu": { go: () => { base(); st.menu = "chart"; }, marks: ['[data-mk="t-chart"]', '[data-mk="m-add-scorecard"]'] },
    "score": { go: () => { base(); chart("scorecard", "revenue"); }, marks: ['[data-mk="card-scorecard"]', '[data-mk="p-metric"]'] },
    "series": { go: () => { base(); chart("scorecard", "revenue"); chart("series", "revenue", "month"); }, marks: ['[data-mk="p-dim"]', '[data-mk="p-metric"]', '[data-mk="card-series"]'] },
    "bar": { go: () => { base(); chart("scorecard", "revenue"); chart("series", "revenue", "month"); chart("bar", "revenue", "country"); }, marks: ['[data-mk="p-dim"]', '[data-mk="p-metric"]', '[data-mk="card-bar"]'] },
    "control": { go: () => { base(); chart("scorecard", "revenue"); chart("series", "revenue", "month"); chart("bar", "revenue", "country"); st.control = { field: "country", value: "" }; st.sel = "ctrl"; },
      marks: ['[data-mk="t-ctrl"]', '[data-mk="ctrl"]', '[data-mk="p-field"]'] },
    "filter": { go: () => { base(); chart("scorecard", "revenue"); chart("series", "revenue", "month"); chart("bar", "revenue", "country"); st.control = { field: "country", value: "Germany" }; st.sel = null; },
      marks: ['[data-mk="filter"]', '[data-mk="card-scorecard"]'] },
    "view": { go: () => { base(); chart("scorecard", "revenue"); chart("series", "revenue", "month"); chart("bar", "revenue", "country"); st.control = { field: "country", value: "" }; st.sel = null; st.mode = "view"; },
      marks: ['[data-mk="view"]'] },
  };
  let shotList = [];
  function shotMarks() {
    if (new URLSearchParams(location.search).has("poster")) return;
    shotList.forEach((sel, i) => {
      const el = $(sel, root); if (!el) return;
      const b = document.createElement("span"); b.className = "b-mk"; b.textContent = i + 1;
      const host = /^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName) ? el.parentElement : el;
      host.classList.add("b-mkhost"); host.appendChild(b);
    });
  }

  // ---------- Start ----------
  (async () => {
    root.innerHTML = '<div class="d-blank">Opening Looker Studio…</div>';
    rows = await C().load(DATA);
    st = fresh();
    if (SHOT && SHOTS[SHOT]) {
      SHOTS[SHOT].go(); shotList = SHOTS[SHOT].marks; document.body.classList.add("shot"); draw(); return;
    }
    try { const s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s && Array.isArray(s.charts)) st = Object.assign(fresh(), s, { menu: null, dialog: null }); } catch (e) { /* start empty */ }
    draw();
    say(st.data ? "Welcome back: your dashboard is still here (in this browser). <b>Start again</b> starts over." : "Start: click <b>Add data</b> (at the top).");
  })().catch((e) => { root.innerHTML = '<div class="d-blank">The simulator could not start: ' + esc(e.message) + ". Reload the page.</div>"; });
})();
