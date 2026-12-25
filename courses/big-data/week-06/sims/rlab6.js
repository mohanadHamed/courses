// R Lab 6: the simulator of RStudio Desktop on Windows (the look of Lab 4, rlab.css)
// for Big Data Lab 6, "Explore and visualize", with the R of ../../week-04/sims/r-engine.js
// (the same answers and messages as real R on the same file).
//
// RStudio is on the lab computers (since Lab 6), so the worksheet is for the real
// RStudio; this simulator is the way out when RStudio has a problem on a computer,
// the practice at home, and the source of the worksheet's pictures.
//
// New in Lab 6: the Plots pane (barplot draws here, with the axis and the margins of
// base R), its Export menu and the dialog Save Plot as Image. Hand in: the script and
// the two charts (countries.png, months.png), or the Excel report with native charts.
//
// ?shot=<name> draws one screen of the worksheet with its orange numbers
// (tools/bq_sim_shots.sh); &poster=1 gives a poster without numbers.
(() => {
  const P = new URLSearchParams(location.search);
  const SHOT = P.get("shot"), POSTER = P.has("poster");
  const KEY = "r-lab6";
  const FILE = "online_retail_2010.csv";
  const URL0 = "https://mohanadhamed.github.io/courses/courses/big-data/week-04/files/" + FILE;
  const DESK = "C:/Users/student/Desktop";
  const IMG1 = "countries.png", IMG2 = "months.png";
  const SAMPLE_ID = "20231234";
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const num = (n) => Number(n).toLocaleString("en-US");
  const norm = (s) => s.replace(/#.*$/gm, "").replace(/\s+/g, "").replace(/'/g, '"');
  const size = (b) => (b >= 1048576 ? (b / 1048576).toFixed(1) + " MB" : b >= 1024 ? (b / 1024).toFixed(1) + " KB" : b + " B");
  // The answers of the lab (real R on the file: courses/big-data/NOTES.md).
  const ANS = { rows: 21019, clean: 16251, rev: 362394.2, countries: 37, top: ["United Kingdom", "EIRE", "Netherlands", "Germany", "France"], months: 13, uk: 305191.75, nov: 54594.89 };

  // The code of the worksheet.
  const T1 = ["download.file(\"" + URL0 + "\", \"" + FILE + "\")", "sales <- read.csv(\"" + FILE + "\")",
    "clean <- subset(sales, !is.na(Customer.ID) & Quantity > 0 & Price > 0)", "clean$Revenue <- clean$Quantity * clean$Price", "sum(clean$Revenue)"];
  const T2 = ["countries <- tapply(clean$Revenue, clean$Country, sum)", "top5 <- head(sort(countries, decreasing = TRUE), 5)", "top5",
    "barplot(top5, main = \"Revenue by country\", col = \"steelblue\")"];
  const T3 = ["clean$Month <- substr(clean$InvoiceDate, 1, 7)", "months <- tapply(clean$Revenue, clean$Month, sum)", "months",
    "barplot(months, main = \"Revenue by month\", col = \"steelblue\", las = 2)"];
  const TX = ["barplot(tail(top5, 4), main = \"Without the United Kingdom\", col = \"orange\")"];
  const A1 = "# Top country: ...", A2 = "# Best month: ...";
  const idLine = () => "# Lab 6 · Name: your name · ID: " + (projId() || "your ID");
  const TYPE = { t1: () => [idLine(), "", "# Task 1: get the data ready", ...T1], t2: () => ["# Task 2: revenue by country", ...T2, A1],
    t3: () => ["# Task 3: revenue by month", ...T3, A2], tx: () => ["# Finished early? Without the United Kingdom", ...TX] };
  // Try a change: typed into the Console; what each one shows.
  const CHANGES = [
    { id: "nosort", label: "Without sort", code: "head(countries, 5)",
      say: "Without <b>sort</b>, head() takes the first five <b>in the alphabet</b>: Australia, Austria, Bahrain … not the five biggest." },
    { id: "nodec", label: "Without decreasing = TRUE", code: "head(sort(countries), 5)",
      say: "sort() goes from <b>small to big</b> by itself: these are the five <b>smallest</b> countries. <b>decreasing = TRUE</b> puts the biggest first." },
    { id: "mean", label: "mean instead of sum", code: "head(sort(tapply(clean$Revenue, clean$Country, mean), decreasing = TRUE), 5)",
      say: "The <b>average</b> line of a sale: the Netherlands first (£94.87), the United Kingdom is not in the five. The UK sells <b>often</b>; the Netherlands buys <b>a lot at once</b>. Another question gives another answer." },
    { id: "length", label: "length: how many lines?", code: "head(sort(tapply(clean$Revenue, clean$Country, length), decreasing = TRUE), 5)",
      say: "<b>length</b> counts the lines of each country: 14,787 for the United Kingdom, 332 for EIRE." },
    { id: "percent", label: "The share of each country (%)", code: "round(top5 / sum(clean$Revenue) * 100, 1)",
      say: "The part of the whole: the United Kingdom brings <b>84.2%</b> of the revenue. A manager asks: what if this one market has a bad year?" },
    { id: "nolas", label: "months without las = 2", code: "barplot(months)",
      say: "Without <b>las = 2</b> the names lie flat, and R leaves out the ones with no room. <b>las = 2</b> turns them, so every month has its name. No main, no col: no title, grey bars." },
    { id: "color", label: "Another colour", code: "barplot(top5, main = \"Revenue by country\", col = \"tomato\")",
      say: "R knows 657 colours by name: <b>tomato</b>, <b>orange</b>, <b>darkgreen</b>, <b>gold</b> …" },
    { id: "case", label: "Barplot with a capital B", code: "Barplot(top5)",
      say: "<b>could not find function \"Barplot\"</b>: R sees capital and small letters as different. The function is <b>barplot</b>." },
    { id: "nodollar", label: "Forget clean$", code: "tapply(Revenue, Country, sum)",
      say: "<b>object not found</b>: R does not know which table. Write the table, then <b>$</b>, then the column: <b>clean$Revenue</b>." },
  ];

  let R, csv, st;
  const banner = () => [
    { k: "bn", t: "R version 4.6.2 (2026-10-29 ucrt) -- \"Diversified Portfolio\"\nCopyright (C) 2026 The R Foundation for Statistical Computing\nPlatform: x86_64-w64-mingw32/x64\n\nR is free software and comes with ABSOLUTELY NO WARRANTY.\nYou are welcome to redistribute it under certain conditions.\nType 'license()' or 'licence()' for distribution details.\n\nR is a collaborative project with many contributors.\nType 'contributors()' for more information and\n'citation()' on how to cite R or R packages in publications.\n\nType 'demo()' for some demos, 'help()' for on-line help, or\n'help.start()' for an HTML browser interface to help.\nType 'q()' to quit R.\n" }];
  const fresh = () => ({ project: null, where: "~", script: null, tab: "script", views: [], menu: null, dialog: null, out: banner(), more: "", hist: [], hi: -1,
    done: [], vals: {}, tries: [], log: [], ftab: "files", plots: [], pi: -1, images: {}, expMenu: false, exported: null, who: { name: "", id: "" } });
  const done = (k) => st.done.includes(k);
  const mark = (k) => { if (!done(k)) st.done.push(k); };
  const isDf = (n, rows) => { const v = R && R.get(n); return !!(v && v.t === "df" && v.nrow === rows); };
  const projDir = () => (st.project ? (st.where === DESK ? DESK : "~") + "/" + st.project : "~");
  const home = () => projDir();
  const projId = () => { const m = st && st.project && /^lab6_(.+)$/i.exec(st.project); return m ? m[1] : ""; };
  const okProject = () => !!st.project && /^lab6_[0-9]{5,}$/i.test(st.project) && st.where === DESK;
  const firstLine = () => (st.script ? (st.script.text.split("\n").find((l) => l.trim()) || "") : "");
  const okIdLine = () => { const l = firstLine(); return /^\s*#/.test(l) && /\d{5,}/.test(l) && /[A-Za-z\u0600-\u06FF]{2,}/.test(l.replace(/Lab|Name|ID/g, "")) && !/your name|your ID/i.test(l); };
  const cleanOk = () => { const c = R && R.get("clean"); return !!(c && c.t === "df" && c.nrow === ANS.clean && c.names.includes("Revenue")); };
  const totals = (n, k, best) => { const v = R && R.get(n); return !!(v && v.t === "num" && v.names && v.v.length === k && Math.abs(Math.max(...v.v) - best) < 0.01); };
  const countriesOk = () => totals("countries", ANS.countries, ANS.uk);
  const top5Ok = () => totals("top5", 5, ANS.uk) && R.get("top5").names.join() === ANS.top.join();
  const monthsOk = () => totals("months", ANS.months, ANS.nov);
  const same = (p, name) => { const v = R && R.get(name); return !!(p && v && v.v && p.v.length === v.v.length && p.v.every((x, i) => Math.abs(x - v.v[i]) < 0.01)); };
  const drawn = (name) => st.plots.some((p) => same(p, name) && p.main);
  const imgOk = (f, name) => !!st.images[f] && same(st.images[f], name) && R.hasFile(projDir(), f);
  const scr = () => (st.script ? st.script.text : "");
  const ans1 = () => { const m = /#\s*Top country:\s*(.*)$/im.exec(scr()); return m ? m[1].trim() : ""; };
  const ans2 = () => { const m = /#\s*Best month:\s*(.*)$/im.exec(scr()); return m ? m[1].trim() : ""; };
  const ans1Ok = () => /united\s*kingdom|\bUK\b/i.test(ans1());
  const ans2Ok = () => /2010\s*[-/]\s*11|11\s*[-/]\s*2010|nov/i.test(ans2());
  const scriptOk = () => { if (!st.script || st.script.name !== "lab6.R" || !(R && R.hasFile(projDir(), "lab6.R"))) return false;
    const t = norm(st.savedText || ""); return /subset\(/.test(t) && (t.match(/tapply\(/g) || []).length >= 2 && (t.match(/barplot\(/g) || []).length >= 2; };

  // ---------- The steps of the worksheet ----------
  const step = (task, title, detail, shots) => '<span class="b-task">' + task + "</span> <b>" + title + '</b><span class="b-detail">(' + detail + ")</span>" +
    (shots ? '<details class="b-show"><summary>Show me</summary>' + shots.map((f) => '<img src="../images/' + f + '" alt="The screen of this step" loading="lazy">').join("") + "</details>" : "");
  const MISSIONS = [
    [step("Task 1", "Make the project lab6_&lt;your ID&gt; on the Desktop",
      "Click <b>File</b>, then <b>New Project…</b>, <b>New Directory</b>, <b>New Project</b>. In <b>Directory name</b> type <b>lab6_</b> and your student ID, for example <b>lab6_" + SAMPLE_ID + "</b>. Click <b>Browse…</b>, click <b>Desktop</b>, then <b>Select Folder</b>. Click <b>Create Project</b>.",
      ["r6-wizard-3.png", "r6-browse.png", "r6-project.png"]), okProject],
    [step("Task 1", "Open a script; write your name and ID in line 1",
      "Click <b>File</b>, <b>New File</b>, <b>R Script</b>. Click <b>Type for me: Task 1</b>. In line 1, change <b>your name</b> to your name (the ID comes from the project). The <b>#</b> makes it a comment: R skips it, the teacher reads it.",
      ["r6-idline.png"]), () => !!st.script && okIdLine()],
    [step("Task 1", "Get the data ready: sales, clean, Revenue",
      "Run the five lines of Task 1, one by one (they are the lines of Labs 4 and 5): <b>clean</b> has 16251 obs. of 9 variables, and <code>sum(clean$Revenue)</code> is <b>[1] 362394.2</b>.",
      ["r6-ready.png"]), () => cleanOk() && done("revsum")],
    [step("Task 2", "A total for each country: tapply",
      "Click <b>Type for me: Task 2</b>. Run <code>countries &lt;- tapply(clean$Revenue, clean$Country, sum)</code>: <b>countries</b> is in the Environment, with 37 totals."), countriesOk],
    [step("Task 2", "The five biggest: sort, then head",
      "Run <code>top5 &lt;- head(sort(countries, decreasing = TRUE), 5)</code>, then <code>top5</code>: the United Kingdom, EIRE (Ireland), the Netherlands, Germany, France.",
      ["r6-top5.png"]), () => top5Ok() && done("top5")],
    [step("Task 2", "Draw the chart: barplot",
      "Run the line <code>barplot(top5, …)</code>. The chart is in the <b>Plots</b> pane, at the bottom right.", ["r6-chart1.png"]), () => drawn("top5")],
    [step("Task 2", "Save the chart as countries.png",
      "In the <b>Plots</b> pane click <b>Export</b>, then <b>Save as Image...</b>. In <b>File name</b> type <b>countries</b>, then click <b>Save</b>. The file is in <b>Files</b>. In the script, write the answer: <b># Top country: United Kingdom</b>.",
      ["r6-export.png", "r6-image.png"]), () => imgOk(IMG1, "top5") && ans1Ok()],
    [step("Task 3", "The month of each sale: substr",
      "Click <b>Type for me: Task 3</b>. Run <code>clean$Month &lt;- substr(clean$InvoiceDate, 1, 7)</code>: letters 1 to 7 of the date, for example <b>2010-11</b>. <b>clean</b> has 10 variables now."),
      () => { const c = R && R.get("clean"); return cleanOk() && c.names.includes("Month") && c.cols[c.names.indexOf("Month")].v[0] === "2009-12"; }],
    [step("Task 3", "A total for each month: tapply again",
      "Run <code>months &lt;- tapply(clean$Revenue, clean$Month, sum)</code>, then <code>months</code>: 13 totals. The biggest is November 2010.", ["r6-months.png"]), () => monthsOk() && done("months")],
    [step("Task 3", "Draw the chart and save it as months.png",
      "Run the line <code>barplot(months, …, las = 2)</code>. Then <b>Export</b>, <b>Save as Image...</b>, <b>months</b>, <b>Save</b>. In the script, write the answer: <b># Best month: 2010-11</b>.",
      ["r6-chart2.png"]), () => imgOk(IMG2, "months") && ans2Ok()],
    [step("Task 3", "Save the script as lab6",
      "Click <b>File</b>, then <b>Save</b> (or <b>Ctrl + S</b>). Type <b>lab6</b> in <b>File name</b>, then click <b>Save</b>. <b>lab6.R</b> is in <b>Files</b>, with your two charts.",
      ["r6-saved.png"]), scriptOk],
    [step("Hand in", "Save your files on this computer",
      "Under the simulator, in <b>Hand in</b>: check your name and ID, click <b>Save the Excel report</b>, then <b>Save the R script</b>. Chrome asks where: choose <b>Desktop</b>, then <b>Save</b>."), () => !!st.exported],
    [step("Finished early?", "The chart without the United Kingdom",
      "Click <b>Type for me: Finished early?</b> and <b>Run</b> the line: now you can compare the other four countries."),
      () => st.plots.some((p) => p.v.length === 4 && p.names && p.names[0] === "EIRE"), "extra"],
  ];
  // The marks (10), the same for RStudio and the R Lab (the worksheet and the teacher's guide).
  const MARKS = () => [
    ["Task 1", "The project lab6_<ID> on the Desktop; line 1: name and ID", 1, okProject() && okIdLine(), st.project ? (st.where === DESK ? "Desktop\\" : "Documents\\") + st.project + " · " + (firstLine() || "no script") : "no project"],
    ["Task 1", "The clean table with Revenue: 16251 rows, 362394.2", 1, cleanOk() && done("revsum"), st.vals.rev !== undefined ? String(st.vals.rev) : "not run"],
    ["Task 2", "countries: 37 totals", 1, countriesOk(), countriesOk() ? "37 totals" : "not run"],
    ["Task 2", "top5: the five biggest countries", 1, top5Ok(), top5Ok() ? ANS.top.join(", ") : "not run"],
    ["Task 2", "The chart countries.png", 1, imgOk(IMG1, "top5"), st.images[IMG1] ? "saved: " + (st.images[IMG1].main || "no title") : "not saved"],
    ["Task 2", "The answer: the top country", 1, ans1Ok(), ans1() || "no answer"],
    ["Task 3", "months: 13 totals", 1, monthsOk(), monthsOk() ? "13 totals" : "not run"],
    ["Task 3", "The chart months.png", 1, imgOk(IMG2, "months"), st.images[IMG2] ? "saved: " + (st.images[IMG2].main || "no title") : "not saved"],
    ["Task 3", "The answer: the best month", 1, ans2Ok(), ans2() || "no answer"],
    ["Task 3", "The script saved as lab6.R, with the lines of the lab", 1, scriptOk(), st.script && st.script.name ? st.script.name : "not saved"],
  ];
  const marks = () => MARKS().reduce((s, m) => s + (m[3] ? m[2] : 0), 0);
  const allDone = () => MISSIONS.every(([, ok, kind]) => kind === "extra" || ok());
  const showOpen = new Set();
  function steps() {
    const ol = $("#jobs"); if (!ol) return;
    ol.innerHTML = ""; let k = 0, n = 0, extra = 0;
    MISSIONS.forEach(([t, ok, kind], i) => {
      const li = document.createElement("li"); li.innerHTML = t;
      const d = li.querySelector("details");
      if (d) { d.open = showOpen.has(i); d.addEventListener("toggle", () => { if (d.open) showOpen.add(i); else showOpen.delete(i); }); }
      const yes = !!(R && ok());
      if (yes) li.className = "ok";
      if (kind === "extra") { if (yes) extra++; } else { n++; if (yes) k++; }
      ol.appendChild(li);
    });
    $("#progress").textContent = k + " of " + n + " done" + (extra ? " (+ the extra step)" : "");
    drawHandin();
  }
  function say(t, bad) {
    const m = $("#msg"); if (!m) return;
    const end = !bad && allDone();
    m.innerHTML = t + (end ? "<br><b>All done: your files are saved. Show your teacher.</b>" : "");
    m.className = "message" + (bad ? " bad" : end ? " good" : "");
  }

  // ---------- Remember the work ----------
  function save() {
    if (SHOT) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ log: st.log, done: st.done, vals: st.vals, tries: st.tries, project: st.project, where: st.where, exported: st.exported, who: st.who, ftab: st.ftab,
        savedText: st.savedText || "", script: st.script ? { name: st.script.name, text: st.script.text } : null }));
    } catch (e) { /* no storage: fine */ }
  }
  function replay(saved) {
    for (const x of saved.log || []) {
      if (x.a === "proj") makeProject(x.name, x.where || "~", true);
      if (x.a === "run") R.run(x.code, { width: 80 }).events.forEach((e) => { if (e.plot) addPlot(e.plot); });
      if (x.a === "img") keepImage(x.name, x.p);
      if (x.a === "save") R.addFile(x.dir, x.name, x.size);
    }
    st.ftab = saved.ftab || "files"; st.log = saved.log || []; st.done = saved.done || []; st.vals = saved.vals || {}; st.tries = saved.tries || [];
    st.exported = saved.exported || null; st.who = saved.who || { name: "", id: "" }; st.savedText = saved.savedText || "";
    if (saved.script) st.script = { name: saved.script.name, text: saved.script.text, caret: 0 };
  }

  // ---------- Drawing ----------
  const root = $("#rs");
  function build() {
    root.innerHTML =
      '<div class="rs-win"><span class="ic">R</span><span class="t" id="wt"></span><span class="b">&#8211;</span><span class="b">&#9744;</span><span class="b">&#10005;</span></div>' +
      '<div class="rs-menu">' + ["File", "Edit", "Code", "View", "Plots", "Session", "Build", "Debug", "Profile", "Tools", "Help"].map((m) =>
        '<button type="button" data-menu="' + m.toLowerCase() + '">' + m + "</button>").join("") + "</div>" +
      '<div class="rs-tool"><button type="button" class="i plus" data-act="plus" title="New File"><span class="ficon" style="margin:0"></span>&#9662;</button><span class="sep"></span>' +
      '<button type="button" class="i" data-act="open" title="Open an existing file"><span class="ficon d" style="margin:0"></span></button><button type="button" class="i" data-act="save" title="Save current document"><span class="rs-sv"></span></button>' +
      '<span class="sep"></span><span class="go opt">Go to file/function</span><span class="sep opt"></span><span class="muted opt" style="font-size:12px;color:#555">Addins &#9662;</span>' +
      '<span class="grow"></span><span class="proj" id="pj"></span></div>' +
      '<div class="rs-grid"><div class="rs-col l1" id="lc"><div class="rs-pane rs-src" id="src" hidden></div><div class="rs-pane rs-con" id="con"></div></div>' +
      '<div class="rs-col r"><div class="rs-pane rs-env" id="env"></div><div class="rs-pane rs-files" id="files"></div></div></div><div id="ov"></div>';
  }
  function drawTop() {
    $("#wt").textContent = (st.project ? st.project + " - " : "") + "RStudio";
    $("#pj").innerHTML = st.project ? "<i>R</i> " + esc(st.project) + " &#9662;" : "<i>R</i> Project: (None) &#9662;";
    root.querySelectorAll(".rs-menu button").forEach((b) => b.classList.toggle("on", st.menu === b.dataset.menu));
  }
  function hl(line) {
    let h = "", m;
    const re = /("(?:[^"\\]|\\.)*"?|'(?:[^'\\]|\\.)*'?)|(#.*$)|(\b\d+(?:\.\d+)?L?\b)|(\b(?:TRUE|FALSE|NULL|NA|Inf)\b)|(<-|==|!=|<=|>=|[<>=&|!+\-*/$(),])/g;
    let last = 0;
    while ((m = re.exec(line))) {
      h += esc(line.slice(last, m.index));
      const cls = m[1] ? "s" : m[2] ? "c" : m[3] ? "n" : m[4] ? "k" : "o";
      h += '<span class="' + cls + '">' + esc(m[0]) + "</span>";
      last = m.index + m[0].length;
      if (!m[0].length) re.lastIndex++;
    }
    return h + esc(line.slice(last));
  }
  function caretLine() { const ta = $(".rs-ta", root); if (!ta || !st.script) return -1; return ta.value.slice(0, ta.selectionStart).split("\n").length - 1; }
  function paintCode() {
    const ta = $(".rs-ta", root); if (!ta) return;
    const lines = ta.value.split("\n"), cur = document.activeElement === ta || SHOT ? caretLine() : -1;
    $(".rs-hl", root).innerHTML = lines.map((l, i) => (i === cur ? '<span class="cur">' + (hl(l) || " ") + "</span>" : hl(l))).join("\n") + "\n";
    $(".rs-gut", root).textContent = lines.map((_, i) => i + 1).join("\n");
    syncScroll();
    if (SHOT) shotMarks();
  }
  function syncScroll() { const ta = $(".rs-ta", root); if (!ta) return; $(".rs-hl", root).scrollTop = ta.scrollTop; $(".rs-hl", root).scrollLeft = ta.scrollLeft; $(".rs-gut", root).scrollTop = ta.scrollTop; }
  function drawSource() {
    const src = $("#src"), lc = $("#lc");
    const open = !!st.script || st.views.length;
    src.hidden = !open; lc.className = "rs-col " + (open ? "l2" : "l1");
    if (!open) { src.innerHTML = ""; return; }
    if (!st.script && st.tab === "script") st.tab = "view:" + st.views[0];
    const tabs = (st.script ? ['<button type="button" class="rs-tab' + (st.tab === "script" ? " on" : "") + '" data-tab="script"><span class="fi">R</span>' +
      (st.script.name ? esc(st.script.name) : "Untitled1") + (st.script.dirty ? '<span class="dot">*</span>' : "") + '<span class="x">&#10005;</span></button>'] : [])
      .concat(st.views.map((v) => '<button type="button" class="rs-tab' + (st.tab === "view:" + v ? " on" : "") + '" data-tab="view:' + esc(v) + '"><span class="fi grid"></span>' + esc(v) +
        '<span class="x" data-close="' + esc(v) + '">&#10005;</span></button>')).join("");
    let body;
    if (st.tab === "script") {
      body = '<div class="rs-bar"><button type="button" class="lnk" data-act="save" title="Save"><span class="rs-sv"></span></button><span class="muted">&#9744; Source on Save</span><span class="grow"></span>' +
        '<button type="button" class="rs-run" data-act="run" title="Run the current line or selection (Ctrl+Enter)"><b>&#10140;</b> Run</button><span class="muted">&#8635;</span><span class="muted">&#10140; Source &#9662;</span></div>' +
        '<div class="rs-help"><span>Type for me:</span><button type="button" data-type="t1">Task 1</button><button type="button" data-type="t2">Task 2</button><button type="button" data-type="t3">Task 3</button><button type="button" data-type="tx">Finished early?</button></div>' +
        '<div class="rs-ed"><div class="rs-gut"></div><div class="rs-code"><pre class="rs-hl"></pre><textarea class="rs-ta" spellcheck="false" wrap="off" aria-label="R script"></textarea></div></div>';
    } else {
      const name = st.tab.slice(5), v = R.get(name);
      body = v && v.t === "df" ? viewer(v) : '<div class="rs-empty">This object is not in the Environment any more.</div>';
    }
    src.innerHTML = '<div class="rs-tabs">' + tabs + "</div>" + body;
    const ta = $(".rs-ta", src);
    if (ta) {
      ta.value = st.script.text;
      const pos = Math.min(st.script.caret || 0, ta.value.length);
      ta.setSelectionRange(pos, pos);
      ta.addEventListener("input", () => { st.script.text = ta.value; if (!st.script.dirty) { st.script.dirty = true; drawTabsOnly(); } paintCode(); save(); steps(); });
      ta.addEventListener("scroll", syncScroll);
      ["keyup", "click", "focus", "blur", "select"].forEach((e) => ta.addEventListener(e, () => { st.script.caret = ta.selectionStart; paintCode(); }));
      ta.addEventListener("keydown", (e) => {
        const mod = e.ctrlKey || e.metaKey;
        if (mod && e.key === "Enter") { e.preventDefault(); runScript(); }
        else if (mod && (e.key === "s" || e.key === "S")) { e.preventDefault(); act("save"); }
        else if (e.key === "Tab") { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText("  ", s, ta.selectionEnd, "end"); ta.dispatchEvent(new Event("input")); }
      });
      paintCode();
    }
  }
  function drawTabsOnly() {
    const t = $('#src [data-tab="script"]');
    if (t) t.innerHTML = '<span class="fi">R</span>' + (st.script.name ? esc(st.script.name) : "Untitled1") + (st.script.dirty ? '<span class="dot">*</span>' : "") + '<span class="x">&#10005;</span>';
  }
  function viewer(df) {
    const n = Math.min(df.nrow, 100);
    const head = "<tr><th></th>" + df.names.map((h) => "<th>" + esc(h) + " &#8661;</th>").join("") + "</tr>";
    let rows = "";
    for (let i = 0; i < n; i++) rows += '<tr><td class="rn">' + esc(df.rn[i]) + "</td>" + df.cols.map((c) => {
      const v = c.v[i];
      return v === null ? '<td class="na">NA</td>' : '<td class="' + (c.t === "num" ? "num" : "") + '">' + esc(c.t === "num" && !c.int ? Number(v.toPrecision(7)) : v) + "</td>";
    }).join("") + "</tr>";
    return '<div class="rs-bar"><span class="muted">&#8592; &#8594;</span><span class="lnk">&#9776; Filter</span><span class="grow"></span><span class="muted">&#128269;</span></div>' +
      '<div class="rs-dv"><table class="rs-dt">' + head + rows + "</table></div>" +
      '<div class="rs-dfoot">Showing 1 to ' + n + " of " + num(df.nrow) + " entries, " + df.names.length + " total columns</div>";
  }
  function drawConsole() {
    const c = $("#con");
    const keep = c.querySelector(".rs-prompt input");
    const val = keep ? keep.value : "", had = keep && document.activeElement === keep;
    const shown = st.project ? (st.where === DESK ? "C:/Users/student/Desktop/" : "~/") + st.project + "/" : "~/";
    c.innerHTML = '<div class="rs-tabs"><button type="button" class="rs-tab on">Console</button><button type="button" class="rs-tab" data-act="x">Terminal</button><button type="button" class="rs-tab" data-act="x">Background Jobs</button></div>' +
      '<div class="rs-cbar"><span class="rv">R</span> R 4.6.2 &#183; ' + esc(shown) + "</div>" +
      '<div class="rs-out" id="out">' + st.out.map((l) => {
        if (l.k === "note") return '<span class="note">R Lab: ' + l.t + "</span>";
        return '<span class="' + l.k + '">' + esc(l.t) + "</span>";
      }).join("\n") + "</div>" +
      '<div class="rs-prompt"><span>' + (st.more ? "+" : "&gt;") + '</span><input type="text" spellcheck="false" autocomplete="off" aria-label="Console: type a command and press Enter"></div>';
    const inp = c.querySelector("input");
    inp.value = val;
    if (had) inp.focus();
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); const code = inp.value; inp.value = ""; runConsole(code); }
      else if (e.key === "Escape") { if (st.more) { st.more = ""; st.out.push({ k: "in", t: "" }); drawConsole(); say("Stopped. The Console shows <b>&gt;</b> again: R waits for a new command."); } }
      else if (e.key === "ArrowUp" && st.hist.length) { e.preventDefault(); st.hi = st.hi < 0 ? st.hist.length - 1 : Math.max(0, st.hi - 1); inp.value = st.hist[st.hi]; }
      else if (e.key === "ArrowDown" && st.hi >= 0) { e.preventDefault(); st.hi++; if (st.hi >= st.hist.length) { st.hi = -1; inp.value = ""; } else inp.value = st.hist[st.hi]; }
    });
    const out = $("#out"); out.scrollTop = out.scrollHeight;
  }
  function drawEnv() {
    const items = R ? R.env() : [];
    const data = items.filter((x) => x.df), vals = items.filter((x) => !x.df);
    $("#env").innerHTML = '<div class="rs-tabs"><button type="button" class="rs-tab on">Environment</button><button type="button" class="rs-tab" data-act="x">History</button>' +
      '<button type="button" class="rs-tab" data-act="x">Connections</button><button type="button" class="rs-tab" data-act="x">Tutorial</button></div>' +
      '<div class="rs-bar"><span class="muted">&#128194; &#128190;</span><span class="lnk" data-act="x">Import Dataset &#9662;</span><span class="grow"></span><span class="muted">&#9776; List &#9662;</span></div>' +
      '<div class="rs-bar"><span class="lnk">R &#9662;</span><span class="lnk">&#127760; Global Environment &#9662;</span></div>' +
      '<div class="rs-list">' + (items.length ? (data.length ? '<div class="rs-sec">Data</div>' + data.map((x) =>
        '<div class="rs-row df" data-env="' + esc(x.name) + '" title="View ' + esc(x.name) + '"><span class="bl"></span><b>' + esc(x.name) + '</b><span class="val">' + esc(x.text) + '</span><span class="gi"></span></div>').join("") : "") +
        (vals.length ? '<div class="rs-sec">Values</div>' + vals.map((x) => '<div class="rs-row" data-env="' + esc(x.name) + '"><span></span><b>' + esc(x.name) + '</b><span class="val">' + esc(x.text) + "</span><span></span></div>").join("") : "")
        : '<div class="rs-nothing">Environment is empty</div>') + "</div>";
  }
  // ---------- The Plots pane: a bar chart as base R draws it ----------
  function pretty(hi) {   // the steps of an axis from 0, as R chooses them
    if (!(hi > 0)) return [0];
    const cell = hi / 5, base = 10 ** Math.floor(Math.log10(cell)); let u = base;
    if (2 * base - cell < 0.8 * (cell - u)) { u = 2 * base; if (5 * base - cell < 1.7 * (cell - u)) { u = 5 * base; if (10 * base - cell < 0.8 * (cell - u)) u = 10 * base; } }
    const out = []; for (let v = 0; v <= hi * 1.0000001; v += u) out.push(Math.round(v / u) * u); return out;
  }
  function axisLabels(t) {
    const dec = t.reduce((m, v) => Math.max(m, (String(Number(v.toPrecision(7))).split(".")[1] || "").length), 0), fixed = t.map((v) => v.toFixed(dec));
    const sig = t.reduce((m, v) => Math.max(m, v ? v.toExponential(6).split("e")[0].replace(/\.?0+$/, "").replace(".", "").length : 1), 1);
    const fw = Math.max(...fixed.map((x) => x.length)), sw = (sig > 1 ? sig + 1 : 1) + 4;
    return fw <= sw ? fixed : t.map((v) => v.toExponential(sig - 1).replace(/e([+-])(\d)$/, "e$10$2"));
  }
  function plotSvg(p, W, H, k = 1) {   // k: the size of the letters
    const L = 14.4 * k, fs = 12 * k, m = { b: 5.1 * L, l: 4.1 * L, t: 4.1 * L, r: 2.1 * L };
    const w = Math.max(20, W - m.l - m.r), h = Math.max(20, H - m.t - m.b), hi = Math.max(0, ...p.v.filter((v) => v !== null)), n = p.v.length;
    const x0 = 0.2 - 0.04 * (1.2 * n - 0.2), x1 = 1.2 * n + 0.04 * (1.2 * n - 0.2), X = (v) => m.l + (w * (v - x0)) / (x1 - x0), Y = (v) => m.t + h * (1 - (v / (hi || 1) + 0.01) / 1.01);
    const tw = (s) => s.length * fs * 0.56, T = (x, y, s, o = "") => '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="' + fs + '" ' + o + ">" + esc(s) + "</text>";
    let g = '<rect width="' + W + '" height="' + H + '" fill="#fff"/>';
    p.v.forEach((v, i) => { if (v === null) return; const a = X(0.2 + 1.2 * i), b = X(1.2 + 1.2 * i); g += '<rect x="' + a.toFixed(1) + '" y="' + Y(v).toFixed(1) + '" width="' + (b - a).toFixed(1) + '" height="' + (Y(0) - Y(v)).toFixed(1) + '" fill="' + p.col[i % p.col.length] + '" stroke="#000" stroke-width="1"/>'; });
    const ticks = pretty(hi), lab = axisLabels(ticks); let last = Infinity;
    g += '<path d="M' + m.l + " " + Y(ticks[0]) + "V" + Y(ticks[ticks.length - 1]) + ticks.map((t) => "M" + m.l + " " + Y(t) + "h" + -0.5 * L).join("") + '" stroke="#000" fill="none"/>';
    ticks.forEach((t, i) => {
      if (p.las === 1 || p.las === 2) g += T(m.l - L, Y(t) + fs * 0.35, lab[i], 'text-anchor="end"');
      else { const half = tw(lab[i]) / 2; if (Y(t) + half > last - fs * 0.4) return; last = Y(t) - half; g += T(0, 0, lab[i], 'text-anchor="middle" transform="translate(' + (m.l - L) + " " + Y(t) + ') rotate(-90)"').replace('x="0.0" y="0.0"', 'x="0" y="0"'); }
    });
    if (p.names) { let end = -Infinity; p.names.forEach((s, i) => { const x = X(0.7 + 1.2 * i), y = Y(0) + 0.01 * h;
      if (p.las === 2 || p.las === 3) g += '<text font-size="' + fs + '" text-anchor="end" transform="translate(' + (x + fs * 0.35).toFixed(1) + " " + (y + L).toFixed(1) + ') rotate(-90)">' + esc(s) + "</text>";
      else { const half = tw(s) / 2; if (x - half < end + fs * 0.4) return; end = x + half; g += T(x, y + 1.75 * L, s, 'text-anchor="middle"'); } }); }
    if (p.main) g += '<text x="' + (m.l + w / 2) + '" y="' + (m.t - 1.7 * L) + '" font-size="' + fs * 1.2 + '" font-weight="700" text-anchor="middle">' + esc(p.main) + "</text>";
    if (p.xlab) g += T(m.l + w / 2, m.t + h + 3.2 * L, p.xlab, 'text-anchor="middle"');
    if (p.ylab) g += '<text font-size="' + fs + '" text-anchor="middle" transform="translate(' + (m.l - 3 * L) + " " + (m.t + h / 2) + ') rotate(-90)">' + esc(p.ylab) + "</text>";
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" font-family="Arial, Helvetica, sans-serif" role="img" aria-label="' + esc("Bar chart: " + (p.main || "no title")) + '">' + g + "</svg>";
  }
  function addPlot(p) { st.plots.push(p); if (st.plots.length > 20) st.plots.shift(); st.pi = st.plots.length - 1; }
  function keepImage(name, p) { st.images[name] = p; R.addFile(home(), name, 6200 + 90 * p.v.length); }
  function plotPane() {
    const p = st.plots[st.pi];
    return '<div class="rs-bar rs-pbar"><button type="button" class="lnk" data-act="plot-prev" title="Previous plot">&#8592;</button><button type="button" class="lnk" data-act="plot-next" title="Next plot">&#8594;</button>' +
      '<button type="button" class="lnk" data-act="zoom">&#128269; Zoom</button><button type="button" class="lnk" data-act="export">&#128444; Export &#9662;</button><button type="button" class="lnk" data-act="x" title="Remove the plot">&#10006;</button></div>' +
      '<div class="rs-plot" id="plot">' + (p ? "" : '<div class="rs-nothing">No plot yet: run a line with barplot().</div>') + "</div>";
  }
  function paintPlot() { const box = $("#plot"), p = st.plots[st.pi]; if (box && p) { const b = box.getBoundingClientRect(); box.innerHTML = plotSvg(p, Math.max(220, Math.floor(b.width) - 2), Math.max(150, Math.floor(b.height) - 2), 0.86); } }
  function drawFiles() {
    const files = R ? R.files(home()) : [];
    const plots = st.ftab === "plots";
    const icon = (n) => (/\.Rproj$/.test(n) ? "p" : /\.R$/.test(n) ? "r" : /\.png$/.test(n) ? "img" : "");
    const when = (d) => d ? d.toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" }) : "";
    const crumb = !st.project ? "&#8962; Home" : st.where === DESK ? "&#128187; C: <span>&#8250;</span> Users <span>&#8250;</span> student <span>&#8250;</span> Desktop <span>&#8250;</span> " + esc(st.project)
      : "&#8962; Home <span>&#8250;</span> " + esc(st.project);
    $("#files").innerHTML = '<div class="rs-tabs"><button type="button" class="rs-tab' + (plots ? "" : " on") + '" data-act="tab-files">Files</button><button type="button" class="rs-tab' + (plots ? " on" : "") + '" data-act="tab-plots">Plots</button>' +
      '<button type="button" class="rs-tab" data-act="x">Packages</button><button type="button" class="rs-tab" data-act="x">Help</button><button type="button" class="rs-tab" data-act="x">Viewer</button><button type="button" class="rs-tab" data-act="x">Presentation</button></div>' + (plots ? plotPane() :
      '<div class="rs-bar"><span class="lnk" data-act="x">&#128193;+ New Folder</span><span class="lnk" data-act="x">&#128462;+ New Blank File &#9662;</span><span class="lnk" data-act="x">&#10006; Delete</span><span class="lnk" data-act="x">Rename</span><span class="lnk" data-act="x">&#9881; More &#9662;</span></div>' +
      '<div class="rs-crumb">' + crumb + "</div>" +
      '<div class="rs-list"><table class="rs-ft"><tr><th>&#9650; Name</th><th>Size</th><th>Modified</th></tr>' +
      (st.project ? '<tr><td class="nm">&#11169; ..</td><td></td><td></td></tr>' : "") +
      files.sort((a, b) => a.name.localeCompare(b.name)).map((f) => '<tr data-file="' + esc(f.name) + '"><td class="nm"><span class="ficon ' + icon(f.name) + '"></span>' + esc(f.name) +
        "</td><td>" + size(f.size) + "</td><td>" + when(f.when) + "</td></tr>").join("") + "</table>" +
      (!st.project ? '<div class="rs-nothing">Your Documents folder. Make a project first: File &#8250; New Project…</div>' : "") + "</div>");
    if (plots) paintPlot();
  }
  function drawOverlay() {
    const ov = $("#ov");
    let h = "";
    if (st.menu === "file" || st.menu === "newfile") {
      const fileBtn = $('[data-menu="file"]', root), box = root.getBoundingClientRect(), r = fileBtn.getBoundingClientRect();
      const top = r.bottom - box.top, left = r.left - box.left;
      if (st.menu === "file" || st.sub) {
        h += '<div class="rs-dd" style="top:' + top + "px;left:" + left + 'px">' +
          '<button type="button" data-act="sub-newfile" class="' + (st.sub ? "on" : "") + '">New File <kbd>&#9656;</kbd></button><button type="button" data-act="new-project">New Project...</button><hr>' +
          '<button type="button" data-act="x">Open File... <kbd>Ctrl+O</kbd></button><button type="button" data-act="x">Open Project...</button><button type="button" data-act="x">Recent Files <kbd>&#9656;</kbd></button><hr>' +
          '<button type="button" data-act="save">Save <kbd>Ctrl+S</kbd></button><button type="button" data-act="x">Save As...</button><button type="button" data-act="x">Save All <kbd>Ctrl+Alt+S</kbd></button><hr>' +
          '<button type="button" data-act="x">Print...</button><hr><button type="button" data-act="x">Close Project</button><button type="button" data-act="x">Quit Session... <kbd>Ctrl+Q</kbd></button></div>';
      }
      if (st.sub || st.menu === "newfile") {
        const t2 = st.menu === "newfile" ? $('[data-act="plus"]', root).getBoundingClientRect().bottom - box.top : top;
        const l2 = st.menu === "newfile" ? $('[data-act="plus"]', root).getBoundingClientRect().left - box.left : left + 250;
        h += '<div class="rs-dd" style="top:' + t2 + "px;left:" + l2 + 'px"><button type="button" data-act="new-script">R Script <kbd>Ctrl+Shift+N</kbd></button>' +
          '<button type="button" data-act="x">Quarto Document...</button><button type="button" data-act="x">R Markdown...</button><hr><button type="button" data-act="x">Text File</button><button type="button" data-act="x">SQL Script</button></div>';
      }
    }
    const d = st.dialog;
    if (d && d.k === "wiz") {
      const opt = (act, cls, b, s) => '<button type="button" class="rs-opt" data-act="' + act + '"><span class="pic ' + cls + '"></span><span><b>' + b + "</b><small>" + s + '</small></span><span class="ar">&#8250;</span></button>';
      let body, foot;
      if (d.page === 1) {
        body = '<p class="big">Create Project</p>' + opt("wiz-newdir", "", "New Directory", "Start a project in a brand new working directory") +
          opt("x", "dir", "Existing Directory", "Associate a project with an existing working directory") + opt("x", "git", "Version Control", "Checkout a project from a version control repository");
        foot = '<span></span><span class="r"><button type="button" class="btn" data-act="wiz-cancel">Cancel</button></span>';
      } else if (d.page === 2) {
        body = '<p class="big">Project Type</p>' + opt("wiz-newproj", "", "New Project", "") + opt("x", "", "R Package", "") + opt("x", "", "Shiny Application", "") + opt("x", "", "Quarto Project", "");
        foot = '<button type="button" class="btn" data-act="wiz-back">Back</button><span class="r"><button type="button" class="btn" data-act="wiz-cancel">Cancel</button></span>';
      } else {
        body = '<p class="big">Create New Project</p><label class="rs-fld"><span>Directory name:</span><input id="w-name" value="' + esc(d.name || "") + '" autocomplete="off"></label>' +
          '<label class="rs-fld"><span>Create project as subdirectory of:</span><span class="row2"><input id="w-where" value="' + esc(d.where || "~") + '" disabled><button type="button" class="btn" data-act="wiz-browse">Browse...</button></span></label>' +
          '<label class="rs-chk"><input type="checkbox" disabled> Use renv with this project</label>' + (d.err ? '<div class="rs-err">' + esc(d.err) + "</div>" : "");
        foot = '<button type="button" class="btn" data-act="wiz-back">Back</button><span class="r"><label class="rs-chk" style="margin:0"><input type="checkbox" disabled> Open in new session</label>' +
          '<button type="button" class="btn pr" data-act="wiz-create">Create Project</button><button type="button" class="btn" data-act="wiz-cancel">Cancel</button></span>';
      }
      h += '<div class="rs-dim"><div class="rs-dlg"><h4>New Project Wizard<span>&#10005;</span></h4><div class="bd">' + body + '</div><div class="ft">' + foot + "</div></div></div>";
      if (d.browse) {
        const places = [["desktop", "&#128421;&#65039; Desktop"], ["downloads", "&#11015;&#65039; Downloads"], ["documents", "&#128196; Documents"], ["pc", "&#128187; This PC"]];
        const pick = d.pick || "documents";
        const inside = { desktop: ["Lab materials"], downloads: [], documents: ["R", "shop"], pc: ["Local Disk (C:)"] }[pick];
        const title = { desktop: "Desktop", downloads: "Downloads", documents: "Documents", pc: "This PC" }[pick];
        h += '<div class="rs-dim rs-dim2"><div class="rs-dlg win-dlg rs-browse"><h4>Choose Directory<span>&#10005;</span></h4><div class="bd">' +
          '<div class="path">&#128193; ' + (pick === "pc" ? "This PC" : "This PC &#8250; " + title) + "</div>" +
          '<div class="rs-bwrap"><div class="rs-nav">' + places.map(([k, t]) => '<button type="button" data-pick="' + k + '" class="' + (pick === k ? "on" : "") + '">' + t + "</button>").join("") + "</div>" +
          '<table class="rs-ft"><tr><th>Name</th><th>Type</th></tr>' + (inside.length ? inside.map((f) => '<tr><td><span class="ficon d"></span>' + esc(f) + "</td><td>File folder</td></tr>").join("") : '<tr><td colspan="2" class="rs-nothing">This folder is empty.</td></tr>') + "</table></div>" +
          '<div class="grid2"><span>Folder:</span><input id="b-name" value="' + esc(title) + '" disabled></div></div>' +
          '<div class="ft"><span></span><span class="r"><button type="button" class="btn pr" data-act="browse-ok">Select Folder</button><button type="button" class="btn" data-act="browse-cancel">Cancel</button></span></div></div></div>';
      }
    }
    if (st.expMenu) {
      const b = $('[data-act="export"]', root), box = root.getBoundingClientRect(), q = b && b.getBoundingClientRect();
      if (q) h += '<div class="rs-dd" style="top:' + (q.bottom - box.top) + "px;left:" + (q.left - box.left) + 'px"><button type="button" data-act="save-image">Save as Image...</button><button type="button" data-act="x">Save as PDF...</button><button type="button" data-act="x">Copy to Clipboard...</button></div>';
    }
    if (d && d.k === "zoom") h += '<div class="rs-dim"><div class="rs-dlg rs-zoom"><h4>Plot Zoom<button type="button" class="rs-close" data-act="img-cancel" aria-label="Close">&#10005;</button></h4><div class="bd">' + plotSvg(st.plots[st.pi], 640, 420) + "</div></div></div>";
    if (d && d.k === "img") {
      const dir = (st.where === DESK && st.project ? "~/../Desktop/" : "~/") + (st.project || "");
      h += '<div class="rs-dim"><div class="rs-dlg rs-img"><h4>Save Plot as Image<span>&#10005;</span></h4><div class="bd"><div class="rs-iform">' +
        '<span>Image format:</span><select disabled><option>PNG</option></select><span>Width:</span><input value="' + d.w + '" id="i-w" inputmode="numeric">' +
        '<button type="button" class="btn" data-act="x">Directory...</button><span class="dir">' + esc(dir) + '</span><span>Height:</span><input value="' + d.h + '" id="i-h" inputmode="numeric">' +
        '<span>File name:</span><div class="iw"><input id="i-name" value="' + esc(d.name) + '" autocomplete="off"></div><label class="rs-chk ar"><input type="checkbox" disabled> Maintain aspect ratio</label><button type="button" class="btn" data-act="img-preview">Update Preview</button></div>' +
        '<div class="rs-prev">' + plotSvg(st.plots[st.pi], d.w, d.h).replace(/width="\d+" height="\d+" font/, 'style="max-width:100%;height:auto;max-height:290px" font') + "</div>" + (d.err ? '<div class="rs-err">' + esc(d.err) + "</div>" : "") +
        '</div><div class="ft"><label class="rs-chk" style="margin:0"><input type="checkbox" disabled> View plot after saving</label><span class="r"><button type="button" class="btn pr" data-act="img-ok">Save</button><button type="button" class="btn" data-act="img-cancel">Cancel</button></span></div></div></div>';
    }
    if (d && d.k === "save") {
      const files = R.files(home());
      h += '<div class="rs-dim"><div class="rs-dlg win-dlg"><h4>Save File - Untitled1<span>&#10005;</span></h4><div class="bd">' +
        '<div class="path">&#128193; This PC &#8250; ' + (st.project ? (st.where === DESK ? "Desktop" : "Documents") + " &#8250; " + esc(st.project) : "Documents") + "</div>" +
        '<table class="rs-ft"><tr><th>Name</th><th>Size</th></tr>' + (files.length ? files.map((f) => "<tr><td>" + esc(f.name) + "</td><td>" + size(f.size) + "</td></tr>").join("") : '<tr><td colspan="2" class="rs-nothing">This folder is empty.</td></tr>') + "</table>" +
        '<div class="grid2"><span>File name:</span><input id="s-name" value="' + esc(d.name || "") + '" autocomplete="off"><span>Save as type:</span><select disabled><option>R Script (*.R)</option></select></div>' +
        (d.err ? '<div class="rs-err">' + esc(d.err) + "</div>" : "") +
        '</div><div class="ft"><span></span><span class="r"><button type="button" class="btn pr" data-act="save-ok">Save</button><button type="button" class="btn" data-act="save-cancel">Cancel</button></span></div></div></div>';
    }
    ov.innerHTML = h;
    const inm = $("#i-name"); if (inm) { inm.addEventListener("input", () => { d.name = inm.value; }); inm.addEventListener("keydown", (e) => { if (e.key === "Enter") act("img-ok"); });
      ["w", "h"].forEach((k) => $("#i-" + k).addEventListener("input", (e) => { d[k + "2"] = Number(e.target.value); })); if (!SHOT) { inm.focus(); inm.select(); } }
    const wn = $("#w-name"), sn = $("#s-name");
    if (wn) { wn.addEventListener("input", () => { d.name = wn.value; }); wn.addEventListener("keydown", (e) => { if (e.key === "Enter") act("wiz-create"); }); if (!SHOT && !d.browse) wn.focus(); }
    if (sn) { sn.addEventListener("input", () => { d.name = sn.value; }); sn.addEventListener("keydown", (e) => { if (e.key === "Enter") act("save-ok"); }); if (!SHOT) sn.focus(); }
  }
  function draw() { drawTop(); drawSource(); drawConsole(); drawEnv(); drawFiles(); drawOverlay(); steps(); if (SHOT) shotMarks(); }

  // ---------- Running code ----------
  function width() {
    const out = $("#out"); if (!out) return 80;
    const probe = document.createElement("span"); probe.textContent = "MMMMMMMMMM"; out.appendChild(probe);
    const cw = probe.getBoundingClientRect().width / 10; probe.remove();
    return Math.max(40, Math.floor((out.clientWidth - 18) / (cw || 7.2)));
  }
  function exec(code, from) {
    const whole = st.more ? st.more + "\n" + code : code;
    code.split("\n").forEach((l, i) => st.out.push({ k: "in", t: (st.more || i ? "+ " : "> ") + l }));
    if (from !== "replay") { st.hist.push(code); st.hi = -1; }
    const r = R.run(whole, { width: width() });
    if (r.more) { st.more = whole; return r; }
    st.more = "";
    for (const l of r.lines) st.out.push(l);
    if (st.out.length > 600) st.out = st.out.slice(-500);
    r.events.forEach((e) => { if (e.plot) { addPlot(e.plot); st.ftab = "plots"; } });
    if (r.view) {
      const name = r.view.title;
      if (r.view.value.t !== "df") st.out.push({ k: "note", t: "View() shows a table: for example View(clean)." });
      else { if (!st.views.includes(name)) st.views.push(name); st.tab = "view:" + name; if (false) mark("view-big"); }
    }
    // What the student did: the steps that it ticks, and the answers for the report.
    (r.results || []).forEach((x) => {
      if (!x.ok) return;
      const t = norm(x.src), v = x.value, one = v && v.t === "num" && v.v.length === 1 ? v.v[0] : null;
      if (one !== null && /^sum\(clean\$Revenue\)$/.test(t)) { st.vals.rev = Math.round(one * 100) / 100; if (Math.abs(one - ANS.rev) < 0.06) mark("revsum"); }
      if (/^(print\()?top5\)?$/.test(t) && top5Ok()) mark("top5");
      if (/^(print\()?months\)?$/.test(t) && monthsOk()) mark("months");
    });
    if (r.ok !== false || (r.results || []).some((x) => x.ok)) {
      const changed = r.events.some((e) => e.assign || e.file || e.removed || e.plot);
      if (changed) st.log.push({ a: "run", code: whole });
    }
    return r;
  }
  function explain(r, code) {
    const t = (r.lines.find((l) => l.k === "err") || {}).t || "";
    const ch = CHANGES.find((c) => norm(c.code) === norm(code));
    if (ch) {
      if (!st.tries.includes(ch.id)) st.tries.push(ch.id);
      return say(ch.say);
    }
    if (r.more) return say("The Console shows <b>+</b>: R waits for the end of the command. A bracket <b>)</b> or a quote <b>\"</b> is missing. Type it and press <b>Enter</b>, or press <b>Esc</b>.");
    if (t) {
      let hint = "";
      if (/could not find function/.test(t)) hint = "There is no function with this name. Check the spelling and the small letters: <b>tapply</b>, <b>sort</b>, <b>head</b>, <b>barplot</b>.";
      else if (/object '(Customer\.ID|Quantity|Price|Revenue|Country|Month|InvoiceDate)' not found/.test(t)) hint = "Outside subset(), a column needs its table first: <b>clean$Revenue</b>, <b>clean$Country</b>.";
      else if (/same length/.test(t)) hint = "tapply() needs two columns of the <b>same table</b>: look at the names and the capital letters (<b>clean$Revenue</b>, <b>clean$Country</b>).";
      else if (/invalid color/.test(t)) hint = "R does not know this colour. Check the spelling: <b>steelblue</b>, <b>orange</b>, <b>tomato</b>.";
      else if (/object '.*' not found/.test(t)) hint = "R knows nothing with this name. Check the letters (R sees <b>Sales</b> and <b>sales</b> as different), the quotes around a text, and the order: run the line that makes it first.";
      else if (/replacement has 0 rows/.test(t)) hint = "One of the columns does not exist (look at the capital letters: <b>Quantity</b>, <b>Price</b>), so R has nothing to put in the new column.";
      else if (/cannot open/.test(t) && /download\.file/.test(code)) hint = "R cannot get this address. Copy the address of Task 1 exactly, between quotes.";
      else if (/cannot open/.test(t)) hint = "R cannot find this file in your project folder. Run <b>download.file</b> first, and write the name exactly: <b>" + FILE + "</b>.";
      else if (/unexpected input/.test(t)) hint = "A strange sign, often the curly quotes “ ” of a PDF or a word processor. Type the quotes again on the keyboard: <b>\"</b>.";
      else if (/unexpected/.test(t)) hint = "Something is missing or extra: a bracket <b>( )</b>, a comma <b>,</b>, a quote <b>\"</b> or an <b>&amp;</b>.";
      else if (/missing, with no default/.test(t)) hint = "A part inside the brackets is missing: look at the line of the worksheet again.";
      return say("A red message: read it. " + hint, true);
    }
    if (r.lines.some((l) => l.k === "note") && !r.events.length) return say("The grey line under the answer is a note of the R Lab, not of R.");
    const s = norm(code);
    if (r.events.some((e) => e.file === FILE)) return say("The file is in your project folder: see <b>Files</b>, " + size(1855455) + ". Next: read it into R with <b>read.csv</b>.");
    if (r.events.some((e) => e.assign === "sales") && isDf("sales", ANS.rows))
      return say("<b>sales</b> is in the <b>Environment</b>: 21019 obs. of 8 variables. Next: the line <b>clean &lt;- subset(…)</b>.");
    if (r.events.some((e) => e.column === "Revenue")) return say("A new column: <b>clean</b> has 9 variables now. For each row, R multiplies <b>Quantity</b> by <b>Price</b>. Next: <b>sum(clean$Revenue)</b>.");
    if (r.events.some((e) => e.column === "Month")) return say("A new column, <b>Month</b>: letters 1 to 7 of the date, for example <b>2010-11</b>. <b>clean</b> has 10 variables now. Next: a total for each month.");
    if (r.events.some((e) => e.assign === "clean")) return isDf("clean", ANS.clean)
      ? say("<b>clean</b> keeps the rows where all three conditions are TRUE: 16251 obs. Next: the new column <b>Revenue</b>.")
      : say("<b>clean</b> has " + num(R.get("clean").nrow) + " rows, not 16251: compare your line of subset with the worksheet, sign by sign (<b>!</b>, <b>&amp;</b>, <b>&gt;</b>).", true);
    if (r.events.some((e) => e.assign === "countries")) return countriesOk() ? say("<b>tapply</b> put the sales of each country together and added up the Revenue: 37 countries, 37 totals. Next: the five biggest.") : say("<b>countries</b> should hold 37 totals, the biggest 305191.75: compare your line with the worksheet.", true);
    if (r.events.some((e) => e.assign === "top5")) return top5Ok() ? say("<b>sort</b> put the biggest first; <b>head(…, 5)</b> kept five. Type or run <b>top5</b> to see them.") : say("<b>top5</b> should start with the United Kingdom: did you write <b>decreasing = TRUE</b>?", true);
    if (r.events.some((e) => e.assign === "months")) return monthsOk() ? say("The same <b>tapply</b>, another group: one total for each of the 13 months. Run <b>months</b> to see them.") : say("<b>months</b> should hold 13 totals: compare your line with the worksheet.", true);
    const pl = r.events.find((e) => e.plot);
    if (pl) return same(pl.plot, "top5") ? say("The chart is in <b>Plots</b>. One bar is far above the others: the <b>United Kingdom</b>, 84% of the revenue. Next: <b>Export</b>, <b>Save as Image...</b>, <b>countries</b>; then write the answer in the script.")
      : same(pl.plot, "months") ? say("The best month is <b>2010-11</b>: the shops buy before Christmas. December 2010 looks small, but the file has only its first <b>9 days</b>. Next: <b>Export</b>, <b>Save as Image...</b>, <b>months</b>.") : say("The chart is in <b>Plots</b>.");
    if (/^sum\(clean\$Revenue\)$/.test(s)) return say("<b>[1] 362394.2</b>, as in Lab 5: the data is ready. Next: Task 2, who brings this money?");
    if (/^top5$/.test(s) && top5Ok()) return say("The five biggest countries, with their revenue in £. EIRE is Ireland. Next: draw them with <b>barplot</b>.");
    if (/^months$/.test(s) && monthsOk()) return say("One total for each month. It is easier to see in a chart: next, <b>barplot</b>.");
    if (r.view) return say("<b>View()</b> opens the table in a tab, like a spreadsheet. Its × closes it.");
    return say(r.lines.length ? "Done: the answer is in the Console." : "Done. Nothing to print: the answer is stored (see the Environment).");
  }
  function after() { save(); drawSource(); drawConsole(); drawEnv(); drawFiles(); steps(); }
  function runConsole(code) {
    if (!R) return;
    if (!code.trim() && !st.more) { st.out.push({ k: "in", t: "> " }); drawConsole(); return; }
    const r = exec(code, "console");
    explain(r, st.more ? st.more : code);
    after();
    const inp = $("#con input"); if (inp) inp.focus();
  }
  function runScript() {
    const ta = $(".rs-ta", root);
    if (!ta) return say("Open a script first: <b>File</b>, <b>New File</b>, <b>R Script</b>.", true);
    const text = ta.value;
    if (!text.trim()) return say("The script is empty: type a line first, or click <b>Type for me</b>.", true);
    let a = ta.selectionStart, b = ta.selectionEnd, code, nextPos;
    if (a !== b) { code = text.slice(a, b); nextPos = b; }
    else {
      const lines = text.split("\n"); let i = text.slice(0, a).split("\n").length - 1;
      while (i < lines.length && (!lines[i].trim() || /^\s*#/.test(lines[i]))) i++;
      if (i >= lines.length) return say("The cursor is under the last line: click in a line of code, then <b>Run</b>.", true);
      code = lines[i];
      let j = i + 1;
      while (j < lines.length && (!lines[j].trim() || /^\s*#/.test(lines[j]))) j++;
      nextPos = j < lines.length ? lines.slice(0, j).join("\n").length + 1 : text.length;
    }
    const r = exec(code, "script");
    explain(r, code);
    st.script.caret = nextPos;
    save();
    if (r.view) drawSource(); else { ta.setSelectionRange(nextPos, nextPos); ta.focus(); paintCode(); }
    drawConsole(); drawEnv(); drawFiles(); steps();
  }

  // ---------- Clicks ----------
  function makeProject(name, where, quiet) {
    st.project = name; st.where = where;
    const dir = (where === DESK ? DESK : "~") + "/" + name;
    R.mkdir(dir);
    if (!R.hasFile(dir, name + ".Rproj")) R.addFile(dir, name + ".Rproj", 205);
    R.cd(dir);
    R.clearEnv();
    st.views = []; if (st.tab !== "script") st.tab = "script";
    if (!quiet) st.out = banner();
  }
  function act(a) {
    if (a !== "export") st.expMenu = false;
    if (a === "tab-files" || a === "tab-plots") { st.ftab = a.slice(4); save(); drawFiles(); drawOverlay(); return say(a === "tab-files" ? "<b>Files</b>: what is in your project folder." : st.plots.length ? "<b>Plots</b>: the charts that you made. The arrows go back to an earlier one." : "<b>Plots</b> is empty: a line with <b>barplot</b> draws here."); }
    if (a === "plot-prev" || a === "plot-next") { const n = st.pi + (a === "plot-prev" ? -1 : 1); if (n >= 0 && n < st.plots.length) st.pi = n; drawFiles(); drawOverlay(); return say(st.plots.length ? "Chart " + (st.pi + 1) + " of " + st.plots.length + "." : "No chart yet."); }
    if (a === "export") { if (!st.plots.length) return say("There is no chart yet: run a line with <b>barplot</b> first.", true); st.expMenu = !st.expMenu; drawOverlay(); return say("Click <b>Save as Image...</b>."); }
    if (a === "zoom") { if (!st.plots.length) return say("There is no chart yet.", true); st.dialog = { k: "zoom" }; drawOverlay(); return say("<b>Zoom</b> opens the chart in a bigger window."); }
    if (a === "save-image") { st.dialog = { k: "img", name: "Rplot", w: 700, h: 450 }; drawOverlay(); return say("Type the name in <b>File name</b>: <b>" + (same(st.plots[st.pi], "months") ? "months" : "countries") + "</b>. Then click <b>Save</b>."); }
    if (a === "img-preview") { const d = st.dialog; d.w = Math.min(1600, Math.max(300, d.w2 || d.w)); d.h = Math.min(1200, Math.max(220, d.h2 || d.h)); drawOverlay(); return; }
    if (a === "img-cancel") { st.dialog = null; drawOverlay(); return; }
    if (a === "img-ok") {
      let name = (st.dialog.name || "").trim().replace(/\.png$/i, "");
      if (!name || /[\\/:*?"<>|]/.test(name)) { st.dialog.err = "You must provide a valid file name for the plot image."; drawOverlay(); return; }
      if (!st.project) { st.dialog = null; drawOverlay(); return say("Make the project first: then the picture is saved in it.", true); }
      name += ".png"; const p = st.plots[st.pi]; st.dialog = null;
      keepImage(name, p); st.log.push({ a: "img", name, p }); st.ftab = "files"; save(); draw();
      const want = same(p, "top5") ? IMG1 : same(p, "months") ? IMG2 : "";
      return say("<b>" + esc(name) + "</b> is in <b>Files</b>: a picture for a report or an e-mail." + (want && want !== name ? " (The worksheet uses the name <b>" + want.replace(".png", "") + "</b>: export it again.)" : want === IMG1 ? " Now write in the script: <b># Top country: …</b>." : want === IMG2 ? " Now write in the script: <b># Best month: …</b>. Then save the script." : ""), !!want && want !== name);
    }
    if (a === "x") { st.menu = null; st.sub = false; drawTop(); drawOverlay(); return say("Not in this lab.", true); }
    if (a === "plus") { st.menu = st.menu === "newfile" ? null : "newfile"; st.sub = false; drawTop(); drawOverlay(); return say("Click <b>R Script</b>."); }
    if (a === "open") return say("Not in this lab.", true);
    if (a === "sub-newfile") { st.sub = true; drawOverlay(); return say("Click <b>R Script</b>."); }
    if (a === "new-script") {
      st.menu = null; st.sub = false;
      if (st.script) { st.tab = "script"; draw(); return say("Your script is already open, at the top left."); }
      st.script = { name: null, text: "", caret: 0, dirty: false }; st.tab = "script"; st.log.push({ a: "script" }); save(); draw();
      const ta = $(".rs-ta", root); if (ta) ta.focus();
      return say("A new script, <b>Untitled1</b>, at the top left. Click <b>Type for me: Task 1</b>, then write your name in line 1.");
    }
    if (a === "new-project") { st.menu = null; st.sub = false; st.dialog = { k: "wiz", page: 1, name: "", where: "~" }; drawTop(); drawOverlay(); return say("Click <b>New Directory</b>."); }
    if (a === "wiz-newdir") { st.dialog.page = 2; drawOverlay(); return say("Click <b>New Project</b>."); }
    if (a === "wiz-newproj") { st.dialog.page = 3; drawOverlay(); return say("Type <b>lab6_</b> and your student ID in <b>Directory name</b> (for example <b>lab6_" + SAMPLE_ID + "</b>). Then click <b>Browse...</b> to choose the Desktop."); }
    if (a === "wiz-browse") { st.dialog.browse = true; st.dialog.pick = "documents"; drawOverlay(); return say("Click <b>Desktop</b> on the left, then <b>Select Folder</b>."); }
    if (a === "browse-cancel") { st.dialog.browse = false; drawOverlay(); return say("Cancelled: the project would be in Documents. Click <b>Browse...</b> and choose <b>Desktop</b>."); }
    if (a === "browse-ok") {
      const p = st.dialog.pick;
      st.dialog.browse = false;
      st.dialog.where = p === "desktop" ? DESK : p === "downloads" ? "C:/Users/student/Downloads" : p === "pc" ? "C:/" : "~";
      drawOverlay();
      return p === "desktop" ? say("The project goes on the <b>Desktop</b>: see <b>Create project as subdirectory of</b>. Now click <b>Create Project</b>.")
        : say("The worksheet uses the <b>Desktop</b>: click <b>Browse...</b> again and choose <b>Desktop</b>.", true);
    }
    if (a === "wiz-back") { st.dialog.page--; st.dialog.err = ""; drawOverlay(); return; }
    if (a === "wiz-cancel") { st.dialog = null; drawOverlay(); return say("Cancelled."); }
    if (a === "wiz-create") {
      const name = (st.dialog.name || "").trim(), where = st.dialog.where || "~";
      if (!name) { st.dialog.err = "Please enter a name for the new directory."; drawOverlay(); return say("Type <b>lab6_</b> and your ID in <b>Directory name</b>.", true); }
      if (/[\\/:*?"<>|]/.test(name)) { st.dialog.err = "The directory name is not valid."; drawOverlay(); return say("A folder name has no \\ / : * ? \" &lt; &gt; |. Type <b>lab6_</b> and your ID.", true); }
      if (where !== DESK && where !== "~") { st.dialog.err = ""; }
      st.dialog = null;
      const keepScript = st.script;
      makeProject(name, where === DESK ? DESK : "~");
      st.script = keepScript;
      st.log.push({ a: "proj", name, where: st.where }); save(); draw();
      const bad = !okProject();
      return say("RStudio opens the project <b>" + esc(name) + "</b>: a new R session, and the folder in <b>Files</b>, with <b>" + esc(name) + ".Rproj</b>." +
        (!/^lab6_[0-9]{5,}$/i.test(name) ? " (The name must be <b>lab6_</b> and your student ID, for example <b>lab6_" + SAMPLE_ID + "</b>: make the project again.)"
          : st.where !== DESK ? " (It is in <b>Documents</b>: make it again, and in the wizard click <b>Browse...</b>, then <b>Desktop</b>.)"
          : " It is on the <b>Desktop</b>. Next: <b>File</b>, <b>New File</b>, <b>R Script</b>."), bad);
    }
    if (a === "save") {
      st.menu = null; st.sub = false;
      if (!st.script) { drawTop(); drawOverlay(); return say("There is no script to save: <b>File</b>, <b>New File</b>, <b>R Script</b>.", true); }
      if (st.script.name) {
        const sz = new Blob([st.script.text]).size;
        R.addFile(home(), st.script.name, sz);
        st.savedText = st.script.text;
        st.log.push({ a: "save", dir: home(), name: st.script.name, size: sz });
        st.script.dirty = false; save(); draw(); return say("Saved: <b>" + esc(st.script.name) + "</b>.");
      }
      st.dialog = { k: "save", name: "" }; drawTop(); drawOverlay(); return say("Type <b>lab6</b> in <b>File name</b>, then click <b>Save</b>.");
    }
    if (a === "save-cancel") { st.dialog = null; drawOverlay(); return say("Not saved: the script still has no name."); }
    if (a === "save-ok") {
      let name = (st.dialog.name || "").trim();
      if (!name) { st.dialog.err = "Type a file name."; drawOverlay(); return say("Type <b>lab6</b> in <b>File name</b>.", true); }
      if (!/\.[A-Za-z]+$/.test(name)) name += ".R";
      st.dialog = null;
      st.script.name = name; st.script.dirty = false; st.savedText = st.script.text;
      const sz = new Blob([st.script.text]).size;
      R.addFile(home(), name, sz);
      st.log.push({ a: "save", dir: home(), name, size: sz }); save(); draw();
      return say("Saved as <b>" + esc(name) + "</b>: see the tab and <b>Files</b>. Save again (<b>Ctrl + S</b>) after every change." +
        (!st.project ? " (Make the project first: then the script is saved in it.)" : name !== "lab6.R" ? " (The worksheet uses <b>lab6</b>.)" : " Last step: <b>Hand in</b>, under the simulator."), !st.project || name !== "lab6.R");
    }
    if (a === "run") return runScript();
  }
  root.addEventListener("click", (e) => {
    const pk = e.target.closest("[data-pick]");
    if (pk) { st.dialog.pick = pk.dataset.pick; drawOverlay(); return; }
    const t = e.target.closest("[data-act],[data-menu],[data-type],[data-tab],[data-env],[data-close]");
    if (!t) { if (st.menu || st.expMenu) { st.expMenu = false; st.menu = null; st.sub = false; drawTop(); drawOverlay(); } return; }
    if (t.dataset.close) {
      e.stopPropagation();
      st.views = st.views.filter((v) => v !== t.dataset.close);
      if (st.tab === "view:" + t.dataset.close) st.tab = st.script ? "script" : st.views.length ? "view:" + st.views[0] : "script";
      drawSource(); return;
    }
    if (t.dataset.menu) {
      const m = t.dataset.menu;
      if (m !== "file") { st.menu = null; st.sub = false; drawTop(); drawOverlay(); return say("Not in this lab: everything today is in the <b>File</b> menu."); }
      st.menu = st.menu === "file" ? null : "file"; st.sub = false; drawTop(); drawOverlay();
      return say(st.menu ? "The <b>File</b> menu: <b>New Project…</b> makes a project; <b>New File</b> › <b>R Script</b> opens a script; <b>Save</b> saves it." : "");
    }
    if (t.dataset.act) return act(t.dataset.act);
    if (t.dataset.type) {
      if (!st.script) return say("Open a script first: <b>File</b>, <b>New File</b>, <b>R Script</b>.", true);
      const ta = $(".rs-ta", root);
      const lines = TYPE[t.dataset.type]();
      const add = lines.join("\n");
      const text = ta.value.replace(/\s+$/, "");
      ta.value = (text ? text + "\n\n" : "") + add + "\n";
      const start = ta.value.length - add.length - 1;
      let first;
      if (t.dataset.type === "t1") { const at = ta.value.indexOf("your name", start); first = at >= 0 ? at : start; }
      else first = start + lines[0].length + 1;
      st.script.text = ta.value; st.script.caret = first; st.script.dirty = true;
      drawTabsOnly(); ta.focus();
      if (t.dataset.type === "t1" && ta.value.indexOf("your name", start) >= 0) ta.setSelectionRange(first, first + 9); else ta.setSelectionRange(first, first);
      paintCode(); save(); steps();
      return say(t.dataset.type === "t1"
        ? "Typed. <b>your name</b> is selected in line 1: type your name over it." + (projId() ? "" : " (Make the project <b>lab6_&lt;your ID&gt;</b> first: the ID comes from its name.)") + " Then click in the line <b>download.file</b> and <b>Run</b> each line."
        : "Typed. The cursor is in the first line of code (a line with <b>#</b> is a comment: R skips it). Click <b>Run</b> for each line, one after the other.");
    }
    if (t.dataset.tab) {
      if (e.target.closest(".x") && t.dataset.tab === "script") return say("Keep the script open: it holds your code.");
      st.tab = t.dataset.tab; drawSource(); return;
    }
    if (t.dataset.env) {
      const v = R.get(t.dataset.env);
      if (v && v.t === "df") { runConsole("View(" + t.dataset.env + ")"); }
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && (st.menu || st.dialog || st.expMenu)) { st.expMenu = false; st.menu = null; st.sub = false; st.dialog = null; drawTop(); drawOverlay(); }
  });
  const tryBox = $("#try");
  if (tryBox) {
    tryBox.innerHTML = '<summary>Try a change: what happens if…?</summary><div class="chips">' + CHANGES.map((c) => '<button type="button" data-change="' + c.id + '">' + esc(c.label) + "</button>").join("") +
      '</div><div class="hint" style="margin:0 0 4px">A change is typed in the Console. Press <b>Enter</b> there and read the answer.</div>';
    tryBox.addEventListener("click", (e) => {
      const b = e.target.closest("[data-change]"); if (!b) return;
      const c = CHANGES.find((x) => x.id === b.dataset.change);
      if (!isDf("sales", ANS.rows)) return say("First read the file into <b>sales</b> (Task 1): the changes use it.", true);
      if (!cleanOk() || c.id !== "case" && c.id !== "nodollar" && !countriesOk()) return say("First do Task 1 and the line <b>countries &lt;- tapply(…)</b> of Task 2: this change uses them.", true);
      if (["percent", "color", "case"].includes(c.id) && !top5Ok()) return say("First make <b>top5</b> (Task 2).", true);
      if (c.id === "nolas" && !monthsOk()) return say("First make <b>months</b> (Task 3).", true);
      const inp = $("#con input"); inp.value = c.code; inp.focus();
      b.classList.add("tried");
      say("The change is typed in the <b>Console</b>. What do you expect? Press <b>Enter</b> and see.");
    });
  }
  const reset = $("#reset");
  if (reset) reset.addEventListener("click", () => {
    if (!confirm("Start again? Your project, your script and your answers in this browser are emptied.")) return;
    try { localStorage.removeItem(KEY); } catch (e) { /* fine */ } start(true);
  });

  // ---------- Hand in: real files on the computer ----------
  const hand = $("#handin");
  function guessName() {
    const l = firstLine(), m = /Name:\s*([^·|#]+?)\s*(?:·|\||ID|$)/i.exec(l);
    return m && !/your name/i.test(m[1]) ? m[1].trim() : "";
  }
  function who() {
    const n = $("#h-name"), i = $("#h-id");
    return { name: (n && n.value.trim()) || st.who.name || guessName(), id: (i && i.value.trim()) || st.who.id || projId() };
  }
  function drawHandin() {
    if (!hand || SHOT) return;
    const w = { name: st.who.name || guessName(), id: st.who.id || projId() };
    const m = R ? marks() : 0;
    if (!hand.dataset.built) {
      hand.dataset.built = "1";
      hand.innerHTML = '<h2>Hand in: save your work on this computer</h2>' +
        '<p class="hint">For a computer <b>without a working RStudio</b>: the <b>Excel report</b> (your answers, your two charts, your script and what R answered) and your <b>R script</b>. ' +
        'Chrome asks where to save: click <b>Desktop</b>, then <b>Save</b>.</p>' +
        '<div class="h-who"><label>Your name <input id="h-name" autocomplete="off" placeholder="Ahmad Ali"></label><label>Your student ID <input id="h-id" autocomplete="off" inputmode="numeric" placeholder="' + SAMPLE_ID + '"></label></div>' +
        '<div class="h-marks" id="h-marks"></div>' +
        '<div class="row"><button type="button" id="h-xlsx">&#11015; Save the Excel report</button><button type="button" id="h-r" class="ghost">&#11015; Save the R script</button><button type="button" id="h-p1" class="ghost">&#11015; ' + IMG1 + '</button><button type="button" id="h-p2" class="ghost">&#11015; ' + IMG2 + '</button></div>' +
        '<p class="h-say" id="h-say"></p>';
      $("#h-name").addEventListener("input", (e) => { st.who.name = e.target.value.trim(); save(); drawHandin(); });
      $("#h-id").addEventListener("input", (e) => { st.who.id = e.target.value.trim(); save(); drawHandin(); });
      $("#h-xlsx").addEventListener("click", () => exportFile("xlsx"));
      $("#h-r").addEventListener("click", () => exportFile("r"));
      $("#h-p1").addEventListener("click", () => exportFile(IMG1)); $("#h-p2").addEventListener("click", () => exportFile(IMG2));
    }
    const ni = $("#h-name"), ii = $("#h-id");
    if (document.activeElement !== ni) ni.value = w.name;
    if (document.activeElement !== ii) ii.value = w.id;
    $("#h-marks").innerHTML = "<b>Your marks so far: " + m + " / 10</b> (the R Lab checks them; your teacher checks the file)" +
      '<ul>' + (R ? MARKS() : []).map((x) => '<li class="' + (x[3] ? "ok" : "") + '">' + esc(x[1]) + " <i>(" + x[2] + (x[2] > 1 ? " marks" : " mark") + ")</i></li>").join("") + "</ul>";
    $("#h-p1").disabled = !st.images[IMG1]; $("#h-p2").disabled = !st.images[IMG2];
  }
  function fnv(s) { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).toUpperCase().padStart(8, "0"); }
  function fileBase() { const w = who(); return "lab6_" + (w.id || "noID").replace(/[^A-Za-z0-9_-]/g, ""); }
  function scriptText() { return st.script ? (st.savedText && st.script.name ? st.savedText : st.script.text) : ""; }
  // A chart of the Plots pane as a real PNG file.
  async function pngOf(p) {
    const img = new Image(); img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(plotSvg(p, 700, 450)); await img.decode();
    const c = document.createElement("canvas"); c.width = 1400; c.height = 900; c.getContext("2d").drawImage(img, 0, 0, 1400, 900);
    return new Promise((f) => c.toBlob(f, "image/png"));
  }
  async function workbook() {
    const w = who(), when = new Date();
    const stamp = when.toLocaleString("en-GB", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
    const ML = MARKS(), total = marks();
    const k = MISSIONS.filter(([, ok, kind]) => kind !== "extra" && ok()).length, n = MISSIONS.filter(([, , kind]) => kind !== "extra").length;
    const code = fnv([w.id, w.name, total, ans1(), ans2(), stamp, "bigdata-lab6"].join("|"));
    // Sheet 1: the report, with two charts.
    const rows = [];
    rows[0] = [{ v: "Big Data Lab 6 · Explore and visualize in R", s: "title" }];
    rows[1] = [{ v: "Saved by the R Lab (a simulator of RStudio) · Big Data and Data Analysis (02053116)", s: "sub" }];
    rows[3] = [{ v: "Name", s: "cellBold" }, { v: w.name || "(no name)", s: "cell" }];
    rows[4] = [{ v: "Student ID", s: "cellBold" }, { v: w.id || "(no ID)", s: "cell" }];
    rows[5] = [{ v: "Project folder", s: "cellBold" }, { v: st.project ? (st.where === DESK ? "Desktop\\" : "Documents\\") + st.project : "(no project)", s: "cell" }];
    rows[6] = [{ v: "Saved on", s: "cellBold" }, { v: stamp, s: "cell" }];
    rows[7] = [{ v: "Steps done (the page)", s: "cellBold" }, { v: k + " of " + n, s: "cell" }];
    rows[8] = [{ v: "Marks (checked by the R Lab)", s: "cellBold" }, { v: total + " / 10", s: total >= 5 ? "good" : "bad" }];
    rows[9] = [{ v: "Check code", s: "cellBold" }, { v: code, s: "cell" }];
    rows[10] = [{ v: "Top country (the student's answer)", s: "cellBold" }, { v: ans1() || "(no answer)", s: ans1Ok() ? "good" : "bad" }];
    rows[11] = [{ v: "Best month (the student's answer)", s: "cellBold" }, { v: ans2() || "(no answer)", s: ans2Ok() ? "good" : "bad" }];
    // The two charts, native in Excel, from the student's own totals (the saved pictures).
    const charts = [], group = (title, img, at, color, rotate) => {
      const r0 = rows.length + 1; rows[r0] = [{ v: title, s: "head" }, { v: "Revenue (£)", s: "head" }];
      if (!img) { rows[r0 + 1] = [{ v: "Not saved yet: run barplot, then Export.", s: "bad" }]; return; }
      img.v.forEach((v, i) => { rows[r0 + 1 + i] = [{ v: (img.names || [])[i] || "", s: "cell" }, { v: Math.round(v * 100) / 100, s: "cellMoney" }]; });
      charts.push({ title: img.main || "(no title)", series: "Revenue (£)", cats: [0, r0 + 1, r0 + img.v.length], vals: [1, r0 + 1, r0 + img.v.length], at, color, format: "#,##0", rotate });
    };
    group(IMG1, st.images[IMG1], [3, 2, 12, 18], "4682B4", false);
    group(IMG2, st.images[IMG2], [3, 20, 12, 38], "4682B4", true);
    // Sheet 2: the marks.
    const mrows = [[{ v: "Marks of Lab 6 (out of 10)", s: "title" }], [{ v: "The R Lab checks each line; the teacher checks the file. A step done right = its marks.", s: "sub" }], [],
      [{ v: "Task", s: "head" }, { v: "What is checked", s: "head" }, { v: "Marks", s: "head" }, { v: "Got", s: "head" }, { v: "What the student has", s: "head" }]];
    ML.forEach((x) => mrows.push([{ v: x[0], s: "cell" }, { v: x[1], s: "cell" }, { v: x[2], s: "cellInt" }, { v: x[3] ? x[2] : 0, s: x[3] ? "good" : "bad" }, { v: x[4], s: "cell" }]));
    mrows.push([{ v: "Total", s: "cellBold" }, { v: "", s: "cell" }, { v: 10, s: "cellBold" }, { v: total, s: "cellBold" }, { v: "Check code " + code, s: "cell" }]);
    // Sheet 3: the script; sheet 4: the Console; sheet 5: the clean table.
    const srows = [[{ v: "Line", s: "head" }, { v: (st.script && st.script.name) || "Untitled1 (not saved)", s: "head" }]];
    scriptText().replace(/\s+$/, "").split("\n").forEach((l, i) => srows.push([i + 1, { v: l, s: "code" }]));
    const crows = [[{ v: "The Console of the R Lab: what the student ran and what R answered", s: "head" }]];
    st.out.filter((l) => l.k !== "bn").forEach((l) => String(l.t).split("\n").forEach((t) => crows.push([{ v: (l.k === "note" ? "R Lab: " : "") + t, s: l.k === "err" ? "bad" : "code" }])));
    const sheets = [{ name: "Report", cols: [40, 24, 3], grid: false, rows, charts }, { name: "Marks", cols: [10, 52, 8, 8, 52], rows: mrows },
      { name: "Script", cols: [6, 110], rows: srows, freeze: 0 }, { name: "Console", cols: [120], rows: crows, freeze: 0 }];
    return XlsxLite.build({ title: "Big Data Lab 6 · " + (w.name || "") + " · " + (w.id || ""), creator: (w.name || "student") + " (R Lab)", sheets });
  }
  async function exportFile(kind) {
    const w = who(), s = $("#h-say");
    if (!w.name || !w.id) { s.className = "h-say bad"; s.innerHTML = "Type your <b>name</b> and your <b>student ID</b> first: the teacher marks the file by them."; ($("#h-name").value ? $("#h-id") : $("#h-name")).focus(); return; }
    st.who = { name: w.name, id: w.id };
    try {
      let blob, name;
      if (kind === "xlsx") { s.className = "h-say"; s.textContent = "Making the Excel file…"; blob = await workbook(); name = fileBase() + ".xlsx"; }
      else if (kind === "r") {
        const t = scriptText();
        if (!t.trim()) { s.className = "h-say bad"; s.innerHTML = "Your script is empty: do the tasks first."; return; }
        blob = new Blob([t.replace(/\n/g, "\r\n")], { type: "text/plain" }); name = fileBase() + ".R";
      } else {
        const p = st.images[kind]; if (!p) return;
        blob = await pngOf(p); name = fileBase() + "_" + kind;
      }
      const how = await XlsxLite.save(blob, name, /png$/.test(kind) ? "png" : kind);
      if (how === "cancelled") { s.className = "h-say bad"; s.innerHTML = "Not saved. Click the button again and choose <b>Desktop</b>."; return; }
      if (kind === "xlsx") { st.exported = { when: Date.now(), marks: marks() }; mark("exported"); }
      save(); steps();
      s.className = "h-say good";
      s.innerHTML = "<b>" + esc(name) + "</b> is saved " + (how === "picked" ? "where you chose (the Desktop)." : "in your <b>Downloads</b> folder: move it to the Desktop (drag it, or Cut and Paste).") +
        (kind === "xlsx" ? " Open it in Excel: the sheets <b>Report</b> (two charts), <b>Marks</b>, <b>Script</b> and <b>Console</b>." + (st.script ? " Now save the R script too." : "")
          : kind === "r" ? " It opens in RStudio or in Notepad." : " It opens as a picture.") + (marks() < 10 && kind === "xlsx" ? " (" + marks() + " / 10: finish the steps and save it again; the newer file counts.)" : "");
    } catch (e) {
      s.className = "h-say bad"; s.textContent = "The file could not be saved: " + e.message;
    }
  }

  // ---------- Start ----------
  async function start(clean) {
    root.innerHTML = '<div style="padding:20px">Opening RStudio…</div>';
    if (!csv) csv = await (await fetch("../../week-04/files/" + FILE)).text();
    R = window.RLab.create({ csv, fileName: FILE, url: URL0, home: "~", lab: 6 });
    R.mkdir(DESK);
    st = fresh();
    build();
    if (!clean && !SHOT) {
      try { const saved = JSON.parse(localStorage.getItem(KEY) || "null"); if (saved) replay(saved); } catch (e) { /* start empty */ }
    }
    if (st.project) { st.out = banner(); }
    if (hand) { hand.dataset.built = ""; }
    draw();
    if (SHOT) return shot(SHOT);
    say(st.log.length ? "Welcome back: your project, your script and your data are still here (in this browser). <b>Start again</b> empties everything."
      : "Lab 6 starts from nothing: click <b>File</b>, then <b>New Project…</b>.");
  }

  // ---------- The screens of the worksheet (?shot=…) ----------
  const PROJ = "lab6_" + SAMPLE_ID;
  const proj = () => { makeProject(PROJ, DESK, true); };
  const script = (lines, caretLine) => { st.script = { name: null, text: lines.join("\n") + "\n", caret: 0, dirty: true };
    if (caretLine !== undefined) st.script.caret = lines.slice(0, caretLine).join("\n").length + (caretLine ? 1 : 0); };
  const runAll = (codes) => codes.forEach((c) => exec(c, "replay"));
  const ID1 = "# Lab 6 · Name: Ahmad Ali · ID: " + SAMPLE_ID;
  const S1 = [ID1, "", "# Task 1: get the data ready", ...T1];
  const S2 = S1.concat(["", "# Task 2: revenue by country", ...T2, "# Top country: United Kingdom"]);
  const S3 = S2.concat(["", "# Task 3: revenue by month", ...T3, "# Best month: 2010-11"]);
  const line = (S, code) => S.indexOf(code);
  const upTo = (...parts) => { st.out = []; parts.forEach((p) => runAll(p)); };
  const pic = (f, n) => { keepImage(f, st.plots[n]); };
  const SHOTS = {
    "wizard-3": { go: () => { st.dialog = { k: "wiz", page: 3, name: PROJ, where: DESK }; }, marks: ["#w-name", "#w-where", '[data-act="wiz-create"]'] },
    "project": { go: () => { proj(); }, marks: ["#pj", ".rs-crumb"] },
    "idline": { go: () => { proj(); script(S1, 0); }, marks: [".rs-hl .cur"] },
    "ready": { go: () => { proj(); script(S1, line(S1, T1[4])); upTo(T1); }, marks: [".rs-hl .cur", '[data-act="run"]', '[data-env="clean"]', "#out"] },
    "top5": { go: () => { proj(); script(S2, line(S2, T2[2])); upTo(T1); st.out = []; upTo(T2.slice(0, 3)); }, marks: [".rs-hl .cur", '[data-env="countries"]', "#out"] },
    "chart1": { go: () => { proj(); script(S2, line(S2, T2[3])); upTo(T1); upTo(T2); }, marks: [".rs-hl .cur", '[data-act="run"]', "#plot"] },
    "export": { go: () => { proj(); script(S2, line(S2, T2[3])); upTo(T1); upTo(T2); st.expMenu = true; }, marks: ['[data-act="export"]', '[data-act="save-image"]'] },
    "image": { go: () => { proj(); script(S2, line(S2, T2[3])); upTo(T1); upTo(T2); st.dialog = { k: "img", name: "countries", w: 700, h: 450 }; }, marks: ["#i-name", '[data-act="img-ok"]'] },
    "answer1": { go: () => { proj(); script(S2, line(S2, "# Top country: United Kingdom")); upTo(T1); upTo(T2); pic(IMG1, 0); st.ftab = "files"; }, marks: [".rs-hl .cur", '[data-file="' + IMG1 + '"]'] },
    "months": { go: () => { proj(); script(S3, line(S3, T3[2])); upTo(T1, T2); upTo(T3.slice(0, 3)); st.ftab = "files"; pic(IMG1, 0); }, marks: [".rs-hl .cur", '[data-env="clean"]', "#out"] },
    "chart2": { go: () => { proj(); script(S3, line(S3, T3[3])); upTo(T1, T2); upTo(T3); }, marks: [".rs-hl .cur", "#plot", '[data-act="export"]'] },
    "save": { go: () => { proj(); script(S3, line(S3, "# Best month: 2010-11")); upTo(T1, T2); upTo(T3); pic(IMG1, 0); pic(IMG2, 1); st.ftab = "files"; st.dialog = { k: "save", name: "lab6" }; }, marks: ["#s-name", '[data-act="save-ok"]'] },
    "saved": { go: () => { proj(); script(S3, line(S3, "# Best month: 2010-11")); upTo(T1, T2); upTo(T3); pic(IMG1, 0); pic(IMG2, 1); st.ftab = "files"; st.script.name = "lab6.R"; st.script.dirty = false; R.addFile(projDir(), "lab6.R", 1180); },
      marks: ['[data-tab="script"]', '[data-file="lab6.R"]', '[data-file="' + IMG1 + '"]', '[data-file="' + IMG2 + '"]'] },
    "zoom2": { go: () => { proj(); script(S3, 0); upTo(T1, T2); upTo(T3); st.dialog = { k: "zoom" }; }, marks: [] },
  };
  let shotList = [];
  function shot(name) {
    const s = SHOTS[name]; if (!s) return;
    s.go(); shotList = s.marks; draw();
    document.body.classList.add("shot");
    setTimeout(() => {
      const o = $("#out"); if (o) o.scrollTop = s.top ? 0 : o.scrollHeight;
      const ta = $(".rs-ta", root);   // the line of the step in view, as RStudio keeps it
      if (ta && st.script) { ta.scrollTop = Math.max(0, (caretLine() - 4) * 19); syncScroll(); }
      document.documentElement.dataset.ready = "1";
    }, 50);
  }
  function shotMarks() {
    if (POSTER || !shotList.length) return;
    root.querySelectorAll(".rs-mk").forEach((x) => x.remove());
    shotList.forEach((sel, i) => {
      const el = $(sel, root); if (!el) return;
      const b = document.createElement("span"); b.className = "rs-mk"; b.textContent = i + 1;
      const host = el.tagName === "TR" ? el.firstElementChild : /^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName) ? el.parentElement : el;
      host.classList.add("rs-mkhost"); if (host.getBoundingClientRect().width > 220) host.classList.add("rs-mkwide"); host.appendChild(b);
      // A long line of code: the number at the right edge of the editor, not at the end of the line.
      if (host.classList.contains("cur")) { const w = $(".rs-code", root).clientWidth; b.style.right = "auto"; b.style.left = Math.max(0, w - 46) + "px"; }
    });
  }
  start().catch((e) => { root.innerHTML = '<div style="padding:20px;color:#c5060b">The simulator could not start: ' + esc(e.message) + ". Reload the page.</div>"; });
})();
