// 山谷配置與高度函式：JS（物理、網格）與 GLSL（地形、水、稻子、影子）共用同一份公式。
// 用彎曲座標 (u,v)：u 順著山谷往東（谷頭、上游），v 橫切山谷。所有田埂、水圳、農路在 (u,v) 裡都是直線。
import { hash2, fbm, ridged, smooth, clamp, lerp } from './rng.js';
export const PLAIN = { u0: -792, u1: 792 };
export const PITCH = 22, COLS = 72;
// 分隔帶：v 中心、半寬、類型 0 田埂 1 水圳 2 農路 3 農路＋水圳（路在負側）
export const T_BUND = 0, T_CANAL = 1, T_ROAD = 2, T_RC = 3;
export const SEPS = [
  [-318, 2.2, T_CANAL], [-271, 0.45, T_BUND], [-222, 4.6, T_RC], [-170, 0.45, T_BUND], [-121, 2.2, T_CANAL], [-74, 0.45, T_BUND],
  [-27, 2.2, T_CANAL], [27, 4.6, T_RC], [80, 0.45, T_BUND], [128, 2.2, T_CANAL], [176, 0.45, T_BUND], [226, 4.6, T_RC], [273, 0.45, T_BUND], [318, 2.2, T_CANAL],
];
export const ROWS = SEPS.length - 1;
export const V0 = SEPS[0][0], V1 = SEPS[ROWS][0];
export const CANAL_HW = 1.15, ROAD_OFF = -2.1, ROAD_HW = 1.9, CANAL_OFF = 2.7;
export const cV = x => 24 * Math.sin(x * 0.0042 + 0.6) + 9 * Math.sin(x * 0.0107 + 2.1);
export const dU = v => 9 * Math.sin(v * 0.0117 + 1.0) + 4 * Math.sin(v * 0.027);
export function toUV(x, z, o = [0, 0]) { const v = z - cV(x); o[0] = x + dU(v); o[1] = v; return o; }
export function toXZ(u, v, o = [0, 0]) { const x = u - dU(v); o[0] = x; o[1] = v + cV(x); return o; }
export const base = (u, v) => 12 + 0.0125 * u + 0.000048 * v * v + 0.55 * Math.sin(u * 0.009 + v * 0.013) + 0.35 * Math.sin(v * 0.021 - u * 0.004);
export const isCross = i => i % 16 === 8;                      // 橫向農路
const edges = new Float32Array(ROWS * (COLS + 1)), levels = new Float32Array(ROWS * COLS), rnds = new Float32Array(ROWS * COLS);
export const edgeHW = i => isCross(i) ? 1.9 : 0.4;
for (let r = 0; r < ROWS; r++) {
  for (let i = 0; i <= COLS; i++) edges[r * (COLS + 1) + i] = PLAIN.u0 + i * PITCH + ((isCross(i) || i === 0 || i === COLS) ? 0 : (hash2(i * 7 + 3, r * 13 + 5) - 0.5) * 7);
  for (let c = 0; c < COLS; c++) {
    const uc = (edges[r * (COLS + 1) + c] + edges[r * (COLS + 1) + c + 1]) / 2, vc = (SEPS[r][0] + SEPS[r + 1][0]) / 2;
    levels[r * COLS + c] = base(uc, vc) - 0.1 + (hash2(c * 3 + 1, r * 5 + 2) - 0.5) * 0.12; rnds[r * COLS + c] = hash2(c + 101, r + 77);
  }
}
// 屋埕：把幾塊田墊高鋪平蓋房子（列、起欄、欄數、種類）
export const YARDS = [ { r: 8, c0: 14, n: 3, type: 'sanheyuan' }, { r: 5, c0: 25, n: 2, type: 'tin' }, { r: 8, c0: 62, n: 3, type: 'sanheyuan' }, { r: 5, c0: 64, n: 3, type: 'sanheyuan' }, { r: 8, c0: 43, n: 2, type: 'tin' }, { r: 4, c0: 60, n: 2, type: 'tin' } ];
export const isYard = new Uint8Array(ROWS * COLS);
for (const y of YARDS) { let m = -1e9; for (let c = y.c0; c < y.c0 + y.n; c++) m = Math.max(m, levels[y.r * COLS + c]); y.level = m + .32; for (let c = y.c0; c < y.c0 + y.n; c++) { levels[y.r * COLS + c] = y.level; isYard[y.r * COLS + c] = 1; } y.u0 = edges[y.r * (COLS + 1) + y.c0]; y.u1 = edges[y.r * (COLS + 1) + y.c0 + y.n]; y.v0 = SEPS[y.r][0] + SEPS[y.r][1]; y.v1 = SEPS[y.r + 1][0] - SEPS[y.r + 1][1]; }
export { edges, levels, rnds };
export const edge = (r, i) => edges[r * (COLS + 1) + clamp(i, 0, COLS)];
export const level = (r, c) => levels[clamp(r, 0, ROWS - 1) * COLS + clamp(c, 0, COLS - 1)];
export function rowOf(v) { for (let r = 0; r < ROWS; r++) if (v < SEPS[r + 1][0]) return r; return ROWS - 1; }
export function colOf(r, u) { let c = clamp(Math.floor((u - PLAIN.u0) / PITCH), 0, COLS - 1); if (u < edge(r, c)) c--; else if (u >= edge(r, c + 1)) c++; return clamp(c, 0, COLS - 1); }
export const inPlain = (u, v) => u > PLAIN.u0 && u < PLAIN.u1 && v > V0 && v < V1;

