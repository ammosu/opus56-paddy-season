// 自動玩家：和真人用同一組指令。每個方法是一段「看狀態做事」的程式，也供數值測試逐一驗證
import * as L from './layout.js';
import { SPRING, SUMMER, AUTUMN, WINTER, TEMP } from './climate.js';
import { pathZ } from './mech.js';
const mechSide = w => w.cl.sideIdx(w.mech.com.x, w.mech.com.z);
function want(w, side, s) { if (w.cl.season[side] !== s) return w.setSeason(side, s); return true; }
function gates(w, x0, x1, open) { for (const g of w.cl.gates) if (g.x > x0 && g.x < x1 && Math.abs(g.v) < 40) g.target = open ? 1 : 0; }
export const METHODS = {
  // 單一手法 ───────────
  mud: { need: ['mud'], run(w, m) { want(w, 0, SUMMER); w.dragTo(w.mech.com.x + 160, 0); gates(w, w.mech.com.x - 60, w.mech.com.x + 330, true); w.over(0, m.t > 26); } },
  // 接力：灌滿 → 冬天鎖腳 → 交界掃過，換成夏天颱風側風
  lockwind: { need: ['lock', 'wind', 'melt'], run(w, m) {
    const M = w.mech, lk = M.feet.some(f => f.planted && f.wasLocked && M.hold); gates(w, M.com.x - 80, M.com.x + 200, !m.lk); if (lk) m.lk = (m.lk || 0) + m.dt;
    if (!m.lk) { want(w, 0, WINTER); want(w, 1, SUMMER); w.dragTo(M.com.x + 60, 0); w.over(0, m.t > 5); } else { w.over(0, false); w.dragTo(M.com.x - 45, 0); w.over(1, true); if (m.lk && m.t - (m.t1 ??= m.t) > 28) { m.lk = 0; m.t1 = undefined; w.over(1, false); } } } },
  // 接力：厚冰上站穩 → 突然春天，腳下塌陷
  melt: { need: ['melt'], run(w, m) { const M = w.mech; m.ph ??= 0; if (m.ph === 0) { want(w, 0, WINTER); want(w, 1, SPRING); w.dragTo(M.com.x + 110, 0); const f = M.feet[M.st]; if (f.frzMax > .85 && m.t > 9 && (M.t > T_LATE || M.hold)) { m.ph = 1; m.t1 = m.t; } } else { w.dragTo(M.com.x - 90, 0); w.over(1, true); if (m.t - m.t1 > 16) { m.ph = 0; w.over(1, false); } } } },
  // 接力：春藤長成 → 秋天乾硬成索
  vine: { need: ['vine'], run(w, m) { const M = w.mech; const r = w.ropes.find(v => v.id === m.id) || w.ropes.find(v => v.ax > M.com.x + 95 && !v.cut); if (!r) return; m.id = r.id; if (r.cut) { m.id = undefined; return; } r.seeded = true; if (r.grow < 1) { want(w, 1, SPRING); w.dragTo(Math.min(r.ax - 30, M.com.x + 50), 0); w.over(1, r.grow < .8); } else { w.over(1, false); want(w, 0, AUTUMN); w.dragTo(r.ax + 45, 0); w.over(0, r.stiff < .9 && w.cl.power > 20); } } },
  // 接力：先灌飽水 → 秋天表面結皮、底下還軟 → 踩穿
  // 接力：前方一整區灌到泥漿翻底 → 轉秋天曬出硬殼（殼封住水氣，底下還是爛的）→ 踩上去才破
  crust: { need: ['crust'], run(w, m) { const M = w.mech; m.x0 ??= M.com.x; const f = M.com.x < m.x0 + 170; for (const g of w.cl.gates) if (Math.abs(g.v) < 40) g.target = f && g.x > m.x0 + 290 && g.x < m.x0 + 560 ? 1 : 0; want(w, 1, f ? SUMMER : AUTUMN); if (!f) w.over(1, w.cl.power > 25); w.dragTo(M.com.x + 12, 0); } },
  // 煙遮感測器 → 偏進水圳
  smoke: { need: ['smoke'], run(w, m) { const M = w.mech; want(w, 0, AUTUMN); w.dragTo(M.com.x + 200, 0); for (const s of w.straws) if (Math.abs(s.x - M.com.x - 45) < 60 && s.fuel > 0) s.lit = true; } },
  bolt: { need: ['bolt', 'wind'], run(w, m) { want(w, 0, SUMMER); want(w, 1, WINTER); w.dragTo(w.mech.com.x + 60, 0); w.over(0, true); } },
  slip: { need: ['slip'], run(w, m) { want(w, 0, WINTER); w.dragTo(w.mech.com.x + 160, 0); w.over(0, m.t > 4); } },
};
const T_LATE = 1.7;
export class Bot {
  constructor(w, kind = 'win', order) { this.w = w; this.kind = kind; this.order = order || ['mud', 'lockwind', 'vine', 'melt', 'crust', 'bolt', 'slip', 'smoke']; this.i = 0; this.m = { t: 0 }; this.wait = 0; }
  step(dt) {
    const w = this.w, M = w.mech, F = w.farmer; if (w.phase !== 'play') { w.over(0, false); w.over(1, false); w.input.mx = w.input.mz = 0; return; }
    // 農夫沿農路保持在機甲前方
    const gx = Math.min(560, M.com.x + 95), [tx, tz] = L.toXZ(Math.max(gx, F.x - 1), 25); const dx = tx - F.x, dz = tz - F.z, d = Math.hypot(dx, dz); w.input.mx = d > 4 ? dx / d : 0; w.input.mz = d > 4 ? dz / d : 0; w.input.run = d > 12; if (F.state === 'ride') w.input.act = false;
    if (this.kind === 'lose') return; if (M.com.x < -760) return;
    if (M.mode !== 'walk') { w.over(0, false); w.over(1, false); if (M.strikes !== this.last) { this.last = M.strikes; this.i++; this.m = { t: 0 }; } return; }
    this.m.t += dt; this.m.dt = dt; const k = this.order[this.i % this.order.length]; this.cur = k; if (METHODS[k].need.every(c => M.learned[c])) { this.i++; this.m = { t: 0 }; return; } METHODS[k].run(w, this.m); if (this.m.t > 75) { w.over(0, false); w.over(1, false); this.i++; this.m = { t: 0 }; }
  }
}
