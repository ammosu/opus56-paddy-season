// 新手引導：一次只給一個動作，做到了才換下一個。只看世界狀態，不改規則；純 JS，Node 可直接測
import { SPRING, SUMMER, AUTUMN, WINTER } from './sim/climate.js';
const gx = g => g.ax ?? g.x, gz = g => g.az ?? g.z;
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
export const PLANS = ['storm', 'thaw', 'mud', 'slip', 'freezewind', 'vine'];
const USES = { storm: ['bolt', 'wind', 'mud'], thaw: ['melt'], mud: ['mud'], vine: ['vine'], freezewind: ['lock', 'wind'], slip: ['slip'] };
export class Coach {
  constructor(w, on = true) { this.w = w; this.on = on; this.cue = null; this.age = 0; this.p = 'storm'; this.m = { t: 0 }; this.strikes = 0; this.skip = {}; this.T = 0; }
  // side：準星在交界哪一側；yaw：鏡頭朝向
  update(dt, side, yaw) {
    const w = this.w, M = w.mech; if (!this.on || w.phase !== 'play' || w.freeMode) { this.cue = null; return; }
    if (M.mode === 'walk' && !(M.grace > 3)) this.m.t += dt; if (M.strikes !== this.strikes) { this.strikes = M.strikes; this.next(); } else if (this.m.t > 80 && !this.m.busy) { this.skip[this.p] = (this.skip[this.p] || 0) + 1; this.next(); }
    this.T += dt; const c = this.pick(side, yaw), o = this.cue, same = !!c === !!o && (!c || c.id === o.id); this.age += dt;
    if (same) this.cue = c; else if (!o || this.age > .7 || c?.now) { this.cue = c; this.age = 0; } // 提示至少停 0.7 秒，不閃
  }
  next() { const L = this.w.mech.learned, bad = k => USES[k].filter(c => L[c]).length / USES[k].length + (this.skip[k] || 0) + (k === this.p ? .6 : 0); this.p = [...PLANS].sort((a, b) => bad(a) - bad(b) || PLANS.indexOf(a) - PLANS.indexOf(b))[0]; this.m = { t: 0 }; }
  // 趕得上的水門：人跑到時機甲還沒走過。放完水就不再找
  gate() {
    const w = this.w, M = w.mech, F = w.farmer, m = this.m; if (m.g?.target || m.none) return null; const v = F.state === 'ride' ? 10 : 4.6, up = M.mode === 'walk' ? 0 : 14, ok = g => g.x > M.com.x + 30 + Math.max(0, Math.hypot(g.x - F.x, g.z - F.z) / v - up) * 5.2;
    if (m.g && m.g.x > M.com.x + 10) return m.g; m.g = w.cl.gates.filter(g => Math.abs(g.v - 30) < 2 && ok(g)).sort((a, b) => Math.abs(a.x - F.x) - Math.abs(b.x - F.x))[0]; if (m.g?.target) return null; if (!m.g && M.mode === 'walk' && !(M.grace > 3)) m.none = true; /* 它還沒站穩前，玩家跑近了就再問一次 */ return m.g || null;
  }
  toGate(g) { const F = this.w.farmer, p = { x: g.x, y: 3, z: g.z }; return Math.hypot(g.x - F.x, g.z - F.z) > 2.6 ? { id: 'gogate', text: F.state === 'ride' ? '開到水門' : '跑到水門', sub: '路邊有車可搭', at: p, go: g } : { id: 'gate', key: 'E', hold: true, text: '放水，把田泡軟', at: p, go: g }; }
  pick(side, yaw) {
    const w = this.w, M = w.mech, F = w.farmer, cl = w.cl, m = this.m, at = { x: M.pelvis.x, y: M.pelvis.y, z: M.pelvis.z }, ms = cl.sideIdx(M.com.x, M.com.z);
    if (this.T < 5.5) return { id: 'goal', text: '別讓它走到水源地', sub: '絆倒它三次' , at };
    if (M.mode === 'fall' || M.mode === 'down' || M.mode === 'drill') return null;
    if (M.mode !== 'walk' && this.p === 'mud' && this.m.up !== 0 && (this.m.up = (this.m.up || 0) + 1) > 260) { const g = this.gate(); if (g) return this.toGate(g); }
    if (M.mode !== 'walk') return { id: 'up', text: this.strikes < 3 ? `再絆 ${3 - this.strikes} 次` : '', sub: '同一招會失靈' };
    const d = Math.abs(wrap(Math.atan2(M.com.z - F.z, M.com.x - F.x) - yaw)), look = () => side === ms && d < .75 ? null : { id: 'look', key: 'V', text: '看著機甲', at };
    const season = (s, why) => look() || (cl.power < 16 ? wait() : { id: 'sea' + s, key: s, season: s, text: why, at });
    const wait = () => ({ id: 'power', text: '等電力回來', prog: cl.power / 45, dial: true });
    // 機甲還在谷口：先試一次換季，看看會發生什麼事
    if (M.com.x < -760) { if (!m.try && cl.season[ms] !== WINTER) return M.com.x < -850 ? { ...season(WINTER, '試試看，換成冬天'), ...(cl.power < 16 ? {} : { sub: '遙控器會叫醒氣候樁' }) } : { id: 'come', text: '等它踏進田裡', at }; m.try ||= this.T; if (this.T - m.try < 7) return { id: 'see', text: '看，氣候樁讓那一側入冬了', at }; return cl.season[ms] !== SUMMER ? season(SUMMER, '再換回夏天') : { id: 'come', text: '等它踏進田裡', prog: cl.power / 100, at }; }
    const boost = (why, prog) => { if (cl.power < 3) m.dry = true; if (cl.power > 45) m.dry = false; return m.dry ? wait() : look() || { id: 'over', key: 'R', hold: true, text: why, prog, at }; };
    const f = M.feet[M.st], calm = M.grace > 3 && this.p !== 'vine' && !(this.p === 'mud' && this.gate());
    if (calm) return { id: 'grace', text: '它剛站穩，先存電力', prog: cl.power / 100, dial: true };
    if (this.p === 'mud') {
      const g = this.gate(); if (g) { m.busy = true; return this.toGate(g); }
      m.busy = false; if (m.g && M.com.x < m.g.x - 70) return M.grace > 3 ? { id: 'grace', text: '它剛站穩，先存電力', prog: cl.power / 100, dial: true } : { id: 'lure', text: '等它走進水田', at };
      return cl.season[ms] !== SUMMER ? season(SUMMER, '換夏天，泥最深') : boost('颱風來，讓它拔不出腳');
    }
    if (this.p === 'storm') return cl.season[ms] !== SUMMER ? season(SUMMER, '換夏天') : boost('颳颱風、打雷', cl.storm[ms]);
    if (this.p === 'slip') return cl.season[ms] !== WINTER ? season(WINTER, '換冬天，讓地結冰') : boost('颳暴雪，讓它打滑');
    if (this.p === 'thaw') {
      if (!m.go) { if (cl.season[ms] !== WINTER) return season(WINTER, '換冬天，讓它踩在冰上'); if (f.frzMax > .85 && M.t > 1.2 && cl.power >= 24) { m.go = w.t; } else return cl.power > 42 ? boost('加強寒流') : { id: 'ice', text: '等它腳下結冰', prog: Math.min(1, (f.frzMax || 0) / .85), at }; }
      if (w.t - m.go > 16) { m.go = 0; } if (cl.season[ms] !== SPRING) return { ...season(SPRING, '換春天，冰會塌'), now: true }; return boost('讓冰融得更快');
    }
    if (this.p === 'freezewind') {
      const lk = M.feet.some(q => q.planted && q.wasLocked); if (lk) m.go ||= w.t; if (!m.go) return cl.season[ms] !== WINTER ? season(WINTER, '換冬天，凍住它的腳') : cl.power > 45 ? boost('加強寒流') : { id: 'ice', text: '等它的腳凍住', at };
      if (w.t - m.go > 25) m.go = 0; return cl.season[ms] !== SUMMER ? season(SUMMER, '腳凍住了，換夏天') : boost('颱風吹倒它', cl.storm[ms]);
    }
    if (this.p === 'vine') {
      let v = m.v; if (!v || v.cut || M.com.x > v.ax + 40) { v = m.v = w.ropes.find(v => v.ax > M.com.x + (F.x > M.com.x ? 150 : 210) && !v.cut); if (!v) { this.skip.vine = 9; this.next(); return null; } } m.busy = true;
      const va = { x: (v.ax + v.bx) / 2, y: 5, z: (v.az + v.bz) / 2 }, vs = cl.sideIdx(va.x, va.z), vd = Math.abs(wrap(Math.atan2(va.z - F.z, va.x - F.x) - yaw)), lv = () => side === vs && vd < .8 ? null : { id: 'lookv', text: '看著竹叢', at: va };
      if (!v.seeded) { const g = { x: v.ax, y: 4, z: v.az }, far = Math.hypot(v.ax - F.x, v.az - F.z) > 3.2; return far ? { id: 'go', text: F.state === 'ride' ? '開到竹叢' : '跑到竹叢', sub: '路邊有車可搭', at: g, go: v } : { id: 'seed', key: 'E', hold: true, text: '把藤牽過去', at: g, go: v }; }
      const s = v.grow < 1 ? SPRING : AUTUMN; if (cl.season[vs] !== s) return lv() || (cl.power < 16 ? wait() : { id: 'sea' + s, key: s, season: s, text: s === SPRING ? '換春天，讓藤長起來' : '換秋天，讓藤變硬', at: va });
      if (v.grow >= 1 && v.stiff > .85) return { id: 'trap', text: '等它踢到藤', at: va }; if (cl.power < 3) m.dry = true; if (cl.power > 35) m.dry = false;
      const pr = v.grow < 1 ? v.grow : v.stiff; return m.dry ? { ...wait(), prog: cl.power / 35 } : lv() || { id: 'over', key: 'R', hold: true, text: s === SPRING ? '藤長快一點' : '曬硬它', prog: pr, at: va };
    }
    return null;
  }
}
// 測試用：什麼都不懂、只照提示做的人。每個新提示要 react 秒才跟上
export class Student {
  constructor(w, H, coach, react = 1.6, roam = false) { this.w = w; this.roam = roam; this.c = coach; this.h = H; this.react = react; this.yaw = Math.PI; this.side = 0; this.log = []; }
  step(dt) {
    const w = this.w, F = w.farmer, o = { mx: 0, mz: 0, run: false, act: false, digit: -1, drag: false, over: false, rot: 0, lookX: F.x + Math.cos(this.yaw) * 200, lookZ: F.z + Math.sin(this.yaw) * 200 }; this.c.update(dt, this.side, this.yaw); const q = this.c.cue;
    if (q?.id !== this.id) { this.id = q?.id; this.at = w.t; this.log.push([w.t | 0, this.c.p, q?.id]); }
    if (q && w.t - this.at > this.react) { if (q.at) { this.eye = q.at; const a = Math.atan2(q.at.z - F.z, q.at.x - F.x); this.yaw += wrap(a - this.yaw) * Math.min(1, dt * 4); o.lookX = q.at.x; o.lookZ = q.at.z; } if (q.season !== undefined) o.digit = q.season; if (q.key === 'R') o.over = true; if (q.key === 'E') { o.act = true; } if (q.go && q.key !== 'E') { const dx = gx(q.go) - F.x, dz = gz(q.go) - F.z, d = Math.hypot(dx, dz); if (d > 1) { o.mx = dx / d; o.mz = dz / d; o.run = true; } } if (q.go && q.key === 'E') { const dx = gx(q.go) - F.x, dz = gz(q.go) - F.z, d = Math.hypot(dx, dz); if (d > 2.2 && !F.act) { o.mx = dx / d * .5; o.mz = dz / d * .5; o.act = false; } } }
    if (this.eye && o.lookX !== this.eye.x) { o.lookX = this.eye.x; o.lookZ = this.eye.z; } if (this.roam && !q?.go && F.x < w.mech.com.x + 120 && F.x < 520) { o.mx = 1; o.run = true; }
    this.h.apply(o, dt); this.side = this.h.side;
  }
}
