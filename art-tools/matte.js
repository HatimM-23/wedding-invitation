// Lift painted elements off a smooth background: fit the background, key against it, clean the mask, unmix edges.
function inPoly(p, x, y) { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [d, e] = p[j]; if ((b > y) !== (e > y) && x < (d - a) * (y - b) / (e - b) + a) c = !c } return c }
function solve(A, b) { const n = b.length; for (let i = 0; i < n; i++) { let m = i; for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[m][i])) m = r;[A[i], A[m]] = [A[m], A[i]];[b[i], b[m]] = [b[m], b[i]]; for (let r = i + 1; r < n; r++) { const f = A[r][i] / A[i][i]; for (let c = i; c < n; c++) A[r][c] -= f * A[i][c]; b[r] -= f * b[i] } } const x = Array(n).fill(0); for (let i = n - 1; i >= 0; i--) { let s = b[i]; for (let c = i + 1; c < n; c++) s -= A[i][c] * x[c]; x[i] = s / A[i][i] } return x }
const basis = (u, v) => [1, u, v, u * u, u * v, v * v];
function fitBg(d, w, h, seed, tol0 = 46) {
  let med = seed, co = null;
  for (let it = 0; it < 5; it++) {
    const tol = [tol0, 34, 26, 20, 16][it], A = Array.from({ length: 6 }, () => Array(6).fill(0)), B = [0, 1, 2].map(() => Array(6).fill(0)); let n = 0;
    for (let y = 0; y < h; y += 3) for (let x = 0; x < w; x += 3) {
      const i = (y * w + x) * 4; if (d[i + 3] < 200) continue; const f = basis(x / w, y / h), e = co ? co.map(c => c.reduce((s, k, q) => s + k * f[q], 0)) : med;
      if (Math.max(Math.abs(d[i] - e[0]), Math.abs(d[i + 1] - e[1]), Math.abs(d[i + 2] - e[2])) > tol) continue; n++;
      for (let a = 0; a < 6; a++) { for (let b = 0; b < 6; b++) A[a][b] += f[a] * f[b]; for (let c = 0; c < 3; c++) B[c][a] += f[a] * d[i + c] }
    }
    if (n < 60) break; for (let a = 0; a < 6; a++) A[a][a] += 1e-3; co = B.map(b => solve(A.map(r => r.slice()), b.slice()));
  }
  return (x, y) => { const f = basis(x / w, y / h); return co ? co.map(c => c.reduce((s, k, q) => s + k * f[q], 0)) : med };
}
function dil(m, w, h, r, v = 1) { let o = m; for (let k = 0; k < r; k++) { const n = o.slice(); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (o[i] !== v && (o[i - 1] === v || o[i + 1] === v || o[i - w] === v || o[i + w] === v)) n[i] = v } o = n } return o }
function comps(m, w, h, want, cb) { const s = new Uint8Array(w * h), st = []; for (let i = 0; i < w * h; i++) { if (s[i] || m[i] !== want) continue; const l = []; st.push(i); s[i] = 1; let edge = false; while (st.length) { const p = st.pop(); l.push(p); const x = p % w, y = (p / w) | 0; if (x === 0 || y === 0 || x === w - 1 || y === h - 1) edge = true; for (const q of [x > 0 ? p - 1 : -1, x < w - 1 ? p + 1 : -1, y > 0 ? p - w : -1, y < h - 1 ? p + w : -1]) if (q >= 0 && !s[q] && m[q] === want) { s[q] = 1; st.push(q) } } cb(l, edge) } }
async function matte(name, x0, y0, w, h, o = {}) {
  const img = await load(name), c = mk(w, h), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, x0, y0, w, h, 0, 0, w, h);
  const id = g.getImageData(0, 0, w, h), d = id.data, bg = o.flat ? () => o.flat : fitBg(d, w, h, o.seed || [246, 224, 190]);
  const { db0 = 12, db1 = 26, dl0 = 46, dl1 = 78, rd0 = 24, rd1 = 44, close = 2, minArea = 60, hole = 900 } = o;
  let m = new Uint8Array(w * h); const s = new Float32Array(w * h), inc = o.inc, exc = o.exc || [];
  const cl = v => Math.max(0, Math.min(1, v));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const X = x + x0, Y = y + y0, i = (y * w + x) * 4; if (inc && !inc.some(p => inPoly(p, X, Y)) || exc.some(p => inPoly(p, X, Y))) continue;
    const b = bg(x, y), dr = d[i] - b[0], dg = d[i + 1] - b[1], dB = d[i + 2] - b[2], dl = .3 * dr + .59 * dg + .11 * dB;
    let v = Math.max(cl((dB - db0) / (db1 - db0)), cl((-dl - dl0) / (dl1 - dl0)), cl(((d[i] - d[i + 1]) - (b[0] - b[1]) - rd0) / (rd1 - rd0)));
    s[y * w + x] = v; if (v > .5) m[y * w + x] = 1;
  }
  m = dil(m, w, h, close, 1); m = dil(m, w, h, close, 0);
  comps(m, w, h, 0, (l, e) => { if (!e && l.length < hole) l.forEach(p => m[p] = 1) });
  comps(m, w, h, 1, l => { if (l.length < minArea) l.forEach(p => m[p] = 0) });
  (o.petals || []).forEach(([cx, cy, r, k = 6]) => {
    let q = new Uint8Array(w * h); const inside = i => Math.hypot(i % w + x0 - cx, ((i / w) | 0) + y0 - cy) < r;
    for (let i = 0; i < w * h; i++) if (m[i] && inside(i)) q[i] = 1;
    q = dil(q, w, h, k, 1); q = dil(q, w, h, k, 0); comps(q, w, h, 0, (l, e) => { if (!e) l.forEach(p => q[p] = 1) });
    for (let i = 0; i < w * h; i++) if (q[i] && inside(i)) m[i] = 1;
  });
  (o.solid || []).forEach(([cx, cy, r]) => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (Math.hypot(x + x0 - cx, y + y0 - cy) < r) m[y * w + x] = 1 });
  if (o.big) { let best = 0; comps(m, w, h, 1, l => { best = Math.max(best, l.length) }); comps(m, w, h, 1, l => { if (l.length < best) l.forEach(p => m[p] = 0) }) }
  if (o.only) comps(m, w, h, 1, l => { if (!l.some(p => Math.hypot(p % w + x0 - o.only[0], ((p / w) | 0) + y0 - o.only[1]) < 4)) l.forEach(p => m[p] = 0) });
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let t = 0, n = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const X = x + b, Y = y + a; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const k = a && b ? 1 : a || b ? 2 : 4; t += m[Y * w + X] * k; n += k }
    const i = (y * w + x) * 4; let al = cl((t / n - .28) / .62); if (m[y * w + x] === 0) al = Math.min(al, .45);
    if (al > 0 && al < 1 && !o.keepEdge) { const b = bg(x, y), a = Math.max(al, .5); for (let k = 0; k < 3; k++) d[i + k] = Math.max(0, Math.min(255, (d[i + k] - (1 - a) * b[k]) / a)) }
    d[i + 3] = Math.round(al * 255);
  }
  g.putImageData(id, 0, 0); return c;
}
function trim(c) { const { width: w, height: h } = c, d = c.getContext('2d').getImageData(0, 0, w, h).data; let a = w, b = h, e = 0, f = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 12) { a = Math.min(a, x); e = Math.max(e, x); b = Math.min(b, y); f = Math.max(f, y) } const o = mk(e - a + 1, f - b + 1); o.getContext('2d').drawImage(c, -a, -b); return o }
const S = {};
function board(list, scale = 1, bg = '#d9b9a8', W = 1000, H = 800) { const c = mk(W, H), x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, W, H); let px = 6, py = 6, rh = 0; for (const n of list) { const s = S[n], w = s.width * scale, h = s.height * scale; if (px + w > W) { px = 6; py += rh + 6; rh = 0 } x.drawImage(s, px, py, w, h); x.fillStyle = '#003'; x.font = '15px sans-serif'; x.fillText(n, px + 2, py + 14); px += w + 6; rh = Math.max(rh, h) } show(c) }
