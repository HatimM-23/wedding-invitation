// Wardrobe section art. Source is the WebP (22 Nov 2026): the older PNG still mentions and shows sarees, do not use it.
const W = 'wardrobe-guidelines.webp';
// crop of the four figures in each panel, and the pale tint behind them; wipe = leaf prints to remove (stage px)
const LOOKS = {
  sharbat: { r: [505, 248, 352, 238], tint: '#F3F1F6', wipe: [[[500,118],[588,118],[590,185],[566,205],[560,222],[500,225]]] },
  green: { r: [500, 526, 372, 241], tint: '#EEF3E6', wipe: [[[520,150],[574,150],[574,200],[556,215],[550,260],[546,330],[545,360],[530,350],[518,300],[508,260],[508,200]]] },
  noor: { r: [488, 808, 382, 238], tint: '#FFF3D9', wipe: [[[512,140],[592,140],[592,185],[575,208],[565,236],[545,236],[522,212],[512,190]]] },
  ivory: { r: [515, 1084, 352, 250], tint: '#FFF1EA', wipe: [[[520,118],[566,118],[566,168],[546,178],[520,176]],[[656,160],[692,160],[692,214],[660,208]]] },
  shab: { r: [528, 1370, 340, 243], tint: '#F3EEE9', wipe: [[[508,98],[564,98],[564,168],[546,186],[512,186]]] },
};
const KW = { db0: 16, db1: 28, dl0: 34, dl1: 56, rd0: 30, rd1: 50, close: 2, hole: 1400, minArea: 700, seed: [250, 229, 203] };
function enlarge(c, k = 2, amt = .8) {
  const w = c.width * k, h = c.height * k, o = mk(w, h), x = o.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, w, h);
  const id = x.getImageData(0, 0, w, h), s = id.data.slice(), d = id.data;
  for (let y = 2; y < h - 2; y++) for (let q = 2; q < w - 2; q++) { const i = (y * w + q) * 4; for (let ch = 0; ch < 3; ch++) { let t = 0; for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) t += s[((y + a) * w + q + b) * 4 + ch]; d[i + ch] = Math.max(0, Math.min(255, s[i + ch] + (s[i + ch] - t / 25) * amt)) } }
  x.putImageData(id, 0, 0); return o;
}
// divide the panel colour out, so the figures multiply cleanly onto any pale backdrop with no cut edges
async function figures(n) {
  const [X, Y, w, h] = LOOKS[n].r, c = mk(w, h), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(await load(W), X, Y, w, h, 0, 0, w, h);
  const id = x.getImageData(0, 0, w, h), d = id.data, bg = fitBg(d, w, h, [250, 229, 203], 40), a = (await matte(W, X, Y, w, h, KW)).getContext('2d').getImageData(0, 0, w, h).data;
  for (let y = 0; y < h; y++) { let l = w, r = -1; for (let q = 0; q < w; q++) if (a[(y * w + q) * 4 + 3] > 128) { l = Math.min(l, q); r = Math.max(r, q) }
    for (let q = 0; q < w; q++) { const i = (y * w + q) * 4, b = bg(q, y), out = r < 0 ? 1 : Math.max(0, Math.min(1, (Math.max(l - q, q - r) - 3) / 7)), edge = Math.min(1, (h - 1 - y) / 5); for (let k = 0; k < 3; k++) { let v = Math.min(255, d[i + k] / b[k] * 255); v = v > 240 ? 255 - (255 - v) * .55 : v; v += (255 - v) * out; d[i + k] = v + (255 - v) * (1 - edge) } d[i + 3] = 255 } }
  x.putImageData(id, 0, 0); return enlarge(c);
}
const SW = 720, SH = 590;
// portrait frame: scooped corners with a shallow ogee peak
function niche(k = 0) { const l = 26 + k, r = SW - 26 - k, t = 62 + k, b = SH - 40 - k, s = 46; return new Path2D(`M${l + s} ${b}A${s} ${s} 0 0 0 ${l} ${b - s}V${t + s + 30}A${s} ${s} 0 0 0 ${l + s} ${t + 30}C${l + 150} ${t + 22} ${SW / 2 - 70} ${t + 18} ${SW / 2} ${t - 28}C${SW / 2 + 70} ${t + 18} ${r - 150} ${t + 22} ${r - s} ${t + 30}A${s} ${s} 0 0 0 ${r} ${t + s + 30}V${b - s}A${s} ${s} 0 0 0 ${r - s} ${b}Z`) }
async function stage(n) {
  const c = mk(SW, SH), x = c.getContext('2d'), f = x.createPattern(foil(), 'repeat'), L0 = LOOKS[n], fig = await figures(n), gh = await ghost();
  x.save(); x.clip(niche()); x.fillStyle = L0.tint; x.fillRect(0, 0, SW, SH); const paperC = await paperTile(); x.globalAlpha = .5; x.globalCompositeOperation = 'multiply'; x.drawImage(paperC, 0, 0); x.globalAlpha = 1;
  const g = x.createRadialGradient(SW / 2, 300, 60, SW / 2, 300, 420); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(176,124,74,.42)'); x.fillStyle = g; x.fillRect(0, 0, SW, SH);
  x.globalAlpha = .5; x.drawImage(gh, SW - 160, 150, 124, 410); x.save(); x.translate(160, 150); x.scale(-1, 1); x.drawImage(gh, 0, 0, 124, 410); x.restore(); x.globalAlpha = 1;
  const k = Math.min(632 / fig.width, (n === 'ivory' || n === 'shab' ? 424 : 446) / fig.height), fw = fig.width * k, fh = fig.height * k, sx = (SW - fw) / 2, sy = SH - 58 - fh; x.filter = 'blur(9px)'; x.fillStyle = 'rgba(96,58,30,.34)'; x.beginPath(); x.ellipse(SW / 2, SH - 62, fw * .46, 15, 0, 0, 7); x.fill(); x.filter = 'none'; const fx = fig.getContext('2d'); fx.save(); fx.setTransform(1 / k, 0, 0, 1 / k, -sx / k, -sy / k); fx.filter = 'blur(3px)'; fx.fillStyle = '#fff'; for (const w of L0.wipe) { fx.beginPath(); w.forEach((q, j) => j ? fx.lineTo(...q) : fx.moveTo(...q)); fx.fill() } fx.restore(); x.drawImage(fig, sx, sy, fw, fh); x.restore();
  gild(x, niche(), 9, f); gild(x, niche(15), 2.4, f);
  for (const m of [0, 1]) { x.save(); if (m) { x.translate(SW, 0); x.scale(-1, 1) } st(x, 'l1', 30, SH - 100, 56, -.5); st(x, 'l2', 100, SH - 40, 70, .55); st(x, 'b2', 70, SH - 58, 62, .3); st(x, 'f2', 38, SH - 50, 78, -.2); st(x, 'f3', 92, SH - 34, 42, .5); x.restore() }
  st(x, 'l2', SW / 2 - 40, 52, 56, 2.9); st(x, 'l2', SW / 2 + 40, 52, 56, 3.4, true); st(x, 'f2', SW / 2, 44, 74, .1, false, .4); return c;
}
let _pt; async function paperTile() { if (_pt) return _pt; const b = await background2(SW, 800), x = b.getContext('2d', { willReadFrequently: true }), id = x.getImageData(0, 0, SW, 800), d = id.data; for (let i = 0; i < d.length; i += 4) { const v = Math.min(255, 240 + ((d[i] + d[i + 1] + d[i + 2]) / 3 - 222) * .7); d[i] = v; d[i + 1] = v; d[i + 2] = v } x.putImageData(id, 0, 0); return _pt = b }
const gilt = (n, col = '#F0CF8A') => { const s = S[n], c = mk(s.width, s.height), x = c.getContext('2d'); x.drawImage(s, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, c.width, c.height); x.globalCompositeOperation = 'destination-out'; x.globalAlpha = .5; x.globalCompositeOperation = 'luminosity'; x.globalAlpha = .55; x.drawImage(s, 0, 0); return c };
// woven brocade: an ogee trellis with a gilt flower in every opening
function brocade() {
  const w = 220, h = 300, c = mk(w, h), x = c.getContext('2d'); S.gf = gilt('f2'); S.gl = gilt('l2');
  const og = (X, Y) => { x.strokeStyle = '#F0CF8A'; for (const [lw, o] of [[2.2, 0], [1, 9]]) { x.lineWidth = lw; x.beginPath(); for (const m of [1, -1]) { x.moveTo(X, Y - h / 2 + o); x.bezierCurveTo(X + m * 8, Y - h * .3, X + m * (w / 2 - o), Y - h * .25, X + m * (w / 2 - o), Y); x.bezierCurveTo(X + m * (w / 2 - o), Y + h * .25, X + m * 8, Y + h * .3, X, Y + h / 2 - o) } x.stroke() } };
  const motif = (X, Y) => { st(x, 'gl', X - 24, Y + 26, 52, 2.5, false, 0); st(x, 'gl', X + 24, Y + 26, 52, -2.5, true, 0); st(x, 'gl', X, Y - 44, 46, -1.2, false, 0); st(x, 'gf', X, Y, 64, 0, false, 0) };
  og(w / 2, h / 2); motif(w / 2, h / 2); for (const X of [0, w]) for (const Y of [0, h]) { og(X, Y); motif(X, Y) } return c;
}
// card edge as a nine-slice border
function cardFrame() { const n = 330, c = mk(n, n), x = c.getContext('2d'), f = x.createPattern(foil(), 'repeat'), p = (k, s) => new Path2D(`M${k + s} ${k}H${n - k - s}A${s} ${s} 0 0 0 ${n - k} ${k + s}V${n - k - s}A${s} ${s} 0 0 0 ${n - k - s} ${n - k}H${k + s}A${s} ${s} 0 0 0 ${k} ${n - k - s}V${k + s}A${s} ${s} 0 0 0 ${k + s} ${k}Z`); gild(x, p(12, 60), 7, f); gild(x, p(28, 60), 2.2, f); return c }
function badge() { const c = mk(150, 150), x = c.getContext('2d'), f = x.createPattern(foil(), 'repeat'), q = r => { const p = new Path2D(); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.2832, b = (i + 1) / 8 * 6.2832, m = (a + b) / 2, R2 = r * 1.2; if (!i) p.moveTo(75 + r * Math.cos(a), 75 + r * Math.sin(a)); p.quadraticCurveTo(75 + R2 * Math.cos(m), 75 + R2 * Math.sin(m), 75 + r * Math.cos(b), 75 + r * Math.sin(b)) } p.closePath(); return p }; x.fillStyle = '#FFF6E4'; x.fill(q(56)); gild(x, q(56), 6, f); gild(x, q(46), 1.8, f); return c }
async function buildWardrobe() { await prep(); const out = []; for (const n of Object.keys(LOOKS)) out.push(await save(await stage(n), `look-${n}.webp`, .86)); out.push(await save(brocade(), 'brocade.webp', .8), await save(cardFrame(), 'card-frame.webp', .9), await save(badge(), 'badge.webp', .9)); return out }
