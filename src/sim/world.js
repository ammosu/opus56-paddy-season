// 一局遊戲的全部狀態與規則。純 JS，不碰畫面；Node 測試與瀏覽器跑同一份
import { axisDist, waveDist, waveH } from './surge.js';
import * as L from './layout.js';
import { Climate, SPRING, SUMMER, AUTUMN, WINTER } from './climate.js';
import { Mech, GOAL_X, pathZ } from './mech.js';
import { Farmer } from './farmer.js';
import { rng, clamp, damp, smooth, hash2 } from './rng.js';
const PARK = [-205, 62, 268, 452]; // 沿農路停車的位置（u，公尺）
export class World {
  constructor(o = {}) {
    this.seed = o.seed ?? 7; this.rand = rng(this.seed); this.freeMode = !!o.free; this.t = 0; this.events = []; this.prints = []; this.phase = 'play'; this.phaseT = 0; this.solids = [];
    this.cl = new Climate(this.seed); this.cl.free = this.freeMode; if (o.seasons) { this.cl.season = [...o.seasons]; } if (o.bx !== undefined) this.cl.b.x = this.cl.b.tx = o.bx; if (o.bz !== undefined) this.cl.b.z = this.cl.b.tz = o.bz; if (o.ba !== undefined) this.cl.b.a = this.cl.b.ta = o.ba; this.cl.settle();
    // 可引導的藤（竹叢之間）、稻草堆、氣候樁
    this.ropes = [-520, -350, -170, 20, 215, 410].map((x, i) => { const az = L.toXZ(x, 19.6)[1], bz = L.toXZ(x + 8, -23)[1]; return { id: i, ax: x, az, bx: x + 8, bz, grow: 0, stiff: 0, cut: false, seeded: false, life: 0 }; });
    this.straws = [-388, -250, -110, 142, 318, 500].map((x, i) => { const [a, b] = L.toXZ(x, 27.55); return { id: i, x: a, z: b, fuel: 1, lit: false, t: 0 }; });
    this.pylons = Array.from({ length: 9 }, (_, i) => { const [a, b] = L.toXZ(-700 + i * 175, 33.2); return { id: i, x: a, z: b }; });
    if (!o.dry) for (const g of this.cl.gates) if (Math.abs(g.v - 30) < 2 && Math.abs(g.x + 427) < 20) { g.target = g.open = 1; } // 開場他正在巡田水：腳邊的水門開著
    this.puffs = []; for (const p of this.pylons) this.solids.push({ x: p.x, z: p.z, r: .7 }); for (const v of this.ropes) { this.solids.push({ x: v.ax, z: v.az + 1.6, r: 1.5 }); }
    this.mech = new Mech(this, this.seed); const fx = o.fx ?? -455, [x, z] = L.toXZ(fx, o.fv ?? 25.2); this.farmer = new Farmer(this, x, z); this.farmer.yaw = Math.PI;
    const [cx, cz] = L.toXZ(fx + 9, 25.6); this.cart = { x: cx, z: cz, y: 0, yaw: Math.PI, v: 0, steer: 0, pitch: 0, roll: 0 };
    // 機甲走得比人跑得快：農路沿途也停了幾臺，離農夫最近的那臺是 this.cart，其餘原地不動
    this.carts = [this.cart, ...PARK.filter(u => Math.abs(u - fx) > 60).map(u => { const [x, z] = L.toXZ(u, 25.6); return { x, z, y: 0, yaw: 0, v: 0, steer: 0, pitch: 0, roll: 0 }; })]; for (const c of [...this.carts].reverse()) { this.cart = c; this.cartGround(1); }
    if (o.mx !== undefined) this.mechAt(o.mx); for (const f of this.mech.feet) this.prints.push({ x: f.x, z: f.z, yaw: f.yaw, t: -9, foot: f, side: f.i, sink: f.sink }); this.input = { mx: 0, mz: 0, run: false, jump: false, act: false }; this.rice0 = 1; this.stats = { seasons: 0 };
  }
  mechAt(x) { const M = this.mech; const dx = x - M.com.x, z0 = M.com.z, zz = pathZ(x); const h = M.heading(x); M.yaw = h; const c = Math.cos(h), s = Math.sin(h); M.feet.forEach((f, i) => { const sd = i ? 1 : -1, fw = i ? -12 : 12; f.x = x + c * fw - s * sd * 7.6; f.z = zz + s * fw + c * sd * 7.6; f.yaw = h; f.g = L.groundHeight(f.x, f.z); f.sink = this.cl.soil(f.x, f.z, {}).sink * .8; f.y = f.g - f.sink; f.planted = true; }); M.st = 0; M.sw = 1; M.t = .05; M.lift0 = { x: M.feet[1].x, z: M.feet[1].z, y: M.feet[1].y }; M.target = M.plan(1); M.xiRef(M._r = {}); M.xi.x = M._r.x; M.xi.z = M._r.z; M.com.x = x - 2; M.com.z = zz; M.pelvis = { x, y: M.feet[0].y + 52, z: zz }; M.groundY = undefined; M.com.x = M.xi.x - 6 / .42 * c; M.com.z = M.xi.z - 6 / .42 * s; }
  emit(type, x, y, z, s = 1, d = null) { this.events.push({ type, x, y, z, s, t: this.t, d }); if (this.onEvent) this.onEvent(this.events[this.events.length - 1]); if (this.events.length > 400) this.events.splice(0, 200); }
  footprint(f) { this.prints.push({ x: f.x, z: f.z, yaw: f.yaw, t: this.t, foot: f, side: f.i, sink: .1 }); if (this.prints.length > 96) this.prints.shift(); const q = L.placeAt(f.x, f.z).paddy; if (q >= 0) this.cl.turb[q] = 1; this.crush(f.x, f.z, 9.5); }
  crush(x, z, r) { this.cl.stamp(x, z, r, (k, w) => { if (this.cl.kind[k] === 1) this.cl.health[k] = Math.min(this.cl.health[k], w > .3 ? .1 : .45); }); }
  dentAt(x, z) { let d = 0; for (const p of this.prints) { const dx = x - p.x, dz = z - p.z; if (dx * dx + dz * dz > 170) continue; const c = Math.cos(p.yaw), s = Math.sin(p.yaw), a = Math.abs(dx * c + dz * s), b = Math.abs(-dx * s + dz * c); const e = Math.max(a - 7, b - 4.5); if (e < 1.5) { d = Math.max(d, p.sink * (1 - smooth(-.8, .6, e))); } } return Math.min(d, 1.1); }
  cartGround(dt) { const c = this.cart, a = Math.cos(c.yaw), b = Math.sin(c.yaw), h = (f, l) => L.groundHeight(c.x + a * f - b * l, c.z + b * f + a * l); const F = (h(1.1, .5) + h(1.1, -.5)) / 2, R = (h(-.9, .5) + h(-.9, -.5)) / 2, l = (h(1.1, .5) + h(-.9, .5)) / 2, r = (h(1.1, -.5) + h(-.9, -.5)) / 2; c.y = damp(c.y || F, (F + R) / 2, .05, dt); c.pitch = damp(c.pitch, Math.atan2(F - R, 2), .08, dt); c.roll = damp(c.roll, Math.atan2(l - r, 1), .08, dt); }
  // 玩家指令
  setSeason(side, s) { const ok = this.cl.setSeason(side, s); if (ok) { this.stats.seasons++; this.emit('season', this.cl.b.x, 0, this.cl.b.z, 1, { side, s }); } else this.emit('deny', 0, 0, 0, 1); return ok; }
  dragTo(x, z) { const b = this.cl.b; b.tx = clamp(x, -900, 800); b.tz = clamp(z, -300, 300); }
  rotate(da) { const b = this.cl.b; b.ta = clamp(b.ta + da, -1.35, 1.35); }
  over(side, on) { this.cl.overT[side] = on; }
  step(dt) {
    this.t += dt; this.phaseT += dt; const cl = this.cl, M = this.mech; cl.regen = this.charging ? 13 : undefined; cl.step(dt); M.step(dt); this.farmer.step(dt, this.endIn || this.input); this.input.jump = false;
    if (this.farmer.state !== 'ride') { const F = this.farmer; if (this.cart.v < .05) { const D = c => Math.hypot(c.x - F.x, c.z - F.z), d0 = D(this.cart); for (const c of this.carts) if (D(c) < d0 - 12) { this.cart = c; break; } } const c = this.cart; c.v = damp(c.v, 0, .3, dt); this.cartGround(dt); }
    for (const p of this.prints) { if (p.foot && p.foot.planted && Math.hypot(p.foot.x - p.x, p.foot.z - p.z) < 6) { p.sink = Math.max(p.sink, p.foot.sink); p.x = p.foot.x; p.z = p.foot.z; } else p.foot = null; }
    const w = this._w || (this._w = [0, 0, 0, 0]);
    // 藤：春天瘋長，秋天乾硬成索，冬天脆，夏天慢長
    for (const v of this.ropes) { if (v.seeded && !v.cut) { const mx = (v.ax + v.bx) / 2, mz = (v.az + v.bz) / 2; const t = cl.weights(mx, mz, w), ov = cl.over[0] * (1 - t) + cl.over[1] * t; v.grow = clamp(v.grow + dt * (w[0] * (.13 + .2 * ov) + w[1] * .02), 0, 1); if (v.grow > .5) v.stiff = clamp(v.stiff + dt * (w[2] * (.14 + .2 * ov) - w[0] * .1 - w[3] * .02), 0, 1); } else if (v.cut) { v.life += dt; if (v.life > 40) { v.cut = false; v.seeded = false; v.grow = 0; v.stiff = 0; v.life = 0; } } }
    for (const s of this.straws) if (s.lit) { s.t += dt; s.fuel = Math.max(0, s.fuel - dt / 32); if (s.fuel > 0 && Math.floor(s.t * 3) !== Math.floor((s.t - dt) * 3)) this.puffs.push({ x: s.x, z: s.z, r: 5, a: 1, y: 3 }); if (s.fuel <= 0) s.lit = false; }
    for (let i = this.puffs.length - 1; i >= 0; i--) { const p = this.puffs[i], wd = cl.windAt(p.x, p.z, this._wd || (this._wd = {})), sp = Math.min(1, 11 / (wd.v + 1)) * 1; p.x += wd.x * dt * sp; p.z += wd.z * dt * sp * (p.dir || (p.dir = this.puffDir(p))); p.r += dt * 1.5; p.a -= dt / 16; p.y += dt * 2.2; if (p.a <= 0) { this.puffs.splice(i, 1); continue; } if ((this._pf = (this._pf || 0) + 1) % 3 === 0) cl.stamp(p.x, p.z, p.r, (k, q) => { cl.smoke[k] = Math.min(1, cl.smoke[k] + q * p.a * dt * 5); }); }
    // 午後雷雨與颱風：雲裡的電夠了，就打最高的東西
    const sd = cl.sideIdx(M.com.x, M.com.z); if (cl.season[sd] === SUMMER && cl.over[sd] > .55 && cl.storm[sd] >= 1 && M.com.x > -800) { this.boltT = (this.boltT ?? 1.2) - dt; if (this.boltT <= 0) { this.boltT = 7.5; cl.storm[sd] = .7; this.emit('bolt', M.pelvis.x, M.pelvis.y + 50, M.pelvis.z, 1); M.bolt(); } } else this.boltT = 1.2;
    // 腳步濺起的泥浪會把太近的農夫推倒
    const F = this.farmer; for (let i = this.events.length - 1; i >= 0 && this.events[i].t > this.t - dt * .5; i--) { const e = this.events[i]; const R = e.type === 'step' ? 9 : e.type === 'slap' ? 16 : e.type === 'knee' ? 22 : 0; if (e.type === 'crash') this.surge = this.t; if (R) { const d = Math.hypot(F.x - e.x, F.z - e.z); if (d < R && F.state !== 'down') { const k = (1 - d / R) * 9 + 3; if (F.state === 'ride') F.state = 'free'; F.knock((F.x - e.x) / (d + .1) * k, (F.z - e.z) / (d + .1) * k, 1.8, 'wave'); } } }
    // 倒的時候，站著的農夫會轉過去看
    if (M.mode === 'fall' && F.state === 'free' && F.speed < .4) { const a = Math.atan2(M.com.z - F.z, M.com.x - F.x) - F.yaw; F.yaw += Math.atan2(Math.sin(a), Math.cos(a)) * (1 - Math.exp(-dt * 2.2)); }
    // 浪走到農夫身上才把人沖倒
    if (this.surge !== undefined) { const T = this.t - this.surge, [d, nx, nz] = axisDist(M.fall, F.x, F.z); if (T > 6) this.surge = undefined; else if (T > .1 && d < waveDist(T) + 2) { const h = waveH(T, .8); if (h > 1.3 && d > waveDist(T) - 12) { if (F.state === 'ride') F.state = 'free'; F.knock(nx * (3 + h), nz * (3 + h), 1.8, 'wave'); } this.surge = undefined; } }
    if (this.phase === 'play') { if (M.mode === 'down') { this.phase = 'won'; this.phaseT = 0; this.score = this.result(); this.emit('won', 0, 0, 0, 1); } else if (M.mode === 'drill') { if (this.freeMode) { this.mechAt(-700); M.mode = 'walk'; } else { this.phase = 'lost'; this.phaseT = 0; this.score = this.result(); this.emit('lost', 0, 0, 0, 1); } } }
    if (this.phase === 'won') this.ending(dt); if (this.phase === 'lost') this.losing(dt);
  }
  puffDir(p) { return Math.sign((pathZ(p.x) - p.z)) || 1; }
  // 失敗：水源頭被鑽穿，水從鑽桿那裡開始往外退，稻子一圈一圈枯掉
  losing(dt) { const cl = this.cl, P = this.mech.pelvis, t = this.phaseT - 8.2; if (!this._gu && this.phaseT > 6.4) { this._gu = true; this.emit('gush', P.x, L.groundHeight(P.x, P.z), P.z, 1); } if (t < 0 || t > 26) return; if ((this._lt = (this._lt || 0) - dt) > 0) return; this._lt = .2; const R = 8 + t * 17; cl.free = true; for (const g of cl.gates) g.target = 0; cl.stamp(P.x, P.z, R, (k, q) => { const a = Math.min(1, q * R / 60); if (cl.kind[k] === 1) { cl.health[k] = Math.min(cl.health[k], cl.health[k] + (.10 - cl.health[k]) * .10 * a); const p = cl.paddy[k]; if (p >= 0) cl.water[p] *= 1 - .012 * a; } }); }
  // 結局：季節在倒下的機身上流轉
  ending(dt) { const cl = this.cl; cl.free = true; const i = Math.floor(this.phaseT / 9); if (i !== this._ei) { this._ei = i; const seq = [SPRING, SUMMER, AUTUMN, WINTER]; cl.turn(i % 2, seq[i % 4]); cl.overT = [false, false]; const M = this.mech; this.dragTo(M.com.x + (i % 2 ? -230 : 230), 0); }
    // 農夫回到田裡，走幾步、彎腰插秧，再走幾步
    const p = this.plant, F = this.farmer; if (p) { const c = (this.phaseT - p.t) % 3.4, back = Math.floor((this.phaseT - p.t) / 34) % 2 ? -1 : 1, go = c < 1.1 ? .55 * back : 0; F.plant = c > 1.25 && c < 3.2; if (!F.plant && c >= 1.1) F.plant = false; this.endIn = { mx: p.dx * go, mz: p.dz * go, run: false, jump: false, act: false }; } }
  result() { return { rice: this.cl.ricePct(), time: this.t, strikes: this.mech.strikes, causes: Object.keys(this.mech.learned).concat(this.mech.lastCause || []), seasons: this.stats.seasons }; }
}
