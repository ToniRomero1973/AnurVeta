// Anàlisi de dificultat: genera el tauler de cada nivell (la mateixa llavor que el joc) i en mesura les palanques.
// node analisi-dificultat.js > ../01_Disseny/dificultat.csv
const E = require(process.argv[2] || './engine.js');
const out = [];
function meas(kind, id, seed, p) {
  const t0 = Date.now(), b = E.generate(seed, p), ms = Date.now() - t0;
  if (!b) return { kind, id, fail: 1, ms };
  const s = b.series, n = b.W * b.H, vals = b.grid.slice().sort((a, c) => a - c);
  const turns = s.reduce((a, x) => { let k = 0; for (let i = 2; i < x.cells.length; i++) { const d1 = x.cells[i - 1] - x.cells[i - 2], d2 = x.cells[i] - x.cells[i - 1]; if (d1 !== d2) k++; } return a + k; }, 0);
  const tiers = s.map(x => x.tier), star = s.find(x => x.star);
  // índex: més sèries, més esquers, patrons difícils, girs i números grans fan el tauler més dur
  const idx = s.length * 1 + b.decoys.length * 2.2 + tiers.reduce((a, t) => a + (t - 1), 0) * 0.9 + turns / s.length * 1.5 + Math.log10(vals[n - 1]) * 1.5;
  return { kind, id, W: b.W, series: s.length, avgLen: +(n / s.length).toFixed(2), star: star.cells.length, starFam: star.fam, decoys: b.decoys.length,
    t1: tiers.filter(t => t === 1).length, t4: tiers.filter(t => t === 4).length, turnsPerSeries: +(turns / s.length).toFixed(2), maxVal: vals[n - 1], idx: +idx.toFixed(1), ms };
}
const lv = [];
for (let l = 1; l <= 100; l++) lv.push(l);
for (let l = 101; l <= 1000; l++) lv.push(l); // tots els nivells
for (const l of lv) out.push(meas('nivell', l, 'lvl-' + l, E.levelParams(l)));
const day = d => { const x = new Date(2027, 0, 1 + d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
for (let d = 0; d < 30; d++) out.push(meas('dia', day(d), 'day-' + day(d), E.dailyParams()));
for (let d = 0; d < 12; d++) out.push(meas('diumenge', day(d * 7 + 2), 'sun-' + day(d * 7 + 2), E.sundayParams()));
const cols = ['kind', 'id', 'W', 'series', 'avgLen', 'star', 'starFam', 'decoys', 't1', 't4', 'turnsPerSeries', 'maxVal', 'idx', 'ms', 'fail'];
console.log(cols.join(';'));
out.forEach(r => console.log(cols.map(c => r[c] ?? '').join(';')));
