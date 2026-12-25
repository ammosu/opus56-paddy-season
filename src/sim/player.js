// 守規矩的模擬玩家：只能做真人做得到的事——移動、按著動手、看向某處、按數字、拉交界、催發。
// 在 Node 直接跑；在瀏覽器由 tools/play.mjs hand 換成真的鍵盤滑鼠事件
import * as L from './layout.js';
import { SPRING, SUMMER, AUTUMN, WINTER } from './climate.js';
import { rng } from './rng.js';
const REACT = .45, REACH = 400;
export class Hands { // 把意圖套到世界上：和 main.js 的 control() 同一套規則
  constructor(w) { this.w = w; this.press = -9; }
  apply(o, dt) {
    const w = this.w, F = w.farmer, I = w.input; const lx = o.lookX - F.x, lz = o.lookZ - F.z, d = Math.hypot(lx, lz) || 1, r = Math.min(d, REACH), q = Math.min(d, 260); const side = w.cl.sideIdx(F.x + lx / d * q, F.z + lz / d * q); this.side = side;
    I.mx = o.mx; I.mz = o.mz; I.run = o.run; I.act = o.act; if (o.digit >= 0 && w.t - this.press > REACT) { this.press = w.t; w.setSeason(side, o.digit); }
    if (o.drag) w.dragTo(F.x + lx / d * r, F.z + lz / d * r); else if (this.was) { w.cl.b.tx = w.cl.b.x; w.cl.b.tz = w.cl.b.z; } this.was = o.drag; if (o.rot) w.rotate(o.rot * dt * .9); w.over(side, o.over); w.over(1 - side, false);
  }
}
const blank = () => ({ mx: 0, mz: 0, run: false, act: false, digit: -1, drag: false, over: false, rot: 0, lookX: 0, lookZ: 0 });
// 第一次玩的人：知道鍵位，不知道原理。多半看著機甲，隨手換季、拉交界、催發，看到提示就按
export class Novice {
  constructor(w, seed) { this.w = w; this.R = rng(seed * 7919 + 13); this.o = blank(); this.until = 0; this.h = new Hands(w); this.kind = ''; }
  step(dt) { const w = this.w, M = w.mech, F = w.farmer, o = this.o, R = this.R; if (w.phase !== 'play') return; if (M.inst > .3 && M.mode === 'walk' && /over|drag|idle|season/.test(this.kind)) this.until = Math.max(this.until, w.t + .8); // 看到它晃就繼續做
    if (w.t > this.until) { const r = R(); Object.assign(o, blank()); this.kind = r < .30 ? 'season' : r < .48 ? 'drag' : r < .66 ? 'over' : r < .72 ? 'rot' : r < .9 ? 'walk' : 'idle'; this.until = w.t + 1.2 + R() * 4.5; this.d = R() * 4 | 0; this.jx = (R() - .5) * 260; this.at = R() < .72; this.dir = R() * 6.283; if (this.kind === 'walk') { this.tg = [...w.cl.gates, ...w.ropes.map(v => ({ x: v.ax, z: v.az })), ...w.straws, ...w.pylons].sort((a, b) => Math.hypot(a.x - F.x, a.z - F.z) - Math.hypot(b.x - F.x, b.z - F.z))[R() * 3 | 0]; this.until += 6; } }
    o.lookX = this.at ? M.com.x : F.x + Math.cos(this.dir) * 200; o.lookZ = this.at ? M.com.z : F.z + Math.sin(this.dir) * 200; o.digit = this.kind === 'season' ? this.d : -1; o.drag = this.kind === 'drag'; if (o.drag) { o.lookX = M.com.x + this.jx; } o.over = this.kind === 'over'; o.rot = this.kind === 'rot' ? (this.d < 2 ? 1 : -1) : 0; o.act = false; o.mx = o.mz = 0;
    if (this.kind === 'walk') walk(F, o, this.tg, 1.6, w); this.h.apply(o, dt); if (this.kind === 'season' && w.t - this.h.press < dt * 2) this.kind = 'idle'; }
}
function walk(F, o, t, r, w) { const dx = t.x - F.x, dz = t.z - F.z, d = Math.hypot(dx, dz); if (d > r) { o.mx = dx / d; o.mz = dz / d; o.run = d > 5; o.act = false; return false; } o.mx = o.mz = 0; o.act = !F.held || o.act; return true; }
// 會玩的人：先跑到機關旁邊動手，再換季、拉交界
export class Skilled {
  constructor(w, plan = ['mud', 'vine', 'melt', 'lock', 'wind', 'smoke'], lag = 0) { this.w = w; this.plan = [...plan]; this.o = blank(); this.h = new Hands(w); this.m = { t: 0 }; this.log = []; this.strikes = 0; this.lag = lag; }
  next(why) { this.log.push([this.w.t | 0, this.plan[0], why]); this.plan.push(this.plan.shift()); this.m = { t: 0 }; }
  step(dt) {
    const w = this.w, M = w.mech, F = w.farmer, o = this.o, keep = o.act; Object.assign(o, blank()); o.act = keep; if (w.phase !== 'play') { this.h.apply(o, dt); return; }
    if (M.strikes !== this.strikes) { this.strikes = M.strikes; this.next('倒 ' + M.lastCause); this.rest = w.t + this.lag; } this.m.t += dt; o.lookX = M.com.x; o.lookZ = M.com.z; o.act = false;
    const k = this.plan[0]; if (this.m.t > 95) this.next('逾時'); else if (w.t > (this.rest || 0)) TRY[k](w, M, F, o, this.m, this); else o.act = false; this.h.apply(o, dt); }
}
const side = (w, x, z = 0) => w.cl.sideIdx(x, z), power = w => w.cl.power;
const see = (o, x, z) => { o.lookX = x; o.lookZ = z; };
// 走到機關旁邊按住動手；回傳是否正在忙
function use(w, F, o, t, done) { if (done) return false; if (F.act && F.actT > 0 && F.act.o === t) { o.mx = o.mz = 0; o.act = !F.held; return true; } /* 已經在動手：人會站過去，手不放 */ if (walk(F, o, { x: t.x, z: t.z + (t.dz || 0) }, t.r || 1.7, w)) o.act = !F.held; return true; }
const gateFor = (w, x) => w.cl.gates.filter(g => Math.abs(g.v - 30) < 2 && g.x > x).sort((a, b) => a.x - b.x)[0];
// 確認某一邊是指定季節：看過去、按數字
function ask(w, o, x, z, s) { if (w.cl.season[side(w, x, z)] === s) return true; see(o, x, z); if (power(w) >= 16) o.digit = s; return false; }
// 交界離機甲太遠時兩側季節都碰不到它：先拉到它身邊（off：交界要在它前方幾公尺）
function bring(w, M, o, off = 45, tol = 60) { const b = w.cl.b, d = b.x - (M.com.x + off); if (Math.abs(d) < tol || power(w) < 6) return true; o.lookX = M.com.x + off; o.lookZ = M.com.z; o.drag = true; return false; }
const TRY = {
  mud(w, M, F, o, m) { const g = m.g ||= gateFor(w, M.com.x + 20); if (!g || M.com.x > g.x + 170) { m.g = null; return; } const busy = use(w, F, o, g, g.target === 1); if (busy && M.com.x < g.x - 90) return; see(o, M.com.x, M.com.z); if (!ask(w, o, M.com.x, M.com.z, SUMMER)) return; const f = M.feet[M.st]; if (f.sink > 1.5 && (power(w) > 30 || m.on)) { m.on = power(w) > 4; o.over = m.on; } },
  wind(w, M, F, o, m) { if (!m.on && !bring(w, M, o)) return; if (!ask(w, o, M.com.x, M.com.z, SUMMER)) return; const s = side(w, M.com.x, M.com.z), ox = M.com.x + (s ? -150 : 150); if (w.cl.season[1 - s] !== WINTER && power(w) > 60) { ask(w, o, ox, M.com.z, WINTER); return; } see(o, M.com.x, M.com.z); if (power(w) > 70) m.on = true; if (power(w) < 4) m.on = false; o.over = !!m.on; },
  lock(w, M, F, o, m) { const g = m.g ||= gateFor(w, M.com.x + 20); if (g && M.com.x > g.x + 190) { m.g = null; return; } const busy = g && !m.lk && use(w, F, o, g, g.target === 1); if (!m.lk && !bring(w, M, o, 50, 90)) return; if (busy) return; const lk = M.hold && M.feet.some(f => f.wasLocked); if (lk) m.lk = m.lk || w.t; const s = side(w, M.com.x, M.com.z); if (!m.lk) { if (g && M.com.x < g.x - 150) return; if (!ask(w, o, M.com.x, M.com.z, WINTER)) return; o.over = power(w) > 35; } else { if (!ask(w, o, M.com.x + (s ? -140 : 140), M.com.z, SUMMER)) return; see(o, M.com.x + (s ? 70 : -70), M.com.z); o.drag = w.t - m.lk < 5; if (!o.drag) { see(o, M.com.x, M.com.z); o.over = true; } if (w.t - m.lk > 25) m.lk = 0; } },
  melt(w, M, F, o, m) { const g = gateFor(w, M.com.x + 60); if (g && g.x < 560) use(w, F, o, g, g.target === 1); if (!m.on) { if (!bring(w, M, o, 60, 80)) return; if (!ask(w, o, M.com.x, M.com.z, WINTER)) return; const f = M.feet[M.st]; if (f.frzMax > .85 && M.t > 1.7) m.on = w.t; } else { if (!ask(w, o, M.com.x, M.com.z, SPRING)) return; o.over = power(w) > 5; if (w.t - m.on > 14) m.on = 0; } },
  vine(w, M, F, o, m) { const v = m.v ||= w.ropes.find(v => v.ax > M.com.x + 130 && !v.cut); if (!v || v.cut || M.com.x > v.ax + 40) { m.v = null; return; } if (use(w, F, o, { x: v.ax, z: v.az, r: 2.6 }, v.seeded)) return; if (v.grow < 1) { if (!ask(w, o, v.ax, v.az, SPRING)) return; see(o, v.ax, v.az); o.over = power(w) > 40; } else if (ask(w, o, v.ax, v.az, AUTUMN)) { see(o, v.ax, v.az); o.over = v.stiff < .9 && power(w) > 20; } },
  smoke(w, M, F, o, m) { if (m.s && m.s.lit) { const n = w.straws.find(q => q.fuel > .9 && !q.lit && q.x > m.s.x); if (n) walk(F, o, { x: n.x, z: n.z }, 2, w); o.act = false; if (M.com.x < m.s.x + 60) return; } const s = m.s ||= w.straws.find(s => s.fuel > 0 && !s.lit && s.x > M.com.x + 40); if (!s || M.com.x > s.x + 60 || s.fuel <= 0) { m.s = null; return; } if (!ask(w, o, s.x, s.z, AUTUMN)) return; if (Math.hypot(s.x - F.x, s.z - F.z) > 2.2) { use(w, F, o, { x: s.x, z: s.z, r: 2 }, false); o.act = false; return; } if (s.x - M.com.x < 115 && !s.lit) use(w, F, o, { x: s.x, z: s.z, r: 2.2 }, false); },
};
export const TRIES = Object.keys(TRY);
