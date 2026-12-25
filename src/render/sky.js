// 天空：同一顆太陽，兩邊季節各自的天色與雲。雲層高度上算出這個方向落在交界哪一側，所以天也會裂開
import * as THREE from 'three';
import { U, pars } from './shared.js';
import { rng } from '../sim/rng.js';
export const cloudU = { tCloud: { value: null } };
export const skyGLSL = /* glsl */`
uniform sampler2D tCloud;
float nS(vec2 p){ vec2 i=floor(p),f=p-i; f=f*f*(3.-2.*f); ivec2 a=ivec2(i)&255,b=ivec2(i+1.)&255; return mix(mix(texelFetch(tNoise,a,0).g,texelFetch(tNoise,ivec2(b.x,a.y),0).g,f.x),mix(texelFetch(tNoise,ivec2(a.x,b.y),0).g,texelFetch(tNoise,b,0).g,f.x),f.y); }
float fbmS(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*nS(p+64.); a*=.5; p=p*2.03+17.3; } return s/.9375; }
vec3 pal(vec4 w,vec3 a,vec3 b,vec3 c,vec3 d){ return a*w.x+b*w.y+c*w.z+d*w.w; }
float gSt; vec4 skA(float d){ float R=uWv.x*2.5-300.; return uWv.x>2900.?uSA:mix(uSA,uSA0,smoothstep(R-500.,R+500.,d)); } vec4 skB(float d){ float R=uWv.y*2.5-300.; return uWv.y>2900.?uSB:mix(uSB,uSB0,smoothstep(R-500.,R+500.,d)); }
vec4 skySeason(vec3 d,vec3 ro){ float t=520./max(d.y+.055,.02); t=min(t,5200.); vec2 p=ro.xz+d.xz*t; float s=dot(p-uB.xy,uB.zw)+(n2(p*.002+3.)-.5)*420.+(n2(p*.009)-.5)*120.+(n2(vec2(d.y*7.+2.,3.5))-.5)*.62*t+(n2(vec2(d.y*21.+8.,7.5))-.5)*.22*t; float wd=260.+.10*t; gSt=smoothstep(-wd,wd,s); return mix(skA(-s),skB(s),gSt); }
vec3 skyBase(vec3 d,vec4 w,float storm){
  float y=max(d.y,0.),mu=max(dot(d,uSun),0.),az=max(0.,dot(normalize(d.xz+1e-4),normalize(uSun.xz)));
  vec3 zen=pal(w,vec3(.20,.31,.47),vec3(.105,.235,.47),vec3(.12,.24,.46),vec3(.27,.33,.41));
  vec3 hor=pal(w,vec3(.70,.70,.68),vec3(.60,.67,.70),vec3(.90,.74,.55),vec3(.54,.60,.68));
  vec3 sun=pal(w,vec3(1.75,1.12,.70),vec3(2.1,1.18,.56),vec3(2.9,1.52,.56),vec3(.95,.84,.78));
  float k=exp(-y*pal(w,vec3(3.6),vec3(4.4),vec3(5.),vec3(2.6)).x); { float an=max(-dot(normalize(vec2(d.x,d.z)+1e-5),normalize(uSun.xz)),0.); an*=an; hor=mix(hor,hor*pal(w,vec3(1.20,.98,.92),vec3(1.14,.97,.93),vec3(1.10,.95,.92),vec3(.98,.98,1.04)),an); zen=mix(zen,zen*pal(w,vec3(.80,.94,1.12),vec3(.95,1.,1.08),vec3(1.,1.,1.08),vec3(1.)),an); } vec3 c=mix(zen,hor,k);
  c=mix(c,sun,pow(az,2.5)*exp(-y*6.5)*.62); c+=sun*(pow(mu,9.)*.22+pow(mu,90.)*.55);
  c=mix(c,vec3(.180,.212,.232)+hor*.17*k+sun*.12*pow(az,3.)*k,storm*w.y*.88);
  return c; }
vec3 skyFull(vec3 d,vec3 ro,bool disk){
  vec4 w=skySeason(d,ro); float storm=w.y*mix(uOver.x,uOver.y,gSt); vec3 c=skyBase(d,w,storm);
  float mu=max(dot(d,uSun),0.); vec3 sunC=pal(w,vec3(1.,.80,.58),vec3(1.,.74,.44),vec3(1.,.70,.36),vec3(.75,.78,.85));
  float sdk=0.,ca=0.; if(disk) sdk=smoothstep(.99985,.99994,mu)*pal(w,vec3(30.),vec3(45.),vec3(70.),vec3(3.)).x*(1.-storm);
  if(d.y>.0){ // 高層卷雲：順風拉長的薄絲
    vec3 bright=pal(w,vec3(1.05,.93,.84),vec3(1.35,1.02,.74),vec3(1.6,1.08,.66),vec3(.66,.71,.78))*(1.-.82*storm); vec2 h=d.xz/(d.y+.16); h=vec2(h.x*.55+h.y*.25,h.y*1.9-h.x*.5)+uTime*.0009; float q=fbmS(h*1.3+vec2(fbmS(h*2.1),fbmS(h*2.1+7.))*.55); float ci=smoothstep(.50,.80,q)*(.35+.65*fbmS(h*vec2(3.,11.))); c=mix(c,bright*1.05,ci*.55*smoothstep(.02,.2,d.y)*pal(w,vec3(.35),vec3(.3),vec3(.9),vec3(.0)).x*(1.-storm)); }
  if(d.y>-.02){ vec2 cu=vec2(atan(d.z,d.x)/6.28318+.5,sqrt(max(d.y,0.))),cp=1./vec2(textureSize(tCloud,0)); vec4 cl=textureLod(tCloud,cu,0.)*.25; cl+=.125*(textureLod(tCloud,cu+cp*vec2(1.,0.),0.)+textureLod(tCloud,cu-cp*vec2(1.,0.),0.)+textureLod(tCloud,cu+cp*vec2(0.,1.),0.)+textureLod(tCloud,cu-cp*vec2(0.,1.),0.)); cl+=.0625*(textureLod(tCloud,cu+cp,0.)+textureLod(tCloud,cu-cp,0.)+textureLod(tCloud,cu+cp*vec2(1.,-1.),0.)+textureLod(tCloud,cu+cp*vec2(-1.,1.),0.)); c=c*(1.-cl.a)+cl.rgb; ca=cl.a; }
  if(disk){ float th=1.-ca,gl=(pow(mu,1800.)*1.5+pow(mu,260.)*.42+pow(mu,48.)*.10)*(1.-storm); c+=sunC*(sdk*th*th*th+gl*mix(.55,1.,th)*pal(w,vec3(.9),vec3(1.1),vec3(1.5),vec3(.5)).x); } // 被雲遮住時盤面化開成一團光，不留硬邊
  if(storm>.01&&d.y>.0){ // 颱風：低空碎雲繞著遠處的風眼彎成一道道雲帶，亮縫與黑底交錯，跑得很快
    vec2 h=d.xz/(d.y+.13),ed=normalize(uSun.xz+vec2(.0,-.35)),ec=ed*3.6,rl=h-ec; float r=length(rl),a=atan(dot(rl,vec2(-ed.y,ed.x)),-dot(rl,ed)); float sp=a*2.1+log(r+.25)*2.4; vec2 q=vec2(sp*1.15+uTime*.045,r*.95-uTime*.012); float w0=fbmS(q*1.6),b=fbmS(q*vec2(.9,2.1)+w0*.9),f=fbmS(q*vec2(3.1,6.5)+w0*2.+uTime*.02);
    float dk=smoothstep(.40,.66,b*.72+f*.34),lt=smoothstep(.50,.32,b*.72+f*.30),el=smoothstep(.0,.10,d.y)*storm; c=mix(c,c*vec3(.34,.38,.43)+vec3(.006,.009,.012),dk*.80*el); c+=vec3(.085,.105,.108)*lt*el*(.5+.8*f)*(1.+1.2*pow(max(dot(normalize(d.xz),normalize(uSun.xz)),0.),4.)*vec3(1.2,1.,.7)); c*=mix(1.,.80+.30*smoothstep(.0,.35,d.y),storm*.6); }
  c+=uFlash*vec3(.5,.6,.8)*(.4+.6*n2(d.xz*3.)); return c; }
// 空氣：每季的霧色與濃度
vec3 fogCol(vec3 d,vec4 w,float storm){ vec3 e=normalize(vec3(d.x,.045,d.z)); return skyBase(e,w,storm)*pal(w,vec3(.92),vec3(.80),vec3(.82),vec3(.95))*(1.-.42*storm); }
float fogDen(vec4 w,float ov){ return dot(w,vec4(.00054,.00056,.00055,.00118))*(1.+ov*(w.w*5.+w.y*3.2+w.x*1.)); }
`;
export class Sky {
  constructor(scene) {
    this.mat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: Object.assign({ uDisk: { value: 1 } }, U, cloudU), vertexShader: 'varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }',
      fragmentShader: `precision highp float; varying vec3 vD; uniform float uDisk; ${pars}\n${skyGLSL}\nvoid main(){ vec3 d=normalize(vD); if(d.y<-.02) d=normalize(vec3(d.x,.0,d.z)); gl_FragColor=vec4(skyFull(d,uCam,uDisk>.5),1.); }` });
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(10, 48, 24), this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = -10; this.mesh.layers.enable(1); scene.add(this.mesh);
  }
  // 環境反射用的小張天空
  makeEnv(renderer, pm) { const s = new THREE.Scene(), m = new THREE.Mesh(this.mesh.geometry, this.mat); s.add(m); this.mat.uniforms.uDisk.value = 0; const rt = pm.fromScene(s, 0, .1, 100); this.mat.uniforms.uDisk.value = 1; return rt; }
}

