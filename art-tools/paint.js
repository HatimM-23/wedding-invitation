const R = 'rsvp-background.png', T = 'continuous-event-timeline.png', L = 'landing-background.png';
const K = { rd0: 46, rd1: 72, dl0: 62, dl1: 96, minArea: 90 };
const circ = (cx, cy, r, n = 40) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos(i / n * 6.2832), cy + r * Math.sin(i / n * 6.2832)]);
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, rr = (a, b) => a + (b - a) * rnd();

async function sprites() {
  const cream = { rd0: 300, rd1: 320, dl0: 300, dl1: 320, db0: 8, db1: 18, minArea: 10, close: 3 };
  S.f1 = trim(await matte(R, 0, 1000, 250, 420, { ...cream, inc: [circ(90, 1183, 72)], petals: [[90, 1183, 72, 9]], big: true }));
  S.f2 = trim(await matte(R, 740, 940, 231, 430, { ...cream, inc: [circ(882, 1261, 76)], petals: [[882, 1261, 76, 9]], big: true }));
  S.f3 = trim(await matte(R, 0, 1000, 250, 420, { ...cream, inc: [circ(120, 1313, 36)], petals: [[120, 1313, 36, 6]], big: true }));
  const red = { db0: 300, db1: 320, dl0: 300, dl1: 320, rd0: 44, rd1: 66, minArea: 200 };
  S.b1 = trim(await matte(R, 740, 940, 231, 430, { ...red, inc: [[[876, 1115], [971, 1115], [971, 1168], [950, 1195], [876, 1200]]], petals: [[924, 1159, 46, 5]], big: true }));
  S.b2 = trim(await matte(R, 0, 1000, 250, 420, { ...red, inc: [circ(42, 1279, 47)], petals: [[42, 1279, 47, 5]], big: true }));
  const dark = { db0: 300, db1: 320, rd0: 300, rd1: 320, dl0: 60, dl1: 90, minArea: 200 };
  S.l1 = trim(await matte(R, 20, 1008, 80, 100, { ...dark, close: 4, inc: [[[24, 1012], [50, 1015], [84, 1060], [86, 1096], [70, 1100], [40, 1070]]], hole: 4000, only: [55, 1060] }));
  S.l2 = trim(await matte(R, 148, 1122, 92, 85, { ...dark, close: 4, inc: [[[150, 1185], [165, 1150], [236, 1125], [238, 1135], [218, 1178], [180, 1200], [155, 1200]]], hole: 4000, only: [190, 1170] }));
  S.l3 = trim(await matte(R, 880, 1050, 85, 95, { ...dark, close: 4, inc: [[[884, 1140], [884, 1105], [905, 1070], [950, 1054], [952, 1064], [938, 1105], [905, 1132], [890, 1142]]], hole: 4000, only: [915, 1095] }));
  S.br1 = trim(await matte(R, 840, 945, 131, 200, { ...K, inc: [[[840, 975], [880, 985], [905, 945], [971, 945], [971, 1050], [925, 1060], [893, 1080], [880, 1143], [862, 1143], [848, 1120], [840, 1060], [830, 1050]]], minArea: 40 }));
  S.br2 = trim(await matte(R, 750, 1060, 110, 160, { ...K, inc: [[[755, 1065], [800, 1070], [860, 1130], [858, 1215], [840, 1215], [815, 1175], [780, 1150], [755, 1090]]], minArea: 40 }));
  S.p1 = trim(await matte(R, 392, 118, 52, 52, { ...K, only: [415, 142] }));
  S.p2 = trim(await matte(R, 680, 205, 95, 60, { ...K, only: [725, 235] }));
  S.seal = trim(await matte(R, 405, 1250, 170, 170, { flat: [243, 220, 184], rd0: 34, rd1: 60, db0: 300, db1: 320, dl0: 150, dl1: 190, close: 4, hole: 20000, minArea: 2000, only: [460, 1380], solid: [[490, 1333, 70]], inc: [circ(490, 1333, 78)] }));
  const tr = await matte(R, 640, 0, 331, 150, { ...K, petals: [[770, 60, 60, 6], [850, 30, 50, 4], [897, 83, 40, 5], [920, 25, 48, 6], [715, 20, 45, 5]], exc: [[[885, 112], [945, 112], [945, 150], [885, 150]]] });
  const lan = await matte(R, 820, 95, 151, 510, { ...K, db0: 14, db1: 30, dl0: 40, dl1: 66, rd0: 14, rd1: 34, close: 3, hole: 8000, only: [917, 300], petals: [[917, 300, 72, 10], [917, 200, 60, 10]], exc: [[[820, 95], [838, 95], [838, 400], [820, 400]], [[870, 380], [890, 380], [890, 500], [850, 500]], [[820, 95], [880, 95], [874, 120], [846, 150], [820, 150]]] });
  const top = mk(331, 610), tx = top.getContext('2d'); tx.drawImage(tr, 0, 0); tx.drawImage(lan, 180, 95); S.top = trim(top);

  const KT = { db0: 13, db1: 26, rd0: 30, rd1: 52, dl0: 34, dl1: 60, minArea: 70, close: 2, hole: 700, seed: [249, 235, 211] };
  const med = async (n, x, y, w, h, c, exc, loose) => { const m = await matte(T, x, y, w, h, { ...KT, solid: [c], only: loose ? null : [c[0], c[1]], exc }), o = mk(w, h), q = o.getContext('2d'), ring = r => { const p = new Path2D(); p.arc(c[0] - x, c[1] - y, r, 0, 7); return p }; q.fillStyle = '#fff3dc'; q.fill(ring(c[2] + 6)); gild(q, ring(c[2] + 6), 4, q.createPattern(foil(), 'repeat')); q.drawImage(m, 0, 0); S[n] = trim(o) };
  await med('sharbat', 20, 225, 375, 320, [242, 363, 108], [[[338, 262], [395, 262], [395, 480], [322, 484], [348, 440], [358, 363], [348, 300]], [[250, 225], [300, 225], [284, 229], [262, 229]], [[232, 498], [395, 498], [395, 545], [255, 545], [236, 512]], [[251, 484], [300, 492], [300, 520], [248, 502]]], true);
  await med('rings', 425, 555, 349, 325, [561, 701, 104], [[[425, 596], [470, 596], [452, 640], [444, 701], [452, 770], [490, 812], [498, 830], [425, 830]], [[530, 555], [556, 555], [548, 580], [530, 580]], [[425, 818], [516, 818], [520, 880], [425, 880]]]);
  await med('masjid', 15, 915, 375, 325, [232, 1072, 115], [[[345, 972], [390, 972], [390, 1205], [318, 1205], [345, 1140], [354, 1072], [345, 1005]], [[262, 915], [300, 915], [290, 940], [274, 940]], [[238, 1208], [390, 1208], [390, 1240], [258, 1240]]]);
  await med('baraat', 425, 1235, 349, 370, [576, 1422, 114], [[[425, 1306], [470, 1306], [458, 1360], [452, 1422], [460, 1480], [490, 1520], [425, 1535]], [[425, 1235], [556, 1235], [546, 1282], [425, 1290]], [[425, 1556], [534, 1552], [530, 1605], [425, 1605]]]);
  await med('glass', 15, 1600, 370, 330, [213, 1760, 110], [[[322, 1660], [385, 1660], [385, 1885], [300, 1885], [325, 1830], [334, 1760], [325, 1690]], [[240, 1600], [275, 1600], [262, 1622], [246, 1622]], [[212, 1890], [385, 1890], [385, 1930], [240, 1930]]]);
}

