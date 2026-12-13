// Prova del motor: node test-engine.js [nivells]
const E = require('./engine.js');
const assert = (c, m) => { if (!c) { console.error('FALLA:', m); process.exitCode = 1; } };

// classificador
assert(E.classify([2, 4, 6]) === 'even', 'parells');
assert(E.classify([9, 7, 5]) === 'odd', 'senars enrere');
assert(E.classify([1, 4, 9, 16]) === 'sq', 'quadrats');
assert(E.classify([13, 8, 5]) === 'fib', 'fib enrere');
assert(E.classify([11, 13, 17]) === 'prime', 'primers');
assert(E.classify([11, 13, 15]) === 'odd', 'senars no primers');
assert(E.classify([101, 111, 121]) === 'pal', 'capicues');
assert(E.classify([6, 10, 15]) === 'tri', 'triangulars');
assert(E.classify([14, 23, 32]) === 'c9', 'de 9 en 9');
assert(E.classify([1, 2, 4, 7]) === null, 'no sèrie');
assert(E.classify([3, 6, 12, 24]) === 'dbl', 'dobles');

const which = process.argv[2] ? process.argv[2].split(',').map(Number) : [1, 5, 15, 25, 35, 55, 95, 150, 250, 400, 600, 800, 999, 1000];
let tot = 0;
for (const lv of which) {
  const p = E.levelParams(lv);
  const t0 = Date.now();
  const b = E.generate('lvl-' + lv, p);
  const ms = Date.now() - t0; tot += ms;
  if (!b) { console.log(`nivell ${lv}: CAP TAULER (${ms} ms)`); process.exitCode = 1; continue; }
  // comprovacions independents
  const cover = new Array(b.W * b.H).fill(0);
  b.series.forEach(s => s.cells.forEach(c => cover[c]++));
  assert(cover.every(x => x === 1), 'cobertura exacta ' + lv);
  b.series.forEach(s => assert(E.valid(s.cells.map(c => b.grid[c])), 'sèrie vàlida ' + lv));
  b.series.forEach(s => assert(s.cells.length >= 4, 'mínim 4 ' + lv));
  // comprovació independent de la unicitat: un segon recompte des de zero
  const cands = E.enumerate(b.grid, b.W, b.H, b.diag, 14);
  assert(E.countSolutions(b.grid, b.W, b.H, b.diag, cands, 3).count === 1, 'solució única ' + lv);
  const det = E.generate('lvl-' + lv, p);
  assert(JSON.stringify(det.grid) === JSON.stringify(b.grid), 'determinista ' + lv);
  console.log(`nivell ${lv} (món ${p.world}, ${b.W}x${b.H}, tier ${p.tier}${p.diag ? ', diag' : ''}): ${b.series.length} sèries [${b.series.map(s => (s.star ? '*' : '') + s.fam + ':' + s.cells.length).join(' ')}], esquers ${b.decoys.length}, intents ${b.attempts}, ${ms} ms`);
  if (lv === which[0]) {
    for (let y = 0; y < b.H; y++) console.log('   ' + b.grid.slice(y * b.W, y * b.W + b.W).map(v => String(v).padStart(4)).join(''));
  }
}
const d = E.generate('day-2026-12-11', E.dailyParams());
console.log('diari:', d ? `${d.series.length} sèries, ${d.attempts} intents` : 'CAP');
console.log('temps total', tot, 'ms');

// 0.13: patrons nous i el diumenge
assert(E.classify([12, 24, 36, 48]) === 'c12', 'de 12 en 12');
assert(E.classify([15, 30, 45, 60]) === 'c15', 'quarts d\'hora');
assert(E.classify([100, 200, 300, 400]) === 'c100', 'centenars');
assert(E.classify([111, 222, 333, 444]) === 'rep', 'xifres repetides');
assert(E.classify([1, 3, 9, 27]) === 'tpl', 'triples');
assert(E.classify([1, 2, 6, 24]) === 'fact', 'factorials');
assert(E.classify([2, 6, 12, 20]) === 'obl', 'rectangulars');
assert(E.FAM.length === 31, 'hi ha 31 patrons');
{ const t0 = Date.now(); const s = E.generate('sun-2026-12-13', E.sundayParams()); console.log('diumenge:', s ? `${s.W}x${s.H}, ${s.series.length} sèries, esquers ${s.decoys.length}, ${s.attempts} intents, ${Date.now() - t0} ms` : 'CAP'); assert(!!s, 'tauler del diumenge'); }
{ let hit = 0, n = 0; for (let lv = 4; lv <= 80; lv += 1) { const p = E.levelParams(lv); const b = E.generate('lvl-' + lv, p); n++; if (b.series[0].fam === p.starFam) hit++; } console.log(`estrella del món: ${hit}/${n} nivells (4-80) tenen l'estrella del seu món`); }
