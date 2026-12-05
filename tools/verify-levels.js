#!/usr/bin/env node
// Verifies that every Gravity Draw level can be completed within its rocket limit.
// It tries a grid of launch angles and powers using the same physics as the game.
//   node tools/verify-levels.js          check all levels (exit code 1 on failure)
//   node tools/verify-levels.js --find   search well layouts and rewrite SEED/SHOTS in index.html
const fs = require('fs'), path = require('path');
const file = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(file, 'utf8');
const W = 900, H = 600, CORE = 14, LIT = 22, SOFT = 400, LX = 70, LY = 300;
const C = eval(html.match(/const C=(\[[\s\S]*?\n\]);/)[1]);
const sim = html.match(/\/\/SIM-START([\s\S]*?)\/\/SIM-END/)[1];
const { build, simulate } = new Function('C', 'W', 'H', 'CORE', 'LIT', 'SOFT', 'LX', 'LY',
  sim + ';return {build,simulate}')(C, W, H, CORE, LIT, SOFT, LX, LY);

// Fewest rockets needed to light every star (Infinity if unreachable on this grid).
function minShots(lv) {
  const full = (1 << lv.stars.length) - 1, masks = new Set();
  for (let a = -90; a <= 90; a += 1) {
    for (let v = 1; v <= 10; v += 0.5) {
      const r = simulate(lv, Math.cos(a * Math.PI / 180) * v, Math.sin(a * Math.PI / 180) * v);
      let m = 0; r.lit.forEach(k => m |= 1 << k);
      if (m) masks.add(m);
    }
  }
  const ms = [...masks], seen = new Map([[0, 0]]), q = [0];
  while (q.length) {
    const m = q.shift(), d = seen.get(m);
    if (m === full) return d;
    for (const k of ms) { const n = m | k; if (!seen.has(n)) { seen.set(n, d + 1); q.push(n); } }
  }
  return Infinity;
}

if (process.argv.includes('--find')) {
  const SEED = [], SHOTS = [];
  C.forEach((_, i) => {
    let pick = null, fallback = null;
    for (let s = 0; s < 400 && !pick; s++) {
      const m = minShots(build(i, s));
      if (m >= 2 && m <= 3) pick = { s, m };
      else if (m === 1 && !fallback) fallback = { s, m };
    }
    pick = pick || fallback;
    if (!pick) throw new Error('No solvable layout found for ' + C[i][0]);
    SEED[i] = pick.s; SHOTS[i] = Math.min(pick.m + 2, 6);
    console.log(C[i][0], 'seed', pick.s, 'min rockets', pick.m, 'allowed', SHOTS[i]);
  });
  html = html.replace(/const SEED=.*?;/, 'const SEED=' + JSON.stringify(SEED) + ',SHOTS=' + JSON.stringify(SHOTS) + ';');
  fs.writeFileSync(file, html);
} else {
  const SEED = JSON.parse(html.match(/const SEED=(\[.*?\]),SHOTS=/)[1]);
  const SHOTS = JSON.parse(html.match(/SHOTS=(\[.*?\]);/)[1]);
  let bad = 0;
  C.forEach((c, i) => {
    const m = minShots(build(i, SEED[i]));
    const ok = m <= SHOTS[i];
    if (!ok) bad++;
    console.log((ok ? 'PASS ' : 'FAIL ') + String(i + 1).padStart(2) + ' ' + c[0].padEnd(16) + ' min rockets ' + m + ', allowed ' + SHOTS[i]);
  });
  console.log(bad ? bad + ' level(s) failed' : 'All ' + C.length + ' levels are solvable.');
  process.exit(bad ? 1 : 0);
}
