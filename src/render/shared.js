// 全部材質共用的 uniform、狀態貼圖與 GLSL：季節、交界、腳印、波紋、光色
import * as THREE from 'three';
import * as L from '../sim/layout.js';
import { GRID } from '../sim/climate.js';
const tex = (w, h, data, fmt = THREE.RGBAFormat, type = THREE.UnsignedByteType, filt = THREE.LinearFilter) => { const t = new THREE.DataTexture(data, w, h, fmt, type); t.minFilter = t.magFilter = filt; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t; };
const N = GRID.nx * GRID.nz;
export const S0 = new Uint8Array(N * 4), S1 = new Uint8Array(N * 4), S2 = new Uint8Array(N * 4), S3 = new Uint8Array(N * 4), PAD = new Float32Array(L.ROWS * L.COLS * 4);
const lay = new Float32Array(L.ROWS * L.COLS * 4); for (let r = 0; r < L.ROWS; r++) for (let c = 0; c < L.COLS; c++) lay.set([L.edge(r, c), L.level(r, c), L.rnds[r * L.COLS + c], L.edge(r, c + 1)], (r * L.COLS + c) * 4);
// 可重複的雜訊貼圖（四個獨立頻道，已平滑）
function noiseTex() { const n = 256, d = new Uint8Array(n * n * 4); let a = 12345; const R = () => (a = (a * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff; const lat = []; for (let c = 0; c < 4; c++) lat.push(Float32Array.from({ length: n * n }, R)); for (let c = 0; c < 4; c++) for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) d[(j * n + i) * 4 + c] = lat[c][j * n + i] * 255; const t = tex(n, n, d); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; return t; }
export const MAXP = 24, MAXR = 8;
export const U = {
  uTime: { value: 0 }, uB: { value: new THREE.Vector4(0, 0, 1, 0) }, uSA: { value: new THREE.Vector4(1, 0, 0, 0) }, uSB: { value: new THREE.Vector4(0, 1, 0, 0) }, uOver: { value: new THREE.Vector4() },
  tS0: { value: tex(GRID.nx, GRID.nz, S0) }, tS1: { value: tex(GRID.nx, GRID.nz, S1) }, tS2: { value: tex(GRID.nx, GRID.nz, S2) }, tS3: { value: tex(GRID.nx, GRID.nz, S3) },
  tPad: { value: tex(L.COLS, L.ROWS, PAD, THREE.RGBAFormat, THREE.FloatType, THREE.NearestFilter) }, tLay: { value: tex(L.COLS, L.ROWS, lay, THREE.RGBAFormat, THREE.FloatType, THREE.NearestFilter) },
  tHill: { value: tex(L.HILL.nx, L.HILL.nz, L.hillGrid(), THREE.RedFormat, THREE.FloatType, THREE.NearestFilter) }, tNoise: { value: noiseTex() },
  uSun: { value: new THREE.Vector3(-.8, .2, .3).normalize() }, uWind: { value: new THREE.Vector4(0, 1, 3, 0) }, uCam: { value: new THREE.Vector3() }, uFlash: { value: 0 }, tMS: { value: null }, uMe: { value: new THREE.Vector3() }, uMSm: { value: new THREE.Matrix4() }, uResY: { value: 1080 }, uSA0: { value: new THREE.Vector4(1, 0, 0, 0) }, uSB0: { value: new THREE.Vector4(0, 1, 0, 0) }, uWv: { value: new THREE.Vector2(1e4, 1e4) }, uGap: { value: 0 }, uGust: { value: new THREE.Vector2() },
  uPr: { value: Array.from({ length: MAXP }, () => new THREE.Vector4(0, 0, 0, 0)) }, uPr2: { value: Array.from({ length: MAXP }, () => new THREE.Vector4()) }, uNP: { value: 0 },
  uRing: { value: Array.from({ length: MAXR }, () => new THREE.Vector4(0, 0, -100, 0)) }, uFarm: { value: new THREE.Vector4() }, uMoss: { value: 0 }, uWk: { value: Array.from({ length: 10 }, () => new THREE.Vector4(0, 0, -1, 0)) }, uCart: { value: new THREE.Vector4(0, -99, 0, 0) }, tNS: { value: null }, uNS: { value: [new THREE.Matrix4(), new THREE.Matrix4()] },
};
export function syncState(w, time) {
  const c = w.cl; for (let k = 0, j = 0; k < N; k++, j += 4) {
    S0[j] = (c.T[k] + 25) * 3.6; S0[j + 1] = c.ice[k] * 1000; S0[j + 2] = c.snow[k] * 255; S0[j + 3] = Math.min(1, c.moist[k]) * 255;
    S1[j] = c.rh[k] * 230; S1[j + 1] = c.gold[k] * 255; S1[j + 2] = c.health[k] * 255; S1[j + 3] = c.flat[k] * 255;
    S2[j] = c.w0[k] * 255; S2[j + 1] = c.w1[k] * 255; S2[j + 2] = c.w2[k] * 255; S2[j + 3] = c.w3[k] * 255; S3[j] = c.crust[k] * 255; S3[j + 1] = c.frz[k] * 255; S3[j + 2] = c.smoke[k] * 255;
  }
  for (const k of ['tS0', 'tS1', 'tS2', 'tS3']) U[k].value.needsUpdate = true;
  for (let i = 0; i < c.water.length; i++) { PAD[i * 4 + 3] = L.isYard[i]; PAD[i * 4] = L.isYard[i] ? 0 : c.water[i]; /* 院子不積水 */ PAD[i * 4 + 1] = c.flow[i]; PAD[i * 4 + 2] = c.turb[i]; } U.tPad.value.needsUpdate = true;
}
const wd = {}, clampT = v => v < 0 || v > 1 ? 0 : v;
export function syncUniforms(w, time, cam, rings) {
  const c = w.cl, b = c.b; U.uTime.value = time; U.uB.value.set(b.x, b.z, Math.cos(b.a), Math.sin(b.a)); for (const [u, s] of [[U.uSA, c.season[0]], [U.uSB, c.season[1]], [U.uSA0, c.old[0]], [U.uSB0, c.old[1]]]) u.value.set(s === 0 ? 1 : 0, s === 1 ? 1 : 0, s === 2 ? 1 : 0, s === 3 ? 1 : 0); U.uWv.value.set(c.wr[0], c.wr[1]); U.uGap.value = c.dT / 40;
  U.uOver.value.set(c.over[0], c.over[1], c.storm[0], c.storm[1]); U.uCam.value.copy(cam.position); { const m = w.mech, a = m.feet[0], b = m.feet[1]; U.uMe.value.set(m.pelvis.x, (a.planted ? a.y : b.y), m.pelvis.z); } c.windAt(cam.position.x, cam.position.z, wd); U.uWind.value.set(wd.x / (wd.v + .01), wd.z / (wd.v + .01), wd.v, 0); { const h = clampT(time - (wd.t ?? time)) * (8.9 + .79 * wd.v); wd.t = time; U.uGust.value.x += U.uWind.value.x * h; U.uGust.value.y += U.uWind.value.y * h; } // 陣風走過的距離要累積；用時間乘風速的話，風速一變整片稻浪就跳
  // 挑離鏡頭最近的腳印
  const P = w.prints.map(p => [Math.hypot(p.x - cam.position.x, p.z - cam.position.z), p]).sort((a, b) => a[0] - b[0]).slice(0, MAXP); U.uNP.value = P.length; P.forEach(([, p], i) => { U.uPr.value[i].set(p.x, p.z, p.yaw, p.sink); U.uPr2.value[i].set(w.t - p.t, p.foot ? 1 : 0, 0, 0); });
  rings.forEach((r, i) => U.uRing.value[i].set(r.x, r.z, time - r.t, r.s)); const f = w.farmer; U.uFarm.value.set(f.x, f.y, f.z, f.speed); { const k = w.cart; U.uCart.value.set(k.x, k.y, k.z, k.yaw); }
}
export const pars = /* glsl */`
#ifndef PADDY_PARS
#define PADDY_PARS
precision highp sampler2D;
uniform float uResY,uTime,uFlash,uMoss; uniform vec4 uB,uSA,uSB,uSA0,uSB0,uOver,uWind,uFarm,uCart,uWk[10]; uniform vec2 uWv,uGust; uniform float uGap; uniform sampler2D tS0,tS1,tS2,tS3,tNoise; uniform highp sampler2D tPad; uniform vec3 uSun,uCam;
uniform vec4 uPr[${MAXP}],uPr2[${MAXP}],uRing[${MAXR}]; uniform int uNP;
${L.layoutGLSL}
float n2(vec2 p){ return textureLod(tNoise,(floor(p)+smoothstep(0.,1.,fract(p))+.5)/256.,0.).r; }
vec4 n4(vec2 p){ return textureLod(tNoise,(floor(p)+smoothstep(0.,1.,fract(p))+.5)/256.,0.); }
float fbm2(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*n2(p); a*=.5; p=p*2.03+17.3; } return s/.9375; }
vec2 hash22(vec2 p){ vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
vec2 guv(vec2 p){ return (p-vec2(${GRID.x0}.,${GRID.z0}.))/vec2(${GRID.nx * GRID.s}.,${GRID.nz * GRID.s}.); }
vec2 jig(vec2 p){ return p+(n4(p*.21).xy-.5)*5.+(n4(p*.9).zw-.5)*1.6; }
// 交界：負側 A、正側 B。邊緣有大小兩種起伏，不是直線
float bside(vec2 p){ return dot(p-uB.xy,uB.zw)+(n2(p*.035+7.)-.5)*16.+(n2(p*.16)-.5)*5.; }
float btide(vec2 p){ return smoothstep(-11.,11.,bside(p)); }
// 換季的第二道鋒面：離交界 d 處，還沒掃到的地方仍是舊季節
vec4 sideA(float d){ return uWv.x>2900.?uSA:mix(uSA,uSA0,smoothstep(uWv.x-16.,uWv.x+16.,d)); }
vec4 sideB(float d){ return uWv.y>2900.?uSB:mix(uSB,uSB0,smoothstep(uWv.y-16.,uWv.y+16.,d)); }
// 鋒面帶著一陣風：前緣陡、後面拖長，草木往外倒再彈回
vec2 waveAt(vec2 p){ float s=bside(p),r=s<0.?uWv.x:uWv.y; if(r>1300.) return vec2(0.); float d=abs(s)-r; d/=d>0.?6.:14.+r*.12; return uB.zw*sign(s)*exp(-d*d)*smoothstep(0.,14.,r)*smoothstep(1300.,700.,r); }
vec4 seasonAt(vec2 p){ float s=bside(p); return mix(sideA(-s),sideB(s),smoothstep(-11.,11.,s)); }
float overAt(vec2 p){ return mix(uOver.x,uOver.y,btide(p)); }
vec4 lagW(vec2 p){ vec4 w=texture(tS2,guv(jig(p))); return w/max(.001,w.x+w.y+w.z+w.w); }
// 風吹雪：順風拉長的雪帶與波紋（x 高低、yz 坡度）
vec3 driftAt(vec2 p){ vec2 d=normalize(vec2(.86,.5)),q=vec2(dot(p,d)*.30,dot(p,vec2(-d.y,d.x))); q.y+=(n2(q*.35)-.5)*2.4; float e=.12; float a=fbm2(q*.55),b=n2(vec2(q.x*2.6,q.y*3.1)); float ax=fbm2(q*.55+vec2(0.,e)),bx=n2(vec2(q.x*2.6,(q.y+e)*3.1)); float sl=(ax-a)*2.2+(bx-b)*.55; return vec3(a*.75+b*.25,-d.y*sl/e*.22,d.x*sl/e*.22); }
// 腳印：x 深度（負為擠起的泥邊）、y 內部遮罩、z 新舊
vec3 printAt(vec2 p){ float d=0.,m=0.,age=1e3; for(int i=0;i<uNP;i++){ vec2 q=p-uPr[i].xy; if(dot(q,q)>210.) continue; float c=cos(uPr[i].z),s=sin(uPr[i].z); vec2 l=vec2(q.x*c+q.y*s,-q.x*s+q.y*c); vec2 a=abs(l)-vec2(5.8,3.3); float e=length(max(a,0.))+min(max(a.x,a.y),0.)-1.2; float k=uPr[i].w; float ins=1.-smoothstep(-.7,.5,e);
  float tread=.16*k*smoothstep(.25,.75,abs(fract(l.x*.36)-.5)*2.)*step(abs(l.y),3.4)*(1.-uPr2[i].y); float rough=(n2(p*1.7)-.5)*.5; float rim=min(k,2.6)*.34*exp(-pow((e-1.25+rough)/.95,2.))*step(-.4,e);
  d=max(d,k*ins-tread*ins)-(rim>.015?rim*(1.-ins)*(.62+n2(p*.9)*.66+.42*min(abs(2.*n2(p*1.5+7.)-1.)*1.8,1.)):0.); m=max(m,ins); if(ins>.02||rim>.05) age=min(age,uPr2[i].x); } return vec3(d,m,age); }
// 落腳的波：x 徑向梯度方向乘強度（xy）、z 高度
vec3 rings(vec2 p,float speed,float wl,float life){ vec2 g=vec2(0.); float h=0.; float j=n2(p*.13+3.)*7.+n2(p*.43)*2.4,m=.08+1.5*smoothstep(.2,.85,n2(p*.075+11.)*.6+n2(p*.24+5.)*.4); /* 波峰會彎、會斷，不是一條條尺畫的線 */ for(int i=0;i<${MAXR};i++){ float t=uRing[i].z; if(t<0.||t>life) continue; vec2 q=p-uRing[i].xy; float r=length(q)+.01,front=speed*t+6.; float env=smoothstep(front+3.,front-4.,r)*smoothstep(front-60.-t*5.,front-8.,r); float a=uRing[i].w*env*exp(-t*.33)*(14./(14.+r*.35)); a*=m; float ph=(r-speed*t)*6.283/wl+j,p2=ph*1.63+j*1.3+float(i); h+=a*(sin(ph)+.4*sin(p2)); g+=q/r*a*(cos(ph)*.8+.55*cos(p2))*6.283/wl; } return vec3(g,h); }
// 地面震動傳過水田：細密的同心顫紋，波前很快、一秒多就靜下來
vec2 seis(vec2 p){ vec2 g=vec2(0.); float j=n2(p*.55+7.)*5.+n2(p*1.7)*2.2,m=.15+1.35*smoothstep(.25,.8,n2(p*.33+2.)*.6+n2(p*1.1+5.)*.4); for(int i=0;i<${MAXR};i++){ vec2 q=p-uRing[i].xy; float r=length(q)+.01,t=uRing[i].z-r/130.; if(t<0.||t>2.4) continue; float a=uRing[i].w*exp(-t*1.9)*(1.-exp(-t*16.))*(38./(38.+r)); g+=q/r*a*m*(cos(r*5.6-t*30.+j)*.6+cos(r*9.3+t*41.-j*1.4)*.4); } return g; }
// 每一季的光：太陽、天光
vec3 sunTint(vec4 w){ return w.x*vec3(1.16,1.02,.82)+w.y*vec3(1.12,1.,.80)+w.z*vec3(1.5,1.13,.66)+w.w*vec3(.66,.66,.72); }
vec3 ambTint(vec4 w){ return w.x*vec3(1.05,1.1,1.02)+w.y*vec3(.92,1.02,1.05)+w.z*vec3(1.12,1.0,.88)+w.w*vec3(.98,1.09,1.27); }
float cloudShade(vec2 p){ vec4 w=seasonAt(p+uSun.xz/max(.12,uSun.y)*220.); float n=fbm2(p*.0035-uGust*.0005); return max(.05,(1.-(w.y*.55+w.x*.25)*smoothstep(.48,.66,n))*(1.-.86*overAt(p)*w.y)); }
#endif
`;
// 農夫與搬運車專用的高解析陰影。three 的日光陰影第一層涵蓋兩百多公尺，一格 12 公分、深度偏移近 1 公尺，小腿和斗笠的影子都不見了
export class NearShadow {
  constructor(farmer, n = 1024) { this.rt = new THREE.WebGLRenderTarget(n * 2, n, { generateMipmaps: false }); const d = this.rt.depthTexture = new THREE.DepthTexture(n * 2, n, THREE.UnsignedIntType); d.compareFunction = THREE.LessEqualCompare; d.minFilter = d.magFilter = THREE.LinearFilter; this.rt.scissorTest = true; this.n = n; this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, NS_FAR); this.t = [[farmer.g, NS_H[0]], [farmer.cart, NS_H[1]]].map(([g, h]) => { const s = new THREE.Scene(); s.overrideMaterial = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, colorWrite: false }); s.matrixWorldAutoUpdate = false; s.children = [g]; return { s, g, h }; }); this.p = new THREE.Vector3(); this.b = [0, 1].map(i => new THREE.Matrix4().set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1)); }
  render(R, w) { const { rt, n, cam: c, p } = this, o = R.getRenderTarget(), u = R.shadowMap.autoUpdate, sun = U.uSun.value; R.shadowMap.autoUpdate = false; this.t.forEach((t, i) => { const q = i ? w.cart : w.farmer; t.g.updateMatrixWorld(true); p.set(q.x, q.y + .8, q.z); c.position.copy(p).addScaledVector(sun, NS_BACK); c.lookAt(p); c.left = c.bottom = -t.h; c.right = c.top = t.h; c.updateProjectionMatrix(); c.updateMatrixWorld(); U.uNS.value[i].multiplyMatrices(this.b[i], c.projectionMatrix).multiply(c.matrixWorldInverse); rt.viewport.set(i * n, 0, n, n); rt.scissor.copy(rt.viewport); R.setRenderTarget(rt); R.clear(); R.render(t.s, c); }); R.setRenderTarget(o); R.shadowMap.autoUpdate = u; U.tNS.value = rt.depthTexture; }
}
const NS_H = [1.5, 2.2], NS_FAR = 24, NS_BACK = 4;
export const nearGLSL = `uniform highp sampler2DShadow tNS; uniform mat4 uNS[2];
float nsTile(vec3 p,int i,float hw){ vec3 h=(uNS[i]*vec4(p,1.)).xyz; if(min(h.x,h.y)<.004||max(h.x,h.y)>.996||h.z<0.||h.z>1.) return 1.; float d=max(h.z*${NS_FAR.toFixed(1)}-${NS_BACK.toFixed(1)}-.3,0.),r=(.007+d*.011)/(2.*hw),a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283,s=0.; float z=h.z-(.016+d*.002)/${NS_FAR.toFixed(1)}; for(int k=0;k<14;k++){ float f=float(k)+.5,an=a+f*2.39996; vec2 u=clamp(h.xy+vec2(cos(an),sin(an))*sqrt(f/14.)*r,.002,.998); s+=texture(tNS,vec3(u.x*.5+.5*float(i),u.y,z)); } s/=14.; return mix(s,1.,smoothstep(12.,19.,d)); }
float nearSh(vec3 p){ return nsTile(p,0,${NS_H[0].toFixed(1)})*nsTile(p,1,${NS_H[1].toFixed(1)}); }`;
// 人和搬運車貼著地面的接觸陰影：太陽很低時影子離腳有一段距離，少了這層會像浮著
const contact = `{ vec3 fd=vWP-uFarm.xyz; float k=.70*exp(-dot(fd.xz,fd.xz)*5.)*smoothstep(.75,.0,abs(fd.y)); vec3 cd=vWP-uCart.xyz; if(dot(cd.xz,cd.xz)<16.){ vec2 q=vec2(cos(uCart.w),sin(uCart.w)),l=max(abs(vec2(dot(cd.xz,q),dot(cd.xz,vec2(-q.y,q.x))))-vec2(1.35,.42),0.); k=max(k,.72*exp(-dot(l,l)*7.)*smoothstep(1.1,.1,abs(cd.y))); } reflectedLight.indirectDiffuse*=1.-k; reflectedLight.indirectSpecular*=1.-k; reflectedLight.directDiffuse*=1.-k*.55; }`;
// 逆光時布料邊緣透出的夕陽
const rim = `{ vec3 rv=normalize(uCam-vWP),rn=inverseTransformDirection(normal,viewMatrix); float nv=1.-abs(dot(rn,rv)); float bk=clamp(.35-dot(rv,uSun)*.9,0.,1.),r=pow(nv,1.25)*clamp(dot(rn,uSun)*.8+.42,0.,1.)*bk; reflectedLight.directDiffuse+=st*mix(.35,1.,ns)*vec3(5.6,3.4,1.7)*r*(diffuseColor.rgb*.9+.05); /* 草編、秧苗、頭巾薄，背光時透出夕陽 */ float tr=vMt.z>5.5&&vMt.z<6.5&&vLP.x>-.13?.42:vMt.z<.5&&vMt.x>.8&&diffuseColor.g>diffuseColor.r*1.15?.9:vMt.z>4.5&&vMt.z<5.5?.16:0.; reflectedLight.directDiffuse+=st*vec3(3.6,2.3,1.1)*tr*clamp(-dot(rn,uSun)*.85+.15,0.,1.)*bk*diffuseColor.rgb; }`;
export const allU = extra => Object.assign({}, U, extra);
// 套季節光、積雪、腳濕的標準材質。o.pars/vert/normal/color/rough/post 是插入點
export function seasonMat(params, o = {}) {
  const m = new (o.lambert ? THREE.MeshLambertMaterial : THREE.MeshStandardMaterial)(params);
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U, o.uniforms || {});
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP; varying vec3 vWN;\n${o.vertSeason ? pars : ''}\n${o.vpars || ''}`)
      .replace('#include <beginnormal_vertex>', o.vnormal || '#include <beginnormal_vertex>').replace('#include <begin_vertex>', o.vert || '#include <begin_vertex>')
      .replace('#include <worldpos_vertex>', `vec4 worldPosition=vec4(transformed,1.);