// 山：10 m 網格，先算好，之後雙線性取樣（畫面用同一份貼圖）
export const HILL = { x0: -1900, z0: -1500, nx: 401, nz: 301, s: 10 };
const HP = [1.5, .45, .85, 1.0]; // 下切強度、匯水面積的指數、坡度上限、整體高度
let hill = null;
// 山形由侵蝕算出來：地面慢慢抬升，水沿最陡的方向往下切，切出分岔的山溝與銳利的稜線
export function hillGrid() {
  if (hill) return hill; const { nx, nz, s } = HILL, N = nx * nz, h = new Float64Array(N), E = new Float32Array(N), fix = new Uint8Array(N), rec = new Int32Array(N), A = new Float64Array(N), D = new Float32Array(N), ord = new Int32Array(N), head = new Int32Array(N), next = new Int32Array(N);
  const B = new Float32Array(N), G = new Float32Array(N), X = new Float32Array(N), KS = new Float32Array(N);
  for (let j = 0, k = 0; j < nz; j++) for (let i = 0; i < nx; i++, k++) {
    const x = HILL.x0 + i * s, z = HILL.z0 + j * s, [u, v] = toUV(x, z), dv = Math.max(0, Math.abs(v) - 318), dw = Math.max(0, PLAIN.u0 - u), de = Math.max(0, u - PLAIN.u1);
    B[k] = base(clamp(u, -900, 900), clamp(v, -330, 330)); const low = fbm(x * .0011 + 5, z * .0011 - 3, 4), mass = .45 + 1.1 * smooth(.30, .72, fbm(x * .0023 + 31, z * .0023 + 12, 3)), ravine = Math.exp(-((v / 70) ** 2));
    E[k] = (smooth(4, 420, dv) * (95 + 150 * low) + smooth(300, 1200, dv) * 150 + smooth(40, 640, de) * 215 * (1 - .62 * ravine) + smooth(700, 1400, de) * 120) * mass + smooth(60, 800, dw) * 20 * low;
    // 谷口：兩側的山往中間收，北側有一道稜線擋住機甲的下半身
    G[k] = Math.exp(-(((x + 945 + 150 * (fbm(z * .0052 + 4.4, x * .002 + 1.7, 3) - .5)) / 120) ** 2)) * smooth(30, 120, Math.abs(z + 20) - (z < 0 ? 0 : 60)) * (z < 0 ? 58 : 46) * (.22 + 1.45 * ridged(x * .0034 + 3.1, z * .0058 + 8.2, 6)) /* 西側谷口的小山：要有峰有鞍，不能是一條平頂 */ * smooth(0, 60, dw + dv * .3);
    const ed = Math.min(i, nx - 1 - i, j, nz - 1 - j) * s; X[k] = ed; fix[k] = (dv + dw + de <= 0 || ed <= 0) ? 1 : 0; KS[k] = .55 + .9 * fbm(x * .006 + 3, z * .006 + 70, 3);
    h[k] = fix[k] ? 0 : E[k] * (.30 + .5 * fbm(x * .0042 - 9, z * .0042 + 21, 5)) + Math.min(dv + dw + de, 400) * .04;
  }
  const nb = [-1, 1, -nx, nx, -nx - 1, -nx + 1, nx - 1, nx + 1], nd = [1, 1, 1, 1, Math.SQRT2, Math.SQRT2, Math.SQRT2, Math.SQRT2].map(v => v * s);
  for (let it = 0; it < 16; it++) {
    head.fill(-1); let n = 0;
    for (let k = 0; k < N; k++) { A[k] = s * s; rec[k] = k; if (fix[k]) continue; let b = 0; for (let q = 0; q < 8; q++) { const m = k + nb[q], g = (h[k] - h[m]) / nd[q] * (.78 + .44 * hash2(k * 8 + q, 5)); if (g > b) { b = g; rec[k] = m; D[k] = nd[q]; } } }
    for (let k = N - 1; k >= 0; k--) if (rec[k] !== k) { next[k] = head[rec[k]]; head[rec[k]] = k; }
    for (let k = 0; k < N; k++) if (rec[k] === k) { let a = n; ord[n++] = k; while (a < n) { for (let c = head[ord[a]]; c >= 0; c = next[c]) ord[n++] = c; a++; } } // 由出水口往上游排好
    for (let a = N - 1; a >= 0; a--) { const k = ord[a]; if (rec[k] !== k) A[rec[k]] += A[k]; }
    for (let a = 0; a < N; a++) { const k = ord[a], r = rec[k]; if (fix[k]) continue; const U = E[k] * .16; if (r === k) { h[k] += U * .3; continue; } const F = HP[0] * KS[k] * Math.pow(A[k], HP[1]) / D[k]; h[k] = Math.min((h[k] + U + F * h[r]) / (1 + F), h[r] + HP[2] * D[k]); }
  }
  for (let p = 0; p < 2; p++) { D.set(h); for (let k = nx; k < N - nx; k++) if (!fix[k]) h[k] = D[k] * .5 + (D[k - 1] + D[k + 1] + D[k - nx] + D[k + nx]) * .125; } // 山坡土石緩緩滑落，溝底與稜線變圓一點
  let a = 0, b = 0; for (let k = 0; k < N; k++) if (E[k] > 60) { a += h[k]; b += E[k]; } const sc = Math.min(1.25, b / a * HP[3]);
  hill = new Float32Array(N); for (let j = 0, k = 0; j < nz; j++) for (let i = 0; i < nx; i++, k++) { let v = h[k]; if (i && j && i < nx - 1 && j < nz - 1) v = v * .46 + (h[k - 1] + h[k + 1] + h[k - nx] + h[k + nx]) * .09 + (h[k - nx - 1] + h[k - nx + 1] + h[k + nx - 1] + h[k + nx + 1]) * .045; // 網格邊緣慢慢降到田面以下，遠山接手，不然會看到一道平頂的牆
    hill[k] = B[k] + (v * sc + G[k]) * smooth(0, 620, X[k]) - 40 * (1 - smooth(0, 300, X[k])); }
  return hill;
}
export function hillAt(x, z) {
  const g = hillGrid(); let fx = clamp((x - HILL.x0) / HILL.s, 0, HILL.nx - 1.001), fz = clamp((z - HILL.z0) / HILL.s, 0, HILL.nz - 1.001);
  const i = Math.floor(fx), j = Math.floor(fz); fx -= i; fz -= j; const k = j * HILL.nx + i;
  return (g[k] * (1 - fx) + g[k + 1] * fx) * (1 - fz) + (g[k + HILL.nx] * (1 - fx) + g[k + HILL.nx + 1] * fx) * fz;
}
// 分隔帶斷面。s 為相對中心的 v 位移，b 為該處平滑地面高
export function sepProfile(type, s, b) {
  if (type === T_CANAL) { const a = Math.abs(s); return b + 0.28 - 1.65 * (1 - smooth(CANAL_HW - 0.05, CANAL_HW + 0.06, a)); }
  if (type === T_ROAD) return b + 0.38;
  if (type === T_RC) { const a = Math.abs(s - CANAL_OFF); return b + 0.38 - 0.1 * smooth(0.0, 0.6, Math.abs(s - 0.4) < 0.6 ? 0.6 - Math.abs(s - 0.4) : 0) - 1.7 * (1 - smooth(CANAL_HW - 0.05, CANAL_HW + 0.06, a)); }
  return b + 0.3;
}
const _uv = [0, 0];
export function plainHeight(u, v) {
  const r = rowOf(v), c = colOf(r, u), L = level(r, c);
  let h = L;
  for (let k = 0; k < 2; k++) { // 直向田埂（橫越 u）
    const e = edge(r, c + k), hw = edgeHW(c + k), d = Math.abs(u - e), Ln = level(r, c + (k ? 1 : -1));
    const top = isCross(c + k) ? base(e, v) + 0.36 : Math.max(L, Ln) + 0.28;
    h = Math.max(h, L + (top - L) * (1 - smooth(hw, hw + 0.45, d)));
  }
  for (let k = 0; k < 2; k++) { // 橫向分隔帶
    const S = SEPS[r + k], s = v - S[0], d = Math.abs(s), b = base(u, S[0]);
    if (S[2] === T_BUND) { const top = Math.max(L, level(r + (k ? 1 : -1), colOf(clamp(r + (k ? 1 : -1), 0, ROWS - 1), u))) + 0.28; h = Math.max(h, L + (top - L) * (1 - smooth(S[1], S[1] + 0.45, d))); }
    else if (d < S[1]) { h = sepProfile(S[2], s, b); if (S[2] === T_ROAD || (S[2] === T_RC && s < 0)) h -= 0.08 * smooth(S[1] - 0.7, S[1], d); } // 路肩斜下去接田埂坡，不要直直落下一階
    else h = Math.max(h, L + (b + 0.3 - L) * (1 - smooth(S[1], S[1] + 0.6, d)));
  }
  return h;
}
// 靜態地面高（不含腳印）
export function groundHeight(x, z) {
  toUV(x, z, _uv); const u = _uv[0], v = _uv[1];
  const out = Math.max(Math.max(PLAIN.u0 - u, u - PLAIN.u1), Math.max(V0 - v, v - V1));
  if (out <= 0) return plainHeight(u, v);
  const m = smooth(0, 16, out), hh = hillAt(x, z);
  return m >= 1 ? hh : lerp(plainHeight(clamp(u, PLAIN.u0 + 0.01, PLAIN.u1 - 0.01), clamp(v, V0 + 0.01, V1 - 0.01)), hh, m);
}
// 這一點是什麼地方：paddy / bund / road / canal / hill
export function placeAt(x, z, o = {}) {
  toUV(x, z, _uv); const u = _uv[0], v = _uv[1]; o.u = u; o.v = v; o.paddy = -1; o.canal = false; o.sep = -1;
  if (!inPlain(u, v)) { o.kind = 'hill'; return o; }
  const r = rowOf(v), c = colOf(r, u);
  for (let k = 0; k < 2; k++) {
    const S = SEPS[r + k], s = v - S[0];
    if (Math.abs(s) < S[1]) {
      o.sep = r + k; const cs = S[2] === T_CANAL ? s : S[2] === T_RC ? s - CANAL_OFF : 99;
      if (Math.abs(cs) < CANAL_HW) { o.kind = 'canal'; o.canal = true; } else o.kind = S[2] === T_ROAD || S[2] === T_RC ? 'road' : 'bund'; return o;
    }
    if (Math.abs(u - edge(r, c + k)) < edgeHW(c + k)) { o.kind = isCross(c + k) ? 'road' : 'bund'; return o; }
  }
  if (isYard[r * COLS + c]) { o.kind = 'road'; return o; }
  o.kind = 'paddy'; o.paddy = r * COLS + c; return o;
}
export const canalSeps = SEPS.map((s, i) => [s, i]).filter(([s]) => s[2] === T_CANAL || s[2] === T_RC).map(([s, i]) => ({ i, v: s[0] + (s[2] === T_RC ? CANAL_OFF : 0) }));

