// Dash charts: the data and the charts of the dashboards of Big Data Lab 3
// (dash-lab.js and big-picture.html). The data is the sales file of Lab 2
// (../../week-02/sims/online_retail_2010.csv: 1 row in every 25 of Online
// Retail II 2009-2010, UCI, CC BY 4.0). Everything is summed up here, in the
// browser, as a dashboard tool does: the student chooses a dimension (the
// groups) and a metric (the number of each group), and types no SQL.
//
//   const D = await DashCharts.load("../../week-02/sims/online_retail_2010.csv");
//   DashCharts.metricValue(rows, "revenue")       → 403621.45
//   DashCharts.groups(rows, "country", "revenue") → [["United Kingdom", 349103.47], …]
//   DashCharts.scorecard / line / bars (…)        → SVG or HTML text
(() => {
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // The fields of the data source, as the tool shows them.
  const DIMENSIONS = {
    month: { label: "InvoiceDate (Month)", date: true },
    country: { label: "Country" },
    product: { label: "Description (product)" },
  };
  const METRICS = {
    count: { label: "Record Count", hint: "the number of rows" },
    revenue: { label: "Revenue", hint: "Quantity × Price, summed", money: true },
    quantity: { label: "Quantity", hint: "the items sold, summed" },
    orders: { label: "Orders", hint: "the different invoices" },
    customers: { label: "Customers", hint: "the different customers" },
  };
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthName = (m) => MONTHS[Number(m.slice(5, 7)) - 1] + " " + m.slice(0, 4);

  async function load(url) {
    const text = await (await fetch(url)).text();
    const all = window.BQEngine.parseCsv(text);
    return all.slice(1).map((r) => {
      const qty = Number(r[3]), price = Number(r[5]);
      return { invoice: r[0], product: r[2] || "(no name)", qty, month: r[4].slice(0, 7), price,
        customer: r[6] || null, country: r[7], revenue: qty * price };
    });
  }
  function metricValue(rows, m) {
    if (m === "count") return rows.length;
    if (m === "revenue") return rows.reduce((a, r) => a + r.revenue, 0);
    if (m === "quantity") return rows.reduce((a, r) => a + r.qty, 0);
    if (m === "orders") return new Set(rows.map((r) => r.invoice)).size;
    if (m === "customers") return new Set(rows.filter((r) => r.customer).map((r) => r.customer)).size;
    return 0;
  }
  // One row for each group: [group, value], biggest first (a date: in order).
  function groups(rows, dim, m) {
    const by = new Map();
    rows.forEach((r) => { const k = r[dim]; if (!by.has(k)) by.set(k, []); by.get(k).push(r); });
    const out = [...by.entries()].map(([k, rs]) => [k, metricValue(rs, m)]);
    return dim === "month" ? out.sort((a, b) => (a[0] < b[0] ? -1 : 1)) : out.sort((a, b) => b[1] - a[1]);
  }
  function fmt(v, m, short) {
    const money = METRICS[m] && METRICS[m].money;
    if (short && Math.abs(v) >= 1000) return (money ? "£" : "") + (v / 1000).toFixed(Math.abs(v) >= 100000 ? 0 : 1) + "K";
    return (money ? "£" : "") + Math.round(v).toLocaleString("en-US");
  }
  function scorecard(rows, m) {
    return '<div class="dc-score"><div class="dc-score-l">' + esc(METRICS[m].label) + '</div><div class="dc-score-v">' + fmt(metricValue(rows, m), m) + "</div></div>";
  }
  // A line chart of a metric by month.
  function line(rows, m, o = {}) {
    const g = groups(rows, "month", m), W = o.w || 520, H = o.h || 220, L = 56, R = 30, T = 16, B = 34;
    if (!g.length) return '<div class="dc-empty">No data</div>';
    const max = Math.max(...g.map((x) => x[1]), 0) || 1, min = Math.min(0, ...g.map((x) => x[1]));
    const X = (i) => L + (g.length === 1 ? (W - L - R) / 2 : (i * (W - L - R)) / (g.length - 1));
    const Y = (v) => T + ((max - v) * (H - T - B)) / (max - min || 1);
    let s = '<svg class="dc-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(METRICS[m].label) + ' by month">';
    for (let k = 0; k <= 4; k++) {
      const v = min + ((max - min) * k) / 4, y = Y(v);
      s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y + '" y2="' + y + '" stroke="#e9ecef"/><text x="' + (L - 6) + '" y="' + (y + 4) + '" text-anchor="end" class="dc-ax">' + fmt(v, m, true) + "</text>";
    }
    s += '<polyline fill="none" stroke="#1a73e8" stroke-width="2.5" points="' + g.map((x, i) => X(i) + "," + Y(x[1])).join(" ") + '"/>';
    g.forEach((x, i) => {
      s += '<circle cx="' + X(i) + '" cy="' + Y(x[1]) + '" r="3.5" fill="#1a73e8"><title>' + monthName(x[0]) + ": " + fmt(x[1], m) + "</title></circle>";
      if (g.length <= 13 && (i % 2 === 0 || g.length <= 7)) s += '<text x="' + X(i) + '" y="' + (H - 12) + '" text-anchor="middle" class="dc-ax">' + monthName(x[0]).replace(" 20", " ’") + "</text>";
    });
    return s + "</svg>";
  }
  // Bars of a metric by a dimension: the top N, biggest first.
  function bars(rows, dim, m, o = {}) {
    const g = groups(rows, dim, m).slice(0, o.top || 10), W = o.w || 520, rh = 22, L = o.labelW || 170, T = 6;
    if (!g.length) return '<div class="dc-empty">No data</div>';
    const H = T * 2 + g.length * rh, max = Math.max(...g.map((x) => x[1]), 0) || 1;
    let s = '<svg class="dc-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(METRICS[m].label) + " by " + esc(DIMENSIONS[dim].label) + '">';
    g.forEach(([k, v], i) => {
      const y = T + i * rh, w = Math.max(1, ((W - L - 70) * Math.max(0, v)) / max);
      const name = String(k).length > 24 ? String(k).slice(0, 23) + "…" : String(k);
      s += '<text x="' + (L - 6) + '" y="' + (y + 15) + '" text-anchor="end" class="dc-lb">' + esc(dim === "month" ? monthName(k) : name) + "</text>" +
        '<rect x="' + L + '" y="' + (y + 3) + '" width="' + w + '" height="' + (rh - 7) + '" rx="2" fill="#1a73e8"><title>' + esc(k) + ": " + fmt(v, m) + "</title></rect>" +
        '<text x="' + (L + w + 5) + '" y="' + (y + 15) + '" class="dc-ax">' + fmt(v, m, true) + "</text>";
    });
    return s + "</svg>";
  }
  // A small table: the groups and their numbers.
  function table(rows, dim, m, top = 8) {
    const g = groups(rows, dim, m).slice(0, top);
    return '<table class="dc-table"><tr><th>' + esc(DIMENSIONS[dim].label) + "</th><th>" + esc(METRICS[m].label) + "</th></tr>" +
      g.map(([k, v]) => "<tr><td>" + esc(dim === "month" ? monthName(k) : k) + "</td><td>" + fmt(v, m) + "</td></tr>").join("") + "</table>";
  }
  const CSS = `
.dc-svg { width: 100%; height: auto; display: block; font-family: "Google Sans", Roboto, Arial, sans-serif; }
.dc-ax { font-size: 10px; fill: #5f6368; }
.dc-lb { font-size: 11px; fill: #202124; }
.dc-score { text-align: center; padding: 6px 4px; }
.dc-score-l { font-size: 0.85rem; color: #5f6368; }
.dc-score-v { font-size: 1.9rem; font-weight: 500; color: #202124; }
.dc-empty { color: #9aa0a6; font-style: italic; padding: 20px; text-align: center; }
.dc-table { border-collapse: collapse; font-size: 0.85rem; }
.dc-table th, .dc-table td { border: 1px solid #dee2e6; padding: 3px 9px; text-align: left; }
.dc-table th { background: #f1f3f5; }
.dc-table td:last-child { text-align: right; font-variant-numeric: tabular-nums; }`;
  const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
  window.DashCharts = { load, metricValue, groups, fmt, scorecard, line, bars, table, monthName, DIMENSIONS, METRICS };
})();