#ifdef USE_INSTANCING
worldPosition=instanceMatrix*worldPosition;
#endif
worldPosition=modelMatrix*worldPosition; vWP=worldPosition.xyz; vWN=inverseTransformDirection(transformedNormal,viewMatrix); ${o.shUp ? `worldPosition.xyz+=uSun*${o.shUp.toFixed(1)};` : ''}`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP; varying vec3 vWN; float gRough=-1.; float gSnow=0.; vec4 gW; float gAO=1.; float gTrans=0.;\n${pars}\n${nearGLSL}\n${o.fpars || ''}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\ngW=seasonAt(vWP.xz); ${o.color || ''}
${o.noSnow ? '' : `{ vec4 st=texture(tS0,guv(jig(vWP.xz))); float up=normalize(vWN).y; float nn=n2(vWP.xz*3.1)*.5+n2(vWP.xz*11.+vWP.y*7.)*.5; float sn=smoothstep(.0,.35,st.z*1.35-.45+(up-.55)*.9+(nn-.5)*.55); sn*=smoothstep(.12,.45,up)*smoothstep(.02,.16,st.z); gSnow=sn; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.86,.94)*(.86+.2*nn),sn*.96); }`}${(o.key || '').startsWith('mech') ? `\nif(uMoss>0.){ float up=normalize(vWN).y; vec2 mq=abs(vWN.y)>.5?vWP.xz:vec2(vWP.x+vWP.z,vWP.y); float mn=fbm2(mq*.33)*.55+n2(mq*1.9+7.)*.27+n2(mq*6.1)*.18; float ms=smoothstep(.78-.42*uMoss,.90-.36*uMoss,mn+up*.16)*mix(.75,1.,smoothstep(0.,.6,up)); vec3 mc=(vec3(.085,.135,.035)*gW.x+vec3(.055,.105,.026)*gW.y+vec3(.20,.13,.045)*gW.z+vec3(.12,.105,.07)*gW.w)*(.55+.9*n2(mq*9.)); diffuseColor.rgb=mix(diffuseColor.rgb,mc,ms*(1.-gSnow)*.92); gSnow=max(gSnow,ms); }` : ''}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\nif(gRough>=0.) roughnessFactor=gRough; roughnessFactor=mix(roughnessFactor,.72,gSnow); ${o.rough || ''}`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>\nmetalnessFactor*=1.-gSnow; ${o.metal || ''}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${o.normal || ''}`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
{ float ns=nearSh(vWP+normalize(vWN)*.006); vec3 st=sunTint(gW)*cloudShade(vWP.xz); reflectedLight.directDiffuse*=ns; reflectedLight.directSpecular*=ns; reflectedLight.directDiffuse*=st; reflectedLight.directSpecular*=st; vec3 at=ambTint(gW)*(1.-.45*overAt(vWP.xz)*gW.y); reflectedLight.indirectDiffuse*=at*gAO; reflectedLight.indirectSpecular*=at*gAO; { float gy=.85*overAt(vWP.xz)*gW.y; vec3 lw=vec3(.3,.55,.15); reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,dot(reflectedLight.indirectSpecular,lw)*vec3(.92,1.,1.06),gy); reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,dot(reflectedLight.indirectDiffuse,lw)*mix(vec3(1.),diffuseColor.rgb/max(dot(diffuseColor.rgb,lw),1e-3),.8),gy); } reflectedLight.indirectDiffuse+=diffuseColor.rgb*uFlash*vec3(.7,.8,1.); ${o.lit || ''} ${o.key === 'farmer' ? rim : contact} }`)
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>\n${o.post || ''}`);
    if (o.hook) o.hook(sh);
  };
  m.customProgramCacheKey = () => o.key || (o.key = 'sm' + (seasonMat.n = (seasonMat.n || 0) + 1)); return m;
}
