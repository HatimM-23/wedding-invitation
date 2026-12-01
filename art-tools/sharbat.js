// Sharbat medallion: the couple's draped floral arch (source/sharbat-arch.webp), lifted off its white sticker border.
const ARCH_SRC = 'sharbat-arch.webp';
async function cutArch() {
  const im = await load(ARCH_SRC), w = im.width, h = im.height, c = mk(w, h), x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.drawImage(im, 0, 0);
  const id = x.getImageData(0, 0, w, h), d = id.data, N = w * h, out = new Uint8Array(N), st = [];
  // the border and backdrop are pure white and its hairline is grey; every petal is cream, so a little warmer
  const plain = p => { const i = p * 4, r = d[i], g = d[i + 1], b = d[i + 2], lo = Math.min(r, g, b), hi = Math.max(r, g, b); return lo > 214 && hi - lo <= 5 };
  const add = p => { if (!out[p] && plain(p)) { out[p] = 1; st.push(p) } };
  for (let X = 0; X < w; X++) { add(X); add(N - 1 - X) } for (let Y = 0; Y < h; Y++) { add(Y * w); add(Y * w + w - 1) } add(Math.round(h * .55) * w + Math.round(w * .48));
  while (st.length) { const p = st.pop(), X = p % w; if (X) add(p - 1); if (X < w - 1) add(p + 1); if (p >= w) add(p - w); if (p < N - w) add(p + w) }
  // white gaps closed in by stems and leaves
  const pure = new Uint8Array(N); for (let p = 0; p < N; p++) { const i = p * 4; if (!out[p] && Math.min(d[i], d[i + 1], d[i + 2]) >= 251 && Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]) <= 3) pure[p] = 1 } comps(pure, w, h, 1, l => { if (l.length > 26) l.forEach(p => out[p] = 1) });
  let keep = new Uint8Array(N); for (let p = 0; p < N; p++) keep[p] = out[p] ? 0 : 1; comps(keep, w, h, 1, l => { if (l.length < 60) l.forEach(p => keep[p] = 0) });
  // trim the last pale pixel of border, soften the edge and take the white back out of it
  const soft = new Float32Array(N); for (let Y = 1; Y < h - 1; Y++) for (let X = 1; X < w - 1; X++) { let t = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) t += keep[(Y + a) * w + X + b] * (a && b ? 1 : a || b ? 2 : 4); soft[Y * w + X] = t / 16 }
  for (let p = 0; p < N; p++) { let a = Math.max(0, Math.min(1, (soft[p] - .42) / .5)); if (!keep[p]) a = 0; const i = p * 4; if (a > 0 && a < 1) { const k = Math.max(a, .45); for (let j = 0; j < 3; j++) d[i + j] = Math.max(0, Math.min(255, (d[i + j] - (1 - k) * 255) / k)) } d[i + 3] = Math.round(a * 255) }
  x.putImageData(id, 0, 0); return trim(c);
}
async function sharbatMedallion() {
  const b = S.sharbat, k = 2, c = mk(b.width * k, b.height * k), x = c.getContext('2d'), X = 190 * k, Y = 138 * k, r = 103 * k; x.imageSmoothingQuality = 'high'; x.drawImage(b, 0, 0, c.width, c.height);
  x.save(); x.beginPath(); x.arc(X, Y, r, 0, 7); x.clip(); const bg = x.createRadialGradient(X, Y - r * .1, r * .1, X, Y, r); bg.addColorStop(0, '#FFF6E4'); bg.addColorStop(.42, '#F3DFC2'); bg.addColorStop(.8, '#DDBF98'); bg.addColorStop(1, '#C9A679'); x.fillStyle = bg; x.fillRect(X - r, Y - r, r * 2, r * 2);
  const a = await cutArch(), w = r * 2.02, h = w * a.height / a.width, y = Y - h * .505; x.save(); x.filter = 'blur(6px)'; x.fillStyle = 'rgba(110,76,42,.3)'; x.beginPath(); x.ellipse(X, y + h * .96, w * .42, h * .035, 0, 0, 7); x.fill(); x.restore(); x.filter = 'contrast(1.13) saturate(1.12) brightness(.97)'; x.shadowColor = 'rgba(90,58,28,.34)'; x.shadowBlur = 9; x.shadowOffsetY = 4; x.drawImage(a, X - w / 2, y, w, h); x.filter = 'none'; x.shadowColor = 'transparent';
  const g = x.createRadialGradient(X, Y, r * .82, X, Y, r); g.addColorStop(0, 'rgba(120,78,36,0)'); g.addColorStop(1, 'rgba(120,78,36,.24)'); x.fillStyle = g; x.fillRect(X - r, Y - r, r * 2, r * 2); x.restore();
  const p = new Path2D(); p.arc(X, Y, r + 1, 0, 7); gild(x, p, 4.4, x.createPattern(foil(), 'repeat')); return c;
}
// the random seed is restored so the rest of the artwork comes out exactly as before
prep = (old => async function () { await old(); const keep = seed; seed = 4711; S.sharbat = await sharbatMedallion(); seed = keep })(prep);
