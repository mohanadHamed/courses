// The bank of the midterm practice exam (midterm-prep.qmd), Units 1–6.
// It follows the paper exam: Part A 10 multiple choice (3, 1, 1, 1, 2, 2 by
// unit), Part B matching sin, cos and tan (3 marks), Part C five questions
// with steps (17 marks). Most questions are made with new random numbers each
// time, in the style of the exam; the exam questions themselves stay private.
// The engine is shared/sims/paper-prep.js.
(() => {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const any = (a) => a[Math.floor(Math.random() * a.length)];
  const gen = (u, f) => { f.u = u; return f; };
  const s = (n) => (n < 0 ? "−" + String(-n) : String(n));
  const p = (n) => (n < 0 ? "(" + s(n) + ")" : String(n)); // a factor
  const pt = (...v) => `(${v.map(s).join(", ")})`;
  const r2 = (x) => Math.round(x * 100) / 100;
  const M = (rows) => `<span class="pp-mat" style="--c:${rows[0].length}">${rows.flat().map((x) => `<span>${typeof x === "number" ? s(x) : x}</span>`).join("")}</span>`;
  const V = (...v) => M(v.map((x) => [x]));
  const nz = (a, b) => { let x = 0; while (x === 0) x = R(a, b); return x; };
  // Options: the right one first, then wrong ones that differ from it. When
  // the wrong ones are too few (equal numbers), one number of the right answer
  // is changed by 1 or 2.
  const bump = (str, k, d) => { let i = -1; return str.replace(/(^|[^:\w-])(−?)(\d+)(?![\d.])/g, (m0, pre, neg, n) => { i++; if (i !== k) return m0; const v = (neg ? -1 : 1) * +n + d; return pre + s(v); }); };
  const opts = (right, wrongs, n = 4) => {
    const out = [right];
    wrongs.forEach((w) => { if (out.length < n && !out.includes(w)) out.push(w); });
    const count = (right.match(/(^|[^:\w-])−?\d+(?![\d.])/g) || []).length;
    for (let t = 0; out.length < n && t < 40; t++) {
      const w = bump(right, t % Math.max(1, count), [1, -1, 2, -2][Math.floor(t / Math.max(1, count)) % 4]);
      if (!out.includes(w)) out.push(w);
    }
    return out;
  };

  // ------------------------------------------------------------ figures
  function grid(P, K, pn, kn) {
    const c = 26, o = 30, X = (x) => o + x * c, Y = (y) => o + (10 - y) * c;
    let g = "";
    for (let i = 0; i <= 10; i++) {
      g += `<line x1="${X(i)}" y1="${Y(0)}" x2="${X(i)}" y2="${Y(10)}" stroke="#dee2e6"/><line x1="${X(0)}" y1="${Y(i)}" x2="${X(10)}" y2="${Y(i)}" stroke="#dee2e6"/>`;
      g += `<text x="${X(i)}" y="${Y(0) + 16}" font-size="11" text-anchor="middle" fill="#868e96">${i}</text>`;
      if (i) g += `<text x="${X(0) - 8}" y="${Y(i) + 4}" font-size="11" text-anchor="end" fill="#868e96">${i}</text>`;
    }
    g += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(10)}" y2="${Y(0)}" stroke="#495057" stroke-width="1.5"/><line x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(10)}" stroke="#495057" stroke-width="1.5"/>`;
    const dot = (p, n, col) => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="6" fill="${col}"/><text x="${X(p[0]) + (p[0] > 6 ? -9 : 9)}" y="${Y(p[1]) - 8}" font-size="14" font-weight="700" fill="${col}" text-anchor="${p[0] > 6 ? "end" : "start"}">${n} ${pt(...p)}</text>`;
    return `<svg class="pp-fig" viewBox="0 0 330 330" width="330" role="img" aria-label="A grid with two points">${g}${dot(P, pn, "#2F9E44")}${dot(K, kn, "#D9480F")}</svg>`;
  }
  function triangle(opp, adj, hyp) {
    const W = 230, H = Math.max(90, Math.min(200, (W * opp) / adj));
    const ax = 40, ay = 30 + H, bx = ax + W, cy = 30;
    return `<svg class="pp-fig" viewBox="0 0 ${W + 110} ${H + 70}" width="${W + 110}" role="img" aria-label="A right triangle">
      <polygon points="${ax},${ay} ${bx},${ay} ${bx},${cy}" fill="#ebfbee" stroke="#2F9E44" stroke-width="2.5"/>
      <rect x="${bx - 14}" y="${ay - 14}" width="14" height="14" fill="none" stroke="#2F9E44" stroke-width="1.5"/>
      <path d="M ${ax + 34} ${ay} A 34 34 0 0 0 ${ax + 34 * Math.cos(Math.atan2(H, W))} ${ay - 34 * Math.sin(Math.atan2(H, W))}" fill="none" stroke="#D9480F" stroke-width="2"/>
      <text x="${ax + 40}" y="${ay - 8}" font-size="15" font-weight="700" fill="#D9480F">θ</text>
      <text x="${(ax + bx) / 2}" y="${ay + 22}" font-size="15" font-weight="700" text-anchor="middle">${adj}</text>
      <text x="${bx + 10}" y="${(ay + cy) / 2 + 5}" font-size="15" font-weight="700">${opp}</text>
      <text x="${(ax + bx) / 2 - 14}" y="${(ay + cy) / 2 - 6}" font-size="15" font-weight="700" text-anchor="end">${hyp}</text>
    </svg>`;
  }

  // ------------------------------------------------------------ Part A
  const A = [
    // Unit 1 · coordinates and vectors
    gen(1, () => {
      let x, y; do { x = nz(-8, 8); y = nz(-8, 8); } while (x === -3 && y === 4);
      const q = x > 0 && y > 0 ? "I" : x < 0 && y > 0 ? "II" : x < 0 ? "III" : "IV";
      const why = { I: "x and y are both positive: up and to the right.", II: "x is negative and y is positive: up and to the left.", III: "x and y are both negative: down and to the left.", IV: "x is positive and y is negative: down and to the right." }[q];
      return { q: `In which <b>quadrant</b> is the point ${pt(x, y)}?`, o: ["Quadrant " + q, ...["I", "II", "III", "IV"].filter((z) => z !== q).map((z) => "Quadrant " + z)], why };
    }),
    gen(1, () => {
      const v = [nz(-5, 5), nz(-5, 5)]; const axis = any(["x", "y"]);
      const p = axis === "x" ? [v[0], 0] : [0, v[1]];
      return { q: `On which line is the point ${pt(...p)}?`, o: [`On the ${axis}-axis`, `On the ${axis === "x" ? "y" : "x"}-axis`, "In Quadrant I", "At the origin"], why: `Its ${axis === "x" ? "y" : "x"} is 0, so the point is on the ${axis}-axis.` };
    }),
    gen(1, () => {
      let v; do { v = [R(1, 9), R(1, 9), R(1, 9)]; } while (new Set(v).size < 3 || (v[0] === 4 && v[1] === 7));
      return { q: `In a 3D world the <b>y-axis points up</b>. A balloon is at ${pt(...v)}. How <b>high</b> is the balloon?`, o: opts(s(v[1]), [s(v[0]), s(v[2]), s(v[0] + v[1] + v[2])]), why: `With y up, the height is the middle number: y = ${v[1]}.` };
    }),
    gen(1, () => {
      const A1 = [R(0, 6), R(0, 6)], B1 = [R(0, 6), R(0, 6)];
      if (A1[0] === B1[0] && A1[1] === B1[1]) B1[0] += 2;
      const d = [B1[0] - A1[0], B1[1] - A1[1]];
      return { q: `An enemy is at A = ${pt(...A1)} and the player at B = ${pt(...B1)}. What is the vector <b>from A to B</b>?`, o: opts(pt(...d), [pt(-d[0], -d[1]), pt(A1[0] + B1[0], A1[1] + B1[1]), pt(d[1], d[0])]), why: `From A to B is B − A = ${pt(d[0], d[1])}: end minus start.` };
    }),
    gen(1, () => {
      const p = [R(0, 5), R(0, 5)], v = [nz(-3, 3), nz(-3, 3)], n = R(1, 3);
      const e = [p[0] + n * v[0], p[1] + n * v[1]];
      return { q: `A ball is at ${pt(...p)}. Every frame it moves by the velocity ${pt(...v)}. Where is it after <b>${n} frame${n > 1 ? "s" : ""}</b>?`, o: opts(pt(...e), [pt(p[0] + v[0] + (n > 1 ? 0 : 1), p[1] + v[1]), pt(p[0] + n * v[1], p[1] + n * v[0]), pt(p[0] - n * v[0], p[1] - n * v[1])]), why: `Each frame: position + velocity. ${n} × ${pt(...v)} added to ${pt(...p)} gives ${pt(...e)}.` };
    }),
    { u: 1, q: "Which one is a <b>vector</b>?", o: ["A car moves 20 m/s to the north", "The car has 4 wheels", "The race takes 90 seconds", "The car weighs 900 kg"], why: "A vector has a size and a direction. Only the speed to the north has a direction." },
    { u: 1, q: "Which one is a <b>scalar</b> (a number with no direction)?", o: ["The player has 3 lives", "The wind blows 5 m/s to the east", "A jump of 2 m up", "An arrow flies 10 m/s to the left"], why: "A scalar is only a size. The lives have no direction." },
    { u: 1, q: "What does the <b>game loop</b> do every frame, in order?", o: ["Read the input, change the game, draw the screen", "Draw the screen, then read the input once a minute", "Save the game, then close it", "Draw only when the player wins"], why: "Every frame: read → change → draw." },
    { u: 1, q: "Unity is <b>left-handed</b>, with x to the right and y up. Where does <b>+z</b> point?", o: ["Into the screen", "Out of the screen, to the player", "Down", "To the left"], why: "In a left-handed system with y up, +z points into the screen." },
    { u: 1, q: "A vector has its tail at (2, 1) and its head at (5, 3). What are its <b>components</b>?", o: ["(3, 2)", "(7, 4)", "(−3, −2)", "(2, 3)"], why: "Components = head − tail = (5 − 2, 3 − 1) = (3, 2)." },
    // Unit 2 · vector operations and the dot product
    gen(2, () => {
      const a = [nz(-4, 5), nz(-4, 5)], b = [nz(-4, 5), nz(-4, 5)];
      return { q: `A boat moves ${pt(...a)} and the river pushes it ${pt(...b)}. What is the <b>sum</b> of the two vectors?`, o: opts(pt(a[0] + b[0], a[1] + b[1]), [pt(a[0] - b[0], a[1] - b[1]), pt(a[0] * b[0], a[1] * b[1]), pt(a[0] + b[1], a[1] + b[0])]), why: `Add part by part: ${pt(a[0] + b[0], a[1] + b[1])}.` };
    }),
    gen(2, () => {
      const k = any([2, 3, -1, -2]), v = [nz(-4, 4), nz(-4, 4)];
      return { q: `What is <b>${p(k)} × ${pt(...v)}</b>?`, o: opts(pt(k * v[0], k * v[1]), [pt(k * v[0], v[1]), pt(v[0] + k, v[1] + k), pt(-k * v[0], -k * v[1])]), why: `Multiply both parts by ${s(k)}: ${pt(k * v[0], k * v[1])}.` };
    }),
    gen(2, () => {
      const [x, y, l] = any([[6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [0, 7, 7], [9, 12, 15]]);
      return { q: `What is the <b>length</b> (magnitude) of the vector ${pt(x, y)}?`, o: opts(s(l), [s(x + y), s(Math.abs(x - y) || 1), s(x * y)]), why: `√(${x}² + ${y}²) = √${x * x + y * y} = ${l}.` };
    }),
    gen(2, () => {
      const a = [nz(-3, 4), nz(-3, 4)], b = [nz(-3, 4), nz(-3, 4)], d = a[0] * b[0] + a[1] * b[1];
      return { q: `What is the <b>dot product</b> ${pt(...a)} · ${pt(...b)}?`, o: opts(s(d), [pt(a[0] * b[0], a[1] * b[1]), s(a[0] * b[1] - a[1] * b[0]) === s(d) ? s(d + 2) : s(a[0] * b[1] - a[1] * b[0]), s(d + 1)]), why: `a · b = ${p(a[0])} × ${p(b[0])} + ${p(a[1])} × ${p(b[1])} = ${s(d)}: one number.` };
    }),
    gen(2, () => {
      const v = any([5, 0, -4, 7, -2, 0, 3]);
      const right = v > 0 ? "In front of the guard" : v < 0 ? "Behind the guard" : "Exactly at the side (90°)";
      return { q: `A guard faces <b>f</b>. The vector to a coin is <b>d</b>, and <b>f · d = ${s(v)}</b>. Where is the coin?`, o: [right, ...["In front of the guard", "Behind the guard", "Exactly at the side (90°)"].filter((x) => x !== right), "On top of the guard"].slice(0, 4), why: "Positive: in front. Zero: at a right angle (the side). Negative: behind." };
    }),
    { u: 2, q: "What is the length of a <b>unit vector</b>?", o: ["1", "0", "10", "It has no length"], why: "A unit vector has length 1; it only gives a direction." },
    { u: 2, q: "A car has the speed 4 and the direction (0, 1). What is its <b>velocity</b>?", o: ["(0, 4)", "(4, 1)", "(4, 0)", "(0, 1)"], why: "Velocity = speed × direction = 4 × (0, 1) = (0, 4)." },
    { u: 2, q: "Two unit vectors have the dot product <b>0</b>. What is the angle between them?", o: ["90°", "0°", "180°", "45°"], why: "A dot product of 0 means a right angle: 90°." },
    { u: 2, q: "How do you make the vector v a <b>unit vector</b>?", o: ["Divide v by its length", "Multiply v by 2", "Add 1 to each part", "Change the sign of v"], why: "v ÷ |v| has length 1 and keeps the direction." },
    // Unit 3 · cross product, distance and projection
    gen(3, () => {
      const v = any([3, -5, 0, 6, -1, -7, 2]);
      const right = v > 0 ? "To the left" : v < 0 ? "To the right" : "On the same line (straight ahead or behind)";
      return { q: `A car faces <b>f</b>. For a coin, the 2D cross product is <b>f × d = ${s(v)}</b>. Where is the coin?`, o: [right, ...["To the left", "To the right", "On the same line (straight ahead or behind)"].filter((x) => x !== right), "Above the car"].slice(0, 4), why: "Positive: left. Negative: right. Zero: on the same line." };
    }),
    gen(3, () => {
      const d = [nz(-5, 5), nz(-5, 5)], c = d[1];
      return { q: `A tower faces f = (1, 0). An enemy is in the direction d = ${pt(...d)}. What is <b>f × d</b> = f<sub>x</sub> d<sub>y</sub> − f<sub>y</sub> d<sub>x</sub>?`, o: opts(s(c), [s(-c), s(d[0]), s(d[0] + d[1])]), why: `1 × ${p(d[1])} − 0 × ${p(d[0])} = ${s(c)}.` };
    }),
    gen(3, () => {
      const [dx, dy, l] = any([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [4, 3, 5]]);
      const p = [R(-3, 3), R(-3, 3)], q2 = [p[0] + dx * any([1, -1]), p[1] + dy * any([1, -1])];
      return { q: `How far is the point ${pt(...q2)} from the point ${pt(...p)}?`, o: opts(s(l), [s(dx + dy), s(l * l), s(Math.abs(dx - dy) + 1)]), why: `Distance = |B − A| = √(${dx}² + ${dy}²) = ${l}.` };
    }),
    gen(3, () => {
      const v = [nz(-6, 6), nz(-6, 6)];
      return { q: `The road goes along the unit vector û = (1, 0). A car is at the vector v = ${pt(...v)} from the start. How far <b>along</b> the road is it (v · û)?`, o: opts(s(v[0]), [s(v[1]), s(v[0] + v[1]), s(-v[0])]), why: `v · û = ${p(v[0])} × 1 + ${p(v[1])} × 0 = ${s(v[0])}.` };
    }),
    { u: 3, q: "a × b = (0, 0, 5) in 3D. What is <b>b × a</b>?", o: ["(0, 0, −5)", "(0, 0, 5)", "(5, 0, 0)", "0"], why: "The order matters: b × a = −(a × b)." },
    { u: 3, q: "In 3D, the cross product <b>a × b</b> is …", o: ["a vector at a right angle to a and to b", "one number", "always the vector (0, 0, 0)", "the same as a + b"], why: "The 3D cross product is a vector perpendicular to both vectors." },
    { u: 3, q: "Three enemies are at the squared distances 25, 9 and 16 from the player. Which one is the <b>nearest</b>?", o: ["The one at 9", "The one at 25", "The one at 16", "They are all as near"], why: "Compare the squares: the smallest square is the nearest. √9 = 3." },
    // Unit 4 · trigonometry
    gen(4, () => {
      const [a, d] = any([[0, "Right (+x)"], [180, "Left (−x)"], [270, "Down (−y)"], [360, "Right (+x)"]]);
      return { q: `Which way does the angle <b>${a}°</b> point?`, o: [d, ...["Right (+x)", "Up (+y)", "Left (−x)", "Down (−y)"].filter((x) => x !== d)], why: "0° points right; angles grow anticlockwise: 90° up, 180° left, 270° down, 360° right again." };
    }),
    gen(4, () => {
      const [a, p] = any([[0, "(1, 0)"], [90, "(0, 1)"], [180, "(−1, 0)"], [270, "(0, −1)"]]);
      return { q: `Which point of the <b>unit circle</b> is at the angle ${a}°?`, o: [p, ...["(1, 0)", "(0, 1)", "(−1, 0)", "(0, −1)"].filter((x) => x !== p)], why: `The point at θ is (cos θ, sin θ): at ${a}° it is ${p}.` };
    }),
    gen(4, () => {
      const [o, h, a] = any([[6, 10, 8], [3, 5, 4], [5, 13, 12], [8, 10, 6]]);
      return { q: `In a right triangle the side <b>opposite</b> θ is ${o} and the <b>hypotenuse</b> is ${h}. What is <b>sin θ</b>?`, o: opts(`${o} ÷ ${h}`, [`${h} ÷ ${o}`, `${a} ÷ ${h}`, `${o} ÷ ${a}`]), why: "sin θ = opposite ÷ hypotenuse." };
    }),
    { u: 4, q: "In a right triangle, <b>tan θ</b> is …", o: ["opposite ÷ adjacent", "adjacent ÷ hypotenuse", "opposite ÷ hypotenuse", "hypotenuse ÷ opposite"], why: "tan = opposite ÷ adjacent." },
    { u: 4, q: "In a right triangle, <b>cos θ</b> is …", o: ["adjacent ÷ hypotenuse", "opposite ÷ adjacent", "opposite ÷ hypotenuse", "adjacent ÷ opposite"], why: "cos = adjacent ÷ hypotenuse." },
    { u: 4, q: "How many degrees is a <b>full turn</b>?", o: ["360°", "180°", "90°", "100°"], why: "A full turn is 360°." },
    { u: 4, q: "A fish moves with the speed 3 at the angle θ. What is its <b>velocity</b>?", o: ["3 × (cos θ, sin θ)", "(cos θ, sin θ) + 3", "3 × (sin θ, cos θ)", "(3, θ)"], why: "Velocity = speed × (cos θ, sin θ)." },
    { u: 4, q: "Which function gives the angle of a vector in <b>every quadrant</b>?", o: ["atan2(y, x)", "sin(x)", "cos(y)", "√(x² + y²)"], why: "atan2(y, x) gives the angle of the vector (x, y) in every quadrant." },
    // Unit 5 · matrices
    gen(5, () => {
      let r, c; do { r = R(1, 4); c = R(1, 4); } while (r === c || (r === 3 && c === 2));
      return { q: `A matrix has <b>${r} row${r > 1 ? "s" : ""}</b> and <b>${c} column${c > 1 ? "s" : ""}</b>. What is its size?`, o: opts(`${r} × ${c}`, [`${c} × ${r}`, String(r * c), String(r + c)]), why: `The size is rows × columns: ${r} × ${c}.` };
    }),
    gen(5, () => {
      const m = [[R(1, 9), R(1, 9)], [R(1, 9), R(1, 9)]]; if (m[0][1] === m[1][0]) m[1][0] = (m[1][0] % 9) + 1;
      const [i, j] = any([[1, 2], [2, 1]]);
      return { q: `In the matrix ${M(m)}, what is the entry in <b>row ${i}, column ${j}</b>?`, o: opts(s(m[i - 1][j - 1]), [s(m[j - 1][i - 1]), s(m[0][0]), s(m[1][1])]), why: `Row ${i} is the ${i === 1 ? "top" : "bottom"} row; column ${j} is the ${j === 1 ? "left" : "right"} column: ${m[i - 1][j - 1]}.` };
    }),
    gen(5, () => {
      const a = [[R(0, 5), R(0, 5)], [R(0, 5), R(0, 5)]], b = [[R(0, 5), R(0, 5)], [R(0, 5), R(0, 5)]];
      const c = a.map((r, i) => r.map((x, j) => x + b[i][j]));
      const w1 = a.map((r, i) => r.map((x, j) => x * b[i][j]));
      return { q: `What is ${M(a)} + ${M(b)}?`, o: opts(M(c), [M(w1), M([[c[0][0], c[1][0]], [c[0][1], c[1][1]]]), M([[c[0][0] + 1, c[0][1]], [c[1][0], c[1][1]]])]), why: "Add matrices of the same size entry by entry." };
    }),
    gen(5, () => {
      const k = R(2, 4), a = [[R(0, 4), R(1, 4)], [R(1, 4), R(0, 4)]];
      return { q: `What is ${k} × ${M(a)}?`, o: opts(M(a.map((r) => r.map((x) => k * x))), [M([[k * a[0][0], a[0][1]], [a[1][0], k * a[1][1]]]), M(a.map((r) => r.map((x) => x + k))), M([[k * a[0][0], k * a[0][1]], [a[1][0], a[1][1]]])]), why: `k × A multiplies every entry by ${k}.` };
    }),
    { u: 5, q: "Which matrix changes <b>nothing</b> when it multiplies a vector?", o: ["The identity matrix", "The zero matrix", "A scaling matrix with 2 on the diagonal", "Every matrix"], why: "The identity I has 1 on the diagonal and 0 elsewhere: I × v = v." },
    { u: 5, q: `What is the <b>identity matrix</b> of size 2 × 2?`, o: [M([[1, 0], [0, 1]]), M([[0, 1], [1, 0]]), M([[1, 1], [1, 1]]), M([[0, 0], [0, 0]])], why: "1 on the diagonal, 0 everywhere else." },
    { u: 5, q: "A vector is multiplied by A and then by B: B A v. Which matrix acts <b>first</b>?", o: ["A, the one next to v", "B, the one on the left", "Both at the same time", "The order does not matter"], why: "The matrix next to the vector acts first: in B A v, A acts first." },
    { u: 5, q: "What does the <b>inverse</b> of a matrix A do?", o: ["It undoes what A does", "It does A two times", "It always gives the zero matrix", "It changes the size of A"], why: "A⁻¹ undoes A: A⁻¹ A = I. Not every matrix has one." },
    gen(5, () => {
      const m = [[R(1, 3), R(0, 2)], [R(0, 2), R(1, 3)]], v = [R(1, 4), R(1, 4)];
      const r = [m[0][0] * v[0] + m[0][1] * v[1], m[1][0] * v[0] + m[1][1] * v[1]];
      return { q: `What is the <b>first</b> (top) number of ${M(m)} ${V(...v)}?`, o: opts(s(r[0]), [s(r[1]), s(m[0][0] * v[0] + m[1][0] * v[1]) === s(r[0]) ? s(r[0] + 1) : s(m[0][0] * v[0] + m[1][0] * v[1]), s(m[0][0] + v[0])]), why: `Row 1 times the vector: ${m[0][0]} × ${v[0]} + ${m[0][1]} × ${v[1]} = ${r[0]}.` };
    }),
    // Unit 6 · translation, scaling and rotation
    gen(6, () => {
      let p, t; do { p = [R(-4, 5), R(-4, 5)]; t = [nz(-4, 4), nz(-4, 4)]; } while (p[0] === 1 && p[1] === 2);
      return { q: `The point <b>${pt(...p)}</b> is <b>translated</b> by ${pt(...t)}. Where does it go?`, o: opts(pt(p[0] + t[0], p[1] + t[1]), [pt(p[0] - t[0], p[1] - t[1]), pt(p[0] * t[0], p[1] * t[1]), pt(p[0] + t[1], p[1] + t[0])]), why: `A translation adds the vector: ${pt(p[0] + t[0], p[1] + t[1])}.` };
    }),
    gen(6, () => {
      const k = R(2, 3), p = [nz(-3, 4), nz(-3, 4)];
      return { q: `A sprite corner at ${pt(...p)} is <b>scaled</b> by ${k} (s<sub>x</sub> = s<sub>y</sub> = ${k}) about the origin. Where does it go?`, o: opts(pt(k * p[0], k * p[1]), [pt(p[0] + k, p[1] + k), pt(k * p[0], p[1]), pt(p[0], k * p[1])]), why: `Scaling multiplies the coordinates: ${pt(k * p[0], k * p[1])}.` };
    }),
    gen(6, () => {
      const p = [nz(-5, 5), nz(-5, 5)];
      return { q: `The point ${pt(...p)} is <b>rotated by 180°</b> around the origin. Where does it go?`, o: opts(pt(-p[0], -p[1]), [pt(p[1], p[0]), pt(-p[1], p[0]), pt(p[0], -p[1])]), why: `180° turns the point to the other side: both signs change, ${pt(-p[0], -p[1])}.` };
    }),
    gen(6, () => {
      const [what, right, why] = any([
        ["A door <b>turns</b> on its hinge.", "Rotation", "Rotation turns; the size stays."],
        ["A car <b>moves</b> 5 units to the right.", "Translation", "Translation moves every vertex by the same vector."],
        ["A balloon gets <b>bigger</b>.", "Scaling", "Scaling changes the size."],
        ["A coin gets <b>smaller</b> when it is collected.", "Scaling", "Scaling with a number below 1 makes it smaller."],
        ["A wheel <b>spins</b> in place.", "Rotation", "Rotation turns around a point."],
      ]);
      return { q: `${what} Which transformation does the game use?`, o: [right, ...["Translation", "Rotation", "Scaling"].filter((x) => x !== right), "The identity"], why };
    }),
    { u: 6, q: "A <b>positive</b> angle θ in the rotation R(θ) turns the object …", o: ["anticlockwise", "clockwise", "to the right without turning", "bigger"], why: "Positive θ is anticlockwise." },
    { u: 6, q: "A ship was rotated by R(30°). Which rotation <b>undoes</b> it?", o: ["R(−30°)", "R(30°) again", "R(60°)", "The scaling by 30"], why: "Undo a rotation with the opposite angle: R(−θ)." },
    { u: 6, q: "To scale a sprite about its centre C (a pivot), in which order do you work?", o: ["Subtract C, scale, add C", "Scale, subtract C, add C", "Add C, scale, subtract C", "Scale only"], why: "About a pivot: move C to the origin (−C), scale, then move back (+C)." },
    { u: 6, q: `Which matrix is the rotation <b>R(θ)</b>?`, o: [M([["cos θ", "−sin θ"], ["sin θ", "cos θ"]]), M([["cos θ", "sin θ"], ["sin θ", "cos θ"]]), M([["sin θ", "−cos θ"], ["cos θ", "sin θ"]]), M([["1", "θ"], ["0", "1"]])], why: "R(θ) has the rows (cos θ, −sin θ) and (sin θ, cos θ)." },
  ];

  // ------------------------------------------------------------ Part B
  const Bq = () => {
    const [p, q, h] = any([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17]]);
    const vals = [[`${p} ÷ ${h}`, "sin"], [`${q} ÷ ${h}`, "cos"], [`${p} ÷ ${q}`, "tan"], [any([`${h} ÷ ${p}`, `${q} ÷ ${p}`, `${h} ÷ ${q}`]), null]];
    const mixed = vals.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    const L = ["A", "B", "C", "D"];
    const idx = (name) => mixed.findIndex((v) => v[1] === name);
    const table = `<div class="pp-facts-box"><table><thead><tr><th>Letter</th><th>Value</th></tr></thead><tbody>${mixed.map((v, i) => `<tr><td><b>${L[i]}</b></td><td>${v[0]}</td></tr>`).join("")}</tbody></table></div>`;
    return {
      u: 4,
      lead: `Look at the right triangle. The side <b>opposite</b> θ is ${p}, the side <b>adjacent</b> to θ is ${q}, the <b>hypotenuse</b> is ${h}. Choose the letter of the right value for each ratio.`,
      fig: triangle(p, q, h) + table,
      items: [{ kind: "rows", choices: L, rows: [{ t: "<b>sin θ</b> =", a: idx("sin") }, { t: "<b>cos θ</b> =", a: idx("cos") }, { t: "<b>tan θ</b> =", a: idx("tan") }], each: 1 }],
      steps: `sin θ = opposite ÷ hypotenuse = ${p} ÷ ${h} (${L[idx("sin")]}); cos θ = adjacent ÷ hypotenuse = ${q} ÷ ${h} (${L[idx("cos")]}); tan θ = opposite ÷ adjacent = ${p} ÷ ${q} (${L[idx("tan")]}). ${L[mixed.findIndex((v) => !v[1])]} is not used.`,
    };
  };

  // ------------------------------------------------------------ Part C
  const C1 = () => {
    let P, K, d;
    do {
      const [a, b] = any([[3, 4], [4, 3], [6, 8], [8, 6]]);
      d = [a * any([1, -1]), b * any([1, -1])];
      P = [R(0, 10), R(0, 10)]; K = [P[0] + d[0], P[1] + d[1]];
    } while (K[0] < 0 || K[0] > 10 || K[1] < 0 || K[1] > 10 || (P[0] === 1 && P[1] === 1 && K[0] === 4 && K[1] === 5));
    const [pn, kn, thing] = any([["P", "K", "a key"], ["P", "C", "a coin"], ["H", "D", "a door"], ["P", "E", "an enemy"]]);
    const L = Math.sqrt(d[0] * d[0] + d[1] * d[1]);
    return {
      u: 1,
      lead: `The grid shows the player <b>${pn} = ${pt(...P)}</b> and ${thing} <b>${kn} = ${pt(...K)}</b>.`,
      fig: grid(P, K, pn, kn),
      items: [
        { kind: "vec", text: `<b>a)</b> Find the <b>displacement vector</b> from ${pn} to ${kn}.`, answer: d, marks: 2, u: 1 },
        { kind: "num", text: `<b>b)</b> <b>How far</b> is ${thing} from the player? The length of (x, y) is √(x² + y²).`, answer: L, unit: "units", marks: 2, u: 2 },
      ],
      steps: `a) ${kn} − ${pn} = (${K[0]} − ${P[0]}, ${K[1]} − ${P[1]}) = <b>${pt(...d)}</b> (end minus start).<br>b) √(${p(d[0])}² + ${p(d[1])}²) = √(${d[0] * d[0]} + ${d[1] * d[1]}) = √${L * L} = <b>${L}</b> units.`,
    };
  };
  const C2 = () => {
    let f, d, c;
    do {
      f = any([[1, 0], [0, 1], [-1, 0], [1, 0]]);
      d = [nz(-5, 5), nz(-5, 5)];
      c = f[0] * d[1] - f[1] * d[0];
    } while (c === 0 || (f[0] === 1 && f[1] === 0 && d[0] === 3 && d[1] === -2));
    const who = any(["A tower", "A guard", "A turret", "A robot"]);
    return {
      u: 3,
      lead: `${who} faces <b>f = ${pt(...f)}</b>. An enemy is in the direction <b>d = ${pt(...d)}</b>. The 2D cross product is f × d = f<sub>x</sub> d<sub>y</sub> − f<sub>y</sub> d<sub>x</sub>.`,
      items: [
        { kind: "num", text: "<b>a)</b> Find <b>f × d</b>.", answer: c, marks: 2 },
        { kind: "pick", text: "<b>b)</b> Is the enemy to the <b>left</b> or to the <b>right</b>?", options: c > 0 ? ["Left", "Right"] : ["Right", "Left"], order: c > 0 ? [0, 1] : [1, 0], marks: 1 },
      ],
      steps: `f × d = ${p(f[0])} × ${p(d[1])} − ${p(f[1])} × ${p(d[0])} = <b>${s(c)}</b>. ${c > 0 ? "Positive: the enemy is to the <b>left</b>." : "Negative: the enemy is to the <b>right</b>."}`,
    };
  };
  const C3 = () => {
    let a, sp;
    do { a = any([30, 45, 60, 30, 60]); sp = any([2, 4, 6, 8, 10, 20]); } while (a === 60 && sp === 10);
    const t = { 30: [0.87, 0.5], 45: [0.71, 0.71], 60: [0.5, 0.87] }[a];
    const v = [r2(sp * t[0]), r2(sp * t[1])];
    const who = any(["A drone", "A bird", "A ball", "A rocket"]);
    return {
      u: 4,
      lead: `${who} flies at the angle <b>${a}°</b> with the speed <b>${sp}</b>. Use <b>cos ${a}° = ${t[0]}</b> and <b>sin ${a}° = ${t[1]}</b>. Velocity = speed × (cos θ, sin θ).`,
      items: [{ kind: "vec", text: "Find its <b>velocity</b>.", answer: v, tol: 0.05, marks: 3 }],
      steps: `${sp} × (${t[0]}, ${t[1]}) = (${sp} × ${t[0]}, ${sp} × ${t[1]}) = <b>(${v[0]}, ${v[1]})</b>.`,
    };
  };
  const C4 = () => {
    let m, P0, name;
    do {
      [name, m] = any([
        ["Stretch", [[R(2, 3), 0], [0, R(2, 4)]]],
        ["Grow", [[2, 0], [0, 2]]],
        ["Lean", [[1, R(1, 2)], [0, 1]]],
        ["Swap", [[0, 1], [1, 0]]],
        ["Flatten", [[R(2, 3), 0], [0, 1]]],
      ]);
      P0 = [R(1, 4), R(-2, 4)];
    } while (name === "Stretch" && m[0][0] === 2 && m[1][1] === 3 && P0[0] === 1 && P0[1] === 2);
    const r = [m[0][0] * P0[0] + m[0][1] * P0[1], m[1][0] * P0[0] + m[1][1] * P0[1]];
    const thing = any(["crystal", "star", "coin", "gem"]);
    return {
      u: 5,
      lead: `In a game, the spell <b>${name}</b> has the matrix ${M(m)}. A ${thing} is at the point <b>${pt(...P0)}</b>. Where does the ${thing} go?`,
      items: [{ kind: "vec", text: "The new point:", answer: r, marks: 3 }],
      steps: `${M(m)} ${V(...P0)} = ${V(`${m[0][0]} × ${p(P0[0])} + ${m[0][1]} × ${p(P0[1])}`, `${m[1][0]} × ${p(P0[0])} + ${m[1][1]} × ${p(P0[1])}`)} = ${V(...r)}: the ${thing} goes to <b>${pt(...r)}</b>.`,
    };
  };
  const C5 = () => {
    let a, m, P0;
    do {
      [a, m] = any([[90, [[0, -1], [1, 0]]], [180, [[-1, 0], [0, -1]]], [270, [[0, 1], [-1, 0]]], [90, [[0, -1], [1, 0]]]]);
      P0 = [nz(-4, 5), nz(-4, 5)];
    } while (a === 90 && P0[0] === 3 && P0[1] === 1);
    const r = [m[0][0] * P0[0] + m[0][1] * P0[1], m[1][0] * P0[0] + m[1][1] * P0[1]];
    return {
      u: 6,
      lead: `<b>Rotate</b> the point <b>${pt(...P0)}</b> by <b>${a}°</b> around the origin. The rotation matrix is R(${a}°) = ${M(m)}. What is the new point?`,
      items: [{ kind: "vec", text: "The new point:", answer: r, marks: 4 }],
      steps: `${M(m)} ${V(...P0)} = ${V(`${p(m[0][0])} × ${p(P0[0])} + ${p(m[0][1])} × ${p(P0[1])}`, `${p(m[1][0])} × ${p(P0[0])} + ${p(m[1][1])} × ${p(P0[1])}`)} = ${V(...r)}: the new point is <b>${pt(...r)}</b>.`,
    };
  };

  window.PREP_BANK = {
    key: "gm-midterm-prep-v1",
    total: 30,
    minutes: 50,
    units: {
      1: "Unit 1 · Coordinates and vectors",
      2: "Unit 2 · Vector operations and the dot product",
      3: "Unit 3 · The cross product, distance and projection",
      4: "Unit 4 · Trigonometry",
      5: "Unit 5 · Matrices",
      6: "Unit 6 · Translation, scaling and rotation",
    },
    parts: [
      { id: "A", title: "Choose the right answer", note: "Tap one answer in each question. Each question has 1 mark.", kind: "mcq", pick: { 1: 3, 2: 1, 3: 1, 4: 1, 5: 2, 6: 2 }, pool: A },
      { id: "B", title: "Match", marks: 3, note: "Look at the right triangle. Choose the letter of the right value for each ratio. Each line has 1 mark.", pool: [Bq] },
      { id: "C", title: "Short questions: find the answers", marks: 17, note: "Work on paper, step by step, then type the answers. Each question shows its marks. On the paper exam you write every step.", slots: [[C1], [C2], [C3], [C4], [C5]] },
    ],
  };
})();
