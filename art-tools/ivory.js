// Ivory palette, measured from the landing page: stone beige, cream petals, antique bronze-gold, olive leaves.
// Same drawings as paint.js and wardrobe.js; only the colours change. Remove this script from tools.html for the burgundy version.
const IVORY = [[0, 120, 88, 62], [.12, 190, 158, 130], [.26, 226, 201, 177], [.45, 246, 231, 214], [1, 255, 252, 246]];
const CHAMPAGNE = [[0, 78, 52, 30], [.12, 150, 113, 78], [.26, 203, 170, 134], [.45, 235, 212, 183], [1, 255, 247, 234]];
const BLUSH = [[0, 120, 80, 62], [.12, 190, 148, 124], [.26, 224, 190, 168], [.45, 243, 220, 203], [1, 255, 246, 238]];
const AMBER = [[0, 52, 30, 14], [.16, 120, 78, 44], [.34, 184, 133, 84], [.6, 232, 200, 154], [1, 255, 247, 232]];
const BRONZE = [[0, 30, 18, 8], [.25, 92, 60, 28], [.5, 150, 106, 58], [.75, 206, 168, 116], [1, 250, 232, 200]];
const rampAt = (R, t) => { for (let i = 1; i < R.length; i++) if (t <= R[i][0]) { const a = R[i - 1], b = R[i], k = (t - a[0]) / (b[0] - a[0] || 1); return [1, 2, 3].map(j => a[j] + (b[j] - a[j]) * k) } return R[R.length - 1].slice(1) };
const sstep = (a, b, t) => { t = Math.max(0, Math.min(1, (t - a) / (b - a))); return t * t * (3 - 2 * t) };
// recolour only the reds (burgundy petals, beads, ribbon); golds, greens and creams are left alone
function unred(c, R, inside) {
  const o = mk(c.width, c.height), x = o.getContext('2d', { willReadFrequently: true }); x.drawImage(c, 0, 0); const id = x.getImageData(0, 0, c.width, c.height), d = id.data;
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue; const [r, g, b] = [d[i], d[i + 1], d[i + 2]], mx = Math.max(r, g, b), mn = Math.min(r, g, b), s = mx ? (mx - mn) / mx : 0; if (s < .2 || mx - mn < 10) continue;
    let h = mx === r ? ((g - b) / (mx - mn)) * 60 : mx === g ? 120 + (b - r) / (mx - mn) * 60 : 240 + (r - g) / (mx - mn) * 60; h = ((h % 360) + 360) % 360; const dist = Math.min(Math.abs(h - 348), 360 - Math.abs(h - 348));
    const p = i / 4, ins = inside && inside(p % c.width, (p / c.width) | 0), w = ins ? sstep(48, 34, dist) * sstep(.22, .4, s) : sstep(36, 22, dist) * sstep(.22, .42, s); if (w <= 0) continue; const ramp = ins ? AMBER : R, t = rampAt(ramp, (.3 * r + .59 * g + .11 * b) / 255); d[i] += (t[0] - r) * w; d[i + 1] += (t[1] - g) * w; d[i + 2] += (t[2] - b) * w;
  }
  x.putImageData(id, 0, 0); return o;
}
// map a whole sprite through a tone ramp, keeping a little of its own colour
function tone(c, R, k = 1, gain = 1) { const o = mk(c.width, c.height), x = o.getContext('2d', { willReadFrequently: true }); x.drawImage(c, 0, 0); const id = x.getImageData(0, 0, c.width, c.height), d = id.data; for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const t = rampAt(R, Math.min(1, (.3 * d[i] + .59 * d[i + 1] + .11 * d[i + 2]) / 255 * gain)); for (let j = 0; j < 3; j++) d[i + j] += (t[j] - d[i + j]) * k } x.putImageData(id, 0, 0); return o }
const OLIVE = [[0, 22, 19, 8], [.2, 48, 44, 22], [.45, 92, 86, 48], [.7, 150, 138, 92], [1, 222, 208, 168]];
const BARE = {};
function tint2(s, filter) { const c = mk(s.width, s.height), x = c.getContext('2d'); x.filter = filter; x.drawImage(s, 0, 0); return c }
prep = async function () {
  await sprites(); for (const k of ['f2', 'b2', 'l1', 'l2', 'l3', 'top', 'br1', 'br2']) BARE[k] = S[k];
  S.b2 = tone(BARE.b2, [[0, 112, 80, 50], [.1, 190, 156, 118], [.22, 226, 200, 168], [.42, 246, 231, 210], [1, 255, 249, 238]], 1); S.b1 = tone(BARE.b2, [[0, 138, 98, 72], [.1, 206, 168, 138], [.22, 235, 206, 182], [.42, 248, 231, 216], [1, 255, 250, 243]], 1);
  S.f2 = tone(BARE.f2, [[0, 60, 40, 22], [.3, 140, 102, 66], [.6, 208, 178, 148], [.8, 240, 222, 203], [1, 255, 249, 240]], .72); S.f1 = tone(BARE.f2, [[0, 66, 46, 28], [.3, 150, 116, 82], [.6, 226, 201, 172], [.8, 249, 236, 217], [1, 255, 251, 240]], .9, 1.05); S.f3 = tone(BARE.f2, [[0, 70, 42, 28], [.3, 160, 112, 86], [.6, 222, 182, 158], [.8, 243, 218, 200], [1, 255, 246, 238]], .84);
  for (const k of ['l1', 'l2', 'l3']) S[k] = tone(BARE[k], OLIVE, .86, 1.12);
  S.top = tint2(unred(BARE.top, IVORY), 'saturate(.66) brightness(1.03)'); for (const k of ['br1', 'br2']) S[k] = tint2(BARE[k], 'saturate(.6)'); for (const k of ['p1', 'p2']) S[k] = unred(S[k], IVORY);
  for (const k of ['sharbat', 'rings', 'masjid', 'baraat', 'glass']) { const c = S[k], g = centreOf[k]; S[k] = unred(c, IVORY, (x, y) => Math.hypot(x - g[0] * c.width, y - g[1] * c.height) < g[2] * c.width); S[k] = tint2(S[k], 'saturate(.76)') }
  S.seal = await goldSeal();
};
// medallion centre (x, y) and inner radius, as fractions of the trimmed picture
const centreOf = { sharbat: [.655, .455, .3], rings: [.455, .475, .33], masjid: [.64, .535, .315], baraat: [.5, .55, .33], glass: [.64, .53, .33] };
async function goldSeal() { const k = 2, n = 150, c = mk(n * k, n * k), x = c.getContext('2d'), p = new Path2D(); x.imageSmoothingQuality = 'high'; x.drawImage(await load(L), 490 - n / 2, 901 - n / 2, n, n, 0, 0, n * k, n * k); x.globalCompositeOperation = 'destination-in'; x.filter = 'blur(1.4px)'; const P = [66, 66.5, 66, 66, 66.5, 67, 66.5, 66, 66, 66.5, 67, 66.5]; for (let a = 0; a < 360; a += 4) { const i = a / 30, r = (P[Math.floor(i) % 12] * (1 - i % 1) + P[(Math.floor(i) + 1) % 12] * (i % 1)) * k, q = [n * k / 2 + r * Math.cos(a / 57.2958), n * k / 2 + r * Math.sin(a / 57.2958)]; a ? p.lineTo(...q) : p.moveTo(...q) } p.closePath(); x.fill(p); return trim(c) }
foil = function (w = 512, h = 512) {
  const c = mk(w, h), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, w, h); ['#6e4720', '#b08650', '#ead2a6', '#9a6c36', '#d2ac78', '#7d5528', '#e0c393', '#8e6331', '#6e4720'].forEach((k, i, a) => g.addColorStop(i / (a.length - 1), k)); x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 1600; i++) { x.fillStyle = rnd() > .5 ? `rgba(255,238,205,${rr(.03, .14)})` : `rgba(74,42,12,${rr(.03, .14)})`; x.beginPath(); x.ellipse(rr(0, w), rr(0, h), rr(1, 9), rr(.5, 3), rr(0, 3), 0, 7); x.fill() } const o = mk(w * 2, h * 2), y = o.getContext('2d'); for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { y.save(); y.translate(a * w * 2, b * h * 2); y.scale(a ? -1 : 1, b ? -1 : 1); y.drawImage(c, 0, 0); y.restore() } return o;
};
gild = function (x, path, w, fp) { x.save(); x.lineJoin = 'round'; x.shadowColor = 'rgba(72,44,22,.38)'; x.shadowBlur = w * 1.3; x.shadowOffsetY = w * .5; x.strokeStyle = '#6a4722'; x.lineWidth = w * 1.14; x.stroke(path); x.shadowColor = 'transparent'; x.strokeStyle = fp; x.lineWidth = w; x.stroke(path); x.translate(-w * .12, -w * .16); x.strokeStyle = 'rgba(255,243,220,.5)'; x.lineWidth = w * .22; x.stroke(path); x.restore() };
marble = function (x, w, h) { const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#e9d6c2'); g.addColorStop(.5, '#f6eadb'); g.addColorStop(1, '#e7d2bd'); x.fillStyle = g; x.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { x.strokeStyle = `rgba(${rnd() > .5 ? '176,138,106' : '196,160,134'},${rr(.05, .16)})`; x.lineWidth = rr(.6, 3); x.beginPath(); let a = rr(0, w), b = rr(0, h); x.moveTo(a, b); for (let k = 0; k < 7; k++) { a += rr(-50, 50); b += rr(-30, 40); x.lineTo(a, b) } x.stroke() } };
background2 = async function (W = 780, H = 2400) {
  const c = mk(W, H), x = c.getContext('2d'), id = x.createImageData(W, H), d = id.data, g = await grain(), n1 = noise(W, H, 400, 11), n2 = noise(W, H, 150, 29), n3 = noise(W, H, 48, 53), n4 = noise(W, H, 300, 71), n5 = noise(W, H, 9, 97), n6 = noise(W, H, 3, 131);
  const A = [226, 203, 180], B = [248, 235, 219], warm = [236, 211, 187], light = [252, 243, 230], mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
  for (let y = 0; y < H; y++) for (let X = 0; X < W; X++) {
    const v = n1(X, y) * .5 + n2(X, y) * .32 + n3(X, y) * .18; let k = mix(A, B, sstep(.16, .66, v)); const t = n4(X, y) * .7 + n2(X, y) * .3;
    k = mix(k, warm, sstep(.52, .88, t) * .5); k = mix(k, light, sstep(.4, .1, t) * .55); const s = n3(X, y) * .5 + n5(X, y) * .5, l = g(X, y) * 1.15 + sstep(.72, .86, s) * -8 + sstep(.2, .08, s) * 6 + (n6(X, y) - .5) * 8 + Math.max(0, Math.abs(X / W - .5) * 2 - .55) * -20, i = (y * W + X) * 4;
    d[i] = k[0] + l; d[i + 1] = k[1] + l * 1.02; d[i + 2] = k[2] + l * 1.05; d[i + 3] = 255;
  }
  x.putImageData(id, 0, 0); return c;
};
pearl = function () { const c = mk(48, 48), x = c.getContext('2d'); x.shadowColor = 'rgba(70,44,22,.5)'; x.shadowBlur = 5; x.shadowOffsetY = 3; const g = x.createRadialGradient(18, 16, 1, 24, 24, 17); g.addColorStop(0, '#ffffff'); g.addColorStop(.35, '#f8ecdd'); g.addColorStop(.75, '#d9bd9e'); g.addColorStop(1, '#9c7750'); x.fillStyle = g; x.beginPath(); x.arc(24, 23, 15, 0, 7); x.fill(); return c };
// wardrobe: the same frames with smooth, rounded corners and a round badge
cardFrame = function () { const n = 330, c = mk(n, n), x = c.getContext('2d'), f = x.createPattern(foil(), 'repeat'), p = (k, s) => { const q = new Path2D(); q.roundRect(k, k, n - 2 * k, n - 2 * k, s); return q }; gild(x, p(12, 84), 7, f); gild(x, p(28, 70), 2.2, f); return c };
badge = function () { const c = mk(150, 150), x = c.getContext('2d'), f = x.createPattern(foil(), 'repeat'), q = r => { const p = new Path2D(); p.arc(75, 75, r, 0, 7); return p }; x.fillStyle = '#FBF3E7'; x.fill(q(58)); gild(x, q(58), 6, f); gild(x, q(47), 1.8, f); return c };
for (const n of Object.keys(LOOKS)) LOOKS[n].tint = '#FBF4E9';
brocade = (old => function () { const c = old(), o = mk(c.width, c.height), x = o.getContext('2d'); x.drawImage(c, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#9A7345'; x.fillRect(0, 0, o.width, o.height); x.globalCompositeOperation = 'source-over'; return o })(brocade);
async function buildAll() { const out = await build(); out.push(...await buildWardrobe()); return out }
async function sheetIvory() { const c = mk(1240, 1000), x = c.getContext('2d'); x.drawImage(await background2(780, 1000), 0, 0); x.drawImage(head2(), 20, 10, 560, 383); x.drawImage(corner2(), 0, 440, 300, 416); x.drawImage(S.seal, 330, 480, 130, 130); x.drawImage(S.top, 600, 0, 170, 334); x.drawImage(rule(), 330, 640, 360, 45); let X = 790; x.fillStyle = '#e4cfba'; x.fillRect(780, 0, 460, 1000); ['sharbat', 'rings', 'masjid', 'baraat', 'glass'].forEach((k, i) => x.drawImage(S[k], 790 + (i % 2) * 225, 10 + Math.floor(i / 2) * 235, 215, 215 * S[k].height / S[k].width)); ['f1', 'f2', 'f3', 'b1', 'b2', 'l1', 'l2', 'p1', 'p2'].forEach((k, i) => x.drawImage(S[k], 790 + (i % 4) * 110, 720 + Math.floor(i / 4) * 95, 85, 85 * S[k].height / S[k].width)); x.drawImage(pearl(), 340, 720); return c }