// stamp a sprite: centre, width, rotation, optional mirror and soft shadow
function st(x, n, cx, cy, w, rot = 0, flip = false, sh = .28) { const s = S[n], k = w / s.width; x.save(); x.translate(cx, cy); x.rotate(rot); if (flip) x.scale(-1, 1); if (sh) { x.shadowColor = `rgba(70,38,22,${sh})`; x.shadowBlur = w * .09; x.shadowOffsetX = w * .02; x.shadowOffsetY = w * .035 } x.drawImage(s, -w / 2, -s.height * k / 2, w, s.height * k); x.restore() }

function corner() {
  const c = mk(440, 560), x = c.getContext('2d');
  st(x, 'br1', 150, 130, 190, -.5, true, .16); st(x, 'br2', 300, 400, 150, 1.25, false, .16); st(x, 'br1', 60, 190, 150, -.95, true, .14);
  st(x, 'l1', 70, 265, 120, .25); st(x, 'l3', 205, 250, 140, .05); st(x, 'l2', 285, 355, 150, .2); st(x, 'l2', 260, 470, 140, .75); st(x, 'l1', 30, 420, 120, -.9);
  st(x, 'b1', 225, 300, 130, -.1); st(x, 'b1', 42, 320, 125, -.9, true); st(x, 'f1', 80, 430, 190, -.2); st(x, 'b2', 205, 480, 150, .3); st(x, 'f2', 155, 355, 205, .15); st(x, 'f3', 275, 440, 92, .3); st(x, 'f3', 110, 520, 100, 1);
  return c;
}

