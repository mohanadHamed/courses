// R Lab 7: the simulator of RStudio Desktop on Windows (the look of Lab 4, rlab.css)
// for Big Data Lab 7, "Will the customer buy again?", with the R of ../../week-04/sims/r-engine.js
// (the same answers and messages as real R on the same file; rpart comes with R).
//
// The worksheet is for the real RStudio; this simulator is the way out when RStudio has a
// problem on a computer, the practice at home, and the source of the worksheet's pictures.
//
// New in Lab 7: library(rpart), a decision tree in the Plots pane (plot and text, drawn as
// the package draws it), predict, table. Hand in: the script and the picture of the tree
// (tree.png), or the Excel report.
//
// ?shot=<name> draws one screen of the worksheet with its orange numbers
// (tools/bq_sim_shots.sh); &poster=1 gives a poster without numbers.
(() => {
  const P = new URLSearchParams(location.search);
  const SHOT = P.get("shot"), POSTER = P.has("poster");
  const KEY = "r-lab7";
  const FILE = "customers.csv";
  const URL0 = "https://mohanadhamed.github.io/courses/courses/big-data/week-07/files/" + FILE;
  const DESK = "C:/Users/student/Desktop";
  const IMG1 = "tree.png";
  const SAMPLE_ID = "20231234";
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const num = (n) => Number(n).toLocaleString("en-US");
  const norm = (s) => s.replace(/#.*$/gm, "").replace(/\s+/g, "").replace(/'/g, '"');
  const size = (b) => (b >= 1048576 ? (b / 1048576).toFixed(1) + " MB" : b >= 1024 ? (b / 1024).toFixed(1) + " KB" : b + " B");
  // The answers of the lab (real R on the file: courses/big-data/NOTES.md).
  const ANS = { rows: 2623, train: 2000, test: 623, right: 409, acc: 0.6565008, yes: 1428 };

  // The code of the worksheet.
  const T1 = ["download.file(\"" + URL0 + "\", \"" + FILE + "\")", "customers <- read.csv(\"" + FILE + "\")", "table(customers$BuyAgain)",
    "train <- head(customers, 2000)", "test <- tail(customers, 623)"];
  const T2 = ["library(rpart)", "tree <- rpart(BuyAgain ~ Orders + Days + Revenue, data = train)",
    "plot(tree, uniform = TRUE, margin = 0.1, main = \"Will the customer buy again?\")", "text(tree)"];
  const T3 = ["guess <- predict(tree, test, type = \"class\")", "real <- test$BuyAgain", "table(guess, real)", "mean(guess == real)"];
  const TX = ["new <- data.frame(Orders = 1, Days = 200, Revenue = 50)", "predict(tree, new, type = \"class\")"];
  const A1 = "# First question: ...", A2 = "# Accuracy: ...";
  const idLine = () => "# Lab 7 · Name: your name · ID: " + (projId() || "your ID");
  const TYPE = { t1: () => [idLine(), "", "# Task 1: get the data ready", ...T1], t2: () => ["# Task 2: train the tree", ...T2, A1],
    t3: () => ["# Task 3: test the tree", ...T3, A2], tx: () => ["# Finished early? A new customer", ...TX] };
  // Try a change: typed into the Console; what each one shows.
  const CHANGES = [
    { id: "head", label: "Look at the customers", code: "head(customers)",
      say: "One row for each customer. <b>Orders</b>: how many orders. <b>Revenue</b>: the money (£). <b>Days</b>: the days since the last order. <b>BuyAgain</b>: did the customer come back after 1 September?" },
    { id: "always", label: "What if we always say yes?", code: "mean(real == \"yes\")",
      say: "A lazy guess, <b>always yes</b>, is right for 57% of the test customers. The tree is right for 66%: it learned something. Always compare a model with the lazy guess." },
    { id: "ontrain", label: "Test on the old customers", code: "mean(predict(tree, train, type = \"class\") == train$BuyAgain)",
      say: "On the customers that it <b>learned from</b>, the tree looks a little better (67%). That is like an exam with the questions of the homework: only <b>new</b> customers give a fair test." },
    { id: "counts", label: "How many customers in each leaf?", code: "text(tree, use.n = TRUE)", needs: "plot",
      say: "Under each answer: <b>no/yes</b>. In the leaf on the right, 125 customers did not come back and 473 did. (The new words are written over the old ones: run the line <b>plot</b> first for a clean picture.)" },
    { id: "print", label: "The tree in words", code: "tree",
      say: "The same tree as text, one line for each box: the question, how many customers, how many are wrong, the answer. A star * is a leaf." },
    { id: "chance", label: "How sure is the tree?", code: "head(predict(tree, test))",
      say: "Without <b>type = \"class\"</b>, predict gives the <b>chance</b> of no and of yes. 0.79 for yes: 79 of 100 customers like this one came back." },
    { id: "one", label: "Only Revenue", code: "rpart(BuyAgain ~ Revenue, data = train)",
      say: "Another formula, another tree. With Revenue alone the tree makes more mistakes: 754 wrong here, 665 with the three columns. How <b>often</b> a customer buys says more than how <b>much</b>." },
    { id: "nolib", label: "Rpart with a capital R", code: "Rpart(BuyAgain ~ Orders, data = train)",
      say: "<b>could not find function \"Rpart\"</b>: a wrong letter. You see the same message for <b>rpart</b> when you forget <b>library(rpart)</b>." },
    { id: "column", label: "A wrong column name", code: "rpart(BuyAgain ~ Order, data = train)",
      say: "<b>object 'Order' not found</b>: the column is <b>Orders</b>. The names in the formula are the names of the table, letter by letter." },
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
  const projId = () => { const m = st && st.project && /^lab7_(.+)$/i.exec(st.project); return m ? m[1] : ""; };
  const okProject = () => !!st.project && /^lab7_[0-9]{5,}$/i.test(st.project) && st.where === DESK;
  const firstLine = () => (st.script ? (st.script.text.split("\n").find((l) => l.trim()) || "") : "");
  const okIdLine = () => { const l = firstLine(); return /^\s*#/.test(l) && /\d{5,}/.test(l) && /[A-Za-z\u0600-\u06FF]{2,}/.test(l.replace(/Lab|Name|ID/g, "")) && !/your name|your ID/i.test(l); };
  const dataOk = () => isDf("customers", ANS.rows);
  const splitOk = () => { const a = R && R.get("train"), b = R && R.get("test"); return isDf("train", ANS.train) && isDf("test", ANS.test) && a.rn[0] === "1" && b.rn[0] === "2001"; };
  const goodTree = (t) => !!(t && t.t === "tree" && t.nodes.length === 7 && t.nodes[0].n === ANS.train && t.nodes[0].split.name === "Orders" && t.nodes[0].split.cut === 2.5);
  const treeOk = () => goodTree(R && R.get("tree"));
  const isTree = (p) => !!(p && goodTree(p.tree)), written = (p) => isTree(p) && !!p.words;   // plot(tree); text(tree) too
  const drawn = () => st.plots.some(written);
  const imgOk = () => written(st.images[IMG1]) && R.hasFile(projDir(), IMG1);
  const guessOk = () => { const g = R && R.get("guess"), r = R && R.get("real"); return !!(g && g.t === "fac" && g.v.length === ANS.test && r && r.t === "chr" && r.v.length === ANS.test && g.v.filter((x, i) => x === r.v[i]).length === ANS.right); };
  const scr = () => (st.script ? st.script.text : "");
  const ans1 = () => { const m = /#\s*First question:\s*(.*)$/im.exec(scr()); return m ? m[1].trim() : ""; };
  const ans2 = () => { const m = /#\s*Accuracy:\s*(.*)$/im.exec(scr()); return m ? m[1].trim() : ""; };
  const ans1Ok = () => /orders/i.test(ans1());
  const ans2Ok = () => /\b6[56]([.,]\d+)?\s*%?|0?[.,]6[56]/.test(ans2());
  const scriptOk = () => { if (!st.script || st.script.name !== "lab7.R" || !(R && R.hasFile(projDir(), "lab7.R"))) return false;
    const t = norm(st.savedText || ""); return /rpart\(BuyAgain~/.test(t) && /plot\(tree/.test(t) && /predict\(tree,test/.test(t) && /mean\(/.test(t); };

  // ---------- The steps of the worksheet ----------
  const step = (task, title, detail, shots) => '<span class="b-task">' + task + "</span> <b>" + title + '</b><span class="b-detail">(' + detail + ")</span>" +
    (shots ? '<details class="b-show"><summary>Show me</summary>' + shots.map((f) => '<img src="../images/' + f + '" alt="The screen of this step" loading="lazy">').join("") + "</details>" : "");
  const MISSIONS = [
    [step("Task 1", "Make the project lab7_&lt;your ID&gt; on the Desktop",
      "Click <b>File</b>, then <b>New Project…</b>, <b>New Directory</b>, <b>New Project</b>. In <b>Directory name</b> type <b>lab7_</b> and your student ID, for example <b>lab7_" + SAMPLE_ID + "</b>. Click <b>Browse…</b>, click <b>Desktop</b>, then <b>Select Folder</b>. Click <b>Create Project</b>.",
      ["r7-wizard-3.png"]), okProject],
    [step("Task 1", "Open a script; write your name and ID in line 1",
      "Click <b>File</b>, <b>New File</b>, <b>R Script</b>. Click <b>Type for me: Task 1</b>. In line 1, change <b>your name</b> to your name (the ID comes from the project). The <b>#</b> makes it a comment: R skips it, the teacher reads it.",
      ["r7-idline.png"]), () => !!st.script && okIdLine()],
    [step("Task 1", "Get the file: 2,623 customers",
      "Run the first three lines of Task 1, one by one: <b>customers</b> has 2623 obs. of 5 variables, and <code>table(customers$BuyAgain)</code> counts <b>1195 no</b> and <b>1428 yes</b>."), () => dataOk() && done("count")],
    [step("Task 1", "Two groups: train and test",
      "Run <code>train &lt;- head(customers, 2000)</code> and <code>test &lt;- tail(customers, 623)</code>: the tree learns from <b>train</b>; <b>test</b> waits for the exam.", ["r7-ready.png"]), splitOk],
    [step("Task 2", "Train the tree: rpart",
      "Click <b>Type for me: Task 2</b>. Run <code>library(rpart)</code>, then <code>tree &lt;- rpart(BuyAgain ~ Orders + Days + Revenue, data = train)</code>: <b>tree</b> is in the Environment.", ["r7-tree.png"]), treeOk],
    [step("Task 2", "Draw the tree: plot, then text",
      "Run the line <code>plot(tree, …)</code>: the branches. Run <code>text(tree)</code>: the questions and the answers. The tree is in the <b>Plots</b> pane, at the bottom right.", ["r7-plot.png"]), drawn],
    [step("Task 2", "Save the tree as tree.png",
      "In the <b>Plots</b> pane click <b>Export</b>, then <b>Save as Image...</b>. In <b>File name</b> type <b>tree</b>, then click <b>Save</b>. In the script, write the first question of the tree: <b># First question: Orders</b>.",
      ["r7-export.png", "r7-image.png", "r7-answer1.png"]), () => imgOk() && ans1Ok()],
    [step("Task 3", "The tree guesses; you have the real answers",
      "Click <b>Type for me: Task 3</b>. Run <code>guess &lt;- predict(tree, test, type = \"class\")</code> and <code>real &lt;- test$BuyAgain</code>."), guessOk],
    [step("Task 3", "Count: right and wrong",
      "Run <code>table(guess, real)</code>: 195 and 214 are right, 141 and 73 are wrong.", ["r7-table.png"]), () => guessOk() && done("table")],
    [step("Task 3", "The accuracy: mean",
      "Run <code>mean(guess == real)</code>: <b>[1] 0.6565008</b>, about 66 of 100. In the script, write the answer: <b># Accuracy: 66%</b>.", ["r7-accuracy.png"]), () => done("acc") && ans2Ok()],
    [step("Task 3", "Save the script as lab7",
      "Click <b>File</b>, then <b>Save</b> (or <b>Ctrl + S</b>). Type <b>lab7</b> in <b>File name</b>, then click <b>Save</b>. <b>lab7.R</b> is in <b>Files</b>, with <b>tree.png</b>.",
      ["r7-save.png", "r7-saved.png"]), scriptOk],
    [step("Hand in", "Save your files on this computer",
      "Under the simulator, in <b>Hand in</b>: check your name and ID, click <b>Save the Excel report</b>, then <b>Save the R script</b> and <b>tree.png</b>. Chrome asks where: choose <b>Desktop</b>, then <b>Save</b>."), () => !!st.exported],
    [step("Finished early?", "Ask the tree about a new customer",
      "Click <b>Type for me: Finished early?</b> and <b>Run</b> the two lines: one order, 200 days ago. What does the tree say? Change the numbers and run them again."),
      () => done("new"), "extra"],
  ];
  // The marks (10), the same for RStudio and the R Lab (the worksheet and the teacher's guide).
  const MARKS = () => [
    ["Task 1", "The project lab7_<ID> on the Desktop; line 1: name and ID", 1, okProject() && okIdLine(), st.project ? (st.where === DESK ? "Desktop\\" : "Documents\\") + st.project + " · " + (firstLine() || "no script") : "no project"],
    ["Task 1", "customers: 2623 rows, counted with table", 1, dataOk() && done("count"), dataOk() ? "2623 rows" : "not run"],
    ["Task 1", "train (2000) and test (623)", 1, splitOk(), splitOk() ? "2000 and 623 rows" : "not run"],
    ["Task 2", "The tree: library(rpart), rpart(…, data = train)", 1, treeOk(), treeOk() ? "4 leaves" : "not run"],
    ["Task 2", "The picture tree.png, with its words", 2, imgOk(), st.images[IMG1] ? "saved: " + (st.images[IMG1].main || "no title") + (st.images[IMG1].words ? "" : " (no words: text(tree) is missing)") : "not saved"],
    ["Task 2", "The answer: the first question of the tree", 1, ans1Ok(), ans1() || "no answer"],
    ["Task 3", "guess, real and their table", 1, guessOk() && done("table"), guessOk() ? "409 right, 214 wrong" : "not run"],
    ["Task 3", "The accuracy with mean, and the answer", 1, done("acc") && ans2Ok(), ans2() || "no answer"],
    ["Task 3", "The script saved as lab7.R, with the lines of the lab", 1, scriptOk(), st.script && st.script.name ? st.script.name : "not saved"],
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
      if (x.a === "run") R.run(x.code, { width: 80 }).events.forEach(draws);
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
    const data = items.filter((x) => x.df || x.list), vals = items.filter((x) => !x.df && !x.list);
    $("#env").innerHTML = '<div class="rs-tabs"><button type="button" class="rs-tab on">Environment</button><button type="button" class="rs-tab" data-act="x">History</button>' +
      '<button type="button" class="rs-tab" data-act="x">Connections</button><button type="button" class="rs-tab" data-act="x">Tutorial</button></div>' +
      '<div class="rs-bar"><span class="muted">&#128194; &#128190;</span><span class="lnk" data-act="x">Import Dataset &#9662;</span><span class="grow"></span><span class="muted">&#9776; List &#9662;</span></div>' +
      '<div class="rs-bar"><span class="lnk">R &#9662;</span><span class="lnk">&#127760; Global Environment &#9662;</span></div>' +
      '<div class="rs-list">' + (items.length ? (data.length ? '<div class="rs-sec">Data</div>' + data.map((x) =>
        '<div class="rs-row' + (x.df ? " df" : "") + '" data-env="' + esc(x.name) + '" title="' + (x.df ? "View " : "") + esc(x.name) + '"><span class="bl"></span><b>' + esc(x.name) + '</b><span class="val">' + esc(x.text) + '</span><span class="' + (x.df ? "gi" : "") + '"></span></div>').join("") : "") +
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
    if (p.tree) return treeSvg(p, W, H, k);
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
  // ---------- The Plots pane: a decision tree as the package rpart draws it ----------
  function treeSvg(p, W, H, k = 1) {
    const L = 14.4 * k, fs = 12 * k, m = { b: 5.1 * L, l: 4.1 * L, t: 4.1 * L, r: 2.1 * L }, w = Math.max(20, W - m.l - m.r), h = Math.max(20, H - m.t - m.b);
    const N = p.tree.nodes, at = new Map(N.map((n, i) => [n.id, i])), depth = N.map((n) => Math.floor(Math.log2(n.id))), deep = Math.max(...depth);
    const kid = (n, r) => at.get(2 * n.id + r), x = [], y = [];
    if (p.uniform) depth.forEach((d, i) => { y[i] = (1 + deep - d) / Math.max(deep, 4); });
    else {   // the longer the branch, the more mistakes the question takes away
      const gain = (i) => { const up = at.get(N[i].id >> 1); return N[up].loss - N[kid(N[up], 0)].loss - N[kid(N[up], 1)].loss; };
      const fall = (min) => { const order = N.map((_, i) => i).sort((a, b) => depth[a] - depth[b]); y[0] = N[0].loss; order.slice(1).forEach((i) => { const up = at.get(N[i].id >> 1), g = gain(i), open = N[kid(N[up], 0)].split || N[kid(N[up], 1)].split; y[i] = y[up] - (min !== null && g <= min && open ? min : g); }); };
      fall(null); fall((0.3 * (Math.max(...y) - Math.min(...y))) / deep);
      const top = Math.max(...y); y.forEach((v, i) => { y[i] = v / top; });
    }
    let leaf = 0; N.forEach((n, i) => { if (!n.split) x[i] = ++leaf; });
    N.map((_, i) => i).filter((i) => N[i].split).sort((a, b) => depth[b] - depth[a]).forEach((i) => { x[i] = (x[kid(N[i], 0)] + x[kid(N[i], 1)]) / 2; });
    const scale = (v, from, size, up) => { const a = Math.min(...v), b = Math.max(...v), r = (b - a) || 1, lo = a - p.margin * r, hi = b + p.margin * r, e = 0.04 * (hi - lo); return (q) => { const f = (q - lo + e) / (hi - lo + 2 * e); return from + size * (up ? 1 - f : f); }; };
    const X = scale(x, m.l, w, false), Y = scale(y, m.t, h, true);
    const T = (a, b, s) => '<text x="' + a.toFixed(1) + '" y="' + (b + fs * 0.35).toFixed(1) + '" font-size="' + fs + '" text-anchor="middle">' + esc(s) + "</text>";
    let g = '<rect width="' + W + '" height="' + H + '" fill="#fff"/>' + T(X(x[0]), Y(y[0]), "|"), d = "";
    N.forEach((n, i) => { if (!n.split) return; const a = kid(n, 0), b = kid(n, 1); d += "M" + X(x[a]).toFixed(1) + " " + Y(y[a]).toFixed(1) + "V" + Y(y[i]).toFixed(1) + "H" + X(x[b]).toFixed(1) + "V" + Y(y[b]).toFixed(1); });
    g += '<path d="' + d + '" fill="none" stroke="#000"/>';
    if (p.words) N.forEach((n, i) => {
      if (n.split) g += T(X(x[i]), Y(y[i]) - L / 2, RLab.treeQuestion(n.split, 4, false));
      else { g += T(X(x[i]), Y(y[i]) + L / 2, p.tree.levels[n.yval]); if (p.words.n) g += T(X(x[i]), Y(y[i]) + 1.5 * L, n.counts.join("/")); }
    });
    if (p.main) g += '<text x="' + (m.l + w / 2) + '" y="' + (m.t - 1.7 * L) + '" font-size="' + fs * 1.2 + '" font-weight="700" text-anchor="middle">' + esc(p.main) + "</text>";
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" font-family="Arial, Helvetica, sans-serif" role="img" aria-label="' + esc("Decision tree: " + (p.main || "no title")) + '">' + g + "</svg>";
  }
  // What a line draws: a new plot, or words on the last one.
  function draws(e) { if (e.plot) addPlot(e.plot); if (e.text && st.plots.length) { st.plots[st.plots.length - 1] = e.text; st.pi = st.plots.length - 1; } }
  function addPlot(p) { st.plots.push(p); if (st.plots.length > 20) st.plots.shift(); st.pi = st.plots.length - 1; }
  function keepImage(name, p) { st.images[name] = p; R.addFile(home(), name, p.tree ? 6900 : 6200 + 90 * p.v.length); }
  function plotPane() {
    const p = st.plots[st.pi];
    return '<div class="rs-bar rs-pbar"><button type="button" class="lnk" data-act="plot-prev" title="Previous plot">&#8592;</button><button type="button" class="lnk" data-act="plot-next" title="Next plot">&#8594;</button>' +
      '<button type="button" class="lnk" data-act="zoom">&#128269; Zoom</button><button type="button" class="lnk" data-act="export">&#128444; Export &#9662;</button><button type="button" class="lnk" data-act="x" title="Remove the plot">&#10006;</button></div>' +
      '<div class="rs-plot" id="plot">' + (p ? "" : '<div class="rs-nothing">No plot yet: run the line plot(tree, …).</div>') + "</div>";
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
    r.events.forEach((e) => { draws(e); if (e.plot || e.text) st.ftab = "plots"; });
    if (r.view) {
      const name = r.view.title;
      if (r.view.value.t !== "df") st.out.push({ k: "note", t: "View() shows a table: for example View(customers)." });
      else { if (!st.views.includes(name)) st.views.push(name); st.tab = "view:" + name; }
    }
    // What the student did: the steps that it ticks, and the answers for the report.
    (r.results || []).forEach((x) => {
      if (!x.ok) return;
      const t = norm(x.src), v = x.value, one = v && v.t === "num" && v.v.length === 1 ? v.v[0] : null;
      if (/^(print\()?table\(customers\$BuyAgain\)\)?$/.test(t) && dataOk()) mark("count");
      if (/^(print\()?table\((guess,(real|test\$BuyAgain)|real,guess)\)\)?$/.test(t) && guessOk()) mark("table");
      if (one !== null && /^(round\()?mean\((guess==(real|test\$BuyAgain)|real==guess)\)/.test(t) && Math.abs(one - ANS.acc) < 0.006) { st.vals.acc = one; mark("acc"); }
      if (/^predict\(tree,new/.test(t)) mark("new");
    });
    if (r.ok !== false || (r.results || []).some((x) => x.ok)) {
      const changed = r.events.some((e) => e.assign || e.file || e.removed || e.plot || e.text || e.library);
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
      if (/could not find function "rpart"/.test(t)) hint = "The package is not open yet: run <b>library(rpart)</b> first. (It comes with R: nothing to install.)";
      else if (/could not find function/.test(t)) hint = "There is no function with this name. Check the spelling and the small letters: <b>rpart</b>, <b>plot</b>, <b>text</b>, <b>predict</b>, <b>table</b>, <b>mean</b>.";
      else if (/there is no package/.test(t)) hint = "Check the spelling: <b>library(rpart)</b>.";
      else if (/object '(Customer\.ID|Orders|Days|Revenue|BuyAgain)' not found/.test(t)) hint = "A column needs its table first: <b>test$BuyAgain</b>, <b>customers$Orders</b>.";
      else if (/eval\(predvars/.test(t)) hint = "The formula or the table has a wrong column name. The names are <b>BuyAgain</b>, <b>Orders</b>, <b>Days</b>, <b>Revenue</b>.";
      else if (/previous call to plot/.test(t)) hint = "<b>text</b> writes on a drawing: run the line <b>plot(tree, …)</b> first.";
      else if (/same length/.test(t)) hint = "table() needs two lists of the same customers: <b>guess</b> and <b>real</b>, both from <b>test</b>.";
      else if (/object '.*' not found/.test(t)) hint = "R knows nothing with this name. Check the letters (R sees <b>Tree</b> and <b>tree</b> as different), the quotes around a text, and the order: run the line that makes it first.";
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
    if (r.events.some((e) => e.file === FILE)) return say("The file is in your project folder: see <b>Files</b>. Next: read it into R with <b>read.csv</b>.");
    if (r.events.some((e) => e.assign === "customers")) return dataOk() ? say("<b>customers</b> is in the <b>Environment</b>: 2623 obs. of 5 variables, one row for each customer. Next: count the answers with <b>table</b>.") : say("<b>customers</b> should have 2623 rows: run <b>download.file</b> and <b>read.csv</b> again.", true);
    if (/^table\(customers\$BuyAgain\)$/.test(s)) return say("<b>1195</b> customers did not come back, <b>1428</b> did. Next: two groups, <b>train</b> and <b>test</b>.");
    if (r.events.some((e) => e.assign === "train")) return isDf("train", ANS.train) ? say("<b>train</b>: the first 2,000 customers. The tree learns from them. Next: <b>test</b>, the other 623.") : say("<b>train</b> should have 2000 rows: compare your line with the worksheet.", true);
    if (r.events.some((e) => e.assign === "test")) return isDf("test", ANS.test) ? say("<b>test</b>: the last 623 customers. The tree never sees them before the exam. Next: Task 2.") : say("<b>test</b> should have 623 rows: compare your line with the worksheet.", true);
    if (r.events.some((e) => e.library === "rpart")) return say("The package <b>rpart</b> is open. R prints nothing: that is good. Next: train the tree.");
    if (r.events.some((e) => e.assign === "tree")) return treeOk() ? say("R tried many questions on the 2,000 customers and kept the best ones: <b>tree</b> is in the Environment. Next: draw it with <b>plot</b>, then <b>text</b>.") : say("This is a tree, but not the one of the worksheet: compare your line (<b>Orders + Days + Revenue</b>, <b>data = train</b>).", true);
    if (r.events.some((e) => e.text)) return say("Read the tree from the top. Is the answer to the question <b>yes</b>? Go <b>left</b>. <b>No</b>? Go <b>right</b>. " + (written(st.plots[st.pi]) ? "Next: <b>Export</b>, <b>Save as Image...</b>, <b>tree</b>; then write the first question in the script." : ""));
    if (r.events.some((e) => e.plot)) return say("The branches are in <b>Plots</b>, with no words yet. Next: <b>text(tree)</b>.");
    if (r.events.some((e) => e.assign === "guess")) return say("One guess, <b>yes</b> or <b>no</b>, for each of the 623 test customers. The tree did not see their real answers. Next: <b>real</b>.");
    if (r.events.some((e) => e.assign === "real")) return say("<b>real</b>: what the 623 customers really did. Next: compare with <b>table(guess, real)</b>.");
    if (/^table\((guess,real|real,guess)\)$/.test(s) && guessOk()) return say("The same word twice is <b>right</b>: 195 (no, no) and 214 (yes, yes). The others are <b>wrong</b>: 141 and 73. Next: the accuracy.");
    if (/^mean\(guess==real\)$/.test(s) && done("acc")) return say("<b>0.6565</b>: the tree is right for about <b>66 of 100</b> customers it never saw. Write it in the script: <b># Accuracy: 66%</b>. Then save the script.");
    if (/^predict\(tree,new/.test(s)) return say("The tree asks its questions about your new customer and gives its guess. Change <b>Orders</b> or <b>Days</b> in the line above and run both again.");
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
    if (a === "tab-files" || a === "tab-plots") { st.ftab = a.slice(4); save(); drawFiles(); drawOverlay(); return say(a === "tab-files" ? "<b>Files</b>: what is in your project folder." : st.plots.length ? "<b>Plots</b>: the charts that you made. The arrows go back to an earlier one." : "<b>Plots</b> is empty: the line <b>plot(tree, …)</b> draws here."); }
    if (a === "plot-prev" || a === "plot-next") { const n = st.pi + (a === "plot-prev" ? -1 : 1); if (n >= 0 && n < st.plots.length) st.pi = n; drawFiles(); drawOverlay(); return say(st.plots.length ? "Chart " + (st.pi + 1) + " of " + st.plots.length + "." : "No chart yet."); }
    if (a === "export") { if (!st.plots.length) return say("There is no chart yet: run the line <b>plot(tree, …)</b> first.", true); st.expMenu = !st.expMenu; drawOverlay(); return say("Click <b>Save as Image...</b>."); }
    if (a === "zoom") { if (!st.plots.length) return say("There is no chart yet.", true); st.dialog = { k: "zoom" }; drawOverlay(); return say("<b>Zoom</b> opens the chart in a bigger window."); }
    if (a === "save-image" && isTree(st.plots[st.pi]) && !st.plots[st.pi].words) { drawOverlay(); return say("This tree has no words yet: run <b>text(tree)</b> first, then export.", true); }
    if (a === "save-image") { st.dialog = { k: "img", name: "Rplot", w: 700, h: 450 }; drawOverlay(); return say("Type the name in <b>File name</b>: <b>tree</b>. Then click <b>Save</b>."); }
    if (a === "img-preview") { const d = st.dialog; d.w = Math.min(1600, Math.max(300, d.w2 || d.w)); d.h = Math.min(1200, Math.max(220, d.h2 || d.h)); drawOverlay(); return; }
    if (a === "img-cancel") { st.dialog = null; drawOverlay(); return; }
    if (a === "img-ok") {
      let name = (st.dialog.name || "").trim().replace(/\.png$/i, "");
      if (!name || /[\\/:*?"<>|]/.test(name)) { st.dialog.err = "You must provide a valid file name for the plot image."; drawOverlay(); return; }
      if (!st.project) { st.dialog = null; drawOverlay(); return say("Make the project first: then the picture is saved in it.", true); }
      name += ".png"; const p = st.plots[st.pi]; st.dialog = null;
      keepImage(name, p); st.log.push({ a: "img", name, p }); st.ftab = "files"; save(); draw();
      const want = isTree(p) ? IMG1 : "";
      return say("<b>" + esc(name) + "</b> is in <b>Files</b>: a picture for a report or an e-mail." + (want && want !== name ? " (The worksheet uses the name <b>tree</b>: export it again.)" : want ? " Now write in the script: <b># First question: …</b>." : ""), !!want && want !== name);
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
    if (a === "wiz-newproj") { st.dialog.page = 3; drawOverlay(); return say("Type <b>lab7_</b> and your student ID in <b>Directory name</b> (for example <b>lab7_" + SAMPLE_ID + "</b>). Then click <b>Browse...</b> to choose the Desktop."); }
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
      if (!name) { st.dialog.err = "Please enter a name for the new directory."; drawOverlay(); return say("Type <b>lab7_</b> and your ID in <b>Directory name</b>.", true); }
      if (/[\\/:*?"<>|]/.test(name)) { st.dialog.err = "The directory name is not valid."; drawOverlay(); return say("A folder name has no \\ / : * ? \" &lt; &gt; |. Type <b>lab7_</b> and your ID.", true); }
      if (where !== DESK && where !== "~") { st.dialog.err = ""; }
      st.dialog = null;
      const keepScript = st.script;
      makeProject(name, where === DESK ? DESK : "~");
      st.script = keepScript;
      st.log.push({ a: "proj", name, where: st.where }); save(); draw();
      const bad = !okProject();
      return say("RStudio opens the project <b>" + esc(name) + "</b>: a new R session, and the folder in <b>Files</b>, with <b>" + esc(name) + ".Rproj</b>." +
        (!/^lab7_[0-9]{5,}$/i.test(name) ? " (The name must be <b>lab7_</b> and your student ID, for example <b>lab7_" + SAMPLE_ID + "</b>: make the project again.)"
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
      st.dialog = { k: "save", name: "" }; drawTop(); drawOverlay(); return say("Type <b>lab7</b> in <b>File name</b>, then click <b>Save</b>.");
    }
    if (a === "save-cancel") { st.dialog = null; drawOverlay(); return say("Not saved: the script still has no name."); }
    if (a === "save-ok") {
      let name = (st.dialog.name || "").trim();
      if (!name) { st.dialog.err = "Type a file name."; drawOverlay(); return say("Type <b>lab7</b> in <b>File name</b>.", true); }
      if (!/\.[A-Za-z]+$/.test(name)) name += ".R";
      st.dialog = null;
      st.script.name = name; st.script.dirty = false; st.savedText = st.script.text;
      const sz = new Blob([st.script.text]).size;
      R.addFile(home(), name, sz);
      st.log.push({ a: "save", dir: home(), name, size: sz }); save(); draw();
      return say("Saved as <b>" + esc(name) + "</b>: see the tab and <b>Files</b>. Save again (<b>Ctrl + S</b>) after every change." +
        (!st.project ? " (Make the project first: then the script is saved in it.)" : name !== "lab7.R" ? " (The worksheet uses <b>lab7</b>.)" : " Last step: <b>Hand in</b>, under the simulator."), !st.project || name !== "lab7.R");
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
        ? "Typed. <b>your name</b> is selected in line 1: type your name over it." + (projId() ? "" : " (Make the project <b>lab7_&lt;your ID&gt;</b> first: the ID comes from its name.)") + " Then click in the line <b>download.file</b> and <b>Run</b> each line."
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
      if (!dataOk()) return say("First read the file into <b>customers</b> (Task 1): the changes use it.", true);
      if (c.id !== "head" && (!splitOk() || !treeOk())) return say("First do Task 1 and the line <b>tree &lt;- rpart(…)</b> of Task 2: this change uses them.", true);
      if (c.id === "always" && !guessOk()) return say("First make <b>guess</b> and <b>real</b> (Task 3).", true);
      if (c.needs === "plot" && !isTree(st.plots[st.plots.length - 1])) return say("First draw the tree: the line <b>plot(tree, …)</b>.", true);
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
        '<p class="hint">For a computer <b>without a working RStudio</b>: the <b>Excel report</b> (your answers, the tree, your script and what R answered) and your <b>R script</b>. ' +
        'Chrome asks where to save: click <b>Desktop</b>, then <b>Save</b>.</p>' +
        '<div class="h-who"><label>Your name <input id="h-name" autocomplete="off" placeholder="Ahmad Ali"></label><label>Your student ID <input id="h-id" autocomplete="off" inputmode="numeric" placeholder="' + SAMPLE_ID + '"></label></div>' +
        '<div class="h-marks" id="h-marks"></div>' +
        '<div class="row"><button type="button" id="h-xlsx">&#11015; Save the Excel report</button><button type="button" id="h-r" class="ghost">&#11015; Save the R script</button><button type="button" id="h-p1" class="ghost">&#11015; ' + IMG1 + '</button></div>' +
        '<p class="h-say" id="h-say"></p>';
      $("#h-name").addEventListener("input", (e) => { st.who.name = e.target.value.trim(); save(); drawHandin(); });
      $("#h-id").addEventListener("input", (e) => { st.who.id = e.target.value.trim(); save(); drawHandin(); });
      $("#h-xlsx").addEventListener("click", () => exportFile("xlsx"));
      $("#h-r").addEventListener("click", () => exportFile("r"));
      $("#h-p1").addEventListener("click", () => exportFile(IMG1));
    }
    const ni = $("#h-name"), ii = $("#h-id");
    if (document.activeElement !== ni) ni.value = w.name;
    if (document.activeElement !== ii) ii.value = w.id;
    $("#h-marks").innerHTML = "<b>Your marks so far: " + m + " / 10</b> (the R Lab checks them; your teacher checks the file)" +
      '<ul>' + (R ? MARKS() : []).map((x) => '<li class="' + (x[3] ? "ok" : "") + '">' + esc(x[1]) + " <i>(" + x[2] + (x[2] > 1 ? " marks" : " mark") + ")</i></li>").join("") + "</ul>";
    $("#h-p1").disabled = !st.images[IMG1];
  }
  function fnv(s) { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).toUpperCase().padStart(8, "0"); }
  function fileBase() { const w = who(); return "lab7_" + (w.id || "noID").replace(/[^A-Za-z0-9_-]/g, ""); }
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
    const code = fnv([w.id, w.name, total, ans1(), ans2(), stamp, "bigdata-lab7"].join("|"));
    // Sheet 1: the report, with the tree in words, the counts and a chart.
    const rows = [];
    rows[0] = [{ v: "Big Data Lab 7 · Will the customer buy again? A decision tree in R", s: "title" }];
    rows[1] = [{ v: "Saved by the R Lab (a simulator of RStudio) · Big Data and Data Analysis (02053116)", s: "sub" }];
    rows[3] = [{ v: "Name", s: "cellBold" }, { v: w.name || "(no name)", s: "cell" }];
    rows[4] = [{ v: "Student ID", s: "cellBold" }, { v: w.id || "(no ID)", s: "cell" }];
    rows[5] = [{ v: "Project folder", s: "cellBold" }, { v: st.project ? (st.where === DESK ? "Desktop\\" : "Documents\\") + st.project : "(no project)", s: "cell" }];
    rows[6] = [{ v: "Saved on", s: "cellBold" }, { v: stamp, s: "cell" }];
    rows[7] = [{ v: "Steps done (the page)", s: "cellBold" }, { v: k + " of " + n, s: "cell" }];
    rows[8] = [{ v: "Marks (checked by the R Lab)", s: "cellBold" }, { v: total + " / 10", s: total >= 5 ? "good" : "bad" }];
    rows[9] = [{ v: "Check code", s: "cellBold" }, { v: code, s: "cell" }];
    rows[10] = [{ v: "First question (the student's answer)", s: "cellBold" }, { v: ans1() || "(no answer)", s: ans1Ok() ? "good" : "bad" }];
    rows[11] = [{ v: "Accuracy (the student's answer)", s: "cellBold" }, { v: ans2() || "(no answer)", s: ans2Ok() ? "good" : "bad" }];
    const charts = [], put = (...cells) => { rows[rows.length] = cells; }, gap = () => { rows.length++; };
    gap(); put({ v: "The tree (the saved picture " + IMG1 + ", in words)", s: "head" });
    if (st.images[IMG1] && st.images[IMG1].tree) st.images[IMG1].tree.nodes.forEach((x, i, all) => {
      const up = all.find((q) => q.id === x.id >> 1), d = Math.floor(Math.log2(x.id));
      put({ v: "    ".repeat(d) + (up ? RLab.treeQuestion(up.split, 4, x.id % 2 === 1) : "All the training customers"), s: "code" }, { v: x.n + " customers" + (x.split ? "" : " → " + st.images[IMG1].tree.levels[x.yval]), s: "cell" });
    }); else put({ v: "Not saved yet: run plot(tree, …) and text(tree), then Export.", s: "bad" });
    gap(); put({ v: "The test: 623 customers", s: "head" }, { v: "Customers", s: "head" });
    if (guessOk()) {
      const g = R.get("guess").v, q = R.get("real").v, n = (a, b) => g.filter((x, i) => x === a && q[i] === b).length;
      [["Guess no, real no (right)", n("no", "no")], ["Guess yes, real yes (right)", n("yes", "yes")], ["Guess no, real yes (wrong)", n("no", "yes")], ["Guess yes, real no (wrong)", n("yes", "no")]].forEach(([t, v]) => put({ v: t, s: "cell" }, { v, s: "cellInt" }));
      gap(); put({ v: "Right answers, in 100 customers", s: "head" }, { v: "%", s: "head" });
      const r0 = rows.length, yes = q.filter((x) => x === "yes").length;
      put({ v: "Always say yes", s: "cell" }, { v: Math.round((1000 * yes) / q.length) / 10, s: "cellMoney" }); put({ v: "The tree", s: "cell" }, { v: Math.round((1000 * ANS.right) / q.length) / 10, s: "cellMoney" });
      charts.push({ title: "Right answers, in 100 customers", series: "%", cats: [0, r0, r0 + 1], vals: [1, r0, r0 + 1], at: [3, 2, 12, 18], color: "4682B4", format: "0", rotate: false });
    } else put({ v: "Not run yet: Task 3.", s: "bad" });
    // Sheet 2: the marks.
    const mrows = [[{ v: "Marks of Lab 7 (out of 10)", s: "title" }], [{ v: "The R Lab checks each line; the teacher checks the file. A step done right = its marks.", s: "sub" }], [],
      [{ v: "Task", s: "head" }, { v: "What is checked", s: "head" }, { v: "Marks", s: "head" }, { v: "Got", s: "head" }, { v: "What the student has", s: "head" }]];
    ML.forEach((x) => mrows.push([{ v: x[0], s: "cell" }, { v: x[1], s: "cell" }, { v: x[2], s: "cellInt" }, { v: x[3] ? x[2] : 0, s: x[3] ? "good" : "bad" }, { v: x[4], s: "cell" }]));
    mrows.push([{ v: "Total", s: "cellBold" }, { v: "", s: "cell" }, { v: 10, s: "cellBold" }, { v: total, s: "cellBold" }, { v: "Check code " + code, s: "cell" }]);
    // Sheet 3: the script; sheet 4: the Console; sheet 5: 
    const srows = [[{ v: "Line", s: "head" }, { v: (st.script && st.script.name) || "Untitled1 (not saved)", s: "head" }]];
    scriptText().replace(/\s+$/, "").split("\n").forEach((l, i) => srows.push([i + 1, { v: l, s: "code" }]));
    const crows = [[{ v: "The Console of the R Lab: what the student ran and what R answered", s: "head" }]];
    st.out.filter((l) => l.k !== "bn").forEach((l) => String(l.t).split("\n").forEach((t) => crows.push([{ v: (l.k === "note" ? "R Lab: " : "") + t, s: l.k === "err" ? "bad" : "code" }])));
    const sheets = [{ name: "Report", cols: [40, 24, 3], grid: false, rows, charts }, { name: "Marks", cols: [10, 52, 8, 8, 52], rows: mrows },
      { name: "Script", cols: [6, 110], rows: srows, freeze: 0 }, { name: "Console", cols: [120], rows: crows, freeze: 0 }];
    return XlsxLite.build({ title: "Big Data Lab 7 · " + (w.name || "") + " · " + (w.id || ""), creator: (w.name || "student") + " (R Lab)", sheets });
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
        (kind === "xlsx" ? " Open it in Excel: the sheets <b>Report</b> (the tree and the test), <b>Marks</b>, <b>Script</b> and <b>Console</b>." + (st.script ? " Now save the R script too." : "")
          : kind === "r" ? " It opens in RStudio or in Notepad." : " It opens as a picture.") + (marks() < 10 && kind === "xlsx" ? " (" + marks() + " / 10: finish the steps and save it again; the newer file counts.)" : "");
    } catch (e) {
      s.className = "h-say bad"; s.textContent = "The file could not be saved: " + e.message;
    }
  }

  // ---------- Start ----------
  async function start(clean) {
    root.innerHTML = '<div style="padding:20px">Opening RStudio…</div>';
    if (!csv) csv = await (await fetch("../files/" + FILE)).text();
    R = window.RLab.create({ csv, fileName: FILE, url: URL0, home: "~", lab: 7 });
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
      : "Lab 7 starts from nothing: click <b>File</b>, then <b>New Project…</b>.");
  }

  // ---------- The screens of the worksheet (?shot=…) ----------
  const PROJ = "lab7_" + SAMPLE_ID;
  const proj = () => { makeProject(PROJ, DESK, true); };
  const script = (lines, caretLine) => { st.script = { name: null, text: lines.join("\n") + "\n", caret: 0, dirty: true };
    if (caretLine !== undefined) st.script.caret = lines.slice(0, caretLine).join("\n").length + (caretLine ? 1 : 0); };
  const runAll = (codes) => codes.forEach((c) => exec(c, "replay"));
  const ID1 = "# Lab 7 · Name: Ahmad Ali · ID: " + SAMPLE_ID;
  const S1 = [ID1, "", "# Task 1: get the data ready", ...T1];
  const S2 = S1.concat(["", "# Task 2: train the tree", ...T2, "# First question: Orders"]);
  const S3 = S2.concat(["", "# Task 3: test the tree", ...T3, "# Accuracy: 66%"]);
  const line = (S, code) => S.indexOf(code);
  const upTo = (...parts) => { st.out = []; parts.forEach((p) => runAll(p)); };
  const pic = () => { keepImage(IMG1, st.plots[st.plots.length - 1]); };
  const SHOTS = {
    "wizard-3": { go: () => { st.dialog = { k: "wiz", page: 3, name: PROJ, where: DESK }; }, marks: ["#w-name", "#w-where", '[data-act="wiz-create"]'] },
    "idline": { go: () => { proj(); script(S1, 0); }, marks: [".rs-hl .cur"] },
    "ready": { go: () => { proj(); script(S1, line(S1, T1[4])); upTo(T1.slice(0, 2)); upTo(T1.slice(2)); }, marks: [".rs-hl .cur", '[data-act="run"]', "#out", '[data-env="train"]', '[data-env="test"]'] },
    "tree": { go: () => { proj(); script(S2, line(S2, T2[1])); upTo(T1); upTo(T2.slice(0, 2)); }, marks: [".rs-hl .cur", '[data-act="run"]', '[data-env="tree"]'] },
    "plot": { go: () => { proj(); script(S2, line(S2, T2[3])); upTo(T1); upTo(T2); }, marks: [".rs-hl .cur", '[data-act="run"]', "#plot"] },
    "export": { go: () => { proj(); script(S2, line(S2, T2[3])); upTo(T1); upTo(T2); st.expMenu = true; }, marks: ['[data-act="export"]', '[data-act="save-image"]'] },
    "image": { go: () => { proj(); script(S2, line(S2, T2[3])); upTo(T1); upTo(T2); st.dialog = { k: "img", name: "tree", w: 700, h: 450 }; }, marks: ["#i-name", '[data-act="img-ok"]'] },
    "answer1": { go: () => { proj(); script(S2, line(S2, "# First question: Orders")); upTo(T1); upTo(T2); pic(); st.ftab = "files"; }, marks: [".rs-hl .cur", '[data-file="' + IMG1 + '"]'] },
    "table": { go: () => { proj(); script(S3, line(S3, T3[2])); upTo(T1, T2); pic(); upTo(T3.slice(0, 3)); }, marks: [".rs-hl .cur", '[data-act="run"]', "#out"] },
    "accuracy": { go: () => { proj(); script(S3, line(S3, "# Accuracy: 66%")); upTo(T1, T2); pic(); upTo(T3); }, marks: [".rs-hl .cur", "#out"] },
    "save": { go: () => { proj(); script(S3, line(S3, "# Accuracy: 66%")); upTo(T1, T2); upTo(T3); pic(); st.ftab = "files"; st.dialog = { k: "save", name: "lab7" }; }, marks: ["#s-name", '[data-act="save-ok"]'] },
    "saved": { go: () => { proj(); script(S3, line(S3, "# Accuracy: 66%")); upTo(T1, T2); upTo(T3); pic(); st.ftab = "files"; st.script.name = "lab7.R"; st.script.dirty = false; R.addFile(projDir(), "lab7.R", 1020); },
      marks: ['[data-tab="script"]', '[data-file="lab7.R"]', '[data-file="' + IMG1 + '"]'] },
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
