// R Lab: a simulator of RStudio Desktop on Windows for Big Data Lab 4, with the R of
// r-engine.js (the same answers and the same messages as R 4.6 on the same file).
// When RStudio is not on the lab computers, the student does the whole worksheet here:
// a project, a script, Run, the Console, the Environment, Files, View and Save.
// The student's work stays in this browser (localStorage); Start again empties it.
// ?shot=<name> draws one screen of the worksheet with its orange numbers
// (tools/bq_sim_shots.sh); &poster=1 gives a poster without numbers.
//
// The data: online_retail_2010.csv, 1 row in every 25 of the real file
// (Online Retail II, UCI, CC BY 4.0: 525,461 rows from Dec 2009 to Dec 2010).
(() => {
  const P = new URLSearchParams(location.search);
  const SHOT = P.get("shot"), POSTER = P.has("poster");
  const KEY = "r-lab4";
  const FILE = "online_retail_2010.csv";
  const URL0 = "https://mohanadhamed.github.io/courses/courses/big-data/week-04/files/" + FILE;
  const PROJ = "shop";
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const num = (n) => Number(n).toLocaleString("en-US");
  const norm = (s) => s.replace(/#.*$/gm, "").replace(/\s+/g, "").replace(/'/g, '"');
  const size = (b) => (b >= 1048576 ? (b / 1048576).toFixed(1) + " MB" : b >= 1024 ? (b / 1024).toFixed(1) + " KB" : b + " B");

  // The code of the worksheet.
  const T2 = ["download.file(\"" + URL0 + "\", \"" + FILE + "\")", "sales <- read.csv(\"" + FILE + "\")", "nrow(sales)", "head(sales)"];
  const T3 = ["returns <- subset(sales, Quantity < 0)", "nrow(returns)"];
  const TX = ["germany <- subset(sales, Country == \"Germany\")", "View(germany)"];
  const TYPE = { t2: ["# Task 2: get the file and read it", ...T2], t3: ["# Task 3: the returns", ...T3], tx: ["# Finished early? Germany", ...TX] };
  // Try a change: typed into the Console; what each one shows.
  const CHANGES = [
    { id: "Nrow", label: "A big letter: Nrow(sales)", code: "Nrow(sales)",
      say: "R sees big and small letters as different: <b>Nrow</b> is not <b>nrow</b>. <b>could not find function</b> = there is no function with this name." },
    { id: "sale", label: "A name spelled wrong: nrow(sale)", code: "nrow(sale)",
      say: "<b>object 'sale' not found</b>: nothing in the Environment has this name. Look at the Environment: <b>sales</b>." },
    { id: "noquote", label: "Forget the quotes", code: "read.csv(" + FILE + ")",
      say: "Without quotes, R thinks the file name is the name of an object. A file name is text: it goes between quotes <b>\"…\"</b>." },
    { id: "badfile", label: "A file name spelled wrong", code: "read.csv(\"online_retail.csv\")",
      say: "<b>cannot open file</b>: there is no file with this name in the project folder. Look at <b>Files</b> and copy the name exactly." },
    { id: "head10", label: "10 rows: head(sales, 10)", code: "head(sales, 10)",
      say: "A second number in <b>head()</b> says how many rows: 10 instead of 6." },
    { id: "tail", label: "The last rows: tail(sales)", code: "tail(sales)",
      say: "<b>tail()</b> shows the last 6 rows: the sales of December 2010. Look at the row numbers on the left." },
    { id: "france", label: "Only France", code: "nrow(subset(sales, Country == \"France\"))",
      say: "<b>Country == \"France\"</b>: only the rows of France. <b>nrow()</b> around <b>subset()</b> counts them at once." },
    { id: "oneeq", label: "One = instead of ==", code: "nrow(subset(sales, Country = \"Germany\"))",
      say: "With one <b>=</b>, subset() does not filter: all 21,019 rows, and a warning. To compare, R needs two equal signs: <b>==</b>." },
    { id: "and", label: "Two conditions (&)", code: "nrow(subset(sales, Country == \"France\" & Quantity < 0))",
      say: "<b>&amp;</b> means AND: both must be true. The returns of France only." },
    { id: "bracket", label: "A missing bracket", code: "nrow(sales",
      say: "The Console shows <b>+</b>: R waits for the end of the command. Type <b>)</b> and press <b>Enter</b>, or press <b>Esc</b> to stop." },
  ];

  let R, csv, st;
  const banner = () => [
    { k: "bn", t: "R version 4.6.2 (2026-10-29 ucrt) -- \"Diversified Portfolio\"\nCopyright (C) 2026 The R Foundation for Statistical Computing\nPlatform: x86_64-w64-mingw32/x64\n\nR is free software and comes with ABSOLUTELY NO WARRANTY.\nYou are welcome to redistribute it under certain conditions.\nType 'license()' or 'licence()' for distribution details.\n\nR is a collaborative project with many contributors.\nType 'contributors()' for more information and\n'citation()' on how to cite R or R packages in publications.\n\nType 'demo()' for some demos, 'help()' for on-line help, or\n'help.start()' for an HTML browser interface to help.\nType 'q()' to quit R.\n" }];
  const fresh = () => ({ project: null, script: null, tab: "script", views: [], menu: null, dialog: null, out: banner(), more: "", hist: [], hi: -1,
    done: [], tries: [], log: [], tryOpen: false });
  const done = (k) => st.done.includes(k);
  const mark = (k) => { if (!done(k)) st.done.push(k); };
  const isDf = (n, rows) => { const v = R && R.get(n); return !!(v && v.t === "df" && v.nrow === rows); };
  const home = () => (st.project ? "~/" + st.project : "~");

  // ---------- The steps of the worksheet ----------
  const step = (task, title, detail, shots) => '<span class="b-task">' + task + "</span> <b>" + title + '</b><span class="b-detail">(' + detail + ")</span>" +
    (shots ? '<details class="b-show"><summary>Show me</summary>' + shots.map((f) => '<img src="../images/' + f + '" alt="The screen of this step" loading="lazy">').join("") + "</details>" : "");
  const MISSIONS = [
    [step("Task 1", "Create the project shop",
      "Click <b>File</b>, then <b>New Project…</b>. Click <b>New Directory</b>, then <b>New Project</b>. Type <b>shop</b> in <b>Directory name</b>, then click <b>Create Project</b>.",
      ["r4-file-menu.png", "r4-wizard-1.png", "r4-wizard-2.png", "r4-wizard-3.png"]), () => st.project === PROJ],
    [step("Task 1", "Open a new R script",
      "Click <b>File</b>, then <b>New File</b>, then <b>R Script</b>. The script opens at the top left: you type your code there.", ["r4-new-script.png"]),
      () => !!st.script],
    [step("Task 2", "Get the file: download.file",
      "In the script, type the line <code>download.file(…)</code> of Task 2, or click <b>Type for me: Task 2</b>. Click in the line, then click <b>Run</b> (or <b>Ctrl + Enter</b>). The file appears in <b>Files</b>.",
      ["r4-download.png"]), () => !!(R && R.hasFile("~/" + PROJ, FILE))],
    [step("Task 2", "Read it: sales <- read.csv(…)",
      "The cursor is now in the next line: click <b>Run</b>. In the <b>Environment</b>: <b>sales</b>, 21019 obs. of 8 variables.", ["r4-read.png"]),
      () => isDf("sales", 21019)],
    [step("Task 2", "Count the rows, see the first rows",
      "Run <code>nrow(sales)</code>: <b>[1] 21019</b>. Run <code>head(sales)</code>: the first 6 rows, in the <b>Console</b>.", ["r4-look.png"]),
      () => done("nrow-sales") && done("head-sales")],
    [step("Task 3", "Keep the returns: subset",
      "Type <code>returns &lt;- subset(sales, Quantity &lt; 0)</code>, or click <b>Type for me: Task 3</b>, and <b>Run</b> it. In the <b>Environment</b>: <b>returns</b>, 514 obs.",
      ["r4-subset.png"]), () => isDf("returns", 514)],
    [step("Task 3", "Count the returns",
      "Run <code>nrow(returns)</code>: <b>[1] 514</b>, the same answer as BigQuery in Lab 2."), () => done("nrow-returns")],
    [step("Task 3", "Save the script as lab4",
      "Click <b>File</b>, then <b>Save</b> (or <b>Ctrl + S</b>). Type <b>lab4</b> in <b>File name</b>, then click <b>Save</b>. <b>lab4.R</b> appears in <b>Files</b>.",
      ["r4-save.png", "r4-saved.png"]), () => !!(st.script && st.script.name === "lab4.R" && R && R.hasFile("~/" + PROJ, "lab4.R"))],
    [step("Task 3", "Try two changes",
      "Under the simulator, open <b>Try a change: what happens if…?</b>. Click a change: it is typed in the Console. Press <b>Enter</b> and read the answer. Then another one."),
      () => st.tries.length >= 2],
    [step("Finished early?", "Germany: two equal signs ==",
      "Click <b>Type for me: Finished early?</b> and <b>Run</b> the two lines. <b>germany</b>: 333 obs., as in Lab 3. <code>View(germany)</code> opens the table in a tab."),
      () => isDf("germany", 333) && done("view-germany"), "extra"],
  ];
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
  }
  function say(t, bad) {
    const m = $("#msg"); if (!m) return;
    const end = !bad && allDone();
    m.innerHTML = t + (end ? "<br><b>All done: show your teacher.</b>" : "");
    m.className = "message" + (bad ? " bad" : end ? " good" : "");
  }

  // ---------- Remember the work ----------
  function save() {
    if (SHOT) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ log: st.log, done: st.done, tries: st.tries, project: st.project,
        script: st.script ? { name: st.script.name, text: st.script.text } : null }));
    } catch (e) { /* no storage: fine */ }
  }
  function replay(saved) {
    for (const x of saved.log || []) {
      if (x.a === "proj") makeProject(x.name, true);
      if (x.a === "run") R.run(x.code, { width: 80 });
      if (x.a === "save") R.addFile(x.dir, x.name, x.size);
    }
    st.log = saved.log || []; st.done = saved.done || []; st.tries = saved.tries || [];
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
        '<div class="rs-help"><span>Type for me:</span><button type="button" data-type="t2">Task 2</button><button type="button" data-type="t3">Task 3</button><button type="button" data-type="tx">Finished early?</button></div>' +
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
      ta.addEventListener("input", () => { st.script.text = ta.value; if (!st.script.dirty) { st.script.dirty = true; drawTabsOnly(); } paintCode(); save(); });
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
      return v === null ? '<td class="na">NA</td>' : '<td class="' + (c.t === "num" ? "num" : "") + '">' + esc(v) + "</td>";
    }).join("") + "</tr>";
    return '<div class="rs-bar"><span class="muted">&#8592; &#8594;</span><span class="lnk">&#9776; Filter</span><span class="grow"></span><span class="muted">&#128269;</span></div>' +
      '<div class="rs-dv"><table class="rs-dt">' + head + rows + "</table></div>" +
      '<div class="rs-dfoot">Showing 1 to ' + n + " of " + num(df.nrow) + " entries, " + df.names.length + " total columns</div>";
  }
  function drawConsole() {
    const c = $("#con");
    const keep = c.querySelector(".rs-prompt input");
    const val = keep ? keep.value : "", had = keep && document.activeElement === keep;
    c.innerHTML = '<div class="rs-tabs"><button type="button" class="rs-tab on">Console</button><button type="button" class="rs-tab" data-act="x">Terminal</button><button type="button" class="rs-tab" data-act="x">Background Jobs</button></div>' +
      '<div class="rs-cbar"><span class="rv">R</span> R 4.6.2 &#183; ' + esc(home()) + "/</div>" +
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
    const kids = st.project ? [] : [[PROJ, null, "d"]].filter(() => R && R.files("~/" + PROJ).length);
    const icon = (n, d) => (d ? "d" : /\.Rproj$/.test(n) ? "p" : /\.R$/.test(n) ? "r" : "");
    const when = (d) => d ? d.toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" }) : "";
    $("#files").innerHTML = '<div class="rs-tabs"><button type="button" class="rs-tab on">Files</button><button type="button" class="rs-tab" data-act="x">Plots</button>' +
      '<button type="button" class="rs-tab" data-act="x">Packages</button><button type="button" class="rs-tab" data-act="x">Help</button><button type="button" class="rs-tab" data-act="x">Viewer</button><button type="button" class="rs-tab" data-act="x">Presentation</button></div>' +
      '<div class="rs-bar"><span class="lnk" data-act="x">&#128193;+ New Folder</span><span class="lnk" data-act="x">&#128462;+ New Blank File &#9662;</span><span class="lnk" data-act="x">&#10006; Delete</span><span class="lnk" data-act="x">Rename</span><span class="lnk" data-act="x">&#9881; More &#9662;</span></div>' +
      '<div class="rs-crumb">&#8962; Home' + (st.project ? ' <span>&#8250;</span> ' + esc(st.project) : "") + "</div>" +
      '<div class="rs-list"><table class="rs-ft"><tr><th>&#9650; Name</th><th>Size</th><th>Modified</th></tr>' +
      (st.project ? '<tr><td class="nm">&#11169; ..</td><td></td><td></td></tr>' : "") +
      kids.map(([n]) => '<tr data-file="' + n + '"><td class="nm"><span class="ficon d"></span>' + n + "</td><td></td><td></td></tr>").join("") +
      files.sort((a, b) => a.name.localeCompare(b.name)).map((f) => '<tr data-file="' + esc(f.name) + '"><td class="nm"><span class="ficon ' + icon(f.name) + '"></span>' + esc(f.name) +
        "</td><td>" + size(f.size) + "</td><td>" + when(f.when) + "</td></tr>").join("") + "</table>" +
      (!files.length && !kids.length && !st.project ? '<div class="rs-nothing">Your Documents folder. Make a project first: File &#8250; New Project…</div>' : "") + "</div>";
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
          '<label class="rs-fld"><span>Create project as subdirectory of:</span><span class="row2"><input value="~" disabled><button type="button" class="btn" data-act="x">Browse...</button></span></label>' +
          '<label class="rs-chk"><input type="checkbox" disabled> Use renv with this project</label>' + (d.err ? '<div class="rs-err">' + esc(d.err) + "</div>" : "");
        foot = '<button type="button" class="btn" data-act="wiz-back">Back</button><span class="r"><label class="rs-chk" style="margin:0"><input type="checkbox" disabled> Open in new session</label>' +
          '<button type="button" class="btn pr" data-act="wiz-create">Create Project</button><button type="button" class="btn" data-act="wiz-cancel">Cancel</button></span>';
      }
      h += '<div class="rs-dim"><div class="rs-dlg"><h4>New Project Wizard<span>&#10005;</span></h4><div class="bd">' + body + '</div><div class="ft">' + foot + "</div></div></div>";
    }
    if (d && d.k === "save") {
      const files = R.files(home());
      h += '<div class="rs-dim"><div class="rs-dlg win-dlg"><h4>Save File - Untitled1<span>&#10005;</span></h4><div class="bd">' +
        '<div class="path">&#128193; This PC &#8250; Documents' + (st.project ? " &#8250; " + esc(st.project) : "") + "</div>" +
        '<table class="rs-ft"><tr><th>Name</th><th>Size</th></tr>' + (files.length ? files.map((f) => "<tr><td>" + esc(f.name) + "</td><td>" + size(f.size) + "</td></tr>").join("") : '<tr><td colspan="2" class="rs-nothing">This folder is empty.</td></tr>') + "</table>" +
        '<div class="grid2"><span>File name:</span><input id="s-name" value="' + esc(d.name || "") + '" autocomplete="off"><span>Save as type:</span><select disabled><option>R Script (*.R)</option></select></div>' +
        (d.err ? '<div class="rs-err">' + esc(d.err) + "</div>" : "") +
        '</div><div class="ft"><span></span><span class="r"><button type="button" class="btn pr" data-act="save-ok">Save</button><button type="button" class="btn" data-act="save-cancel">Cancel</button></span></div></div></div>';
    }
    ov.innerHTML = h;
    const wn = $("#w-name"), sn = $("#s-name");
    if (wn) { wn.addEventListener("input", () => { d.name = wn.value; }); wn.addEventListener("keydown", (e) => { if (e.key === "Enter") act("wiz-create"); }); if (!SHOT) wn.focus(); }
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
      if (r.view.value.t !== "df") st.out.push({ k: "note", t: "View() shows a table: for example View(sales)." });
      else { if (!st.views.includes(name)) st.views.push(name); st.tab = "view:" + name; if (name === "germany") mark("view-germany"); }
    }
    // What the student did: the steps that it ticks.
    (r.results || []).forEach((x) => {
      if (!x.ok) return;
      const s = norm(x.src), v = x.value;
      if (/^nrow\(sales\)$/.test(s) && v.v && v.v[0] === 21019) mark("nrow-sales");
      if (/^head\(sales(,(n=)?\d+)?\)$/.test(s)) mark("head-sales");
      if (/^nrow\(returns\)$/.test(s) && v.v && v.v[0] === 514) mark("nrow-returns");
    });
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
      if (/could not find function/.test(t)) hint = "There is no function with this name. Check the spelling and the small letters: <b>nrow</b>, not <b>Nrow</b>.";
      else if (/object '.*' not found/.test(t)) hint = "R knows nothing with this name. Check the letters (R sees <b>Sales</b> and <b>sales</b> as different), the quotes around a text, and the order: run the line that makes it first.";
      else if (/cannot open/.test(t) && /download\.file/.test(code)) hint = "R cannot get this address. Copy the address of Task 2 exactly, between quotes.";
      else if (/cannot open/.test(t)) hint = "R cannot find this file in your project folder. Run <b>download.file</b> first, and write the name exactly: <b>" + FILE + "</b>.";
      else if (/unexpected input/.test(t)) hint = "A strange sign, often the curly quotes “ ” of a PDF or a word processor. Type the quotes again on the keyboard: <b>\"</b>.";
      else if (/unexpected/.test(t)) hint = "Something is missing or extra: a bracket <b>( )</b>, a comma <b>,</b> or a quote <b>\"</b>.";
      else if (/missing, with no default/.test(t)) hint = "A part inside the brackets is missing: look at the line of the worksheet again.";
      return say("A red message: read it. " + hint, true);
    }
    if (r.lines.some((l) => l.k === "note") && !r.events.length) return say("The grey line under the answer is a note of the R Lab, not of R.");
    const s = norm(code);
    if (r.events.some((e) => e.file === FILE)) return say("The file is in your project folder: see <b>Files</b>, " + size(1855455) + ". Next: read it into R with <b>read.csv</b>.");
    if (r.events.some((e) => e.assign === "sales") && isDf("sales", 21019))
      return say("<b>sales</b> is a <b>data frame</b>: a table in R. See the <b>Environment</b>: 21019 obs. (rows) of 8 variables (columns). Next: <b>nrow(sales)</b>.");
    if (r.events.some((e) => e.assign === "returns") && isDf("returns", 514)) return say("<b>returns</b> keeps only the rows where <b>Quantity &lt; 0</b>: 514 obs. in the Environment. Next: <b>nrow(returns)</b>.");
    if (r.events.some((e) => e.assign === "germany") && isDf("germany", 333)) return say("<b>germany</b>: 333 obs., the same rows as the filter of Lab 3. Now <b>View(germany)</b>.");
    if (/^nrow\(sales\)$/.test(s)) return say("<b>[1] 21019</b>: the table has 21,019 rows. <b>[1]</b> means: the first value of the answer. Next: <b>head(sales)</b>.");
    if (/^head\(sales/.test(s)) return say("The first rows. <b>Customer ID</b> became <b>Customer.ID</b>: a name in R has no spaces. A negative Quantity is a return.");
    if (/^nrow\(returns\)$/.test(s)) return say("<b>514 returns</b>: the same answer as BigQuery in Lab 2. Now save your script: <b>File</b>, <b>Save</b>.");
    if (r.view) return say("<b>View()</b> opens the table in a tab, like a spreadsheet. Its × closes it.");
    return say(r.lines.length ? "Done: the answer is in the Console." : "Done. Nothing to print: the answer is stored (see the Environment).");
  }
  function runConsole(code) {
    if (!R) return;
    if (!code.trim() && !st.more) { st.out.push({ k: "in", t: "> " }); drawConsole(); return; }
    const r = exec(code, "console");
    explain(r, st.more ? st.more : code);
    save(); drawSource(); drawConsole(); drawEnv(); drawFiles(); steps();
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
      // An empty line or a comment: go down to the next line of code, as RStudio does.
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
  function makeProject(name, quiet) {
    st.project = name;
    R.mkdir("~/" + name);
    if (!R.hasFile("~/" + name, name + ".Rproj")) R.addFile("~/" + name, name + ".Rproj", 205);
    R.cd("~/" + name);
    R.clearEnv();
    st.views = []; if (st.tab !== "script") st.tab = "script";
    if (!quiet) st.out = banner();
  }
  function act(a, el) {
    if (a === "x") { st.menu = null; st.sub = false; drawTop(); drawOverlay(); return say("Not in this lab.", true); }
    if (a === "plus") { st.menu = st.menu === "newfile" ? null : "newfile"; st.sub = false; drawTop(); drawOverlay(); return say("Click <b>R Script</b>."); }
    if (a === "open") return say("Not in this lab.", true);
    if (a === "sub-newfile") { st.sub = true; drawOverlay(); return say("Click <b>R Script</b>."); }
    if (a === "new-script") {
      st.menu = null; st.sub = false;
      if (st.script) { st.tab = "script"; draw(); return say("Your script is already open, at the top left."); }
      st.script = { name: null, text: "", caret: 0, dirty: false }; st.tab = "script"; st.log.push({ a: "script" }); save(); draw();
      const ta = $(".rs-ta", root); if (ta) ta.focus();
      return say("A new script, <b>Untitled1</b>, at the top left: four panes now. Type the lines of Task 2, or click <b>Type for me: Task 2</b>.");
    }
    if (a === "new-project") { st.menu = null; st.sub = false; st.dialog = { k: "wiz", page: 1, name: "" }; drawTop(); drawOverlay(); return say("Click <b>New Directory</b>."); }
    if (a === "wiz-newdir") { st.dialog.page = 2; drawOverlay(); return say("Click <b>New Project</b>."); }
    if (a === "wiz-newproj") { st.dialog.page = 3; drawOverlay(); return say("Type <b>shop</b> in <b>Directory name</b>, then click <b>Create Project</b>."); }
    if (a === "wiz-back") { st.dialog.page--; st.dialog.err = ""; drawOverlay(); return; }
    if (a === "wiz-cancel") { st.dialog = null; drawOverlay(); return say("Cancelled."); }
    if (a === "wiz-create") {
      const name = (st.dialog.name || "").trim();
      if (!name) { st.dialog.err = "Please enter a name for the new directory."; drawOverlay(); return say("Type <b>shop</b> in <b>Directory name</b>.", true); }
      if (/[\\/:*?"<>|]/.test(name)) { st.dialog.err = "The directory name is not valid."; drawOverlay(); return say("A folder name has no \\ / : * ? \" &lt; &gt; |. Type <b>shop</b>.", true); }
      st.dialog = null;
      makeProject(name);
      st.log.push({ a: "proj", name }); save(); draw();
      return say("RStudio opens the project <b>" + esc(name) + "</b>: a new R session (see the Console), and the folder <b>" + esc(name) + "</b> in <b>Files</b>, with <b>" + esc(name) + ".Rproj</b>." +
        (name !== PROJ ? " (The worksheet uses <b>shop</b>: make the project again with this name.)" : " Next: <b>File</b>, <b>New File</b>, <b>R Script</b>."), name !== PROJ);
    }
    if (a === "save") {
      st.menu = null; st.sub = false;
      if (!st.script) { drawTop(); drawOverlay(); return say("There is no script to save: <b>File</b>, <b>New File</b>, <b>R Script</b>.", true); }
      if (st.script.name) {
        R.addFile(home(), st.script.name, new Blob([st.script.text]).size);
        st.log.push({ a: "save", dir: home(), name: st.script.name, size: new Blob([st.script.text]).size });
        st.script.dirty = false; save(); draw(); return say("Saved: <b>" + esc(st.script.name) + "</b>.");
      }
      st.dialog = { k: "save", name: "" }; drawTop(); drawOverlay(); return say("Type <b>lab4</b> in <b>File name</b>, then click <b>Save</b>.");
    }
    if (a === "save-cancel") { st.dialog = null; drawOverlay(); return say("Not saved: the script still has no name."); }
    if (a === "save-ok") {
      let name = (st.dialog.name || "").trim();
      if (!name) { st.dialog.err = "Type a file name."; drawOverlay(); return say("Type <b>lab4</b> in <b>File name</b>.", true); }
      if (!/\.[A-Za-z]+$/.test(name)) name += ".R";
      st.dialog = null;
      st.script.name = name; st.script.dirty = false;
      const sz = new Blob([st.script.text]).size;
      R.addFile(home(), name, sz);
      st.log.push({ a: "save", dir: home(), name, size: sz }); save(); draw();
      return say("Saved as <b>" + esc(name) + "</b>: see the tab and <b>Files</b>. RStudio adds <b>.R</b>, the ending of an R script." +
        (!st.project ? " (Make the project <b>shop</b> first: then the script is saved in it.)" : name !== "lab4.R" ? " (The worksheet uses <b>lab4</b>.)" : ""), !st.project || name !== "lab4.R");
    }
    if (a === "run") return runScript();
  }
  root.addEventListener("click", (e) => {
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
    if (t.dataset.act) return act(t.dataset.act, t);
    if (t.dataset.type) {
      if (!st.script) return say("Open a script first: <b>File</b>, <b>New File</b>, <b>R Script</b>.", true);
      const ta = $(".rs-ta", root);
      const add = TYPE[t.dataset.type].join("\n");
      const text = ta.value.replace(/\s+$/, "");
      ta.value = (text ? text + "\n\n" : "") + add + "\n";
      const first = ta.value.length - add.length - 1 + TYPE[t.dataset.type][0].length + 1;
      st.script.text = ta.value; st.script.caret = first; st.script.dirty = true;
      drawTabsOnly(); ta.focus(); ta.setSelectionRange(first, first); paintCode(); save();
      return say("Typed. The cursor is in the first line of code (the line with <b>#</b> is a comment: R skips it). Click <b>Run</b> for each line, one after the other.");
    }
    if (t.dataset.tab) {
      if (e.target.closest(".x") && t.dataset.tab === "script") return say("Keep the script open: it holds your code.");
      st.tab = t.dataset.tab; drawSource(); return;
    }
    if (t.dataset.env) {
      const v = R.get(t.dataset.env);
      if (v && v.t === "df") { runConsole("View(" + t.dataset.env + ")"); }
      return;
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
      if (!isDf("sales", 21019) && c.id !== "badfile") return say("First read the file into <b>sales</b> (Task 2): the changes use it.", true);
      const inp = $("#con input"); inp.value = c.code; inp.focus();
      b.classList.add("tried");
      say("The change is typed in the <b>Console</b>. What do you expect? Press <b>Enter</b> and see.");
    });
  }
  const reset = $("#reset");
  if (reset) reset.addEventListener("click", () => { try { localStorage.removeItem(KEY); } catch (e) { /* fine */ } start(true); });

  // ---------- Start ----------
  async function start(clean) {
    root.innerHTML = '<div style="padding:20px">Opening RStudio…</div>';
    if (!csv) csv = await (await fetch("../files/" + FILE)).text();
    R = window.RLab.create({ csv, fileName: FILE, url: URL0, home: "~" });
    st = fresh();
    build();
    if (!clean && !SHOT) {
      try { const saved = JSON.parse(localStorage.getItem(KEY) || "null"); if (saved) replay(saved); } catch (e) { /* start empty */ }
    }
    if (st.project) { st.out = banner(); }
    draw();
    if (SHOT) return shot(SHOT);
    say(st.log.length ? "Welcome back: your project, your script and your data are still here (in this browser). <b>Start again</b> empties everything."
      : "This is RStudio. Start with Task 1: click <b>File</b>, then <b>New Project…</b>.");
  }

  // ---------- The screens of the worksheet (?shot=…) ----------
  const proj = () => { makeProject(PROJ, true); };
  const script = (lines, caretLine) => { st.script = { name: null, text: lines.join("\n") + "\n", caret: 0, dirty: true };
    if (caretLine !== undefined) st.script.caret = lines.slice(0, caretLine).join("\n").length + (caretLine ? 1 : 0); };
  const runAll = (codes) => codes.forEach((c) => exec(c, "replay"));
  const SCRIPT2 = TYPE.t2, SCRIPT3 = TYPE.t2.concat([""], TYPE.t3);
  const SHOTS = {
    "file-menu": { go: () => { st.menu = "file"; }, marks: ['[data-menu="file"]', '[data-act="new-project"]'] },
    "wizard-1": { go: () => { st.dialog = { k: "wiz", page: 1 }; }, marks: ['[data-act="wiz-newdir"]'] },
    "wizard-2": { go: () => { st.dialog = { k: "wiz", page: 2 }; }, marks: ['[data-act="wiz-newproj"]'] },
    "wizard-3": { go: () => { st.dialog = { k: "wiz", page: 3, name: PROJ }; }, marks: ["#w-name", '[data-act="wiz-create"]'] },
    "new-script": { go: () => { proj(); st.menu = "file"; st.sub = true; }, marks: ['[data-menu="file"]', '[data-act="sub-newfile"]', '[data-act="new-script"]'] },
    "panes": { go: () => { proj(); script(SCRIPT2, 4); st.out = banner(); runAll(T2.slice(0, 3)); }, marks: ["#src", "#con", "#env", "#files"], pane: true },
    "download": { go: () => { proj(); script(SCRIPT2, 1); st.out = banner(); runAll(T2.slice(0, 1)); },
      marks: [".rs-hl .cur", '[data-act="run"]', '[data-file="' + FILE + '"]'] },
    "read": { go: () => { proj(); script(SCRIPT2, 2); st.out = []; runAll(T2.slice(0, 2)); },
      marks: [".rs-hl .cur", '[data-act="run"]', '[data-env="sales"]'] },
    "look": { go: () => { proj(); script(SCRIPT2, 4); runAll(T2.slice(0, 2)); st.out = []; runAll(T2.slice(2)); }, marks: ["#out"], top: true },
    "subset": { go: () => { proj(); script(SCRIPT3, 7); runAll(T2.slice(0, 2)); st.out = []; runAll(T3); }, marks: [".rs-hl .cur", '[data-env="returns"]', "#out"] },
    "save": { go: () => { proj(); script(SCRIPT3, 7); runAll(T2.slice(0, 2)); runAll(T3); st.dialog = { k: "save", name: "lab4" }; }, marks: ["#s-name", '[data-act="save-ok"]'] },
    "saved": { go: () => { proj(); script(SCRIPT3, 7); runAll(T2.slice(0, 2)); runAll(T3); st.script.name = "lab4.R"; st.script.dirty = false; R.addFile("~/" + PROJ, "lab4.R", 260); },
      marks: ['[data-tab="script"]', '[data-file="lab4.R"]'] },
    "view": { go: () => { proj(); script(SCRIPT3.concat([""], TYPE.tx), 10); runAll(T2.slice(0, 2)); runAll(TX); st.out = []; }, marks: ['[data-tab="view:germany"]'] },
  };
  let shotList = [];
  function shot(name) {
    const s = SHOTS[name]; if (!s) return;
    s.go(); shotList = s.marks; draw();
    document.body.classList.add("shot");
    setTimeout(() => { const o = $("#out"); if (o) o.scrollTop = s.top ? 0 : o.scrollHeight; document.documentElement.dataset.ready = "1"; }, 50);
  }
  function shotMarks() {
    if (POSTER || !shotList.length) return;
    root.querySelectorAll(".rs-mk").forEach((x) => x.remove());
    shotList.forEach((sel, i) => {
      const el = $(sel, root); if (!el) return;
      const b = document.createElement("span"); b.className = "rs-mk"; b.textContent = i + 1;
      const host = el.tagName === "TR" ? el.firstElementChild : /^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName) ? el.parentElement : el;
      host.classList.add("rs-mkhost"); if (host.getBoundingClientRect().width > 220) host.classList.add("rs-mkwide"); host.appendChild(b);
    });
  }
  start().catch((e) => { root.innerHTML = '<div style="padding:20px;color:#c5060b">The simulator could not start: ' + esc(e.message) + ". Reload the page.</div>"; });
})();