// gold-leaf texture used for every gilded edge
function foil(w = 512, h = 512) {
  const c = mk(w, h), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, w, h);
  ['#8a5c1c', '#d9b266', '#f7e7b4', '#b98634', '#e9cd88', '#93641f', '#f1dda2', '#a87428', '#8a5c1c'].forEach((k, i, a) => g.addColorStop(i / (a.length - 1), k)); x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 1600; i++) { x.fillStyle = rnd() > .5 ? `rgba(255,243,200,${rr(.03, .16)})` : `rgba(92,52,10,${rr(.03, .14)})`; x.beginPath(); x.ellipse(rr(0, w), rr(0, h), rr(1, 9), rr(.5, 3), rr(0, 3), 0, 7); x.fill() } const o = mk(w * 2, h * 2), y = o.getContext('2d'); for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { y.save(); y.translate(a * w * 2, b * h * 2); y.scale(a ? -1 : 1, b ? -1 : 1); y.drawImage(c, 0, 0); y.restore() } return o;
}
function gild(x, path, w, fp) { x.save(); x.lineJoin = 'round'; x.shadowColor = 'rgba(72,36,12,.42)'; x.shadowBlur = w * 1.3; x.shadowOffsetY = w * .5; x.strokeStyle = '#6f4516'; x.lineWidth = w * 1.18; x.stroke(path); x.shadowColor = 'transparent'; x.strokeStyle = fp; x.lineWidth = w; x.stroke(path); x.translate(-w * .12, -w * .16); x.strokeStyle = 'rgba(255,247,214,.62)'; x.lineWidth = w * .24; x.stroke(path); x.restore() }

