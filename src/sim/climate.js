// 季節交界、氣候樁電力、風，以及每 5 m 一格的田況（溫度、冰、雪、含水、結皮、稻子）＋每塊田的水位
import * as L from './layout.js';
import { clamp, lerp, smooth, damp, hash2, fbm, vnoise } from './rng.js';
export const SPRING = 0, SUMMER = 1, AUTUMN = 2, WINTER = 3;
export const SNAMES = ['春', '夏', '秋', '冬'];
export const TEMP = [16, 31, 20, -9];
const RICE_H = [0.3, 0.92, 0.96, 0.13], GOLD = [0, 0.02, 1, 0.75];
export const GRID = { x0: -800, z0: -400, s: 5, nx: 320, nz: 160 };
export const BW = 22; // 交界寬
export const COST = { season: 16, drag: 0.045, rot: 4, over: 9, regen: 2.4 };

export class Climate {
  constructor(seed) {
    const n = GRID.nx * GRID.nz; this.n = n;
    for (const k of ['T', 'ice', 'snow', 'moist', 'crust', 'frz', 'rh', 'gold', 'health', 'w0', 'w1', 'w2', 'w3', 'smoke', 'flat']) this[k] = new Float32Array(n);
    this.paddy = new Int32Array(n); this.kind = new Uint8Array(n); this.rnd = new Float32Array(n);
    this.season = [SUMMER, SPRING]; this.old = [SUMMER, SPRING]; this.wr = [1e4, 1e4]; this.sw = [[0, 1, 0, 0], [1, 0, 0, 0]]; this.dT = 15; this.over = [0, 0]; this.overT = [false, false];
    this.b = { x: -560, z: 0, a: 0, tx: -560, tz: 0, ta: 0 }; this.swept = 0;
    this.power = 100; this.storm = [0, 0]; this.gust = 0; this.t = 0; this.row = 0;
    this.water = new Float32Array(L.ROWS * L.COLS).fill(0.07); this.flow = new Float32Array(L.ROWS * L.COLS);
    this.turb = new Float32Array(L.ROWS * L.COLS);
    this.gates = []; this.gateOf = new Int16Array(L.ROWS * L.COLS).fill(-1); this.gateB = new Int16Array(L.ROWS * L.COLS).fill(-1); // 一塊田可能夾在兩條水圳之間，兩邊的水門都灌得到
    // 每條水圳每隔 11 欄一座水閘，管兩側相鄰的田
    for (const cs of L.canalSeps) for (let c = 5; c < L.COLS; c += 12) {
      const u = L.edge(Math.min(cs.i, L.ROWS - 1), c), [x, z] = L.toXZ(u + 1.2, cs.v); const id = this.gates.length;
      this.gates.push({ id, x, z, u: u + 1.2, v: cs.v, open: 0, target: 0, turn: 0, sep: cs.i });
      for (const r of [cs.i - 1, cs.i]) if (r >= 0 && r < L.ROWS) for (let k = c - 6; k < c + 6; k++) if (k >= 0 && k < L.COLS) { const q = r * L.COLS + k; if (this.gateOf[q] < 0) this.gateOf[q] = id; else this.gateB[q] = id; }
    }
    for (let r = 0; r < L.ROWS; r++) for (let c = 0; c < L.COLS; c++) if (this.gateOf[r * L.COLS + c] < 0) this.gateOf[r * L.COLS + c] = Math.max(0, this.gates.findIndex(g => (g.sep === r || g.sep === r + 1) && Math.abs(g.u - L.edge(r, c)) < 200));
    const p = {}, W = [this.w0, this.w1, this.w2, this.w3];
    for (let j = 0; j < GRID.nz; j++) for (let i = 0; i < GRID.nx; i++) {
      const k = j * GRID.nx + i, x = GRID.x0 + (i + .5) * GRID.s, z = GRID.z0 + (j + .5) * GRID.s; L.placeAt(x, z, p);
      this.rnd[k] = hash2(i + seed, j - seed); const { r, c } = near(x, z); this.paddy[k] = p.kind === 'hill' ? -1 : r * L.COLS + c;
      this.kind[k] = p.kind === 'paddy' ? 1 : p.kind === 'hill' ? 0 : 2; this.health[k] = L.isYard[r * L.COLS + c] ? 0 : 1;
    }
    this.arr = { T: this.T, crust: this.crust, flat: this.flat, frz: this.frz, gold: this.gold, health: this.health, ice: this.ice, kind: this.kind, moist: this.moist, paddy: this.paddy, rh: this.rh, rnd: this.rnd, smoke: this.smoke, snow: this.snow, w0: this.w0, w1: this.w1, w2: this.w2, w3: this.w3, water: this.water };
    this.acc = 0; this.speed = 0; this.changed = 0; this.regen = undefined; this.free = false; this._cx = this._cz = null; this._p = {}; this.settle();
  }
  // 直接跳到平衡狀態（開局、網址參數跳關用）
  settle() {
    this.old = [...this.season]; this.wr = [1e4, 1e4]; for (let i = 0; i < 2; i++) for (let s = 0; s < 4; s++) this.sw[i][s] = this.season[i] === s ? 1 : 0; this.dT = Math.abs(TEMP[this.season[0]] - TEMP[this.season[1]]);
    const w = [0, 0, 0, 0];
    for (let i = 0; i < this.water.length; i++) this.water[i] = 0.07;
    for (let k = 0; k < this.n; k++) {
      const [x, z] = this.cell(k); this.weights(x, z, w); let T = 0, h = 0, g = 0; for (let s = 0; s < 4; s++) { T += w[s] * TEMP[s]; h += w[s] * RICE_H[s]; g += w[s] * GOLD[s]; }
      this.T[k] = T; this.rh[k] = h; this.gold[k] = g; this.w0[k] = w[0]; this.w1[k] = w[1]; this.w2[k] = w[2]; this.w3[k] = w[3];
      if (this.kind[k] === 1 && this.paddy[k] >= 0) this.water[this.paddy[k]] = 0.07 * (1 - smooth(.3, .7, w[2])); // 秋收前田水已經放掉
      this.moist[k] = this.kind[k] === 1 ? lerp(0.95, 0.5, w[2]) : 0.35; this.crust[k] = w[2] * .9; this.ice[k] = w[3] * 0.07; this.frz[k] = w[3]; this.snow[k] = w[3] * .8;
    }
    for (let i = 0; i < this.water.length; i++) { const r = i / L.COLS | 0, c = i % L.COLS, [x, z] = L.toXZ((L.edge(r, c) + L.edge(r, c + 1)) / 2, (L.SEPS[r][0] + L.SEPS[r + 1][0]) / 2); this.weights(x, z, w); this.water[i] = 0.075 * w[0] + .06 * w[1] + .06 * w[3]; }
  }
  cell(k) { return [GRID.x0 + (k % GRID.nx + .5) * GRID.s, GRID.z0 + ((k / GRID.nx | 0) + .5) * GRID.s]; }
  idx(x, z) { const i = Math.floor((x - GRID.x0) / GRID.s), j = Math.floor((z - GRID.z0) / GRID.s); return (i < 0 || j < 0 || i >= GRID.nx || j >= GRID.nz) ? -1 : j * GRID.nx + i; }
  // 交界：s<0 是 A 邊（預設在西、機甲那側），s>0 是 B 邊
  side(x, z) { const b = this.b; return (x - b.x) * Math.cos(b.a) + (z - b.z) * Math.sin(b.a) + (vnoise(x * .035 + 7, z * .035) - .5) * 16; }
  weights(x, z, w) { const sd = this.side(x, z), t = smooth(-BW / 2, BW / 2, sd), a = fresh(this.wr[0], -sd), b = fresh(this.wr[1], sd); w[0] = w[1] = w[2] = w[3] = 0; w[this.season[0]] += (1 - t) * a; w[this.old[0]] += (1 - t) * (1 - a); w[this.season[1]] += t * b; w[this.old[1]] += t * (1 - b); return t; }
  // 換季：新的季節從交界往外推，像第二道鋒面掃過整片田（wr 是它走了多遠）
  turn(side, s) { if (this.season[side] === s) return false; if (this.wr[side] > 400) this.old[side] = this.season[side]; this.season[side] = s; this.wr[side] = 0; this.storm[side] = 0; this.changed = this.t; return true; }
  sideIdx(x, z) { return this.side(x, z) < 0 ? 0 : 1; }
  setSeason(side, s) {
    if (this.season[side] === s) return false; if (!this.free && this.power < COST.season) return false;
    if (!this.free) this.power -= COST.season; return this.turn(side, s);
  }
  // 冷暖對比越大，沿著交界吹的風越強（熱成風）；轉動交界就能轉風向
  windAt(x, z, o) {
    const i = this.sideIdx(x, z), s = this.season[i], ov = this.over[i], dT = this.dT, q = this.sw[i];
    const near = Math.exp(-Math.abs(this.side(x, z)) / 420);
    let v = 2.5 + dT * 0.12 * near; v += ov * (q[1] * (24 + .95 * dT * near) * (.5 + .5 * smooth(0, .85, this.storm[i])) /* 颱風要轉起來才有滿風 */ + q[3] * (10 + .5 * dT * near) + (q[0] + q[2]) * (6 + .3 * dT * near));
    const g = 1 + 0.16 * Math.sin(this.t * 1.45) + 0.1 * Math.sin(this.t * 2.9 + 1) + 0.05 * Math.sin(this.t * 5.3);
    v *= g; const b = this.b; o.x = -Math.sin(b.a) * v; o.z = Math.cos(b.a) * v; o.v = v; return o;
  }
  step(dt) {
    this.t += dt; const b = this.b; for (let i = 0; i < 2; i++) { if (this.wr[i] < 3000) this.wr[i] += (30 + .40 * this.wr[i]) * dt; for (let s = 0; s < 4; s++) this.sw[i][s] = flush(damp(this.sw[i][s], this.season[i] === s ? 1 : 0, .8, dt)); } this.dT = damp(this.dT, Math.abs(TEMP[this.season[0]] - TEMP[this.season[1]]), .8, dt);
    // 交界移動：有速限，路程耗電
    let dx = b.tx - b.x, dz = b.tz - b.z, d = Math.hypot(dx, dz); const free = this.free;
    if (d > 0.01) { let m = Math.min(d, 46 * dt * Math.min(1, .25 + d / 30)); if (!free) { m = Math.min(m, this.power / COST.drag); this.power -= m * COST.drag; } b.x += dx / d * m; b.z += dz / d * m; this.speed = m / dt; if (this.power <= 0.01) { b.tx = b.x; b.tz = b.z; } } else this.speed = 0;
    let da = b.ta - b.a; if (Math.abs(da) > 1e-3) { let m = Math.sign(da) * Math.min(Math.abs(da), .55 * dt); if (!free) { if (this.power < Math.abs(m) * COST.rot) m = 0; this.power -= Math.abs(m) * COST.rot; } b.a += m; if (m === 0) b.ta = b.a; }
    for (let i = 0; i < 2; i++) {
      let on = this.overT[i] && (free || this.power > .5); if (on && !free) this.power = Math.max(0, this.power - COST.over * dt);
      this.over[i] = flush(damp(this.over[i], on ? 1 : 0, on ? 1.6 : 2.4, dt));
      this.storm[i] = this.season[i] === SUMMER ? clamp(this.storm[i] + dt * (.012 + .13 * this.over[i]), 0, 1) : Math.max(0, this.storm[i] - dt * .2);
    }
    this.power = clamp(this.power + (this.regen ?? COST.regen) * dt, 0, 100);
    // 分四批更新，每格每 0.2 秒算一次
    const batches = 12, rows = Math.ceil(GRID.nz / batches); this.acc = (this.acc || 0) + dt; const h = .2 / batches;
    while (this.acc >= h) { this.acc -= h; this.strip(this.row * rows, Math.min(GRID.nz, (this.row + 1) * rows), .2); this.row = (this.row + 1) % batches; if (this.row === 0) this.waterStep(.2); }
  }
  strip(j0, j1, dt) { const b = this.b; kernel(this.arr, j0, j1, dt, b.x, b.z, b.a, this.season[0], this.season[1], this.over[0], this.over[1], this.storm[0], this.storm[1], this.old[0], this.old[1], this.wr[0], this.wr[1]); }
  waterStep(dt) {
    const w = [0, 0, 0, 0];
    for (const g of this.gates) { g.open = flush(damp(g.open, g.target, .8, dt)); }
    for (let i = 0; i < this.water.length; i++) {
      const r = i / L.COLS | 0, c = i % L.COLS; if (!this._cx) this.centers();
      const x = this._cx[i], z = this._cz[i], t = this.weights(x, z, w), ov = this.over[0] * (1 - t) + this.over[1] * t, g0 = this.gates[this.gateOf[i]], g1 = this.gateB[i] >= 0 ? this.gates[this.gateB[i]] : g0, g = g1.open > g0.open ? g1 : g0;
      const frozen = w[3] > .5 ? 1 : 0; const k = this.idx(x, z), melt = k >= 0 && this.ice[k] > .01 && this.T[k] > 0 ? .004 : 0;
      const surge = w[0] * ov; // 春天催發＝融雪暴漲
      const inflow = (1 - frozen) * g.open * (.016 + .05 * surge + .008 * w[1]) + melt + w[1] * ov * .010 + surge * .008;
      const target = w[0] * .075 + w[1] * .06 + w[2] * 0 + w[3] * .06;
      let W = this.water[i]; W += inflow * dt; if (!frozen) W += (target - W) * (W > target ? (g.open > .3 ? .012 : .035) : .02 + .0) * dt * (w[2] > .5 ? (5 + 4 * ov) * (1 - g.open * .8) : 1);
      this.water[i] = clamp(W, 0, .26); // 田埂高 0.28，再多就溢出去了
      this.flow[i] = flush(damp(this.flow[i], g.open * surge, 1.5, dt)); this.turb[i] = Math.max(0, this.turb[i] - dt * .02);
    }
  }
  centers() { const n = this.water.length; this._cx = new Float32Array(n); this._cz = new Float32Array(n); for (let i = 0; i < n; i++) { const r = i / L.COLS | 0, c = i % L.COLS, q = L.toXZ((L.edge(r, c) + L.edge(r, c + 1)) / 2, (L.SEPS[r][0] + L.SEPS[r + 1][0]) / 2); this._cx[i] = q[0]; this._cz[i] = q[1]; } }
  // 給機甲與農夫用的一點取樣
  soil(x, z, o = {}) {
    const p = L.placeAt(x, z, this._p || (this._p = {})), k = this.idx(x, z); o.kind = p.kind; o.paddy = p.paddy; o.u = p.u; o.v = p.v; o.canal = p.canal;
    if (k < 0) { o.T = 16; o.ice = o.frz = o.snow = o.crust = o.smoke = o.flow = 0; o.moist = .3; o.water = 0; o.sink = .3; o.mudT = .3; o.rh = 0; return o; }
    o.k = k; o.T = this.T[k]; o.ice = this.ice[k]; o.frz = this.frz[k]; o.snow = this.snow[k]; o.crust = this.crust[k]; o.moist = this.moist[k]; o.smoke = this.smoke[k]; o.rh = this.rh[k] * this.health[k];
    const q = p.paddy; o.water = q >= 0 ? this.water[q] : p.canal ? .9 : 0; o.flow = q >= 0 ? this.flow[q] : p.canal ? .5 : 0;
    const mudT = o.mudT = smooth(6, 30, o.T), soft = (q >= 0 ? o.moist : p.canal ? 1 : .22);
    // 機甲級載重下會陷多深（m）
    let s = .3 + soft * soft * (.75 + 1.7 * mudT) * (.62 + .55 * smooth(.03, .2, o.water)) + (q >= 0 ? mudT * smooth(.08, .22, o.water) * .9 : 0); if (p.canal) s += 1.6;
    s *= 1 - .92 * o.frz; o.under = s; // 結皮底下的真實深度
    o.sink = lerp(s, .35, smooth(.45, .8, o.crust) * .8) + .12; return o;
  }
  ricePct() { let a = 0, n = 0; for (let k = 0; k < this.n; k++) if (this.kind[k] === 1) { a += this.health[k]; n++; } return a / n; }
  stamp(x, z, r, fn) { const i0 = Math.max(0, Math.floor((x - r - GRID.x0) / GRID.s)), i1 = Math.min(GRID.nx - 1, Math.floor((x + r - GRID.x0) / GRID.s)), j0 = Math.max(0, Math.floor((z - r - GRID.z0) / GRID.s)), j1 = Math.min(GRID.nz - 1, Math.floor((z + r - GRID.z0) / GRID.s)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const cx = GRID.x0 + (i + .5) * GRID.s - x, cz = GRID.z0 + (j + .5) * GRID.s - z, d = Math.hypot(cx, cz); if (d < r) fn(j * GRID.nx + i, 1 - d / r); } }
}
// 極小值直接歸零：指數衰減到非正規數時 CPU 會慢十倍（實測過）
const flush = v => v < 1e-5 ? 0 : v;
// 第二道鋒面走到 r 時，離交界 d 的地方有多少已經是新季節
function fresh(r, d) { return r > 2900 ? 1 : 1 - smooth(r - 16, r + 16, d); }
function near(x, z) { const q = L.toUV(x, z), r = L.rowOf(q[1]); return { r, c: L.colOf(r, q[0]) }; }

