/* Veta (nom provisional) · motor: biblioteca de patrons, generador i solucionador.
   Sense interfície. El mateix codi s'enganxa dins de index.html i es prova amb node (test-engine.js). */
var VetaEngine = (function () {
  'use strict';
  var MAXV = 999;
  var MINLEN = 4; // 0.3: mínim 4 números per sèrie (decisió d'en Toni, 11/12/2026)

  /* ---------- atzar amb llavor (mulberry32 + hash de text) ---------- */
  function hash(s) {
    var h = 1779033703 ^ s.length;
    for (var i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^= h >>> 16) >>> 0;
  }
  function rng(seed) {
    var a = typeof seed === 'number' ? seed >>> 0 : hash(String(seed));
    var r = function () {
      a = (a + 0x6D2B79F5) >>> 0; var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    r.int = function (lo, hi) { return lo + Math.floor(r() * (hi - lo + 1)); };
    r.pick = function (arr) { return arr[Math.floor(r() * arr.length)]; };
    r.shuffle = function (arr) { for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; } return arr; };
    return r;
  }

  /* ---------- llistes de la biblioteca ---------- */
  function listUpTo(f) { var out = []; for (var n = 1; ; n++) { var v = f(n); if (v > MAXV) break; out.push(v); } return out; }
  var L = {};
  L.sq = listUpTo(function (n) { return n * n; });
  L.cube = listUpTo(function (n) { return n * n * n; });
  L.tri = listUpTo(function (n) { return n * (n + 1) / 2; });
  L.pow2 = listUpTo(function (n) { return Math.pow(2, n - 1); });
  L.fib = (function () { var a = 1, b = 2, o = [1]; while (b <= MAXV) { o.push(b); var c = a + b; a = b; b = c; } return o; })();
  L.prime = (function () { var o = []; for (var n = 2; n <= MAXV; n++) { var p = true; for (var d = 2; d * d <= n; d++) if (n % d === 0) { p = false; break; } if (p) o.push(n); } return o; })();
  L.pal = (function () { var o = []; for (var n = 11; n <= MAXV; n++) { var s = String(n); if (s === s.split('').reverse().join('')) o.push(n); } return o; })();
  function dsum(n) { var s = 0; while (n) { s += n % 10; n = Math.floor(n / 10); } return s; }
  L.ds = {}; for (var s = 1; s <= 27; s++) L.ds[s] = [];
  for (var n = 1; n <= MAXV; n++) L.ds[dsum(n)].push(n);
  /* 0.13: patrons nous */
  L.fact = [1, 2, 6, 24, 120, 720];
  L.obl = listUpTo(function (n) { return n * (n + 1); });   // rectangulars: 2 6 12 20 30…
  L.rep = [111, 222, 333, 444, 555, 666, 777, 888, 999];

  var STEPS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 20, 25, 50, 100];

  /* Famílies. tier = dificultat (1 fàcil … 4 difícil). gen(L, r) torna una llista creixent o null. */
  function runOf(list, len, r, minStart) {
    var lo = 0; while (lo < list.length && list[lo] < (minStart || 1)) lo++;
    var max = list.length - len; if (max < lo) return null;
    var i = lo + Math.floor((max - lo + 1) * Math.pow(r(), 2.2)); /* com més petit, més reconeixible */ return list.slice(i, i + len);
  }
  /* Sostre de reconeixement: els patrons difícils es queden en números petits, que es reconeixen a cop d'ull.
     Si la sèrie és massa llarga per cabre sota el sostre, s'hi deixa entrar fins on calgui. */
  function cap(list, max, len) { var k = 0; while (k < list.length && list[k] <= max) k++; return list.slice(0, Math.max(k, len)); }
  function arith(d, len, r, parity) {
    var maxStart = MAXV - d * (len - 1); if (maxStart < 1) return null;
    var cap = Math.min(maxStart, d <= 2 ? 60 : d <= 12 ? 120 : 400);
    var a = 1 + Math.floor(cap * Math.pow(r(), 1.4));
    if (parity === 'even' && a % 2) a++;
    if (parity === 'odd' && a % 2 === 0) a++;
    if (d % 5 === 0 && d >= 5 && r() < 0.7) a = d * r.int(1, Math.max(1, Math.floor(cap / d)));
    if (a > maxStart) return null;
    var o = []; for (var i = 0; i < len; i++) o.push(a + i * d); return o;
  }
  var FAM = [
    { id: 'c1', tier: 1, step: 1, gen: function (n, r) { return arith(1, n, r); } },
    { id: 'even', tier: 1, step: 2, gen: function (n, r) { return arith(2, n, r, 'even'); } },
    { id: 'odd', tier: 1, step: 2, gen: function (n, r) { return arith(2, n, r, 'odd'); } },
    { id: 'c5', tier: 1, step: 5, gen: function (n, r) { return arith(5, n, r); } },
    { id: 'c10', tier: 1, step: 10, gen: function (n, r) { return arith(10, n, r); } },
    { id: 'c3', tier: 2, step: 3, gen: function (n, r) { return arith(3, n, r); } },
    { id: 'c4', tier: 2, step: 4, gen: function (n, r) { return arith(4, n, r); } },
    { id: 'c6', tier: 2, step: 6, gen: function (n, r) { return arith(6, n, r); } },
    { id: 'c7', tier: 2, step: 7, gen: function (n, r) { return arith(7, n, r); } },
    { id: 'c8', tier: 2, step: 8, gen: function (n, r) { return arith(8, n, r); } },
    { id: 'c9', tier: 2, step: 9, gen: function (n, r) { return arith(9, n, r); } },
    { id: 'c11', tier: 2, step: 11, gen: function (n, r) { return arith(11, n, r); } },
    { id: 'c25', tier: 2, step: 25, gen: function (n, r) { return arith(25, n, r); } },
    /* 0.13: nou patrons */
    { id: 'c20', tier: 1, step: 20, gen: function (n, r) { return arith(20, n, r); } },
    { id: 'c50', tier: 1, step: 50, gen: function (n, r) { return arith(50, n, r); } },
    { id: 'c100', tier: 1, step: 100, gen: function (n, r) { return arith(100, n, r); } },
    { id: 'c12', tier: 2, step: 12, gen: function (n, r) { var o = arith(12, n, r); if (o && r() < 0.6) { var a = 12 * r.int(1, 8); o = []; for (var i = 0; i < n; i++) o.push(a + 12 * i); if (o[n - 1] > MAXV) return null; } return o; } },
    { id: 'c15', tier: 2, step: 15, gen: function (n, r) { return arith(15, n, r); } },
    { id: 'rep', tier: 2, gen: function (n, r) { return runOf(L.rep, n, r); } },
    { id: 'tpl', tier: 3, gen: function (n, r) { var a = r.pick([1, 1, 2, 4, 5]); var o = []; for (var i = 0; i < n; i++) { if (a > MAXV) return null; o.push(a); a *= 3; } return o; } },
    { id: 'fact', tier: 4, gen: function (n, r) { return runOf(L.fact, n, r); } },
    { id: 'obl', tier: 4, gen: function (n, r) { return runOf(cap(L.obl, 156, n), n, r); } },
    { id: 'sq', tier: 3, gen: function (n, r) { return runOf(cap(L.sq, 400, n), n, r); } },
    { id: 'pow2', tier: 3, gen: function (n, r) { return runOf(L.pow2, n, r); } },
    { id: 'fib', tier: 3, gen: function (n, r) { return runOf(L.fib, n, r); } },
    { id: 'dbl', tier: 3, gen: function (n, r) { var a = r.pick([3, 5, 6, 7, 9, 10, 11, 12, 13, 15]); var o = []; for (var i = 0; i < n; i++) { if (a > MAXV) return null; o.push(a); a *= 2; } return o; } },
    { id: 'prime', tier: 4, gen: function (n, r) { return runOf(cap(L.prime, 113, n), n, r); } },
    { id: 'tri', tier: 4, gen: function (n, r) { return runOf(cap(L.tri, 136, n), n, r); } },
    { id: 'pal', tier: 4, gen: function (n, r) { return runOf(cap(L.pal, 404, n), n, r); } },
    { id: 'ds', tier: 4, gen: function (n, r) { var k = r.int(4, 14); return runOf(cap(L.ds[k], 250, n), n, r, 10); } },
    { id: 'cube', tier: 4, gen: function (n, r) { return runOf(L.cube, n, r); } }
  ];
  var FAMBY = {}; FAM.forEach(function (f) { FAMBY[f.id] = f; });

  /* ---------- validesa: és una tirada contigua d'alguna família? ---------- */
  var IDX = {}; // posició de cada valor dins de cada llista
  ['sq', 'cube', 'tri', 'pow2', 'fib', 'prime', 'pal', 'fact', 'obl', 'rep'].forEach(function (k) { var m = {}; L[k].forEach(function (v, i) { m[v] = i; }); IDX[k] = m; });
  var DSIDX = {}; for (var k2 in L.ds) L.ds[k2].forEach(function (v, i) { DSIDX[v] = i; });
  var STEPSET = {}; STEPS.forEach(function (d) { STEPSET[d] = 1; });

  function asc(seq) { return seq[0] < seq[seq.length - 1] ? seq : seq.slice().reverse(); }
  function runIn(seq, m) {
    var i0 = m[seq[0]]; if (i0 === undefined) return false;
    for (var i = 1; i < seq.length; i++) if (m[seq[i]] !== i0 + i) return false;
    return true;
  }
  /* Torna el id de família que reconeix la sèrie (llista creixent o decreixent) o null. */
  function classify(seqIn) {
    if (seqIn.length < 2) return 'any';
    var seq = asc(seqIn);
    for (var i = 1; i < seq.length; i++) if (seq[i] <= seq[i - 1]) return null;
    var d = seq[1] - seq[0], ar = true;
    for (i = 2; i < seq.length; i++) if (seq[i] - seq[i - 1] !== d) { ar = false; break; }
    if (runIn(seq, IDX.pal)) return 'pal';
    if (runIn(seq, IDX.rep)) return 'rep';
    if (ar && STEPSET[d]) {
      if (d === 2) return seq[0] % 2 ? 'odd' : 'even';
      return 'c' + d;
    }
    if (runIn(seq, IDX.sq)) return 'sq';
    if (runIn(seq, IDX.pow2)) return 'pow2';
    if (runIn(seq, IDX.fib)) return 'fib';
    if (runIn(seq, IDX.prime)) return 'prime';
    if (runIn(seq, IDX.tri)) return 'tri';
    if (runIn(seq, IDX.cube)) return 'cube';
    if (runIn(seq, IDX.fact)) return 'fact';
    if (runIn(seq, IDX.obl)) return 'obl';
    var dbl = true; for (i = 1; i < seq.length; i++) if (seq[i] !== seq[i - 1] * 2) { dbl = false; break; }
    if (dbl) return 'dbl';
    var tpl = true; for (i = 1; i < seq.length; i++) if (seq[i] !== seq[i - 1] * 3) { tpl = false; break; }
    if (tpl) return 'tpl';
    var s0 = dsum(seq[0]), ok = true;
    for (i = 1; i < seq.length; i++) if (dsum(seq[i]) !== s0 || DSIDX[seq[i]] !== DSIDX[seq[0]] + i) { ok = false; break; }
    if (ok && seq.length >= 2) return 'ds';
    return null;
  }
  function valid(seq) { return seq.length >= MINLEN && classify(seq) !== null; }

  /* ---------- geometria ---------- */
  function neighbours(W, H, diag) {
    var nb = [];
    for (var c = 0; c < W * H; c++) {
      var x = c % W, y = (c / W) | 0, o = [];
      for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue; if (!diag && dx && dy) continue;
        var nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
        o.push(ny * W + nx);
      }
      nb.push(o);
    }
    return nb;
  }
  function adj(W, a, b, diag) {
    var dx = Math.abs(a % W - b % W), dy = Math.abs(((a / W) | 0) - ((b / W) | 0));
    return diag ? (dx <= 1 && dy <= 1 && (dx || dy)) : (dx + dy === 1);
  }
  /* Un pas diagonal a→b no pot creuar un altre pas diagonal (les dues caselles de l'altra diagonal). */
  function crossKey(W, a, b) {
    var ax = a % W, ay = (a / W) | 0, bx = b % W, by = (b / W) | 0;
    if (ax === bx || ay === by) return null;
    var c1 = ay * W + bx, c2 = by * W + ax; return c1 < c2 ? c1 + '-' + c2 : c2 + '-' + c1;
  }
  function stepKey(a, b) { return a < b ? a + '-' + b : b + '-' + a; }

  /* ---------- 1. partir el tauler en camins ---------- */
  function partition(W, H, r, o) {
    var N = W * H, nb = neighbours(W, H, o.diag);
    for (var attempt = 0; attempt < 400; attempt++) {
      var owner = new Array(N).fill(-1), paths = [], steps = {};
      var freeDeg = function (c) { var k = 0; nb[c].forEach(function (n) { if (owner[n] < 0) k++; }); return k; };
      var canStep = function (a, b) { if (owner[b] >= 0) return false; var ck = crossKey(W, a, b); return !(ck && steps[ck]); };
      var addPath = function (p) { var id = paths.length; paths.push(p); p.forEach(function (c) { owner[c] = id; }); for (var i = 1; i < p.length; i++) steps[stepKey(p[i - 1], p[i])] = 1; };

      // camí estrella: d'una vora a l'oposada
      var star = null;
      for (var t = 0; t < 200 && !star; t++) {
        var horiz = r() < 0.5, along = horiz ? W : H, across = horiz ? H : W;
        var minL = o.starMin, maxL = o.starMax;
        var p = [], used = {};
        var start = horiz ? r.int(0, H - 1) * W : r.int(0, W - 1);
        p.push(start); used[start] = 1;
        var ok = false;
        for (var guard = 0; guard < 60; guard++) {
          var cur = p[p.length - 1];
          var prog = horiz ? cur % W : (cur / W) | 0;
          if (prog === along - 1 && p.length >= minL) { ok = true; break; }
          var cand = nb[cur].filter(function (n) { return !used[n] && !(crossKey(W, cur, n) && used['x' + crossKey(W, cur, n)]); });
          if (!cand.length) break;
          var remaining = along - 1 - prog, budget = maxL - p.length;
          var scored = cand.map(function (n) {
            var np = horiz ? n % W : (n / W) | 0, fw = np - prog;
            var w = fw > 0 ? 3 : fw === 0 ? (budget > remaining + 1 ? 2.2 : 0.2) : (budget > remaining + 3 ? 0.4 : 0);
            if (p.length > 1) { var prev = p[p.length - 2]; if (n - cur === cur - prev) w *= o.straight ? 1 + o.straight * 3 : 1 / (1 + (o.twist || 0) * 3); }
            return { n: n, w: w * (0.5 + r()) };
          }).filter(function (s) { return s.w > 0; });
          if (!scored.length) break;
          scored.sort(function (a, b) { return b.w - a.w; });
          var nx = scored[0].n; var ck0 = crossKey(W, cur, nx); if (ck0) used['x' + stepKey(cur, nx)] = 1;
          p.push(nx); used[nx] = 1;
          if (p.length > maxL) break;
        }
        if (ok && p.length <= maxL) star = p;
      }
      if (!star) continue;
      addPath(star);

      var failed = false;
      while (true) {
        var free = []; for (var c = 0; c < N; c++) if (owner[c] < 0) free.push(c);
        if (!free.length) break;
        var minD = 99; free.forEach(function (c) { var d = freeDeg(c); if (d < minD) minD = d; });
        var seeds = free.filter(function (c) { return freeDeg(c) === minD; });
        var s0 = r.pick(seeds), target = r.int(o.minLen, o.maxLen);
        var q = [s0]; owner[s0] = 99;
        while (q.length < target) {
          var tail = q[q.length - 1];
          var cn = nb[tail].filter(function (n) { return canStep(tail, n); });
          if (!cn.length) {
            var head = q[0]; var hn = nb[head].filter(function (n) { return canStep(head, n); });
            if (!hn.length) break;
            var h = r.pick(hn); q.unshift(h); owner[h] = 99; continue;
          }
          var best = null, bw = -Infinity;
          cn.forEach(function (n) {
            var w = (5 - Math.min(4, freeDeg(n))) + r() * 2.5;
            if (o.straight && q.length > 1 && n - tail === tail - q[q.length - 2]) w += o.straight * 4;
            if (!o.straight && q.length > 1 && n - tail === tail - q[q.length - 2]) w -= 1.2 + (o.twist || 0) * 4;
            if (w > bw) { bw = w; best = n; }
          });
          q.push(best); owner[best] = 99;
        }
        q.forEach(function (c) { owner[c] = -1; });
        if (q.length < o.minLen) { failed = true; break; }
        addPath(q);
      }
      if (failed) continue;
      return { paths: paths, star: 0 };
    }
    return null;
  }

  /* ---------- 3. solucionador ---------- */
  function enumerate(grid, W, H, diag, maxLen) {
    var N = W * H, nb = neighbours(W, H, diag), found = {}, list = [];
    for (var s = 0; s < N; s++) {
      var path = [s], seq = [grid[s]], inP = {}; inP[s] = 1;
      (function dfs() {
        if (path.length >= MINLEN) {
          var a = path[0], b = path[path.length - 1];
          var key = a < b ? path.join(',') : path.slice().reverse().join(',');
          if (!found[key]) { found[key] = 1; list.push({ cells: a < b ? path.slice() : path.slice().reverse(), key: key }); }
        }
        if (path.length >= maxLen) return;
        var cur = path[path.length - 1];
        for (var i = 0; i < nb[cur].length; i++) {
          var n = nb[cur][i]; if (inP[n]) continue;
          if (diag) { var ck = crossKey(W, cur, n); if (ck) { var c1 = +ck.split('-')[0], c2 = +ck.split('-')[1]; var pi = path.indexOf(c1), pj = path.indexOf(c2); if (pi >= 0 && pj >= 0 && Math.abs(pi - pj) === 1) continue; } }
          seq.push(grid[n]);
          if (classify(seq) !== null) { path.push(n); inP[n] = 1; dfs(); path.pop(); delete inP[n]; }
          seq.pop();
        }
      })();
    }
    return list;
  }

  function mergeable(grid, W, diag, P, Q) {
    // P i Q són llistes de caselles. Si un extrem de cadascuna es toca i la unió és una sèrie vàlida, es poden fusionar.
    var ends = [[P, P.slice().reverse()], [Q, Q.slice().reverse()]];
    for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++) {
      var a = ends[0][i], b = ends[1][j];
      if (!adj(W, a[a.length - 1], b[0], diag)) continue;
      if (diag) { var ck = crossKey(W, a[a.length - 1], b[0]); if (ck) { /* el pas de fusió no pot creuar res: s'accepta igualment com a fusió possible */ } }
      var seq = a.concat(b).map(function (c) { return grid[c]; });
      if (classify(seq) !== null) return true;
    }
    return false;
  }

  /* Compta les maneres de cobrir el tauler amb sèries vàlides que no es poden fusionar (atura a 2). */
  function countSolutions(grid, W, H, diag, cands, limit) {
    var N = W * H, byCell = []; for (var c = 0; c < N; c++) byCell.push([]);
    cands.forEach(function (p, i) { p.cells.forEach(function (c) { byCell[c].push(i); }); });
    var covered = new Array(N).fill(false), placed = [], steps = {}, count = 0, sols = [];
    limit = limit || 2;
    function fits(p) {
      for (var i = 0; i < p.cells.length; i++) if (covered[p.cells[i]]) return false;
      if (diag) for (i = 1; i < p.cells.length; i++) { var ck = crossKey(W, p.cells[i - 1], p.cells[i]); if (ck && steps[ck]) return false; }
      for (i = 0; i < placed.length; i++) if (mergeable(grid, W, diag, p.cells, cands[placed[i]].cells)) return false;
      return true;
    }
    function rec() {
      if (count >= limit) return;
      var best = -1, bestList = null;
      for (var c = 0; c < N; c++) {
        if (covered[c]) continue;
        var l = byCell[c].filter(function (i) { return fits(cands[i]); });
        if (!l.length) return;
        if (!bestList || l.length < bestList.length) { best = c; bestList = l; if (l.length === 1) break; }
      }
      if (best < 0) { count++; sols.push(placed.slice()); return; }
      for (var k = 0; k < bestList.length && count < limit; k++) {
        var p = cands[bestList[k]];
        p.cells.forEach(function (x) { covered[x] = true; });
        for (var i = 1; i < p.cells.length; i++) steps[stepKey(p.cells[i - 1], p.cells[i])] = 1;
        placed.push(bestList[k]); rec(); placed.pop();
        for (i = 1; i < p.cells.length; i++) delete steps[stepKey(p.cells[i - 1], p.cells[i])];
        p.cells.forEach(function (x) { covered[x] = false; });
      }
    }
    rec();
    return { count: count, sols: sols };
  }

  function isSubseg(small, big) {
    var s = ',' + small.join(',') + ',', r = ',' + small.slice().reverse().join(',') + ',', b = ',' + big.join(',') + ',';
    return b.indexOf(s) >= 0 || b.indexOf(r) >= 0;
  }

  /* ---------- corba de dificultat ---------- */
  /* 0.3 (decisions d'en Toni): mínim 4 per sèrie, camins en serp amb diagonals a tot arreu,
     i un començament que ja és interessant. Palanques: mida, patrons, girs, camuflatge i esquers. */
  /* 0.15: la dificultat puja poc a poc (01_Disseny/dificultat.md, propostes A, B i C):
     A. rampa d'entrada: nivells 4–6 amb patrons de nivell 2 i com a molt un esquer; del 7 entren els de nivell 3.
     B. del món 3 al 30, cada 30 nivells un graó més (esquers, patrons difícils, estrella); el 7×7 entra a poc a poc
        des del món 16; i del 301 al 1000 es continua pujant cada 100 nivells.
     C. «cap del món»: el nivell 10 de cada món (des del 2n) és 7×7, amb l'estrella del mineral assegurada. */
  function levelParams(level) {
    var w = Math.floor((level - 1) / 10) + 1, k = (level - 1) % 10 + 1;
    var tut = level <= 3;                                   // 3 nivells per aprendre el gest
    var ramp = !tut && level <= 6;                          // A
    var boss = k === 10 && w >= 2;                          // C
    var s = w <= 2 ? 0 : Math.min(9, Math.floor((level - 21) / 30));        // B: graó 0–9 entre el 21 i el 300
    var s2 = w <= 30 ? 0 : Math.min(7, Math.floor((level - 301) / 100));    // B: graó 0–7 entre el 301 i el 1000
    var big = w > 30 || boss || (w >= 16 && k >= (w <= 20 ? 9 : w <= 25 ? 7 : 4));
    var size = tut ? 5 : big ? 7 : 6;
    var tier = tut || ramp ? 2 : w <= 2 ? 3 : 4;
    var p = {
      level: level, world: w, inWorld: k, W: size, H: size, tier: tier,
      minLen: 4, maxLen: size === 5 ? 6 : size === 6 ? 7 : 8,
      starMin: size + 1, starMax: size + 2 + Math.min(3, Math.floor(w / 10)),
      straight: 0,
      twist: tut ? 0.4 : ramp ? 0.55 : w <= 2 ? 0.7 : 1,
      maxStraight: tut ? 0.4 : ramp ? 0.3 : w <= 10 ? 0.2 : 0.12,           // part de camins rectes permesa
      camo: tut ? 0.5 : ramp ? 0.65 : w <= 2 ? 0.8 : 1,
      diag: true,
      decoyMin: tut || ramp ? 0 : w <= 2 ? 1 : w <= 30 ? 2 + (s >> 1) : 4 + (s2 >> 1),
      decoyMax: tut || ramp ? 1 : w <= 2 ? 3 : w <= 30 ? 4 + (s >> 1) : 7 + (s2 >> 1),
      lowTierShare: w <= 2 ? 0.4 : w <= 30 ? 0.4 - 0.025 * s : 0.15,         // menys patrons fàcils
      topShare: w <= 2 ? 0.6 : w <= 30 ? 0.6 + 0.03 * s : Math.min(0.95, 0.87 + 0.01 * s2) // més patrons difícils
    };
    if (k === 10) { p.starMax += 2; p.decoyMin += 1; p.decoyMax += 1; } // final de món
    if (!tut) p.starFam = WSTAR[(w - 1) % WSTAR.length];       // 0.13: cada món té el seu patró estrella
    if (k === 10) p.starSure = true;                           // C: l'estrella del mineral, assegurada
    return p;
  }
  /* 0.13: el patró estrella de cada mineral (Ametista, Turquesa, Or, Maragda, Rodocrosita, Lapislàtzuli, Jaspi, Fluorita) */
  var WSTAR = ['sq', 'fib', 'pow2', 'tpl', 'prime', 'tri', 'cube', 'pal'];
  /* 0.13: el gran tauler del diumenge (des de la 0.15.2, 8×8): tots els patrons, més esquers */
  function sundayParams() {
    // 0.15.2: 8×8 i quasi tot patrons difícils, perquè sigui el tauler més difícil de la setmana (índex 43, els nivells arriben a 39)
    return { W: 8, H: 8, tier: 4, minLen: 4, maxLen: 9, starMin: 9, starMax: 12, straight: 0, twist: 0.9, maxStraight: 0.15, camo: 1, diag: true, decoyMin: 3, decoyMax: 6, lowTierShare: 0.12, topShare: 0.95 };
  }
  function dailyParams() {
    return { W: 6, H: 6, tier: 4, minLen: 4, maxLen: 7, starMin: 7, starMax: 10, straight: 0, twist: 0.8, maxStraight: 0.2, camo: 1, diag: true, decoyMin: 2, decoyMax: 4, lowTierShare: 0.35 };
  }

  /* ---------- 2. omplir els camins i quedar-se amb un tauler de solució única ---------- */
  function generate(seed, o) {
    var r = rng(seed), N = o.W * o.H, maxLen = Math.max(o.starMax, o.maxLen) + 2;
    var best = null;
    for (var attempt = 0; attempt < 300; attempt++) {
      var part = partition(o.W, o.H, r, o);
      if (!part) continue;
      if (o.maxStraight < 1) {
        var nStraight = part.paths.filter(function (pp) { var rows = {}, cols = {}; pp.forEach(function (c) { rows[(c / o.W) | 0] = 1; cols[c % o.W] = 1; }); return Object.keys(rows).length === 1 || Object.keys(cols).length === 1; }).length;
        if (nStraight > Math.max(1, Math.round(o.maxStraight * part.paths.length))) continue;
      }
      // camuflatge: tots els números dins d'una mateixa franja, perquè les sèries es barregin
      var band = o.camo ? Math.round((o.W * o.H) * (3.2 - 1.2 * o.camo)) : 1e9;
      var fams = FAM.filter(function (f) { return f.tier <= o.tier; });
      var top = fams.filter(function (f) { return f.tier === o.tier; });
      var low = fams.filter(function (f) { return f.tier < o.tier; });
      var grid = new Array(N), series = [], used = {}, bad = false, famUsed = {};
      for (var pi = 0; pi < part.paths.length && !bad; pi++) {
        var p = part.paths[pi], got = null;
        for (var t = 0; t < 40 && !got; t++) {
          var sf = pi === 0 && o.starFam && FAMBY[o.starFam] && FAMBY[o.starFam].tier <= o.tier && t < 20 && (o.starSure || r() < 0.75) ? [FAMBY[o.starFam]] : null;
          var pool = sf ? sf : (pi === 0) ? fams : (low.length && r() < o.lowTierShare ? low : top.length ? (r() < (o.topShare || 0.6) ? top : fams) : fams);
          var f = r.pick(pool);
          if (famUsed[f.id] && t < 25) continue;
          var vals = f.gen(p.length, r); if (!vals) continue;
          if (vals.some(function (v) { return used[v]; })) continue;
          if (t < 32 && vals[vals.length - 1] > band && vals[0] > band) continue;
          if (t < 32 && Math.max.apply(null, vals) > band * 1.6) continue;
          if (r() < 0.5) vals = vals.slice().reverse();
          got = { fam: f.id, vals: vals };
        }
        if (!got) { bad = true; break; }
        famUsed[got.fam] = 1;
        got.vals.forEach(function (v, i) { grid[p[i]] = v; used[v] = 1; });
        series.push({ cells: p.slice(), fam: got.fam, star: pi === 0, tier: FAMBY[got.fam].tier });
      }
      if (bad) continue;
      // la solució ha de complir la regla: cap parell de sèries es pot fusionar
      var merge = false;
      for (var i = 0; i < series.length && !merge; i++) for (var j = i + 1; j < series.length; j++) if (mergeable(grid, o.W, o.diag, series[i].cells, series[j].cells)) { merge = true; break; }
      if (merge) continue;
      var cands = enumerate(grid, o.W, o.H, o.diag, maxLen);
      var res = countSolutions(grid, o.W, o.H, o.diag, cands, 2);
      if (res.count !== 1) continue;
      var decoys = cands.filter(function (c) {
        if (series.some(function (s) { return isSubseg(c.cells, s.cells); })) return false;
        return !cands.some(function (d) { return d !== c && d.cells.length > c.cells.length && isSubseg(c.cells, d.cells); });
      });
      if (decoys.length > o.decoyMax) continue;
      var out = { W: o.W, H: o.H, diag: !!o.diag, grid: grid, series: series, decoys: decoys.map(function (d) { return { cells: d.cells, fam: classify(d.cells.map(function (c) { return grid[c]; })) }; }), attempts: attempt + 1, cands: cands.length };
      if (decoys.length >= (o.decoyMin || 0)) return out;
      // els esquers no es poden forçar: ens quedem el tauler vàlid amb més esquers i, si cal, el donem per bo
      if (!best || out.decoys.length > best.decoys.length) best = out;
      if (best && attempt >= 60) return best;
    }
    return best;
  }

  /* El jugador ha marcat un camí: què és?
     pieces: les sèries que queden per trobar i les trobades, [{cells, found}].
     Un tros de 4 o més d'una sèrie amagada també val (puntua menys): 'part'. */
  function judge(board, cells, pieces) {
    if (cells.length < MINLEN) return { kind: 'short' };
    for (var i = 0; i < pieces.length; i++) {
      var s = pieces[i];
      if (!isSubseg(cells, s.cells)) continue;
      if (s.found) return { kind: 'again', index: i };
      return { kind: s.cells.length === cells.length ? 'hit' : 'part', index: i };
    }
    var seq = cells.map(function (c) { return board.grid[c]; });
    var fam = classify(seq);
    if (!fam) return { kind: 'miss' };
    return { kind: 'decoy', fam: fam };
  }

  return { rng: rng, hash: hash, FAM: FAM, FAMBY: FAMBY, classify: classify, valid: valid, adj: adj, crossKey: crossKey,
    partition: partition, enumerate: enumerate, countSolutions: countSolutions, generate: generate, judge: judge,
    MINLEN: MINLEN, levelParams: levelParams, dailyParams: dailyParams, sundayParams: sundayParams, WSTAR: WSTAR, isSubseg: isSubseg };
})();
if (typeof module !== 'undefined') module.exports = VetaEngine;
