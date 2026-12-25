// 倒下時推出去的泥水巨浪：沿著機身外圈一道會捲、會碎的牆，往外走、越走越矮。乾地上變成土塵與稻稈的滾浪
import * as THREE from 'three';
import * as L from '../sim/layout.js';
import { U, pars } from './shared.js';
import { clamp } from '../sim/rng.js';
import { SP, KD, LIFE, A0, A1, waveDist, waveH } from '../sim/surge.js';
const NU = 1100, NV = 30;
export class Wave {
  constructor(scene) {
    const g = new THREE.BufferGeometry(), P = [], I = []; for (let i = 0; i <= NU; i++) for (let k = 0; k <= NV; k++) P.push(i / NU, k / NV, 0); for (let i = 0; i < NU; i++) for (let k = 0; k < NV; k++) { const a = i * (NV + 1) + k; I.push(a, a + NV + 1, a + 1, a + 1, a + NV + 1, a + NV + 2); } g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I);
    this.u = { uO: { value: new THREE.Vector4() }, uD: { value: new THREE.Vector4(1, 0, 1, 0) } }; this.on = false;
    this.m = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, depthWrite: true, uniforms: Object.assign(this.u, U), vertexShader: `varying vec3 vP,vNn; varying vec4 vS; uniform vec4 uO,uD; ${pars}
const float LA=${(A1 - A0).toFixed(1)};
vec4 wv(float u,float v,out vec4 o){ float t=uO.w; vec2 d=uD.xy,s=vec2(-d.y,d.x),A=uO.xz+d*${A0.toFixed(1)},B=uO.xz+d*${A1.toFixed(1)}; vec2 b,n; float q,m;
 if(u<.32){ q=u/.32; b=mix(A,B,q); n=s; m=q*LA; } else if(u<.5){ q=(u-.32)/.18*3.14159; b=B; n=s*cos(q)+d*sin(q); m=LA+q*30.; } else if(u<.82){ q=(u-.5)/.32; b=mix(B,A,q); n=-s; m=LA+94.25+q*LA; } else { q=(u-.82)/.18*3.14159; b=A; n=-s*cos(q)-d*sin(q); m=2.*LA+94.25+q*30.; }
 float R0=2.*LA+188.5,fd=smoothstep(R0-14.,R0,m); float al=m; // 沿著浪走的公尺數；最後一小段接回起點
 #define N1(f,o) mix(n2(vec2(al*f,o)),n2(vec2((al-R0)*f,o)),fd)
 float c1=N1(.050,3.+uD.w),c2=N1(.135,9.+uD.w+t*.12),c3=N1(.42,t*.6+uD.w)+(N1(.95,t*1.1+uD.w)-.5)*.6; float fw=.72+.34*dot(n,d),T=max(0.,t-(1.-c1)*.18);
 float H=10.5*pow(min(1.,T/.55),1.4)*exp(-T*.33)*(.30+.70*uD.z)*(.46+.66*c1+.34*c2+.20*c3)*fw,D=7.+${SP.toFixed(1)}*(1.-exp(-${KD}*T))/${KD}*(.86+.26*c1);
 // 剖面：長長的後坡、浪頭、往前捲的水舌、內凹的前面
 float cu=smoothstep(.2,1.2,T)*(1.-smoothstep(3.2,6.,T))*(.55+.75*c2); float a,h; if(v<.62){ float k=v/.62; a=mix(-3.4,-.35,k); h=k*k*(3.-2.*k)*.98; } else if(v<.76){ float k=(v-.62)/.14; a=mix(-.35,.10+.50*cu,k); h=.98+.05*sin(k*3.14)-.20*k*k*cu; } else { float k=(v-.76)/.24; a=mix(.10+.50*cu,.62,k)-sin(k*3.14159)*.62*cu; h=mix(1.-.22*cu,0.,k*(2.-k)*.5+k*k*.5); }
 vec2 p=b+n*(D+a*max(H,.6)); float w0=min(v*8.,(1.-v)*12.); o=vec4(al,v,H,T); return vec4(p.x,-.35*(1.-clamp(w0,0.,1.))+h*H+(n2(p*.55+t)-.5)*.14*H*(1.-h*.5),p.y,D); }
void main(){ float t=uO.w,u=position.x,v=position.y; if(t<=0.||t>${LIFE}.) { gl_Position=vec4(2.,2.,2.,1.); return; } vec4 o,oo; vec3 p=wv(u,v,o).xyz; float eu=.0016,ev=.022; vec3 pu=wv(fract(u+eu),v,oo).xyz-wv(fract(u-eu+1.),v,oo).xyz,pv=wv(u,min(1.,v+ev),oo).xyz-wv(u,max(0.,v-ev),oo).xyz; vNn=normalize(cross(pu,pv)+vec3(0.,1e-5,0.)); vS=o; p.y+=groundH(p.xz); vP=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
      fragmentShader: `precision highp float; varying vec3 vP,vNn; varying vec4 vS; uniform vec4 uO,uD; ${pars}
float rg(vec2 p){ return 1.-abs(n2(p)*2.-1.); }
// 近看的細節：水面細凹凸、一張張破掉的泡沫網
float dh(vec2 q,float fA,float fB){ float h=n2(q*1.3)*.40+n2(q*vec2(3.7,3.1)+3.)*.28+(n2(q*vec2(9.7,8.1)+8.)-.5)*fA*.20; if(fB>.01) h+=(n2(q*vec2(25.,21.)+1.)-.5)*fB*.12; return h; }
float net(vec2 q,float fA,float fB){ q+=(vec2(n2(q*.9+5.),n2(q*.9+17.))-.5)*1.5+(vec2(n2(q*3.1),n2(q*3.1+9.))-.5)*.35; float a=smoothstep(.74,.97,rg(q*.9)),b=smoothstep(.70,.97,rg(q*2.3+4.)),c=mix(.3,smoothstep(.62,.95,rg(q*6.1+2.)),fA),d=mix(.5,n2(q*23.),fB); return clamp(a*.75+b*.55+c*.38,0.,1.)*(.62+.76*d); }
void pat(vec2 q,float T,float fA,float fB,out float s0,out float s1,out float s2,out float s3,out float lace){
 q+=(vec2(n2(q*.23+T*.3),n2(q*.23+9.-T*.4))-.5)*2.2+(vec2(n2(q*1.3+4.),n2(q*1.3+31.-T))-.5)*.5; s0=n2(vec2(q.x*.30,q.y*.17-T*.5)); s1=n2(vec2(q.x*.95+5.,q.y*.50-T*1.2)); s2=mix(.5,n2(vec2(q.x*2.9,q.y*1.6-T*2.6)),fA); s3=mix(.5,n2(vec2(q.x*8.5,q.y*5.0-T*5.)),fB);
 lace=.10+n2(q*vec2(.50,.36)+vec2(0.,-T*1.2))*.30+n2(q*vec2(1.5,1.1)+vec2(3.,-T*2.4))*.28+mix(.5,rg(q*vec2(4.1,3.1)+vec2(7.,-T*4.)),fA)*.24+mix(.5,n2(q*vec2(12.,9.)+vec2(1.,-T*6.)),fA)*.18; }
void main(){ float al=vS.x,v=vS.y,H=vS.z,T=vS.w,wet=uD.z; vec3 V=normalize(vP-uCam); vec4 w=seasonAt(vP.xz); vec3 n=normalize(vNn); if(dot(n,V)>0.) n=-n; float dist=distance(vP,uCam),fA=1.-smoothstep(60.,170.,dist),fB=1.-smoothstep(16.,50.,dist);
 // 花紋用公尺當單位，沿剖面往浪頭流；近看有細沫，遠看只剩一條條拉起來的水。左右方向用世界座標（兩個面向混合），繞一圈才不會有接縫
 vec2 m2=vNn.xz*vNn.xz; float wx=smoothstep(.43,.57,m2.x/(m2.x+m2.y+1e-5)); float s0=0.,s1=0.,s2=0.,s3=0.,f=0.,lace=0.,nt=0.,pm=0.; vec2 gd=vec2(0.); for(int i=0;i<2;i++){ float ww=i==0?1.-wx:wx; if(ww<.01) continue; float a0,a1,a2,a3,a4; pat(vec2(i==0?vP.x:vP.z+300.,v*30.),T,fA,fB,a0,a1,a2,a3,a4); s0+=a0*ww; s1+=a1*ww; s2+=a2*ww; s3+=a3*ww; lace+=a4*ww; }
 float lip=smoothstep(.48,.66,v)*(1.-smoothstep(.77,.98,v)*.62); f=s0*.34+s1*.30+s2*.22+s3*.14; float brk0=smoothstep(.8,3.2,T); lace=mix(lace,lace*.62+.38*mix(.55,rg(vec2(vP.x+vP.z,v*30.)*vec2(11.,8.)+vec2(0.,-T*6.)),fB),.8);
 // 撕掉的地方先丟掉，後面的細節就不用算（浪蓋過鏡頭時整個畫面都是它）
 float tear=smoothstep(1.4,6.,T)*.52+.12*lip; tear+=.34*smoothstep(.60,.72,v)*smoothstep(.86,.76,v); /* 浪頭那一線撕得最碎 */ float al0=smoothstep(0.,.16,v)*smoothstep(1.,.955,v+.13*(s2*.6+s3*.4)-.02)*smoothstep(tear-.12,tear+.14,f*.6+lace*.5+.18*(1.-lip))*smoothstep(.10,.55,H); if(al0<.03) discard;
 for(int i=0;i<2;i++){ float ww=i==0?1.-wx:wx; if(ww<.01) continue; vec2 q=vec2(i==0?vP.x:vP.z+300.,v*30.-T*2.2); if(fA>.01){ float h0=dh(q,fA,fB); gd+=(vec2(dh(q+vec2(.05,0.),fA,fB),dh(q+vec2(0.,.05),fA,fB))-h0)*20.*ww*min(1.,fA*2.); } nt+=net(q*vec2(1.,.55),fA,fB)*ww; vec2 w2=q+(vec2(n2(q*.3+2.),n2(q*.3+19.))-.5)*4.; pm+=(n2(w2*vec2(.21,.075)+5.)*.62+n2(w2*vec2(.62,.17)+13.)*.38)*ww; }  pm=smoothstep(.40,.64,pm); /* 泡沫聚成一道道，中間留大片暗水 */
 vec3 n0=n; vec3 T0=normalize(cross(n,vec3(0.,1.,0.))+1e-4),B0=cross(T0,n); n=normalize(n+T0*((s0-.5)*.25+(s1-.5)*.35+(s2-.5)*.55+(s3-.5)*.8+gd.x*.34*(.45+.55*pm))+B0*((s1-.5)*.3+(s2-.5)*.5+(s3-.5)*.7+gd.y*.34*(.45+.55*pm)));
 vec3 L0=sunTint(w)*vec3(2.5,1.7,1.05)*(1.-overAt(vP.xz)*w.y*.8)*mix(1.,cloudShade(vP.xz),.7),A=ambTint(w)*vec3(.46,.55,.66)+uFlash; float nl=clamp((dot(normalize(mix(n0,n,.30)),uSun)+.30)/1.30,0.,1.)*.8,ph=pow(max(dot(V,uSun),0.),3.);
 vec3 mud=mix(vec3(.115,.082,.050),vec3(.043,.036,.024),wet)*(.35+1.3*f*(.6+.8*smoothstep(.3,.7,s0))); float brk=brk0*(1.-.7*fA); float foam=smoothstep(.60-.26*lip-.20*brk,.90-.20*lip-.16*brk,lace*.70+f*.42)*mix(.12,1.,wet); float toe=smoothstep(.80,.97,v+(s2-.5)*.10)*wet; foam=max(foam*(.35+.65*smoothstep(.12,.55,nt+foam*.45)),nt*wet*(.10+1.05*smoothstep(.42,.66,s1*.45+s0*.55)+.5*lip)); foam*=mix(1.,.10+.90*pm,wet); foam=max(foam,lip*wet*(.25+.75*pm)*smoothstep(.40,.66,lace*.6+s1*.25+nt*.35)); foam=clamp(max(foam,toe*(.35+.75*nt+.35*(s3-.5))),0.,1.); /* 浪走遠就碎成一片白沫 */ vec3 fc=mix(vec3(.26,.19,.12),vec3(.62,.59,.53),wet)*(.6+.6*f); vec3 alb=mix(mud,fc,foam*.88);
 float under=smoothstep(.99,.80,v)*smoothstep(.70,.80,v)*.45; vec3 c=alb*(A*(.60+.45*n.y)*(1.-under)+L0*(nl*.92+.04)*mix(1.,.42+.58*foam,wet)); float thin=smoothstep(.52,.70,v)*(1.-smoothstep(.79,.92,v)); c+=vec3(.20,.165,.10)*L0*thin*(ph*1.1+.05)*smoothstep(.35,.85,f*.7+lace*.45)*wet;
 vec3 r=reflect(V,n); r.y=abs(r.y); float F=.04+.8*pow(1.-max(dot(n,-V),0.),4.); vec3 sk=mix(vec3(.24,.32,.44),mix(vec3(.62,.58,.55),vec3(.95,.70,.48),pow(max(dot(normalize(r.xz+1e-4),normalize(uSun.xz)),0.),2.)),1.-smoothstep(0.,.5,r.y)); c+=wet*(1.-foam*.95)*(F*mix(.6,.35,brk)*sk*(A*1.2+.15)+L0*pow(max(dot(r,uSun),0.),60.)*1.1);
 gl_FragColor=vec4(c,al0); }` }));
    this.m.frustumCulled = false; this.m.renderOrder = 4; this.m.visible = false; this.m.layers.enable(1); scene.add(this.m);
  }
  start(t, f, wet) { this.t0 = t; this.on = true; this.wet = wet; this.ox = f.ox; this.oz = f.oz; this.dx = f.dx; this.dz = f.dz; this.u.uO.value.set(f.ox, 0, f.oz, 0); this.u.uD.value.set(f.dx, f.dz, wet, (f.ox * .13) % 7); this.m.visible = true; }
  stop() { this.on = false; this.m.visible = false; }
  // 離機身軸線多遠，浪頭到了沒：給鏡頭用
  at(x, z, t) { if (!this.on) return 0; const T = t - this.t0; const l = clamp((x - this.ox) * this.dx + (z - this.oz) * this.dz, A0, A1), d = Math.hypot(x - this.ox - this.dx * l, z - this.oz - this.dz * l), H = waveH(T, this.wet); const q0 = d - waveDist(T), q = q0 / (q0 > 0 ? 17 : 6 + H * 2.2); return T > 0 && T < LIFE ? H * Math.exp(-q * q) : 0; }
  update(t, dt, fx) {
    if (!this.on) return; const T = t - this.t0; if (T > LIFE) return this.stop(); this.u.uO.value.w = T; if (dt <= 0 || T < .12 || T > 7) return;
    // 浪頭撕下來的水珠、乾地上滾出去的塵
    const R = fx.R, H = waveH(T, this.wet), D = waveDist(T), v = SP * Math.exp(-KD * T), n = Math.min(150, dt * 60 * 34 * (.35 + this.wet)); for (let i = 0; i < n; i++) { const a = R() * 6.283, l = A0 + R() * (A1 - A0), side = R() < .62; let nx, nz, bx; if (side) { const s = R() < .5 ? 1 : -1; nx = -this.dz * s; nz = this.dx * s; bx = l; } else { nx = Math.cos(a); nz = Math.sin(a); bx = nx * this.dx + nz * this.dz > 0 ? A1 : A0; } const x = this.ox + this.dx * bx + nx * D, z = this.oz + this.dz * bx + nz * D, y = L.groundHeight(x, z), k = R(), wetp = R() < .30 + .6 * this.wet; if (wetp && R() < .4) { const o = H * (.55 + R() * .5); fx.put(t, x + nx * o, y + .2, z + nz * o, nx * v * (1 + R() * .4), .8 + R() * 2.6, nz * v * (1 + R() * .4), .5 + R() * .6, .10 + R() * .2, .4 + R() * .8, 1); } /* 浪腳前面噴碎的水，蓋住浪和田面交接的硬邊 */ else if (wetp) fx.put(t, x + (R() - .5) * 3, y + H * (.55 + .4 * k), z + (R() - .5) * 3, nx * v * (.8 + R() * .5) + (R() - .5) * 3, 1 + R() * (2 + H * .8), nz * v * (.8 + R() * .5) + (R() - .5) * 3, .7 + R() * 1.0, .10 + R() * .22, .35 + R() * .7, 1); else fx.put(t, x, y + H * .3 * k + .5, z, nx * v * .9, .5 + R() * 3, nz * v * .9, 3 + R() * 3.5, 1.4 + R() * 1.6, 5 + R() * 7, R() < this.wet ? 2.3 : 3); }
  }
}
