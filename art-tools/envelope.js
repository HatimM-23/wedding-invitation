// Cuts the landing photo into layers so the envelope can open:
//   env-plate  the table with the open envelope's lined inside
//   env-back   the flap's lined inner face, as it lies when open
//   env-front  the flap with the names and seal, as it lies when closed
//   env-lower  the pocket and the table in front of it, which hide the letter until it slides out
// source/envelope-lining.webp is the sprig lining from the couple's own envelope artwork, without the photograph beside it.
const ENV = { TL: [95, 668], U: [.9908, -.1355], V: [.1355, .9908], flap: [[95, 668], [131, 712], [495, 940], [775, 628], [795, 572]], outline: [[95, 668], [157, 1130], [862, 1028], [795, 572]] };
const local = (u, v) => [ENV.TL[0] + u * ENV.U[0] + v * ENV.V[0], ENV.TL[1] + u * ENV.U[1] + v * ENV.V[1]];
const pathOf = (P, close = true) => { const p = new Path2D(); P.forEach((q, i) => i ? p.lineTo(...q) : p.moveTo(...q)); if (close) p.closePath(); return p };
const LINING = 'envelope-lining.webp';
let liningTone; async function halfLining() { const im = await load(LINING); if (!liningTone) { const t = mk(266, 272), q = t.getContext('2d', { willReadFrequently: true }); q.drawImage(im, 0, 0); const d = q.getImageData(60, 150, 60, 30).data, m = [0, 0, 0]; for (let k = 0; k < d.length; k += 4) for (let n = 0; n < 3; n++) m[n] += d[k + n] / (d.length / 4); liningTone = `rgb(${m.map(Math.round)})` } return im }
const toLocal = x => x.setTransform(ENV.U[0], ENV.U[1], ENV.V[0], ENV.V[1], ...ENV.TL);
// the lining's right half, mirrored
async function sprigs(x, cu, v0, flip, sy = 1.06) { const h = await halfLining(); x.fillStyle = liningTone; x.fillRect(cu - 420, v0 - 420, 840, 840); for (const m of [1, -1]) { x.save(); x.translate(cu, v0); x.scale(m * 1.1, flip ? -sy : sy); x.drawImage(h, -.5, 0); x.restore() }
  // one whole sprig over the middle
  const im = await load(LINING), t = mk(120, 150), q = t.getContext('2d'), g = q.createRadialGradient(60, 75, 22, 60, 75, 62); g.addColorStop(0, '#000'); g.addColorStop(1, 'transparent'); q.save(); q.scale(1, 1.2); q.translate(0, -12); q.fillStyle = g; q.fillRect(0, 0, 120, 150); q.restore(); q.globalCompositeOperation = 'source-in'; q.drawImage(im, 70, 102, 110, 138, 0, 0, 120, 150); x.save(); x.translate(cu, v0 + (flip ? -1 : 1) * 218); x.rotate(flip ? 2.5 : -.62); x.drawImage(t, -78, -97, 156, 195); x.restore() }
