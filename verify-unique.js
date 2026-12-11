// Verificador independent de solució única (no fa servir enumerate ni countSolutions del motor; només classify).
// Recorre el tauler casella a casella: la primera casella lliure ha de començar o estar dins d'una sèrie;
// prova tots els camins vàlids (8 veïns, sense creuar diagonals) que la contenen i compta cobertures completes
// on cap parell de sèries es pot unir en una de més llarga. Ús: node verify-unique.js [quants nivells]
const E = require('./engine.js');
function solve(b, limit) {
  const { W, H, grid } = b, N = W * H, used = new Array(N).fill(-1), pieces = [], diagSteps = new Set();
  const nb = c => { const x = c % W, y = (c / W) | 0, o = []; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < W && Y < H) o.push(Y * W + X); } return o; };
  const isAdj = (a, b2) => Math.max(Math.abs(a % W - b2 % W), Math.abs(((a / W) | 0) - ((b2 / W) | 0))) === 1;
  const other = (a, b2) => { const ax = a % W, ay = (a / W) | 0, bx = b2 % W, by = (b2 / W) | 0; if (ax === bx || ay === by) return null; const c1 = ay * W + bx, c2 = by * W + ax; return Math.min(c1, c2) + '-' + Math.max(c1, c2); };
  const key = (a, b2) => Math.min(a, b2) + '-' + Math.max(a, b2);
  const canMerge = (P, Q) => { for (const p of [P, [...P].reverse()]) for (const q of [Q, [...Q].reverse()]) if (isAdj(p[p.length - 1], q[0]) && E.classify([...p, ...q].map(c => grid[c])) !== null) return true; return false; };
  let count = 0;
  // tots els camins vàlids que passen per la casella c i només fan servir caselles lliures
  function pathsThrough(c) {
    const out = [], seen = new Set();
    const grow = (path, local) => {
      if (path.length >= 4 && path.includes(c)) { const k = path[0] < path[path.length - 1] ? path.join() : [...path].reverse().join(); if (!seen.has(k)) { seen.add(k); out.push(path.slice()); } }
      if (path.length >= 16) return;
      const t = path[path.length - 1];
      for (const n of nb(t)) {
        if (used[n] >= 0 || path.includes(n)) continue;
        const ok = other(t, n); if (ok && (diagSteps.has(ok) || local.has(ok))) continue;
        const seq = [...path, n].map(x => grid[x]); if (E.classify(seq) === null) continue;
        const l2 = new Set(local); if (ok) l2.add(key(t, n));
        path.push(n); grow(path, l2); path.pop();
      }
    };
    for (let s = 0; s < N; s++) if (used[s] < 0) grow([s], new Set());
    return out;
  }
  (function rec() {
    if (count >= limit) return;
    const c = used.indexOf(-1); if (c < 0) { count++; return; }
    for (const p of pathsThrough(c)) {
      if (pieces.some(q => canMerge(p, q))) continue;
      const ds = []; for (let i = 1; i < p.length; i++) if (other(p[i - 1], p[i])) ds.push(key(p[i - 1], p[i]));
      p.forEach(x => used[x] = pieces.length); ds.forEach(d => diagSteps.add(d)); pieces.push(p);
      rec();
      pieces.pop(); ds.forEach(d => diagSteps.delete(d)); p.forEach(x => used[x] = -1);
      if (count >= limit) return;
    }
  })();
  return count;
}
const n = +(process.argv[2] || 40); let bad = 0, t0 = Date.now();
const levels = []; for (let i = 0; i < n; i++) levels.push(1 + Math.floor(i * 997 / n));
for (const lv of levels) {
  const b = E.generate('lvl-' + lv, E.levelParams(lv));
  const c = solve(b, 2);
  if (c !== 1) { bad++; console.log('nivell', lv, 'solucions:', c); }
}
for (let d = 1; d <= 10; d++) { const b = E.generate('day-' + d, E.dailyParams()); const c = solve(b, 2); if (c !== 1) { bad++; console.log('diari', d, 'solucions:', c); } }
console.log(`${levels.length} nivells + 10 diaris verificats amb el segon solucionador: ${bad} amb problemes (${Date.now() - t0} ms)`);
