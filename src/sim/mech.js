// 機甲的平衡模型：線性倒單擺＋發散分量（DCM）回授。所有失衡都由外力、陷腳、打滑把質心推出支撐範圍算出來。
import * as L from './layout.js';
import { clamp, lerp, smooth, damp, rng, vnoise } from './rng.js';
export const G = 9.81, HC = 55, OM = Math.sqrt(G / HC), MASS = 8.2e6;
export const FOOT = { len: 14, wid: 9 }, STEP = 33, HALF = 7.6, T_DS = 1.65, T_SS = 3.85, T = T_DS + T_SS;
export const CAUSES = ['mud', 'lock', 'slip', 'melt', 'crust', 'wind', 'vine', 'smoke', 'scour', 'bolt', 'canal'];
export const CNAME = { mud: '深泥', lock: '結冰', slip: '冰滑', melt: '融冰', crust: '乾裂', wind: '颱風', vine: '藤索', smoke: '煙', scour: '洪水', bolt: '落雷', canal: '水圳' };
export const START_X = -985, GOAL_X = 700;
// 一路上要停下來試鑽三次；那時兩腳釘在原地，最容易被泥、冰、藤和風逮到
export const SURVEY = [-455, -70, 300], PROBE = 24;
const GREEN = [1.6, 1.4, 1.35]; // 還沒吃過虧的時候反應慢；倒過之後難的是「學會防同一招」和 GUARDED，這裡不必再壓太低
export const GUARDED = 30; // 剛爬起來會壓低身子、繃緊全身這麼多秒，這時推它沒用；趁這段時間回電、布置下一招
const rot = (hx, hz, f, l) => [hx * f - hz * l, hz * f + hx * l]; // 局部（前、右）→ 世界；右＝(-hz,hx)
export function pathZ(x) { // 谷口從北側山稜後面繞進來，之後大致沿山谷中線
  const inlet = Math.exp(-Math.max(0, x + 985) / 62); return L.cV(x) * smooth(-820, -640, x) - 150 * inlet - 4 + 5 * Math.sin(x * .011);
}
export class Mech {
  constructor(world, seed) {
    this.w = world; this.rand = rng(seed ^ 0x51ab); this.off = 0; this.offV = 0;
    const x = START_X, z = pathZ(x), h = this.heading(x);
    this.feet = [0, 1].map(i => { const s = i ? 1 : -1, [dx, dz] = rot(Math.cos(h), Math.sin(h), 0, s * HALF); return this.mkFoot(i, x + dx, z + dz, h); });
    this.com = { x, z, vx: 0, vz: 0 }; this.xi = { x, z }; this.cop = { x, z };
    this.st = 0; this.sw = 1; this.t = 0; this.steps = 0; this.mode = 'walk'; this.modeT = 0; this.strikes = 0; this.learned = {}; this.cause = {}; this.recent = [];
    this.err = { x: 0, z: 0, m: 0 }; this.inst = 0; this.Fest = { x: 0, z: 0 }; this.F = { x: 0, z: 0 }; this.lean = { p: 0, r: 0, vp: 0, vr: 0 }; this.yaw = h; this.yawV = 0;
    this.drop = 0; this.dropV = 0; this.pelvis = { x, y: 0, z }; this.hipH = 50; this.fall = { th: 0, w: 0, dx: 1, dz: 0 }; this.reboot = 0; this.stall = 0; this.confuse = 0; this.gyro = 1; this.dist = 0;
    this.target = this.plan(1, null); this.stepT = T; this.lift0 = { x: this.feet[1].x, z: this.feet[1].z, y: this.feet[1].y }; this.slipSum = 0; this.wobbleT = -9; this.brace = 0;
    this.t = .01; this.survey = 0; this.probeT = -1; this.probeK = 0;
  }
  mkFoot(i, x, z, yaw) { const y = L.groundHeight(x, z); return { i, x, y, z, yaw, pitch: 0, roll: 0, planted: true, sink: .3, sinkV: 0, lock: 0, slipX: 0, slipZ: 0, tPlant: 0, g: y, frzMax: 0, melted: false, load: .5, ice: 0, comp: 0, crustT: 0 }; }
  heading(x) { return Math.atan2(pathZ(x + 6) - pathZ(x - 6), 12); }
  k(c) { return this.learned[c] ? .22 : 1; }
  // 腳正被冰咬住時，風和雷的帳有一份算在「凍住」頭上：站得開就不會倒
  hit(c, m) { m = Math.abs(m); this.cause[c] = (this.cause[c] || 0) + m; if (this.iced > .3 && (c === 'wind' || c === 'bolt' || c === 'melt')) this.cause.lock = (this.cause.lock || 0) + m * 1.3 * this.iced; }
  guard() { return Math.min(1, (this.grace || 0) / 3); } // 剛爬起來還繃著：1 → 0
  green() { return GREEN[this.strikes] ?? 1; }
  push(c, dx, dz) { const k = this.k(c) * (1 - .75 * this.guard()) * this.green(); dx *= k; dz *= k; this.xi.x += dx; this.xi.z += dz; this.hit(c, Math.hypot(dx, dz)); }
  // 下一個落腳點：沿路徑前進一步，避開水圳；學會之後會挑硬的地方踩
  plan(sw, from) {
    const other = this.feet[1 - sw], h0 = this.heading(other.x), s = sw ? 1 : -1;
    let cx = other.x - rot(Math.cos(h0), Math.sin(h0), 0, -s * HALF)[0]; const stepL = STEP * (this.short || 1);
    // 沿路徑找前方 stepL 的點
    let x = cx, left = stepL; const cz0 = other.z - rot(Math.cos(h0), Math.sin(h0), 0, -s * HALF)[1]; let px = x, pz = cz0; const lat = cz0 - pathZ(cx);
    this.off = lat; const back = clamp(-lat, -7, 7) * (this.confuse > .3 ? 0 : 1);
    while (left > 0) { const nx = px + 2 * Math.cos(this.heading(px)), nz = pathZ(nx) + lat + back * (1 - left / stepL); left -= Math.hypot(nx - px, nz - pz); px = nx; pz = nz; }
    const h = this.heading(px), wid = HALF * (this.learned.wind || this.learned.vine ? 1.18 : 1), [ox, oz] = rot(Math.cos(h), Math.sin(h), 0, s * wid); let tx = px + ox, tz = pz + oz;
    if (this.confuse > .05) tz += this.confuse * (this.drift || 1) * 15;
    else {
      // 感測器正常：檢查腳掌底下有沒有水圳，有就挪開；學會怕泥後再比較承載
      let best = 1e9, bt = null; const wary = this.learned.mud || this.learned.crust || this.learned.scour;
      for (const df of [0, -4, 4, -8]) for (const dl of [0, 3.5 * s, 7 * s, 10 * s, -3 * s]) { const [ax, az] = rot(Math.cos(h), Math.sin(h), df, dl); const c = Math.abs(df) * .25 + Math.abs(dl) * .3 + this.footCost(tx + ax, tz + az, h, wary); if (c < best) { best = c; bt = [tx + ax, tz + az]; } }
      if (bt) [tx, tz] = bt;
    }
    return { x: tx, z: tz, yaw: h };
  }
  footCost(x, z, h, wary) { let c = 0; for (const [f, l] of [[0, 0], [6, 4.4], [6, -4.4], [-6, 4.4], [-6, -4.4], [0, 2.2], [0, -2.2], [0, 4.4], [0, -4.4]]) { const [a, b] = rot(Math.cos(h), Math.sin(h), f, l), s = this.w.cl.soil(x + a, z + b, this._s || (this._s = {})); if (s.canal) c += 45; if (wary) c += Math.max(0, s.sink - 1) * 3; } return c; }
  // 腳掌平均土況
  footSoil(x, z, yaw) {
    const o = { sink: 0, under: 0, ice: 0, frz: 0, crust: 0, moist: 0, water: 0, flow: 0, mudT: 0, canal: 0, smoke: 0, T: 0, tiltL: 0 }, s = this._s || (this._s = {}); let n = 0;
    for (const f of [-5, 0, 5]) for (const l of [-4, -2, 0, 2, 4]) { const [a, b] = rot(Math.cos(yaw), Math.sin(yaw), f, l); this.w.cl.soil(x + a, z + b, s); for (const k of ['sink', 'under', 'ice', 'frz', 'crust', 'moist', 'water', 'flow', 'mudT', 'smoke', 'T']) o[k] += s[k]; if (s.canal) { o.canal++; o.tiltL += l; } n++; }
    for (const k of ['sink', 'under', 'ice', 'frz', 'crust', 'moist', 'water', 'flow', 'mudT', 'smoke', 'T', 'canal']) o[k] /= n; return o;
  }
  // 參考壓力中心：未來時間 s 時的位置（雙腳支撐時由後腳移到前腳）
  pref(s, o) {
    const a = this.feet[this.st], b = this.feet[this.sw]; let t = this.t + s; const mx0 = (a.x + b.x) / 2, mz0 = (a.z + b.z) / 2, sk = this.stand || 0;
    if (this.mode !== 'walk') { o[0] = mx0; o[1] = mz0; return o; }
    // this.st 是支撐腳；t<T_DS 時由 sw 的舊位置移到 st
    const L0 = this.lift0; let p0x = L0.x, p0z = L0.z, p1x = a.x, p1z = a.z, n = this.target, T1 = this.stepT;
    if (t > T1) { p0x = a.x; p0z = a.z; p1x = n.x; p1z = n.z; t -= T1; let sg = this.sw ? -1 : 1, dx = Math.cos(n.yaw), dz = Math.sin(n.yaw); let mx = n.x, mz = n.z; let g = 0; while (t > T && g++ < 4) { t -= T; p0x = p1x; p0z = p1z; const [ax, az] = rot(dx, dz, STEP, sg * 2 * HALF); mx += ax; mz += az; p1x = mx; p1z = mz; sg = -sg; } }
    const q = smooth(0, T_DS, t); o[0] = lerp(lerp(p0x, p1x, q), mx0, sk); o[1] = lerp(lerp(p0z, p1z, q), mz0, sk); return o;
  }
  xiRef(o) { let x = 0, z = 0, wsum = 0; const ds = .16, q = this._q || (this._q = [0, 0]); for (let s = ds / 2; s < 14; s += ds) { const w = Math.exp(-OM * s); this.pref(s, q); x += q[0] * w; z += q[1] * w; wsum += w; } o.x = x / wsum; o.z = z / wsum; return o; }
  // 支撐多邊形：著地腳掌角點的凸包；回傳把 p 夾進去後的點與超出距離
  polygon() {
    const pts = []; for (const f of this.feet) if (f.planted) { const q = f.grip ?? 1, l = FOOT.len / 2 * q, w = FOOT.wid / 2 * q * (this.learned.wind ? 1.12 : 1); for (const [a, b] of [[l, w], [l, -w], [-l, -w], [-l, w]]) { const [x, z] = rot(Math.cos(f.yaw), Math.sin(f.yaw), a, b); pts.push([f.x + x, f.z + z]); } }
    return hull(pts);
  }
  step(dt) {
    const W = this.w, cl = W.cl; this.modeT += dt; this.age = (this.age || 0) + dt;
    for (const k in this.cause) this.cause[k] *= Math.exp(-dt / 9);
    if (this.mode === 'down' || this.mode === 'drill') { this.pose(dt); return; }
    if (this.mode === 'stumble') { this.stumble(dt); this.pose(dt); return; }
    if (this.mode === 'fall') { this.falling(dt); this.pose(dt); return; }
    const st = this.feet[this.st], sw = this.feet[this.sw];
    // 外力：側風
    const wind = cl.windAt(this.com.x, this.com.z, this._w || (this._w = {})), qf = 3.05e-4 * wind.v * (this.learned.wind ? .62 : 1) * (.6 + .4 * this.green()); const lk = this.feet.some(f => f.planted && f.wasLocked && f.lockIce > .01); const air = cl.T[Math.max(0, cl.idx(this.com.x, this.com.z))]; this.iced = damp(this.iced || 0, lk ? this.k('lock') * smooth(-6, 4, air) : 0, lk ? .5 : 3, dt); const fix = (1 + .9 * this.iced) * (1 - .6 * this.guard()); // 天冷時冰把它撐住；一回暖，冰裂了一半，站不穩又跨不出那一步，風全由上半身吃下
    const Fx = wind.x * qf * fix, Fz = wind.z * qf * fix; // m/s²
    const tau = 2.6; this.Fest.x = damp(this.Fest.x, clamp(Fx, -.62, .62), tau, dt); this.Fest.z = damp(this.Fest.z, clamp(Fz, -.62, .62), tau, dt); this.F.x = Fx; this.F.z = Fz; this.windV = wind.v;
    // 煙：遮感測器
    const sm = cl.idx(this.com.x + 14, this.com.z) >= 0 ? this.smokeAt(this.com.x + 14, this.com.z) : 0; if (sm > .25 && this.confuse < .1) this.drift = (L.placeAt(this.com.x, this.com.z).v < 0 ? -1 : 1) * 1; this.confuse = damp(this.confuse, sm > .12 ? (this.learned.smoke ? .15 : 1) : 0, sm > .12 ? 1.2 : 6, dt); this.lost = this.confuse > .4 ? (this.lost || 0) + dt : 0;
    // 落雷
    if (this.reboot > 0) { this.reboot -= dt; if (this.reboot <= 0) W.emit('online', this.com.x, 60, this.com.z, 1); }
    // 步態時鐘：腳拔不起來就停住，但質心照樣往前
    if (this.probeT < 0) { while (this.survey < 3 && this.com.x > SURVEY[this.survey] + 60) this.survey++; if (this.survey < 3 && this.com.x > SURVEY[this.survey] && sw.planted && this.t > .4 && this.t < T_DS * .75 && this.err.m < 3 && !(this.stand > .1)) { this.probeT = 0; this.survey++; W.emit('probe', this.com.x, L.groundHeight(this.com.x, this.com.z), this.com.z, 1); } }
    else if ((this.probeT += dt) > PROBE) { this.probeT = -1; W.emit('probed', this.com.x, 30, this.com.z, 1); } const probing = this.probeT >= 0; if (probing) this.ease = 6; else if (this.ease > 0) { this.ease -= dt; if (!sw.planted || (this.err.m < 1.5 && this.stand < .05)) this.ease = 0; }
    this.hold = false; let speed = 1; const e0 = this.err.m; if (this.reboot > 0) speed = 0; const cold = cl.T[Math.max(0, cl.idx(this.com.x, this.com.z))] || 16; this.cold = damp(this.cold ?? 0, cold < 0 ? 1 : 0, 4, dt); speed *= 1 - .14 * this.cold;
    // 冰鎖在重心剛要移過去時就感覺得到：停下來站穩、用力扯
    const locked = !probing && sw.planted && (sw.lockIce || 0) * this.k('lock') > .035 && this.t > .35 && this.t < T_DS;
    this.stand = damp(this.stand || 0, locked || probing ? 1 : 0, locked || probing ? .8 : this.ease > 0 ? 2 : 1.3, dt); if (this.stand < .001) this.stand = 0; if (!locked && this.stand > .05) speed *= 1 - .8 * this.stand; if (probing) speed = 0; else if (this.ease > 0 && sw.planted) speed *= clamp(1.2 - this.err.m / 5, .04, 1);
    if (locked || (this.t < T_DS && this.t + dt * speed >= T_DS)) { // 該離地了：先算泥的吸力與冰鎖
      const s = this.footSoil(sw.x, sw.z, sw.yaw);
      const suck = Math.max(0, sw.sink - 1.6) * (.45 + s.mudT) * (1 - s.frz) * this.k('mud'); sw.stuck = sw.stuck ?? suck * .95; sw.lock = Math.max(sw.lock, 0);
      if (locked) { // 冰鎖：拉扯，直到冰融或被扯斷
        this.hold = true; if (!sw.wasLocked) { sw.wasLocked = true; sw.lockT = 0; W.emit('lock', sw.x, sw.y, sw.z, 1); const h = this.yaw; this.push('lock', Math.cos(h) * 1.6, Math.sin(h) * 1.6); }
        sw.lockT += dt; this.lockSum = (this.lockSum || 0) + dt; if (this.lockSum > 26 && !this.learned.lock) { this.learned.lock = true; W.emit('learn', this.com.x, 60, this.com.z, 1, { cause: 'lock' }); } sw.lockIce -= dt * (.006 + .0035 * sw.lockT / 4); if (Math.floor(sw.lockT / 2.6) !== Math.floor((sw.lockT - dt) / 2.6)) { W.emit('strain', sw.x, sw.y, sw.z, 1); this.push('lock', (this.rand() - .5) * 1.4 + Math.cos(this.yaw) * .9, (this.rand() - .5) * 1.8 + Math.sin(this.yaw) * .9); }
      } else if (sw.stuck > 0) { this.hold = true; if (!sw.suckT) { sw.suckT = 0; if (suck > .3) W.emit('suck', sw.x, sw.y, sw.z, suck); } sw.suckT += dt; sw.stuck -= dt; const f = suck * .8 * dt; this.push('mud', -Math.cos(sw.yaw) * f * .3, -Math.sin(sw.yaw) * f * .3); const sd = this.sw ? 1 : -1, [a, b] = rot(Math.cos(sw.yaw), Math.sin(sw.yaw), 0, sd * f * .95); this.push('mud', a, b); }
    }
    if (this.hang > 0) { this.hang -= dt; speed *= .06; } if (!sw.planted) speed = this.spd = damp(this.spd ?? speed, speed, .16, dt); else this.spd = speed; if (!this.hold) this.t += dt * speed * (this.stepT < T ? T / this.stepT : 1); else this.stall += dt;
    // 雙腳支撐結束 → 擺動腿離地
    if (this.t >= T_DS && sw.planted) { sw.planted = false; sw.suckT = 0; W.emit('lift', sw.x, sw.g, sw.z, sw.sink); this.lift0 = { x: sw.x, z: sw.z, y: sw.y }; sw.stuck = undefined; sw.wasLocked = false; sw.lockIce = 0; sw.liftSink = sw.sink; sw.tripped = false; this.liftP = sw.pitch; }
    this.xiRef(this._r || (this._r = {})); const r = this._r;
    let ex = this.xi.x - r.x, ez = this.xi.z - r.z; this.err.x = ex; this.err.z = ez; this.err.m = Math.hypot(ex, ez);
    // 落腳點修正：把誤差外推到落地那刻
    if (!sw.planted) {
      const rem = Math.max(0, this.stepT - this.t), g = Math.exp(OM * Math.min(rem, 1.6)), n = this.nominal || (this.nominal = { ...this.target }); if (rem > .5 && this.reboot <= 0) {
        const h = n.yaw, ef = (ex * Math.cos(h) + ez * Math.sin(h)) * g * .85, el = (-ex * Math.sin(h) + ez * Math.cos(h)) * g * .85, sd = this.sw ? 1 : -1; const [a, b] = rot(Math.cos(h), Math.sin(h), clamp(ef, -11, 7), clamp(el, sd > 0 ? -5 : -8, sd > 0 ? 8 : 5)); this.offX = damp(this.offX, a, .16, dt); this.offZ = damp(this.offZ, b, .16, dt); this.target.x = damp(this.target.x, n.x + this.offX, .36, dt); this.target.z = damp(this.target.z, n.z + this.offZ, .36, dt); }
      this.swing(sw, dt);
    } else { this.nominal = null; this.offX = this.offZ = 0; }
    // 控制律：踝策略（壓力中心）＋髖策略（軀幹甩動）
    const K = this.reboot > 0 ? 0 : 1 + .55 / OM; const q = this.pref(0, this._q2 || (this._q2 = [0, 0]));
    let px = q[0] + K * ex + (this.reboot > 0 ? 0 : this.Fest.x / (OM * OM)), pz = q[1] + K * ez + (this.reboot > 0 ? 0 : this.Fest.z / (OM * OM));
    const poly = this.poly = this.polygon(), c = clampTo(poly, px, pz); const rx = px - c[0], rz = pz - c[1]; this.grace = Math.max(0, (this.grace || 0) - dt); const hipMax = this.reboot > 0 ? 0 : 1.7 + Math.min(5, this.grace), rm = Math.hypot(rx, rz), hs = rm > 0 ? Math.min(1, hipMax / rm) : 0; const hx = rx * hs, hz = rz * hs; this.cop.x = c[0]; this.cop.z = c[1]; this.hip = { x: hx, z: hz };
    const dxi = OM * (this.xi.x - c[0] - hx) + Fx / OM, dzi = OM * (this.xi.z - c[1] - hz) + Fz / OM; const wm = Math.hypot(Fx, Fz) * dt / OM; if (wind.v > 18) this.hit('wind', wm * .55 * this.k('wind'));
    this.xi.x += dxi * dt; this.xi.z += dzi * dt; const vx = OM * (this.xi.x - this.com.x), vz = OM * (this.xi.z - this.com.z); this.com.vx = vx; this.com.vz = vz; this.com.x += vx * dt; this.com.z += vz * dt; this.dist += Math.hypot(vx, vz) * dt;
    for (const f of this.feet) if (f.planted) this.ground(f, dt);
    if (!sw.planted && this.t >= this.stepT) this.touchdown(sw);
    // 失衡程度與傾倒判定：發散分量離支撐範圍多遠、下一步接不接得住
    const o = clampTo(poly, this.xi.x, this.xi.z), out = Math.hypot(this.xi.x - o[0], this.xi.z - o[1]); const limit = 9.5, m = this.bad = lerp(this.err.m, out * 2.1 + 1.5, Math.max(this.stand, smooth(0, 1.5, this.ease || 0)));
    this.inst = damp(this.inst, clamp(m / limit), .18, dt);
    if (this.inst > .5 && this.age - this.wobbleT > 7) { this.wobbleT = this.age; W.emit('wobble', this.com.x, 60, this.com.z, this.inst); }
    if (m > limit) this.topple();
    if (this.lost > 3 && !this.learned.smoke) this.hit('smoke', dt * .8);
    if (this.com.x > GOAL_X && this.mode === 'walk' && sw.planted && this.t > T_DS * .3) { this.mode = 'drill'; this.modeT = 0; W.emit('drill', this.com.x, 0, this.com.z, 1); }
    this.pose(dt);
  }
  smokeAt(x, z) { let s = 0; for (const [a, b] of [[0, 0], [10, 0], [-10, 0], [0, 12], [0, -12]]) { const k = this.w.cl.idx(x + a, z + b); if (k >= 0) s = Math.max(s, this.w.cl.smoke[k]); } return s; }
  // 地面反應：陷落、結冰、融冰塌陷、結皮踩穿、沖刷
  ground(f, dt) {
    const s = this.footSoil(f.x, f.z, f.yaw), W = this.w; f.tPlant += dt; const other = this.feet[1 - f.i], load = other.planted ? .5 : 1; f.load = damp(f.load, load, .35, dt); f.ice = s.ice; f.water = s.water;
    let want = s.sink * (.75 + .25 * f.load) * (1 - .35 * (this.learned.mud ? 1 : 0));
    if (s.crust > .6 && s.under > 1.7 && !f.broke) { f.crustT += dt * f.load * (s.under - .5); if (f.crustT > 1.1 && (load === 1 || this.probeT > 5 + f.i * 3)) { f.broke = true; W.emit('crack', f.x, f.g, f.z, 1); } }
    if (f.broke) want = Math.max(want, s.under * 1.6 + 1.7);
    if (s.canal > .1) want = Math.max(want, 1.8 + 6.5 * s.canal); // 踩破水圳邊牆
    f.frzMax = Math.max(f.frzMax * Math.exp(-dt / 30), s.frz); if (f.frzMax > .75 && s.frz < .35 && !f.melted) { f.melted = true; W.emit('melt', f.x, f.g, f.z, 1); } if (f.melted) want = Math.max(want, s.under * 1.5 + .9);
    if (s.flow > .12) { f.scour = (f.scour || 0) + s.flow * dt * .5; want += f.scour; if (f.tPlant > .5) { const m = s.flow * dt * .7 * (1 + (f.scour || 0)); this.push('scour', -m * .9, m * (f.i ? .8 : -.8)); } } // 水往下游（西）掏空腳底
    const v0 = f.sink; if (want > f.sink) { const k = f.broke || f.melted ? 1.35 : .62; f.sink = Math.min(want, f.sink + (want - f.sink) * (1 - Math.exp(-dt / k))); } const ds = (f.sink - v0) / dt; f.sinkV = ds;
    // 單側突然下沉 → 往那一側傾
    const sd = f.i ? 1 : -1, c = f.melted ? 'melt' : f.broke ? 'crust' : s.canal > .1 ? (this.confuse > .15 ? 'smoke' : 'canal') : 'mud', gain = (f.broke ? 3.6 : f.melted ? 3.3 : s.canal > .1 ? 6 : .62); const base = f.melted || f.broke ? 0 : .95; if (ds > base) { const m = (ds - base) * dt * gain; const [a, b] = rot(Math.cos(f.yaw), Math.sin(f.yaw), m * .55, sd * m); const q = this.probeT >= 0 && (other.melted || other.broke) ? .35 : 1; this.push(c, a, b * q); }
    f.roll = damp(f.roll, clamp((s.tiltL || 0) * .012 + (f.scour || 0) * .05 * sd, -.22, .22), .8, dt); f.grip = 1 - .3 * clamp(s.canal * 1.5) - .22 * clamp((f.scour || 0)) - .12 * s.frz;
    // 腳泡在水裡時結冰：鎖住
    if (s.T < 0 && s.water > .02 && f.tPlant > .4 && (f.frz0 ?? 0) < .5 && !f.wasLocked) f.lockIce = Math.min(.16, (f.lockIce || 0) + dt * -s.T * .0011 * (1 + 3 * smooth(.08, .25, s.water)) * (this.learned.lock ? 0 : 1)); else if (s.T > 0) f.lockIce = Math.max(0, (f.lockIce || 0) - dt * s.T * .0016);
    // 打滑
    if (f.slipV > .02) { const m = f.slipV * dt; const [a, b] = rot(Math.cos(f.yaw), Math.sin(f.yaw), m * .8, m * .6 * sd); f.x += a; f.z += b; const [la, lb] = rot(Math.cos(f.yaw), Math.sin(f.yaw), -m * .62, sd * m * .5); this.push('slip', la, lb); f.slipV *= Math.exp(-dt / .75); f.slipped = true; }
    if (f.pitch < 0) { f.pw = (f.pw || .2) + 2.6 * dt; f.pitch += f.pw * dt; if (f.pitch >= 0) { f.pitch = 0; f.pw = 0; this.slap(f, s); } }
    else { const off = this.mode === 'walk' && f.i === this.sw && !(f.wasLocked && this.hold) ? .40 * smooth(T_DS * .34, T_DS, this.t) * (f.suckT > 0 ? .30 + .70 * Math.pow(Math.abs(Math.sin(f.suckT * 2.3 + 1.2)), .6) : 1) : 0; f.pitch = damp(f.pitch, off, f.suckT > 0 ? .16 : .10, dt); }
    f.g = L.groundHeight(f.x, f.z); f.y = f.g - f.sink + (f.lift || 0); f.lift = Math.max(0, (f.lift || 0) - dt * 3);
    f.comp = damp(f.comp, f.load, .3, dt);
  }
  swing(f, dt) {
    const s = clamp((this.t - T_DS) / (this.stepT - T_DS)), a = this.lift0, n = this.target; const W = this.w;
    // 離地先垂直拔起，再往前擺，最後加速踩下
    const h = s < .05 ? 0 : (s - .05) / .90, q = h >= 1 ? 1 : h * h * (3 - 2 * h), px = f.x, pz = f.z, py = f.y; f.x = lerp(a.x, n.x, q); f.z = lerp(a.z, n.z, q); f.yaw = lerp(f.yaw, n.yaw, dt * 1.5);
    const clear = (this.learned.vine || this.learned.mud ? 13.5 : 8.8), pk = .44, up = s < pk ? smooth(0, pk, s) : 1 - Math.pow((s - pk) / (1 - pk), 2.05), g1 = f.gs = s < .02 ? L.groundHeight(n.x, n.z) : damp(f.gs ?? 0, L.groundHeight(n.x, n.z), .12, dt); f.y = lerp(a.y, g1, smooth(.05, .5, s)) + up * clear; f.g = g1;
    f.pitch = s < .22 ? lerp(this.liftP ?? .4, .50, smooth(0, .22, s)) : lerp(.50, -.17, smooth(.22, .84, s)); f.roll = damp(f.roll, 0, .4, dt); f.vx = (f.x - px) / dt; f.vz = (f.z - pz) / dt; f.vy = (f.y - py) / dt;
    if (!f.tripped) for (const v of W.ropes) if (v.grow >= .98 && !v.cut && cross(px, pz, f.x, f.z, v.ax, v.az, v.bx, v.bz, 5.5)) { if (f.y - g1 > 9.6) continue; f.tripped = true; v.cut = true; v.cutT = W.t; const st = 2.2 + 5.6 * v.stiff; this.push('vine', Math.cos(f.yaw) * st, Math.sin(f.yaw) * st + (f.i ? 1 : -1) * st * .45); if (!this.learned.vine) this.hang = .5 + .6 * v.stiff; W.emit('snag', f.x, f.y, f.z, v.stiff); }
  }
  touchdown(f) {
    // 被煙遮住時看不到落腳處，瞎走越久踩得越偏：上身往走偏的那一側甩
    if (this.confuse > .5 && this.lost > 1.5) { const m = 2.6 + .8 * this.lost; this.push('smoke', -m * .35, m * (this.drift || 1)); }
    const W = this.w; f.planted = true; f.tPlant = 0; f.x = this.target.x; f.z = this.target.z; f.yaw = this.target.yaw; f.g = L.groundHeight(f.x, f.z); f.sink = .12; f.y = f.g - .12; f.crustT = 0; f.broke = false; f.melted = false; f.frzMax = 0; f.scour = 0; f.slipped = false; f.lockIce = 0; f.wasLocked = false; f.pitch = Math.min(f.pitch, -.12); f.pw = .25;
    const s = this.footSoil(f.x, f.z, f.yaw); f.frzMax = s.frz; f.frz0 = s.frz; const icy = s.frz > .5 && s.ice > .02 ? 1 : 0; f.slipV = icy ? (3.6 + 40 * Math.min(.1, s.ice)) * this.k('slip') : 0; if (icy && f.slipV > 1.5) W.emit('slip', f.x, f.g, f.z, 1);
    this.st = f.i; this.sw = 1 - f.i; this.t = 0; this.steps++; this.imp = (this.imp || 0) + 1.3; const o = this.feet[this.sw]; this.lift0 = { x: o.x, z: o.z, y: o.y }; this.target = this.plan(this.sw); this.nominal = null; this.stepT = T;
    W.emit('step', f.x, f.g, f.z, 1, { water: s.water, sink: s.sink, frz: s.frz, snow: this.snowAt(f), yaw: f.yaw, dry: s.crust, foot: f.i }); W.footprint(f);
  }
  // 腳掌整片拍下：真正的重量在這一刻才壓上去，力道再往上傳到骨盆、軀幹、桅杆
  slap(f, s) { this.imp = (this.imp || 0) + 6.6 + s.sink * .7; this.strikeT = this.age; this.lean.vp += .055; this.lean.vr += (f.i ? 1 : -1) * .035; this.w.emit('slap', f.x, f.g, f.z, 1, { water: s.water, sink: s.sink, frz: s.frz, snow: this.snowAt(f), yaw: f.yaw, dry: s.crust, foot: f.i }); }
  snowAt(f) { const k = this.w.cl.idx(f.x, f.z); return k < 0 ? 0 : this.w.cl.snow[k]; }
  // 雷從船體走腿下去：腳泡在深水裡才導得走，整臺斷電；田水淺只會閃一下
  bolt() { if (this.mode !== 'walk') return; const k = this.k('bolt'), wet = smooth(.09, .2, Math.max(...this.feet.map(f => f.planted ? f.water || 0 : 0))), g = 1 - .85 * this.guard(); this.reboot = Math.max(this.reboot, (.7 + 2 * wet) * (k < 1 ? .35 : 1) * g); this.hit('bolt', (1 + 4 * wet) * k * g); const a = this.rand() * 6.28; this.push('bolt', Math.cos(a) * 1.2 + Math.cos(this.yaw) * 1, Math.sin(a) * 1.8); }
  topple() {
    const m = this.err.m || 1, c = Object.entries(this.cause).sort((a, b) => b[1] - a[1]).filter(([k]) => !this.learned[k]); const all = Object.entries(this.cause).sort((a, b) => b[1] - a[1]); const top = c.length ? c[0][0] : all.length ? all[0][0] : 'wind'; const second = c.length > 1 && c[1][1] > c[0][1] * .5 ? c[1][0] : null;
    const f = this.fall; f.dx = this.err.x / m; f.dz = this.err.z / m; const h = this.yaw; f.fw = f.dx * Math.cos(h) + f.dz * Math.sin(h); f.lt = -f.dx * Math.sin(h) + f.dz * Math.cos(h); f.th = .03; f.w = .1; f.ox = this.pelvis.x; f.oy = this.pelvis.y; f.oz = this.pelvis.z; f.hit = false; f.hand = false; f.phase = 0; f.gs = L.groundHeight(f.ox, f.oz); const v = this.pv || { x: 0, y: 0, z: 0 }, o = this.mode === 'walk' ? .1 * 46 : 0; f.v = { x: v.x - f.dx * o * .7, y: v.y, z: v.z - f.dz * o * .7 };
    this.strikes++; this.probeT = -1; this.ease = 0; this.learnNow = [top, second].filter(Boolean); this.lastCause = top; (this.hist ||= []).push(top); this.modeT = 0; const last = this.strikes >= 3 && !this.w.freeMode; this.mode = last ? 'fall' : 'stumble'; for (const g of this.feet) { if (!g.planted) { g.planted = true; const gh = L.groundHeight(g.x, g.z); g.lift = Math.max(0, g.y - gh); g.sink = Math.max(0, gh - g.y); g.tPlant = 0; g.fly = g.lift > .3; } else g.fly = false; }
    this.w.emit(last ? 'topple' : 'stumble', this.com.x, 50, this.com.z, 1, { cause: top, second, dx: f.dx, dz: f.dz });
  }
  // 前兩次：倒向一側，船體順著腿滑下去、推土臂撐住 → 站起來並學會
  stumble(dt) {
    const f = this.fall, t = this.modeT, W = this.w; for (const g of this.feet) { this.carry(g, dt); if (this.fall.hit && t - this.fall.hitT > 12) g.sink = damp(g.sink, Math.min(g.sink, 1.1), 1.6, dt); else if (g.sink < 2.2) g.sink = Math.min(g.sink + dt * .4, 2.2); g.pitch = damp(g.pitch, 0, .3, dt); }
    if (!f.hit) { f.w += (.42 * Math.sin(f.th + .12)) * dt; f.th += f.w * dt; if (f.th > .36) { f.hit = true; f.hitT = t; W.emit('knee', this.com.x + f.dx * 16, L.groundHeight(this.com.x + f.dx * 16, this.com.z + f.dz * 16), this.com.z + f.dz * 16, 1, { yaw: this.yaw }); f.w *= .3; W.crush(this.com.x + f.dx * 18, this.com.z + f.dz * 18, 13); } }
    else { const u = t - f.hitT; if (u < 12) { const up = smooth(2.8, 5.0, u) * (1 - smooth(5.3, 6.0, u)), hv = smooth(7.6, 10, u) * .05; const kk = smooth(5.1, 5.7, u) * (1 - smooth(6.4, 7.6, u)); f.w += (-(f.th - .39 + .15 * up + hv) * (9 + 9 * kk) - f.w * (3.6 + 2 * kk)) * dt; f.th += f.w * dt; if (u >= 5.85 && u - dt < 5.85) { const x = this.com.x + f.dx * 16, z = this.com.z + f.dz * 16; W.emit('knee', x, L.groundHeight(x, z), z, .7, { yaw: this.yaw, again: 1 }); W.crush(x, z, 11); } /* 先撐一次，沒撐住又砸回去 */ if (Math.floor(u / 1.7) !== Math.floor((u - dt) / 1.7)) { W.emit('strain', this.com.x, 40, this.com.z, 1); f.w += .05; } } else { f.w += (-f.th * 1.0 - f.w * 2.0) * dt; f.th += f.w * dt; if (u > 18.5) this.recover(); } }
    this.brace = damp(this.brace, f.hit && t - f.hitT > 12.2 ? 0 : 1, f.hit ? 1.1 : .55, dt); this.inst = damp(this.inst, f.hit && t - f.hitT > 12 ? .1 : 1, .5, dt);
  }
  // 失去平衡時還在空中的腳：帶著原來的速度往前甩、往下掉，砸到地才停
  carry(g, dt) {
    if (g.fly) { const q = Math.exp(-dt / .3); g.x += g.vx * dt; g.z += g.vz * dt; g.vx *= q; g.vz *= q; g.vy -= 16 * dt; g.y += g.vy * dt; g.g = L.groundHeight(g.x, g.z); if (g.y <= g.g - g.sink) { g.fly = false; g.y = g.g - g.sink; const s = this.footSoil(g.x, g.z, g.yaw); g.sink = Math.max(g.sink, .12); this.slap(g, s); this.w.footprint(g); } g.lift = Math.max(0, g.y - g.g + g.sink); return; }
    g.g = L.groundHeight(g.x, g.z); g.lift = 0; g.y = g.g - g.sink;
  }
  recover() {
    for (const c of this.learnNow) if (!this.learned[c]) { this.learned[c] = true; this.w.emit('learn', this.com.x, 60, this.com.z, 1, { cause: c }); }
    this.mode = 'walk'; this.modeT = 0; this.brace = 0; const [a, b] = this.feet, back = (b.x - a.x) * Math.cos(this.yaw) + (b.z - a.z) * Math.sin(this.yaw) > 0 ? 0 : 1; this.sw = back; this.st = 1 - back; this.t = 0; const o = this.feet[back]; o.lockIce = 0; o.stuck = undefined;  this.lift0 = { x: o.x, z: o.z, y: o.y }; this.target = this.plan(back); this.nominal = null; this.stepT = T; this.fall.th = 0;
    this.cause = {}; this.stand = 1; this.grace = GUARDED; const w0 = this.w.cl.windAt(this.com.x, this.com.z, {}), q0 = 3.05e-4 * w0.v * (this.learned.wind ? .62 : 1); this.Fest = { x: clamp(w0.x * q0, -.62, .62), z: clamp(w0.z * q0, -.62, .62) }; this.xiRef(this._r = {}); this.xi.x = this._r.x; this.xi.z = this._r.z; this.com.x = this.xi.x; this.com.z = this.xi.z; for (const f of this.feet) { f.scour = 0; f.melted = false; f.broke = false; }
    this.blend = 1; this.blendFrom = { ...this.pelvis };
  }
  // 第三次：真的倒下。以支撐邊緣為支點的倒單擺，臂架去撐、撐不住
  falling(dt) {
    const f = this.fall, W = this.w, t = this.modeT; for (const g of this.feet) this.carry(g, dt);
    const cap = 1.43; if (f.crashT === undefined) { const hes = smooth(.0, 2.2, t); let acc = .3 * Math.sin(f.th + .05) * (.25 + .75 * hes); if (f.th > .62 && !f.hand) { f.hand = true; W.emit('brace', this.com.x + f.dx * 45, L.groundHeight(this.com.x + f.dx * 45, this.com.z + f.dz * 45), this.com.z + f.dz * 45, 1); f.w *= .38; } f.w += acc * dt; f.th += f.w * dt;
      if (f.th >= cap) { f.th = cap; const x = f.ox + f.dx * 48, z = f.oz + f.dz * 48; const gs = this.footSoil(x, z, this.yaw); W.emit('crash', x, L.groundHeight(x, z), z, 1, { dx: f.dx, dz: f.dz, water: gs.water, frz: gs.frz, dry: gs.crust }); f.crashT = t; f.w = -.05; for (let i = 0; i < 7; i++) W.crush(f.ox + f.dx * (10 + i * 11), f.oz + f.dz * (10 + i * 11), 15); } }
    else { f.w += (-(f.th - cap) * 9 - f.w * 3) * dt; f.th += f.w * dt; if (t - f.crashT > 9 && this.mode === 'fall') { this.mode = 'down'; this.modeT = 0; W.emit('silent', this.com.x, 0, this.com.z, 1); } }
    this.brace = f.th > 1.0 ? damp(this.brace, .35, .8, dt) : damp(this.brace, 1, .9, dt); this.inst = 1;
  }
  // 由平衡狀態推出看得見的姿勢：骨盆位置高度、軀幹慢半拍、液壓下沉
  pose(dt) {
    this.probeK = damp(this.probeK, this.probeT >= 0 && this.probeT < PROBE - 4 ? 1 : 0, 1.6, dt); if (this.probeK < .002) this.probeK = 0; if (this.probeK > .93 || (this.mode === 'drill' && this.modeT > 5.6)) { this.boreT = (this.boreT || 0) - dt; if (this.boreT <= 0) { this.boreT = .8; const W = this.w, x = this.pelvis.x, z = this.pelvis.z; W.crush(x, z, 6); W.emit('bore', x, L.groundHeight(x, z), z, this.mode === 'drill' ? 1.6 : 1, { water: this.w.cl.soil(x, z, this._bs || (this._bs = {})).water }); } }
    const [a, b] = this.feet, P = this.pelvis, f = this.fall; const gy = a.planted && b.planted ? (a.y + b.y) / 2 : this.feet[this.st].y * .8 + .2 * L.groundHeight(this.com.x, this.com.z);
    if (this.groundY === undefined) { this.groundY = gy; this.gyV = 0; } this.gyV += ((gy - this.groundY) * 7 - this.gyV * 5) * dt; this.groundY += this.gyV * dt; if (!(this.mode === 'stumble' || this.mode === 'fall' || this.mode === 'down')) { const h = this.mode === 'walk' ? Math.atan2(Math.sin((a.yaw + b.yaw) / 2), Math.cos((a.yaw + b.yaw) / 2)) : this.yaw; this.yaw = damp(this.yaw, h, 1.6, dt); }
    { const q = (this.imp || 0) * (1 - Math.exp(-dt / .16)); this.imp = (this.imp || 0) - q; this.dropV -= q; } this.dropV += (-this.drop * 7.6 - this.dropV * 2.0) * dt; this.drop += this.dropV * dt; // 液壓下沉：約 0.57 Hz、欠阻尼
    const c = Math.cos(this.yaw), s = Math.sin(this.yaw), L_ = this.lean; let tp, tr;
    if (this.mode === 'stumble' || this.mode === 'fall' || this.mode === 'down') {
      const th = f.th, H = 50; let k = Math.min(1, th / .39); const fin = this.mode !== 'stumble'; const hh = fin ? Math.max(9.5, H * Math.cos(Math.min(1.43, th)) + 4) : H - 20 * smooth(.02, .4, th); const out = fin ? (H - 4) * (Math.sin(th) - .03) : 15 * smooth(.03, .4, th); const g = f.gs = damp(f.gs, L.groundHeight(f.ox + f.dx * out, f.oz + f.dz * out), .3, dt);
      { const q = Math.exp(-dt / .45), v = f.v; f.ox += v.x * dt; f.oy += v.y * dt; f.oz += v.z * dt; v.x *= q; v.y *= q; v.z *= q; } P.x = f.ox + f.dx * out; P.z = f.oz + f.dz * out; P.y = lerp(f.oy, g + hh, smooth(.03, .25, th)) ; tp = th * (fin ? 1.02 : .85) * f.fw; tr = th * (fin ? 1.02 : .85) * f.lt; const rate = lerp(.9, fin ? .12 : .25, smooth(.03, .3, th)); L_.p = damp(L_.p, tp, rate, dt); L_.r = damp(L_.r, tr, rate, dt); this.com.x = P.x; this.com.z = P.z; return;
    }
    const ex = this.err.x, ez = this.err.z, fw = ex * c + ez * s, lt = -ex * s + ez * c, hx = this.hip ? this.hip.x : 0, hz = this.hip ? this.hip.z : 0, hf = hx * c + hz * s, hl = -hx * s + hz * c; const lat = -(this.com.x - this.cop.x) * s + (this.com.z - this.cop.z) * c;
    // 軀幹：誤差越大越歪；走路時往支撐腳反向補償；髖策略快速甩動
    tp = clamp(fw * .036 + .02 + hf * -.05 + (this.reboot > 0 ? .1 : 0), -.42, .42); tr = clamp(lt * .042 + hl * -.05 - lat * .004 + (this.Fest.z * c - this.Fest.x * s) * -.08, -.42, .42);
    if (this.probeT >= 0) { const calm = 1 - .64 * (this.stand || 0) * (1 - smooth(5, 10, this.probeT)); tp *= calm; tr *= calm; } // 停下來試鑽是它自己要停的：只像煞車那樣前傾幾度
    L_.vp += ((tp - L_.p) * 6.5 - L_.vp * 2.3) * dt; L_.vr += ((tr - L_.r) * 6.5 - L_.vr * 2.3) * dt; L_.p += L_.vp * dt; L_.r += L_.vr * dt;
    const px = this.com.x, pz = this.com.z; const leg = 48.1; let hip = 51.0 + (this.mode === 'walk' && this.t > T_DS ? .8 * Math.sin(Math.PI * clamp((this.t - T_DS) / (this.stepT - T_DS))) : 0); for (const f of this.feet) { if (!f.planted && this.t < T_DS + (this.stepT - T_DS) * .5) continue; const p = f.pitch, pv = p > 0 ? 6.5 : -6.5, o = pv * (1 - Math.cos(p)), r = Math.hypot(px - f.x - Math.cos(f.yaw) * o, pz - f.z - Math.sin(f.yaw) * o); hip = Math.min(hip, Math.sqrt(Math.max(400, leg * leg - r * r)) + 5.0 + pv * Math.sin(p) + (f.planted ? 0 : Math.max(0, f.y - f.g))); } hip += + (this.mode === 'drill' ? -14 * smooth(0, 7, this.modeT) : 0) - 8 * this.probeK - (this.learned.wind ? 4 : 0) - 4.5 * smooth(0, 4, this.grace || 0);
    { /* 上萬噸的船體：升降有加速度上限，往下不會比自由落體快，往上要靠千斤頂慢慢頂 */ const dh = hip - this.hipH, vt = Math.sign(dh) * Math.min(Math.abs(dh) * 2.6, Math.sqrt(Math.abs(dh) * 2 * (dh > 0 ? 6 : 10)), dh > 0 ? 4.6 : 9); this.hipV = this.hipV || 0; this.hipV += clamp((vt - this.hipV) * 8, -8.5, 13) * dt; } this.hipH += this.hipV * dt; let y = this.groundY + this.hipH + 1.2 + this.drop; let x = px, z = pz; if (this.blend > 0) { this.blend = Math.max(0, this.blend - dt / 3); const q = smooth(0, 1, this.blend); x = lerp(x, this.blendFrom.x, q); y = lerp(y, this.blendFrom.y, q); z = lerp(z, this.blendFrom.z, q); } this.pv = { x: (x - P.x) / dt, y: (y - P.y) / dt, z: (z - P.z) / dt }; P.x = x; P.y = y; P.z = z;
  }
}
function hull(p) { if (p.length < 3) return p; p.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const c = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), l = [], u = []; for (const q of p) { while (l.length > 1 && c(l[l.length - 2], l[l.length - 1], q) <= 0) l.pop(); l.push(q); } for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (u.length > 1 && c(u[u.length - 2], u[u.length - 1], q) <= 0) u.pop(); u.push(q); } l.pop(); u.pop(); return l.concat(u); }
export function clampTo(h, x, z) { let inside = true, best = 1e18, bx = x, bz = z; for (let i = 0; i < h.length; i++) { const a = h[i], b = h[(i + 1) % h.length], ex = b[0] - a[0], ez = b[1] - a[1]; if (ex * (z - a[1]) - ez * (x - a[0]) < 0) inside = false; const t = clamp(((x - a[0]) * ex + (z - a[1]) * ez) / (ex * ex + ez * ez || 1)), qx = a[0] + ex * t, qz = a[1] + ez * t, d = (qx - x) ** 2 + (qz - z) ** 2; if (d < best) { best = d; bx = qx; bz = qz; } } return inside ? [x, z] : [bx, bz]; }
function cross(ax, az, bx, bz, cx, cz, dx, dz, pad) { // 腳中心的移動線段與藤索的距離小於 pad
  const ex = dx - cx, ez = dz - cz, l2 = ex * ex + ez * ez || 1, t = ((bx - cx) * ex + (bz - cz) * ez) / l2; if (t < -.02 || t > 1.02) return false; const d1 = ((bx - cx) * ez - (bz - cz) * ex) / Math.sqrt(l2), d0 = ((ax - cx) * ez - (az - cz) * ex) / Math.sqrt(l2); return Math.abs(d1) < pad || d0 * d1 < 0; }
