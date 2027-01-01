// R engine of the R Labs (Big Data Labs 4 to 7): a small R that runs the R of the
// labs exactly as R 4.6 does, with the same printing and the same messages
// (checked against Rscript on the same file), so that the R Lab can take the
// place of RStudio when it is not on the lab computers.
//
// What it runs: `<-` and `=`, numbers, "text", TRUE/FALSE/NA/NULL, `$`,
// + - * / ^, comparisons, & |, !, and the functions download.file,
// read.csv, nrow, ncol, dim, names, colnames, head, tail, View, print,
// summary (of numbers), subset, length, sum, mean, median, min, max, round,
// is.na, c, class, getwd, ls, rm; from Lab 5 a new column (sales$Revenue <- …)
// and write.csv (the file is kept with its text, as R writes it, so the R Lab
// can save it on the student's computer); from Lab 6 tapply (a total for each group),
// sort, substr and barplot (an event "plot": the R Lab draws it); from Lab 7 library(rpart),
// rpart (a classification tree, the algorithm of the package), plot and text of a tree,
// predict, table and data.frame. A known R function that this lab does not
// need says so in a grey note (never a made-up R message); an unknown name
// gives R's own error. The files are a small folder tree (~ = Documents).
//
//   const R = RLab.create({ csv: text, fileName, url, home, lab: 5 });
//   const res = R.run("nrow(sales)", { width: 64 });
//   // res.lines: [{ k: "out" | "err" | "warn" | "note", t: "…" }], res.more (an open bracket: "+"),
//   // res.view: an object to show in the data viewer, res.ok: no error.
(() => {
  // ---------- Values ----------
  // num {t:"num", v:[…], int, names?} · chr {t:"chr", v} · lgl {t:"lgl", v} · df · null
  const NUM = (v, int = false, names) => ({ t: "num", v, int, names });
  const CHR = (v) => ({ t: "chr", v });
  const LGL = (v) => ({ t: "lgl", v });
  const NULLV = { t: "null" };
  const isNA = (x) => x === null || x === undefined || (typeof x === "number" && Number.isNaN(x));

  class RError extends Error { constructor(msg, call) { super(msg); this.call = call; } }
  class Incomplete extends Error {}

  // ---------- CSV, like read.csv: a header, type.convert, "Customer ID" → Customer.ID ----------
  function parseCsv(text) {
    const rows = []; let row = [], f = "", q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; continue; }
      if (c === '"') q = true;
      else if (c === ",") { row.push(f); f = ""; }
      else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(f); f = ""; if (row.length > 1 || row[0] !== "") rows.push(row); row = []; }
      else f += c;
    }
    if (f !== "" || row.length) { row.push(f); rows.push(row); }
    return rows;
  }
  const makeName = (s) => { let n = s.replace(/[^A-Za-z0-9._]/g, "."); if (!/^[A-Za-z.]/.test(n) || /^\.[0-9]/.test(n)) n = "X" + n; return n; };
  function toDf(text) {
    const rows = parseCsv(text), head = rows.shift().map(makeName);
    const cols = head.map((_, j) => {
      const raw = rows.map((r) => (r[j] === undefined ? "" : r[j]));
      const vals = raw.filter((x) => x !== "" && x !== "NA");
      if (vals.length && vals.every((x) => /^-?\d+$/.test(x.trim()) && Math.abs(Number(x)) < 2147483647))
        return NUM(raw.map((x) => (x === "" || x === "NA" ? null : Number(x))), true);
      if (vals.length && vals.every((x) => x.trim() !== "" && !Number.isNaN(Number(x))))
        return NUM(raw.map((x) => (x === "" || x === "NA" ? null : Number(x))), false);
      return CHR(raw.map((x) => (x === "NA" ? null : x)));
    });
    return { t: "df", names: head, cols, rn: rows.map((_, i) => String(i + 1)), nrow: rows.length };
  }
  const dfRows = (df, idx) => ({ t: "df", names: df.names.slice(), cols: df.cols.map((c) => Object.assign({}, c, { v: idx.map((i) => c.v[i]), names: undefined })),
    rn: idx.map((i) => df.rn[i]), nrow: idx.length });

  // ---------- Printing, as R prints ----------
  // The decimals that a number needs with `digits` significant digits.
  function decimals(x, digits) {
    if (isNA(x) || !Number.isFinite(x) || x === 0) return 0;
    const s = String(Number(x.toPrecision(digits)));
    if (/e/.test(s)) return 0;
    const d = s.split(".")[1];
    return d ? d.length : 0;
  }
  function fmtNum(vec, digits = 7) {
    const v = vec.v;
    if (vec.int) return v.map((x) => (isNA(x) ? "NA" : String(x)));
    const dec = Math.min(15, v.reduce((m, x) => Math.max(m, decimals(x, digits)), 0));
    return v.map((x) => (isNA(x) ? "NA" : x === Infinity ? "Inf" : x === -Infinity ? "-Inf" : x.toFixed(dec)));
  }
  const fmtLgl = (v) => v.map((x) => (isNA(x) ? "NA" : x ? "TRUE" : "FALSE"));
  const quote = (s) => '"' + String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"';
  const padL = (s, w) => " ".repeat(Math.max(0, w - s.length)) + s;
  const padR = (s, w) => s + " ".repeat(Math.max(0, w - s.length));
  const MAX_SHOWN = 200;   // the R Lab shows at most this many values or rows of a long answer

  function printVector(x, width) {
    const n = x.v.length;
    if (x.t === "fac") {   // a factor: its words without quotes, then the levels
      const out = printVector({ t: "raw", v: x.v, names: x.names }, width);
      return (n ? out : ["factor(0)"]).concat(["Levels: " + x.levels.join(" ")]);
    }
    if (!n) return [x.t === "chr" ? "character(0)" : x.t === "lgl" ? "logical(0)" : x.int ? "integer(0)" : "numeric(0)"];
    let shown = x, cut = 0;
    if (n > MAX_SHOWN) { cut = n - MAX_SHOWN; shown = Object.assign({}, x, { v: x.v.slice(0, MAX_SHOWN), names: x.names && x.names.slice(0, MAX_SHOWN) }); }
    const s = shown.t === "chr" ? shown.v.map((e) => (isNA(e) ? "NA" : quote(e))) : shown.t === "raw" ? shown.v.map((e) => (isNA(e) ? "<NA>" : e)) : shown.t === "lgl" ? fmtLgl(shown.v) : fmtNum(shown);
    const out = [];
    if (shown.names) {   // a named vector: the names above, the values under them
      const w = s.reduce((m, e, i) => Math.max(m, e.length, shown.names[i].length), 0);   // R: one width for all
      const per = Math.max(1, Math.floor(width / (w + 1)));
      for (let i = 0; i < s.length; i += per) {
        out.push(shown.names.slice(i, i + per).map((e) => padL(e, w) + " ").join(""), s.slice(i, i + per).map((e) => padL(e, w) + " ").join(""));
      }
    } else {
      const w = s.reduce((m, e) => Math.max(m, e.length), 0), left = shown.t === "chr" || shown.t === "raw";
      const lw = ("[" + n + "]").length;
      const per = Math.max(1, Math.floor((width - lw) / (w + 1)));
      for (let i = 0; i < s.length; i += per) {
        const items = s.slice(i, i + per).map((e) => (left ? padR(e, w) : padL(e, w)));
        out.push(padL("[" + (i + 1) + "]", lw) + " " + (left ? items.join(" ") : items.join(" ").replace(/\s+$/, "")));
      }
    }
    if (cut) out.push({ note: "… and " + cut.toLocaleString("en-US") + " more values. (RStudio prints them all: a long list.)" });
    return out;
  }
  function printDf(df, width) {
    if (!df.names.length) return ["data frame with 0 columns and " + df.nrow + " rows"];
    if (!df.nrow) {
      const head = printVector(CHR(df.names), width).map((l) => (typeof l === "string" ? l.replace(/"/g, " ").replace(/ +$/, "") : l));
      return head.concat(["<0 rows> (or 0-length row.names)"]);
    }
    let rows = df, cut = 0;
    if (df.nrow > MAX_SHOWN) { cut = df.nrow - MAX_SHOWN; rows = dfRows(df, Array.from({ length: MAX_SHOWN }, (_, i) => i)); }
    const cells = rows.cols.map((c) => (c.t === "chr" ? c.v.map((e) => (isNA(e) ? "<NA>" : e)) : c.t === "lgl" ? fmtLgl(c.v) : fmtNum(c)));
    const w = cells.map((col, j) => col.reduce((m, e) => Math.max(m, e.length), rows.names[j].length));
    const rnw = rows.rn.reduce((m, r) => Math.max(m, r.length), 0);
    const out = [];
    let j = 0;
    while (j < cells.length) {
      let used = rnw, k = j;
      while (k < cells.length && (k === j || used + 1 + w[k] <= width)) { used += 1 + w[k]; k++; }
      out.push(" ".repeat(rnw) + rows.names.slice(j, k).map((nm, i) => " " + padL(nm, w[j + i])).join(""));
      for (let r = 0; r < rows.nrow; r++) out.push(padR(rows.rn[r], rnw) + cells.slice(j, k).map((col, i) => " " + padL(col[r], w[j + i])).join(""));
      j = k;
    }
    if (cut) {
      const max = Math.floor(99999 / df.names.length);
      out.push({ note: "… The R Lab shows the first " + MAX_SHOWN + " rows here. RStudio prints " + Math.min(max, df.nrow).toLocaleString("en-US") + " rows: too many to read. Use head() instead." });
      if (df.nrow > max) out.push(' [ reached \'max\' / getOption("max.print") -- omitted ' + (df.nrow - max) + " rows ]");
    }
    return out;
  }
  function printValue(x, width) {
    if (x.t === "null") return ["NULL"];
    if (x.t === "df") return printDf(x, width);
    if (x.t === "tree") return printTree(x);
    if (x.t === "tab") return printTable(x, width);
    if (x.t === "mat") return printMat(x);
    if (x.t === "formula") return [x.text];
    return printVector(x, width);
  }

  // ---------- Lab 7: a table of counts, a table of chances, a tree ----------
  function printTable(x, width) {
    if (x.dims.length === 1) {   // one variable: its name, the words, the counts
      if (!x.v.length) return ["< table of extent 0 >"];
      return [x.dn[0] || ""].concat(printVector(NUM(x.v, true, x.dims[0]), width));
    }
    const [rows, cols] = x.dims, n = rows.length, rw = Math.max((x.dn[0] || "").length, ...rows.map((r) => r.length + 2));
    const cell = (i, j) => String(x.v[i + j * n]), w = cols.map((c, j) => Math.max(c.length, ...rows.map((_, i) => cell(i, j).length)));
    return [" ".repeat(rw) + (x.dn[1] || ""), padR(x.dn[0] || "", rw) + cols.map((c, j) => " " + padL(c, w[j])).join("")]
      .concat(rows.map((r, i) => padR("  " + r, rw) + cols.map((_, j) => " " + padL(cell(i, j), w[j])).join("")));
  }
  function printMat(x) {
    const cut = Math.max(0, x.rn.length - MAX_SHOWN), rn = x.rn.slice(0, MAX_SHOWN);
    const cells = x.cols.map((c) => fmtNum(NUM(c.slice(0, MAX_SHOWN)))), w = cells.map((c, j) => Math.max(x.cn[j].length, ...c.map((e) => e.length)));
    const rw = rn.reduce((m, r) => Math.max(m, r.length), 0);
    const out = [" ".repeat(rw) + x.cn.map((c, j) => " " + padL(c, w[j])).join("")].concat(rn.map((r, i) => padR(r, rw) + cells.map((c, j) => " " + padL(c[i], w[j])).join("")));
    if (cut) out.push({ note: "… and " + cut.toLocaleString("en-US") + " more rows. Use head() to see the first ones." });
    return out;
  }
  const sig = (x, d) => String(Number(x.toPrecision(d)));
  const question = (s, d, right) => s.name + ((s.less !== !!right) ? "< " : ">=") + sig(s.cut, d);   // the label of a branch, as rpart writes it
  function printTree(x) {
    const nodes = x.nodes, nw = Math.max(...nodes.map((n) => String(n.id).length)), dw = Math.max(...nodes.map((n) => String(n.loss).length));
    const probs = [].concat(...nodes.map((n) => n.counts.map((c) => c / n.n))), dec = Math.max(7, ...probs.map((v) => decimals(v, 7)));
    const byId = new Map(nodes.map((n) => [n.id, n]));
    return ["n= " + nodes[0].n + " ", "", "node), split, n, loss, yval, (yprob)", "      * denotes terminal node", ""].concat(nodes.map((n) => {
      const depth = Math.floor(Math.log2(n.id)), up = byId.get(n.id >> 1);
      return "  ".repeat(depth) + padL(String(n.id), nw) + ") " + (up ? question(up.split, 7, n.id % 2 === 1) : "root") + " " + n.n + " " + padL(String(n.loss), dw) + " " + x.levels[n.yval] +
        " (" + n.counts.map((c) => (c / n.n).toFixed(dec)).join(" ") + ") " + (n.split ? " " : "*");
    }));
  }
  // rpart() for a class (method = "class"), as the package grows it: the Gini index, minsplit 20,
  // minbucket 7, and a branch stays only when it makes the errors fewer by cp (0.01) of the root.
  function growTree(vars, y, levels, o) {
    const K = levels.length, edge = o.minbucket;
    const info = (idx) => { const counts = new Array(K).fill(0); idx.forEach((i) => { counts[y[i]]++; }); let yval = 0; counts.forEach((c, k) => { if (c > counts[yval]) yval = k; }); return { n: idx.length, counts, yval, loss: idx.length - counts[yval] }; };
    const imp = (c, n) => c.reduce((s, v) => s + (v / n) * (1 - v / n), 0) * n;
    function best(idx) {
      let top = null;
      for (const v of vars) {
        const s = idx.slice().sort((a, b) => v.x[a] - v.x[b]), left = new Array(K).fill(0), right = new Array(K).fill(0), n = s.length;
        s.forEach((i) => { right[y[i]]++; });
        const total = imp(right, n); let low = total, hit = null;
        for (let i = 0; n - i > edge; i++) {
          right[y[s[i]]]--; left[y[s[i]]]++;
          const nl = i + 1, nr = n - nl;
          if (nr < edge) break;
          if (nl >= edge && v.x[s[i + 1]] !== v.x[s[i]]) {
            const t = imp(left, nl) + imp(right, nr);
            if (t < low - 1e-11) { low = t; const mean = (c, m) => c.reduce((a, q, k) => a + q * k, 0) / m; hit = { name: v.name, cut: (v.x[s[i]] + v.x[s[i + 1]]) / 2, less: mean(left, nl) < mean(right, nr) }; }
          }
        }
        if (hit && (!top || total - low > top.gain + 1e-11)) top = Object.assign(hit, { gain: total - low, x: v.x });
      }
      return top;
    }
    const root = info(y.map((_, i) => i)), alpha = o.cp * root.loss;
    function part(me, id, idx) {   // returns [the risk of the branch, its splits]
      const give = Math.min(me.loss, me.cp);
      const leaf = () => { me.cp = alpha; me.split = null; me.kids = null; return [me.loss, 0]; };
      if (idx.length < o.minsplit || give <= alpha || id >= 2 ** o.maxdepth) return leaf();
      const s = best(idx); if (!s) return leaf();
      const goes = (i) => (s.less ? s.x[i] < s.cut : s.x[i] >= s.cut), li = idx.filter(goes), ri = idx.filter((i) => !goes(i));
      const L = info(li), R = info(ri);
      L.cp = give - alpha; let [lr, ls] = part(L, 2 * id, li);
      R.cp = Math.min(Math.max((me.loss - lr) / (ls + 1), me.loss - L.loss), me.cp) - alpha; let [rr, rs] = part(R, 2 * id + 1, ri);
      const cp = () => (me.loss - (lr + rr)) / (ls + rs + 1);
      if (R.cp > L.cp) { if (cp() > L.cp) { lr = L.loss; ls = 0; if (cp() > R.cp) { rr = R.loss; rs = 0; } } }
      else if (cp() > R.cp) { rr = R.loss; rs = 0; if (cp() > L.cp) { lr = L.loss; ls = 0; } }
      me.cp = cp();
      if (me.cp <= alpha) return leaf();
      me.split = { name: s.name, cut: s.cut, less: s.less }; me.kids = [L, R];
      return [lr + rr, ls + rs + 1];
    }
    root.cp = root.loss; part(root, 1, y.map((_, i) => i));
    const nodes = [];
    (function walk(n, id, top) { const cp = Math.min(n.cp, top), open = n.kids && cp > alpha; nodes.push({ id, n: n.n, counts: n.counts, yval: n.yval, loss: n.loss, split: open ? n.split : null }); if (open) { walk(n.kids[0], 2 * id, cp); walk(n.kids[1], 2 * id + 1, cp); } })(root, 1, Infinity);
    return { t: "tree", nodes, levels, vars: vars.map((v) => v.name) };
  }

  // ---------- Tokens ----------
  const OPS = ["<<-", "<-", "->", "<=", ">=", "==", "!=", "&&", "||", "<", ">", "=", "+", "-", "*", "/", "^", "!", "&", "|", "$", "(", ")", "[", "]", ",", ":", "~", "?", "@"];
  function tokenize(src) {
    const toks = []; let i = 0;
    while (i < src.length) {
      const c = src[i];
      if (c === " " || c === "\t" || c === "\r") { i++; continue; }
      if (c === "#") { while (i < src.length && src[i] !== "\n") i++; continue; }
      if (c === "\n" || c === ";") { toks.push({ k: "nl", s: c, at: i }); i++; continue; }
      if (c === '"' || c === "'") {
        let j = i + 1, s = "";
        while (j < src.length && src[j] !== c) {
          if (src[j] === "\\" && j + 1 < src.length) { const e = src[j + 1]; s += e === "n" ? "\n" : e === "t" ? "\t" : e; j += 2; } else { s += src[j]; j++; }
        }
        if (j >= src.length) throw new Incomplete();
        toks.push({ k: "str", v: s, at: i, end: j + 1 }); i = j + 1; continue;
      }
      if (c === "`") {
        const j = src.indexOf("`", i + 1);
        if (j < 0) throw new Incomplete();
        toks.push({ k: "id", v: src.slice(i + 1, j), at: i, end: j + 1 }); i = j + 1; continue;
      }
      const num = /^(\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)(L?)/.exec(src.slice(i));
      if (num && (/\d/.test(c) || (c === "." && /\d/.test(src[i + 1] || "")))) {
        toks.push({ k: "num", v: Number(num[1]), int: !!num[2], at: i, end: i + num[0].length }); i += num[0].length; continue;
      }
      const id = /^[A-Za-z.][A-Za-z0-9._]*/.exec(src.slice(i));
      if (id) {
        const w = id[0];
        const kw = { TRUE: true, FALSE: false, T: undefined, NA: null, NULL: "null", Inf: Infinity };
        if (w in kw && w !== "T") toks.push({ k: "const", v: kw[w], s: w, at: i, end: i + w.length });
        else toks.push({ k: "id", v: w, at: i, end: i + w.length });
        i += w.length; continue;
      }
      if (c === "%") {
        const j = src.indexOf("%", i + 1);
        if (j < 0) throw new RError('unexpected input in "' + src.slice(0, i + 1) + '"');
        toks.push({ k: "op", v: src.slice(i, j + 1), at: i, end: j + 1 }); i = j + 1; continue;
      }
      const op = OPS.find((o) => src.startsWith(o, i));
      if (op) { toks.push({ k: "op", v: op, at: i, end: i + op.length }); i += op.length; continue; }
      // Anything else (a curly quote “ ” from a PDF, an Arabic letter): R stops here.
      throw new RError('unexpected input in "' + src.slice(0, i + 1) + '"');
    }
    toks.push({ k: "eof", at: src.length });
    return toks;
  }

  // ---------- Parser (one line, or several lines with a bracket open) ----------
  // Precedence, as in R: ?  =  <-  ~  ||/|  &&/&  !  comparison  +-  */  %%  :  unary-  ^  $ ( [
  function parse(src) {
    const toks = tokenize(src);
    let p = 0, depth = 0;
    const peek = () => toks[p];
    const unexpected = (t) => {
      if (t.k === "eof") throw new Incomplete();
      const what = t.k === "id" ? "symbol" : t.k === "num" ? "numeric constant" : t.k === "str" ? "string constant" :
        t.k === "const" ? (t.s === "NULL" ? "NULL_CONST" : "numeric constant") : t.k === "nl" ? "end of line" : "'" + t.v + "'";
      const what2 = t.k === "const" && (t.s === "TRUE" || t.s === "FALSE") ? "numeric constant" : what;
      throw new RError("unexpected " + what2 + ' in "' + src.slice(0, t.end || t.at + 1).replace(/\n/g, "\n") + '"');
    };
    const skipNl = () => { if (depth) while (peek().k === "nl") p++; };
    const isOp = (v) => peek().k === "op" && peek().v === v;
    function expr(minPrec = 0) {
      skipNl();
      let left = unary();
      for (;;) {
        skipNl();
        const t = peek();
        if (t.k !== "op") break;
        const info = BIN[t.v];
        if (!info || info.p < minPrec) break;
        p++;
        skipNl();
        if (peek().k === "eof" || (peek().k === "nl" && !depth)) throw new Incomplete();
        const right = expr(info.right ? info.p : info.p + 1);
        left = { k: "bin", op: t.v, a: left, b: right, at: t.at };
      }
      return left;
    }
    const BIN = {
      "=": { p: 1, right: true }, "<-": { p: 2, right: true }, "<<-": { p: 2, right: true }, "->": { p: 2 },
      "~": { p: 3 }, "||": { p: 4 }, "|": { p: 4 }, "&&": { p: 5 }, "&": { p: 5 },
      "==": { p: 7 }, "!=": { p: 7 }, "<": { p: 7 }, ">": { p: 7 }, "<=": { p: 7 }, ">=": { p: 7 },
      "+": { p: 8 }, "-": { p: 8 }, "*": { p: 9 }, "/": { p: 9 }, ":": { p: 11 }, "^": { p: 13, right: true },
    };
    function unary() {
      const t = peek();
      if (t.k === "op" && (t.v === "-" || t.v === "+")) { p++; return { k: "neg", sign: t.v, a: expr(12) }; }
      if (t.k === "op" && t.v === "!") { p++; return { k: "not", a: expr(6) }; }
      if (t.k === "op" && /^%.*%$/.test(t.v)) unexpected(t);
      return postfix(primary());
    }
    function primary() {
      const t = peek();
      if (t.k === "num") { p++; return { k: "num", v: t.v, int: t.int }; }
      if (t.k === "str") { p++; return { k: "str", v: t.v }; }
      if (t.k === "const") { p++; return { k: "const", v: t.v, s: t.s }; }
      if (t.k === "id") { p++; return { k: "id", v: t.v, at: t.at }; }
      if (t.k === "op" && t.v === "(") { p++; depth++; const e = expr(); skipNl(); if (!isOp(")")) unexpected(peek()); p++; depth--; return { k: "paren", a: e }; }
      unexpected(t);
    }
    function postfix(e) {
      for (;;) {
        const t = peek();
        if (t.k === "op" && t.v === "(") {
          p++; depth++;
          const args = [];
          skipNl();
          if (!isOp(")")) {
            for (;;) {
              skipNl();
              let name = null;
              if ((peek().k === "id" || peek().k === "str") && toks[p + 1].k === "op" && toks[p + 1].v === "=") { name = peek().v; p += 2; }
              skipNl();
              if (isOp(",") || isOp(")")) args.push({ name, e: null });
              else args.push({ name, e: expr(2) });
              skipNl();
              if (isOp(",")) { p++; continue; }
              if (isOp(")")) break;
              unexpected(peek());
            }
          }
          p++; depth--;
          e = { k: "call", f: e, args, src: null, at: e.at };
          continue;
        }
        if (t.k === "op" && t.v === "$") {
          p++;
          const n = peek();
          if (n.k !== "id" && n.k !== "str") unexpected(n);
          p++; e = { k: "dollar", a: e, name: n.v };
          continue;
        }
        if (t.k === "op" && t.v === "[") { p++; depth++; let d = 1; while (d && peek().k !== "eof") { if (isOp("[")) d++; if (isOp("]")) d--; p++; } if (d) throw new Incomplete(); depth--; e = { k: "index", a: e }; continue; }
        return e;
      }
    }
    const stmts = [];
    for (;;) {
      while (peek().k === "nl") p++;
      if (peek().k === "eof") break;
      const start = peek().at;
      const e = expr();
      const t = peek();
      if (t.k !== "nl" && t.k !== "eof") unexpected(t);
      stmts.push({ e, src: src.slice(start, t.at).trim() });
    }
    return stmts;
  }

  // ---------- Known R functions that the lab does not need ----------
  // DOLLAR: " and $ makes a column" from Lab 5 (the lab that makes a column with $).
  const DPLYR = "filter(), select(), mutate() and arrange() are in the package dplyr, for a later lab: today subset() keeps the rowsDOLLAR.";
  const GROUPS = "group_by() and summarise() are in the package dplyr. These labs need no package: tapply() gives the total of each group (Lab 6).";
  const LATER = {
    filter: DPLYR, select: DPLYR, mutate: DPLYR, arrange: DPLYR,
    group_by: GROUPS, summarise: GROUPS, summarize: GROUPS, ggplot: "ggplot() is in the package ggplot2. These labs need no package: barplot() draws the charts (Lab 6).",
    library: "LAB needs no package: everything today is in R itself.", require: "LAB needs no package: everything today is in R itself.",
    "install.packages": "LAB needs no package: everything today is in R itself.",
    setwd: "The project sets the folder for you: no setwd() needed.", q: "Not in the R Lab: close the tab instead.", quit: "Not in the R Lab: close the tab instead.",
  };
  const KNOWN = "str table plot hist barplot aggregate unique sort order rev paste paste0 seq rep sapply lapply apply which factor as.numeric as.character as.integer as.Date nchar toupper tolower read.table data.frame list matrix cat format colMeans rowSums colSums quantile sd var cor lm merge rbind cbind ifelse Sys.time Sys.Date typeof levels any all abs sqrt exp log glimpse rownames prop.table cumsum range table tapply with within transform order sample set.seed head.matrix duplicated complete.cases na.omit help example print.data.frame file.exists list.files dir readLines writeLines source save load readRDS saveRDS png jpeg pdf dev.off par legend text abline lines points axis title pie boxplot colors months weekdays strftime".split(" ");

  // The colours of R by name (colors() without the numbered ones): barplot(col = "steelblue").
  const R_COLORS = Object.fromEntries("white:FFFFFF aliceblue:F0F8FF antiquewhite:FAEBD7 aquamarine:7FFFD4 azure:F0FFFF beige:F5F5DC bisque:FFE4C4 black:000000 blanchedalmond:FFEBCD blue:0000FF blueviolet:8A2BE2 brown:A52A2A burlywood:DEB887 cadetblue:5F9EA0 chartreuse:7FFF00 chocolate:D2691E coral:FF7F50 cornflowerblue:6495ED cornsilk:FFF8DC cyan:00FFFF darkblue:00008B darkcyan:008B8B darkgoldenrod:B8860B darkgray:A9A9A9 darkgreen:006400 darkkhaki:BDB76B darkmagenta:8B008B darkolivegreen:556B2F darkorange:FF8C00 darkorchid:9932CC darkred:8B0000 darksalmon:E9967A darkseagreen:8FBC8F darkslateblue:483D8B darkslategray:2F4F4F darkturquoise:00CED1 darkviolet:9400D3 deeppink:FF1493 deepskyblue:00BFFF dimgray:696969 dodgerblue:1E90FF firebrick:B22222 floralwhite:FFFAF0 forestgreen:228B22 gainsboro:DCDCDC ghostwhite:F8F8FF gold:FFD700 goldenrod:DAA520 gray:BEBEBE green:00FF00 greenyellow:ADFF2F honeydew:F0FFF0 hotpink:FF69B4 indianred:CD5C5C ivory:FFFFF0 khaki:F0E68C lavender:E6E6FA lavenderblush:FFF0F5 lawngreen:7CFC00 lemonchiffon:FFFACD lightblue:ADD8E6 lightcoral:F08080 lightcyan:E0FFFF lightgoldenrod:EEDD82 lightgoldenrodyellow:FAFAD2 lightgray:D3D3D3 lightgreen:90EE90 lightpink:FFB6C1 lightsalmon:FFA07A lightseagreen:20B2AA lightskyblue:87CEFA lightslateblue:8470FF lightslategray:778899 lightsteelblue:B0C4DE lightyellow:FFFFE0 limegreen:32CD32 linen:FAF0E6 magenta:FF00FF maroon:B03060 mediumaquamarine:66CDAA mediumblue:0000CD mediumorchid:BA55D3 mediumpurple:9370DB mediumseagreen:3CB371 mediumslateblue:7B68EE mediumspringgreen:00FA9A mediumturquoise:48D1CC mediumvioletred:C71585 midnightblue:191970 mintcream:F5FFFA mistyrose:FFE4E1 moccasin:FFE4B5 navajowhite:FFDEAD navy:000080 navyblue:000080 oldlace:FDF5E6 olivedrab:6B8E23 orange:FFA500 orangered:FF4500 orchid:DA70D6 palegoldenrod:EEE8AA palegreen:98FB98 paleturquoise:AFEEEE palevioletred:DB7093 papayawhip:FFEFD5 peachpuff:FFDAB9 peru:CD853F pink:FFC0CB plum:DDA0DD powderblue:B0E0E6 purple:A020F0 red:FF0000 rosybrown:BC8F8F royalblue:4169E1 saddlebrown:8B4513 salmon:FA8072 sandybrown:F4A460 seagreen:2E8B57 seashell:FFF5EE sienna:A0522D skyblue:87CEEB slateblue:6A5ACD slategray:708090 snow:FFFAFA springgreen:00FF7F steelblue:4682B4 tan:D2B48C thistle:D8BFD8 tomato:FF6347 turquoise:40E0D0 violet:EE82EE violetred:D02090 wheat:F5DEB3 whitesmoke:F5F5F5 yellow:FFFF00 yellowgreen:9ACD32".split(" ").map((c) => c.split(":")));

  // ---------- The engine ----------
  function create(opts) {
    const home = opts.home || "~";
    const fs = new Map([[home, new Map()]]);     // folder → (file name → {size, data?})
    let cwd = home;
    const env = new Map();
    const fileName = opts.fileName, url = opts.url, csv = opts.csv;
    const LAB = "Lab " + (opts.lab || 4);
    const attached = new Set(); let canvas = null;   // the packages of library(); the last drawing (text() writes on it)
    const csvSize = new Blob([csv]).size;
    let lines, warnings, view, width, ok, events;

    const folder = (d) => { if (!fs.has(d)) fs.set(d, new Map()); return fs.get(d); };
    const callText = (e) => deparse(e);
    function deparse(e) {
      if (!e) return "";
      switch (e.k) {
        case "num": return String(e.v) + (e.int ? "L" : "");
        case "str": return quote(e.v);
        case "const": return e.s;
        case "id": return /^[A-Za-z.][A-Za-z0-9._]*$/.test(e.v) ? e.v : "`" + e.v + "`";
        case "paren": return "(" + deparse(e.a) + ")";
        case "neg": return e.sign + deparse(e.a);
        case "not": return "!" + deparse(e.a);
        case "dollar": return deparse(e.a) + "$" + e.name;
        case "index": return deparse(e.a) + "[...]";
        case "bin": return deparse(e.a) + " " + e.op + " " + deparse(e.b);
        case "call": return deparse(e.f) + "(" + e.args.map((a) => (a.name ? a.name + " = " : "") + deparse(a.e)).join(", ") + ")";
      }
      return "";
    }

    // Match the arguments of a call to the names of a function (positional, then by name).
    function match(args, formals) {
      const out = {}, rest = [];
      for (const a of args) if (a.name && formals.includes(a.name)) out[a.name] = a.e; else if (a.name) rest.push(a);
      const free = formals.filter((f) => !(f in out) && f !== "...");
      let i = 0;
      for (const a of args) if (!a.name) { if (i < free.length) out[free[i++]] = a.e; else rest.push(a); }
      out["..."] = rest;
      return out;
    }

    function evalIn(e, scope) {
      switch (e.k) {
        case "num": return NUM([e.v], e.int);
        case "str": return CHR([e.v]);
        case "const":
          if (e.v === "null") return NULLV;
          if (e.v === null) return LGL([null]);
          if (e.v === Infinity) return NUM([Infinity]);
          return LGL([e.v]);
        case "paren": return evalIn(e.a, scope);
        case "id": return lookup(e.v, scope);
        case "dollar": {
          const x = evalIn(e.a, scope);
          if (x.t === "null") return NULLV;
          if (x.t === "tree") throw note("The parts of a tree are not in the R Lab: type its name, tree, to read it.");
          if (x.t !== "df") throw new RError("$ operator is invalid for atomic vectors", deparse(e));
          const j = x.names.indexOf(e.name);
          if (j < 0) { const pm = x.names.filter((n) => n.startsWith(e.name)); return pm.length === 1 ? x.cols[x.names.indexOf(pm[0])] : NULLV; }
          return x.cols[j];
        }
        case "neg": {
          const x = evalIn(e.a, scope);
          if (x.t === "lgl") return NUM(x.v.map((v) => (isNA(v) ? null : e.sign === "-" ? -Number(v) : Number(v))), true);
          if (x.t !== "num") throw new RError("invalid argument to unary operator", deparse(e));
          return NUM(x.v.map((v) => (isNA(v) ? null : e.sign === "-" ? -v : v)), x.int);
        }
        case "not": {
          const x = evalIn(e.a, scope);
          if (x.t !== "lgl" && x.t !== "num") throw new RError("invalid argument type", deparse(e));
          return LGL(x.v.map((v) => (isNA(v) ? null : !v)));
        }
        case "bin": return binary(e, scope);
        case "call": return call(e, scope);
        case "index": throw note("Square brackets [ ] are not in " + LAB + ": use subset() to keep rows.");
      }
      throw new RError("cannot evaluate this");
    }
    function lookup(name, scope) {
      if (scope && scope.has(name)) return scope.get(name);
      if (env.has(name)) return env.get(name);
      if (FUN[name] || LATER[name] || KNOWN.includes(name)) return { t: "fn", name };
      throw new RError("object '" + name + "' not found", scope ? "eval(e, x, parent.frame())" : null);
    }
    const asNums = (x, e) => {
      if (x.t === "num") return x.v;
      if (x.t === "lgl") return x.v.map((v) => (isNA(v) ? null : Number(v)));
      throw new RError("non-numeric argument to binary operator", deparse(e));
    };
    function binary(e, scope) {
      if (e.op === "<-" || e.op === "=" || e.op === "<<-" || e.op === "->") {
        const target = e.op === "->" ? e.b : e.a, value = e.op === "->" ? e.a : e.b;
        if (target.k === "str") target.k = "id";
        if (target.k === "dollar") return setColumn(target, value, scope);
        if (target.k !== "id") throw new RError("invalid (do_set) left-hand side to assignment", null);
        const v = evalIn(value, scope);
        if (v.t === "fn") throw note("A function cannot be stored here: add its brackets, for example nrow(sales).");
        env.set(target.v, v);
        events.push({ assign: target.v });
        return { invisible: true, value: v };
      }
      if (e.op === "~") { if ((opts.lab || 4) < 7) throw note("A formula (~) is not in " + LAB + "."); return { t: "formula", e, text: deparse(e) }; }
      const a = plain(evalIn(e.a, scope)), b = plain(evalIn(e.b, scope));
      if ([a, b].some((x) => ["tree", "tab", "mat", "formula"].includes(x.t))) throw note("This needs lists of values, for example guess == real.");
      const n = Math.max(len(a), len(b));
      const at = (x, i) => x.v[i % x.v.length];
      if (a.t === "df" || b.t === "df") throw note("A whole table cannot go into a comparison here: name a column, for example Quantity < 0 inside subset().");
      if (["==", "!=", "<", ">", "<=", ">="].includes(e.op)) {
        if (!len(a) || !len(b)) return LGL([]);
        const str = a.t === "chr" || b.t === "chr";
        const cmp = (x, y) => {
          if (isNA(x) || isNA(y)) return null;
          if (str) { x = String(typeof x === "boolean" ? (x ? "TRUE" : "FALSE") : x); y = String(typeof y === "boolean" ? (y ? "TRUE" : "FALSE") : y); }
          else { x = Number(x); y = Number(y); }
          switch (e.op) { case "==": return x === y; case "!=": return x !== y; case "<": return x < y; case ">": return x > y; case "<=": return x <= y; default: return x >= y; }
        };
        return LGL(Array.from({ length: n }, (_, i) => cmp(at(a, i), at(b, i))));
      }
      if (["&", "|", "&&", "||"].includes(e.op)) {
        const la = a.t === "chr" || b.t === "chr";
        if (la) throw new RError("operations are possible only for numeric, logical or complex types", deparse(e));
        const and = e.op[0] === "&";
        const m = e.op.length === 2 ? 1 : n;
        return LGL(Array.from({ length: m }, (_, i) => {
          const x = at(a, i), y = at(b, i);
          if (and) { if (x === false || y === false || x === 0 || y === 0) return false; if (isNA(x) || isNA(y)) return null; return true; }
          if (x === true || y === true || (typeof x === "number" && x !== 0 && !isNA(x)) || (typeof y === "number" && y !== 0 && !isNA(y))) return true;
          if (isNA(x) || isNA(y)) return null; return false;
        }));
      }
      if (a.t === "null" || b.t === "null") { const o = a.t === "null" ? b : a; if (o.t === "chr") throw new RError("non-numeric argument to binary operator", deparse(e)); return NUM([], !!o.int || o.t === "lgl" || o.t === "null"); }
      const xa = asNums(a, e), xb = asNums(b, e);
      if (!xa.length || !xb.length) return NUM([]);
      const f = { "+": (x, y) => x + y, "-": (x, y) => x - y, "*": (x, y) => x * y, "/": (x, y) => x / y, "^": (x, y) => x ** y }[e.op];
      if (e.op === ":") { const s = xa[0], t = xb[0], out = []; for (let v = s; s <= t ? v <= t : v >= t; v += s <= t ? 1 : -1) out.push(v); return NUM(out, true); }
      const int = a.int && b.int && e.op !== "/" && e.op !== "^";
      const nm = a.names && a.v.length === n ? a : b.names && b.v.length === n ? b : null;   // the names of the groups stay
      const keepNames = (x) => (nm ? Object.assign(x, { names: nm.names, d1: nm.d1 }) : x);
      return keepNames(NUM(Array.from({ length: n }, (_, i) => { const x = xa[i % xa.length], y = xb[i % xb.length]; return isNA(x) || isNA(y) ? null : f(x, y); }), int));
    }
    // A factor compares by its words, as in R.
    const plain = (x) => (x.t === "fac" ? CHR(x.v) : x);
    const len = (x) => (x.t === "tree" ? 14 : x.t === "mat" ? x.cols.length * x.rn.length : x.t === "df" ? x.names.length : x.t === "null" ? 0 : x.v.length);
    // sales$Revenue <- sales$Quantity * sales$Price: a new column (or a new value of a column), as R does.
    function setColumn(target, value, scope) {
      if (target.a.k !== "id") throw note("In " + LAB + ", a new column goes into a table by its name, for example clean$Revenue <- clean$Quantity * clean$Price.");
      const name = target.a.v;
      if (!env.has(name)) throw new RError("object '" + name + "' not found", null);
      const df = env.get(name);
      if (df.t !== "df") throw note("$ makes a column of a table (a data frame), for example clean$Revenue.");
      const v = evalIn(value, scope);
      if (v.t === "df" || v.t === "fn") throw note("A column gets a list of values, for example clean$Quantity * clean$Price.");
      const out = { t: "df", names: df.names.slice(), cols: df.cols.slice(), rn: df.rn, nrow: df.nrow };
      const j = out.names.indexOf(target.name);
      if (v.t === "null") {
        if (j >= 0) { out.names.splice(j, 1); out.cols.splice(j, 1); }
      } else {
        const n = v.v.length;
        if (n !== df.nrow && (n === 0 || n > df.nrow || df.nrow % n !== 0))
          throw new RError("replacement has " + n + " row" + (n === 1 ? "" : "s") + ", data has " + df.nrow, "`$<-.data.frame`(`*tmp*`, " + target.name + ", value = " + (n ? deparse(value) : v.t === "chr" ? "character(0)" : v.int ? "integer(0)" : "numeric(0)") + ")");
        const col = Object.assign({}, v, { v: Array.from({ length: df.nrow }, (_, i) => v.v[i % n]), names: undefined });
        if (j >= 0) out.cols[j] = col; else { out.names.push(target.name); out.cols.push(col); }
      }
      env.set(name, out);
      events.push({ assign: name, column: target.name });
      return { invisible: true, value: v };
    }
    // write.csv(x, file, row.names = TRUE): the text that R writes (numbers with 15 digits, text in quotes, NA).
    function csvText(df, rowNames) {
      const q = (s) => '"' + String(s).replace(/"/g, '""') + '"';
      const cell = (c, i) => {
        const x = c.v[i];
        if (isNA(x)) return "NA";
        if (c.t === "chr") return q(x);
        if (c.t === "lgl") return x ? "TRUE" : "FALSE";
        if (c.int) return String(x);
        return String(Number(x.toPrecision(15)));
      };
      const out = [(rowNames ? ['""'] : []).concat(df.names.map(q)).join(",")];
      for (let i = 0; i < df.nrow; i++) out.push((rowNames ? [q(df.rn[i])] : []).concat(df.cols.map((c) => cell(c, i))).join(","));
      return out.join("\n") + "\n";
    }
    function note(msg) { const err = new RError(msg); err.note = true; return err; }

    function call(e, scope) {
      if (e.f.k !== "id") throw note("Not in " + LAB + ".");
      const name = e.f.v;
      const ct = callText(e);
      if (env.has(name) && env.get(name).t !== "fn") {
        if (!FUN[name]) throw new RError('could not find function "' + name + '"', ct);
      }
      if (LATER[name] && !(FUN[name] && (opts.lab || 4) >= 7)) throw note(LATER[name].replace("LAB", LAB).replace("DOLLAR", (opts.lab || 4) >= 5 ? " and $ makes a column" : ""));
      if (RPART[name] && (opts.lab || 4) >= 7 && !attached.has("rpart")) throw new RError('could not find function "' + name + '"', ct);
      if (!FUN[name]) {
        if (KNOWN.includes(name)) throw note(name + "() is a real R function, but the R Lab runs only the R of " + LAB + ". In RStudio it works.");
        throw new RError('could not find function "' + name + '"', ct);
      }
      return FUN[name](e.args, scope, ct, e);
    }
    const RPART = { rpart: true };   // the functions of a package: only after library()
    const need = (m, arg, fn, ct) => { if (!m[arg]) throw new RError('argument "' + arg + '" is missing, with no default', ct); return m[arg]; };
    const ev = (x, scope) => evalIn(x, scope);
    const str1 = (v, what, ct) => { if (v.t !== "chr" || v.v.length !== 1) throw new RError("invalid '" + what + "' argument", ct); return v.v[0]; };
    const num1 = (v, dflt) => (v && v.t === "num" && v.v.length ? v.v[0] : v && v.t === "lgl" ? Number(v.v[0]) : dflt);
    const dfOnly = (x, fn) => { if (x.t !== "df") throw note(fn + "() is for a table (a data frame) in this lab, for example " + fn + "(sales)."); return x; };
    const filePath = (f) => (f.startsWith("~/") || f.startsWith("C:") ? f : cwd + "/" + f);

    const FUN = {
      "download.file": (args, scope, ct) => {
        const m = match(args, ["url", "destfile", "method", "quiet", "mode"]);
        const u = str1(ev(need(m, "url", "", ct), scope), "url", ct);
        const dest = str1(ev(need(m, "destfile", "", ct), scope), "destfile", ct);
        lines.push({ k: "out", t: "trying URL '" + u + "'" });
        const host = (/^https?:\/\/([^/]+)/i.exec(u) || [])[1];
        if (!host) {
          throw Object.assign(new RError("cannot open URL '" + u + "'", ct), { warn: "In " + ct + " :\n  URL '" + u + "': status was 'URL rejected: Malformed input to a URL function'" });
        }
        if (u !== url) {
          const site = host.toLowerCase() === new URL(url).host;
          throw Object.assign(new RError("cannot open URL '" + u + "'", ct),
            { warn: "In " + ct + " :\n  " + (site ? "cannot open URL '" + u + "': HTTP status was '404 Not Found'" : "URL '" + u + "': status was 'Couldn't resolve host name'") });
        }
        const mb = (csvSize / 1048576).toFixed(1);
        lines.push({ k: "out", t: "Content type 'text/csv; charset=utf-8' length " + csvSize + " bytes (" + mb + " MB)" });
        lines.push({ k: "out", t: "==================================================" });
        lines.push({ k: "out", t: "downloaded " + mb + " MB" });
        lines.push({ k: "out", t: "" });
        folder(cwd).set(dest, { size: csvSize, data: true, when: new Date() });
        events.push({ file: dest });
        return { invisible: true, value: NUM([0], true) };
      },
      "write.csv": (args, scope, ct) => {
        const m = match(args, ["x", "file", "row.names", "..."]);
        const x = ev(need(m, "x", "", ct), scope);
        if (!m.file) throw note("write.csv() needs a file name too, for example write.csv(clean, \"clean_sales.csv\", row.names = FALSE).");
        const f = str1(ev(m.file, scope), "file", ct);
        if (x.t !== "df") throw note("write.csv() saves a table (a data frame) in this lab, for example write.csv(clean, \"clean_sales.csv\", row.names = FALSE).");
        if (!/\.csv$/i.test(f)) lines.push({ k: "note", t: "A CSV file usually ends with .csv, so that Excel opens it." });
        const rn = m["row.names"] ? ev(m["row.names"], scope) : LGL([true]);
        const text = csvText(x, !(rn.t === "lgl" && rn.v[0] === false));
        const path = filePath(f), dir = path.slice(0, path.lastIndexOf("/")), base = path.slice(path.lastIndexOf("/") + 1);
        if (!fs.has(dir)) throw Object.assign(new RError("cannot open the connection", "file(file, ifelse(append, \"a\", \"w\"))"), { warn: "In file(file, ifelse(append, \"a\", \"w\")) :\n  cannot open file '" + f + "': No such file or directory" });
        folder(dir).set(base, { size: new Blob([text]).size, text, rows: x.nrow, when: new Date() });
        events.push({ file: base, written: true });
        return { invisible: true, value: NULLV };
      },
      "read.csv": (args, scope, ct) => {
        const m = match(args, ["file", "header", "sep", "quote", "dec", "fill", "comment.char", "..."]);
        const fv = ev(need(m, "file", "", ct), scope);
        const f = str1(fv, "file", ct);
        if (/^https?:/i.test(f)) {
          if (f !== url) throw Object.assign(new RError("cannot open the connection to '" + f + "'", "file(file, \"rt\")"), { warn: "In file(file, \"rt\") :\n  cannot open URL '" + f + "': HTTP status was '404 Not Found'" });
          return readTable();
        }
        const path = filePath(f), dir = path.slice(0, path.lastIndexOf("/")), base = path.slice(path.lastIndexOf("/") + 1);
        const file = fs.has(dir) && fs.get(dir).get(base);
        if (!file) throw Object.assign(new RError("cannot open the connection", 'file(file, "rt")'), { warn: 'In file(file, "rt") :\n  cannot open file \'' + f + "': No such file or directory" });
        if (file.text) { events.push({ read: true }); return toDf(file.text); }
        if (!file.data) throw note("This file is not the data of the shop.");
        return readTable();
      },
      nrow: (args, scope, ct) => { const x = ev(need(match(args, ["x"]), "x", "", ct), scope); return x.t === "df" ? NUM([x.nrow], true) : NULLV; },
      ncol: (args, scope, ct) => { const x = ev(need(match(args, ["x"]), "x", "", ct), scope); return x.t === "df" ? NUM([x.names.length], true) : NULLV; },
      dim: (args, scope, ct) => { const x = ev(need(match(args, ["x"]), "x", "", ct), scope); return x.t === "df" ? NUM([x.nrow, x.names.length], true) : NULLV; },
      names: (args, scope, ct) => { const x = ev(need(match(args, ["x"]), "x", "", ct), scope); return x.t === "df" ? CHR(x.names.slice()) : x.names ? CHR(x.names.slice()) : NULLV; },
      colnames: (args, scope, ct) => { const x = ev(need(match(args, ["x"]), "x", "", ct), scope); return x.t === "df" ? CHR(x.names.slice()) : NULLV; },
      head: (args, scope, ct) => headTail(args, scope, ct, true),
      tail: (args, scope, ct) => headTail(args, scope, ct, false),
      View: (args, scope, ct, e) => {
        const m = match(args, ["x", "title"]);
        const ex = need(m, "x", "", ct), x = ev(ex, scope);
        view = { title: m.title ? str1(ev(m.title, scope), "title", ct) : deparse(ex), value: x };
        return { invisible: true, value: NULLV };
      },
      print: (args, scope, ct) => ev(need(match(args, ["x", "..."]), "x", "", ct), scope),
      summary: (args, scope, ct) => {
        const x = ev(need(match(args, ["object", "..."]), "object", "", ct), scope);
        if (x.t === "df") throw note("summary() of a whole table is long: in this lab, summary of one column, for example summary(sales$Quantity).");
        if (x.t === "chr") {
          const v = CHR([String(x.v.length), "character", "character"]); v.names = ["Length", "Class", "Mode"]; return v;
        }
        if (x.t !== "num" && x.t !== "lgl") throw note("summary() of this is not in " + LAB + ".");
        const nas = x.v.filter(isNA).length, v = x.v.filter((a) => !isNA(a)).map(Number).sort((a, b) => a - b);
        const q = (pr) => { const h = (v.length - 1) * pr, lo = Math.floor(h); return v[lo] + (h - lo) * ((v[lo + 1] === undefined ? v[lo] : v[lo + 1]) - v[lo]); };
        const vals = [v[0], q(0.25), q(0.5), v.reduce((s, a) => s + a, 0) / v.length, q(0.75), v[v.length - 1]];
        const names = ["Min.", "1st Qu.", "Median", "Mean", "3rd Qu.", "Max."];
        const dec = vals.reduce((mx, a) => Math.max(mx, decimals(a, 4)), 0);
        const s = vals.map((a) => a.toFixed(dec));
        if (nas) { s.push(String(nas)); names.push("NAs"); }
        return { t: "chr", v: s, names, raw: true };
      },
      subset: (args, scope, ct) => {
        const m = match(args, ["x", "subset", "select", "drop", "..."]);
        const x = ev(need(m, "x", "", ct), scope);
        if (x.t !== "df") throw note("subset() keeps the rows of a table in this lab, for example subset(sales, Quantity < 0).");
        const extra = m["..."].filter((a) => a.name);
        for (const a of extra) warnings.push("In subset.data.frame(" + deparse(args[0].e) + ", " + a.name + " = " + deparse(a.e) + ") :\n extra argument '" + a.name + "' will be disregarded");
        if (!m.subset) return x;
        const sc = new Map(x.names.map((n, j) => [n, x.cols[j]]));
        const cond = evalIn(m.subset, sc);
        if (cond.t !== "lgl") throw new RError("'subset' must be logical", "subset.data.frame(" + deparse(args[0].e) + ", " + deparse(m.subset) + ")");
        const idx = [];
        for (let i = 0; i < x.nrow; i++) if (cond.v[i % cond.v.length] === true) idx.push(i);
        return dfRows(x, idx);
      },
      length: (args, scope, ct) => NUM([len(ev(need(match(args, ["x"]), "x", "", ct), scope))], true),
      sum: (args, scope, ct) => agg(args, scope, ct, "sum"), mean: (args, scope, ct) => agg(args, scope, ct, "mean"),
      median: (args, scope, ct) => agg(args, scope, ct, "median"), min: (args, scope, ct) => agg(args, scope, ct, "min"),
      max: (args, scope, ct) => agg(args, scope, ct, "max"),
      round: (args, scope, ct) => { const m = match(args, ["x", "digits"]); const x = ev(need(m, "x", "", ct), scope), d = num1(m.digits && ev(m.digits, scope), 0);
        if (x.t !== "num") throw new RError("non-numeric argument to mathematical function", ct);
        return Object.assign(NUM(x.v.map((v) => (isNA(v) ? null : Math.round(v * 10 ** d) / 10 ** d)), x.int, x.names), { d1: x.d1 }); },
      "is.na": (args, scope, ct) => { const x = ev(need(match(args, ["x"]), "x", "", ct), scope); if (x.t === "df") throw note("is.na() of one column in this lab, for example is.na(Customer.ID) inside subset()."); return LGL((x.v || []).map(isNA)); },
      c: (args, scope) => {
        const parts = args.map((a) => ev(a.e, scope)).filter((x) => x.t !== "null");
        if (!parts.length) return NULLV;
        if (parts.some((x) => x.t === "df")) throw note("c() of tables is not in " + LAB + ".");
        if (parts.some((x) => x.t === "chr")) return CHR([].concat(...parts.map((x) => (x.t === "chr" ? x.v : x.t === "lgl" ? fmtLgl(x.v) : fmtNum(x).map((s, i) => (isNA(x.v[i]) ? null : String(x.v[i])))))));
        if (parts.every((x) => x.t === "lgl")) return LGL([].concat(...parts.map((x) => x.v)));
        return NUM([].concat(...parts.map((x) => x.v.map((v) => (typeof v === "boolean" ? Number(v) : v)))), parts.every((x) => x.int || x.t === "lgl"));
      },
      class: (args, scope, ct) => { const x = ev(need(match(args, ["x"]), "x", "", ct), scope);
        return CHR([x.t === "df" ? "data.frame" : x.t === "chr" ? "character" : x.t === "lgl" ? "logical" : x.t === "null" ? "NULL" : x.t === "fn" ? "function" : x.t === "fac" ? "factor" : x.t === "tree" ? "rpart" : x.t === "tab" ? "table" : x.t === "formula" ? "formula" : x.int ? "integer" : "numeric"]); },
      getwd: () => CHR([cwd.replace(/^~/, opts.homePath || "C:/Users/student/Documents")]),
      ls: () => CHR([...env.keys()].sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()))),
      rm: (args) => { for (const a of args) if (a.e && a.e.k === "id") { if (!env.has(a.e.v)) warnings.push("In rm(" + a.e.v + ") : object '" + a.e.v + "' not found"); env.delete(a.e.v); events.push({ removed: a.e.v }); } return { invisible: true, value: NULLV }; },
    };
    // ---------- Lab 6: a value for each group, sort, a part of a text, a bar chart ----------
    const alpha = new Intl.Collator("en").compare;
    const FUN6 = {
      tapply: (args, scope, ct) => {
        const m = match(args, ["X", "INDEX", "FUN", "..."]);
        const x = ev(need(m, "X", "", ct), scope), g = ev(need(m, "INDEX", "", ct), scope);
        if (x.t === "df" || g.t === "df") throw note("tapply() needs two columns, for example tapply(clean$Revenue, clean$Country, sum).");
        if (!m.FUN) throw note("tapply() needs a third part: what to do with each group, for example sum.");
        if (len(x) !== len(g)) throw new RError("arguments must have same length", ct);
        const f = m.FUN.k === "id" ? m.FUN.v : m.FUN.k === "str" ? m.FUN.v : "";
        if (!["sum", "mean", "median", "min", "max", "length"].includes(f)) {
          if (f && !FUN[f] && !LATER[f] && !KNOWN.includes(f)) throw new RError("object '" + f + "' not found", null);
          throw note("In the R Lab the third part of tapply() is sum, mean, median, min, max or length.");
        }
        if (x.t === "chr" && f !== "length") throw new RError("invalid 'type' (character) of argument", "FUN(X[[i]], ...)");
        const groups = new Map();
        g.v.forEach((k, i) => { if (isNA(k)) return; const key = g.t === "lgl" ? (k ? "TRUE" : "FALSE") : String(k); if (!groups.has(key)) groups.set(key, []); groups.get(key).push(x.v[i]); });
        const keys = [...groups.keys()].sort(g.t === "num" ? (a, b) => Number(a) - Number(b) : alpha);
        const one = (v) => {
          if (f === "length") return v.length;
          if (v.some(isNA)) return null;
          if (f === "sum" || f === "mean") { const s = v.reduce((a, b) => a + Number(b), 0); return f === "sum" ? s : s / v.length; }
          if (f === "median") { const q = v.map(Number).sort((a, b) => a - b), h = (q.length - 1) / 2; return (q[Math.floor(h)] + q[Math.ceil(h)]) / 2; }
          return v.reduce((a, b) => (f === "min" ? Math.min(a, b) : Math.max(a, b)));
        };
        return Object.assign(NUM(keys.map((k) => one(groups.get(k))), f === "length" || (!!x.int && f !== "mean" && f !== "median"), keys), { d1: true });
      },
      sort: (args, scope, ct) => {
        const m = match(args, ["x", "decreasing", "..."]);
        const x = ev(need(m, "x", "", ct), scope);
        if (x.t === "df") throw note("sort() puts a list of values in order, for example sort(countries, decreasing = TRUE), not a whole table.");
        if (x.t === "null") return NULLV;
        const down = m.decreasing ? ev(m.decreasing, scope).v[0] === true : false;
        const idx = x.v.map((_, i) => i).filter((i) => !isNA(x.v[i]));
        const cmp = x.t === "chr" ? (a, b) => alpha(x.v[a], x.v[b]) : (a, b) => Number(x.v[a]) - Number(x.v[b]);
        idx.sort((a, b) => (down ? cmp(b, a) : cmp(a, b)) || a - b);
        return Object.assign({}, x, { v: idx.map((i) => x.v[i]), names: x.names && idx.map((i) => x.names[i]) });
      },
      substr: (args, scope, ct) => {
        const m = match(args, ["x", "start", "stop"]);
        const x = ev(need(m, "x", "", ct), scope), a = num1(ev(need(m, "start", "", ct), scope), 1), b = num1(ev(need(m, "stop", "", ct), scope), 1);
        if (x.t === "df") throw note("substr() takes a part of one column of text, for example substr(clean$InvoiceDate, 1, 7).");
        if (x.t === "null") return CHR([]);
        const t = x.t === "chr" ? x.v : (x.t === "lgl" ? fmtLgl(x.v) : x.v.map((v) => (isNA(v) ? null : String(v))));
        return CHR(t.map((s) => (isNA(s) ? null : s.slice(Math.max(0, a - 1), Math.max(0, b)))));
      },
      barplot: (args, scope, ct) => {
        const m = match(args, ["height", "names.arg", "main", "col", "las", "xlab", "ylab", "border", "ylim", "..."]);
        if (!m.height) throw new RError('argument "height" is missing, with no default', "barplot.default()");
        const h = ev(m.height, scope);
        if (h.t === "df") throw new RError("'height' must be a vector or a matrix", "barplot.default(" + args.map((a) => (a.name ? a.name + " = " : "") + deparse(a.e)).join(", ") + ")");
        if (h.t !== "num" && h.t !== "lgl") throw note("barplot() needs numbers, for example the totals: barplot(top5).");
        for (const a of m["..."]) if (a.name) throw note(a.name + " = … is not in " + LAB + ": today main (the title), col (the colour) and las = 2 (upright names). In RStudio it works.");
        if (!h.v.length) throw note("There is nothing to draw: this list is empty.");
        const word = (e) => { if (!e) return ""; const v = ev(e, scope); return v.t === "null" || !v.v.length ? "" : String(v.v[0]); };
        const hex = (c) => { if (isNA(c)) return "none"; if (typeof c === "number") return ["#000000", "#DF536B", "#61D04F", "#2297E6", "#28E2E5", "#CD0BBC", "#F5C710", "#9E9E9E"][(c - 1) % 8] || "none";
          if (/^#[0-9A-Fa-f]{6}$/.test(c)) return c; if (R_COLORS[c.toLowerCase()]) return "#" + R_COLORS[c.toLowerCase()];
          if (/^[a-z]+\d+$/i.test(c)) throw note("The R Lab does not have the colour \"" + c + "\". Try steelblue, orange, tomato or darkgreen."); throw new RError("invalid color name '" + c + "'", "rect(y1, x1, y2, x2, ...)"); };
        const col = m.col ? ev(m.col, scope).v.map(hex) : ["#BEBEBE"];
        const names = m["names.arg"] ? ev(m["names.arg"], scope).v.map(String) : h.names ? h.names.slice() : null;
        if (names && names.length !== h.v.length) throw new RError("incorrect number of names", "barplot.default(" + args.map((a) => (a.name ? a.name + " = " : "") + deparse(a.e)).join(", ") + ")");
        events.push({ plot: { v: h.v.map(Number), names, main: word(m.main), xlab: word(m.xlab), ylab: word(m.ylab), col, las: m.las ? num1(ev(m.las, scope), 0) : 0 } });
        return { invisible: true, value: NUM(h.v.map((_, i) => 0.7 + 1.2 * i)) };
      },
    };
    if ((opts.lab || 4) >= 6) Object.assign(FUN, FUN6);
    // ---------- Lab 7: a decision tree, its drawing, its guesses, a table of counts ----------
    const treeOnly = (x, fn) => { if (x.t !== "tree") throw note(fn + "() is for the tree in this lab, for example " + fn + "(tree)."); return x; };
    const flag = (e, scope) => { if (!e) return false; const v = ev(e, scope); return v.v && v.v[0] === true; };
    const attach = (args, scope, ct) => {
      const a = args[0] && args[0].e; if (!a) throw note("Write the name of the package: library(rpart).");
      const n = a.k === "id" || a.k === "str" ? a.v : "";
      if (n !== "rpart" && !/^(stats|graphics|utils|base|methods|datasets|grDevices)$/.test(n)) {
        if (/^(ggplot2|dplyr|tidyverse|readr|rpart\.plot|caret|randomForest|party|tree)$/.test(n)) throw note("The package " + n + " is not in the R Lab. Today needs only library(rpart), which comes with R.");
        throw new RError("there is no package called ‘" + n + "’", ct);
      }
      attached.add(n); events.push({ library: n }); return { invisible: true, value: NULLV };
    };
    const FUN7 = {
      library: attach, require: attach,
      rpart: (args, scope, ct) => {
        const m = match(args, ["formula", "data", "weights", "subset", "na.action", "method", "..."]);
        const f = ev(need(m, "formula", "", ct), scope);
        if (f.t !== "formula") throw note("rpart() starts with a formula: BuyAgain ~ Orders + Days + Revenue.");
        if (!m.data) throw note("rpart() needs the table to learn from: data = train.");
        const d = dfOnly(ev(m.data, scope), "rpart"), o = { cp: 0.01, minsplit: 20, maxdepth: 30 };
        for (const a of m["..."]) { if (!a.name || !(a.name in o) && a.name !== "minbucket") throw note("This part of rpart() is not in the R Lab. Today: the formula and data = train."); o[a.name] = num1(ev(a.e, scope), o[a.name]); }
        if (o.minbucket === undefined) o.minbucket = Math.round(o.minsplit / 3);
        const col = (e) => { if (e.k !== "id") throw note("In this lab the formula holds names of columns: BuyAgain ~ Orders + Days + Revenue."); const j = d.names.indexOf(e.v); if (j >= 0) return d.cols[j]; if (env.has(e.v)) return env.get(e.v); throw new RError("object '" + e.v + "' not found", "eval(predvars, data, env)"); };
        const y = col(f.e.a), xs = [], add = (e) => {
          if (e.k === "paren") return add(e.a);
          if (e.k === "bin" && e.op === "+") { add(e.a); return add(e.b); }
          if (e.k === "id" && e.v === ".") return d.names.forEach((n) => { if (n !== f.e.a.v) add({ k: "id", v: n }); });
          const c = col(e); if (c.t !== "num") throw note("In the R Lab the questions of the tree are about numbers: Orders, Days, Revenue."); if (!xs.some((v) => v.name === e.v)) xs.push({ name: e.v, x: c.v }); };
        add(f.e.b);
        if (y.t !== "chr" && y.t !== "fac") throw note("In this lab the tree guesses a word, yes or no: BuyAgain goes before the sign ~.");
        const levels = y.t === "fac" ? y.levels : [...new Set(y.v)].sort(alpha);
        return growTree(xs, y.v.map((v) => levels.indexOf(v)), levels, o);
      },
      plot: (args, scope, ct) => {
        const m = match(args, ["x", "uniform", "branch", "compress", "nspace", "margin", "minbranch", "main", "..."]);
        const x = treeOnly(ev(need(m, "x", "", ct), scope), "plot");
        if (x.nodes.length < 2) throw new RError("fit is not a tree, just a root", "plot.rpart(" + args.map((a) => (a.name ? a.name + " = " : "") + deparse(a.e)).join(", ") + ")");
        for (const a of ["branch", "compress", "nspace", "minbranch"]) if (m[a]) throw note(a + " = … is not in the R Lab: today uniform, margin and main.");
        if (m["..."].length) throw note("The R Lab draws the tree with uniform, margin and main (the title).");
        canvas = { tree: x, uniform: flag(m.uniform, scope), margin: m.margin ? num1(ev(m.margin, scope), 0) : 0, main: m.main ? String(ev(m.main, scope).v[0]) : "", words: null };
        events.push({ plot: canvas }); return { invisible: true, value: NULLV };
      },
      text: (args, scope, ct) => {
        const m = match(args, ["x", "splits", "label", "FUN", "all", "pretty", "digits", "use.n", "..."]);
        const x = treeOnly(ev(need(m, "x", "", ct), scope), "text");
        if (!canvas || !canvas.tree) throw new RError("no information available on parameters from previous call to plot()", "rpartco(x)");
        canvas = Object.assign({}, canvas, { words: { tree: x, n: flag(m["use.n"], scope) } });
        events.push({ text: canvas }); return { invisible: true, value: NULLV };
      },
      predict: (args, scope, ct) => {
        const m = match(args, ["object", "newdata", "type", "..."]);
        const x = treeOnly(ev(need(m, "object", "", ct), scope), "predict");
        if (!m.newdata) throw note("predict() needs the customers to guess: predict(tree, test, type = \"class\").");
        const d = dfOnly(ev(m.newdata, scope), "predict"), type = m.type ? str1(ev(m.type, scope), "type", ct) : "prob";
        if (type !== "class" && type !== "prob") throw note("In this lab type = \"class\": the word, yes or no.");
        for (const v of x.vars) if (!d.names.includes(v)) throw new RError("object '" + v + "' not found", "eval(predvars, data, env)");
        const byId = new Map(x.nodes.map((n) => [n.id, n]));
        const end = d.rn.map((_, i) => { let n = x.nodes[0]; while (n.split) { const v = d.cols[d.names.indexOf(n.split.name)].v[i], l = n.split.less ? v < n.split.cut : v >= n.split.cut; n = byId.get(2 * n.id + (l ? 0 : 1)); } return n; });
        if (type === "class") return { t: "fac", v: end.map((n) => x.levels[n.yval]), levels: x.levels, names: d.rn.slice() };
        return { t: "mat", rn: d.rn.slice(), cn: x.levels, cols: x.levels.map((_, k) => end.map((n) => n.counts[k] / n.n)) };
      },
      table: (args, scope, ct) => {
        const parts = args.filter((a) => a.e).map((a) => ({ n: a.name || (a.e.k === "id" ? a.e.v : ""), x: ev(a.e, scope) }));
        if (!parts.length) throw new RError("nothing to tabulate", ct);
        if (parts.some((p) => !["chr", "num", "lgl", "fac"].includes(p.x.t)) || parts.length > 2) throw note("table() counts one or two lists of values in this lab, for example table(guess, real).");
        if (parts.length === 2 && len(parts[0].x) !== len(parts[1].x)) throw new RError("all arguments must have the same length", ct);
        const word = (x, v) => (isNA(v) ? null : x.t === "lgl" ? (v ? "TRUE" : "FALSE") : String(v));
        const dims = parts.map(({ x }) => x.levels || [...new Set(x.v.filter((v) => !isNA(v)).map((v) => word(x, v)))].sort(x.t === "num" ? (a, b) => a - b : alpha));
        const n = dims[0].length, v = new Array(n * (dims[1] ? dims[1].length : 1)).fill(0);
        parts[0].x.v.forEach((_, i) => { const a = dims[0].indexOf(word(parts[0].x, parts[0].x.v[i])), b = parts[1] ? dims[1].indexOf(word(parts[1].x, parts[1].x.v[i])) : 0; if (a >= 0 && b >= 0) v[a + b * n]++; });
        return { t: "tab", dims, dn: parts.map((p) => p.n), v };
      },
      "data.frame": (args, scope, ct) => {
        const cols = args.map((a) => { const x = ev(a.e, scope); if (!a.name || !["num", "chr", "lgl", "fac"].includes(x.t)) throw note("In this lab: data.frame(Orders = 1, Days = 200, Revenue = 50)."); return plain(x); });
        const n = Math.max(0, ...cols.map(len));
        if (cols.some((c) => !len(c) || n % len(c))) throw new RError("arguments imply differing number of rows: " + [...new Set(cols.map(len))].join(", "), ct);
        return { t: "df", names: args.map((a) => a.name), cols: cols.map((c) => Object.assign({}, c, { v: Array.from({ length: n }, (_, i) => c.v[i % len(c)]), names: undefined })), rn: Array.from({ length: n }, (_, i) => String(i + 1)), nrow: n };
      },
    };
    if ((opts.lab || 4) >= 7) Object.assign(FUN, FUN7);
    function readTable() {
      const df = toDf(csv);
      events.push({ read: true });
      return df;
    }
    function headTail(args, scope, ct, isHead) {
      const m = match(args, ["x", "n", "..."]);
      const x = ev(need(m, "x", "", ct), scope);
      let n = Math.trunc(num1(m.n && ev(m.n, scope), 6));
      const total = x.t === "df" ? x.nrow : x.t === "mat" ? x.rn.length : len(x);
      if (n < 0) n = Math.max(0, total + n);
      n = Math.min(n, total);
      const idx = isHead ? Array.from({ length: n }, (_, i) => i) : Array.from({ length: n }, (_, i) => total - n + i);
      if (x.t === "df") return dfRows(x, idx);
      if (x.t === "null") return NULLV;
      if (x.t === "mat") return Object.assign({}, x, { rn: idx.map((i) => x.rn[i]), cols: x.cols.map((c) => idx.map((i) => c[i])) });
      if (x.t === "tree" || x.t === "tab" || x.t === "formula") throw note("head() and tail() are for a table or a list of values, for example head(customers).");
      return Object.assign({}, x, { v: idx.map((i) => x.v[i]), names: x.names && idx.map((i) => x.names[i]) });
    }
    function agg(args, scope, ct, f) {
      const m = match(args, ["x", "na.rm", "..."]);
      const parts = [m.x, ...m["..."].map((a) => a.e)].filter(Boolean).map((a) => ev(a, scope));
      const narm = m["na.rm"] ? ev(m["na.rm"], scope).v[0] === true : false;
      let vals = [];
      for (const x of parts) {
        if (x.t === "fac" && f === "mean") { warnings.push("In mean.default(" + deparse(m.x) + ") :\n  argument is not numeric or logical: returning NA"); return NUM([null]); }
        if (["fac", "tree", "tab", "mat", "formula"].includes(x.t)) throw note(f + "() needs numbers, or TRUE and FALSE: for example mean(guess == real).");
        if (x.t === "chr" && f === "mean") { warnings.push("In mean.default(" + deparse(m.x) + ") :\n  argument is not numeric or logical: returning NA"); return NUM([null]); }
        if (x.t === "df") throw note(f + "() of one column in this lab, for example " + f + "(sales$Quantity).");
        if (x.t === "chr") { if (f === "min" || f === "max") throw note(f + "() of text is not in " + LAB + "."); throw new RError("invalid 'type' (character) of argument", ct); }
        vals = vals.concat(x.v.map((v) => (typeof v === "boolean" ? Number(v) : v)));
      }
      const int = parts.every((x) => x.int || x.t === "lgl");
      if (vals.some(isNA)) { if (!narm) return NUM([null], int && f !== "mean" && f !== "median"); vals = vals.filter((v) => !isNA(v)); }
      if (f === "sum") return NUM([vals.reduce((s, a) => s + a, 0)], int);
      if (f === "mean") return NUM([vals.length ? vals.reduce((s, a) => s + a, 0) / vals.length : NaN]);
      if (f === "median") { const v = vals.slice().sort((a, b) => a - b), h = (v.length - 1) / 2; return NUM([(v[Math.floor(h)] + v[Math.ceil(h)]) / 2], int && Number.isInteger((v[Math.floor(h)] + v[Math.ceil(h)]) / 2)); }
      if (!vals.length) { warnings.push("In " + ct + " :\n  no non-missing arguments to " + f + "; returning " + (f === "min" ? "Inf" : "-Inf")); return NUM([f === "min" ? Infinity : -Infinity]); }
      return NUM([f === "min" ? Math.min(...vals) : Math.max(...vals)], int);
    }

    // ---------- Run one piece of code, as the Console does ----------
    function run(src, o = {}) {
      lines = []; warnings = []; view = null; width = Math.max(40, o.width || 80); ok = true; events = [];
      let stmts;
      try { stmts = parse(src); }
      catch (err) {
        if (err instanceof Incomplete) return { lines: [], more: true, ok: false, events };
        return { lines: [{ k: "err", t: "Error: " + err.message }], ok: false, events, syntax: true };
      }
      const results = [];
      for (const s of stmts) {
        try {
          let r = evalIn(s.e, null);
          let invisible = false;
          if (r && r.invisible) { invisible = true; r = r.value; }
          if (r.t === "fn") {
            lines.push({ k: "note", t: "That is the name of a function. Add its brackets, for example " + r.name + "(sales)." });
            results.push({ src: s.src, ok: true, value: r });
          } else {
            if (!invisible) printOut(r);
            results.push({ src: s.src, ok: true, value: r });
          }
        } catch (err) {
          ok = false;
          if (err.note) lines.push({ k: "note", t: err.message });
          else if (err instanceof RError) {
            lines.push({ k: "err", t: err.call ? "Error in " + err.call + " : " + (("Error in " + err.call + " : " + err.message).length > 77 ? "\n  " : "") + err.message : "Error: " + err.message });
            if (err.warn) lines.push({ k: "warn", t: "In addition: Warning message:\n" + err.warn });
          } else lines.push({ k: "err", t: "Error: " + err.message });
          results.push({ src: s.src, ok: false });
          break;
        }
        if (warnings.length) { lines.push({ k: "warn", t: (warnings.length === 1 ? "Warning message:\n" : "Warning messages:\n") + warnings.join("\n") }); warnings = []; }
      }
      return { lines, ok, view, events, results };
    }
    function printOut(r) {
      if (r.raw) {   // summary(): names above, formatted values under them
        const cw = r.v.reduce((m, s, i) => Math.max(m, s.length, r.names[i].length), 0);
        const w = r.v.map(() => cw);
        let a = "", b = "", used = 0;
        r.v.forEach((s, i) => {
          if (used && used + w[i] + 1 > width) { lines.push({ k: "out", t: a }, { k: "out", t: b }); a = ""; b = ""; used = 0; }
          a += padL(r.names[i], w[i]) + " "; b += padL(s, w[i]) + " "; used += w[i] + 1;
        });
        lines.push({ k: "out", t: a }, { k: "out", t: b });
        return;
      }
      for (const l of printValue(r, width)) lines.push(typeof l === "string" ? { k: "out", t: l } : { k: "note", t: l.note });
    }

    function describe(v) {
      if (v.t === "df") return v.nrow + " obs. of " + v.names.length + " variable" + (v.names.length === 1 ? "" : "s");
      if (v.t === "null") return "NULL";
      if (v.t === "tree") return "List of 14";
      if (v.t === "formula") return v.text;
      if (v.t === "tab") return "'table' int [1:" + v.dims.map((d) => d.length).join(", 1:") + (v.dims.length === 1 ? "(1d)" : "") + "] " + v.v.slice(0, 10).join(" ");
      if (v.t === "mat") return "num [1:" + v.rn.length + ", 1:" + v.cols.length + "] " + fmtNum(NUM(v.cols[0].slice(0, 5)), 3).join(" ") + " ...";
      if (v.t === "fac") return "Factor w/ " + v.levels.length + " level" + (v.levels.length === 1 ? "" : "s") + " " + v.levels.slice(0, 5).map(quote).join(",") + ": " + v.v.slice(0, 10).map((x) => v.levels.indexOf(x) + 1).join(" ") + (v.v.length > 10 ? " ..." : "");
      if (v.t === "chr") return v.v.length === 1 ? quote(v.v[0]) : "chr [1:" + v.v.length + "] " + v.v.slice(0, 3).map((s) => (isNA(s) ? "NA" : quote(s))).join(" ") + (v.v.length > 3 ? " ..." : "");
      if (v.t === "lgl") return v.v.length === 1 ? fmtLgl(v.v)[0] : "logi [1:" + v.v.length + "] " + fmtLgl(v.v.slice(0, 5)).join(" ") + (v.v.length > 5 ? " ..." : "");
      if (v.v.length === 1) return v.int ? (isNA(v.v[0]) ? "NA" : v.v[0] + "L") : fmtNum(v)[0];
      if (v.d1) { const k = v.int ? 10 : 5; return (v.int ? "int" : "num") + " [1:" + v.v.length + "(1d)] " + fmtNum(Object.assign({}, v, { v: v.v.slice(0, k).map((x) => (isNA(x) || v.int ? x : x * (1 + 1e-12))) }), 3).join(" ") + (v.v.length > k ? " ..." : ""); }
      return (v.int ? "int" : "num") + " [1:" + v.v.length + "] " + fmtNum(Object.assign({}, v, { v: v.v.slice(0, 5) })).join(" ") + (v.v.length > 5 ? " ..." : "");
    }

    return {
      run,
      env: () => [...env.entries()].sort((a, b) => a[0].toLowerCase().localeCompare(b[0].toLowerCase())).map(([name, v]) => ({ name, v, df: v.t === "df", list: v.t === "tree", text: describe(v) })),
      get: (n) => env.get(n),
      has: (n) => env.has(n),
      files: (d = cwd) => [...folder(d).entries()].map(([name, f]) => ({ name, size: f.size, when: f.when, text: f.text, rows: f.rows })),
      file: (d, name) => (fs.has(d) ? fs.get(d).get(name) : undefined),
      addFile: (d, name, size, text) => folder(d).set(name, { size, when: new Date(), text }),
      hasFile: (d, name) => fs.has(d) && fs.get(d).has(name),
      mkdir: (d) => folder(d),
      cd: (d) => { cwd = d; folder(d); },
      cwd: () => cwd,
      clearEnv: () => { env.clear(); attached.clear(); canvas = null; },
      printDf: (df, w) => printDf(df, w),
      dfRows,
      toDf,
    };
  }
  window.RLab = { create, toDf, parseCsv, treeQuestion: question };
})();