const f = x => { const s = String(+x.toFixed(6)), t = s.includes(".") || s.includes("e") ? s : s + ".0"; return x < 0 ? `(${t})` : t; };
// 同一份公式的 GLSL 版（tests/layout.mjs 不能跑 GLSL，畫面端用 ?check=height 比對）
export const layoutGLSL = /* glsl */`
#define ROWS ${ROWS}
#define COLS ${COLS}
uniform highp sampler2D tLay;   // x:左緣 u  y:田面高  z:亂數  w:右緣 u
uniform highp sampler2D tHill;
const vec3 SEP[${SEPS.length}] = vec3[${SEPS.length}](${SEPS.map(s => `vec3(${f(s[0])},${f(s[1])},${f(s[2])})`).join(',')});
float cV(float x){ return 24.*sin(x*.0042+.6)+9.*sin(x*.0107+2.1); }
float dU(float v){ return 9.*sin(v*.0117+1.)+4.*sin(v*.027); }
vec2 toUV(vec2 p){ float v=p.y-cV(p.x); return vec2(p.x+dU(v),v); }
vec2 toXZ(vec2 q){ float x=q.x-dU(q.y); return vec2(x,q.y+cV(x)); }
float baseH(float u,float v){ return 12.+.0125*u+.000048*v*v+.55*sin(u*.009+v*.013)+.35*sin(v*.021-u*.004); }
bool isCross(int i){ return i%16==8; }
float edgeHW(int i){ return isCross(i)?1.9:.4; }
vec4 lay(int r,int c){ return texelFetch(tLay,ivec2(clamp(c,0,COLS-1),clamp(r,0,ROWS-1)),0); }
int rowOf(float v){ for(int r=0;r<ROWS;r++) if(v<SEP[r+1].x) return r; return ROWS-1; }
int colOf(int r,float u){ int c=clamp(int(floor((u-${f(PLAIN.u0)})/${f(PITCH)})),0,COLS-1); vec4 l=lay(r,c); if(u<l.x) c--; else if(u>=l.w) c++; return clamp(c,0,COLS-1); }
float ss(float a,float b,float x){ return smoothstep(a,b,x); }
float gNoCarve=0.;
float hillH(vec2 p){ vec2 f=clamp((p-vec2(${f(HILL.x0)},${f(HILL.z0)}))/${f(HILL.s)},vec2(0.),vec2(${f(HILL.nx - 1.001)},${f(HILL.nz - 1.001)})); ivec2 i=ivec2(floor(f)); f-=vec2(i);
  float a=texelFetch(tHill,i,0).r,b=texelFetch(tHill,i+ivec2(1,0),0).r,c=texelFetch(tHill,i+ivec2(0,1),0).r,d=texelFetch(tHill,i+ivec2(1,1),0).r; return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
float sepProfile(float ty,float s,float b){
  if(gNoCarve>.5) return b+(ty==3.?.38:ty==2.?.38:.28);
  if(ty==1.){ return b+.28-1.65*(1.-ss(${f(CANAL_HW - 0.05)},${f(CANAL_HW + 0.06)},abs(s))); }
  if(ty==2.) return b+.38;
  if(ty==3.){ float a=abs(s-${f(CANAL_OFF)}); return b+.38-.1*ss(0.,.6,max(0.,.6-abs(s-.4)))-1.7*(1.-ss(${f(CANAL_HW - 0.05)},${f(CANAL_HW + 0.06)},a)); }
  return b+.3; }
// 回傳：x 高度、y 種類（0 田 1 田埂 2 農路 3 圳壁 4 圳底）、z 到最近邊的距離、w 田面高
vec4 plainInfo(float u,float v){
  int r=rowOf(v),c=colOf(r,u); vec4 l=lay(r,c); float L=l.y,h=L,kind=0.,ed=1e3;
  for(int k=0;k<2;k++){ float e=k==0?l.x:l.w; float hw=edgeHW(c+k),d=abs(u-e),Ln=lay(r,c+(k==1?1:-1)).y; bool X=isCross(c+k);
    float top=X?baseH(e,v)+.36:max(L,Ln)+.28; float w=1.-ss(hw,hw+.45,d); h=max(h,L+(top-L)*w); if(d<hw+.3) kind=X?2.:1.; ed=min(ed,d-hw); }
  for(int k=0;k<2;k++){ vec3 S=SEP[r+k]; float s=v-S.x,d=abs(s),b=baseH(u,S.x);
    if(S.z==0.){ int rn=clamp(r+(k==1?1:-1),0,ROWS-1); float top=max(L,lay(rn,colOf(rn,u)).y)+.28; h=max(h,L+(top-L)*(1.-ss(S.y,S.y+.45,d))); if(d<S.y+.3) kind=1.; }
    else if(d<S.y){ h=sepProfile(S.z,s,b); if(S.z==2.||(S.z==3.&&s<0.)) h-=.08*ss(S.y-.7,S.y,d); float cs=S.z==1.?abs(s):S.z==3.?abs(s-${f(CANAL_OFF)}):9.; kind=cs<${f(CANAL_HW)}?4.:cs<${f(CANAL_HW + 0.32)}?3.:(S.z==1.?1.:2.); if(S.z==3.&&s>.0&&kind==2.) kind=1.; }
    else { h=max(h,L+(b+.3-L)*(1.-ss(S.y,S.y+.6,d))); if(d<S.y+.35) kind=1.; }
    ed=min(ed,d-S.y); }
  return vec4(h,kind,ed,L); }
vec4 groundInfo(vec2 p){ vec2 q=toUV(p); float o=max(max(${f(PLAIN.u0)}-q.x,q.x-${f(PLAIN.u1)}),max(${f(V0)}-q.y,q.y-${f(V1)}));
  if(o<=0.) return plainInfo(q.x,q.y); float m=ss(0.,16.,o),hh=hillH(p); if(m>=1.) return vec4(hh,5.,1e3,hh);
  vec4 a=plainInfo(clamp(q.x,${f(PLAIN.u0 + 0.01)},${f(PLAIN.u1 - 0.01)}),clamp(q.y,${f(V0 + 0.01)},${f(V1 - 0.01)})); return vec4(mix(a.x,hh,m),5.,1e3,a.w); }
float groundH(vec2 p){ return groundInfo(p).x; }
bool plainCanal(vec2 p){ vec2 q=toUV(p); if(q.x<${f(PLAIN.u0 - 13)}||q.x>${f(PLAIN.u1 + 13)}) return false; for(int i=0;i<ROWS+1;i++){ if(SEP[i].z==1.||SEP[i].z==3.){ float s=abs(q.y-SEP[i].x-(SEP[i].z==3.?${f(CANAL_OFF)}:0.)); if(s<${f(CANAL_HW + 0.2)}) return true; } } return false; }
`;