// arch geometry at 1110px wide (370 css px at 3x)
const AW = 1110, HEAD = 700;
function archPath(k, H) {
  const P = [[22, 640], [66, 462], [178, 318], [326, 214], [446, 130]].map(([a, b]) => [555 - (555 - a) * (1 - k / 533), b + k * .95]), ap = [555, 30 + k * 1.3];
  const r = [110, 112, 106, 92].map(v => v + k * .7); let d = `M${P[0][0]} ${H}V${P[0][1]}`;
  for (let i = 1; i < 5; i++) d += `A${r[i - 1]} ${r[i - 1]} 0 0 1 ${P[i][0]} ${P[i][1]}`;
  const [a, b] = P[4]; d += `C${a + 48} ${b - 14} ${ap[0] - 26} ${b - 36} ${ap[0]} ${ap[1]}C${ap[0] + 26} ${b - 36} ${1110 - a - 48} ${b - 14} ${1110 - a} ${b}`;
  for (let i = 3; i >= 0; i--) d += `A${r[i]} ${r[i]} 0 0 1 ${1110 - P[i][0]} ${P[i][1]}`; return d + `V${H}`;
}
function centreline(H) { const e = document.createElementNS('http://www.w3.org/2000/svg', 'path'); e.setAttribute('d', archPath(46, H)); return e }
// marble band with inlaid vine, gilded on both edges; column part repeats every TILE px
const TILE = 360;
function vine(x, at, len, step, phase = 0) {
  const pts = []; for (let s = 0; s <= len; s += 6) { const [px, py, t] = at(s); const o = Math.sin((s + phase) / step * Math.PI) * 14; pts.push([px + Math.cos(t + 1.5708) * o, py + Math.sin(t + 1.5708) * o, t]) }
  x.save(); x.lineCap = 'round'; x.strokeStyle = 'rgba(84,62,30,.8)'; x.lineWidth = 3.4; x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.stroke(); x.strokeStyle = 'rgba(205,165,90,.8)'; x.lineWidth = 1.1; x.stroke(); x.restore();
  for (let s = 0, i = 0; s <= len - 1; s += step / 2, i++) {
    const [px, py, t] = at(s), side = i % 4 < 2 ? 1 : -1, nx = Math.cos(t + 1.5708), ny = Math.sin(t + 1.5708);
    if (i % 2) { st(x, 'l2', px + nx * 16 * side, py + ny * 16 * side, 46, t + (side > 0 ? .5 : -1.1), false, .18); st(x, 'l2', px - nx * 15 * side, py - ny * 15 * side, 38, t + (side > 0 ? -1 : .6) + 3.14, false, .18) }
    else { const f = i % 8 === 0 ? 'b1' : i % 8 === 4 ? 'b2' : 'f3'; st(x, f, px, py, f === 'f3' ? 50 : 56, t + 1.57 + i * .6, false, .3) }
  }
}
function marble(x, w, h) { const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#f3dfc6'); g.addColorStop(.5, '#fbf0de'); g.addColorStop(1, '#f1dac0'); x.fillStyle = g; x.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { x.strokeStyle = `rgba(${rnd() > .5 ? '196,150,112' : '214,160,140'},${rr(.05, .17)})`; x.lineWidth = rr(.6, 3); x.beginPath(); let a = rr(0, w), b = rr(0, h); x.moveTo(a, b); for (let k = 0; k < 7; k++) { a += rr(-50, 50); b += rr(-30, 40); x.lineTo(a, b) } x.stroke() } }
function archHead() {
  const c = mk(AW, HEAD), x = c.getContext('2d'), f = x.createPattern(foil(), 'repeat'), H = HEAD + 40, pad = 14; x.translate(pad, 0); x.scale((AW - pad * 2) / AW, 1);
  const outer = new Path2D(archPath(0, H)), inner = new Path2D(archPath(92, H)), band = new Path2D(archPath(0, H) + 'Z ' + archPath(92, H) + 'Z');
  x.save(); x.clip(band, 'evenodd'); marble(x, AW, HEAD); const e = centreline(HEAD), len = e.getTotalLength(), at = s => { const a = e.getPointAtLength(Math.min(len, s)), b = e.getPointAtLength(Math.min(len, s + 3)); return [a.x, a.y, Math.atan2(b.y - a.y, b.x - a.x)] };
  const half = len / 2; vine(x, s => at(s), half, 180); x.save(); x.translate(AW, 0); x.scale(-1, 1); vine(x, s => at(s), half, 180); x.restore(); x.restore();
  gild(x, outer, 9, f); gild(x, new Path2D(archPath(13, H)), 2.6, f); gild(x, new Path2D(archPath(79, H)), 2.6, f); gild(x, inner, 8, f); st(x, 'f2', 555, 88, 104, .1, false, .4); st(x, 'l2', 500, 112, 64, 2.7); st(x, 'l2', 610, 112, 64, 3.5, true); st(x, 'f2', 555, 88, 104, .1, false, .35); return c;
}
function column() {
  const fp = x => { const f = x.createPattern(foil(), 'repeat'); f.setTransform(new DOMMatrix().scale(1, TILE / 1024)); return f };
  const c = mk(140, TILE), x = c.getContext('2d'), f = fp(x), k = (AW - 28) / AW, X = v => 14 + v * k, at0 = a => 555 - (533) * (1 - a / 533);
  x.save(); x.beginPath(); x.rect(X(at0(0)), 0, X(at0(92)) - X(at0(0)), TILE); x.clip(); marble(x, 140, TILE); for (const o of [0]) vine(x, s => [X(at0(46)), TILE - s + o, -1.5708], TILE, 180); st(x, 'b1', X(at0(46)), 0, 56, 0, false, .3); st(x, 'b1', X(at0(46)), TILE, 56, 0, false, .3); x.restore();
  for (const [a, w] of [[0, 9], [13, 2.6], [79, 2.6], [92, 8]]) gild(x, new Path2D(`M${X(at0(a))} -40V${TILE + 40}`), w, f); return c;
}

// seamless grain from the landing page's own stone paper, plus warm watercolour washes
async function paper() {
  const img = await load(L), N = 480, c = mk(N, N), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 285, 300, 360, 270, 0, 0, N, N);
  const b = mk(N, N), bx = b.getContext('2d', { willReadFrequently: true }); bx.filter = 'blur(22px)'; bx.drawImage(c, -0, -0); const a = x.getImageData(0, 0, N, N), bl = bx.getImageData(0, 0, N, N), hi = new Float32Array(N * N * 3);
  for (let i = 0; i < N * N; i++) for (let k = 0; k < 3; k++) hi[i * 3 + k] = bl.data[i * 4 + 3] > 250 ? a.data[i * 4 + k] - bl.data[i * 4 + k] : 0;
  const M = 400, o = 40, out = mk(M, M), ox = out.getContext('2d'), d = ox.createImageData(M, M), px = (X, Y, k) => hi[((Y + 40) * N + X + 40) * 3 + k] || 0, B = 60, w = t => t < B ? t / B : 1;
  for (let Y = 0; Y < M; Y++) for (let X = 0; X < M; X++) for (let k = 0; k < 3; k++) { const X2 = (X + M / 2) % M, Y2 = (Y + M / 2) % M, ex = Math.min(w(X), w(M - 1 - X)), ey = Math.min(w(Y), w(M - 1 - Y)), m = ex * ey; const v = px(X, Y, k) * m + px(X2, Y2, k) * (1 - m); d.data[(Y * M + X) * 4 + k] = Math.max(0, Math.min(255, 128 + v * 1.9)); d.data[(Y * M + X) * 4 + 3] = 255 }
  ox.putImageData(d, 0, 0); return out;
}
// layered, deformed translucent polygons: the classic watercolour-bloom technique
function wash(x, cx, cy, r, rgb, al = .03, layers = 42, sq = 1) {
  const mkp = (p, v, n) => { for (let k = 0; k < n; k++) { const q = []; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], t = rr(.35, .65), L = Math.hypot(b[0] - a[0], b[1] - a[1]); q.push(a, [a[0] + (b[0] - a[0]) * t + (rnd() + rnd() - 1) * L * v, a[1] + (b[1] - a[1]) * t + (rnd() + rnd() - 1) * L * v]) } p = q; v *= .8 } return p };
  const base = mkp(Array.from({ length: 9 }, (_, i) => [cx + r * Math.cos(i / 9 * 6.2832) * rr(.75, 1.15), cy + r * sq * Math.sin(i / 9 * 6.2832) * rr(.75, 1.15)]), .55, 3);
  for (let i = 0; i < layers; i++) { const p = mkp(base, .5, 2); x.fillStyle = `rgba(${rgb},${al})`; x.beginPath(); p.forEach((q, j) => j ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); x.fill() }
}
async function background(W = 780, H = 2600) {
  const c = mk(W, H), x = c.getContext('2d'); x.fillStyle = '#F1DFC9'; x.fillRect(0, 0, W, H);
  const cols = ['233,190,168', '246,224,190', '222,176,150', '250,238,216', '214,196,160', '238,202,186', '205,188,150', '232,180,160'];
  x.filter = 'blur(9px)'; for (let i = 0; i < 26; i++) { const y = (i + .5) / 26 * H, s = i % 2 ? rr(.0, .3) : rr(.7, 1), k = cols[i % cols.length], r = rr(170, 330), sq = rr(.6, 1); const sd = seed; for (const dy of [0, -H, H]) { seed = sd; wash(x, s * W, y + dy, r, k, .024, 34, sq) } }
  x.filter = 'blur(26px)'; for (let i = 0; i < 12; i++) { const y = rr(0, H), r = rr(150, 260), X = rr(.3, .7) * W; for (const dy of [0, -H, H]) { const g = x.createRadialGradient(X, y + dy, 0, X, y + dy, r); g.addColorStop(0, 'rgba(255,247,230,.34)'); g.addColorStop(1, 'rgba(255,247,230,0)'); x.fillStyle = g; x.fillRect(X - r, y + dy - r, r * 2, r * 2) } }
  x.filter = 'none'; const g = await paper(); x.globalCompositeOperation = 'soft-light'; x.globalAlpha = 1; x.fillStyle = x.createPattern(g, 'repeat'); x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'overlay'; x.globalAlpha = .55; x.fillRect(0, 0, W, H); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; return c;
}
// soft leaf shadows, echoing the dappled light on the landing page
function dapple(W = 780, H = 900) { const c = mk(W, H), x = c.getContext('2d'); x.filter = 'blur(13px)'; const leaf = (X, Y, l, a) => { x.save(); x.translate(X, Y); x.rotate(a); x.fillStyle = 'rgba(120,74,44,.30)'; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(l * .5, -l * .26, l, 0); x.quadraticCurveTo(l * .5, l * .26, 0, 0); x.fill(); x.restore() }; for (let b = 0; b < 4; b++) { let X = W + 30, Y = b * 190 - 60, a = 2.55 + rr(-.15, .2); for (let i = 0; i < 13; i++) { X += Math.cos(a) * 46; Y += Math.sin(a) * 46; leaf(X, Y, rr(90, 150), a + (i % 2 ? .7 : -.7)); a += rr(-.06, .1) } } return c }
function beadLine() { const c = mk(30, 240), x = c.getContext('2d'), f = x.createPattern(foil(), 'repeat'); gild(x, new Path2D('M15 -30V270'), 4, f); return c }
function pearl() { const c = mk(48, 48), x = c.getContext('2d'); x.shadowColor = 'rgba(60,20,20,.45)'; x.shadowBlur = 5; x.shadowOffsetY = 3; const g = x.createRadialGradient(18, 17, 1, 24, 24, 17); g.addColorStop(0, '#ffc9cf'); g.addColorStop(.28, '#c23a55'); g.addColorStop(.7, '#8a1530'); g.addColorStop(1, '#4b0a1a'); x.fillStyle = g; x.beginPath(); x.arc(24, 23, 15, 0, 7); x.fill(); return c }
// tone variants of the cleanest cut-outs: rose + ivory blossoms, olive leaves
function tint(n, filter) { const s = S[n], c = mk(s.width, s.height), x = c.getContext('2d'); x.filter = filter; x.drawImage(s, 0, 0); return c }
async function prep() {
  await sprites();
  S.f1 = tint('f2', 'brightness(1.07) saturate(.72)'); S.f3 = tint('f2', 'sepia(.2) hue-rotate(-20deg) saturate(1.3) brightness(.93)'); S.b1 = tint('b2', 'hue-rotate(-6deg) saturate(.82) brightness(1.32)');
  for (const k of ['l1', 'l2', 'l3']) S[k] = tint(k, 'hue-rotate(34deg) saturate(1.05) brightness(1.22)');
}
// value noise, several octaves, vertically seamless
function noise(W, H, cell, sd) { const gw = Math.ceil(W / cell) + 2, gh = Math.round(H / cell), g = new Float32Array(gw * gh); let s = sd; for (let i = 0; i < g.length; i++) { s = (s * 16807) % 2147483647; g[i] = s / 2147483647 } const f = t => t * t * (3 - 2 * t); return (x, y) => { const u = x / cell, v = y / H * gh, i = Math.floor(u), j = Math.floor(v), a = f(u - i), b = f(v - j), G = (p, q) => g[(((q % gh) + gh) % gh) * gw + p]; return (G(i, j) * (1 - a) + G(i + 1, j) * a) * (1 - b) + (G(i, j + 1) * (1 - a) + G(i + 1, j + 1) * a) * b } }
async function grain() {
  const img = await load(L), N = 520, c = mk(N, N), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 402, 262, 250, 250, 0, 0, N, N);
  const a = x.getImageData(0, 0, N, N).data, t = mk(N, N), tx = t.getContext('2d', { willReadFrequently: true }); tx.drawImage(c, 0, 0, N, N, 0, 0, 13, 13); const u = mk(N, N), ux = u.getContext('2d', { willReadFrequently: true }); ux.imageSmoothingQuality = 'high'; ux.drawImage(t, 0, 0, 13, 13, 0, 0, N, N); const b = ux.getImageData(0, 0, N, N).data;
  const M = 400, o = 60, hi = new Float32Array(M * M), w = t => Math.max(0, Math.min(1, t / 70)), px = (X, Y) => { const i = ((Y + o) * N + X + o) * 4; return (a[i] - b[i]) * .3 + (a[i + 1] - b[i + 1]) * .59 + (a[i + 2] - b[i + 2]) * .11 };
  for (let Y = 0; Y < M; Y++) for (let X = 0; X < M; X++) { const m = w(Math.min(X, M - 1 - X)) * w(Math.min(Y, M - 1 - Y)); hi[Y * M + X] = px(X, Y) * m + px((X + 200) % M, (Y + 200) % M) * (1 - m) } return (X, Y) => hi[(Y % M) * M + X % M];
}
async function background2(W = 780, H = 2400) {
  const c = mk(W, H), x = c.getContext('2d'), id = x.createImageData(W, H), d = id.data, g = await grain(), n1 = noise(W, H, 400, 11), n2 = noise(W, H, 150, 29), n3 = noise(W, H, 48, 53), n4 = noise(W, H, 300, 71), n5 = noise(W, H, 9, 97), n6 = noise(W, H, 3, 131);
  const A = [236, 208, 180], B = [251, 236, 214], rose = [236, 184, 164], sage = [222, 206, 166], mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t], ss = (a, b, t) => { t = Math.max(0, Math.min(1, (t - a) / (b - a))); return t * t * (3 - 2 * t) };
  for (let y = 0; y < H; y++) for (let X = 0; X < W; X++) {
    const v = n1(X, y) * .5 + n2(X, y) * .32 + n3(X, y) * .18; let k = mix(A, B, ss(.22, .7, v)); const t = n4(X, y) * .7 + n2(X, y) * .3;
    k = mix(k, rose, ss(.5, .86, t) * .68); k = mix(k, sage, ss(.42, .1, t) * .3); const s = n3(X, y) * .5 + n5(X, y) * .5, fleck = ss(.72, .86, s) * -9 + ss(.2, .08, s) * 6, e = Math.max(0, Math.abs(X / W - .5) * 2 - .55) * -26, l = g(X, y) * 1.05 + fleck + (n6(X, y) - .5) * 9 + e, i = (y * W + X) * 4;
    d[i] = k[0] + l; d[i + 1] = k[1] + l * 1.03; d[i + 2] = k[2] + l * 1.08; d[i + 3] = 255;
  }
  x.putImageData(id, 0, 0); return c;
}
// faint printed sprigs lifted from the RSVP artwork
async function ghost() { const X0 = 868, Y0 = 640, w = 103, h = 340, c = mk(w, h), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(await load(R), X0, Y0, w, h, 0, 0, w, h); const id = x.getImageData(0, 0, w, h), d = id.data, bg = fitBg(d, w, h, [240, 214, 174], 30); for (let y = 0; y < h; y++) for (let q = 0; q < w; q++) { const i = (y * w + q) * 4, b = bg(q, y), k = (.3 * (b[0] - d[i]) + .59 * (b[1] - d[i + 1]) + .11 * (b[2] - d[i + 2])); d[i] = 150; d[i + 1] = 92; d[i + 2] = 48; d[i + 3] = Math.max(0, Math.min(1, (k - 5) / 52)) * 190 * Math.min(1, y / 50, (h - y) / 50, q / 34) } x.putImageData(id, 0, 0); return c }
function head2() { const c = mk(AW, 760), x = c.getContext('2d'), inner = new Path2D(archPath(92, 800)); x.save(); x.translate(14, 0); x.scale((AW - 28) / AW, 1); x.fillStyle = 'rgba(255,248,234,.66)'; x.fill(inner); x.restore(); x.drawImage(headBand(), 0, 0); return c }
function headBand() {
  const H0 = 760, c = mk(AW, H0), x = c.getContext('2d'), f = x.createPattern(foil(), 'repeat'), H = H0 + 40; f.setTransform(new DOMMatrix().scale(1, 380 / 1024)); x.translate(14, 0); x.scale((AW - 28) / AW, 1);
  const outer = new Path2D(archPath(0, H)), inner = new Path2D(archPath(92, H)), band = new Path2D(archPath(0, H) + 'Z ' + archPath(92, H) + 'Z');
  x.save(); x.clip(band, 'evenodd'); marble(x, AW, H0); const e = centreline(H0), len = e.getTotalLength(), at = s => { const a = e.getPointAtLength(Math.min(len, s)), b = e.getPointAtLength(Math.min(len, s + 3)); return [a.x, a.y, Math.atan2(b.y - a.y, b.x - a.x)] };
  for (const m of [0, 1]) { x.save(); if (m) { x.translate(AW, 0); x.scale(-1, 1) } vine(x, at, len / 2 - 60, 180); x.restore() } x.restore();
  for (const [k, w] of [[0, 9], [13, 2.6], [79, 2.6], [92, 8]]) gild(x, k === 0 ? outer : k === 92 ? inner : new Path2D(archPath(k, H)), w, f);
  st(x, 'l1', 478, 120, 62, 2.2); st(x, 'l1', 632, 120, 62, -2.2, true); st(x, 'l2', 490, 92, 84, 3.0); st(x, 'l2', 620, 92, 84, 3.28, true); st(x, 'b2', 500, 122, 60, .4); st(x, 'b2', 610, 122, 60, -.4, true); st(x, 'f1', 555, 96, 122, .1, false, .4); return c;
}
function corner2() {
  const c = mk(490, 680), x = c.getContext('2d'); x.translate(14, 10);
  st(x, 'br1', 190, 120, 180, -.1, true, .16); st(x, 'br1', 60, 150, 170, -.35, true, .14); st(x, 'br2', 330, 455, 150, 1.5, true, .16); st(x, 'br1', 345, 400, 130, .95, false, .12);
  st(x, 'l1', 60, 285, 115, .1); st(x, 'l3', 220, 270, 120, .0); st(x, 'l2', 310, 380, 150, .25); st(x, 'l2', 300, 505, 150, .85); st(x, 'l1', 150, 235, 90, .5); st(x, 'l2', 60, 390, 140, 2.5); st(x, 'l3', 235, 545, 100, 2);
  st(x, 'f3', 240, 350, 120, .3); st(x, 'b2', 70, 360, 135, -.5); st(x, 'f3', 45, 545, 130, 1.1); st(x, 'b1', 255, 500, 118, .9); st(x, 'f1', 110, 475, 205, -.35); st(x, 'f2', 175, 385, 170, .5); st(x, 'b2', 200, 555, 96, 1.7); st(x, 'b1', 290, 425, 72, .2); return c;
}
function base() { const c = mk(AW, 70), x = c.getContext('2d'), f = x.createPattern(foil(), 'repeat'); x.save(); x.beginPath(); x.rect(14, 14, AW - 28, 38); x.clip(); marble(x, AW, 70); x.restore(); for (const [y, w] of [[14, 9], [24, 2.4], [43, 2.4], [53, 8]]) gild(x, new Path2D(`M14 ${y}H${AW - 14}`), w, f); return c }
function rule() { const c = mk(480, 60), x = c.getContext('2d'), f = x.createPattern(foil(), 'repeat'); gild(x, new Path2D('M20 30C90 30 120 22 180 30'), 2.6, f); gild(x, new Path2D('M460 30C390 30 360 22 300 30'), 2.6, f); st(x, 'l2', 206, 32, 40, 2.7, false, .2); st(x, 'l2', 274, 32, 40, 3.5, true, .2); st(x, 'f2', 240, 30, 54, 0, false, .25); return c }
async function build() {
  await prep(); const out = []; const put = async (c, n, q) => out.push(await save(c, n + '.webp', q));
  await put(await background2(), 'paper', .78); await put(dapple(), 'dapple', .7); await put(head2(), 'arch-head', .88); await put(column(), 'arch-col', .88); await put(base(), 'arch-base', .86); await put(corner2(), 'corner', .88); await put(S.top, 'top', .9); await put(S.seal, 'seal', .9); await put(rule(), 'rule', .9); await put(await ghost(), 'ghost', .8); await put(pearl(), 'pearl', .9); await put(S.f1, 'bloom', .9); await put(S.p1, 'petal-a', .9); await put(S.p2, 'petal-b', .9);
  for (const k of ['sharbat', 'rings', 'masjid', 'baraat', 'glass']) await put(S[k], k, .92); return out;
}
function sheet2() { const c = mk(1200, 1100), x = c.getContext('2d'); return (async () => { const b = await background2(); x.drawImage(b, 0, 0, 780, 1100, 0, 0, 780, 1100); x.fillStyle = '#e8d0b6'; x.fillRect(780, 0, 420, 1100); const h = head2(), k = 560 / AW; x.drawImage(dapple(), 0, 0); x.drawImage(h, 40, 30, 560, 760 * k); const cl = column(); for (let i = 0; i < 2; i++) { const y = 30 + 760 * k + i * TILE * k; x.drawImage(cl, 40, y, 140 * k, TILE * k); x.save(); x.translate(600, y); x.scale(-1, 1); x.drawImage(cl, 0, 0, 140 * k, TILE * k); x.restore() } x.drawImage(base(), 40, 30 + 760 * k + 2 * TILE * k - 10, 560, 70 * k); x.drawImage(corner2(), 0, 560, 320, 408); x.drawImage(rule(), 790, 20, 400, 50); x.drawImage(S.seal, 800, 90); x.drawImage(S.f1, 980, 90); x.drawImage(S.f3, 800, 260); x.drawImage(S.b1, 950, 260); x.drawImage(await ghost(), 1060, 260); x.drawImage(S.top, 800, 420, 210, 413); x.drawImage(S.baraat, 900, 620); x.drawImage(S.masjid, 880, 850, 250, 245); return c })() }