// 熱迴圈獨立成函式：參數固定、陣列一次取出。寫在方法裡時 V8 會反覆解除最佳化，200 秒後慢十倍
function kernel(A, j0, j1, dt, bx, bz, ba, sA, sB, ovA, ovB, stA, stB, oA, oB, rA, rB) {
  const { T: Ta, crust, flat, frz, gold, health, ice, kind, moist, paddy, rh, rnd, smoke, snow, w0, w1, w2, w3, water } = A;
    const a = 1 - Math.exp(-dt / 3.0), ca = Math.cos(ba), sa = Math.sin(ba);
    for (let j = j0; j < j1; j++) for (let i = 0; i < GRID.nx; i++) {
      const k = j * GRID.nx + i, x = GRID.x0 + (i + .5) * GRID.s, z = GRID.z0 + (j + .5) * GRID.s, r = rnd[k];
      const sd = (x - bx) * ca + (z - bz) * sa + (r - .5) * 14, tt = smooth(-BW / 2, BW / 2, sd), fa = fresh(rA, -sd), fb = fresh(rB, sd), An = (1 - tt) * fa, Ao = (1 - tt) * (1 - fa), Bn = tt * fb, Bo = tt * (1 - fb); const w0_ = (sA === 0 ? An : 0) + (oA === 0 ? Ao : 0) + (sB === 0 ? Bn : 0) + (oB === 0 ? Bo : 0), w1_ = (sA === 1 ? An : 0) + (oA === 1 ? Ao : 0) + (sB === 1 ? Bn : 0) + (oB === 1 ? Bo : 0), w2_ = (sA === 2 ? An : 0) + (oA === 2 ? Ao : 0) + (sB === 2 ? Bn : 0) + (oB === 2 ? Bo : 0), w3_ = (sA === 3 ? An : 0) + (oA === 3 ? Ao : 0) + (sB === 3 ? Bn : 0) + (oB === 3 ? Bo : 0);
      const ov = ovA * (1 - tt) + ovB * tt, ov3 = ov * w3_, ov0 = ov * w0_;
      const Tt = w0_ * TEMP[0] + w1_ * TEMP[1] + w2_ * TEMP[2] + w3_ * TEMP[3] - 16 * ov3 + 5 * ov0 + 6 * ov * w2_;
      const T = Ta[k] += (Tt - Ta[k]) * a; const ra = a * (.55 + .9 * r);
      const dw = Math.abs(w1_ - w1[k]) + Math.abs(w3_ - w3[k]);
      w0[k] = flush(w0[k] + (w0_ - w0[k]) * ra); w1[k] = flush(w1[k] + (w1_ - w1[k]) * ra); w2[k] = flush(w2[k] + (w2_ - w2[k]) * ra); w3[k] = flush(w3[k] + (w3_ - w3[k]) * ra);
      const p = paddy[k], wat = p >= 0 ? water[p] : 0, isP = kind[k] === 1;
      // 冰：冷就長、暖就融；田土跟著凍
      let ic = ice[k]; if (T < 0) ic += (isP || wat > .01 ? -T * .0011 : 0) * dt; else ic -= T * .0022 * dt; ice[k] = clamp(ic, 0, isP ? Math.max(wat, .0) + .02 : 0);
      frz[k] = clamp(frz[k] + (T < 0 ? -T * .011 : -T * .02) * dt, 0, 1);
      snow[k] = clamp(snow[k] + (T < 1 ? w3_ * (.075 + .12 * ov) * (.6 + .8 * r) : -T * .014) * dt, 0, 1);
      if (isP) {
        const wet = wat > .015 && ic < wat * .8; moist[k] = damp(moist[k], wet ? 1 + .42 * smooth(.10, .24, wat) : w2_ > .5 ? .5 : .75, wet ? 9 : w2_ > .5 ? 48 * (1 + 2.2 * crust[k]) / (1 + ov * .6) : 50, dt);
        crust[k] = clamp(crust[k] + (w2_ > .5 && wat < .03 ? .11 + .12 * ov : -.25 * (wat > .01 ? 1 : .15)) * dt, 0, 1);
        const H = health[k], th = w0_ * RICE_H[0] + w1_ * RICE_H[1] + w2_ * RICE_H[2] + w3_ * RICE_H[3], tg = w0_ * GOLD[0] + w1_ * GOLD[1] + w2_ * GOLD[2] + w3_ * GOLD[3];
        const up = th > rh[k] ? 1 : w3_ > .5 ? .30 : 1.1; rh[k] += (th - rh[k]) * ra * up; gold[k] = flush(gold[k] + (tg - gold[k]) * ra);
        // 稻子受傷：青的時候受凍、換季震盪、颱風倒伏；春天能慢慢養回一些
        let hurt = 0; if (T < -1) hurt += .020 * smooth(.26, .62, rh[k]) * (1 - .6 * w2[k]); if (w1_ > .5) hurt += .011 * ov * (tt > .5 ? stB : stA); if (wat > .22) hurt += .005; if (wat < .01 && w1_ > .5) hurt += .004; hurt += dw * .010;
        if (H > .12) health[k] = clamp(H - hurt * dt + (w0_ > .6 && H > .4 ? .0016 * dt : 0), .1, 1);
        flat[k] = flush(damp(flat[k], w1_ * ov * .8, ov > .1 ? 1.5 : 7, dt));
      }
      if (smoke[k] > 0) smoke[k] = Math.max(0, smoke[k] - dt * .035);
    }
  }