async function plate() {
  const c = mk(941, 1672), x = c.getContext('2d'); x.drawImage(await load(L), 0, 0);
  x.save(); x.lineJoin = 'round'; const v = pathOf(ENV.flap); x.save(); x.clip(pathOf(ENV.outline)); x.fillStyle = x.strokeStyle = '#b4967a'; x.lineWidth = 7; x.fill(v); x.stroke(v); x.restore(); x.clip(pathOf([[96, 669.5], [157, 1130], [862, 1028], [794, 574]]));
  const grown = pathOf([[92, 668], [128, 715], [495, 946], [778, 631], [798, 570]]); x.clip(grown); toLocal(x); await sprigs(x, 359.5, 334, true, 1.24); x.setTransform(1, 0, 0, 1, 0, 0);
  const g = x.createLinearGradient(445, 620, 480, 930); g.addColorStop(0, 'rgba(84,52,26,.18)'); g.addColorStop(.5, 'rgba(84,52,26,.3)'); g.addColorStop(1, 'rgba(60,34,14,.62)'); x.fillStyle = g; x.fillRect(80, 560, 740, 400);
  x.filter = 'blur(12px)'; x.strokeStyle = 'rgba(46,26,10,.6)'; x.lineWidth = 26; x.stroke(pathOf(ENV.flap.slice(0, 5), false)); x.restore(); return c;
}
async function cleanPhoto() {
  const img = await load(L);
  const clone = mk(941, 1672), q = clone.getContext('2d'); q.drawImage(img, 0, 0);
  // paper copied from beside the seal, feathered, to fill where the seal and its shadow were
  for (const [dx, dy, r, sx, sy] of [[548, 905, 46, 640, 946], [535, 940, 58, 628, 985], [505, 985, 60, 625, 988], [455, 990, 60, 332, 1016], [415, 950, 60, 332, 1012], [470, 940, 60, 628, 985], [430, 915, 56, 336, 1010], [400, 985, 56, 330, 1014], [480, 1010, 46, 622, 990], [440, 960, 58, 334, 1014]]) { const m = mk(300, 300), w = m.getContext('2d'), g = w.createRadialGradient(150, 150, r * .55, 150, 150, r); g.addColorStop(0, '#000'); g.addColorStop(1, 'transparent'); w.fillStyle = g; w.fillRect(0, 0, 300, 300); w.globalCompositeOperation = 'source-in'; w.drawImage(img, sx - 150, sy - 150, 300, 300, 0, 0, 300, 300); q.drawImage(m, dx - 150, dy - 150) }
  // lift the dark shadow the closed flap used to cast
  q.save(); q.filter = 'blur(9px)'; q.lineWidth = 34; q.strokeStyle = 'rgba(214,188,165,.74)'; q.stroke(pathOf([[118, 724], [300, 838], [430, 918]], false)); q.lineWidth = 16; q.strokeStyle = 'rgba(219,194,172,.5)'; q.stroke(pathOf([[772, 646], [640, 794], [548, 900]], false)); q.restore();
  return clone;
}
// everything in front of the letter: the pocket and the whole table below it, so the letter needs no clipping
async function lower() {
  const clone = await cleanPhoto(), c = mk(941, 1672), x = c.getContext('2d'), V = [[95, 668], [131, 713], [495, 941], [775, 629], [795, 572]], P = [[-40, 686], ...V, [980, 547], [980, 1700], [-40, 1700]];
  x.save(); x.clip(pathOf([[60, 676], [830, 571], [900, 1060], [140, 1160]])); x.shadowColor = 'rgba(50,28,10,.5)'; x.shadowBlur = 9; x.shadowOffsetY = -3; x.fillStyle = '#d9bfa8'; x.fill(pathOf([...V, [862, 1028], [157, 1130]])); x.restore();
  x.save(); x.clip(pathOf(P)); x.drawImage(clone, 0, 0); x.restore(); gild(x, pathOf([[97, 671], [131, 713], [495, 941], [775, 629], [793, 576]], false), 2.6, x.createPattern(foil(), 'repeat')); return c;
}
async function flapFront() { const img = await load(L), c = mk(941, 1672), x = c.getContext('2d'); x.filter = 'blur(.7px)'; x.fill(pathOf([[93, 668], [129, 713], [495, 942], [777, 629], [797, 571]])); x.beginPath(); for (let a = 0; a < 360; a += 6) { const r = 67 + Math.sin(a / 20) * .8, p = [490 + r * Math.cos(a / 57.2958), 901 + r * Math.sin(a / 57.2958)]; a ? x.lineTo(...p) : x.moveTo(...p) } x.fill(); x.filter = 'none'; x.globalCompositeOperation = 'source-in'; x.drawImage(img, 0, 0); return c }
async function flapBack() {
  const img = await load(L), c = mk(941, 1672), x = c.getContext('2d'); toLocal(x); const O = pathOf([[0, 0], [29.7, -48.5], [359.5, -324], [679, -52.5], [706.6, 0]]);
  x.save(); x.lineJoin = 'round'; x.shadowColor = 'rgba(70,42,20,.5)'; x.shadowBlur = 24; x.shadowOffsetX = 9; x.shadowOffsetY = 13; x.fillStyle = '#e2cbb5'; x.fill(O); x.restore();
  x.save(); x.clip(O); const pt = mk(240, 180), pq = pt.getContext('2d'); for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { pq.save(); pq.translate(a * 240, b * 180); pq.scale(a ? -1 : 1, b ? -1 : 1); pq.drawImage(img, 560, 955, 116, 88, 0, 0, 121, 91); pq.restore() } x.fillStyle = x.createPattern(pt, 'repeat'); x.fillRect(-10, -340, 740, 350); const t = x.createLinearGradient(0, -320, 0, 0); t.addColorStop(0, 'rgba(255,244,228,.34)'); t.addColorStop(1, 'rgba(120,84,54,.16)'); x.fillStyle = t; x.fillRect(0, -330, 720, 340);
  const I = pathOf([[62, 0], [72, -32], [359.5, -276], [638, -38], [648, 0]]); x.save(); x.clip(I); x.fillStyle = '#bfa286'; x.fillRect(0, -330, 720, 340); await sprigs(x, 359.5, -284, false); const d = x.createLinearGradient(0, -280, 0, 0); d.addColorStop(0, 'rgba(255,236,208,.14)'); d.addColorStop(.7, 'rgba(84,52,26,.05)'); d.addColorStop(1, 'rgba(60,34,14,.44)'); x.fillStyle = d; x.fillRect(0, -330, 720, 340); x.restore(); x.strokeStyle = 'rgba(255,244,226,.7)'; x.lineWidth = 2.2; x.stroke(I); x.restore();
  x.lineJoin = 'round'; gild(x, pathOf([[2, -4], [29.7, -48.5], [359.5, -322], [679, -52.5], [704, -4]], false), 4.2, x.createPattern(foil(), 'repeat')); return c;
}
async function buildEnvelope() { await prep(); const keep = seed, out = []; seed = 2027; for (const [n, f, q] of [['env-plate', plate, .86], ['env-lower', lower, .86], ['env-front', flapFront, .9], ['env-back', flapBack, .88]]) out.push(await save(await f(), n + '.webp', q)); seed = keep; return out }
buildAll = (old => async function () { const out = await old(); out.push(...await buildEnvelope()); return out })(buildAll);
