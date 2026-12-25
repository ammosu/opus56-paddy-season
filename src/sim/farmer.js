// 農夫：走、跑、跳、涉水、打滑、落水、被震倒、轉水閘、開搬運車
import * as L from './layout.js';
import { clamp, damp, lerp } from './rng.js';
export class Farmer {
  constructor(w, x, z) { this.w = w; this.x = x; this.z = z; this.y = L.groundHeight(x, z); this.vx = this.vz = this.vy = 0; this.yaw = Math.PI; this.state = 'free'; this.stT = 0; this.air = false; this.stride = 0; this.speed = 0; this.act = null; this.actT = 0; this.wade = 0; this.ice = false; this.coyote = 0; this.jbuf = 0; this.downs = 0; this.lean = 0; this.slip = 0; this.breath = 0; }
  floor(x, z, s) { // 腳底高度：冰面、泥裡、實地；含機甲腳印
    let g = L.groundHeight(x, z) - this.w.dentAt(x, z); this.wade = 0; this.ice = false; this.thin = false;
    if (s.kind === 'paddy') { const wl = L.levels[s.paddy] + s.water; if (s.ice > .035) { this.ice = true; g = Math.max(g, wl); } else { const soft = s.moist * (1 - s.frz) * (1 - s.crust); this.thin = s.ice > .006; g -= .16 * soft; this.wade = clamp(wl - g, 0, 1); } }
    else if (s.canal) { const wl = L.groundHeight(x, z) + .95; if (s.frz > .7) { this.ice = true; g = wl; } else this.wade = .95; }
    else if (s.frz > .6 && s.snow > .2) this.ice = false; return g;
  }
  step(dt, inp) {
    const W = this.w, s = this.s = W.cl.soil(this.x, this.z, this.s || {}), M = W.mech; this.stT += dt; let g = this.floor(this.x, this.z, s);
    const cart = W.cart; if (this.state === 'ride') { this.ride(dt, inp, s); return; }
    if (inp.jump) this.jbuf = .12; else this.jbuf -= dt; this.coyote = this.air ? this.coyote - dt : .1;
    let mx = inp.mx || 0, mz = inp.mz || 0, m = Math.hypot(mx, mz); if (m > 1) { mx /= m; mz /= m; m = 1; }
    const busy = this.state === 'down' || this.state === 'turn'; if (busy) mx = mz = m = 0;
    let top = inp.run ? 5.4 : 2.6; if (s.kind === 'hill') top *= .85; const paddyK = s.kind === 'paddy' ? (this.ice ? .95 : lerp(1, .5, clamp(this.wade * 3 + s.moist * .3))) : 1; top *= paddyK; if (s.canal && !this.ice) top *= .4; top *= 1 - .25 * s.snow;
    const grip = this.air ? .5 : this.ice ? .16 : this.state === 'down' ? .25 : 1, acc = (m > .05 ? 26 : 34) * grip; const tx = mx * top, tz = mz * top; let ax = tx - this.vx, az = tz - this.vz; const am = Math.hypot(ax, az), lim = acc * dt; if (am > lim) { ax *= lim / am; az *= lim / am; } this.vx += ax; this.vz += az;
    if (this.ice && !this.air && this.state === 'free' && m > .5) { const turn = (this.vx * mx + this.vz * mz) / (Math.hypot(this.vx, this.vz) * m + .01); this.slip += (inp.run ? .3 : .02) * dt + (turn < .3 && this.speed > 2.5 ? 1.6 * dt : 0); if (this.slip > 1) { this.knock(this.vx * .8, this.vz * .8, 1.4, 'slip'); this.slip = 0; } } else this.slip = Math.max(0, this.slip - dt);
    if (this.jbuf > 0 && this.coyote > 0 && !busy) { this.vy = 4.3; this.air = true; this.jbuf = this.coyote = 0; W.emit('jump', this.x, this.y, this.z, .3); }
    let nx = this.x + this.vx * dt, nz = this.z + this.vz * dt; const ng = L.groundHeight(nx, nz); const slope = (ng - L.groundHeight(this.x, this.z)) / (Math.hypot(nx - this.x, nz - this.z) + 1e-6);
    if (!this.air && slope > 1.3 && ng - this.y > .75 && s.kind !== 'canal') { nx = this.x; nz = this.z; this.vx *= .3; this.vz *= .3; }
    for (const o of W.solids) { const dx = nx - o.x, dz = nz - o.z, d = Math.hypot(dx, dz); if (d < o.r && d > 1e-4) { nx = o.x + dx / d * o.r; nz = o.z + dz / d * o.r; } }
    { const c = W.cart, a = Math.cos(c.yaw), b = Math.sin(c.yaw); if (Math.abs(this.y - c.y) < 1.5) for (const f of [-1, -.1, .85]) { const ox = c.x + a * f, oz = c.z + b * f, dx = nx - ox, dz = nz - oz, d = Math.hypot(dx, dz); if (d < .86 && d > 1e-4) { nx = ox + dx / d * .86; nz = oz + dz / d * .86; } } }
    this.x = clamp(nx, -780, 900); this.z = clamp(nz, -390, 390); g = this.floor(this.x, this.z, W.cl.soil(this.x, this.z, this.s));
    if (this.air) { this.vy -= 11.5 * dt; this.y += this.vy * dt; if (this.y <= g) { this.y = g; this.air = false; W.emit('land', this.x, g, this.z, clamp(-this.vy / 6), { wade: this.wade }); this.vy = 0; } } else { if (this.y - g > .5) { this.air = true; this.vy = 0; } else this.y = damp(this.y, g, .045, dt); }
    const sp = this.speed = Math.hypot(this.vx, this.vz); if (sp > .3 && this.state !== 'down') { let d = Math.atan2(this.vz, this.vx) - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); this.yaw += d * (1 - Math.exp(-dt / .07)); }
    if (this.speed < .5 && m > .05 && !this.air && !this.go) { this.go = true; this.stride = Math.floor(this.stride * 2) / 2 + .3; } else if (m < .05 && sp < .1) this.go = false; /* 起步：一腳撐著、另一腳正好抬起 */
    const p0 = this.stride; this.stride += sp * dt / (sp > 3.2 ? 2.5 : 1.5); if (!this.air && sp > .4 && Math.floor(this.stride * 2) !== Math.floor(p0 * 2)) W.emit('foot', this.x, this.y, this.z, clamp(sp / 5), { wade: this.wade, ice: this.ice, snow: s.snow, kind: s.kind, side: Math.floor(this.stride * 2) & 1 });
    if (this.wade > .5 && s.canal && s.flow > .6 && this.state === 'free') this.knock(-3, 0, 2, 'swept');
    if (this.state === 'down' && this.stT > this.downFor) { this.state = 'free'; this.stT = 0; }
    // 機甲腳掌：被踩到只是被掀開、暈一下
    for (const f of M.feet) { const dx = this.x - f.x, dz = this.z - f.z, c = Math.cos(f.yaw), sn = Math.sin(f.yaw), a = dx * c + dz * sn, b = -dx * sn + dz * c; if (Math.abs(a) < 8.2 && Math.abs(b) < 5.7 && f.y + (f.planted ? f.sink : 0) - L.groundHeight(f.x, f.z) < 2.4) { const k = Math.abs(a) / 8.2 > Math.abs(b) / 5.7, [ex, ez] = k ? [c * Math.sign(a), sn * Math.sign(a)] : [-sn * (Math.sign(b) || 1), c * (Math.sign(b) || 1)]; this.x += ex * (k ? 8.4 - Math.abs(a) : 5.9 - Math.abs(b)); this.z += ez * (k ? 8.4 - Math.abs(a) : 5.9 - Math.abs(b)); if (this.state !== 'down') this.knock(ex * 9, ez * 9, 2.6, 'stomp'); } }
    this.interact(dt, inp);
  }
  knock(vx, vz, t, why) { this.state = 'down'; this.stT = 0; this.downFor = t; this.vx = vx; this.vz = vz; this.vy = why === 'stomp' ? 4.5 : 1.2; this.air = true; this.downs++; this.act = null; this.why = why; this.w.emit('knock', this.x, this.y, this.z, 1, { why }); }
  near() { const W = this.w; let best = null, bd = 3.4; const tr = (o, type, r = 0, far = 0) => { const d = Math.hypot(this.x - o.x, this.z - o.z) - r + far; if (d < bd) { bd = d; best = { type, o }; } }; for (const g of W.cl.gates) tr(g, 'gate', .6); for (const v of W.ropes) if (v.grow < .05 && !v.cut) tr({ x: v.ax, z: v.az, v }, 'vine', 2); for (const s of W.straws) if (s.fuel > 0 && !s.lit) tr(s, 'straw', 1.4, W.cl.w2[W.cl.idx(s.x, s.z)] > .4 ? 0 : 2); for (const p of W.pylons) tr(p, 'pylon', .8); if (this.state !== 'ride') tr(W.cart, 'cart', 1.2); return best; }
  interact(dt, inp) {
    const W = this.w, n = this.nearest = this.near(); W.charging = false; if (!inp.act || !n || this.state === 'down' || this.air) { if (this.state === 'turn') { this.state = 'free'; this.stT = 0; } this.act = null; this.actT = 0; if (!inp.act) this.held = false; return; }
    if (this.held) { this.act = null; if (this.state === 'turn') { this.state = 'free'; } return; }
    const o = n.o; this.act = n; this.actT += dt; if (n.type !== 'cart') { this.state = 'turn'; this.vx *= .5; this.vz *= .5; const d = Math.atan2(o.z - this.z, o.x - this.x) - this.yaw; this.yaw += Math.atan2(Math.sin(d), Math.cos(d)) * (1 - Math.exp(-dt / .1)); }
    if (n.type === 'gate') { const a = -Math.atan((L.cV(o.x + 3) - L.cV(o.x - 3)) / 6), wx = o.x - Math.sin(a) * 1.25, wz = o.z - Math.cos(a) * 1.25 - .28, k = 1 - Math.exp(-dt / .10); /* 站到轉輪正前方才開始轉 */ if (Math.hypot(wx - this.x, wz - .42 - this.z) < 2.8 && this.z < o.z) { this.x += (wx - this.x) * k; this.z += (wz - .42 - this.z) * k; const e = Math.PI / 2 - this.yaw; this.yaw += Math.atan2(Math.sin(e), Math.cos(e)) * k; } o.turn += dt * 5 * (o.target ? -1 : 1); if (this.actT > .9) { o.target = o.target ? 0 : 1; W.emit('gate', o.x, this.y, o.z, 1, { open: o.target }); this.done(); } }
    else if (n.type === 'vine') { if (this.actT > .6) { o.v.seeded = true; W.emit('seed', o.x, this.y, o.z, 1); this.done(); } }
    else if (n.type === 'straw') { const k = W.cl.idx(o.x, o.z), dry = W.cl.w2[k] > .4; if (this.actT > .7) { if (dry) { o.lit = true; o.t = 0; W.emit('fire', o.x, this.y, o.z, 1); } else W.emit('fizzle', o.x, this.y, o.z, 1); this.done(); } }
    else if (n.type === 'pylon') { W.charging = true; }
    else if (n.type === 'cart') { this.state = 'ride'; this.held = true; this.stT = 0; W.cart.yaw = W.cart.yaw; W.emit('cart', this.x, this.y, this.z, 1); }
  }
  done() { this.held = true; this.actT = 0; this.state = 'free'; this.stT = 0; }
  ride(dt, inp, s) {
    const c = this.w.cart; let mx = inp.mx || 0, mz = inp.mz || 0, m = Math.hypot(mx, mz); const onRoad = s.kind === 'road' || s.kind === 'hill'; const top = (onRoad ? 12.5 : s.kind === 'bund' ? 7 : 2.4) * (s.snow > .3 ? .8 : 1);
    if (m > .1) { let d = Math.atan2(mz, mx) - c.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); const rev = Math.abs(d) > 2.5 && c.v < 1; const steer = clamp(rev ? 0 : d, -.75, .75); c.steer = damp(c.steer, steer, .12, dt); c.v += clamp((rev ? -3 : top * Math.min(1, m)) - c.v, -9 * dt, 4.2 * dt); if (Math.abs(d) > 1.2 && c.v < 2) c.yaw += Math.sign(d) * dt * 1.1; } else { c.v = damp(c.v, 0, .8, dt); c.steer = damp(c.steer, 0, .2, dt); }
    c.yaw += c.v * Math.tan(c.steer * .6) / 2.1 * dt; const ox = c.x, oz = c.z; c.x += Math.cos(c.yaw) * c.v * dt; c.z += Math.sin(c.yaw) * c.v * dt; const p = L.placeAt(c.x, c.z); if (p.canal && s.frz < .7) { c.x = ox; c.z = oz; c.v *= -.25; } this.w.cartGround(dt);
    this.x = c.x - Math.cos(c.yaw) * .3; this.z = c.z - Math.sin(c.yaw) * .3; this.y = c.y; this.yaw = c.yaw; this.vx = Math.cos(c.yaw) * c.v; this.vz = Math.sin(c.yaw) * c.v; this.speed = Math.abs(c.v); this.wade = 0;
    for (const f of this.w.mech.feet) if (Math.hypot(this.x - f.x, this.z - f.z) < 8 && f.y - f.g < 2.5) { this.state = 'free'; this.knock(this.x - f.x, this.z - f.z, 2.6, 'stomp'); c.v = 0; return; }
    if (!inp.act) this.held = false; if ((inp.act && !this.held && this.stT > .4) || inp.jump) { this.state = 'free'; this.held = true; this.stT = 0; this.x = c.x - Math.sin(c.yaw) * 1.5; this.z = c.z + Math.cos(c.yaw) * 1.5; c.v = 0; this.y = L.groundHeight(this.x, this.z); this.w.emit('cart', this.x, this.y, this.z, .5); }
    this.nearest = null;
  }
}