// 可重複的 3D 雜訊：R 為柏林＋細胞（雲的團塊）、G 為較細的細胞（邊緣侵蝕）
function noise3D(n = 64) {
  const R = rng(4242), d = new Uint8Array(n * n * n * 2), cell = (f) => { const p = new Float32Array(f * f * f * 3).map(() => R()); return (x, y, z) => { const X = x * f, Y = y * f, Z = z * f, i = Math.floor(X), j = Math.floor(Y), k = Math.floor(Z); let m = 9; for (let c = -1; c < 2; c++) for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) { const q = (((k + c + f) % f) * f + ((j + b + f) % f)) * f + ((i + a + f) % f), dx = i + a + p[q * 3] - X, dy = j + b + p[q * 3 + 1] - Y, dz = k + c + p[q * 3 + 2] - Z, e = dx * dx + dy * dy + dz * dz; if (e < m) m = e; } return 1 - Math.min(1, Math.sqrt(m)); }; };
  const val = (f) => { const p = new Float32Array(f * f * f).map(() => R()), s = t => t * t * (3 - 2 * t); return (x, y, z) => { const X = x * f, Y = y * f, Z = z * f, i = Math.floor(X), j = Math.floor(Y), k = Math.floor(Z), a = s(X - i), b = s(Y - j), c = s(Z - k); const g = (A, B, C) => p[(((k + C) % f) * f + ((j + B) % f)) * f + ((i + A) % f)]; const l = (u, v, t) => u + (v - u) * t; return l(l(l(g(0, 0, 0), g(1, 0, 0), a), l(g(0, 1, 0), g(1, 1, 0), a), b), l(l(g(0, 0, 1), g(1, 0, 1), a), l(g(0, 1, 1), g(1, 1, 1), a), b), c); }; };
  const c1 = cell(4), c2 = cell(8), c3 = cell(14), v1 = val(4), v2 = val(8), v3 = val(16); for (let k = 0, o = 0; k < n; k++) for (let j = 0; j < n; j++) for (let i = 0; i < n; i++, o += 2) { const x = i / n, y = j / n, z = k / n; const v = v1(x, y, z) * .5 + v2(x, y, z) * .3 + v3(x, y, z) * .2, w = c1(x, y, z) * .6 + c2(x, y, z) * .4; d[o] = Math.min(255, (v * .45 + w * .62) * 255); d[o + 1] = Math.min(255, (c2(x, y, z) * .35 + c3(x, y, z) * .65) * 255); }
  const t = new THREE.Data3DTexture(d, n, n, n); t.format = THREE.RGFormat; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.unpackAlignment = 1; t.needsUpdate = true; return t;
}
export class Clouds {
  constructor(q) {
    const [w, h, st, sl] = q.cloud; this.w = w; this.h = h; this.sl = sl; this.k = 0; const mk = () => { const t = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false }); t.texture.wrapS = THREE.RepeatWrapping; return t; };
    // 每格只算一條直條。整輪用同一組凍結的參數畫在背面，畫完才換上，並從上一張慢慢淡過來；不然換季、打雷時新舊直條並排會看到接縫
    this.rt = mk(); this.prev = mk(); this.cur = mk(); this.back = mk(); cloudU.tCloud.value = this.rt.texture; this.fz = {}; for (const k in U) { const v = U[k].value; this.fz[k] = typeof v === 'number' ? { value: v } : v?.clone && !v.isTexture ? { value: v.clone() } : U[k]; } this.fz.uFlash = { value: 0 };
    this.mixU = { a: { value: null }, b: { value: null }, f: { value: 1 }, uFlash: U.uFlash }; const mm = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: this.mixU, vertexShader: 'varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: 'varying vec2 vU; uniform sampler2D a,b; uniform float f,uFlash; void main(){ vec4 c=mix(texture2D(a,vU),texture2D(b,vU),f); c.rgb+=uFlash*vec3(1.1,1.3,1.8)*.6*c.a; gl_FragColor=c; }' })); mm.frustumCulled = false; this.ms = new THREE.Scene(); this.ms.add(mm);
    this.mat = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: Object.assign({ t3: { value: noise3D() }, tCloud: { value: null } }, this.fz), vertexShader: 'varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: `precision highp float; precision highp sampler3D; varying vec2 vU; uniform sampler3D t3; ${pars}\n${skyGLSL}
