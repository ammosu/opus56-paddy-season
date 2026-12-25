// 找瞬移：整局逐步比較「這一格位移」與「上一格位移」的差（速度突變），差太多就是瞬移（node tests/pop.mjs）
// 走路時腳擺動 66 m／約 4 秒，峰值本來就約 30 m/s（每格 0.5 m），所以不看絕對位移，只另設 0.7 m 的上限。
// 往下掉著、碰到地停住的那一格是真的撞擊，另外列（上限 0.45，約 27 m/s）。
import { Worker, isMainThread, workerData, parentPort } from 'worker_threads'; import { World } from '../src/sim/world.js'; import { METHODS, Bot } from '../src/sim/autoplay.js';
const ALL = ['win', 'mud', 'lockwind', 'melt', 'crust', 'vine', 'slip', 'smoke', 'bolt'], LIM = [.2, .12, .02], NAME = ['腳', '骨盆', '傾角'];
if (!isMainThread) {
  const k = workerData, w = new World(k === 'win' ? {} : { mx: -560 }), bot = k === 'win' && new Bot(w, 'win'); if (!bot) w.cl.free = true;
  const m = { t: 0, dt: 1 / 60 }, M = w.mech; let p = null, v = null; const big = [0, 0, 0], at = ['', '', ''], top = [0, 0, 0], hit = [0, 0];
  for (let i = 0; i < 60 * 150; i++) {
    if (bot) bot.step(1 / 60); else if (M.mode === 'walk') { m.t += 1 / 60; METHODS[k].run(w, m); }
    w.step(1 / 60); const q = [...M.feet.map(f => [f.x, f.y, f.z]), [M.pelvis.x, M.pelvis.y, M.pelvis.z], [M.lean.p, M.lean.r, 0]];
    if (p) { const n = q.map((a, j) => a.map((x, i) => x - p[j][i])); n.forEach((d, j) => { const g = j < 2 ? 0 : j - 1; top[g] = Math.max(top[g], Math.hypot(...d)); if (v) { const e = Math.hypot(...d.map((x, i) => x - v[j][i])); if (g < 2 && v[j][1] < -.05 && d[1] > v[j][1] + .05 && Math.abs(d[0] - v[j][0]) + Math.abs(d[2] - v[j][2]) < .2) { hit[g] = Math.max(hit[g], e); return; } if (e > big[g]) { big[g] = e; at[g] = `${w.t.toFixed(1)}秒 ${M.mode}`; } } }); v = n; } p = q;
  }
  parentPort.postMessage([k, big, at, top, hit]); process.exit(0);
} else {
  const out = await Promise.all(ALL.map(k => new Promise((ok, no) => new Worker(new URL(import.meta.url), { workerData: k }).once('message', ok).once('error', no)))); let bad = 0;
  for (const [k, b, a, top, hit] of out) { const f = b.some((x, i) => x > LIM[i]) || top[0] > .7 || top[1] > .7 || hit[0] > .45 || hit[1] > .45; bad += f; console.log(f ? '失敗' : '通過', k.padEnd(9), b.map((x, i) => `${NAME[i]} 突變 ${x.toFixed(3)}／最快 ${top[i].toFixed(3)}（${a[i]}）`).join('　') + `　落地撞擊 腳 ${hit[0].toFixed(2)} 骨盆 ${hit[1].toFixed(2)}`); }
  console.log(bad ? `${bad} 項有瞬移` : '沒有瞬移'); process.exitCode = bad ? 1 : 0;
}
