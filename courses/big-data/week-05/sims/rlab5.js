// R Lab 5: the simulator of RStudio Desktop on Windows (the look of Lab 4, rlab.css)
// for Big Data Lab 5, "Clean the shop data", with the R of ../../week-04/sims/r-engine.js
// (the same answers and messages as R 4.6 on the same file).
//
// Lab 5 stands alone: it starts from nothing (a new project, the file downloaded
// again), so a student who missed Lab 4 does it all. The project is made on the
// Desktop with the student's ID in its name (lab5_<ID>), as in RStudio.
//
// Hand in (the teacher's request of 2026-12-18): the student saves REAL files on the
// computer, as in RStudio: the script (lab5_<ID>.R) and an Excel report
// (lab5_<ID>.xlsx: the student, the marks that the R Lab checked, the cleaning with a
// chart, the revenue of the top countries with a chart, the script, the Console and
// the clean table), so the teacher marks a file, not a screen. Chrome asks where to
// save (the Desktop first); other browsers download it.
//
// ?shot=<name> draws one screen of the worksheet with its orange numbers
// (tools/bq_sim_shots.sh); &poster=1 gives a poster without numbers.
(() => {
  const P = new URLSearchParams(location.search);
  const SHOT = P.get("shot"), POSTER = P.has("poster");
  const KEY = "r-lab5";
  const FILE = "online_retail_2010.csv";
  const URL0 = "https://mohanadhamed.github.io/courses/courses/big-data/week-04/files/" + FILE;
  const DESK = "C:/Users/student/Desktop";
  const OUT = "clean_sales.csv";
  const SAMPLE_ID = "20231234";
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const num = (n) => Number(n).toLocaleString("en-US");
  const norm = (s) => s.replace(/#.*$/gm, "").replace(/\s+/g, "").replace(/'/g, '"');
  const size = (b) => (b >= 1048576 ? (b / 1048576).toFixed(1) + " MB" : b >= 1024 ? (b / 1024).toFixed(1) + " KB" : b + " B");
  // The answers of the lab (real R 4.6 on the file: courses/big-data/NOTES.md).
  const ANS = { rows: 21019, na: 4350, ret: 514, free: 154, clean: 16251, rev: 362394.2, big: 16 };

  // The code of the worksheet.
  const T1 = ["download.file(\"" + URL0 + "\", \"" + FILE + "\")", "sales <- read.csv(\"" + FILE + "\")", "nrow(sales)"];
  const T2 = ["sum(is.na(sales$Customer.ID))", "sum(sales$Quantity < 0)", "sum(sales$Price == 0)"];
  const T3 = ["clean <- subset(sales, !is.na(Customer.ID) & Quantity > 0 & Price > 0)", "nrow(clean)",
    "clean$Revenue <- clean$Quantity * clean$Price", "sum(clean$Revenue)", "write.csv(clean, \"" + OUT + "\", row.names = FALSE)"];
  const TX = ["big <- subset(clean, Revenue >= 1000)", "View(big)"];
  const idLine = () => "# Lab 5 · Name: your name · ID: " + (projId() || "your ID");
  const TYPE = { t1: () => [idLine(), "", "# Task 1: get the file and read it", ...T1], t2: () => ["# Task 2: find the problems", ...T2],
    t3: () => ["# Task 3: clean, add Revenue, save the file", ...T3], tx: () => ["# Finished early? The big sales", ...TX] };
  // Try a change: typed into the Console; what each one shows.
  const CHANGES = [
    { id: "nobang", label: "Without the ! (not)", code: "nrow(subset(sales, is.na(Customer.ID)))",
      say: "Without <b>!</b>, subset keeps the rows <b>with no customer</b>: 4,350, the dirty rows. <b>!</b> turns TRUE into FALSE: <b>!is.na</b> = has a customer." },
    { id: "or", label: "| (or) instead of & (and)", code: "nrow(subset(sales, !is.na(Customer.ID) | Quantity > 0))",
      say: "<b>|</b> means OR: a row stays when <b>one</b> condition is true, so most dirty rows stay (20,921). To clean, <b>every</b> condition must be true: <b>&amp;</b>." },
    { id: "one", label: "Only one condition", code: "nrow(subset(sales, Quantity > 0))",
      say: "One condition removes only the returns: 20,505 rows. The rows with no customer and the free items are still there." },
    { id: "nodollar", label: "Forget sales$", code: "sum(is.na(Customer.ID))",
      say: "<b>object 'Customer.ID' not found</b>: outside subset(), R does not know which table. Write the table, then <b>$</b>, then the column: <b>sales$Customer.ID</b>." },
    { id: "lower", label: "price with a small p", code: "clean$Revenue <- clean$Quantity * clean$price",
      say: "<b>clean$price</b> does not exist (the column is <b>Price</b>), so R has nothing to multiply: <b>replacement has 0 rows</b>. Check the capital letters of the column names." },
    { id: "removed", label: "How many rows did we remove?", code: "nrow(sales) - nrow(clean)",
      say: "21,019 − 16,251 = <b>4,768</b> dirty rows removed. Some rows had two problems (a return with no customer), so this is less than 4,350 + 514 + 154." },
    { id: "summary", label: "summary(clean$Revenue)", code: "summary(clean$Revenue)",
      say: "<b>summary()</b> of the new column: the smallest sale, the middle one (Median), the average (Mean) and the biggest: £5,179.20." },
    { id: "check", label: "Read the saved file again", code: "nrow(read.csv(\"" + OUT + "\"))",
      say: "R reads the file that you saved: <b>16251</b> rows. The file on the disk is the clean table, ready for Excel or for the next lab." },
  ];

  let R, csv, st;
  const banner = () => [
    { k: "bn", t: "R version 4.6.2 (2026-10-29 ucrt) -- \"Diversified Portfolio\"\nCopyright (C) 2026 The R Foundation for Statistical Computing\nPlatform: x86_64-w64-mingw32/x64\n\nR is free software and comes with ABSOLUTELY NO WARRANTY.\nYou are welcome to redistribute it under certain conditions.\nType 'license()' or 'licence()' for distribution details.\n\nR is a collaborative project with many contributors.\nType 'contributors()' for more information and\n'citation()' on how to cite R or R packages in publications.\n\nType 'demo()' for some demos, 'help()' for on-line help, or\n'help.start()' for an HTML browser interface to help.\nType 'q()' to quit R.\n" }];
  const fresh = () => ({ project: null, where: "~", script: null, tab: "script", views: [], menu: null, dialog: null, out: banner(), more: "", hist: [], hi: -1,
    done: [], vals: {}, tries: [], log: [], exported: null, who: { name: "", id: "" } });
  const done = (k) => st.done.includes(k);
  const mark = (k) => { if (!done(k)) st.done.push(k); };
  const isDf = (n, rows) => { const v = R && R.get(n); return !!(v && v.t === "df" && v.nrow === rows); };
  const projDir = () => (st.project ? (st.where === DESK ? DESK : "~") + "/" + st.project : "~");
  const home = () => projDir();
  const projId = () => { const m = st && st.project && /^lab5_(.+)$/i.exec(st.project); return m ? m[1] : ""; };
  const okProject = () => !!st.project && /^lab5_[0-9]{5,}$/i.test(st.project) && st.where === DESK;
  const firstLine = () => (st.script ? (st.script.text.split("\n").find((l) => l.trim()) || "") : "");
  const okIdLine = () => { const l = firstLine(); return /^\s*#/.test(l) && /\d{5,}/.test(l) && /[A-Za-z\u0600-\u06FF]{2,}/.test(l.replace(/Lab|Name|ID/g, "")) && !/your name|your ID/i.test(l); };
  const revOk = () => { const c = R && R.get("clean"); if (!c || c.t !== "df") return false; const j = c.names.indexOf("Revenue"); return j >= 0 && done("revsum"); };
  const csvOk = () => { const f = R && st.project && R.file(projDir(), OUT); return !!(f && f.rows === ANS.clean); };
  const scriptOk = () => { if (!st.script || st.script.name !== "lab5.R" || !(R && R.hasFile(projDir(), "lab5.R"))) return false;
    const t = norm(st.savedText || ""); return /read\.csv/.test(t) && /is\.na/.test(t) && /subset\(/.test(t) && /\$Revenue<-/.test(t) && /write\.csv\(/.test(t); };

  // ---------- The steps of the worksheet ----------
  const step = (task, title, detail, shots) => '<span class="b-task">' + task + "</span> <b>" + title + '</b><span class="b-detail">(' + detail + ")</span>" +
    (shots ? '<details class="b-show"><summary>Show me</summary>' + shots.map((f) => '<img src="../images/' + f + '" alt="The screen of this step" loading="lazy">').join("") + "</details>" : "");
  const MISSIONS = [
    [step("Task 1", "Make the project lab5_&lt;your ID&gt; on the Desktop",
      "Click <b>File</b>, then <b>New Project…</b>, <b>New Directory</b>, <b>New Project</b>. In <b>Directory name</b> type <b>lab5_</b> and your student ID, for example <b>lab5_" + SAMPLE_ID + "</b>. Click <b>Browse…</b>, click <b>Desktop</b>, then <b>Select Folder</b>. Click <b>Create Project</b>.",
      ["r5-wizard-3.png", "r5-browse.png", "r5-project.png"]), okProject],
    [step("Task 1", "Open a script; write your name and ID in line 1",
      "Click <b>File</b>, <b>New File</b>, <b>R Script</b>. Click <b>Type for me: Task 1</b>. In line 1, change <b>your name</b> to your name (the ID comes from the project). The <b>#</b> makes it a comment: R skips it, the teacher reads it.",
      ["r5-idline.png"]), () => !!st.script && okIdLine()],
    [step("Task 1", "Get the file and read it",
      "Run the three lines of Task 1, one by one: <b>download.file</b> (the file appears in <b>Files</b>), <b>sales &lt;- read.csv(…)</b>, <b>nrow(sales)</b>: <b>[1] 21019</b>.",
      ["r5-read.png"]), () => isDf("sales", ANS.rows)],
    [step("Task 2", "Rows with no customer: is.na",
      "Click <b>Type for me: Task 2</b>. Run <code>sum(is.na(sales$Customer.ID))</code>: <b>[1] 4350</b> rows have no customer number (NA)."), () => done("na")],
    [step("Task 2", "Returns: Quantity &lt; 0",
      "Run <code>sum(sales$Quantity &lt; 0)</code>: <b>[1] 514</b> returns, as in Labs 2 and 4. sum() counts the TRUE answers."), () => done("ret")],
    [step("Task 2", "Free items: Price == 0",
      "Run <code>sum(sales$Price == 0)</code>: <b>[1] 154</b> rows with a price of 0.", ["r5-problems.png"]), () => done("free")],
    [step("Task 3", "Keep the clean rows: subset",
      "Click <b>Type for me: Task 3</b>. Run <code>clean &lt;- subset(sales, !is.na(Customer.ID) &amp; Quantity &gt; 0 &amp; Price &gt; 0)</code>, then <code>nrow(clean)</code>: <b>[1] 16251</b>.",
      ["r5-clean.png"]), () => isDf("clean", ANS.clean)],
    [step("Task 3", "Add the column Revenue",
      "Run <code>clean$Revenue &lt;- clean$Quantity * clean$Price</code>: the Environment shows <b>clean: 16251 obs. of 9 variables</b>. Run <code>sum(clean$Revenue)</code>: <b>[1] 362394.2</b>, the money of the clean sales (£).",
      ["r5-revenue.png"]), revOk],
    [step("Task 3", "Save the clean table: write.csv",
      "Run the line <code>write.csv(clean, \"" + OUT + "\", row.names = FALSE)</code>. <b>" + OUT + "</b> appears in <b>Files</b>: a real CSV file that Excel opens.",
      ["r5-write.png"]), csvOk],
    [step("Task 3", "Save the script as lab5",
      "Click <b>File</b>, then <b>Save</b> (or <b>Ctrl + S</b>). Type <b>lab5</b> in <b>File name</b>, then click <b>Save</b>. <b>lab5.R</b> appears in <b>Files</b>.",
      ["r5-saved.png"]), scriptOk],
    [step("Hand in", "Save your two files on this computer",
      "Under the simulator, in <b>Hand in</b>: check your name and ID, click <b>Save the Excel report</b>, then <b>Save the R script</b>. Chrome asks where: choose <b>Desktop</b>, then <b>Save</b>."), () => !!st.exported],
    [step("Finished early?", "The big sales: £1,000 or more",
      "Click <b>Type for me: Finished early?</b> and <b>Run</b> the two lines. <b>big</b>: 16 obs. <code>View(big)</code> opens them in a tab: the biggest is £5,179.20."),
      () => isDf("big", ANS.big) && done("view-big"), "extra"],
  ];
  // The marks (10), the same for RStudio and the R Lab (the worksheet and the teacher's guide).
  const MARKS = () => [
    ["Task 1", "The project lab5_<ID> on the Desktop", 1, okProject(), st.project ? (st.where === DESK ? "Desktop\\" : "Documents\\") + st.project : "no project"],
    ["Task 1", "Line 1: name and ID; the file read: sales has 21019 rows", 1, okIdLine() && isDf("sales", ANS.rows), firstLine() || "no script"],
    ["Task 2", "Rows with no customer: 4350", 1, done("na"), st.vals.na !== undefined ? String(st.vals.na) : "not run"],
    ["Task 2", "Returns: 514", 1, done("ret"), st.vals.ret !== undefined ? String(st.vals.ret) : "not run"],
    ["Task 2", "Free items (price 0): 154", 1, done("free"), st.vals.free !== undefined ? String(st.vals.free) : "not run"],
    ["Task 3", "The clean table: 16251 rows", 2, isDf("clean", ANS.clean), R && R.get("clean") && R.get("clean").t === "df" ? R.get("clean").nrow + " rows" : "no table clean"],
    ["Task 3", "The column Revenue; its sum 362394.2", 1, revOk(), st.vals.rev !== undefined ? String(st.vals.rev) : "not run"],
    ["Task 3", "The file " + OUT + " saved (16251 rows)", 1, csvOk(), (() => { const f = R && st.project && R.file(projDir(), OUT); return f ? f.rows + " rows" : "not saved"; })()],
    ["Task 3", "The script saved as lab5.R, with the lines of the lab", 1, scriptOk(), st.script && st.script.name ? st.script.name : "not saved"],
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
    m.innerHTML = t + (end ? "<br><b>All done: your two files are saved. Show your teacher.</b>" : "");
    m.className = "message" + (bad ? " bad" : end ? " good" : "");
  }

  // ---------- Remember the work ----------
  function save() {
    if (SHOT) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ log: st.log, done: st.done, vals: st.vals, tries: st.tries, project: st.project, where: st.where, exported: st.exported, who: st.who,
        savedText: st.savedText || "", script: st.script ? { name: st.script.name, text: st.script.text } : null }));
    } catch (e) { /* no storage: fine */ }
  }
  function replay(saved) {
    for (const x of saved.log || []) {
      if (x.a === "proj") makeProject(x.name, x.where || "~", true);
      if (x.a === "run") R.run(x.code, { width: 80 });
      if (x.a === "save") R.addFile(x.dir, x.name, x.size);
    }
    st.log = saved.log || []; st.done = saved.done || []; st.vals = saved.vals || {}; st.tries = saved.tries || [];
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
  function drawFiles() {
    const files = R ? R.files(home()) : [];
    const icon = (n) => (/\.Rproj$/.test(n) ? "p" : /\.R$/.test(n) ? "r" : "");
    const when = (d) => d ? d.toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" }) : "";
    const crumb = !st.project ? "&#8962; Home" : st.where === DESK ? "&#128187; C: <span>&#8250;</span> Users <span>&#8250;</span> student <span>&#8250;</span> Desktop <span>&#8250;</span> " + esc(st.project)
      : "&#8962; Home <span>&#8250;</span> " + esc(st.project);
    $("#files").innerHTML = '<div class="rs-tabs"><button type="button" class="rs-tab on">Files</button><button type="button" class="rs-tab" data-act="x">Plots</button>' +
      '<button type="button" class="rs-tab" data-act="x">Packages</button><button type="button" class="rs-tab" data-act="x">Help</button><button type="button" class="rs-tab" data-act="x">Viewer</button><button type="button" class="rs-tab" data-act="x">Presentation</button></div>' +
      '<div class="rs-bar"><span class="lnk" data-act="x">&#128193;+ New Folder</span><span class="lnk" data-act="x">&#128462;+ New Blank File &#9662;</span><span class="lnk" data-act="x">&#10006; Delete</span><span class="lnk" data-act="x">Rename</span><span class="lnk" data-act="x">&#9881; More &#9662;</span></div>' +
      '<div class="rs-crumb">' + crumb + "</div>" +
      '<div class="rs-list"><table class="rs-ft"><tr><th>&#9650; Name</th><th>Size</th><th>Modified</th></tr>' +
      (st.project ? '<tr><td class="nm">&#11169; ..</td><td></td><td></td></tr>' : "") +
      files.sort((a, b) => a.name.localeCompare(b.name)).map((f) => '<tr data-file="' + esc(f.name) + '"><td class="nm"><span class="ficon ' + icon(f.name) + '"></span>' + esc(f.name) +
        "</td><td>" + size(f.size) + "</td><td>" + when(f.when) + "</td></tr>").join("") + "</table>" +
      (!st.project ? '<div class="rs-nothing">Your Documents folder. Make a project first: File &#8250; New Project…</div>' : "") + "</div>";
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
    if (r.view) {
      const name = r.view.title;
      if (r.view.value.t !== "df") st.out.push({ k: "note", t: "View() shows a table: for example View(clean)." });
      else { if (!st.views.includes(name)) st.views.push(name); st.tab = "view:" + name; if (name === "big" && isDf("big", ANS.big)) mark("view-big"); }
    }
    // What the student did: the steps that it ticks, and the answers for the report.
    (r.results || []).forEach((x) => {
      if (!x.ok) return;
      const s = norm(x.src), v = x.value;
      const one = v && v.t === "num" && v.v.length === 1 ? v.v[0] : null;
      if (one === null) return;
      if (/Customer\.ID/.test(s) && /is\.na/.test(s) && !/!is\.na/.test(s) && /sales/.test(s)) { st.vals.na = one; if (one === ANS.na) mark("na"); }
      if (/sales/.test(s) && /Quantity<0/.test(s) && !/Customer|Price/.test(s)) { st.vals.ret = one; if (one === ANS.ret) mark("ret"); }
      if (/sales/.test(s) && /Price(==|<=)0/.test(s) && !/Customer|Quantity/.test(s)) { st.vals.free = one; if (one === ANS.free) mark("free"); }
      if (/^sum\(clean\$Revenue\)$/.test(s)) { st.vals.rev = Math.round(one * 100) / 100; if (Math.abs(one - ANS.rev) < 0.06 && isDf("clean", ANS.clean)) mark("revsum"); }
      if (/^nrow\(sales\)$/.test(s)) st.vals.rows = one;
      if (/^nrow\(clean\)$/.test(s)) st.vals.clean = one;
    });
    // A new clean table or a new Revenue undoes the sum of the old one.
    if (r.events.some((e) => e.assign === "clean") && !(r.results || []).some((x) => x.ok && /^sum\(clean\$Revenue\)$/.test(norm(x.src)))) st.done = st.done.filter((k) => k !== "revsum");
    if (r.ok !== false || (r.results || []).some((x) => x.ok)) {
      const changed = r.events.some((e) => e.assign || e.file || e.removed);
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
      if (/could not find function/.test(t)) hint = "There is no function with this name. Check the spelling and the small letters: <b>sum</b>, <b>is.na</b>, <b>subset</b>, <b>write.csv</b>.";
      else if (/object 'Customer\.ID' not found|object 'Quantity' not found|object 'Price' not found/.test(t)) hint = "Outside subset(), a column needs its table first: <b>sales$Customer.ID</b>, <b>sales$Quantity</b>.";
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
    if (r.events.some((e) => e.written)) {
      const f = R.file(projDir(), r.events.find((e) => e.written).file);
      return say("<b>" + esc(r.events.find((e) => e.written).file) + "</b> is in <b>Files</b>: " + num(f.rows) + " rows, " + size(f.size) + ". " +
        (f.rows === ANS.clean ? "The clean table is saved. Next: save your script, <b>File</b>, <b>Save</b>, <b>lab5</b>." : "It should hold the clean table (16251 rows): check the line of subset."), f.rows !== ANS.clean);
    }
    if (r.events.some((e) => e.assign === "sales") && isDf("sales", ANS.rows))
      return say("<b>sales</b> is in the <b>Environment</b>: 21019 obs. of 8 variables. Next: <b>nrow(sales)</b>.");
    if (r.events.some((e) => e.column === "Revenue")) return say("A new column: <b>clean</b> has 9 variables now. For each row, R multiplies <b>Quantity</b> by <b>Price</b>. Next: <b>sum(clean$Revenue)</b>.");
    if (r.events.some((e) => e.assign === "clean")) return isDf("clean", ANS.clean)
      ? say("<b>clean</b> keeps the rows where all three conditions are TRUE: 16251 obs. The table <b>sales</b> does not change. Next: <b>nrow(clean)</b>.")
      : say("<b>clean</b> has " + num(R.get("clean").nrow) + " rows, not 16251: compare your line of subset with the worksheet, sign by sign (<b>!</b>, <b>&amp;</b>, <b>&gt;</b>).", true);
    if (r.events.some((e) => e.assign === "big") && isDf("big", ANS.big)) return say("<b>big</b>: the 16 sales of £1,000 or more. Now <b>View(big)</b>.");
    if (/^nrow\(sales\)$/.test(s)) return say("<b>[1] 21019</b>: the table has 21,019 rows. Next: Task 2, the problems of the data.");
    if (/is\.na/.test(s) && done("na") && st.vals.na === ANS.na && /^sum/.test(s)) return say("<b>is.na()</b> gives TRUE for each row with no customer number (NA); <b>sum()</b> counts the TRUE: <b>4350</b> rows. A sale with no customer cannot tell us who buys.");
    if (/Quantity<0/.test(s) && st.vals.ret === ANS.ret) return say("<b>514</b> returns: a negative quantity is an item sent back, not a sale.");
    if (/Price==0/.test(s) && st.vals.free === ANS.free) return say("<b>154</b> rows with a price of 0: free items, damaged stock or notes of the shop, not sales. Next: Task 3, clean.");
    if (/^nrow\(clean\)$/.test(s)) return say("<b>[1] 16251</b>: 4,768 dirty rows are gone. Next: the new column <b>Revenue</b>.");
    if (/^sum\(clean\$Revenue\)$/.test(s)) return say("<b>£362,394.20</b>: the money of the clean sales. Next: save the table with <b>write.csv</b>.");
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
    if (a === "wiz-newproj") { st.dialog.page = 3; drawOverlay(); return say("Type <b>lab5_</b> and your student ID in <b>Directory name</b> (for example <b>lab5_" + SAMPLE_ID + "</b>). Then click <b>Browse...</b> to choose the Desktop."); }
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
      if (!name) { st.dialog.err = "Please enter a name for the new directory."; drawOverlay(); return say("Type <b>lab5_</b> and your ID in <b>Directory name</b>.", true); }
      if (/[\\/:*?"<>|]/.test(name)) { st.dialog.err = "The directory name is not valid."; drawOverlay(); return say("A folder name has no \\ / : * ? \" &lt; &gt; |. Type <b>lab5_</b> and your ID.", true); }
      if (where !== DESK && where !== "~") { st.dialog.err = ""; }
      st.dialog = null;
      const keepScript = st.script;
      makeProject(name, where === DESK ? DESK : "~");
      st.script = keepScript;
      st.log.push({ a: "proj", name, where: st.where }); save(); draw();
      const bad = !okProject();
      return say("RStudio opens the project <b>" + esc(name) + "</b>: a new R session, and the folder in <b>Files</b>, with <b>" + esc(name) + ".Rproj</b>." +
        (!/^lab5_[0-9]{5,}$/i.test(name) ? " (The name must be <b>lab5_</b> and your student ID, for example <b>lab5_" + SAMPLE_ID + "</b>: make the project again.)"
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
      st.dialog = { k: "save", name: "" }; drawTop(); drawOverlay(); return say("Type <b>lab5</b> in <b>File name</b>, then click <b>Save</b>.");
    }
    if (a === "save-cancel") { st.dialog = null; drawOverlay(); return say("Not saved: the script still has no name."); }
    if (a === "save-ok") {
      let name = (st.dialog.name || "").trim();
      if (!name) { st.dialog.err = "Type a file name."; drawOverlay(); return say("Type <b>lab5</b> in <b>File name</b>.", true); }
      if (!/\.[A-Za-z]+$/.test(name)) name += ".R";
      st.dialog = null;
      st.script.name = name; st.script.dirty = false; st.savedText = st.script.text;
      const sz = new Blob([st.script.text]).size;
      R.addFile(home(), name, sz);
      st.log.push({ a: "save", dir: home(), name, size: sz }); save(); draw();
      return say("Saved as <b>" + esc(name) + "</b>: see the tab and <b>Files</b>. Save again (<b>Ctrl + S</b>) after every change." +
        (!st.project ? " (Make the project first: then the script is saved in it.)" : name !== "lab5.R" ? " (The worksheet uses <b>lab5</b>.)" : " Last step: <b>Hand in</b>, under the simulator."), !st.project || name !== "lab5.R");
    }
    if (a === "run") return runScript();
  }
  root.addEventListener("click", (e) => {
    const pk = e.target.closest("[data-pick]");
    if (pk) { st.dialog.pick = pk.dataset.pick; drawOverlay(); return; }
    const t = e.target.closest("[data-act],[data-menu],[data-type],[data-tab],[data-env],[data-close]");
    if (!t) { if (st.menu) { st.menu = null; st.sub = false; drawTop(); drawOverlay(); } return; }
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
        ? "Typed. <b>your name</b> is selected in line 1: type your name over it." + (projId() ? "" : " (Make the project <b>lab5_&lt;your ID&gt;</b> first: the ID comes from its name.)") + " Then click in the line <b>download.file</b> and <b>Run</b> each line."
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
    if (e.key === "Escape" && (st.menu || st.dialog)) { st.menu = null; st.sub = false; st.dialog = null; drawTop(); drawOverlay(); }
  });
  const tryBox = $("#try");
  if (tryBox) {
    tryBox.innerHTML = '<summary>Try a change: what happens if…?</summary><div class="chips">' + CHANGES.map((c) => '<button type="button" data-change="' + c.id + '">' + esc(c.label) + "</button>").join("") +
      '</div><div class="hint" style="margin:0 0 4px">A change is typed in the Console. Press <b>Enter</b> there and read the answer.</div>';
    tryBox.addEventListener("click", (e) => {
      const b = e.target.closest("[data-change]"); if (!b) return;
      const c = CHANGES.find((x) => x.id === b.dataset.change);
      if (!isDf("sales", ANS.rows)) return say("First read the file into <b>sales</b> (Task 1): the changes use it.", true);
      if (["lower", "removed", "summary"].includes(c.id) && !(R.get("clean") && R.get("clean").t === "df")) return say("First make the table <b>clean</b> (Task 3): this change uses it.", true);
      if (c.id === "summary" && !revOk()) return say("First add the column <b>Revenue</b> (Task 3).", true);
      if (c.id === "check" && !csvOk()) return say("First save the file with <b>write.csv</b> (Task 3).", true);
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
        '<p class="hint">Two real files, for your teacher: the <b>Excel report</b> (your answers, your marks, two charts, your script and your clean table) and your <b>R script</b>. ' +
        'Chrome asks where to save: click <b>Desktop</b>, then <b>Save</b>.</p>' +
        '<div class="h-who"><label>Your name <input id="h-name" autocomplete="off" placeholder="Ahmad Ali"></label><label>Your student ID <input id="h-id" autocomplete="off" inputmode="numeric" placeholder="' + SAMPLE_ID + '"></label></div>' +
        '<div class="h-marks" id="h-marks"></div>' +
        '<div class="row"><button type="button" id="h-xlsx">&#11015; Save the Excel report</button><button type="button" id="h-r" class="ghost">&#11015; Save the R script</button><button type="button" id="h-csv" class="ghost">&#11015; Save ' + OUT + '</button></div>' +
        '<p class="h-say" id="h-say"></p>';
      $("#h-name").addEventListener("input", (e) => { st.who.name = e.target.value.trim(); save(); drawHandin(); });
      $("#h-id").addEventListener("input", (e) => { st.who.id = e.target.value.trim(); save(); drawHandin(); });
      $("#h-xlsx").addEventListener("click", () => exportFile("xlsx"));
      $("#h-r").addEventListener("click", () => exportFile("r"));
      $("#h-csv").addEventListener("click", () => exportFile("csv"));
    }
    const ni = $("#h-name"), ii = $("#h-id");
    if (document.activeElement !== ni) ni.value = w.name;
    if (document.activeElement !== ii) ii.value = w.id;
    $("#h-marks").innerHTML = "<b>Your marks so far: " + m + " / 10</b> (the R Lab checks them; your teacher checks the file)" +
      '<ul>' + (R ? MARKS() : []).map((x) => '<li class="' + (x[3] ? "ok" : "") + '">' + esc(x[1]) + " <i>(" + x[2] + (x[2] > 1 ? " marks" : " mark") + ")</i></li>").join("") + "</ul>";
    $("#h-csv").disabled = !csvOk();
  }
  function fnv(s) { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).toUpperCase().padStart(8, "0"); }
  function fileBase() { const w = who(); return "lab5_" + (w.id || "noID").replace(/[^A-Za-z0-9_-]/g, ""); }
  function scriptText() { return st.script ? (st.savedText && st.script.name ? st.savedText : st.script.text) : ""; }
  function topCountries(df) {
    const ci = df.names.indexOf("Country"), ri = df.names.indexOf("Revenue");
    if (ci < 0 || ri < 0) return [];
    const sums = new Map();
    df.cols[ci].v.forEach((c, i) => { const v = df.cols[ri].v[i]; if (v !== null) sums.set(c, (sums.get(c) || 0) + v); });
    return [...sums.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10).map(([c, v]) => [c, Math.round(v * 100) / 100]);
  }
  async function workbook() {
    const w = who(), when = new Date();
    const stamp = when.toLocaleString("en-GB", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
    const ML = MARKS(), total = marks();
    const sales = R.get("sales"), clean = R.get("clean");
    const val = (x) => (x === undefined || x === null ? { v: "not done", s: "bad" } : { v: x, s: "cellInt" });
    const k = MISSIONS.filter(([, ok, kind]) => kind !== "extra" && ok()).length, n = MISSIONS.filter(([, , kind]) => kind !== "extra").length;
    const code = fnv([w.id, w.name, total, clean && clean.nrow, st.vals.rev, stamp, "bigdata-lab5"].join("|"));
    // Sheet 1: the report, with two charts.
    const rows = [];
    rows[0] = [{ v: "Big Data Lab 5 · Cleaning the shop data in R", s: "title" }];
    rows[1] = [{ v: "Saved by the R Lab (a simulator of RStudio) · Big Data and Data Analysis (02053116)", s: "sub" }];
    rows[3] = [{ v: "Name", s: "cellBold" }, { v: w.name || "(no name)", s: "cell" }];
    rows[4] = [{ v: "Student ID", s: "cellBold" }, { v: w.id || "(no ID)", s: "cell" }];
    rows[5] = [{ v: "Project folder", s: "cellBold" }, { v: st.project ? (st.where === DESK ? "Desktop\\" : "Documents\\") + st.project : "(no project)", s: "cell" }];
    rows[6] = [{ v: "Saved on", s: "cellBold" }, { v: stamp, s: "cell" }];
    rows[7] = [{ v: "Steps done (the page)", s: "cellBold" }, { v: k + " of " + n, s: "cell" }];
    rows[8] = [{ v: "Marks (checked by the R Lab)", s: "cellBold" }, { v: total + " / 10", s: total >= 5 ? "good" : "bad" }];
    rows[9] = [{ v: "Check code", s: "cellBold" }, { v: code, s: "cell" }];
    rows[11] = [{ v: "The data, before and after cleaning", s: "head" }, { v: "Rows", s: "head" }, { v: "What it means", s: "head" }];
    const steps5 = [
      ["All the rows (sales)", sales && sales.t === "df" ? sales.nrow : null, "The whole file of the shop (1 row in every 25)"],
      ["No customer (Customer.ID is NA)", st.vals.na, "A sale with no customer number"],
      ["Returns (Quantity < 0)", st.vals.ret, "An item sent back, not a sale"],
      ["Free items (Price = 0)", st.vals.free, "Not a sale: a price of 0"],
      ["Clean rows (clean)", clean && clean.t === "df" ? clean.nrow : null, "A customer, a quantity above 0, a price above 0"],
    ];
    steps5.forEach((x, i) => { rows[12 + i] = [{ v: x[0], s: "cell" }, val(x[1]), { v: x[2], s: "cell" }]; });
    rows[18] = [{ v: "The money of the clean sales", s: "head" }, { v: "£", s: "head" }, { v: "How", s: "head" }];
    const rev = clean && clean.t === "df" && clean.names.includes("Revenue") ? clean.cols[clean.names.indexOf("Revenue")].v.filter((x) => x !== null) : null;
    rows[19] = [{ v: "Total revenue: sum(clean$Revenue)", s: "cell" }, rev ? { v: Math.round(rev.reduce((s, x) => s + x, 0) * 100) / 100, s: "cellMoney" } : { v: "not done", s: "bad" }, { v: "Revenue = Quantity × Price, for each row", s: "cell" }];
    rows[20] = [{ v: "Average revenue of a sale", s: "cell" }, rev ? { v: Math.round(rev.reduce((s, x) => s + x, 0) / rev.length * 100) / 100, s: "cellMoney" } : { v: "not done", s: "bad" }, { v: "The total ÷ the number of clean rows", s: "cell" }];
    rows[21] = [{ v: "The biggest sale", s: "cell" }, rev ? { v: Math.max(...rev), s: "cellMoney" } : { v: "not done", s: "bad" }, { v: "max(clean$Revenue)", s: "cell" }];
    const top = clean && clean.t === "df" ? topCountries(clean) : [];
    rows[23] = [{ v: "Top 10 countries by revenue (your clean table)", s: "head" }, { v: "Revenue (£)", s: "head" }, { v: "", s: "head" }];
    if (top.length) top.forEach(([c, v], i) => { rows[24 + i] = [{ v: c, s: "cell" }, { v, s: "cellMoney" }]; });
    else rows[24] = [{ v: "Make the column Revenue first (Task 3).", s: "bad" }];
    const charts = [{ title: "The rows of the shop file, before and after cleaning", series: "Rows", cats: [0, 12, 16], vals: [1, 12, 16], at: [4, 2, 13, 18],
      color: "C92A2A", colors: ["1971C2", "E8590C", "E8590C", "E8590C", "2F9E44"], yTitle: "Rows" }];
    if (top.length) charts.push({ title: "Revenue of the top 10 countries (£)", series: "Revenue (£)", cats: [0, 24, 23 + top.length], vals: [1, 24, 23 + top.length], at: [4, 20, 13, 40], color: "2F9E44", format: "#,##0", rotate: true });
    // Sheet 2: the marks.
    const mrows = [[{ v: "Marks of Lab 5 (out of 10)", s: "title" }], [{ v: "The R Lab checks each line; the teacher checks the file. A step done right = its marks.", s: "sub" }], [],
      [{ v: "Task", s: "head" }, { v: "What is checked", s: "head" }, { v: "Marks", s: "head" }, { v: "Got", s: "head" }, { v: "What the student has", s: "head" }]];
    ML.forEach((x) => mrows.push([{ v: x[0], s: "cell" }, { v: x[1], s: "cell" }, { v: x[2], s: "cellInt" }, { v: x[3] ? x[2] : 0, s: x[3] ? "good" : "bad" }, { v: x[4], s: "cell" }]));
    mrows.push([{ v: "Total", s: "cellBold" }, { v: "", s: "cell" }, { v: 10, s: "cellBold" }, { v: total, s: "cellBold" }, { v: "Check code " + code, s: "cell" }]);
    // Sheet 3: the script; sheet 4: the Console; sheet 5: the clean table.
    const srows = [[{ v: "Line", s: "head" }, { v: (st.script && st.script.name) || "Untitled1 (not saved)", s: "head" }]];
    scriptText().replace(/\s+$/, "").split("\n").forEach((l, i) => srows.push([i + 1, { v: l, s: "code" }]));
    const crows = [[{ v: "The Console of the R Lab: what the student ran and what R answered", s: "head" }]];
    st.out.filter((l) => l.k !== "bn").forEach((l) => String(l.t).split("\n").forEach((t) => crows.push([{ v: (l.k === "note" ? "R Lab: " : "") + t, s: l.k === "err" ? "bad" : "code" }])));
    const sheets = [{ name: "Report", cols: [44, 16, 46, 3], grid: false, rows, charts }, { name: "Marks", cols: [10, 52, 8, 8, 52], rows: mrows },
      { name: "Script", cols: [6, 110], rows: srows, freeze: 0 }, { name: "Console", cols: [120], rows: crows, freeze: 0 }];
    if (clean && clean.t === "df") {
      const drows = [clean.names.map((h) => ({ v: h, s: "head" }))];
      for (let i = 0; i < clean.nrow; i++) drows.push(clean.cols.map((c) => { const v = c.v[i]; return v === null ? null : c.t === "num" && !c.int ? Number(v.toPrecision(15)) : v; }));
      sheets.push({ name: "Clean data", cols: [10, 10, 36, 9, 19, 8, 12, 18, 10], rows: drows, freeze: 0 });
    }
    return XlsxLite.build({ title: "Big Data Lab 5 · " + (w.name || "") + " · " + (w.id || ""), creator: (w.name || "student") + " (R Lab)", sheets });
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
        const f = R.file(projDir(), OUT); if (!f) return;
        blob = new Blob([f.text], { type: "text/csv" }); name = fileBase() + "_" + OUT;
      }
      const how = await XlsxLite.save(blob, name, kind);
      if (how === "cancelled") { s.className = "h-say bad"; s.innerHTML = "Not saved. Click the button again and choose <b>Desktop</b>."; return; }
      if (kind === "xlsx") { st.exported = { when: Date.now(), marks: marks() }; mark("exported"); }
      save(); steps();
      s.className = "h-say good";
      s.innerHTML = "<b>" + esc(name) + "</b> is saved " + (how === "picked" ? "where you chose (the Desktop)." : "in your <b>Downloads</b> folder: move it to the Desktop (drag it, or Cut and Paste).") +
        (kind === "xlsx" ? " Open it in Excel: the sheets <b>Report</b> (two charts), <b>Marks</b>, <b>Script</b>, <b>Console</b> and <b>Clean data</b>." + (st.script ? " Now save the R script too." : "")
          : " It opens in RStudio or in Notepad.") + (marks() < 10 && kind === "xlsx" ? " (" + marks() + " / 10: finish the steps and save it again; the newer file counts.)" : "");
    } catch (e) {
      s.className = "h-say bad"; s.textContent = "The file could not be saved: " + e.message;
    }
  }

  // ---------- Start ----------
  async function start(clean) {
    root.innerHTML = '<div style="padding:20px">Opening RStudio…</div>';
    if (!csv) csv = await (await fetch("../../week-04/files/" + FILE)).text();
    R = window.RLab.create({ csv, fileName: FILE, url: URL0, home: "~", lab: 5 });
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
      : "This is RStudio. Lab 5 starts from nothing: click <b>File</b>, then <b>New Project…</b>.");
  }

  // ---------- The screens of the worksheet (?shot=…) ----------
  const PROJ = "lab5_" + SAMPLE_ID;
  const proj = () => { makeProject(PROJ, DESK, true); };
  const script = (lines, caretLine) => { st.script = { name: null, text: lines.join("\n") + "\n", caret: 0, dirty: true };
    if (caretLine !== undefined) st.script.caret = lines.slice(0, caretLine).join("\n").length + (caretLine ? 1 : 0); };
  const runAll = (codes) => codes.forEach((c) => exec(c, "replay"));
  const ID1 = "# Lab 5 · Name: Ahmad Ali · ID: " + SAMPLE_ID;
  const S1 = [ID1, "", "# Task 1: get the file and read it", ...T1];
  const S2 = S1.concat(["", "# Task 2: find the problems", ...T2]);
  const S3 = S2.concat(["", "# Task 3: clean, add Revenue, save the file", ...T3]);
  const SHOTS = {
    "file-menu": { go: () => { st.menu = "file"; }, marks: ['[data-menu="file"]', '[data-act="new-project"]'] },
    "wizard-1": { go: () => { st.dialog = { k: "wiz", page: 1 }; }, marks: ['[data-act="wiz-newdir"]'] },
    "wizard-2": { go: () => { st.dialog = { k: "wiz", page: 2 }; }, marks: ['[data-act="wiz-newproj"]'] },
    "new-script": { go: () => { proj(); st.menu = "file"; st.sub = true; }, marks: ['[data-menu="file"]', '[data-act="sub-newfile"]', '[data-act="new-script"]'] },
    "wizard-3": { go: () => { st.dialog = { k: "wiz", page: 3, name: PROJ, where: "~" }; }, marks: ["#w-name", '[data-act="wiz-browse"]'] },
    "browse": { go: () => { st.dialog = { k: "wiz", page: 3, name: PROJ, where: "~", browse: true, pick: "desktop" }; }, marks: ['[data-pick="desktop"]', '[data-act="browse-ok"]'] },
    "create": { go: () => { st.dialog = { k: "wiz", page: 3, name: PROJ, where: DESK }; }, marks: ["#w-where", '[data-act="wiz-create"]'] },
    "project": { go: () => { proj(); }, marks: ["#pj", ".rs-crumb"] },
    "idline": { go: () => { proj(); script(S1, 0); }, marks: [".rs-hl .cur", '[data-type="t1"]'] },
    "read": { go: () => { proj(); script(S1, 4); st.out = banner(); runAll(T1); }, marks: [".rs-hl .cur", '[data-env="sales"]', '[data-file="' + FILE + '"]'] },
    "problems": { go: () => { proj(); script(S2, 8); runAll(T1); st.out = []; runAll(T2); }, marks: [".rs-hl .cur", "#out"] },
    "clean": { go: () => { proj(); script(S3, 13); runAll(T1); runAll(T2); st.out = []; runAll(T3.slice(0, 2)); }, marks: [".rs-hl .cur", '[data-env="clean"]', "#out"] },
    "revenue": { go: () => { proj(); script(S3, 15); runAll(T1); runAll(T3.slice(0, 2)); st.out = []; runAll(T3.slice(2, 4)); }, marks: [".rs-hl .cur", '[data-env="clean"]', "#out"] },
    "write": { go: () => { proj(); script(S3, 17); runAll(T1); runAll(T3.slice(0, 4)); st.out = []; runAll(T3.slice(4)); }, marks: [".rs-hl .cur", '[data-act="run"]', '[data-file="' + OUT + '"]'] },
    "save": { go: () => { proj(); script(S3, 17); runAll(T1); runAll(T3); st.dialog = { k: "save", name: "lab5" }; }, marks: ["#s-name", '[data-act="save-ok"]'] },
    "saved": { go: () => { proj(); script(S3, 17); runAll(T1); runAll(T3); st.script.name = "lab5.R"; st.script.dirty = false; R.addFile(projDir(), "lab5.R", 720); },
      marks: ['[data-tab="script"]', '[data-file="lab5.R"]', '[data-file="' + OUT + '"]'] },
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