vec4 wAt(vec2 p){ float s=dot(p-uB.xy,uB.zw)+(texture(t3,vec3(p*.00013,.3)).r-.5)*2300.+(texture(t3,vec3(p*.00052,.7)).r-.5)*900.; float lc=length(p-uCam.xz); s+=(n2(vec2(2800./(lc+500.)*7.+2.,3.5))-.5)*.62*lc; float wd=420.+.09*lc; gSt=smoothstep(-wd,wd,s); return mix(skA(-s),skB(s),gSt); }
float stormAt(vec4 w){ return w.y*mix(uOver.x,uOver.y,gSt); }
float dens(vec3 p,vec4 w,float storm,bool fine){ float b=mix(dot(w,vec4(900.,820.,1150.,640.)),520.,storm),th=mix(dot(w,vec4(620.,1500.,320.,760.)),1700.,storm); float h=(p.y-b)/th; if(h<0.||h>1.) return 0.; vec3 q=p-vec3(uGust.x,0.,uGust.y)*.7; float big=texture(t3,q*vec3(.000062,.0001,.000062)).r; float cov=mix(dot(w,vec4(.54,.62,.30,.80)),1.07,storm); float prof=smoothstep(0.,.10,h)*mix(smoothstep(1.,.35,h),smoothstep(1.,.70,h),w.y); float d=texture(t3,q*vec3(.00021,.00030,.00021)).r*.50+texture(t3,q*vec3(.00058,.00066,.00058)).r*.22+big*.46; d=d-(1.06-cov*.78); d=d*prof*3.6-(1.-prof)*.28; if(d<=0.) return 0.; if(fine){ float e=texture(t3,q*.0017).g*.60+texture(t3,q*.0051).g*.40; d-=(1.-e)*.62*(1.-smoothstep(.1,1.,d))*mix(1.,.45,w.w); } return clamp(d,0.,1.)*mix(1.,.55,w.w); }
void main(){ float el=vU.y*vU.y,az=(vU.x-.5)*6.28318; vec3 d=vec3(cos(az)*sqrt(max(0.,1.-el*el)),el,sin(az)*sqrt(max(0.,1.-el*el))); vec3 ro=vec3(uCam.x,uCam.y-10.,uCam.z); float dy=max(d.y+.018,.004); float t0=500./dy,t1=2350./dy; float far=26000.; if(t0>far){ gl_FragColor=vec4(0.); return; } t1=min(t1,far); 
 float N=${st}.; float jt=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); vec3 L=vec3(0.); float T=1.; float mu=dot(d,uSun); float ph=mix(.55+.45*mu*mu,1.9*pow(max(mu,0.),7.)+.35,.6); float stp=(t1-t0)/N; float tl=0.;
 for(int i=0;i<${st};i++){ float t=t0+(float(i)+jt)*stp; vec3 p=ro+d*t; p.y=t*dy; vec4 w=wAt(p.xz); float so=stormAt(w); float de=dens(p,w,so,true); if(de>.003){ if(tl==0.) tl=t; float od=0.; vec3 sd=normalize(vec3(uSun.x,uSun.y+.16,uSun.z)); for(int k=0;k<5;k++){ float ls=45.*pow(1.95,float(k)); od+=dens(p+sd*ls,w,so,k<2)*ls; } float be=exp(-od*.0068)+.32*exp(-od*.0014); float pw=1.-exp(-de*9.); 
   vec3 sc=pal(w,vec3(2.0,1.42,.98),vec3(2.7,1.75,1.05),vec3(3.2,1.85,.92),vec3(1.02,.96,.92))*mix(1.,.16,so); float hh=clamp((p.y-500.)/1700.,0.,1.); vec3 am=pal(w,vec3(.40,.44,.52),vec3(.30,.37,.50),vec3(.42,.40,.47),vec3(.36,.43,.54))*(.55+.85*hh)*mix(1.,.62*(.45+1.1*smoothstep(.3,.75,texture(t3,p*vec3(.00016,.0004,.00034)+.4).r)),so);
   vec3 lum=sc*be*ph*mix(.6,1.,pw)+am; lum+=uFlash*vec3(1.1,1.3,1.8)*(.3+de); float a=1.-exp(-de*min(stp,260.)*.016); L+=T*a*lum; T*=1.-a; if(T<.02) break; } }
 float al=1.-T; if(al>.001){ vec4 w=wAt(ro.xz+d.xz*tl); float so=stormAt(w); float hz=1.-exp(-tl*mix(.000085,.00013,w.w+w.x*.5)); vec3 b=skyBase(d,w,so); L=mix(L,b*al,hz); al*=smoothstep(far,far*.55,tl); L*=smoothstep(far,far*.55,tl); } gl_FragColor=vec4(L,al); }` });
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.sc = new THREE.Scene(); const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mat); m.frustumCulled = false; this.sc.add(m); this.full = true;
  }
  freeze() { for (const k in this.fz) { if (k === 'uFlash' || this.fz[k] === U[k]) continue; const v = U[k].value; if (typeof v === 'number') this.fz[k].value = v; else this.fz[k].value.copy(v); } }
  slice(r, i) { const sw = Math.ceil(this.w / this.sl); this.back.scissorTest = true; this.back.scissor.set(i * sw, 0, sw, this.h); r.setRenderTarget(this.back); r.render(this.sc, this.cam); }
  render(r) {
    const t = U.uTime.value, n = this.sl; if (Math.abs(t - (this.lt ?? -9)) > .6 || this.fz.uCam.value.distanceTo(U.uCam.value) > 90) this.full = true; this.lt = t;
    if (this.full) { this.freeze(); for (let i = 0; i < n; i++) this.slice(r, i); [this.cur, this.back] = [this.back, this.cur]; this.k = 0; this.mixU.f.value = 1; this.mixU.a.value = this.mixU.b.value = this.cur.texture; this.full = false; this.solid = true; }
    else { if (this.k === 0) this.freeze(); this.slice(r, this.k++); if (!this.solid) this.mixU.f.value = this.k / n; if (this.k >= n) { this.k = 0; this.solid = false; [this.prev, this.cur, this.back] = [this.cur, this.back, this.prev]; this.mixU.a.value = this.prev.texture; this.mixU.b.value = this.cur.texture; this.mixU.f.value = 0; } }
    r.setRenderTarget(this.rt); r.render(this.ms, this.cam); r.setRenderTarget(null);
  }
}
