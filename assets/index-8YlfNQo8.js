(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var cl=1e3,xl=1001,yu=1002,bu=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,ee=1030,k=1031,te=1033,ne=33776,re=33777,A=33778,ie=33779,ae=35840,j=35841,M=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,et=37821,tt=36492,nt=36494,rt=36495,it=36283,at=36284,ot=36285,st=36286,ct=2300,lt=2301,ut=2302,dt=2303,N=2400,ft=2401,pt=2402,mt=3200,ht=`srgb`,P=`srgb-linear`,gt=`linear`,_t=`srgb`,vt=7680,yt=35044,bt=35048,xt=2e3;function St(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Ct={};function wt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function Et(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function en(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function tn(...e){let t=e.join(` `);t in Ct||(Ct[t]=!0,Et(...e))}var nn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},rn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},an=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),on=Math.PI/180,sn=180/Math.PI;function cn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(an[e&255]+an[e>>8&255]+an[e>>16&255]+an[e>>24&255]+`-`+an[t&255]+an[t>>8&255]+`-`+an[t>>16&15|64]+an[t>>24&255]+`-`+an[n&63|128]+an[n>>8&255]+`-`+an[n>>16&255]+an[n>>24&255]+an[r&255]+an[r>>8&255]+an[r>>16&255]+an[r>>24&255]).toLowerCase()}function ln(e,t,n){return Math.max(t,Math.min(n,e))}function un(e,t,n){return(1-n)*e+n*t}function dn(e){return 2**Math.floor(Math.log2(e))}function fn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var F=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ln(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Et(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ln(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this.z=ln(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this.z=ln(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mn.copy(this).projectOnVector(e),this.sub(mn)}reflect(e){return this.sub(mn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ln(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mn=new I,hn=new pn,gn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return tn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_n.makeScale(e,t)),this}rotate(e){return tn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_n.makeRotation(-e)),this}translate(e,t){return tn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_n.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_n=new gn,vn=new gn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yn=new gn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),bn=function(){let e={enabled:!0,workingColorSpace:P,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[P]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),e}();function xn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Sn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Cn,wn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cn===void 0&&(Cn=St(`canvas`)),Cn.width=e.width,Cn.height=e.height;let t=Cn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Cn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=St(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xn(t[e]/255)*255):t[e]=xn(t[e]);return{data:t,width:e.width,height:e.height}}return Et(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Tn=0,En=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=cn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(er(r[t].image)):e.push(er(r[t]))}else e=er(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function er(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Et(`Texture: Unable to serialize Texture.`),{})}var tr=0,nr=new I,rr=class e extends rn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=xl,i=xl,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=cn(),this.name=``,this.source=new En(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new F(0,0),this.repeat=new F(1,1),this.center=new F(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nr).x}get height(){return this.source.getSize(nr).y}get depth(){return this.source.getSize(nr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Et(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cl:e.x-=Math.floor(e.x);break;case xl:e.x=e.x<0?0:1;break;case yu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case cl:e.y-=Math.floor(e.y);break;case xl:e.y=e.y<0?0:1;break;case yu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rr.DEFAULT_IMAGE=null,rr.DEFAULT_MAPPING=300,rr.DEFAULT_ANISOTROPY=1;var ir=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ln(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this.z=ln(this.z,e.z,t.z),this.w=ln(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this.z=ln(this.z,e,t),this.w=ln(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ar=class extends rn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ir(0,0,e,t),this.scissorTest=!1,this.viewport=new ir(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new rr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new En(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},or=class extends ar{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sr=class extends rr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bu,this.minFilter=bu,this.wrapR=xl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},cr=class extends rr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bu,this.minFilter=bu,this.wrapR=xl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},lr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ur.setFromMatrixColumn(e,0).length(),i=1/ur.setFromMatrixColumn(e,1).length(),a=1/ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fr,e,pr)}lookAt(e,t,n){let r=this.elements;return gr.subVectors(e,t),gr.lengthSq()===0&&(gr.z=1),gr.normalize(),mr.crossVectors(n,gr),mr.lengthSq()===0&&(Math.abs(n.z)===1?gr.x+=1e-4:gr.z+=1e-4,gr.normalize(),mr.crossVectors(n,gr)),mr.normalize(),hr.crossVectors(gr,mr),r[0]=mr.x,r[4]=hr.x,r[8]=gr.x,r[1]=mr.y,r[5]=hr.y,r[9]=gr.y,r[2]=mr.z,r[6]=hr.z,r[10]=gr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],re=r[3],A=r[7],ie=r[11],ae=r[15];return i[0]=a*x+o*T+s*ee+c*re,i[4]=a*S+o*E+s*k+c*A,i[8]=a*C+o*D+s*te+c*ie,i[12]=a*w+o*O+s*ne+c*ae,i[1]=l*x+u*T+d*ee+f*re,i[5]=l*S+u*E+d*k+f*A,i[9]=l*C+u*D+d*te+f*ie,i[13]=l*w+u*O+d*ne+f*ae,i[2]=p*x+m*T+h*ee+g*re,i[6]=p*S+m*E+h*k+g*A,i[10]=p*C+m*D+h*te+g*ie,i[14]=p*w+m*O+h*ne+g*ae,i[3]=_*x+v*T+y*ee+b*re,i[7]=_*S+v*E+y*k+b*A,i[11]=_*C+v*D+y*te+b*ie,i[15]=_*w+v*O+y*ne+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ur.set(r[0],r[1],r[2]).length(),o=ur.set(r[4],r[5],r[6]).length(),s=ur.set(r[8],r[9],r[10]).length();i<0&&(a=-a),dr.copy(this);let c=1/a,l=1/o,u=1/s;return dr.elements[0]*=c,dr.elements[1]*=c,dr.elements[2]*=c,dr.elements[4]*=l,dr.elements[5]*=l,dr.elements[6]*=l,dr.elements[8]*=u,dr.elements[9]*=u,dr.elements[10]*=u,t.setFromRotationMatrix(dr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=xt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ur=new I,dr=new lr,fr=new I(0,0,0),pr=new I(1,1,1),mr=new I,hr=new I,gr=new I,_r=new lr,vr=new pn,yr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ln(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ln(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ln(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Et(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _r.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_r,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vr.setFromEuler(this),this.setFromQuaternion(vr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yr.DEFAULT_ORDER=`XYZ`;var br=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},xr=0,Sr=new I,Cr=new pn,wr=new lr,Tr=new I,Er=new I,ei=new I,ti=new pn,ni=new I(1,0,0),ri=new I(0,1,0),ii=new I(0,0,1),ai={type:`added`},oi={type:`removed`},si={type:`childadded`,child:null},ci={type:`childremoved`,child:null},li=!0,ui=!0,di=class e extends rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=cn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new I,n=new yr,r=new pn,i=new I(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new lr},normalMatrix:{value:new gn}}),this.matrix=new lr,this.matrixWorld=new lr,this.matrixAutoUpdate=li,this.matrixWorldAutoUpdate=ui,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(ni,e)}rotateY(e){return this.rotateOnAxis(ri,e)}rotateZ(e){return this.rotateOnAxis(ii,e)}translateOnAxis(e,t){return Sr.copy(e).applyQuaternion(this.quaternion),this.position.add(Sr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ni,e)}translateY(e){return this.translateOnAxis(ri,e)}translateZ(e){return this.translateOnAxis(ii,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tr.copy(e):Tr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wr.lookAt(Er,Tr,this.up):wr.lookAt(Tr,Er,this.up),this.quaternion.setFromRotationMatrix(wr),r&&(wr.extractRotation(r.matrixWorld),Cr.setFromRotationMatrix(wr),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?en(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null):en(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wr.multiply(e.parent.matrixWorld)),e.applyMatrix4(wr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,ei),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,ti,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return tn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li}static set DEFAULT_MATRIX_AUTO_UPDATE(e){tn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return tn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){tn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui=e}};di.DEFAULT_UP=new I(0,1,0);var fi=class extends di{constructor(){super(),this.isGroup=!0,this.type=`Group`}},pi={type:`move`},mi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},gi={h:0,s:0,l:0},_i={h:0,s:0,l:0};function vi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var yi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=bn.workingColorSpace){return this.r=e,this.g=t,this.b=n,bn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=bn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=ln(t,0,1),n=ln(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=vi(i,r,e+1/3),this.g=vi(i,r,e),this.b=vi(i,r,e-1/3)}return bn.colorSpaceToWorking(this,r),this}setStyle(e,t=ht){function n(t){t!==void 0&&parseFloat(t)<1&&Et(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Et(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);Et(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=hi[e.toLowerCase()];return n===void 0?Et(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}copyLinearToSRGB(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return bn.workingToColorSpace(bi.copy(this),e),Math.round(ln(bi.r*255,0,255))*65536+Math.round(ln(bi.g*255,0,255))*256+Math.round(ln(bi.b*255,0,255))}getHexString(e=ht){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bn.workingColorSpace){bn.workingToColorSpace(bi.copy(this),t);let n=bi.r,r=bi.g,i=bi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=bn.workingColorSpace){return bn.workingToColorSpace(bi.copy(this),t),e.r=bi.r,e.g=bi.g,e.b=bi.b,e}getStyle(e=ht){bn.workingToColorSpace(bi.copy(this),e);let t=bi.r,n=bi.g,r=bi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(_i),gi.s===0&&(gi.h=_i.h),_i.s===0&&(_i.h=gi.h);let n=un(gi.h,_i.h,t),r=un(gi.s,_i.s,t),i=un(gi.l,_i.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bi=new yi;yi.NAMES=hi;var xi=class extends di{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yr,this.environmentIntensity=1,this.environmentRotation=new yr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new I,Ci=new I,wi=new I,Ti=new I,Ei=new I,ea=new I,ta=new I,na=new I,ra=new I,ia=new I,aa=new ir,oa=new ir,sa=new ir,ca=class e{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Si.subVectors(e,t),r.cross(Si);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Si.subVectors(r,t),Ci.subVectors(n,t),wi.subVectors(e,t);let a=Si.dot(Si),o=Si.dot(Ci),s=Si.dot(wi),c=Ci.dot(Ci),l=Ci.dot(wi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ti)!==null&&Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ti)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ti.x),s.addScaledVector(a,Ti.y),s.addScaledVector(o,Ti.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return aa.setScalar(0),oa.setScalar(0),sa.setScalar(0),aa.fromBufferAttribute(e,t),oa.fromBufferAttribute(e,n),sa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(aa,i.x),a.addScaledVector(oa,i.y),a.addScaledVector(sa,i.z),a}static isFrontFacing(e,t,n,r){return Si.subVectors(n,t),Ci.subVectors(e,t),Si.cross(Ci).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Si.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ei.subVectors(r,n),ea.subVectors(i,n),na.subVectors(e,n);let s=Ei.dot(na),c=ea.dot(na);if(s<=0&&c<=0)return t.copy(n);ra.subVectors(e,r);let l=Ei.dot(ra),u=ea.dot(ra);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ei,a);ia.subVectors(e,i);let f=Ei.dot(ia),p=ea.dot(ia);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ea,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ta.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ta,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ei,a).addScaledVector(ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},la=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(da.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(da.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=da.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,da):da.fromBufferAttribute(r,t),da.applyMatrix4(e.matrixWorld),this.expandByPoint(da);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,da),da.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ya),ba.subVectors(this.max,ya),pa.subVectors(e.a,ya),ma.subVectors(e.b,ya),ha.subVectors(e.c,ya),!wa(Ca,pa,ma,ha,ba)))return!1;ga.subVectors(ma,pa),_a.subVectors(ha,ma),va.subVectors(pa,ha);let t=[0,-ga.z,ga.y,0,-_a.z,_a.y,0,-va.z,va.y,ga.z,0,-ga.x,_a.z,0,-_a.x,va.z,0,-va.x,-ga.y,ga.x,0,-_a.y,_a.x,0,-va.y,va.x,0];return wa(t,pa,ma,ha,ba)?(xa.crossVectors(ga,_a),t=[xa.x,xa.y,xa.z],wa(t,pa,ma,ha,ba)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,da).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(da).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ua[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ua[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ua[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ua[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ua[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ua[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ua[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ua[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ua)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ua=[new I,new I,new I,new I,new I,new I,new I,new I],da=new I,fa=new la,pa=new I,ma=new I,ha=new I,ga=new I,_a=new I,va=new I,ya=new I,ba=new I,xa=new I,Sa=new I,Ca=[1,0,0,0,1,0,0,0,1];function wa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Sa.fromArray(e,a);let o=i.x*Math.abs(Sa.x)+i.y*Math.abs(Sa.y)+i.z*Math.abs(Sa.z),s=t.dot(Sa),c=n.dot(Sa),l=r.dot(Sa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ta=new I,Ea=new F,eo=0,to=class extends rn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:fn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix4(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyNormalMatrix(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.transformDirection(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=fn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=fn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},no=class extends to{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ro=class extends to{constructor(e,t,n){super(new Uint32Array(e),t,n)}},L=class extends to{constructor(e,t,n){super(new Float32Array(e),t,n)}},io=new la,ao=new I,oo=new I,so=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?io.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ao,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(oo)),this.expandByPoint(ao.copy(e.center).sub(oo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},co=0,lo=new lr,uo=new di,fo=new I,po=new la,mo=new la,ho=new I,go=new I,_o=new I,vo=class e extends rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:co++}),this.uuid=cn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ro:no)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new gn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return lo.makeRotationFromQuaternion(e),this.applyMatrix4(lo),this}rotateX(e){return lo.makeRotationX(e),this.applyMatrix4(lo),this}rotateY(e){return lo.makeRotationY(e),this.applyMatrix4(lo),this}rotateZ(e){return lo.makeRotationZ(e),this.applyMatrix4(lo),this}translate(e,t,n){return lo.makeTranslation(e,t,n),this.applyMatrix4(lo),this}scale(e,t,n){return lo.makeScale(e,t,n),this.applyMatrix4(lo),this}lookAt(e){return uo.lookAt(e),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new L(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&Et(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new la);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)en(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];po.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(this.boundingBox.min,po.min),_o.addVectors(this.boundingBox.max,po.max),this.boundingBox.expandByPoint(go),this.boundingBox.expandByPoint(_o)):(this.boundingBox.expandByPoint(po.min),this.boundingBox.expandByPoint(po.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&en(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new so);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)en(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new I,1/0);else if(e){let n=this.boundingSphere.center;if(po.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(po.min,mo.min),_o.addVectors(po.max,mo.max),po.expandByPoint(go),po.expandByPoint(_o)):(po.expandByPoint(mo.min),po.expandByPoint(mo.max))}po.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ho.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ho));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ho.fromBufferAttribute(a,t),o&&(fo.fromBufferAttribute(e,t),ho.add(fo)),r=Math.max(r,n.distanceToSquared(ho))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&en(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){en(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new to(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new I,s[e]=new I;let l=new I,u=new I,d=new I,f=new F,p=new F,m=new F,h=new I,g=new I;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new I,b=new I,x=new I,S=new I;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new to(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new I,i=new I,a=new I,o=new I,s=new I,c=new I,l=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ho.fromBufferAttribute(e,t),ho.normalize(),e.setXYZ(t,ho.x,ho.y,ho.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new to(a,r,i)}if(this.index===null)return Et(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},yo=new I,bo=new I,xo=new gn,So=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=yo.subVectors(n,t).cross(bo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(yo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xo.getNormalMatrix(e),r=this.coplanarPoint(yo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Co=0,wo=class extends rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Co++}),this.uuid=cn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vt,this.stencilZFail=vt,this.stencilZPass=vt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Et(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Et(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new yi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new So().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new F().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new F().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},To=new I,Eo=new I,es=new I,ts=new I,ns=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,To)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=To.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(To.copy(this.origin).addScaledVector(this.direction,t),To.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Eo.copy(e).add(t).multiplyScalar(.5),es.copy(t).sub(e).normalize(),ts.copy(this.origin).sub(Eo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(es),o=ts.dot(this.direction),s=-ts.dot(es),c=ts.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Eo).addScaledVector(es,d),f}intersectSphere(e,t){if(e.radius<0)return null;To.subVectors(e.center,this.origin);let n=To.dot(this.direction),r=To.dot(To)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,To)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,re;if(y>=b&&y>=x?(w=s,D=u,k=p,re=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,re=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,re=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let A=S/w,ie=C/w,ae=1/w,j=T-A*D,M=E-ie*D,oe=O-A*k,se=ee-ie*k,ce=te-A*re,le=ne-ie*re,ue=ce*se-le*oe,de=j*le-M*ce,fe=oe*M-se*j;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=ae*(ue*D+de*k+fe*re);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rs=class extends wo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new yi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},is=new lr,as=new ns,os=new so,ss=new I,cs=new I,ls=new I,us=new I,ds=new I,fs=new I,ps=new I,ms=new F,hs=new F,gs=new F,_s=new ir,vs=new ir,ys=new I,bs=new I,xs=class extends di{constructor(e=new vo,t=new rs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){vs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(_s.fromBufferAttribute(a[e],t),o?vs.addScaledVector(_s,r):vs.addScaledVector(_s.sub(n),r))}n.add(vs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),os.copy(n.boundingSphere),os.applyMatrix4(i),as.copy(e.ray).recast(e.near),os.containsPoint(as.origin)===!1&&(as.intersectSphere(os,ss)===null||as.origin.distanceToSquared(ss)>(e.far-e.near)**2)||(is.copy(i).invert(),as.copy(e.ray).applyMatrix4(is),(n.boundingBox===null||as.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Ss(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Ss(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Ss(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Ss(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ss(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,cs),e.getVertexAttribute(`position`,c,ls),e.getVertexAttribute(`position`,l,us);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;bs.copy(s),bs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(bs);return c<n.near||c>n.far?null:{distance:c,point:bs.clone(),object:e}}(e,t,n,r,cs,ls,us,ys);if(u){let t=new I;ca.getBarycoord(ys,cs,ls,us,t),i&&(e.getVertexAttribute(`uv`,s,ms),e.getVertexAttribute(`uv`,c,hs),e.getVertexAttribute(`uv`,l,gs),u.uv=new F().addScaledVector(ms,t.x).addScaledVector(hs,t.y).addScaledVector(gs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ms),e.getVertexAttribute(`uv1`,c,hs),e.getVertexAttribute(`uv1`,l,gs),u.uv1=new F().addScaledVector(ms,t.x).addScaledVector(hs,t.y).addScaledVector(gs,t.z)),o&&(e.getVertexAttribute(`normal`,s,ds),e.getVertexAttribute(`normal`,c,fs),e.getVertexAttribute(`normal`,l,ps),u.normal=new I().addScaledVector(ds,t.x).addScaledVector(fs,t.y).addScaledVector(ps,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new I,materialIndex:0};ca.getNormal(cs,ls,us,n.normal),u.face=n,u.barycoord=t}return u}var Cs=class extends rr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=bu,l=bu,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ws=class extends to{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ts=new lr,Es=new lr,ec=[],tc=new la,nc=new lr,rc=new xs,ic=new so,ac=class extends xs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,nc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new la),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),tc.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(tc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new so),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),ic.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(ic)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(rc.geometry=this.geometry,rc.material=this.material,rc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ic.copy(this.boundingSphere),ic.applyMatrix4(n),e.ray.intersectsSphere(ic)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ts),Es.multiplyMatrices(n,Ts),rc.matrixWorld=Es,rc.raycast(e,ec);for(let e=0,n=ec.length;e<n;e++){let n=ec[e];n.instanceId=i,n.object=this,t.push(n)}ec.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cs(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},oc=new so,sc=new F(.5,.5),cc=new I,lc=class{constructor(e=new So,t=new So,n=new So,r=new So,i=new So,a=new So){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oc)}intersectsSprite(e){return oc.center.set(0,0,0),oc.radius=.7071067811865476+sc.distanceTo(e.center),oc.applyMatrix4(e.matrixWorld),this.intersectsSphere(oc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(cc.x=r.normal.x>0?e.max.x:e.min.x,cc.y=r.normal.y>0?e.max.y:e.min.y,cc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(cc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uc=new lr,dc=class e{constructor(){this.coordinateSystem=xt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];uc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new lc),n[e].setFromProjectionMatrix(uc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new lc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},fc=class extends wo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new yi(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pc=new I,mc=new I,hc=new lr,gc=new ns,_c=new so,vc=new I,yc=new I,bc=class extends di{constructor(e=new vo,t=new fc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)pc.fromBufferAttribute(t,e-1),mc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=pc.distanceTo(mc);e.setAttribute(`lineDistance`,new L(n,1))}else Et(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(r),_c.radius+=i,e.ray.intersectsSphere(_c)===!1)return;hc.copy(r).invert(),gc.copy(e.ray).applyMatrix4(hc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=xc(this,e,gc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=xc(this,e,gc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=xc(this,e,gc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=xc(this,e,gc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function xc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(pc.fromBufferAttribute(s,i),mc.fromBufferAttribute(s,a),n.distanceSqToSegment(pc,mc,vc,yc)>r)return;vc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(vc);if(!(c<t.near||c>t.far))return{distance:c,point:yc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Sc=new I,Cc=new I,wc=class extends bc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Sc.fromBufferAttribute(t,e),Cc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Sc.distanceTo(Cc);e.setAttribute(`lineDistance`,new L(n,1))}else Et(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Tc=class extends rr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ec=class extends rr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},el=class extends rr{constructor(e,t,n=m,r,i,a,o=bu,s=bu,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new En(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tl=class extends el{constructor(e,t=m,n=301,r,i,a=bu,o=bu,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nl=class extends rr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rl=class e extends vo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new L(c,3)),this.setAttribute(`normal`,new L(l,3)),this.setAttribute(`uv`,new L(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new I;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},il=class e extends vo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new I,_=new I,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new L(u,3)),this.setAttribute(`normal`,new L(d,3)),this.setAttribute(`uv`,new L(f,2));function _(n){let i=p,a=new F,m=new I,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},al=class e extends il{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ol=class e extends vo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new I,r=new I,i=new I;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new I;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new I;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new I,t=new I,n=new I,r=new I,o=new F,s=new F,c=new F;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new L(i,3)),this.setAttribute(`normal`,new L(i.slice(),3)),this.setAttribute(`uv`,new L(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},sl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Et(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new F:new I);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,r=[],i=[],a=[],o=new I,s=new lr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new I)}i[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ln(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ln(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function e(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ll=new I,ul=new I,dl=new e,fl=new e,pl=new e,ml=class extends sl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new I){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(ul.subVectors(n[0],n[1]).add(n[0]),s=ul);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(ll.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=ll),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),dl.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),fl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),pl.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(dl.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),fl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),pl.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(dl.calc(o),fl.calc(o),pl.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new I().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},hl=class e extends ol{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},gl=class e extends vo{constructor(e=[new F(0,-.5),new F(.5,0),new F(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ln(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new I,d=new F,f=new I,p=new I,m=new I,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new L(a,3)),this.setAttribute(`uv`,new L(o,2)),this.setAttribute(`normal`,new L(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},_l=class e extends vo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new L(p,3)),this.setAttribute(`normal`,new L(m,3)),this.setAttribute(`uv`,new L(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},vl=class e extends vo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new I,d=new I,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new L(p,3)),this.setAttribute(`normal`,new L(m,3)),this.setAttribute(`uv`,new L(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},yl=class e extends vo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new I,f=new I,p=new I;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new L(c,3)),this.setAttribute(`normal`,new L(l,3)),this.setAttribute(`uv`,new L(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function bl(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Sl(i))i.isRenderTargetTexture?(Et(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Sl(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function t(e){let t={};for(let n=0;n<e.length;n++){let r=bl(e[n]);for(let e in r)t[e]=r[e]}return t}function Sl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Cl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:bn.workingColorSpace}var wl={clone:bl,merge:t},Tl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,El=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,eu=class extends wo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tl,this.fragmentShader=El,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bl(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new yi().setHex(r.value);break;case`v2`:this.uniforms[n].value=new F().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new I().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ir().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new gn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new lr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tu=class extends eu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},nu=class extends wo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new yi(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yi(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new F(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ru=class extends wo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new yi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yi(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new F(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},iu=class extends wo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=mt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},au=class extends wo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ou(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function su(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var cu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},lu=class extends cu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:N,endingEnd:N}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ft:i=e,o=2*t-n;break;case pt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ft:a=e,s=2*n-t;break;case pt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},uu=class extends cu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},du=class extends cu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},fu=class extends cu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=hu(n,t,g,y,r);i[p]=pu(x,o,_,b,m)}return i}};function pu(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function mu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function hu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=pu(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=mu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var gu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ou(t,this.TimeBufferType),this.values=ou(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ou(e.times,Array),values:ou(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),su(e.settings)&&(n.settings={inTangents:ou(e.settings.inTangents,Array),outTangents:ou(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new du(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ct:t=this.InterpolantFactoryMethodDiscrete;break;case lt:t=this.InterpolantFactoryMethodLinear;break;case ut:t=this.InterpolantFactoryMethodSmooth;break;case dt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return Et(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ct;case this.InterpolantFactoryMethodLinear:return lt;case this.InterpolantFactoryMethodSmooth:return ut;case this.InterpolantFactoryMethodBezier:return dt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;su(this.settings)&&(_u(this.settings.inTangents,e),_u(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;su(this.settings)&&(vu(this.settings.inTangents,e),vu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(en(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(en(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){en(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){en(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){en(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ut,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,su(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function _u(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function vu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}gu.prototype.ValueTypeName=``,gu.prototype.TimeBufferType=Float32Array,gu.prototype.ValueBufferType=Float32Array,gu.prototype.DefaultInterpolation=lt;var n=class extends gu{constructor(e,t,n){super(e,t,n)}};n.prototype.ValueTypeName=`bool`,n.prototype.ValueBufferType=Array,n.prototype.DefaultInterpolation=ct,n.prototype.InterpolantFactoryMethodLinear=void 0,n.prototype.InterpolantFactoryMethodSmooth=void 0;var r=class extends gu{constructor(e,t,n,r){super(e,t,n,r)}};r.prototype.ValueTypeName=`color`;var xu=class extends gu{constructor(e,t,n,r){super(e,t,n,r)}};xu.prototype.ValueTypeName=`number`;var Su=class extends cu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)pn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Cu=class extends gu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Su(this.times,this.values,this.getValueSize(),e)}};Cu.prototype.ValueTypeName=`quaternion`,Cu.prototype.InterpolantFactoryMethodSmooth=void 0;var wu=class extends gu{constructor(e,t,n){super(e,t,n)}};wu.prototype.ValueTypeName=`string`,wu.prototype.ValueBufferType=Array,wu.prototype.DefaultInterpolation=ct,wu.prototype.InterpolantFactoryMethodLinear=void 0,wu.prototype.InterpolantFactoryMethodSmooth=void 0;var Tu=class extends gu{constructor(e,t,n,r){super(e,t,n,r)}};Tu.prototype.ValueTypeName=`vector`;var Eu=class extends di{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new yi(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ed=class extends Eu{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yi(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},td=new lr,nd=new I,rd=new I,id=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new F(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new lr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lc,this._frameExtents=new F(1,1),this._viewportCount=1,this._viewports=[new ir(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;nd.setFromMatrixPosition(e.matrixWorld),t.position.copy(nd),rd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){td.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(td,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(td)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ad=new I,od=new pn,sd=new I,cd=class extends di{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new lr,this.projectionMatrix=new lr,this.projectionMatrixInverse=new lr,this.coordinateSystem=xt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ad,od,sd),sd.x===1&&sd.y===1&&sd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ad,od,sd.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ad,od,sd),sd.x===1&&sd.y===1&&sd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ad,od,sd.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ld=new I,ud=new F,dd=new F,fd=class extends cd{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(on*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sn*2*Math.atan(Math.tan(on*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ld.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ld.x,ld.y).multiplyScalar(-e/ld.z),ld.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ld.x,ld.y).multiplyScalar(-e/ld.z)}getViewSize(e,t){return this.getViewBounds(e,ud,dd),t.subVectors(dd,ud)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(on*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pd=class extends cd{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},md=class extends vo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},hd=-90,gd=1,_d=class extends di{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fd(hd,gd,e,t);r.layers=this.layers,this.add(r);let i=new fd(hd,gd,e,t);i.layers=this.layers,this.add(i);let a=new fd(hd,gd,e,t);a.layers=this.layers,this.add(a);let o=new fd(hd,gd,e,t);o.layers=this.layers,this.add(o);let s=new fd(hd,gd,e,t);s.layers=this.layers,this.add(s);let c=new fd(hd,gd,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vd=class extends fd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},yd=RegExp(`[\\[\\]\\.:\\/]`,`g`),bd=`[^\\[\\]\\.:\\/]`,xd=`((?:WC+[\\/:])*)`.replace(`WC`,bd),Sd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,bd),Cd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,bd),wd=RegExp(`^`+xd+`([^\\[\\]:\\/]+)?`+Sd+Cd+`$`),Td=[`material`,`materials`,`bones`,`map`],Ed=[`__proto__`,`constructor`,`prototype`],ef=class{constructor(e,t,n){let r=n||tf.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},tf=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(yd,``)}static parseTrackName(e){let t=wd.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Td.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Et(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Ed.includes(r)||Ed.includes(n.objectIndex)||Ed.includes(i)||Ed.includes(a)){en(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){en(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){en(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){en(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){en(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){en(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){en(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){en(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){en(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){en(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){en(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){en(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tf.Composite=ef,tf.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},tf.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},tf.prototype.GetterByBindingType=[tf.prototype._getValue_direct,tf.prototype._getValue_array,tf.prototype._getValue_arrayElement,tf.prototype._getValue_toArray],tf.prototype.SetterByBindingTypeAndVersioning=[[tf.prototype._setValue_direct,tf.prototype._setValue_direct_setNeedsUpdate,tf.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tf.prototype._setValue_array,tf.prototype._setValue_array_setNeedsUpdate,tf.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tf.prototype._setValue_arrayElement,tf.prototype._setValue_arrayElement_setNeedsUpdate,tf.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tf.prototype._setValue_fromArray,tf.prototype._setValue_fromArray_setNeedsUpdate,tf.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nf=new lr,rf=class{constructor(e,t,n=0,r=1/0){this.ray=new ns(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):en(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return nf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nf),this}intersectObject(e,t=!0,n=[]){return of(e,this,n,t),n.sort(af),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)of(e[r],this,n,t);return n.sort(af),n}};function af(e,t){return e.distance-t.distance}function of(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)of(r[e],t,n,!0)}}function sf(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case ee:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case te:return e*t*4/i.components*i.byteLength;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case A:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case j:case oe:return Math.max(e,16)*Math.max(t,8)/4;case ae:case M:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tt:case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?Et(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function cf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function lf(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var uf={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},df=class extends or{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Tc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new rl(5,5,5),i=new eu({name:`CubemapFromEquirect`,uniforms:bl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new xs(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new _d(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ff=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _d(1,10,null),this._boxMesh=new xs(new rl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=gf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pf(e,t,n){return new df(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:P,depthBuffer:n})}function mf(e,t,n){return new eu({name:e,uniforms:t,vertexShader:uf.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function hf(e){return mf(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function gf(e){return mf(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _f=256,vf=256,yf=512,bf=class{constructor(e){this._cubeMapGenerator=new ff(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(dn(6/i),16),_f),s=Math.min(2*a,vf),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=pf(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=mf(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(dn(n),vf),yf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},R={common:{diffuse:{value:new yi(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new gn},alphaMap:{value:null},alphaMapTransform:{value:new gn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gn}},envmap:{envMap:{value:null},envMapRotation:{value:new gn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gn},normalScale:{value:new F(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yi(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new yi(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gn},alphaTest:{value:0},uvTransform:{value:new gn}},sprite:{diffuse:{value:new yi(0xffffff)},opacity:{value:1},center:{value:new F(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gn},alphaMap:{value:null},alphaMapTransform:{value:new gn},alphaTest:{value:0}}},xf={basic:{uniforms:t([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.fog]),vertexShader:uf.meshbasic_vert,fragmentShader:uf.meshbasic_frag},lambert:{uniforms:t([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.fog,R.lights,{emissive:{value:new yi(0)},envMapIntensity:{value:1}}]),vertexShader:uf.meshlambert_vert,fragmentShader:uf.meshlambert_frag},phong:{uniforms:t([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.fog,R.lights,{emissive:{value:new yi(0)},specular:{value:new yi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:uf.meshphong_vert,fragmentShader:uf.meshphong_frag},standard:{uniforms:t([R.common,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.roughnessmap,R.metalnessmap,R.fog,R.lights,{emissive:{value:new yi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:uf.meshphysical_vert,fragmentShader:uf.meshphysical_frag},toon:{uniforms:t([R.common,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.gradientmap,R.fog,R.lights,{emissive:{value:new yi(0)}}]),vertexShader:uf.meshtoon_vert,fragmentShader:uf.meshtoon_frag},matcap:{uniforms:t([R.common,R.bumpmap,R.normalmap,R.displacementmap,R.fog,{matcap:{value:null}}]),vertexShader:uf.meshmatcap_vert,fragmentShader:uf.meshmatcap_frag},points:{uniforms:t([R.points,R.fog]),vertexShader:uf.points_vert,fragmentShader:uf.points_frag},dashed:{uniforms:t([R.common,R.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:uf.linedashed_vert,fragmentShader:uf.linedashed_frag},depth:{uniforms:t([R.common,R.displacementmap]),vertexShader:uf.depth_vert,fragmentShader:uf.depth_frag},normal:{uniforms:t([R.common,R.bumpmap,R.normalmap,R.displacementmap,{opacity:{value:1}}]),vertexShader:uf.meshnormal_vert,fragmentShader:uf.meshnormal_frag},sprite:{uniforms:t([R.sprite,R.fog]),vertexShader:uf.sprite_vert,fragmentShader:uf.sprite_frag},background:{uniforms:{uvTransform:{value:new gn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:uf.background_vert,fragmentShader:uf.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gn}},vertexShader:uf.backgroundCube_vert,fragmentShader:uf.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:uf.cube_vert,fragmentShader:uf.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:uf.equirect_vert,fragmentShader:uf.equirect_frag},distance:{uniforms:t([R.common,R.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:uf.distance_vert,fragmentShader:uf.distance_frag},shadow:{uniforms:t([R.lights,R.fog,{color:{value:new yi(0)},opacity:{value:1}}]),vertexShader:uf.shadow_vert,fragmentShader:uf.shadow_frag}};xf.physical={uniforms:t([xf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gn},clearcoatNormalScale:{value:new F(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new gn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gn},sheen:{value:0},sheenColor:{value:new yi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gn},transmissionSamplerSize:{value:new F},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gn},attenuationDistance:{value:0},attenuationColor:{value:new yi(0)},specularColor:{value:new yi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gn},anisotropyVector:{value:new F},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gn}}]),vertexShader:uf.meshphysical_vert,fragmentShader:uf.meshphysical_frag};var Sf={r:0,b:0,g:0},Cf=new lr,wf=new gn;wf.set(-1,0,0,0,1,0,0,0,1);function Tf(e,t,n,r,i,a){let o=new yi(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new bf(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(Sf,Cl(e)),n.buffers.color.setClear(Sf.r,Sf.g,Sf.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new xs(new rl(1,1,1),new eu({name:`BackgroundCubeMaterial`,uniforms:bl(xf.backgroundCube.uniforms),vertexShader:xf.backgroundCube.vertexShader,fragmentShader:xf.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Cf.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wf),l.material.toneMapped=bn.getTransfer(i.colorSpace)!==_t,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new xs(new _l(2,2),new eu({name:`BackgroundMaterial`,uniforms:bl(xf.background.uniforms),vertexShader:xf.background.vertexShader,fragmentShader:xf.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=bn.getTransfer(i.colorSpace)!==_t,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Ef(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function ep(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function tp(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(Et(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&Et(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&Et(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function np(e){let t=this,n=null,r=0,i=!1,a=!1,o=new So,s=new gn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var rp=256,ip=3,ap=20,op=256,sp=16,cp=3,lp=new I,up=new yi,dp=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ff(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=lp}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(up));let h=new _d(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rp,dn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?rp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pf(e,!1,!1),n=Math.log2(e)-ip;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pf(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${op}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=mf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/sp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-cp)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(op*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ap}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function fp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new dp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new dp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new df(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function pp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&tn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function mp(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ro:no)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function hp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function gp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:en(`WebGLInfo: Unknown draw mode:`,r)}}}}function _p(e,t,n){let r=new WeakMap,i=new ir;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new sr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new F(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function vp(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var yp={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function bp(e,t,n,r,i,a){let o=new or(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new vo;u.setAttribute(`position`,new L([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new L([0,2,0,0,2,0],2));let d=new tu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new xs(u,d),p=new pd(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new or(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new or(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new el(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},bn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=yp[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var xp=new rr,Sp=new el(1,1),Cp=new tl(1),wp=new sr,Tp=new cr,Ep=new Tc,em=[],tm=[],nm=new Float32Array(16),rm=new Float32Array(9),im=new Float32Array(4);function am(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=em[i];if(a===void 0&&(a=new Float32Array(i),em[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function om(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function sm(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function cm(e,t){let n=tm[t];n===void 0&&(n=new Int32Array(t),tm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function lm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function um(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(om(n,t))return;e.uniform2fv(this.addr,t),sm(n,t)}}function dm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(om(n,t))return;e.uniform3fv(this.addr,t),sm(n,t)}}function fm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(om(n,t))return;e.uniform4fv(this.addr,t),sm(n,t)}}function pm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(om(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),sm(n,t)}else{if(om(n,r))return;im.set(r),e.uniformMatrix2fv(this.addr,!1,im),sm(n,r)}}function mm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(om(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),sm(n,t)}else{if(om(n,r))return;rm.set(r),e.uniformMatrix3fv(this.addr,!1,rm),sm(n,r)}}function hm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(om(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),sm(n,t)}else{if(om(n,r))return;nm.set(r),e.uniformMatrix4fv(this.addr,!1,nm),sm(n,r)}}function gm(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _m(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(om(n,t))return;e.uniform2iv(this.addr,t),sm(n,t)}}function vm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(om(n,t))return;e.uniform3iv(this.addr,t),sm(n,t)}}function ym(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(om(n,t))return;e.uniform4iv(this.addr,t),sm(n,t)}}function bm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function xm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(om(n,t))return;e.uniform2uiv(this.addr,t),sm(n,t)}}function Sm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(om(n,t))return;e.uniform3uiv(this.addr,t),sm(n,t)}}function Cm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(om(n,t))return;e.uniform4uiv(this.addr,t),sm(n,t)}}function wm(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Tm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?wm(Sp):xp,n.setTexture2D(t||a,i)}function Em(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Tp,i)}function eh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?wm(Cp):Ep,n.setTextureCube(t||a,i)}function th(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||wp,i)}function nh(e,t){e.uniform1fv(this.addr,t)}function rh(e,t){let n=am(t,this.size,2);e.uniform2fv(this.addr,n)}function ih(e,t){let n=am(t,this.size,3);e.uniform3fv(this.addr,n)}function ah(e,t){let n=am(t,this.size,4);e.uniform4fv(this.addr,n)}function oh(e,t){let n=am(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function sh(e,t){let n=am(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ch(e,t){let n=am(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function lh(e,t){e.uniform1iv(this.addr,t)}function uh(e,t){e.uniform2iv(this.addr,t)}function dh(e,t){e.uniform3iv(this.addr,t)}function fh(e,t){e.uniform4iv(this.addr,t)}function ph(e,t){e.uniform1uiv(this.addr,t)}function mh(e,t){e.uniform2uiv(this.addr,t)}function hh(e,t){e.uniform3uiv(this.addr,t)}function gh(e,t){e.uniform4uiv(this.addr,t)}function _h(e,t,n){let r=this.cache,i=t.length,a=cm(n,i),o;om(r,a)||(e.uniform1iv(this.addr,a),sm(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?wm(Sp):xp;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function vh(e,t,n){let r=this.cache,i=t.length,a=cm(n,i);om(r,a)||(e.uniform1iv(this.addr,a),sm(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Tp,a[e])}function yh(e,t,n){let r=this.cache,i=t.length,a=cm(n,i),o;om(r,a)||(e.uniform1iv(this.addr,a),sm(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?wm(Cp):Ep;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function bh(e,t,n){let r=this.cache,i=t.length,a=cm(n,i);om(r,a)||(e.uniform1iv(this.addr,a),sm(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||wp,a[e])}var xh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return lm;case 35664:return um;case 35665:return dm;case 35666:return fm;case 35674:return pm;case 35675:return mm;case 35676:return hm;case 5124:case 35670:return gm;case 35667:case 35671:return _m;case 35668:case 35672:return vm;case 35669:case 35673:return ym;case 5125:return bm;case 36294:return xm;case 36295:return Sm;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return eh;case 36289:case 36303:case 36311:case 36292:return th}}(t.type)}},Sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return nh;case 35664:return rh;case 35665:return ih;case 35666:return ah;case 35674:return oh;case 35675:return sh;case 35676:return ch;case 5124:case 35670:return lh;case 35667:case 35671:return uh;case 35668:case 35672:return dh;case 35669:case 35673:return fh;case 5125:return ph;case 36294:return mh;case 36295:return hh;case 36296:return gh;case 35678:case 36198:case 36298:case 36306:case 35682:return _h;case 35679:case 36299:case 36307:return vh;case 35680:case 36300:case 36308:case 36293:return yh;case 36289:case 36303:case 36311:case 36292:return bh}}(t.type)}},Ch=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},wh=/(\w+)(\])?(\[|\.)?/g;function Th(e,t){e.seq.push(t),e.map[t.id]=t}function Eh(e,t,n){let r=e.name,i=r.length;for(wh.lastIndex=0;;){let a=wh.exec(r),o=wh.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Th(n,l===void 0?new xh(s,e,t):new Sh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Ch(s),Th(n,e)),n=e}}}var eg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Eh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function tg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ng=37297,rg=0,ig=new gn;function ag(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var og={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},sg=new I;function cg(e){return e!==``}function lg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ug(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function fg(e){return e.replace(dg,pg)}function pg(e,t){let n=uf[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return fg(n)}var mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hg(e){return e.replace(mg,gg)}function gg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function _g(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var vg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},yg={302:`ENVMAP_MODE_REFRACTION`},bg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function xg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return vg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:yg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:bg[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(cg).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cg).join(`
`)).length>0&&(g+=`
`)):(h=[_g(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(cg).join(`
`),g=[_g(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:uf.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=og[t];return n===void 0?(Et(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,uf.colorspace_pars_fragment,function(e,t){let n=function(e){bn._getMatrix(ig,bn.workingColorSpace,e);let t=`mat3( ${ig.elements.map(e=>e.toFixed(4))} )`;switch(bn.getTransfer(e)){case gt:return[t,`LinearTransferOETF`];case _t:return[t,`sRGBTransferOETF`];default:return Et(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(bn.getLuminanceCoefficients(sg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${sg.x.toFixed(4)}, ${sg.y.toFixed(4)}, ${sg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(cg).join(`
`)),o=fg(o),o=lg(o,n),o=ug(o,n),s=fg(s),s=lg(s,n),s=ug(s,n),o=hg(o),s=hg(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=tg(i,i.VERTEX_SHADER,v),x=tg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ag(i,b,`vertex`),n=ag(i,x,`fragment`);en(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Et(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new eg(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ng)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=rg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Sg=0,Cg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wg(e),t.set(e,n)),n}},wg=class{constructor(e){this.id=Sg++,this.code=e,this.usedTimes=0}};function Tg(e,t,n,r,i,a){let o=new br,s=new Cg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&Et(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=xf[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),re=m.isInstancedMesh===!0,A=m.isBatchedMesh===!0,ie=!!i.map,ae=!!i.matcap,j=!!x,M=j&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,Ee=ge&&!!i.diffuseRoughnessMap,et=ye&&!!i.iridescenceMap,tt=ye&&!!i.iridescenceThicknessMap,nt=be&&!!i.sheenColorMap,rt=be&&!!i.sheenRoughnessMap,it=!!i.specularMap,at=!!i.specularColorMap,ot=!!i.specularIntensityMap,st=xe&&!!i.transmissionMap,ct=xe&&!!i.thicknessMap,lt=!!i.gradientMap,ut=!!i.alphaMap,dt=i.alphaTest>0,N=!!i.alphaHash,ft=!!i.extensions,pt=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(pt=e.toneMapping);let mt=M?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ht={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:A,batchingColor:A&&m._colorsTexture!==null,instancing:re,instancingColor:re&&m.instanceColor!==null,instancingMorph:re&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:bn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:ae,envMap:j,envMapMode:j&&x.mapping,envMapPMREM:M,envMapMaxLod:M?mt.length-1:null,envMapSize:M?mt[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:Ee,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:et,iridescenceThicknessMap:tt,sheen:be,sheenColorMap:nt,sheenRoughnessMap:rt,specularMap:it,specularColorMap:at,specularIntensityMap:ot,transmission:xe,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ut,alphaTest:dt,alphaHash:N,combine:i.combine,mapUv:ie&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(i.sheenRoughnessMap.channel),specularMapUv:it&&p(i.specularMap.channel),specularColorMapUv:at&&p(i.specularColorMap.channel),specularIntensityMapUv:ot&&p(i.specularIntensityMap.channel),transmissionMapUv:st&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:ut&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ie||ut),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:pt,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&bn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&bn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ft&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ft&&i.extensions.multiDraw===!0||A)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=xf[t];n=wl.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new xg(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Eg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function e_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function t_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function n_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||e_),r.length>1&&r.sort(t||t_),i.length>1&&i.sort(t||t_)}}}function r_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new n_,e.set(t,[i])):n>=r.length?(i=new n_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function i_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new I,color:new yi};break;case`SpotLight`:n={position:new I,direction:new I,color:new yi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new I,color:new yi,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new I,skyColor:new yi,groundColor:new yi};break;case`RectAreaLight`:n={color:new yi,position:new I,halfWidth:new I,halfHeight:new I}}return e[t.id]=n,n}}}var a_=0;function o_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function s_(e){let t=new i_,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new I,a=new lr,o=new lr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(o_);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=R.LTC_FLOAT_1,r.rectAreaLTC2=R.LTC_FLOAT_2):(r.rectAreaLTC1=R.LTC_HALF_1,r.rectAreaLTC2=R.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=a_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function c_(e){let t=new s_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function l_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new c_(e),t.set(n,[a])):r>=i.length?(a=new c_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var u_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,f_=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],p_=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],m_=new lr,h_=new I,g_=new I;function __(e,t,n){let r=new lc,i=new F,a=new F,s=new ir,c=new iu,l=new au,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new eu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new F},radius:{value:4}},vertexShader:u_,fragmentShader:d_}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new vo;v.setAttribute(`position`,new to(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new xs(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(Et(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){Et(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){Et(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new or(i.x,i.y,{format:ee,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new el(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=bu,f.map.depthTexture.magFilter=bu}else u.isPointLight?(f.map=new df(i.x),f.map.depthTexture=new tl(i.x,m)):(f.map=new or(i.x,i.y),f.map.depthTexture=new el(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=bu,f.map.depthTexture.magFilter=bu);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),h_.setFromMatrixPosition(u.matrixWorld),e.position.copy(h_),g_.copy(e.position),g_.add(f_[t]),e.up.copy(p_[t]),e.lookAt(g_),e.updateMatrixWorld(),n.makeTranslation(-h_.x,-h_.y,-h_.z),m_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(m_,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new or(i.x,i.y,{format:ee,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function v_(e,t){let n=new function(){let t=!1,n=new ir,r=null,i=new ir(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=nn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new yi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let re=null,A={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),j=new ir().fromArray(ie),M=new ir().fromArray(ae);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:en(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:en(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:en(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:en(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),re!==t&&(e.activeTexture(t),re=t)},bindTexture:function(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+ee-1:re);let i=A[r];i===void 0&&(i={type:void 0,texture:void 0},A[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=A[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){en(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){en(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){en(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){en(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){en(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){en(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){en(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){en(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){en(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){en(`WebGLState:`,e)}},scissor:function(t){j.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),j.copy(t))},viewport:function(t){M.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),M.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},re=null,A={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new yi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,j.set(0,0,e.canvas.width,e.canvas.height),M.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function y_(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new F,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):St(`canvas`)}function C(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Et(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Et(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];Et(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||Et(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?gt:bn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Et(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function re(e){ie(e.target)}function A(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,re),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function ae(t){t.removeEventListener(`dispose`,A),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let M=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)Et(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Et(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=fe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=bn.getPrimaries(bn.workingColorSpace),r=i.colorSpace===``?null:bn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Se(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=k(i,h),D;if(de(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=ee(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?Et(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[cl]:e.REPEAT,[xl]:e.CLAMP_TO_EDGE,[yu]:e.MIRRORED_REPEAT},le={[bu]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&tn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=bu,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:bu),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),te(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=fe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=bn.getPrimaries(bn.workingColorSpace),r=i.colorSpace===``?null:bn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=Se(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);de(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=k(i,r);if(i.isDepthTexture)m=ee(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=sf(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else Et(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?Et(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=sf(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Ce(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function he(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,be(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);xe(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let l=s.__webglTexture,u=be(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)xe(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(l.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(bn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Et(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):en(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=M;return e>=l.maxTextures&&Et(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,A),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&xe(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),de(l,o),he(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}y.clear(),g.clear()}}function b_(e,t){return{convert:function(n,r=``){let i,a=bn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var x_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,C_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new eu({vertexShader:x_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xs(new _l(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},w_=class extends rn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new C_,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new F,ee=null,k=null,te=new fd;te.viewport=new ir;let ne=new fd;ne.viewport=new ir;let re=[te,ne],A=new vd,ie=null,ae=null;function j(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ie=null,ae=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Et(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Et(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,oe),b.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new or(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new el(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new or(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=ne.near=te.near=t,A.far=ne.far=te.far=n,(ie!==A.near||ae!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),ie=A.near,ae=A.far),A.layers.mask=e.layers.mask|6,te.layers.mask=A.layers.mask&-5,ne.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;se(A,i);for(let e=0;e<a.length;e++)se(a[e],i);A.projectionMatrix.copy(te.projectionMatrix),A.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=sn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,A,i)},this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let ce=null,le=new cf;le.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=re[n];o===void 0&&(o=new fd,o.layers.enable(n),o.viewport=new ir,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new nl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},T_=new lr,E_=new gn;E_.set(-1,0,0,0,1,0,0,0,1);function e1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(T_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(E_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Cl(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function t1(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Et(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Et(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var n1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),r1=null,i1=class{constructor(e={}){let{canvas:t=function(){let e=St(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,k,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),ne={textures:[],min:[],max:[],resolution:[],intensity:[]},re=null,A=null,ie=[],ae=[],j=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,oe=!1,se=null,ce=null,le=null,ue=null;this._outputColorSpace=ht;let de=0,fe=0,pe=null,me=-1,he=null,ge=new ir,_e=new ir,ve=null,ye=new yi(0),be=0,xe=t.width,Se=t.height,Ce=1,we=null,Te=null,Ee=new ir(0,0,xe,Se),et=new ir(0,0,xe,Se),tt=!1,nt=new lc,rt=new dc,it=!1,at=!1,ot=new lr,st=new I,ct=new ir,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function dt(){return pe===null?Ce:1}let N=n;function ft(e,n){return t.getContext(e,n)}let pt,mt,P,gt,_t,vt,yt,bt,Ct,Tt,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn,F,pn;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,gn,!1),t.addEventListener(`webglcontextrestored`,_n,!1),t.addEventListener(`webglcontextcreationerror`,vn,!1),N===null){let t=`webgl2`;if((N=ft(t,e))===null)throw ft(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}mn()}catch(e){throw t.removeEventListener(`webglcontextlost`,gn,!1),t.removeEventListener(`webglcontextrestored`,_n,!1),t.removeEventListener(`webglcontextcreationerror`,vn,!1),en(`WebGLRenderer: `+e.message),e}function mn(){pt=new pp(N),pt.init(),fn=new b_(N,pt),mt=new tp(N,pt,e,fn),P=new v_(N,pt),mt.reversedDepthBuffer&&b&&P.buffers.depth.setReversed(!0),ce=N.createFramebuffer(),le=N.createFramebuffer(),ue=N.createFramebuffer(),gt=new gp(N),_t=new Eg,vt=new y_(N,pt,P,_t,mt,fn,gt),yt=new fp(M),bt=new lf(N),F=new Ef(N,bt),Ct=new mp(N,bt,gt,F),Tt=new vp(N,Ct,bt,F,gt),ln=new _p(N,mt,vt),on=new np(_t),tn=new Tg(M,yt,pt,mt,F,on),nn=new e1(M,_t),rn=new r_,an=new l_(pt),cn=new Tf(M,yt,P,Tt,S,u),sn=new __(M,Tt,mt),pn=new t1(N,gt,mt,P),un=new ep(N,pt,gt),dn=new hp(N,pt,gt),gt.programs=tn.programs,M.capabilities=mt,M.extensions=pt,M.properties=_t,M.renderLists=rn,M.shadowMap=sn,M.state=P,M.info=gt}C!==1009&&(j=new bp(C,t.width,t.height,s,r,i));let hn=new w_(M,N);function gn(e){e.preventDefault(),wt(`WebGLRenderer: Context Lost.`),oe=!0}function _n(){wt(`WebGLRenderer: Context Restored.`),oe=!1;let e=gt.autoReset,t=sn.enabled,n=sn.autoUpdate,r=sn.needsUpdate,i=sn.type;mn(),gt.autoReset=e,sn.enabled=t,sn.autoUpdate=n,sn.needsUpdate=r,sn.type=i}function vn(e){en(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function yn(e){let t=e.target;t.removeEventListener(`dispose`,yn),function(e){(function(e){let t=_t.get(e).programs;t!==void 0&&(t.forEach(function(e){tn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&tn.releaseShaderCache(e)})(e),_t.remove(e)}(t)}function xn(e,t,n,r){se!==null&&e.isNodeMaterial&&se.setObject(r,e),it===!0&&on.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,sr(e,t,r),e.side=0,e.needsUpdate=!0,sr(e,t,r),e.side=2):sr(e,t,r)}this.xr=hn,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(e){e!==void 0&&e!==Ce&&(Ce=e,this.setSize(xe,Se,!1))},this.getSize=function(e){return e.set(xe,Se)},this.setSize=function(e,n,r=!0){hn.isPresenting?Et(`WebGLRenderer: Can't change size while VR device is presenting.`):(xe=e,Se=n,t.width=Math.floor(e*Ce),t.height=Math.floor(n*Ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),j!==null&&j.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(xe*Ce,Se*Ce).floor()},this.setDrawingBufferSize=function(e,n,r){xe=e,Se=n,Ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),j!==null&&j.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)en(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Et(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}j.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ge)},this.getViewport=function(e){return e.copy(Ee)},this.setViewport=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),P.viewport(ge.copy(Ee).multiplyScalar(dt()).round())},this.getScissor=function(e){return e.copy(et)},this.setScissor=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),P.scissor(_e.copy(et).multiplyScalar(dt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(e){P.setScissorTest(tt=e)},this.setOpaqueSort=function(e){we=e},this.setTransparentSort=function(e){Te=e},this.getClearColor=function(e){return e.copy(cn.getClearColor())},this.setClearColor=function(){cn.setClearColor(...arguments)},this.getClearAlpha=function(){return cn.getClearAlpha()},this.setClearAlpha=function(){cn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(pe!==null){let t=pe.texture.format;e=w.has(t)}if(e){let e=pe.texture.type,t=T.has(e),n=cn.getClearColor(),r=cn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,N.clearBufferuiv(N.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,N.clearBufferiv(N.COLOR,0,D))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),se=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,gn,!1),t.removeEventListener(`webglcontextrestored`,_n,!1),t.removeEventListener(`webglcontextcreationerror`,vn,!1),j!==null&&j.dispose(),cn.dispose(),rn.dispose(),an.dispose(),vt.dispose(),_t.dispose(),yt.dispose(),Tt.dispose(),Ct.dispose(),F.dispose(),pn.dispose(),tn.dispose(),hn.dispose(),hn.removeEventListener(`sessionstart`,Cn),hn.removeEventListener(`sessionend`,wn),Tn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=lt);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=lt),vt.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=pe===null?M.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:bn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=yt.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(_=M.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=_t.get(r),x=A.state.lights;if(it===!0&&(at===!0||e!==he)){let t=e===he&&r.id===me;on.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==on.numPlanes||b.numIntersection!==on.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===ar(A.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=_t.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=sr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):sr(r,t,i),se&&r.isNodeMaterial&&se.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=b.uniforms;if(P.useProgram(w.program)&&(D=E=T=!0),r.id!==me&&(me=r.id,E=!0),T||he!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(N,`projectionMatrix`,e.projectionMatrix),O.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(N,st.setFromMatrixPosition(e.matrixWorld)),mt.logarithmicDepthBuffer&&O.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),he!==e&&(he=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(N,`sunShadowMap`,x.state.sunShadowMap,vt),x.state.directionalShadowMap.length>0&&O.setValue(N,`directionalShadowMap`,x.state.directionalShadowMap,vt),x.state.spotShadowMap.length>0&&O.setValue(N,`spotShadowMap`,x.state.spotShadowMap,vt),x.state.pointShadowMap.length>0&&O.setValue(N,`pointShadowMap`,x.state.pointShadowMap,vt)),i.isSkinnedMesh){O.setOptional(N,i,`bindMatrix`),O.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(N,`boneTexture`,e.boneTexture,vt))}i.isBatchedMesh&&(O.setOptional(N,i,`batchingTexture`),O.setValue(N,`batchingTexture`,i._matricesTexture,vt),O.setOptional(N,i,`batchingIdTexture`),O.setValue(N,`batchingIdTexture`,i._indirectTexture,vt),O.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(N,`batchingColorTexture`,i._colorsTexture,vt));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&ln.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(r1===null&&(r1=new Cs(n1,16,16,ee,g),r1.name=`DFG_LUT`,r1.minFilter=o,r1.magFilter=o,r1.wrapS=xl,r1.wrapT=xl,r1.generateMipmaps=!1,r1.needsUpdate=!0),r1)),E){if(O.setValue(N,`toneMappingExposure`,M.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&nn.refreshFogUniforms(k,a),nn.refreshMaterialUniforms(k,r,Ce,Se,A.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ne,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}eg.upload(N,cr(b),k,vt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(eg.upload(N,cr(b),k,vt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(N,`center`,i.center),O.setValue(N,`modelViewMatrix`,i.modelViewMatrix),O.setValue(N,`normalMatrix`,i.normalMatrix),O.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];pn.update(n,w),pn.bind(n,w)}}return w}(e,t,n,r,i);P.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=Ct.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;F.setup(i,r,c,n,l);let _,v=un;if(l!==null&&(_=bt.get(l),(v=dn).setIndex(_)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*dt()),v.setMode(N.LINES)):v.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*dt()),i.isLineSegments?v.setMode(N.LINES):i.isLineLoop?v.setMode(N.LINE_LOOP):v.setMode(N.LINE_STRIP)}else i.isPoints?v.setMode(N.POINTS):i.isSprite&&v.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(pt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?bt.get(l).bytesPerElement:1,o=_t.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),se!==null&&se.renderStart(e,t,n),A=an.get(n),A.init(t),ae.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),se!==null&&se.updateLights(A.state.lightsArray),at=this.localClippingEnabled,(it=on.init(this.clippingPlanes,at))===!0&&on.setGlobalState(this.clippingPlanes,t),se!==null&&sn.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];xn(o,n,t,e),r.add(o)}else xn(i,n,t,e),r.add(i)}}),A=ae.pop(),se!==null&&se.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=_t.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}pt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Sn=null;function Cn(){Tn.stop()}function wn(){Tn.start()}let Tn=new cf;function En(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ct.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ot);let i=Tt.update(e),a=e.material;a.visible&&re.push(e,i,a,n,ct.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Tt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ct.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ct.copy(e.boundingSphere.center)),ct.applyMatrix4(e.matrixWorld).applyMatrix4(ot)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&re.push(e,i,c,n,ct.z,s,t)}}else a.visible&&re.push(e,i,a,n,ct.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)En(i[e],t,n,r)}function er(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),it===!0&&on.setGlobalState(M.clippingPlanes,n),r&&P.viewport(ge.copy(r)),i.length>0&&nr(i,t,n),a.length>0&&nr(a,t,n),o.length>0&&nr(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function tr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=pt.has(`EXT_color_buffer_half_float`)||pt.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new or(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,mt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bn.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||ge;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),u=M.getActiveCubeFace(),d=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(ye),(be=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),ut&&cn.render(n);let f=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),it===!0&&on.setGlobalState(M.clippingPlanes,r),nr(e,n,r),vt.updateMultisampleRenderTarget(a),vt.updateRenderTargetMipmap(a),pt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,rr(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(vt.updateMultisampleRenderTarget(a),vt.updateRenderTargetMipmap(a))}M.setRenderTarget(s,u,d),M.setClearColor(ye,be),p!==void 0&&(r.viewport=p),M.toneMapping=f}function nr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&rr(o,t,n,s,l,c)}}function rr(e,t,n,r,i,a){se!==null&&i.isNodeMaterial&&se.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function ar(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function sr(e,t,n){t.isScene!==!0&&(t=lt);let r=_t.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=tn.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=tn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=yt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,yn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ur(e,s),d}else s.uniforms=tn.getUniforms(e),se!==null&&e.isNodeMaterial&&se.build(e,n,s),e.onBeforeCompile(s,M),d=tn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=on.uniform),ur(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ar(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function cr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=eg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ur(e,t){let n=_t.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function dr(e){let t=_t.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=mt.textureFormatReadable(e.format),t.__typeReadable=mt.textureTypeReadable(e.type)),t}Tn.setAnimationLoop(function(e){Sn&&Sn(e)}),typeof self<`u`&&Tn.setContext(self),this.setAnimationLoop=function(e){Sn=e,hn.setAnimationLoop(e),e===null?Tn.stop():Tn.start()},hn.addEventListener(`sessionstart`,Cn),hn.addEventListener(`sessionend`,wn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){en(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;se!==null&&se.renderStart(e,t);let n=hn.enabled===!0&&hn.isPresenting===!0,r=j!==null&&(pe===null||n)&&j.begin(M,pe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),hn.enabled===!0&&hn.isPresenting===!0&&(j===null||j.isCompositing()===!1)&&(hn.cameraAutoUpdate===!0&&hn.updateCamera(t),t=hn.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,pe),A=an.get(e,ae.length),A.init(t),A.state.textureUnits=vt.getTextureUnits(),ae.push(A),ot.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?rt.setFromArrayCamera(t):nt.setFromProjectionMatrix(ot,xt,t.reversedDepth),at=this.localClippingEnabled,it=on.init(this.clippingPlanes,at),re=rn.get(e,ie.length),re.init(),ie.push(re),this.info.render.frame++,hn.enabled===!0&&hn.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&En(e,t,-1/0,M.sortObjects)}En(e,t,0,M.sortObjects),re.finish(),se!==null&&se.updateLights(A.state.lightsArray),M.sortObjects===!0&&re.sort(we,Te),(ut=hn.enabled===!1||hn.isPresenting===!1||hn.hasDepthSensing()===!1)&&cn.addToRenderList(re,e),this.info.autoReset===!0&&this.info.reset(),it===!0&&on.beginShadows();let i=A.state.shadowsArray;if(sn.render(i,e,t),it===!0&&on.endShadows(),(r&&j.hasRenderPass())===!1){let n=re.opaque,r=re.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)tr(n,r,e,i[t]);ut&&cn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];er(re,e,n,n.viewport)}}else r.length>0&&tr(n,r,e,t),ut&&cn.render(e),er(re,e,t)}pe!==null&&fe===0&&(vt.updateMultisampleRenderTarget(pe),vt.updateRenderTargetMipmap(pe)),r&&j.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),F.resetDefaultState(),me=-1,he=null,ae.pop(),ae.length>0?(A=ae[ae.length-1],vt.setTextureUnits(A.state.textureUnits),it===!0&&on.setGlobalState(M.clippingPlanes,A.state.camera)):A=null,ie.pop(),re=ie.length>0?ie[ie.length-1]:null,se!==null&&se.renderEnd()},this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return fe},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(e,t,n){let r=_t.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),_t.get(e.texture).__webglTexture=t,_t.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=_t.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){pe=e,de=t,fe=n;let r=null,i=!1,a=!1;if(e){let o=_t.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest,P.viewport(ge),P.scissor(_e),P.setScissorTest(ve),me=-1;return}if(o.__webglFramebuffer===void 0)vt.setupRenderTarget(e);else if(o.__hasExternalTextures)vt.rebindTextures(e,_t.get(e.texture).__webglTexture,_t.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&_t.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);vt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=_t.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&vt.useMultisampledRTT(e)===!1?_t.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest}else ge.copy(Ee).multiplyScalar(Ce).round(),_e.copy(et).multiplyScalar(Ce).round(),ve=tt;if(n!==0&&(r=ce),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(ge),P.scissor(_e),P.setScissorTest(ve),i){let r=_t.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=_t.get(e.textures[r]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=_t.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}me=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){en(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=_t.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=dr(o);if(u.__formatReadable===!1){en(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){en(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,fn.convert(c),fn.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=_t.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=dr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,fn.convert(u),fn.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;vt.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=fn.convert(t.format),_=fn.convert(t.type),v;t.isData3DTexture?(vt.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(vt.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(vt.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=_t.get(e),r=_t.get(t),h=_t.get(n.__renderTarget),g=_t.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_t.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_t.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||_t.has(e)){let n=_t.get(e),r=_t.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,le),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,ue);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){_t.get(e).__webglFramebuffer===void 0&&vt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?vt.setTextureCube(e,0):e.isData3DTexture?vt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?vt.setTexture2DArray(e,0):vt.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){de=0,fe=0,pe=null,P.reset(),F.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bn._getDrawingBufferColorSpace(e),t.unpackColorSpace=bn._getUnpackColorSpace()}},a1=new lr,o1=new lr,s1=new I,c1=new I,l1=new I,u1=[new I,new I,new I,new I],d1=[new I,new I,new I,new I],f1=[new I,new I,new I,new I,new I,new I,new I,new I],p1=2,m1=.1,h1=class extends id{constructor(){super(new pd(-5,5,5,-5,.5,500)),this.isSunLightShadow=!0,this.mapSize.set(1024,1024),this._cameras=[],this._matrices=[],this._frustums=[],this._cascadeSplits=[,,,].fill(0),this._cascadeData=[],this._viewportCount=p1,this._frameExtents.set(2,1);for(let e=0;e<p1;e++)this._cameras.push(new pd),this._matrices.push(new lr),this._frustums.push(new lc),this._cascadeData.push(new ir);for(;this._viewports.length<p1;)this._viewports.push(new ir)}getCamera(e=0){return this._cameras[e]}getMatrix(e=0){return this._matrices[e]}getFrustum(e=0){return this._frustums[e]}updateMatrices(e,t){if(t===void 0)return;let n=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.x),r=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.y);for(let e=0;e<p1;e++)this._viewports[e].set(e+n,r,1-2*n,1-2*r);let i=this.mapSize.x*(1-2*n),a=this.mapSize.y*(1-2*r),o=Math.min(i,a),s=this.camera,c=t.near,l=Math.max(c+1e-6,Math.min(s.far,t.far)),u=this._cascadeSplits;u[0]=c;for(let e=1;e<p1;e++){let t=e/p1,n=c+(l-c)*t,r=c>0?c*(l/c)**+t:n;u[e]=(n+r)*.5}u[p1]=l,s1.setFromMatrixPosition(e.matrixWorld).negate().normalize(),c1.set(0,1,0),Math.abs(c1.dot(s1))>.99&&c1.set(0,0,1),a1.lookAt(l1.set(0,0,0),s1,c1),o1.copy(a1).transpose().multiply(t.matrixWorld);let d=t.reversedDepth?1:t.coordinateSystem===2001?0:-1,f=t.projectionMatrixInverse,p=-1/0;for(let e=0;e<4;e++){let n=e===0||e===1?1:-1,r=e===0||e===3?1:-1,i=u1[e].set(n,r,d).applyMatrix4(f),a=d1[e];t.isPerspectiveCamera===!0?a.copy(i).multiplyScalar(l/c):a.set(i.x,i.y,-l),i.applyMatrix4(o1),a.applyMatrix4(o1),p=Math.max(p,i.z,a.z)}p+=l;let m=s.near;for(let e=0;e<p1;e++){let t=e===0?u[0]:this._cascadeData[e-1].z,n=u[e+1],r=n-m1*(n-u[e]);this._cascadeData[e].set(e===0?-1e10:t,n,r,0);let d=(t-c)/(l-c),f=(n-c)/(l-c);l1.set(0,0,0);for(let e=0;e<4;e++)f1[e*2].lerpVectors(u1[e],d1[e],d),f1[e*2+1].lerpVectors(u1[e],d1[e],f),l1.add(f1[e*2]).add(f1[e*2+1]);l1.multiplyScalar(1/8);let h=0,g=1/0;for(let e=0;e<8;e++)h=Math.max(h,f1[e].distanceToSquared(l1)),g=Math.min(g,f1[e].z);let _=Math.sqrt(h);if(o>1){_/=1-1/o;let e=2*_/i,t=2*_/a;l1.x=Math.round(l1.x/e)*e,l1.y=Math.round(l1.y/t)*t}l1.z=p+m,l1.applyMatrix4(a1);let v=this._cameras[e];v.position.copy(l1),v.quaternion.setFromRotationMatrix(a1),v.left=-_,v.right=_,v.top=_,v.bottom=-_,v.near=m,v.far=p-g+2*m,v.coordinateSystem=s.coordinateSystem,v._reversedDepth=s.reversedDepth,v.updateProjectionMatrix(),v.updateMatrixWorld(),this._updateMatrix(v,this._matrices[e],this._frustums[e],this._viewports[e])}}},g1=class extends Eu{constructor(e,t){super(e,t),this.isSunLight=!0,this.type=`SunLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.shadow=new h1}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t}},_1=.29,v1=e=>7+32*(1-Math.exp(-.29*e))/_1,y1=(e,t)=>10.5*Math.min(1,e/.55)**1.4*Math.exp(-e*.33)*(.3+.7*t),b1=(e,t,n)=>{let r=Math.min(88,Math.max(6,(t-e.ox)*e.dx+(n-e.oz)*e.dz)),i=t-e.ox-e.dx*r,a=n-e.oz-e.dz*r,o=Math.hypot(i,a)||1;return[o,i/o,a/o]};function x1(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function S1(e,t){let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296}function C1(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r;i=i*i*i*(i*(i*6-15)+10),a=a*a*a*(a*(a*6-15)+10);let o=S1(n,r),s=S1(n+1,r),c=S1(n,r+1),l=S1(n+1,r+1);return o+(s-o)*i+(c-o)*a+(o-s-c+l)*i*a}function w1(e,t,n=5,r=.5,i=2.03){let a=0,o=.5,s=0;for(let c=0;c<n;c++)a+=o*C1(e,t),s+=o,o*=r,e=e*i+17.3,t=t*i-9.1;return a/s}function T1(e,t,n=5){let r=0,i=.5,a=0,o=1;for(let s=0;s<n;s++){let n=1-Math.abs(C1(e,t)*2-1);n*=n*o,o=Math.min(1,n*2),r+=i*n,a+=i,i*=.5,e=e*2.07+31.7,t=t*2.07+11.9}return r/a}var z=(e,t=0,n=1)=>e<t?t:e>n?n:e,B=(e,t,n)=>e+(t-e)*n,V=(e,t,n)=>{let r=z((n-e)/(t-e));return r*r*(3-2*r)},H=(e,t,n,r)=>t+(e-t)*Math.exp(-r/n),E1={u0:-792,u1:792},e0=[[-318,2.2,1],[-271,.45,0],[-222,4.6,3],[-170,.45,0],[-121,2.2,1],[-74,.45,0],[-27,2.2,1],[27,4.6,3],[80,.45,0],[128,2.2,1],[176,.45,0],[226,4.6,3],[273,.45,0],[318,2.2,1]],t0=e0.length-1,n0=e0[0][0],r0=e0[t0][0],i0=1.15,a0=2.7,o0=e=>24*Math.sin(e*.0042+.6)+9*Math.sin(e*.0107+2.1),s0=e=>9*Math.sin(e*.0117+1)+4*Math.sin(e*.027);function c0(e,t,n=[0,0]){let r=t-o0(e);return n[0]=e+s0(r),n[1]=r,n}function l0(e,t,n=[0,0]){let r=e-s0(t);return n[0]=r,n[1]=t+o0(r),n}var u0=(e,t)=>12+.0125*e+48e-6*t*t+.55*Math.sin(e*.009+t*.013)+.35*Math.sin(t*.021-e*.004),d0=e=>e%16==8,f0=new Float32Array(t0*73),p0=new Float32Array(t0*72),m0=new Float32Array(t0*72),h0=e=>d0(e)?1.9:.4;for(let e=0;e<t0;e++){for(let t=0;t<=72;t++)f0[e*73+t]=E1.u0+t*22+(d0(t)||t===0||t===72?0:(S1(t*7+3,e*13+5)-.5)*7);for(let t=0;t<72;t++){let n=(f0[e*73+t]+f0[e*73+t+1])/2,r=(e0[e][0]+e0[e+1][0])/2;p0[e*72+t]=u0(n,r)-.1+(S1(t*3+1,e*5+2)-.5)*.12,m0[e*72+t]=S1(t+101,e+77)}}var g0=[{r:8,c0:14,n:3,type:`sanheyuan`},{r:5,c0:25,n:2,type:`tin`},{r:8,c0:62,n:3,type:`sanheyuan`},{r:5,c0:64,n:3,type:`sanheyuan`},{r:8,c0:43,n:2,type:`tin`},{r:4,c0:60,n:2,type:`tin`}],_0=new Uint8Array(t0*72);for(let e of g0){let t=-1e9;for(let n=e.c0;n<e.c0+e.n;n++)t=Math.max(t,p0[e.r*72+n]);e.level=t+.32;for(let t=e.c0;t<e.c0+e.n;t++)p0[e.r*72+t]=e.level,_0[e.r*72+t]=1;e.u0=f0[e.r*73+e.c0],e.u1=f0[e.r*73+e.c0+e.n],e.v0=e0[e.r][0]+e0[e.r][1],e.v1=e0[e.r+1][0]-e0[e.r+1][1]}var v0=(e,t)=>f0[e*73+z(t,0,72)],y0=(e,t)=>p0[z(e,0,t0-1)*72+z(t,0,71)];function b0(e){for(let t=0;t<t0;t++)if(e<e0[t+1][0])return t;return t0-1}function x0(e,t){let n=z(Math.floor((t-E1.u0)/22),0,71);return t<v0(e,n)?n--:t>=v0(e,n+1)&&n++,z(n,0,71)}var S0=(e,t)=>e>E1.u0&&e<E1.u1&&t>n0&&t<r0,C0={x0:-1900,z0:-1500,nx:401,nz:301,s:10},w0=[1.5,.45,.85,1],T0=null;function E0(){if(T0)return T0;let{nx:e,nz:t,s:n}=C0,r=e*t,i=new Float64Array(r),a=new Float32Array(r),o=new Uint8Array(r),s=new Int32Array(r),c=new Float64Array(r),l=new Float32Array(r),u=new Int32Array(r),d=new Int32Array(r),f=new Int32Array(r),p=new Float32Array(r),m=new Float32Array(r),h=new Float32Array(r),g=new Float32Array(r);for(let r=0,s=0;r<t;r++)for(let c=0;c<e;c++,s++){let l=C0.x0+c*n,u=C0.z0+r*n,[d,f]=c0(l,u),_=Math.max(0,Math.abs(f)-318),v=Math.max(0,E1.u0-d),y=Math.max(0,d-E1.u1);p[s]=u0(z(d,-900,900),z(f,-330,330));let b=w1(l*.0011+5,u*.0011-3,4),x=.45+1.1*V(.3,.72,w1(l*.0023+31,u*.0023+12,3)),S=Math.exp(-((f/70)**2));a[s]=(V(4,420,_)*(95+150*b)+V(300,1200,_)*150+V(40,640,y)*215*(1-.62*S)+V(700,1400,y)*120)*x+V(60,800,v)*20*b,m[s]=Math.exp(-(((l+945+150*(w1(u*.0052+4.4,l*.002+1.7,3)-.5))/120)**2))*V(30,120,Math.abs(u+20)-(u<0?0:60))*(u<0?58:46)*(.22+1.45*T1(l*.0034+3.1,u*.0058+8.2,6))*V(0,60,v+_*.3);let C=Math.min(c,e-1-c,r,t-1-r)*n;h[s]=C,o[s]=+(_+v+y<=0||C<=0),g[s]=.55+.9*w1(l*.006+3,u*.006+70,3),i[s]=o[s]?0:a[s]*(.3+.5*w1(l*.0042-9,u*.0042+21,5))+Math.min(_+v+y,400)*.04}let _=[-1,1,-e,e,-e-1,-e+1,e-1,e+1],v=[1,1,1,1,Math.SQRT2,Math.SQRT2,Math.SQRT2,Math.SQRT2].map(e=>e*n);for(let e=0;e<16;e++){d.fill(-1);let e=0;for(let e=0;e<r;e++){if(c[e]=n*n,s[e]=e,o[e])continue;let t=0;for(let n=0;n<8;n++){let r=e+_[n],a=(i[e]-i[r])/v[n]*(.78+.44*S1(e*8+n,5));a>t&&(t=a,s[e]=r,l[e]=v[n])}}for(let e=r-1;e>=0;e--)s[e]!==e&&(f[e]=d[s[e]],d[s[e]]=e);for(let t=0;t<r;t++)if(s[t]===t){let n=e;for(u[e++]=t;n<e;){for(let t=d[u[n]];t>=0;t=f[t])u[e++]=t;n++}}for(let e=r-1;e>=0;e--){let t=u[e];s[t]!==t&&(c[s[t]]+=c[t])}for(let e=0;e<r;e++){let t=u[e],n=s[t];if(o[t])continue;let r=a[t]*.16;if(n===t){i[t]+=r*.3;continue}let d=w0[0]*g[t]*c[t]**+w0[1]/l[t];i[t]=Math.min((i[t]+r+d*i[n])/(1+d),i[n]+w0[2]*l[t])}}for(let t=0;t<2;t++){l.set(i);for(let t=e;t<r-e;t++)o[t]||(i[t]=l[t]*.5+(l[t-1]+l[t+1]+l[t-e]+l[t+e])*.125)}let y=0,b=0;for(let e=0;e<r;e++)a[e]>60&&(y+=i[e],b+=a[e]);let x=Math.min(1.25,b/y*w0[3]);T0=new Float32Array(r);for(let n=0,r=0;n<t;n++)for(let a=0;a<e;a++,r++){let o=i[r];a&&n&&a<e-1&&n<t-1&&(o=o*.46+(i[r-1]+i[r+1]+i[r-e]+i[r+e])*.09+(i[r-e-1]+i[r-e+1]+i[r+e-1]+i[r+e+1])*.045),T0[r]=p[r]+(o*x+m[r])*V(0,620,h[r])-40*(1-V(0,300,h[r]))}return T0}function ev(e,t,n){if(e===1){let e=Math.abs(t);return n+.28-1.65*(1-V(1.0999999999999999,1.21,e))}if(e===2)return n+.38;if(e===3){let e=Math.abs(t-a0);return n+.38-.1*V(0,.6,Math.abs(t-.4)<.6?.6-Math.abs(t-.4):0)-1.7*(1-V(1.0999999999999999,1.21,e))}return n+.3}var tv=[0,0];function nv(e,t){let n=b0(t),r=x0(n,e),i=y0(n,r),a=i;for(let o=0;o<2;o++){let s=v0(n,r+o),c=h0(r+o),l=Math.abs(e-s),u=y0(n,r+(o?1:-1)),d=d0(r+o)?u0(s,t)+.36:Math.max(i,u)+.28;a=Math.max(a,i+(d-i)*(1-V(c,c+.45,l)))}for(let r=0;r<2;r++){let o=e0[n+r],s=t-o[0],c=Math.abs(s),l=u0(e,o[0]);if(o[2]===0){let t=Math.max(i,y0(n+(r?1:-1),x0(z(n+(r?1:-1),0,t0-1),e)))+.28;a=Math.max(a,i+(t-i)*(1-V(o[1],o[1]+.45,c)))}else c<o[1]?(a=ev(o[2],s,l),(o[2]===2||o[2]===3&&s<0)&&(a-=.08*V(o[1]-.7,o[1],c))):a=Math.max(a,i+(l+.3-i)*(1-V(o[1],o[1]+.6,c)))}return a}function U(e,t){c0(e,t,tv);let n=tv[0],r=tv[1],i=Math.max(Math.max(E1.u0-n,n-E1.u1),Math.max(n0-r,r-r0));if(i<=0)return nv(n,r);let a=V(0,16,i),o=function(e,t){let n=E0(),r=z((e-C0.x0)/C0.s,0,C0.nx-1.001),i=z((t-C0.z0)/C0.s,0,C0.nz-1.001),a=Math.floor(r),o=Math.floor(i);r-=a,i-=o;let s=o*C0.nx+a;return(n[s]*(1-r)+n[s+1]*r)*(1-i)+(n[s+C0.nx]*(1-r)+n[s+C0.nx+1]*r)*i}(e,t);return a>=1?o:B(nv(z(n,E1.u0+.01,E1.u1-.01),z(r,n0+.01,r0-.01)),o,a)}function rv(e,t,n={}){c0(e,t,tv);let r=tv[0],i=tv[1];if(n.u=r,n.v=i,n.paddy=-1,n.canal=!1,n.sep=-1,!S0(r,i))return n.kind=`hill`,n;let a=b0(i),o=x0(a,r);for(let e=0;e<2;e++){let t=e0[a+e],s=i-t[0];if(Math.abs(s)<t[1]){n.sep=a+e;let r=t[2]===1?s:t[2]===3?s-a0:99;return Math.abs(r)<1.15?(n.kind=`canal`,n.canal=!0):n.kind=t[2]===2||t[2]===3?`road`:`bund`,n}if(Math.abs(r-v0(a,o+e))<h0(o+e))return n.kind=d0(o+e)?`road`:`bund`,n}return _0[a*72+o]?n.kind=`road`:(n.kind=`paddy`,n.paddy=a*72+o),n}var iv=e0.map((e,t)=>[e,t]).filter(([e])=>e[2]===1||e[2]===3).map(([e,t])=>({i:t,v:e[0]+(e[2]===3?a0:0)})),av=e=>{let t=String(+e.toFixed(6)),n=t.includes(`.`)||t.includes(`e`)?t:t+`.0`;return e<0?`(${n})`:n},ov=`
#define ROWS ${t0}
#define COLS 72
uniform highp sampler2D tLay;   // x:左緣 u  y:田面高  z:亂數  w:右緣 u
uniform highp sampler2D tHill;
const vec3 SEP[${e0.length}] = vec3[${e0.length}](${e0.map(e=>`vec3(${av(e[0])},${av(e[1])},${av(e[2])})`).join(`,`)});
float cV(float x){ return 24.*sin(x*.0042+.6)+9.*sin(x*.0107+2.1); }
float dU(float v){ return 9.*sin(v*.0117+1.)+4.*sin(v*.027); }
vec2 toUV(vec2 p){ float v=p.y-cV(p.x); return vec2(p.x+dU(v),v); }
vec2 toXZ(vec2 q){ float x=q.x-dU(q.y); return vec2(x,q.y+cV(x)); }
float baseH(float u,float v){ return 12.+.0125*u+.000048*v*v+.55*sin(u*.009+v*.013)+.35*sin(v*.021-u*.004); }
bool isCross(int i){ return i%16==8; }
float edgeHW(int i){ return isCross(i)?1.9:.4; }
vec4 lay(int r,int c){ return texelFetch(tLay,ivec2(clamp(c,0,COLS-1),clamp(r,0,ROWS-1)),0); }
int rowOf(float v){ for(int r=0;r<ROWS;r++) if(v<SEP[r+1].x) return r; return ROWS-1; }
int colOf(int r,float u){ int c=clamp(int(floor((u-${av(E1.u0)})/${av(22)})),0,COLS-1); vec4 l=lay(r,c); if(u<l.x) c--; else if(u>=l.w) c++; return clamp(c,0,COLS-1); }
float ss(float a,float b,float x){ return smoothstep(a,b,x); }
float gNoCarve=0.;
float hillH(vec2 p){ vec2 f=clamp((p-vec2(${av(C0.x0)},${av(C0.z0)}))/${av(C0.s)},vec2(0.),vec2(${av(C0.nx-1.001)},${av(C0.nz-1.001)})); ivec2 i=ivec2(floor(f)); f-=vec2(i);
  float a=texelFetch(tHill,i,0).r,b=texelFetch(tHill,i+ivec2(1,0),0).r,c=texelFetch(tHill,i+ivec2(0,1),0).r,d=texelFetch(tHill,i+ivec2(1,1),0).r; return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
float sepProfile(float ty,float s,float b){
  if(gNoCarve>.5) return b+(ty==3.?.38:ty==2.?.38:.28);
  if(ty==1.){ return b+.28-1.65*(1.-ss(${av(1.0999999999999999)},${av(1.21)},abs(s))); }
  if(ty==2.) return b+.38;
  if(ty==3.){ float a=abs(s-${av(a0)}); return b+.38-.1*ss(0.,.6,max(0.,.6-abs(s-.4)))-1.7*(1.-ss(${av(1.0999999999999999)},${av(1.21)},a)); }
  return b+.3; }
// 回傳：x 高度、y 種類（0 田 1 田埂 2 農路 3 圳壁 4 圳底）、z 到最近邊的距離、w 田面高
vec4 plainInfo(float u,float v){
  int r=rowOf(v),c=colOf(r,u); vec4 l=lay(r,c); float L=l.y,h=L,kind=0.,ed=1e3;
  for(int k=0;k<2;k++){ float e=k==0?l.x:l.w; float hw=edgeHW(c+k),d=abs(u-e),Ln=lay(r,c+(k==1?1:-1)).y; bool X=isCross(c+k);
    float top=X?baseH(e,v)+.36:max(L,Ln)+.28; float w=1.-ss(hw,hw+.45,d); h=max(h,L+(top-L)*w); if(d<hw+.3) kind=X?2.:1.; ed=min(ed,d-hw); }
  for(int k=0;k<2;k++){ vec3 S=SEP[r+k]; float s=v-S.x,d=abs(s),b=baseH(u,S.x);
    if(S.z==0.){ int rn=clamp(r+(k==1?1:-1),0,ROWS-1); float top=max(L,lay(rn,colOf(rn,u)).y)+.28; h=max(h,L+(top-L)*(1.-ss(S.y,S.y+.45,d))); if(d<S.y+.3) kind=1.; }
    else if(d<S.y){ h=sepProfile(S.z,s,b); if(S.z==2.||(S.z==3.&&s<0.)) h-=.08*ss(S.y-.7,S.y,d); float cs=S.z==1.?abs(s):S.z==3.?abs(s-${av(a0)}):9.; kind=cs<${av(i0)}?4.:cs<${av(1.47)}?3.:(S.z==1.?1.:2.); if(S.z==3.&&s>.0&&kind==2.) kind=1.; }
    else { h=max(h,L+(b+.3-L)*(1.-ss(S.y,S.y+.6,d))); if(d<S.y+.35) kind=1.; }
    ed=min(ed,d-S.y); }
  return vec4(h,kind,ed,L); }
vec4 groundInfo(vec2 p){ vec2 q=toUV(p); float o=max(max(${av(E1.u0)}-q.x,q.x-${av(E1.u1)}),max(${av(n0)}-q.y,q.y-${av(r0)}));
  if(o<=0.) return plainInfo(q.x,q.y); float m=ss(0.,16.,o),hh=hillH(p); if(m>=1.) return vec4(hh,5.,1e3,hh);
  vec4 a=plainInfo(clamp(q.x,${av(E1.u0+.01)},${av(E1.u1-.01)}),clamp(q.y,${av(n0+.01)},${av(r0-.01)})); return vec4(mix(a.x,hh,m),5.,1e3,a.w); }
float groundH(vec2 p){ return groundInfo(p).x; }
bool plainCanal(vec2 p){ vec2 q=toUV(p); if(q.x<${av(E1.u0-13)}||q.x>${av(E1.u1+13)}) return false; for(int i=0;i<ROWS+1;i++){ if(SEP[i].z==1.||SEP[i].z==3.){ float s=abs(q.y-SEP[i].x-(SEP[i].z==3.?${av(a0)}:0.)); if(s<${av(1.3499999999999999)}) return true; } } return false; }
`,sv=[16,31,20,-9],cv=[.3,.92,.96,.13],lv=[0,.02,1,.75],W={x0:-800,z0:-400,s:5,nx:320,nz:160},uv={season:16,drag:.045,rot:4,over:9,regen:2.4},dv=class{constructor(e){let t=W.nx*W.nz;this.n=t;for(let e of[`T`,`ice`,`snow`,`moist`,`crust`,`frz`,`rh`,`gold`,`health`,`w0`,`w1`,`w2`,`w3`,`smoke`,`flat`])this[e]=new Float32Array(t);this.paddy=new Int32Array(t),this.kind=new Uint8Array(t),this.rnd=new Float32Array(t),this.season=[1,0],this.old=[1,0],this.wr=[1e4,1e4],this.sw=[[0,1,0,0],[1,0,0,0]],this.dT=15,this.over=[0,0],this.overT=[!1,!1],this.b={x:-560,z:0,a:0,tx:-560,tz:0,ta:0},this.swept=0,this.power=100,this.storm=[0,0],this.gust=0,this.t=0,this.row=0,this.water=new Float32Array(t0*72).fill(.07),this.flow=new Float32Array(t0*72),this.turb=new Float32Array(t0*72),this.gates=[],this.gateOf=new Int16Array(t0*72).fill(-1),this.gateB=new Int16Array(t0*72).fill(-1);for(let e of iv)for(let t=5;t<72;t+=12){let n=v0(Math.min(e.i,t0-1),t),[r,i]=l0(n+1.2,e.v),a=this.gates.length;this.gates.push({id:a,x:r,z:i,u:n+1.2,v:e.v,open:0,target:0,turn:0,sep:e.i});for(let n of[e.i-1,e.i])if(n>=0&&n<t0){for(let e=t-6;e<t+6;e++)if(e>=0&&e<72){let t=n*72+e;this.gateOf[t]<0?this.gateOf[t]=a:this.gateB[t]=a}}}for(let e=0;e<t0;e++)for(let t=0;t<72;t++)this.gateOf[e*72+t]<0&&(this.gateOf[e*72+t]=Math.max(0,this.gates.findIndex(n=>(n.sep===e||n.sep===e+1)&&Math.abs(n.u-v0(e,t))<200)));let n={};this.w0,this.w1,this.w2,this.w3;for(let t=0;t<W.nz;t++)for(let r=0;r<W.nx;r++){let i=t*W.nx+r,a=W.x0+(r+.5)*W.s,o=W.z0+(t+.5)*W.s;rv(a,o,n),this.rnd[i]=S1(r+e,t-e);let{r:s,c}=mv(a,o);this.paddy[i]=n.kind===`hill`?-1:s*72+c,this.kind[i]=n.kind===`paddy`?1:n.kind===`hill`?0:2,this.health[i]=+!_0[s*72+c]}this.arr={T:this.T,crust:this.crust,flat:this.flat,frz:this.frz,gold:this.gold,health:this.health,ice:this.ice,kind:this.kind,moist:this.moist,paddy:this.paddy,rh:this.rh,rnd:this.rnd,smoke:this.smoke,snow:this.snow,w0:this.w0,w1:this.w1,w2:this.w2,w3:this.w3,water:this.water},this.acc=0,this.speed=0,this.changed=0,this.regen=void 0,this.free=!1,this._cx=this._cz=null,this._p={},this.settle()}settle(){this.old=[...this.season],this.wr=[1e4,1e4];for(let e=0;e<2;e++)for(let t=0;t<4;t++)this.sw[e][t]=+(this.season[e]===t);this.dT=Math.abs(sv[this.season[0]]-sv[this.season[1]]);let e=[0,0,0,0];for(let e=0;e<this.water.length;e++)this.water[e]=.07;for(let t=0;t<this.n;t++){let[n,r]=this.cell(t);this.weights(n,r,e);let i=0,a=0,o=0;for(let t=0;t<4;t++)i+=e[t]*sv[t],a+=e[t]*cv[t],o+=e[t]*lv[t];this.T[t]=i,this.rh[t]=a,this.gold[t]=o,this.w0[t]=e[0],this.w1[t]=e[1],this.w2[t]=e[2],this.w3[t]=e[3],this.kind[t]===1&&this.paddy[t]>=0&&(this.water[this.paddy[t]]=.07*(1-V(.3,.7,e[2]))),this.moist[t]=this.kind[t]===1?B(.95,.5,e[2]):.35,this.crust[t]=e[2]*.9,this.ice[t]=e[3]*.07,this.frz[t]=e[3],this.snow[t]=e[3]*.8}for(let t=0;t<this.water.length;t++){let n=t/72|0,r=t%72,[i,a]=l0((v0(n,r)+v0(n,r+1))/2,(e0[n][0]+e0[n+1][0])/2);this.weights(i,a,e),this.water[t]=.075*e[0]+.06*e[1]+.06*e[3]}}cell(e){return[W.x0+(e%W.nx+.5)*W.s,W.z0+((e/W.nx|0)+.5)*W.s]}idx(e,t){let n=Math.floor((e-W.x0)/W.s),r=Math.floor((t-W.z0)/W.s);return n<0||r<0||n>=W.nx||r>=W.nz?-1:r*W.nx+n}side(e,t){let n=this.b;return(e-n.x)*Math.cos(n.a)+(t-n.z)*Math.sin(n.a)+(C1(e*.035+7,t*.035)-.5)*16}weights(e,t,n){let r=this.side(e,t),i=V(-11,11,r),a=pv(this.wr[0],-r),o=pv(this.wr[1],r);return n[0]=n[1]=n[2]=n[3]=0,n[this.season[0]]+=(1-i)*a,n[this.old[0]]+=(1-i)*(1-a),n[this.season[1]]+=i*o,n[this.old[1]]+=i*(1-o),i}turn(e,t){return this.season[e]!==t&&(this.wr[e]>400&&(this.old[e]=this.season[e]),this.season[e]=t,this.wr[e]=0,this.storm[e]=0,this.changed=this.t,!0)}sideIdx(e,t){return this.side(e,t)<0?0:1}setSeason(e,t){return this.season[e]===t||!this.free&&this.power<uv.season?!1:(this.free||(this.power-=uv.season),this.turn(e,t))}windAt(e,t,n){let r=this.sideIdx(e,t);this.season[r];let i=this.over[r],a=this.dT,o=this.sw[r],s=Math.exp(-Math.abs(this.side(e,t))/420),c=2.5+a*.12*s;c+=i*(o[1]*(24+.95*a*s)*(.5+.5*V(0,.85,this.storm[r]))+o[3]*(10+.5*a*s)+(o[0]+o[2])*(6+.3*a*s));let l=1+.16*Math.sin(this.t*1.45)+.1*Math.sin(this.t*2.9+1)+.05*Math.sin(this.t*5.3);c*=l;let u=this.b;return n.x=-Math.sin(u.a)*c,n.z=Math.cos(u.a)*c,n.v=c,n}step(e){this.t+=e;let t=this.b;for(let t=0;t<2;t++){this.wr[t]<3e3&&(this.wr[t]+=(30+.4*this.wr[t])*e);for(let n=0;n<4;n++)this.sw[t][n]=fv(H(this.sw[t][n],+(this.season[t]===n),.8,e))}this.dT=H(this.dT,Math.abs(sv[this.season[0]]-sv[this.season[1]]),.8,e);let n=t.tx-t.x,r=t.tz-t.z,i=Math.hypot(n,r),a=this.free;if(i>.01){let o=Math.min(i,46*e*Math.min(1,.25+i/30));a||(o=Math.min(o,this.power/uv.drag),this.power-=o*uv.drag),t.x+=n/i*o,t.z+=r/i*o,this.speed=o/e,this.power<=.01&&(t.tx=t.x,t.tz=t.z)}else this.speed=0;let o=t.ta-t.a;if(Math.abs(o)>.001){let n=Math.sign(o)*Math.min(Math.abs(o),.55*e);a||(this.power<Math.abs(n)*uv.rot&&(n=0),this.power-=Math.abs(n)*uv.rot),t.a+=n,n===0&&(t.ta=t.a)}for(let t=0;t<2;t++){let n=this.overT[t]&&(a||this.power>.5);n&&!a&&(this.power=Math.max(0,this.power-uv.over*e)),this.over[t]=fv(H(this.over[t],+!!n,n?1.6:2.4,e)),this.storm[t]=this.season[t]===1?z(this.storm[t]+e*(.012+.13*this.over[t]),0,1):Math.max(0,this.storm[t]-e*.2)}this.power=z(this.power+(this.regen??uv.regen)*e,0,100);let s=Math.ceil(W.nz/12);this.acc=(this.acc||0)+e;let c=.2/12;for(;this.acc>=c;)this.acc-=c,this.strip(this.row*s,Math.min(W.nz,(this.row+1)*s),.2),this.row=(this.row+1)%12,this.row===0&&this.waterStep(.2)}strip(e,t,n){let r=this.b;{let i=this.arr,a=r.x,o=r.z,s=r.a,c=this.season[0],l=this.season[1],u=this.over[0],d=this.over[1],f=this.storm[0],p=this.storm[1],m=this.old[0],h=this.old[1],g=this.wr[0],_=this.wr[1],{T:v,crust:y,flat:b,frz:x,gold:S,health:C,ice:w,kind:T,moist:E,paddy:D,rh:O,rnd:ee,smoke:k,snow:te,w0:ne,w1:re,w2:A,w3:ie,water:ae}=i,j=1-Math.exp(-n/3),M=Math.cos(s),oe=Math.sin(s);for(let r=e;r<t;r++)for(let e=0;e<W.nx;e++){let t=r*W.nx+e,i=W.x0+(e+.5)*W.s,s=W.z0+(r+.5)*W.s,se=ee[t],ce=(i-a)*M+(s-o)*oe+(se-.5)*14,le=V(-11,11,ce),ue=pv(g,-ce),de=pv(_,ce),fe=(1-le)*ue,pe=(1-le)*(1-ue),me=le*de,he=le*(1-de),ge=(c===0?fe:0)+(m===0?pe:0)+(l===0?me:0)+(h===0?he:0),_e=(c===1?fe:0)+(m===1?pe:0)+(l===1?me:0)+(h===1?he:0),ve=(c===2?fe:0)+(m===2?pe:0)+(l===2?me:0)+(h===2?he:0),ye=(c===3?fe:0)+(m===3?pe:0)+(l===3?me:0)+(h===3?he:0),be=u*(1-le)+d*le,xe=be*ye,Se=be*ge,Ce=ge*sv[0]+_e*sv[1]+ve*sv[2]+ye*sv[3]-16*xe+5*Se+6*be*ve,we=v[t]+=(Ce-v[t])*j,Te=j*(.55+.9*se),Ee=Math.abs(_e-re[t])+Math.abs(ye-ie[t]);ne[t]=fv(ne[t]+(ge-ne[t])*Te),re[t]=fv(re[t]+(_e-re[t])*Te),A[t]=fv(A[t]+(ve-A[t])*Te),ie[t]=fv(ie[t]+(ye-ie[t])*Te);let et=D[t],tt=et>=0?ae[et]:0,nt=T[t]===1,rt=w[t];if(we<0?rt+=(nt||tt>.01?-we*.0011:0)*n:rt-=we*.0022*n,w[t]=z(rt,0,nt?Math.max(tt,0)+.02:0),x[t]=z(x[t]+(we<0?-we*.011:-we*.02)*n,0,1),te[t]=z(te[t]+(we<1?ye*(.075+.12*be)*(.6+.8*se):-we*.014)*n,0,1),nt){let e=tt>.015&&rt<tt*.8;E[t]=H(E[t],e?1+.42*V(.1,.24,tt):ve>.5?.5:.75,e?9:ve>.5?48*(1+2.2*y[t])/(1+be*.6):50,n),y[t]=z(y[t]+(ve>.5&&tt<.03?.11+.12*be:-.25*(tt>.01?1:.15))*n,0,1);let r=C[t],i=ge*cv[0]+_e*cv[1]+ve*cv[2]+ye*cv[3],a=ge*lv[0]+_e*lv[1]+ve*lv[2]+ye*lv[3],o=i>O[t]?1:ye>.5?.3:1.1;O[t]+=(i-O[t])*Te*o,S[t]=fv(S[t]+(a-S[t])*Te);let s=0;we<-1&&(s+=.02*V(.26,.62,O[t])*(1-.6*A[t])),_e>.5&&(s+=.011*be*(le>.5?p:f)),tt>.22&&(s+=.005),tt<.01&&_e>.5&&(s+=.004),s+=Ee*.01,r>.12&&(C[t]=z(r-s*n+(ge>.6&&r>.4?.0016*n:0),.1,1)),b[t]=fv(H(b[t],_e*be*.8,be>.1?1.5:7,n))}k[t]>0&&(k[t]=Math.max(0,k[t]-n*.035))}}}waterStep(e){let t=[0,0,0,0];for(let t of this.gates)t.open=fv(H(t.open,t.target,.8,e));for(let n=0;n<this.water.length;n++){n/72|0,n%72,this._cx||this.centers();let r=this._cx[n],i=this._cz[n],a=this.weights(r,i,t),o=this.over[0]*(1-a)+this.over[1]*a,s=this.gates[this.gateOf[n]],c=this.gateB[n]>=0?this.gates[this.gateB[n]]:s,l=c.open>s.open?c:s,u=+(t[3]>.5),d=this.idx(r,i),f=d>=0&&this.ice[d]>.01&&this.T[d]>0?.004:0,p=t[0]*o,m=(1-u)*l.open*(.016+.05*p+.008*t[1])+f+t[1]*o*.01+p*.008,h=t[0]*.075+t[1]*.06+t[2]*0+t[3]*.06,g=this.water[n];g+=m*e,u||(g+=(h-g)*(g>h?l.open>.3?.012:.035:.02)*e*(t[2]>.5?(5+4*o)*(1-l.open*.8):1)),this.water[n]=z(g,0,.26),this.flow[n]=fv(H(this.flow[n],l.open*p,1.5,e)),this.turb[n]=Math.max(0,this.turb[n]-e*.02)}}centers(){let e=this.water.length;this._cx=new Float32Array(e),this._cz=new Float32Array(e);for(let t=0;t<e;t++){let e=t/72|0,n=t%72,r=l0((v0(e,n)+v0(e,n+1))/2,(e0[e][0]+e0[e+1][0])/2);this._cx[t]=r[0],this._cz[t]=r[1]}}soil(e,t,n={}){let r=rv(e,t,this._p||={}),i=this.idx(e,t);if(n.kind=r.kind,n.paddy=r.paddy,n.u=r.u,n.v=r.v,n.canal=r.canal,i<0)return n.T=16,n.ice=n.frz=n.snow=n.crust=n.smoke=n.flow=0,n.moist=.3,n.water=0,n.sink=.3,n.mudT=.3,n.rh=0,n;n.k=i,n.T=this.T[i],n.ice=this.ice[i],n.frz=this.frz[i],n.snow=this.snow[i],n.crust=this.crust[i],n.moist=this.moist[i],n.smoke=this.smoke[i],n.rh=this.rh[i]*this.health[i];let a=r.paddy;n.water=a>=0?this.water[a]:r.canal?.9:0,n.flow=a>=0?this.flow[a]:r.canal?.5:0;let o=n.mudT=V(6,30,n.T),s=a>=0?n.moist:r.canal?1:.22,c=.3+s*s*(.75+1.7*o)*(.62+.55*V(.03,.2,n.water))+(a>=0?o*V(.08,.22,n.water)*.9:0);return r.canal&&(c+=1.6),c*=1-.92*n.frz,n.under=c,n.sink=B(c,.35,V(.45,.8,n.crust)*.8)+.12,n}ricePct(){let e=0,t=0;for(let n=0;n<this.n;n++)this.kind[n]===1&&(e+=this.health[n],t++);return e/t}stamp(e,t,n,r){let i=Math.max(0,Math.floor((e-n-W.x0)/W.s)),a=Math.min(W.nx-1,Math.floor((e+n-W.x0)/W.s)),o=Math.max(0,Math.floor((t-n-W.z0)/W.s)),s=Math.min(W.nz-1,Math.floor((t+n-W.z0)/W.s));for(let c=o;c<=s;c++)for(let o=i;o<=a;o++){let i=W.x0+(o+.5)*W.s-e,a=W.z0+(c+.5)*W.s-t,s=Math.hypot(i,a);s<n&&r(c*W.nx+o,1-s/n)}}},fv=e=>e<1e-5?0:e;function pv(e,t){return e>2900?1:1-V(e-16,e+16,t)}function mv(e,t){let n=c0(e,t),r=b0(n[1]);return{r,c:x0(r,n[0])}}var hv=Math.sqrt(9.81/55),gv={len:14,wid:9},_v=7.6,vv=1.65,yv=5.5,bv=-985,xv=[-455,-70,300],Sv=[1.6,1.4,1.35],Cv=(e,t,n,r)=>[e*n-t*r,t*n+e*r];function wv(e){let t=Math.exp(-Math.max(0,e+985)/62);return o0(e)*V(-820,-640,e)-150*t-4+5*Math.sin(e*.011)}var Tv=class{constructor(e,t){this.w=e,this.rand=x1(t^20907),this.off=0,this.offV=0;let n=bv,r=wv(n),i=this.heading(n);this.feet=[0,1].map(e=>{let[t,a]=Cv(Math.cos(i),Math.sin(i),0,(e?1:-1)*_v);return this.mkFoot(e,n+t,r+a,i)}),this.com={x:n,z:r,vx:0,vz:0},this.xi={x:n,z:r},this.cop={x:n,z:r},this.st=0,this.sw=1,this.t=0,this.steps=0,this.mode=`walk`,this.modeT=0,this.strikes=0,this.learned={},this.cause={},this.recent=[],this.err={x:0,z:0,m:0},this.inst=0,this.Fest={x:0,z:0},this.F={x:0,z:0},this.lean={p:0,r:0,vp:0,vr:0},this.yaw=i,this.yawV=0,this.drop=0,this.dropV=0,this.pelvis={x:n,y:0,z:r},this.hipH=50,this.fall={th:0,w:0,dx:1,dz:0},this.reboot=0,this.stall=0,this.confuse=0,this.gyro=1,this.dist=0,this.target=this.plan(1,null),this.stepT=yv,this.lift0={x:this.feet[1].x,z:this.feet[1].z,y:this.feet[1].y},this.slipSum=0,this.wobbleT=-9,this.brace=0,this.t=.01,this.survey=0,this.probeT=-1,this.probeK=0}mkFoot(e,t,n,r){let i=U(t,n);return{i:e,x:t,y:i,z:n,yaw:r,pitch:0,roll:0,planted:!0,sink:.3,sinkV:0,lock:0,slipX:0,slipZ:0,tPlant:0,g:i,frzMax:0,melted:!1,load:.5,ice:0,comp:0,crustT:0}}heading(e){return Math.atan2(wv(e+6)-wv(e-6),12)}k(e){return this.learned[e]?.22:1}hit(e,t){t=Math.abs(t),this.cause[e]=(this.cause[e]||0)+t,this.iced>.3&&(e===`wind`||e===`bolt`||e===`melt`)&&(this.cause.lock=(this.cause.lock||0)+t*1.3*this.iced)}guard(){return Math.min(1,(this.grace||0)/3)}green(){return Sv[this.strikes]??1}push(e,t,n){let r=this.k(e)*(1-.75*this.guard())*this.green();t*=r,n*=r,this.xi.x+=t,this.xi.z+=n,this.hit(e,Math.hypot(t,n))}plan(e,t){let n=this.feet[1-e],r=this.heading(n.x),i=e?1:-1,a=n.x-Cv(Math.cos(r),Math.sin(r),0,-i*_v)[0],o=33*(this.short||1),s=o,c=n.z-Cv(Math.cos(r),Math.sin(r),0,-i*_v)[1],l=a,u=c,d=c-wv(a);this.off=d;let f=z(-d,-7,7)*(this.confuse>.3?0:1);for(;s>0;){let e=l+2*Math.cos(this.heading(l)),t=wv(e)+d+f*(1-s/o);s-=Math.hypot(e-l,t-u),l=e,u=t}let p=this.heading(l),m=_v*(this.learned.wind||this.learned.vine?1.18:1),[h,g]=Cv(Math.cos(p),Math.sin(p),0,i*m),_=l+h,v=u+g;if(this.confuse>.05)v+=this.confuse*(this.drift||1)*15;else{let e=1e9,t=null,n=this.learned.mud||this.learned.crust||this.learned.scour;for(let r of[0,-4,4,-8])for(let a of[0,3.5*i,7*i,10*i,-3*i]){let[i,o]=Cv(Math.cos(p),Math.sin(p),r,a),s=Math.abs(r)*.25+Math.abs(a)*.3+this.footCost(_+i,v+o,p,n);s<e&&(e=s,t=[_+i,v+o])}t&&([_,v]=t)}return{x:_,z:v,yaw:p}}footCost(e,t,n,r){let i=0;for(let[a,o]of[[0,0],[6,4.4],[6,-4.4],[-6,4.4],[-6,-4.4],[0,2.2],[0,-2.2],[0,4.4],[0,-4.4]]){let[s,c]=Cv(Math.cos(n),Math.sin(n),a,o),l=this.w.cl.soil(e+s,t+c,this._s||={});l.canal&&(i+=45),r&&(i+=Math.max(0,l.sink-1)*3)}return i}footSoil(e,t,n){let r={sink:0,under:0,ice:0,frz:0,crust:0,moist:0,water:0,flow:0,mudT:0,canal:0,smoke:0,T:0,tiltL:0},i=this._s||={},a=0;for(let o of[-5,0,5])for(let s of[-4,-2,0,2,4]){let[c,l]=Cv(Math.cos(n),Math.sin(n),o,s);this.w.cl.soil(e+c,t+l,i);for(let e of[`sink`,`under`,`ice`,`frz`,`crust`,`moist`,`water`,`flow`,`mudT`,`smoke`,`T`])r[e]+=i[e];i.canal&&(r.canal++,r.tiltL+=s),a++}for(let e of[`sink`,`under`,`ice`,`frz`,`crust`,`moist`,`water`,`flow`,`mudT`,`smoke`,`T`,`canal`])r[e]/=a;return r}pref(e,t){let n=this.feet[this.st],r=this.feet[this.sw],i=this.t+e,a=(n.x+r.x)/2,o=(n.z+r.z)/2,s=this.stand||0;if(this.mode!==`walk`)return t[0]=a,t[1]=o,t;let c=this.lift0,l=c.x,u=c.z,d=n.x,f=n.z,p=this.target,m=this.stepT;if(i>m){l=n.x,u=n.z,d=p.x,f=p.z,i-=m;let e=this.sw?-1:1,t=Math.cos(p.yaw),r=Math.sin(p.yaw),a=p.x,o=p.z,s=0;for(;i>5.5&&s++<4;){i-=yv,l=d,u=f;let[n,s]=Cv(t,r,33,e*2*_v);a+=n,o+=s,d=a,f=o,e=-e}}let h=V(0,vv,i);return t[0]=B(B(l,d,h),a,s),t[1]=B(B(u,f,h),o,s),t}xiRef(e){let t=0,n=0,r=0,i=this._q||=[0,0];for(let e=.08;e<14;e+=.16){let a=Math.exp(-hv*e);this.pref(e,i),t+=i[0]*a,n+=i[1]*a,r+=a}return e.x=t/r,e.z=n/r,e}polygon(){let e=[];for(let t of this.feet)if(t.planted){let n=t.grip??1,r=gv.len/2*n,i=gv.wid/2*n*(this.learned.wind?1.12:1);for(let[n,a]of[[r,i],[r,-i],[-r,-i],[-r,i]]){let[r,i]=Cv(Math.cos(t.yaw),Math.sin(t.yaw),n,a);e.push([t.x+r,t.z+i])}}return function(e){if(e.length<3)return e;e.sort((e,t)=>e[0]-t[0]||e[1]-t[1]);let t=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]),n=[],r=[];for(let r of e){for(;n.length>1&&t(n[n.length-2],n[n.length-1],r)<=0;)n.pop();n.push(r)}for(let n=e.length-1;n>=0;n--){let i=e[n];for(;r.length>1&&t(r[r.length-2],r[r.length-1],i)<=0;)r.pop();r.push(i)}return n.pop(),r.pop(),n.concat(r)}(e)}step(e){let t=this.w,n=t.cl;this.modeT+=e,this.age=(this.age||0)+e;for(let t in this.cause)this.cause[t]*=Math.exp(-e/9);if(this.mode===`down`||this.mode===`drill`){this.pose(e);return}if(this.mode===`stumble`){this.stumble(e),this.pose(e);return}if(this.mode===`fall`){this.falling(e),this.pose(e);return}this.feet[this.st];let r=this.feet[this.sw],i=n.windAt(this.com.x,this.com.z,this._w||={}),a=305e-6*i.v*(this.learned.wind?.62:1)*(.6+.4*this.green()),o=this.feet.some(e=>e.planted&&e.wasLocked&&e.lockIce>.01),s=n.T[Math.max(0,n.idx(this.com.x,this.com.z))];this.iced=H(this.iced||0,o?this.k(`lock`)*V(-6,4,s):0,o?.5:3,e);let c=(1+.9*this.iced)*(1-.6*this.guard()),l=i.x*a*c,u=i.z*a*c;this.Fest.x=H(this.Fest.x,z(l,-.62,.62),2.6,e),this.Fest.z=H(this.Fest.z,z(u,-.62,.62),2.6,e),this.F.x=l,this.F.z=u,this.windV=i.v;let d=n.idx(this.com.x+14,this.com.z)>=0?this.smokeAt(this.com.x+14,this.com.z):0;if(d>.25&&this.confuse<.1&&(this.drift=rv(this.com.x,this.com.z).v<0?-1:1),this.confuse=H(this.confuse,d>.12?this.learned.smoke?.15:1:0,d>.12?1.2:6,e),this.lost=this.confuse>.4?(this.lost||0)+e:0,this.reboot>0&&(this.reboot-=e,this.reboot<=0&&t.emit(`online`,this.com.x,60,this.com.z,1)),this.probeT<0){for(;this.survey<3&&this.com.x>xv[this.survey]+60;)this.survey++;this.survey<3&&this.com.x>xv[this.survey]&&r.planted&&this.t>.4&&this.t<1.65*.75&&this.err.m<3&&!(this.stand>.1)&&(this.probeT=0,this.survey++,t.emit(`probe`,this.com.x,U(this.com.x,this.com.z),this.com.z,1))}else(this.probeT+=e)>24&&(this.probeT=-1,t.emit(`probed`,this.com.x,30,this.com.z,1));let f=this.probeT>=0;f?this.ease=6:this.ease>0&&(this.ease-=e,!r.planted||this.err.m<1.5&&this.stand<.05)&&(this.ease=0),this.hold=!1;let p=1;this.err.m,this.reboot>0&&(p=0);let m=n.T[Math.max(0,n.idx(this.com.x,this.com.z))]||16;this.cold=H(this.cold??0,+(m<0),4,e),p*=1-.14*this.cold;let h=!f&&r.planted&&(r.lockIce||0)*this.k(`lock`)>.035&&this.t>.35&&this.t<1.65;if(this.stand=H(this.stand||0,h||f?1:0,h||f?.8:this.ease>0?2:1.3,e),this.stand<.001&&(this.stand=0),!h&&this.stand>.05&&(p*=1-.8*this.stand),f?p=0:this.ease>0&&r.planted&&(p*=z(1.2-this.err.m/5,.04,1)),h||this.t<1.65&&this.t+e*p>=1.65){let n=this.footSoil(r.x,r.z,r.yaw),i=Math.max(0,r.sink-1.6)*(.45+n.mudT)*(1-n.frz)*this.k(`mud`);if(r.stuck=r.stuck??i*.95,r.lock=Math.max(r.lock,0),h){if(this.hold=!0,!r.wasLocked){r.wasLocked=!0,r.lockT=0,t.emit(`lock`,r.x,r.y,r.z,1);let e=this.yaw;this.push(`lock`,Math.cos(e)*1.6,Math.sin(e)*1.6)}r.lockT+=e,this.lockSum=(this.lockSum||0)+e,this.lockSum>26&&!this.learned.lock&&(this.learned.lock=!0,t.emit(`learn`,this.com.x,60,this.com.z,1,{cause:`lock`})),r.lockIce-=e*(.006+.0035*r.lockT/4),Math.floor(r.lockT/2.6)!==Math.floor((r.lockT-e)/2.6)&&(t.emit(`strain`,r.x,r.y,r.z,1),this.push(`lock`,(this.rand()-.5)*1.4+Math.cos(this.yaw)*.9,(this.rand()-.5)*1.8+Math.sin(this.yaw)*.9))}else if(r.stuck>0){this.hold=!0,r.suckT||(r.suckT=0,i>.3&&t.emit(`suck`,r.x,r.y,r.z,i)),r.suckT+=e,r.stuck-=e;let n=i*.8*e;this.push(`mud`,-Math.cos(r.yaw)*n*.3,-Math.sin(r.yaw)*n*.3);let a=this.sw?1:-1,[o,s]=Cv(Math.cos(r.yaw),Math.sin(r.yaw),0,a*n*.95);this.push(`mud`,o,s)}}this.hang>0&&(this.hang-=e,p*=.06),r.planted?this.spd=p:p=this.spd=H(this.spd??p,p,.16,e),this.hold?this.stall+=e:this.t+=e*p*(this.stepT<5.5?yv/this.stepT:1),this.t>=1.65&&r.planted&&(r.planted=!1,r.suckT=0,t.emit(`lift`,r.x,r.g,r.z,r.sink),this.lift0={x:r.x,z:r.z,y:r.y},r.stuck=void 0,r.wasLocked=!1,r.lockIce=0,r.liftSink=r.sink,r.tripped=!1,this.liftP=r.pitch),this.xiRef(this._r||={});let g=this._r,_=this.xi.x-g.x,v=this.xi.z-g.z;if(this.err.x=_,this.err.z=v,this.err.m=Math.hypot(_,v),r.planted)this.nominal=null,this.offX=this.offZ=0;else{let t=Math.max(0,this.stepT-this.t),n=Math.exp(hv*Math.min(t,1.6)),i=this.nominal||={...this.target};if(t>.5&&this.reboot<=0){let t=i.yaw,r=(_*Math.cos(t)+v*Math.sin(t))*n*.85,a=(-_*Math.sin(t)+v*Math.cos(t))*n*.85,o=this.sw?1:-1,[s,c]=Cv(Math.cos(t),Math.sin(t),z(r,-11,7),z(a,o>0?-5:-8,o>0?8:5));this.offX=H(this.offX,s,.16,e),this.offZ=H(this.offZ,c,.16,e),this.target.x=H(this.target.x,i.x+this.offX,.36,e),this.target.z=H(this.target.z,i.z+this.offZ,.36,e)}this.swing(r,e)}let y=this.reboot>0?0:1+.55/hv,b=this.pref(0,this._q2||=[0,0]),x=b[0]+y*_+(this.reboot>0?0:this.Fest.x/(hv*hv)),S=b[1]+y*v+(this.reboot>0?0:this.Fest.z/(hv*hv)),C=this.poly=this.polygon(),w=Ev(C,x,S),T=x-w[0],E=S-w[1];this.grace=Math.max(0,(this.grace||0)-e);let D=this.reboot>0?0:1.7+Math.min(5,this.grace),O=Math.hypot(T,E),ee=O>0?Math.min(1,D/O):0,k=T*ee,te=E*ee;this.cop.x=w[0],this.cop.z=w[1],this.hip={x:k,z:te};let ne=hv*(this.xi.x-w[0]-k)+l/hv,re=hv*(this.xi.z-w[1]-te)+u/hv,A=Math.hypot(l,u)*e/hv;i.v>18&&this.hit(`wind`,A*.55*this.k(`wind`)),this.xi.x+=ne*e,this.xi.z+=re*e;let ie=hv*(this.xi.x-this.com.x),ae=hv*(this.xi.z-this.com.z);this.com.vx=ie,this.com.vz=ae,this.com.x+=ie*e,this.com.z+=ae*e,this.dist+=Math.hypot(ie,ae)*e;for(let t of this.feet)t.planted&&this.ground(t,e);!r.planted&&this.t>=this.stepT&&this.touchdown(r);let j=Ev(C,this.xi.x,this.xi.z),M=Math.hypot(this.xi.x-j[0],this.xi.z-j[1]),oe=this.bad=B(this.err.m,M*2.1+1.5,Math.max(this.stand,V(0,1.5,this.ease||0)));this.inst=H(this.inst,z(oe/9.5),.18,e),this.inst>.5&&this.age-this.wobbleT>7&&(this.wobbleT=this.age,t.emit(`wobble`,this.com.x,60,this.com.z,this.inst)),oe>9.5&&this.topple(),this.lost>3&&!this.learned.smoke&&this.hit(`smoke`,e*.8),this.com.x>700&&this.mode===`walk`&&r.planted&&this.t>1.65*.3&&(this.mode=`drill`,this.modeT=0,t.emit(`drill`,this.com.x,0,this.com.z,1)),this.pose(e)}smokeAt(e,t){let n=0;for(let[r,i]of[[0,0],[10,0],[-10,0],[0,12],[0,-12]]){let a=this.w.cl.idx(e+r,t+i);a>=0&&(n=Math.max(n,this.w.cl.smoke[a]))}return n}ground(e,t){let n=this.footSoil(e.x,e.z,e.yaw),r=this.w;e.tPlant+=t;let i=this.feet[1-e.i],a=i.planted?.5:1;e.load=H(e.load,a,.35,t),e.ice=n.ice,e.water=n.water;let o=n.sink*(.75+.25*e.load)*(1-.35*!!this.learned.mud);if(n.crust>.6&&n.under>1.7&&!e.broke&&(e.crustT+=t*e.load*(n.under-.5),e.crustT>1.1&&(a===1||this.probeT>5+e.i*3)&&(e.broke=!0,r.emit(`crack`,e.x,e.g,e.z,1))),e.broke&&(o=Math.max(o,n.under*1.6+1.7)),n.canal>.1&&(o=Math.max(o,1.8+6.5*n.canal)),e.frzMax=Math.max(e.frzMax*Math.exp(-t/30),n.frz),e.frzMax>.75&&n.frz<.35&&!e.melted&&(e.melted=!0,r.emit(`melt`,e.x,e.g,e.z,1)),e.melted&&(o=Math.max(o,n.under*1.5+.9)),n.flow>.12&&(e.scour=(e.scour||0)+n.flow*t*.5,o+=e.scour,e.tPlant>.5)){let r=n.flow*t*.7*(1+(e.scour||0));this.push(`scour`,-r*.9,r*(e.i?.8:-.8))}let s=e.sink;if(o>e.sink){let n=e.broke||e.melted?1.35:.62;e.sink=Math.min(o,e.sink+(o-e.sink)*(1-Math.exp(-t/n)))}let c=(e.sink-s)/t;e.sinkV=c;let l=e.i?1:-1,u=e.melted?`melt`:e.broke?`crust`:n.canal>.1?this.confuse>.15?`smoke`:`canal`:`mud`,d=e.broke?3.6:e.melted?3.3:n.canal>.1?6:.62,f=e.melted||e.broke?0:.95;if(c>f){let n=(c-f)*t*d,[r,a]=Cv(Math.cos(e.yaw),Math.sin(e.yaw),n*.55,l*n),o=this.probeT>=0&&(i.melted||i.broke)?.35:1;this.push(u,r,a*o)}if(e.roll=H(e.roll,z((n.tiltL||0)*.012+(e.scour||0)*.05*l,-.22,.22),.8,t),e.grip=1-.3*z(n.canal*1.5)-.22*z(e.scour||0)-.12*n.frz,n.T<0&&n.water>.02&&e.tPlant>.4&&(e.frz0??0)<.5&&!e.wasLocked?e.lockIce=Math.min(.16,(e.lockIce||0)+t*-n.T*.0011*(1+3*V(.08,.25,n.water))*!this.learned.lock):n.T>0&&(e.lockIce=Math.max(0,(e.lockIce||0)-t*n.T*.0016)),e.slipV>.02){let n=e.slipV*t,[r,i]=Cv(Math.cos(e.yaw),Math.sin(e.yaw),n*.8,n*.6*l);e.x+=r,e.z+=i;let[a,o]=Cv(Math.cos(e.yaw),Math.sin(e.yaw),-n*.62,l*n*.5);this.push(`slip`,a,o),e.slipV*=Math.exp(-t/.75),e.slipped=!0}if(e.pitch<0)e.pw=(e.pw||.2)+2.6*t,e.pitch+=e.pw*t,e.pitch>=0&&(e.pitch=0,e.pw=0,this.slap(e,n));else{let n=this.mode===`walk`&&e.i===this.sw&&!(e.wasLocked&&this.hold)?.4*V(vv*.34,vv,this.t)*(e.suckT>0?.3+.7*Math.abs(Math.sin(e.suckT*2.3+1.2))**.6:1):0;e.pitch=H(e.pitch,n,e.suckT>0?.16:.1,t)}e.g=U(e.x,e.z),e.y=e.g-e.sink+(e.lift||0),e.lift=Math.max(0,(e.lift||0)-t*3),e.comp=H(e.comp,e.load,.3,t)}swing(e,t){let n=z((this.t-vv)/(this.stepT-vv)),r=this.lift0,i=this.target,a=this.w,o=n<.05?0:(n-.05)/.9,s=o>=1?1:o*o*(3-2*o),c=e.x,l=e.z,u=e.y;e.x=B(r.x,i.x,s),e.z=B(r.z,i.z,s),e.yaw=B(e.yaw,i.yaw,t*1.5);let d=this.learned.vine||this.learned.mud?13.5:8.8,f=n<.44?V(0,.44,n):1-((n-.44)/.56)**2.05,p=e.gs=n<.02?U(i.x,i.z):H(e.gs??0,U(i.x,i.z),.12,t);if(e.y=B(r.y,p,V(.05,.5,n))+f*d,e.g=p,e.pitch=n<.22?B(this.liftP??.4,.5,V(0,.22,n)):B(.5,-.17,V(.22,.84,n)),e.roll=H(e.roll,0,.4,t),e.vx=(e.x-c)/t,e.vz=(e.z-l)/t,e.vy=(e.y-u)/t,!e.tripped){for(let t of a.ropes)if(t.grow>=.98&&!t.cut&&ey(c,l,e.x,e.z,t.ax,t.az,t.bx,t.bz,5.5)){if(e.y-p>9.6)continue;e.tripped=!0,t.cut=!0,t.cutT=a.t;let n=2.2+5.6*t.stiff;this.push(`vine`,Math.cos(e.yaw)*n,Math.sin(e.yaw)*n+(e.i?1:-1)*n*.45),this.learned.vine||(this.hang=.5+.6*t.stiff),a.emit(`snag`,e.x,e.y,e.z,t.stiff)}}}touchdown(e){if(this.confuse>.5&&this.lost>1.5){let e=2.6+.8*this.lost;this.push(`smoke`,-e*.35,e*(this.drift||1))}let t=this.w;e.planted=!0,e.tPlant=0,e.x=this.target.x,e.z=this.target.z,e.yaw=this.target.yaw,e.g=U(e.x,e.z),e.sink=.12,e.y=e.g-.12,e.crustT=0,e.broke=!1,e.melted=!1,e.frzMax=0,e.scour=0,e.slipped=!1,e.lockIce=0,e.wasLocked=!1,e.pitch=Math.min(e.pitch,-.12),e.pw=.25;let n=this.footSoil(e.x,e.z,e.yaw);e.frzMax=n.frz,e.frz0=n.frz;let r=+(n.frz>.5&&n.ice>.02);e.slipV=r?(3.6+40*Math.min(.1,n.ice))*this.k(`slip`):0,r&&e.slipV>1.5&&t.emit(`slip`,e.x,e.g,e.z,1),this.st=e.i,this.sw=1-e.i,this.t=0,this.steps++,this.imp=(this.imp||0)+1.3;let i=this.feet[this.sw];this.lift0={x:i.x,z:i.z,y:i.y},this.target=this.plan(this.sw),this.nominal=null,this.stepT=yv,t.emit(`step`,e.x,e.g,e.z,1,{water:n.water,sink:n.sink,frz:n.frz,snow:this.snowAt(e),yaw:e.yaw,dry:n.crust,foot:e.i}),t.footprint(e)}slap(e,t){this.imp=(this.imp||0)+6.6+t.sink*.7,this.strikeT=this.age,this.lean.vp+=.055,this.lean.vr+=(e.i?1:-1)*.035,this.w.emit(`slap`,e.x,e.g,e.z,1,{water:t.water,sink:t.sink,frz:t.frz,snow:this.snowAt(e),yaw:e.yaw,dry:t.crust,foot:e.i})}snowAt(e){let t=this.w.cl.idx(e.x,e.z);return t<0?0:this.w.cl.snow[t]}bolt(){if(this.mode!==`walk`)return;let e=this.k(`bolt`),t=V(.09,.2,Math.max(...this.feet.map(e=>e.planted&&e.water||0))),n=1-.85*this.guard();this.reboot=Math.max(this.reboot,(.7+2*t)*(e<1?.35:1)*n),this.hit(`bolt`,(1+4*t)*e*n);let r=this.rand()*6.28;this.push(`bolt`,Math.cos(r)*1.2+Math.cos(this.yaw)*1,Math.sin(r)*1.8)}topple(){let e=this.err.m||1,t=Object.entries(this.cause).sort((e,t)=>t[1]-e[1]).filter(([e])=>!this.learned[e]),n=Object.entries(this.cause).sort((e,t)=>t[1]-e[1]),r=t.length?t[0][0]:n.length?n[0][0]:`wind`,i=t.length>1&&t[1][1]>t[0][1]*.5?t[1][0]:null,a=this.fall;a.dx=this.err.x/e,a.dz=this.err.z/e;let o=this.yaw;a.fw=a.dx*Math.cos(o)+a.dz*Math.sin(o),a.lt=-a.dx*Math.sin(o)+a.dz*Math.cos(o),a.th=.03,a.w=.1,a.ox=this.pelvis.x,a.oy=this.pelvis.y,a.oz=this.pelvis.z,a.hit=!1,a.hand=!1,a.phase=0,a.gs=U(a.ox,a.oz);let s=this.pv||{x:0,y:0,z:0},c=this.mode===`walk`?.1*46:0;a.v={x:s.x-a.dx*c*.7,y:s.y,z:s.z-a.dz*c*.7},this.strikes++,this.probeT=-1,this.ease=0,this.learnNow=[r,i].filter(Boolean),this.lastCause=r,(this.hist||=[]).push(r),this.modeT=0;let l=this.strikes>=3&&!this.w.freeMode;this.mode=l?`fall`:`stumble`;for(let e of this.feet)if(e.planted)e.fly=!1;else{e.planted=!0;let t=U(e.x,e.z);e.lift=Math.max(0,e.y-t),e.sink=Math.max(0,t-e.y),e.tPlant=0,e.fly=e.lift>.3}this.w.emit(l?`topple`:`stumble`,this.com.x,50,this.com.z,1,{cause:r,second:i,dx:a.dx,dz:a.dz})}stumble(e){let t=this.fall,n=this.modeT,r=this.w;for(let t of this.feet)this.carry(t,e),this.fall.hit&&n-this.fall.hitT>12?t.sink=H(t.sink,Math.min(t.sink,1.1),1.6,e):t.sink<2.2&&(t.sink=Math.min(t.sink+e*.4,2.2)),t.pitch=H(t.pitch,0,.3,e);if(!t.hit)t.w+=.42*Math.sin(t.th+.12)*e,t.th+=t.w*e,t.th>.36&&(t.hit=!0,t.hitT=n,r.emit(`knee`,this.com.x+t.dx*16,U(this.com.x+t.dx*16,this.com.z+t.dz*16),this.com.z+t.dz*16,1,{yaw:this.yaw}),t.w*=.3,r.crush(this.com.x+t.dx*18,this.com.z+t.dz*18,13));else{let i=n-t.hitT;if(i<12){let n=V(2.8,5,i)*(1-V(5.3,6,i)),a=V(7.6,10,i)*.05,o=V(5.1,5.7,i)*(1-V(6.4,7.6,i));if(t.w+=(-(t.th-.39+.15*n+a)*(9+9*o)-t.w*(3.6+2*o))*e,t.th+=t.w*e,i>=5.85&&i-e<5.85){let e=this.com.x+t.dx*16,n=this.com.z+t.dz*16;r.emit(`knee`,e,U(e,n),n,.7,{yaw:this.yaw,again:1}),r.crush(e,n,11)}Math.floor(i/1.7)!==Math.floor((i-e)/1.7)&&(r.emit(`strain`,this.com.x,40,this.com.z,1),t.w+=.05)}else t.w+=(+-t.th-t.w*2)*e,t.th+=t.w*e,i>18.5&&this.recover()}this.brace=H(this.brace,t.hit&&n-t.hitT>12.2?0:1,t.hit?1.1:.55,e),this.inst=H(this.inst,t.hit&&n-t.hitT>12?.1:1,.5,e)}carry(e,t){if(e.fly){let n=Math.exp(-t/.3);if(e.x+=e.vx*t,e.z+=e.vz*t,e.vx*=n,e.vz*=n,e.vy-=16*t,e.y+=e.vy*t,e.g=U(e.x,e.z),e.y<=e.g-e.sink){e.fly=!1,e.y=e.g-e.sink;let t=this.footSoil(e.x,e.z,e.yaw);e.sink=Math.max(e.sink,.12),this.slap(e,t),this.w.footprint(e)}e.lift=Math.max(0,e.y-e.g+e.sink)}else e.g=U(e.x,e.z),e.lift=0,e.y=e.g-e.sink}recover(){for(let e of this.learnNow)this.learned[e]||(this.learned[e]=!0,this.w.emit(`learn`,this.com.x,60,this.com.z,1,{cause:e}));this.mode=`walk`,this.modeT=0,this.brace=0;let[e,t]=this.feet,n=(t.x-e.x)*Math.cos(this.yaw)+(t.z-e.z)*Math.sin(this.yaw)>0?0:1;this.sw=n,this.st=1-n,this.t=0;let r=this.feet[n];r.lockIce=0,r.stuck=void 0,this.lift0={x:r.x,z:r.z,y:r.y},this.target=this.plan(n),this.nominal=null,this.stepT=yv,this.fall.th=0,this.cause={},this.stand=1,this.grace=30;let i=this.w.cl.windAt(this.com.x,this.com.z,{}),a=305e-6*i.v*(this.learned.wind?.62:1);this.Fest={x:z(i.x*a,-.62,.62),z:z(i.z*a,-.62,.62)},this.xiRef(this._r={}),this.xi.x=this._r.x,this.xi.z=this._r.z,this.com.x=this.xi.x,this.com.z=this.xi.z;for(let e of this.feet)e.scour=0,e.melted=!1,e.broke=!1;this.blend=1,this.blendFrom={...this.pelvis}}falling(e){let t=this.fall,n=this.w,r=this.modeT;for(let t of this.feet)this.carry(t,e);if(t.crashT===void 0){let i=V(0,2.2,r),a=.3*Math.sin(t.th+.05)*(.25+.75*i);if(t.th>.62&&!t.hand&&(t.hand=!0,n.emit(`brace`,this.com.x+t.dx*45,U(this.com.x+t.dx*45,this.com.z+t.dz*45),this.com.z+t.dz*45,1),t.w*=.38),t.w+=a*e,t.th+=t.w*e,t.th>=1.43){t.th=1.43;let e=t.ox+t.dx*48,i=t.oz+t.dz*48,a=this.footSoil(e,i,this.yaw);n.emit(`crash`,e,U(e,i),i,1,{dx:t.dx,dz:t.dz,water:a.water,frz:a.frz,dry:a.crust}),t.crashT=r,t.w=-.05;for(let e=0;e<7;e++)n.crush(t.ox+t.dx*(10+e*11),t.oz+t.dz*(10+e*11),15)}}else t.w+=(-(t.th-1.43)*9-t.w*3)*e,t.th+=t.w*e,r-t.crashT>9&&this.mode===`fall`&&(this.mode=`down`,this.modeT=0,n.emit(`silent`,this.com.x,0,this.com.z,1));this.brace=t.th>1?H(this.brace,.35,.8,e):H(this.brace,1,.9,e),this.inst=1}pose(e){if(this.probeK=H(this.probeK,+(this.probeT>=0&&this.probeT<20),1.6,e),this.probeK<.002&&(this.probeK=0),(this.probeK>.93||this.mode===`drill`&&this.modeT>5.6)&&(this.boreT=(this.boreT||0)-e,this.boreT<=0)){this.boreT=.8;let e=this.w,t=this.pelvis.x,n=this.pelvis.z;e.crush(t,n,6),e.emit(`bore`,t,U(t,n),n,this.mode===`drill`?1.6:1,{water:this.w.cl.soil(t,n,this._bs||={}).water})}let[t,n]=this.feet,r=this.pelvis,i=this.fall,a=t.planted&&n.planted?(t.y+n.y)/2:this.feet[this.st].y*.8+.2*U(this.com.x,this.com.z);if(this.groundY===void 0&&(this.groundY=a,this.gyV=0),this.gyV+=((a-this.groundY)*7-this.gyV*5)*e,this.groundY+=this.gyV*e,this.mode!==`stumble`&&this.mode!==`fall`&&this.mode!==`down`){let r=this.mode===`walk`?Math.atan2(Math.sin((t.yaw+n.yaw)/2),Math.cos((t.yaw+n.yaw)/2)):this.yaw;this.yaw=H(this.yaw,r,1.6,e)}{let t=(this.imp||0)*(1-Math.exp(-e/.16));this.imp=(this.imp||0)-t,this.dropV-=t}this.dropV+=(-this.drop*7.6-this.dropV*2)*e,this.drop+=this.dropV*e;let o=Math.cos(this.yaw),s=Math.sin(this.yaw),c=this.lean,l,u;if(this.mode===`stumble`||this.mode===`fall`||this.mode===`down`){let t=i.th;Math.min(1,t/.39);let n=this.mode!==`stumble`,a=n?Math.max(9.5,50*Math.cos(Math.min(1.43,t))+4):50-20*V(.02,.4,t),o=n?46*(Math.sin(t)-.03):15*V(.03,.4,t),s=i.gs=H(i.gs,U(i.ox+i.dx*o,i.oz+i.dz*o),.3,e);{let t=Math.exp(-e/.45),n=i.v;i.ox+=n.x*e,i.oy+=n.y*e,i.oz+=n.z*e,n.x*=t,n.y*=t,n.z*=t}r.x=i.ox+i.dx*o,r.z=i.oz+i.dz*o,r.y=B(i.oy,s+a,V(.03,.25,t)),l=t*(n?1.02:.85)*i.fw,u=t*(n?1.02:.85)*i.lt;let d=B(.9,n?.12:.25,V(.03,.3,t));c.p=H(c.p,l,d,e),c.r=H(c.r,u,d,e),this.com.x=r.x,this.com.z=r.z;return}let d=this.err.x,f=this.err.z,p=d*o+f*s,m=-d*s+f*o,h=this.hip?this.hip.x:0,g=this.hip?this.hip.z:0,_=h*o+g*s,v=-h*s+g*o,y=-(this.com.x-this.cop.x)*s+(this.com.z-this.cop.z)*o;if(l=z(p*.036+.02+_*-.05+(this.reboot>0?.1:0),-.42,.42),u=z(m*.042+v*-.05-y*.004+(this.Fest.z*o-this.Fest.x*s)*-.08,-.42,.42),this.probeT>=0){let e=1-.64*(this.stand||0)*(1-V(5,10,this.probeT));l*=e,u*=e}c.vp+=((l-c.p)*6.5-c.vp*2.3)*e,c.vr+=((u-c.r)*6.5-c.vr*2.3)*e,c.p+=c.vp*e,c.r+=c.vr*e;let b=this.com.x,x=this.com.z,S=51+(this.mode===`walk`&&this.t>1.65?.8*Math.sin(Math.PI*z((this.t-vv)/(this.stepT-vv))):0);for(let e of this.feet){if(!e.planted&&this.t<1.65+(this.stepT-1.65)*.5)continue;let t=e.pitch,n=t>0?6.5:-6.5,r=n*(1-Math.cos(t)),i=Math.hypot(b-e.x-Math.cos(e.yaw)*r,x-e.z-Math.sin(e.yaw)*r);S=Math.min(S,Math.sqrt(Math.max(400,2313.61-i*i))+5+n*Math.sin(t)+(e.planted?0:Math.max(0,e.y-e.g)))}S+=+(this.mode===`drill`?-14*V(0,7,this.modeT):0)-8*this.probeK-(this.learned.wind?4:0)-4.5*V(0,4,this.grace||0);{let t=S-this.hipH,n=Math.sign(t)*Math.min(Math.abs(t)*2.6,Math.sqrt(Math.abs(t)*2*(t>0?6:10)),t>0?4.6:9);this.hipV=this.hipV||0,this.hipV+=z((n-this.hipV)*8,-8.5,13)*e}this.hipH+=this.hipV*e;let C=this.groundY+this.hipH+1.2+this.drop,w=b,T=x;if(this.blend>0){this.blend=Math.max(0,this.blend-e/3);let t=V(0,1,this.blend);w=B(w,this.blendFrom.x,t),C=B(C,this.blendFrom.y,t),T=B(T,this.blendFrom.z,t)}this.pv={x:(w-r.x)/e,y:(C-r.y)/e,z:(T-r.z)/e},r.x=w,r.y=C,r.z=T}};function Ev(e,t,n){let r=!0,i=1e18,a=t,o=n;for(let s=0;s<e.length;s++){let c=e[s],l=e[(s+1)%e.length],u=l[0]-c[0],d=l[1]-c[1];u*(n-c[1])-d*(t-c[0])<0&&(r=!1);let f=z(((t-c[0])*u+(n-c[1])*d)/(u*u+d*d||1)),p=c[0]+u*f,m=c[1]+d*f,h=(p-t)**2+(m-n)**2;h<i&&(i=h,a=p,o=m)}return r?[t,n]:[a,o]}function ey(e,t,n,r,i,a,o,s,c){let l=o-i,u=s-a,d=l*l+u*u||1,f=((n-i)*l+(r-a)*u)/d;if(f<-.02||f>1.02)return!1;let p=((n-i)*u-(r-a)*l)/Math.sqrt(d),m=((e-i)*u-(t-a)*l)/Math.sqrt(d);return Math.abs(p)<c||m*p<0}var ty=class{constructor(e,t,n){this.w=e,this.x=t,this.z=n,this.y=U(t,n),this.vx=this.vz=this.vy=0,this.yaw=Math.PI,this.state=`free`,this.stT=0,this.air=!1,this.stride=0,this.speed=0,this.act=null,this.actT=0,this.wade=0,this.ice=!1,this.coyote=0,this.jbuf=0,this.downs=0,this.lean=0,this.slip=0,this.breath=0}floor(e,t,n){let r=U(e,t)-this.w.dentAt(e,t);if(this.wade=0,this.ice=!1,this.thin=!1,n.kind===`paddy`){let e=p0[n.paddy]+n.water;if(n.ice>.035)this.ice=!0,r=Math.max(r,e);else{let t=n.moist*(1-n.frz)*(1-n.crust);this.thin=n.ice>.006,r-=.16*t,this.wade=z(e-r,0,1)}}else if(n.canal){let i=U(e,t)+.95;n.frz>.7?(this.ice=!0,r=i):this.wade=.95}else n.frz>.6&&n.snow>.2&&(this.ice=!1);return r}step(e,t){let n=this.w,r=this.s=n.cl.soil(this.x,this.z,this.s||{}),i=n.mech;this.stT+=e;let a=this.floor(this.x,this.z,r);if(n.cart,this.state===`ride`){this.ride(e,t,r);return}t.jump?this.jbuf=.12:this.jbuf-=e,this.coyote=this.air?this.coyote-e:.1;let o=t.mx||0,s=t.mz||0,c=Math.hypot(o,s);c>1&&(o/=c,s/=c,c=1);let l=this.state===`down`||this.state===`turn`;l&&(o=s=c=0);let u=t.run?5.4:2.6;r.kind===`hill`&&(u*=.85);let d=r.kind===`paddy`?this.ice?.95:B(1,.5,z(this.wade*3+r.moist*.3)):1;u*=d,r.canal&&!this.ice&&(u*=.4),u*=1-.25*r.snow;let f=this.air?.5:this.ice?.16:this.state===`down`?.25:1,p=(c>.05?26:34)*f,m=o*u,h=s*u,g=m-this.vx,_=h-this.vz,v=Math.hypot(g,_),y=p*e;if(v>y&&(g*=y/v,_*=y/v),this.vx+=g,this.vz+=_,this.ice&&!this.air&&this.state===`free`&&c>.5){let n=(this.vx*o+this.vz*s)/(Math.hypot(this.vx,this.vz)*c+.01);this.slip+=(t.run?.3:.02)*e+(n<.3&&this.speed>2.5?1.6*e:0),this.slip>1&&(this.knock(this.vx*.8,this.vz*.8,1.4,`slip`),this.slip=0)}else this.slip=Math.max(0,this.slip-e);this.jbuf>0&&this.coyote>0&&!l&&(this.vy=4.3,this.air=!0,this.jbuf=this.coyote=0,n.emit(`jump`,this.x,this.y,this.z,.3));let b=this.x+this.vx*e,x=this.z+this.vz*e,S=U(b,x),C=(S-U(this.x,this.z))/(Math.hypot(b-this.x,x-this.z)+1e-6);!this.air&&C>1.3&&S-this.y>.75&&r.kind!==`canal`&&(b=this.x,x=this.z,this.vx*=.3,this.vz*=.3);for(let e of n.solids){let t=b-e.x,n=x-e.z,r=Math.hypot(t,n);r<e.r&&r>1e-4&&(b=e.x+t/r*e.r,x=e.z+n/r*e.r)}{let e=n.cart,t=Math.cos(e.yaw),r=Math.sin(e.yaw);if(Math.abs(this.y-e.y)<1.5)for(let n of[-1,-.1,.85]){let i=e.x+t*n,a=e.z+r*n,o=b-i,s=x-a,c=Math.hypot(o,s);c<.86&&c>1e-4&&(b=i+o/c*.86,x=a+s/c*.86)}}this.x=z(b,-780,900),this.z=z(x,-390,390),a=this.floor(this.x,this.z,n.cl.soil(this.x,this.z,this.s)),this.air?(this.vy-=11.5*e,this.y+=this.vy*e,this.y<=a&&(this.y=a,this.air=!1,n.emit(`land`,this.x,a,this.z,z(-this.vy/6),{wade:this.wade}),this.vy=0)):this.y-a>.5?(this.air=!0,this.vy=0):this.y=H(this.y,a,.045,e);let w=this.speed=Math.hypot(this.vx,this.vz);if(w>.3&&this.state!==`down`){let t=Math.atan2(this.vz,this.vx)-this.yaw;t=Math.atan2(Math.sin(t),Math.cos(t)),this.yaw+=t*(1-Math.exp(-e/.07))}this.speed<.5&&c>.05&&!this.air&&!this.go?(this.go=!0,this.stride=Math.floor(this.stride*2)/2+.3):c<.05&&w<.1&&(this.go=!1);let T=this.stride;this.stride+=w*e/(w>3.2?2.5:1.5),!this.air&&w>.4&&Math.floor(this.stride*2)!==Math.floor(T*2)&&n.emit(`foot`,this.x,this.y,this.z,z(w/5),{wade:this.wade,ice:this.ice,snow:r.snow,kind:r.kind,side:Math.floor(this.stride*2)&1}),this.wade>.5&&r.canal&&r.flow>.6&&this.state===`free`&&this.knock(-3,0,2,`swept`),this.state===`down`&&this.stT>this.downFor&&(this.state=`free`,this.stT=0);for(let e of i.feet){let t=this.x-e.x,n=this.z-e.z,r=Math.cos(e.yaw),i=Math.sin(e.yaw),a=t*r+n*i,o=-t*i+n*r;if(Math.abs(a)<8.2&&Math.abs(o)<5.7&&e.y+(e.planted?e.sink:0)-U(e.x,e.z)<2.4){let e=Math.abs(a)/8.2>Math.abs(o)/5.7,[t,n]=e?[r*Math.sign(a),i*Math.sign(a)]:[-i*(Math.sign(o)||1),r*(Math.sign(o)||1)];this.x+=t*(e?8.4-Math.abs(a):5.9-Math.abs(o)),this.z+=n*(e?8.4-Math.abs(a):5.9-Math.abs(o)),this.state!==`down`&&this.knock(t*9,n*9,2.6,`stomp`)}}this.interact(e,t)}knock(e,t,n,r){this.state=`down`,this.stT=0,this.downFor=n,this.vx=e,this.vz=t,this.vy=r===`stomp`?4.5:1.2,this.air=!0,this.downs++,this.act=null,this.why=r,this.w.emit(`knock`,this.x,this.y,this.z,1,{why:r})}near(){let e=this.w,t=null,n=3.4,r=(e,r,i=0,a=0)=>{let o=Math.hypot(this.x-e.x,this.z-e.z)-i+a;o<n&&(n=o,t={type:r,o:e})};for(let t of e.cl.gates)r(t,`gate`,.6);for(let t of e.ropes)t.grow<.05&&!t.cut&&r({x:t.ax,z:t.az,v:t},`vine`,2);for(let t of e.straws)t.fuel>0&&!t.lit&&r(t,`straw`,1.4,e.cl.w2[e.cl.idx(t.x,t.z)]>.4?0:2);for(let t of e.pylons)r(t,`pylon`,.8);return this.state!==`ride`&&r(e.cart,`cart`,1.2),t}interact(e,t){let n=this.w,r=this.nearest=this.near();if(n.charging=!1,!t.act||!r||this.state===`down`||this.air){this.state===`turn`&&(this.state=`free`,this.stT=0),this.act=null,this.actT=0,t.act||(this.held=!1);return}if(this.held){this.act=null,this.state===`turn`&&(this.state=`free`);return}let i=r.o;if(this.act=r,this.actT+=e,r.type!==`cart`){this.state=`turn`,this.vx*=.5,this.vz*=.5;let t=Math.atan2(i.z-this.z,i.x-this.x)-this.yaw;this.yaw+=Math.atan2(Math.sin(t),Math.cos(t))*(1-Math.exp(-e/.1))}if(r.type===`gate`){let t=-Math.atan((o0(i.x+3)-o0(i.x-3))/6),r=i.x-Math.sin(t)*1.25,a=i.z-Math.cos(t)*1.25-.28,o=1-Math.exp(-e/.1);if(Math.hypot(r-this.x,a-.42-this.z)<2.8&&this.z<i.z){this.x+=(r-this.x)*o,this.z+=(a-.42-this.z)*o;let e=Math.PI/2-this.yaw;this.yaw+=Math.atan2(Math.sin(e),Math.cos(e))*o}i.turn+=e*5*(i.target?-1:1),this.actT>.9&&(i.target=+!i.target,n.emit(`gate`,i.x,this.y,i.z,1,{open:i.target}),this.done())}else if(r.type===`vine`)this.actT>.6&&(i.v.seeded=!0,n.emit(`seed`,i.x,this.y,i.z,1),this.done());else if(r.type===`straw`){let e=n.cl.idx(i.x,i.z),t=n.cl.w2[e]>.4;this.actT>.7&&(t?(i.lit=!0,i.t=0,n.emit(`fire`,i.x,this.y,i.z,1)):n.emit(`fizzle`,i.x,this.y,i.z,1),this.done())}else r.type===`pylon`?n.charging=!0:r.type===`cart`&&(this.state=`ride`,this.held=!0,this.stT=0,n.cart.yaw=n.cart.yaw,n.emit(`cart`,this.x,this.y,this.z,1))}done(){this.held=!0,this.actT=0,this.state=`free`,this.stT=0}ride(e,t,n){let r=this.w.cart,i=t.mx||0,a=t.mz||0,o=Math.hypot(i,a),s=(n.kind===`road`||n.kind===`hill`?12.5:n.kind===`bund`?7:2.4)*(n.snow>.3?.8:1);if(o>.1){let t=Math.atan2(a,i)-r.yaw;t=Math.atan2(Math.sin(t),Math.cos(t));let n=Math.abs(t)>2.5&&r.v<1,c=z(n?0:t,-.75,.75);r.steer=H(r.steer,c,.12,e),r.v+=z((n?-3:s*Math.min(1,o))-r.v,-9*e,4.2*e),Math.abs(t)>1.2&&r.v<2&&(r.yaw+=Math.sign(t)*e*1.1)}else r.v=H(r.v,0,.8,e),r.steer=H(r.steer,0,.2,e);r.yaw+=r.v*Math.tan(r.steer*.6)/2.1*e;let c=r.x,l=r.z;r.x+=Math.cos(r.yaw)*r.v*e,r.z+=Math.sin(r.yaw)*r.v*e,rv(r.x,r.z).canal&&n.frz<.7&&(r.x=c,r.z=l,r.v*=-.25),this.w.cartGround(e),this.x=r.x-Math.cos(r.yaw)*.3,this.z=r.z-Math.sin(r.yaw)*.3,this.y=r.y,this.yaw=r.yaw,this.vx=Math.cos(r.yaw)*r.v,this.vz=Math.sin(r.yaw)*r.v,this.speed=Math.abs(r.v),this.wade=0;for(let e of this.w.mech.feet)if(Math.hypot(this.x-e.x,this.z-e.z)<8&&e.y-e.g<2.5){this.state=`free`,this.knock(this.x-e.x,this.z-e.z,2.6,`stomp`),r.v=0;return}t.act||(this.held=!1),(t.act&&!this.held&&this.stT>.4||t.jump)&&(this.state=`free`,this.held=!0,this.stT=0,this.x=r.x-Math.sin(r.yaw)*1.5,this.z=r.z+Math.cos(r.yaw)*1.5,r.v=0,this.y=U(this.x,this.z),this.w.emit(`cart`,this.x,this.y,this.z,.5)),this.nearest=null}},ny=[-205,62,268,452],ry=class{constructor(e={}){if(this.seed=e.seed??7,this.rand=x1(this.seed),this.freeMode=!!e.free,this.t=0,this.events=[],this.prints=[],this.phase=`play`,this.phaseT=0,this.solids=[],this.cl=new dv(this.seed),this.cl.free=this.freeMode,e.seasons&&(this.cl.season=[...e.seasons]),e.bx!==void 0&&(this.cl.b.x=this.cl.b.tx=e.bx),e.bz!==void 0&&(this.cl.b.z=this.cl.b.tz=e.bz),e.ba!==void 0&&(this.cl.b.a=this.cl.b.ta=e.ba),this.cl.settle(),this.ropes=[-520,-350,-170,20,215,410].map((e,t)=>{let n=l0(e,19.6)[1],r=l0(e+8,-23)[1];return{id:t,ax:e,az:n,bx:e+8,bz:r,grow:0,stiff:0,cut:!1,seeded:!1,life:0}}),this.straws=[-388,-250,-110,142,318,500].map((e,t)=>{let[n,r]=l0(e,27.55);return{id:t,x:n,z:r,fuel:1,lit:!1,t:0}}),this.pylons=Array.from({length:9},(e,t)=>{let[n,r]=l0(-700+t*175,33.2);return{id:t,x:n,z:r}}),!e.dry)for(let e of this.cl.gates)Math.abs(e.v-30)<2&&Math.abs(e.x+427)<20&&(e.target=e.open=1);this.puffs=[];for(let e of this.pylons)this.solids.push({x:e.x,z:e.z,r:.7});for(let e of this.ropes)this.solids.push({x:e.ax,z:e.az+1.6,r:1.5});this.mech=new Tv(this,this.seed);let t=e.fx??-455,[n,r]=l0(t,e.fv??25.2);this.farmer=new ty(this,n,r),this.farmer.yaw=Math.PI;let[i,a]=l0(t+9,25.6);this.cart={x:i,z:a,y:0,yaw:Math.PI,v:0,steer:0,pitch:0,roll:0},this.carts=[this.cart,...ny.filter(e=>Math.abs(e-t)>60).map(e=>{let[t,n]=l0(e,25.6);return{x:t,z:n,y:0,yaw:0,v:0,steer:0,pitch:0,roll:0}})];for(let e of[...this.carts].reverse())this.cart=e,this.cartGround(1);e.mx!==void 0&&this.mechAt(e.mx);for(let e of this.mech.feet)this.prints.push({x:e.x,z:e.z,yaw:e.yaw,t:-9,foot:e,side:e.i,sink:e.sink});this.input={mx:0,mz:0,run:!1,jump:!1,act:!1},this.rice0=1,this.stats={seasons:0}}mechAt(e){let t=this.mech;e-t.com.x,t.com.z;let n=wv(e),r=t.heading(e);t.yaw=r;let i=Math.cos(r),a=Math.sin(r);t.feet.forEach((t,o)=>{let s=o?1:-1,c=o?-12:12;t.x=e+i*c-a*s*7.6,t.z=n+a*c+i*s*7.6,t.yaw=r,t.g=U(t.x,t.z),t.sink=this.cl.soil(t.x,t.z,{}).sink*.8,t.y=t.g-t.sink,t.planted=!0}),t.st=0,t.sw=1,t.t=.05,t.lift0={x:t.feet[1].x,z:t.feet[1].z,y:t.feet[1].y},t.target=t.plan(1),t.xiRef(t._r={}),t.xi.x=t._r.x,t.xi.z=t._r.z,t.com.x=e-2,t.com.z=n,t.pelvis={x:e,y:t.feet[0].y+52,z:n},t.groundY=void 0,t.com.x=t.xi.x-6/.42*i,t.com.z=t.xi.z-6/.42*a}emit(e,t,n,r,i=1,a=null){this.events.push({type:e,x:t,y:n,z:r,s:i,t:this.t,d:a}),this.onEvent&&this.onEvent(this.events[this.events.length-1]),this.events.length>400&&this.events.splice(0,200)}footprint(e){this.prints.push({x:e.x,z:e.z,yaw:e.yaw,t:this.t,foot:e,side:e.i,sink:.1}),this.prints.length>96&&this.prints.shift();let t=rv(e.x,e.z).paddy;t>=0&&(this.cl.turb[t]=1),this.crush(e.x,e.z,9.5)}crush(e,t,n){this.cl.stamp(e,t,n,(e,t)=>{this.cl.kind[e]===1&&(this.cl.health[e]=Math.min(this.cl.health[e],t>.3?.1:.45))})}dentAt(e,t){let n=0;for(let r of this.prints){let i=e-r.x,a=t-r.z;if(i*i+a*a>170)continue;let o=Math.cos(r.yaw),s=Math.sin(r.yaw),c=Math.abs(i*o+a*s),l=Math.abs(-i*s+a*o),u=Math.max(c-7,l-4.5);u<1.5&&(n=Math.max(n,r.sink*(1-V(-.8,.6,u))))}return Math.min(n,1.1)}cartGround(e){let t=this.cart,n=Math.cos(t.yaw),r=Math.sin(t.yaw),i=(e,i)=>U(t.x+n*e-r*i,t.z+r*e+n*i),a=(i(1.1,.5)+i(1.1,-.5))/2,o=(i(-.9,.5)+i(-.9,-.5))/2,s=(i(1.1,.5)+i(-.9,.5))/2,c=(i(1.1,-.5)+i(-.9,-.5))/2;t.y=H(t.y||a,(a+o)/2,.05,e),t.pitch=H(t.pitch,Math.atan2(a-o,2),.08,e),t.roll=H(t.roll,Math.atan2(s-c,1),.08,e)}setSeason(e,t){let n=this.cl.setSeason(e,t);return n?(this.stats.seasons++,this.emit(`season`,this.cl.b.x,0,this.cl.b.z,1,{side:e,s:t})):this.emit(`deny`,0,0,0,1),n}dragTo(e,t){let n=this.cl.b;n.tx=z(e,-900,800),n.tz=z(t,-300,300)}rotate(e){let t=this.cl.b;t.ta=z(t.ta+e,-1.35,1.35)}over(e,t){this.cl.overT[e]=t}step(e){this.t+=e,this.phaseT+=e;let t=this.cl,n=this.mech;if(t.regen=this.charging?13:void 0,t.step(e),n.step(e),this.farmer.step(e,this.endIn||this.input),this.input.jump=!1,this.farmer.state!==`ride`){let t=this.farmer;if(this.cart.v<.05){let e=e=>Math.hypot(e.x-t.x,e.z-t.z),n=e(this.cart);for(let t of this.carts)if(e(t)<n-12){this.cart=t;break}}let n=this.cart;n.v=H(n.v,0,.3,e),this.cartGround(e)}for(let e of this.prints)e.foot&&e.foot.planted&&Math.hypot(e.foot.x-e.x,e.foot.z-e.z)<6?(e.sink=Math.max(e.sink,e.foot.sink),e.x=e.foot.x,e.z=e.foot.z):e.foot=null;let r=this._w||=[0,0,0,0];for(let n of this.ropes)if(n.seeded&&!n.cut){let i=(n.ax+n.bx)/2,a=(n.az+n.bz)/2,o=t.weights(i,a,r),s=t.over[0]*(1-o)+t.over[1]*o;n.grow=z(n.grow+e*(r[0]*(.13+.2*s)+r[1]*.02),0,1),n.grow>.5&&(n.stiff=z(n.stiff+e*(r[2]*(.14+.2*s)-r[0]*.1-r[3]*.02),0,1))}else n.cut&&(n.life+=e,n.life>40&&(n.cut=!1,n.seeded=!1,n.grow=0,n.stiff=0,n.life=0));for(let t of this.straws)t.lit&&(t.t+=e,t.fuel=Math.max(0,t.fuel-e/32),t.fuel>0&&Math.floor(t.t*3)!==Math.floor((t.t-e)*3)&&this.puffs.push({x:t.x,z:t.z,r:5,a:1,y:3}),t.fuel<=0&&(t.lit=!1));for(let n=this.puffs.length-1;n>=0;n--){let r=this.puffs[n],i=t.windAt(r.x,r.z,this._wd||={}),a=+Math.min(1,11/(i.v+1));r.x+=i.x*e*a,r.z+=i.z*e*a*(r.dir||=this.puffDir(r)),r.r+=e*1.5,r.a-=e/16,r.y+=e*2.2,r.a<=0?this.puffs.splice(n,1):(this._pf=(this._pf||0)+1)%3==0&&t.stamp(r.x,r.z,r.r,(n,i)=>{t.smoke[n]=Math.min(1,t.smoke[n]+i*r.a*e*5)})}let i=t.sideIdx(n.com.x,n.com.z);t.season[i]===1&&t.over[i]>.55&&t.storm[i]>=1&&n.com.x>-800?(this.boltT=(this.boltT??1.2)-e,this.boltT<=0&&(this.boltT=7.5,t.storm[i]=.7,this.emit(`bolt`,n.pelvis.x,n.pelvis.y+50,n.pelvis.z,1),n.bolt())):this.boltT=1.2;let a=this.farmer;for(let t=this.events.length-1;t>=0&&this.events[t].t>this.t-e*.5;t--){let e=this.events[t],n=e.type===`step`?9:e.type===`slap`?16:e.type===`knee`?22:0;if(e.type===`crash`&&(this.surge=this.t),n){let t=Math.hypot(a.x-e.x,a.z-e.z);if(t<n&&a.state!==`down`){let r=(1-t/n)*9+3;a.state===`ride`&&(a.state=`free`),a.knock((a.x-e.x)/(t+.1)*r,(a.z-e.z)/(t+.1)*r,1.8,`wave`)}}}if(n.mode===`fall`&&a.state===`free`&&a.speed<.4){let t=Math.atan2(n.com.z-a.z,n.com.x-a.x)-a.yaw;a.yaw+=Math.atan2(Math.sin(t),Math.cos(t))*(1-Math.exp(-e*2.2))}if(this.surge!==void 0){let e=this.t-this.surge,[t,r,i]=b1(n.fall,a.x,a.z);if(e>6)this.surge=void 0;else if(e>.1&&t<v1(e)+2){let n=y1(e,.8);n>1.3&&t>v1(e)-12&&(a.state===`ride`&&(a.state=`free`),a.knock(r*(3+n),i*(3+n),1.8,`wave`)),this.surge=void 0}}this.phase===`play`&&(n.mode===`down`?(this.phase=`won`,this.phaseT=0,this.score=this.result(),this.emit(`won`,0,0,0,1)):n.mode===`drill`&&(this.freeMode?(this.mechAt(-700),n.mode=`walk`):(this.phase=`lost`,this.phaseT=0,this.score=this.result(),this.emit(`lost`,0,0,0,1)))),this.phase===`won`&&this.ending(e),this.phase===`lost`&&this.losing(e)}puffDir(e){return Math.sign(wv(e.x)-e.z)||1}losing(e){let t=this.cl,n=this.mech.pelvis,r=this.phaseT-8.2;if(!this._gu&&this.phaseT>6.4&&(this._gu=!0,this.emit(`gush`,n.x,U(n.x,n.z),n.z,1)),r<0||r>26||(this._lt=(this._lt||0)-e)>0)return;this._lt=.2;let i=8+r*17;t.free=!0;for(let e of t.gates)e.target=0;t.stamp(n.x,n.z,i,(e,n)=>{let r=Math.min(1,n*i/60);if(t.kind[e]===1){t.health[e]=Math.min(t.health[e],t.health[e]+(.1-t.health[e])*.1*r);let n=t.paddy[e];n>=0&&(t.water[n]*=1-.012*r)}})}ending(e){let t=this.cl;t.free=!0;let n=Math.floor(this.phaseT/9);if(n!==this._ei){this._ei=n,t.turn(n%2,[0,1,2,3][n%4]),t.overT=[!1,!1];let e=this.mech;this.dragTo(e.com.x+(n%2?-230:230),0)}let r=this.plant,i=this.farmer;if(r){let e=(this.phaseT-r.t)%3.4,t=Math.floor((this.phaseT-r.t)/34)%2?-1:1,n=e<1.1?.55*t:0;i.plant=e>1.25&&e<3.2,!i.plant&&e>=1.1&&(i.plant=!1),this.endIn={mx:r.dx*n,mz:r.dz*n,run:!1,jump:!1,act:!1}}}result(){return{rice:this.cl.ricePct(),time:this.t,strikes:this.mech.strikes,causes:Object.keys(this.mech.learned).concat(this.mech.lastCause||[]),seasons:this.stats.seasons}}};function iy(e,t,n){return e.cl.season[t]===n||e.setSeason(t,n)}function ay(e,t,n,r){for(let i of e.cl.gates)i.x>t&&i.x<n&&Math.abs(i.v)<40&&(i.target=+!!r)}var oy={mud:{need:[`mud`],run(e,t){iy(e,0,1),e.dragTo(e.mech.com.x+160,0),ay(e,e.mech.com.x-60,e.mech.com.x+330,!0),e.over(0,t.t>26)}},lockwind:{need:[`lock`,`wind`,`melt`],run(e,t){let n=e.mech,r=n.feet.some(e=>e.planted&&e.wasLocked&&n.hold);ay(e,n.com.x-80,n.com.x+200,!t.lk),r&&(t.lk=(t.lk||0)+t.dt),t.lk?(e.over(0,!1),e.dragTo(n.com.x-45,0),e.over(1,!0),t.lk&&t.t-(t.t1??=t.t)>28&&(t.lk=0,t.t1=void 0,e.over(1,!1))):(iy(e,0,3),iy(e,1,1),e.dragTo(n.com.x+60,0),e.over(0,t.t>5))}},melt:{need:[`melt`],run(e,t){let n=e.mech;t.ph??=0,t.ph===0?(iy(e,0,3),iy(e,1,0),e.dragTo(n.com.x+110,0),n.feet[n.st].frzMax>.85&&t.t>9&&(n.t>sy||n.hold)&&(t.ph=1,t.t1=t.t)):(e.dragTo(n.com.x-90,0),e.over(1,!0),t.t-t.t1>16&&(t.ph=0,e.over(1,!1)))}},vine:{need:[`vine`],run(e,t){let n=e.mech,r=e.ropes.find(e=>e.id===t.id)||e.ropes.find(e=>e.ax>n.com.x+95&&!e.cut);r&&(t.id=r.id,r.cut?t.id=void 0:(r.seeded=!0,r.grow<1?(iy(e,1,0),e.dragTo(Math.min(r.ax-30,n.com.x+50),0),e.over(1,r.grow<.8)):(e.over(1,!1),iy(e,0,2),e.dragTo(r.ax+45,0),e.over(0,r.stiff<.9&&e.cl.power>20))))}},crust:{need:[`crust`],run(e,t){let n=e.mech;t.x0??=n.com.x;let r=n.com.x<t.x0+170;for(let n of e.cl.gates)Math.abs(n.v)<40&&(n.target=r&&n.x>t.x0+290&&n.x<t.x0+560?1:0);iy(e,1,r?1:2),r||e.over(1,e.cl.power>25),e.dragTo(n.com.x+12,0)}},smoke:{need:[`smoke`],run(e,t){let n=e.mech;iy(e,0,2),e.dragTo(n.com.x+200,0);for(let t of e.straws)Math.abs(t.x-n.com.x-45)<60&&t.fuel>0&&(t.lit=!0)}},bolt:{need:[`bolt`,`wind`],run(e,t){iy(e,0,1),iy(e,1,3),e.dragTo(e.mech.com.x+60,0),e.over(0,!0)}},slip:{need:[`slip`],run(e,t){iy(e,0,3),e.dragTo(e.mech.com.x+160,0),e.over(0,t.t>4)}}},sy=1.7,cy=class{constructor(e,t=`win`,n){this.w=e,this.kind=t,this.order=n||[`mud`,`lockwind`,`vine`,`melt`,`crust`,`bolt`,`slip`,`smoke`],this.i=0,this.m={t:0},this.wait=0}step(e){let t=this.w,n=t.mech,r=t.farmer;if(t.phase!==`play`){t.over(0,!1),t.over(1,!1),t.input.mx=t.input.mz=0;return}let i=Math.min(560,n.com.x+95),[a,o]=l0(Math.max(i,r.x-1),25),s=a-r.x,c=o-r.z,l=Math.hypot(s,c);if(t.input.mx=l>4?s/l:0,t.input.mz=l>4?c/l:0,t.input.run=l>12,r.state===`ride`&&(t.input.act=!1),this.kind===`lose`||n.com.x<-760)return;if(n.mode!==`walk`){t.over(0,!1),t.over(1,!1),n.strikes!==this.last&&(this.last=n.strikes,this.i++,this.m={t:0});return}this.m.t+=e,this.m.dt=e;let u=this.order[this.i%this.order.length];this.cur=u,oy[u].need.every(e=>n.learned[e])?(this.i++,this.m={t:0}):(oy[u].run(t,this.m),this.m.t>75&&(t.over(0,!1),t.over(1,!1),this.i++,this.m={t:0}))}},ly=(e,t,n,r=w,i=l,a=o)=>{let s=new Cs(n,e,t,r,i);return s.minFilter=s.magFilter=a,s.wrapS=s.wrapT=xl,s.needsUpdate=!0,s},uy=W.nx*W.nz,dy=new Uint8Array(uy*4),fy=new Uint8Array(uy*4),py=new Uint8Array(uy*4),my=new Uint8Array(uy*4),hy=new Float32Array(t0*72*4),gy=new Float32Array(t0*72*4);for(let e=0;e<t0;e++)for(let t=0;t<72;t++)gy.set([v0(e,t),y0(e,t),m0[e*72+t],v0(e,t+1)],(e*72+t)*4);var G={uTime:{value:0},uB:{value:new ir(0,0,1,0)},uSA:{value:new ir(1,0,0,0)},uSB:{value:new ir(0,1,0,0)},uOver:{value:new ir},tS0:{value:ly(W.nx,W.nz,dy)},tS1:{value:ly(W.nx,W.nz,fy)},tS2:{value:ly(W.nx,W.nz,py)},tS3:{value:ly(W.nx,W.nz,my)},tPad:{value:ly(72,t0,hy,w,h,bu)},tLay:{value:ly(72,t0,gy,w,h,bu)},tHill:{value:ly(C0.nx,C0.nz,E0(),D,h,bu)},tNoise:{value:function(){let e=new Uint8Array(262144),t=12345,n=()=>(t=t*0x41c64e6d+12345&0x7fffffff)/0x7fffffff,r=[];for(let e=0;e<4;e++)r.push(Float32Array.from({length:65536},n));for(let t=0;t<4;t++)for(let n=0;n<256;n++)for(let i=0;i<256;i++)e[(n*256+i)*4+t]=r[t][n*256+i]*255;let i=ly(256,256,e);return i.wrapS=i.wrapT=cl,i.generateMipmaps=!0,i.minFilter=c,i.anisotropy=4,i}()},uSun:{value:new I(-.8,.2,.3).normalize()},uWind:{value:new ir(0,1,3,0)},uCam:{value:new I},uFlash:{value:0},tMS:{value:null},uMe:{value:new I},uMSm:{value:new lr},uResY:{value:1080},uSA0:{value:new ir(1,0,0,0)},uSB0:{value:new ir(0,1,0,0)},uWv:{value:new F(1e4,1e4)},uGap:{value:0},uGust:{value:new F},uPr:{value:Array.from({length:24},()=>new ir(0,0,0,0))},uPr2:{value:Array.from({length:24},()=>new ir)},uNP:{value:0},uRing:{value:Array.from({length:8},()=>new ir(0,0,-100,0))},uFarm:{value:new ir},uMoss:{value:0},uWk:{value:Array.from({length:10},()=>new ir(0,0,-1,0))},uCart:{value:new ir(0,-99,0,0)},tNS:{value:null},uNS:{value:[new lr,new lr]}},_y={},vy=e=>e<0||e>1?0:e,yy=`
#ifndef PADDY_PARS
#define PADDY_PARS
precision highp sampler2D;
uniform float uResY,uTime,uFlash,uMoss; uniform vec4 uB,uSA,uSB,uSA0,uSB0,uOver,uWind,uFarm,uCart,uWk[10]; uniform vec2 uWv,uGust; uniform float uGap; uniform sampler2D tS0,tS1,tS2,tS3,tNoise; uniform highp sampler2D tPad; uniform vec3 uSun,uCam;
uniform vec4 uPr[24],uPr2[24],uRing[8]; uniform int uNP;
${ov}
float n2(vec2 p){ return textureLod(tNoise,(floor(p)+smoothstep(0.,1.,fract(p))+.5)/256.,0.).r; }
vec4 n4(vec2 p){ return textureLod(tNoise,(floor(p)+smoothstep(0.,1.,fract(p))+.5)/256.,0.); }
float fbm2(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*n2(p); a*=.5; p=p*2.03+17.3; } return s/.9375; }
vec2 hash22(vec2 p){ vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
vec2 guv(vec2 p){ return (p-vec2(${W.x0}.,${W.z0}.))/vec2(${W.nx*W.s}.,${W.nz*W.s}.); }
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
vec3 rings(vec2 p,float speed,float wl,float life){ vec2 g=vec2(0.); float h=0.; float j=n2(p*.13+3.)*7.+n2(p*.43)*2.4,m=.08+1.5*smoothstep(.2,.85,n2(p*.075+11.)*.6+n2(p*.24+5.)*.4); /* 波峰會彎、會斷，不是一條條尺畫的線 */ for(int i=0;i<8;i++){ float t=uRing[i].z; if(t<0.||t>life) continue; vec2 q=p-uRing[i].xy; float r=length(q)+.01,front=speed*t+6.; float env=smoothstep(front+3.,front-4.,r)*smoothstep(front-60.-t*5.,front-8.,r); float a=uRing[i].w*env*exp(-t*.33)*(14./(14.+r*.35)); a*=m; float ph=(r-speed*t)*6.283/wl+j,p2=ph*1.63+j*1.3+float(i); h+=a*(sin(ph)+.4*sin(p2)); g+=q/r*a*(cos(ph)*.8+.55*cos(p2))*6.283/wl; } return vec3(g,h); }
// 地面震動傳過水田：細密的同心顫紋，波前很快、一秒多就靜下來
vec2 seis(vec2 p){ vec2 g=vec2(0.); float j=n2(p*.55+7.)*5.+n2(p*1.7)*2.2,m=.15+1.35*smoothstep(.25,.8,n2(p*.33+2.)*.6+n2(p*1.1+5.)*.4); for(int i=0;i<8;i++){ vec2 q=p-uRing[i].xy; float r=length(q)+.01,t=uRing[i].z-r/130.; if(t<0.||t>2.4) continue; float a=uRing[i].w*exp(-t*1.9)*(1.-exp(-t*16.))*(38./(38.+r)); g+=q/r*a*m*(cos(r*5.6-t*30.+j)*.6+cos(r*9.3+t*41.-j*1.4)*.4); } return g; }
// 每一季的光：太陽、天光
vec3 sunTint(vec4 w){ return w.x*vec3(1.16,1.02,.82)+w.y*vec3(1.12,1.,.80)+w.z*vec3(1.5,1.13,.66)+w.w*vec3(.66,.66,.72); }
vec3 ambTint(vec4 w){ return w.x*vec3(1.05,1.1,1.02)+w.y*vec3(.92,1.02,1.05)+w.z*vec3(1.12,1.0,.88)+w.w*vec3(.98,1.09,1.27); }
float cloudShade(vec2 p){ vec4 w=seasonAt(p+uSun.xz/max(.12,uSun.y)*220.); float n=fbm2(p*.0035-uGust*.0005); return max(.05,(1.-(w.y*.55+w.x*.25)*smoothstep(.48,.66,n))*(1.-.86*overAt(p)*w.y)); }
#endif
`,by=class{constructor(e,t=1024){this.rt=new or(t*2,t,{generateMipmaps:!1});let n=this.rt.depthTexture=new el(t*2,t,m);n.compareFunction=515,n.minFilter=n.magFilter=o,this.rt.scissorTest=!0,this.n=t,this.cam=new pd(-1,1,1,-1,0,Sy),this.t=[[e.g,xy[0]],[e.cart,xy[1]]].map(([e,t])=>{let n=new xi;return n.overrideMaterial=new rs({side:2,colorWrite:!1}),n.matrixWorldAutoUpdate=!1,n.children=[e],{s:n,g:e,h:t}}),this.p=new I,this.b=[0,1].map(e=>new lr().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1))}render(e,t){let{rt:n,n:r,cam:i,p:a}=this,o=e.getRenderTarget(),s=e.shadowMap.autoUpdate,c=G.uSun.value;e.shadowMap.autoUpdate=!1,this.t.forEach((o,s)=>{let l=s?t.cart:t.farmer;o.g.updateMatrixWorld(!0),a.set(l.x,l.y+.8,l.z),i.position.copy(a).addScaledVector(c,Cy),i.lookAt(a),i.left=i.bottom=-o.h,i.right=i.top=o.h,i.updateProjectionMatrix(),i.updateMatrixWorld(),G.uNS.value[s].multiplyMatrices(this.b[s],i.projectionMatrix).multiply(i.matrixWorldInverse),n.viewport.set(s*r,0,r,r),n.scissor.copy(n.viewport),e.setRenderTarget(n),e.clear(),e.render(o.s,i)}),e.setRenderTarget(o),e.shadowMap.autoUpdate=s,G.tNS.value=n.depthTexture}},xy=[1.5,2.2],Sy=24,Cy=4,wy=`uniform highp sampler2DShadow tNS; uniform mat4 uNS[2];
float nsTile(vec3 p,int i,float hw){ vec3 h=(uNS[i]*vec4(p,1.)).xyz; if(min(h.x,h.y)<.004||max(h.x,h.y)>.996||h.z<0.||h.z>1.) return 1.; float d=max(h.z*${Sy.toFixed(1)}-${Cy.toFixed(1)}-.3,0.),r=(.007+d*.011)/(2.*hw),a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283,s=0.; float z=h.z-(.016+d*.002)/${Sy.toFixed(1)}; for(int k=0;k<14;k++){ float f=float(k)+.5,an=a+f*2.39996; vec2 u=clamp(h.xy+vec2(cos(an),sin(an))*sqrt(f/14.)*r,.002,.998); s+=texture(tNS,vec3(u.x*.5+.5*float(i),u.y,z)); } s/=14.; return mix(s,1.,smoothstep(12.,19.,d)); }
float nearSh(vec3 p){ return nsTile(p,0,${xy[0].toFixed(1)})*nsTile(p,1,${xy[1].toFixed(1)}); }`,Ty=`{ vec3 fd=vWP-uFarm.xyz; float k=.70*exp(-dot(fd.xz,fd.xz)*5.)*smoothstep(.75,.0,abs(fd.y)); vec3 cd=vWP-uCart.xyz; if(dot(cd.xz,cd.xz)<16.){ vec2 q=vec2(cos(uCart.w),sin(uCart.w)),l=max(abs(vec2(dot(cd.xz,q),dot(cd.xz,vec2(-q.y,q.x))))-vec2(1.35,.42),0.); k=max(k,.72*exp(-dot(l,l)*7.)*smoothstep(1.1,.1,abs(cd.y))); } reflectedLight.indirectDiffuse*=1.-k; reflectedLight.indirectSpecular*=1.-k; reflectedLight.directDiffuse*=1.-k*.55; }`,Ey=`{ vec3 rv=normalize(uCam-vWP),rn=inverseTransformDirection(normal,viewMatrix); float nv=1.-abs(dot(rn,rv)); float bk=clamp(.35-dot(rv,uSun)*.9,0.,1.),r=pow(nv,1.25)*clamp(dot(rn,uSun)*.8+.42,0.,1.)*bk; reflectedLight.directDiffuse+=st*mix(.35,1.,ns)*vec3(5.6,3.4,1.7)*r*(diffuseColor.rgb*.9+.05); /* 草編、秧苗、頭巾薄，背光時透出夕陽 */ float tr=vMt.z>5.5&&vMt.z<6.5&&vLP.x>-.13?.42:vMt.z<.5&&vMt.x>.8&&diffuseColor.g>diffuseColor.r*1.15?.9:vMt.z>4.5&&vMt.z<5.5?.16:0.; reflectedLight.directDiffuse+=st*vec3(3.6,2.3,1.1)*tr*clamp(-dot(rn,uSun)*.85+.15,0.,1.)*bk*diffuseColor.rgb; }`;function e2(e,t={}){let n=new(t.lambert?ru:nu)(e);return n.onBeforeCompile=e=>{Object.assign(e.uniforms,G,t.uniforms||{}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP; varying vec3 vWN;
${t.vertSeason?yy:``}
${t.vpars||``}`).replace(`#include <beginnormal_vertex>`,t.vnormal||`#include <beginnormal_vertex>`).replace(`#include <begin_vertex>`,t.vert||`#include <begin_vertex>`).replace(`#include <worldpos_vertex>`,`vec4 worldPosition=vec4(transformed,1.);
#ifdef USE_INSTANCING
worldPosition=instanceMatrix*worldPosition;
#endif
worldPosition=modelMatrix*worldPosition; vWP=worldPosition.xyz; vWN=inverseTransformDirection(transformedNormal,viewMatrix); ${t.shUp?`worldPosition.xyz+=uSun*${t.shUp.toFixed(1)};`:``}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP; varying vec3 vWN; float gRough=-1.; float gSnow=0.; vec4 gW; float gAO=1.; float gTrans=0.;
${yy}
${wy}
${t.fpars||``}`).replace(`#include <color_fragment>`,`#include <color_fragment>
gW=seasonAt(vWP.xz); ${t.color||``}
${t.noSnow?``:`{ vec4 st=texture(tS0,guv(jig(vWP.xz))); float up=normalize(vWN).y; float nn=n2(vWP.xz*3.1)*.5+n2(vWP.xz*11.+vWP.y*7.)*.5; float sn=smoothstep(.0,.35,st.z*1.35-.45+(up-.55)*.9+(nn-.5)*.55); sn*=smoothstep(.12,.45,up)*smoothstep(.02,.16,st.z); gSnow=sn; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.86,.94)*(.86+.2*nn),sn*.96); }`}${(t.key||``).startsWith(`mech`)?`
if(uMoss>0.){ float up=normalize(vWN).y; vec2 mq=abs(vWN.y)>.5?vWP.xz:vec2(vWP.x+vWP.z,vWP.y); float mn=fbm2(mq*.33)*.55+n2(mq*1.9+7.)*.27+n2(mq*6.1)*.18; float ms=smoothstep(.78-.42*uMoss,.90-.36*uMoss,mn+up*.16)*mix(.75,1.,smoothstep(0.,.6,up)); vec3 mc=(vec3(.085,.135,.035)*gW.x+vec3(.055,.105,.026)*gW.y+vec3(.20,.13,.045)*gW.z+vec3(.12,.105,.07)*gW.w)*(.55+.9*n2(mq*9.)); diffuseColor.rgb=mix(diffuseColor.rgb,mc,ms*(1.-gSnow)*.92); gSnow=max(gSnow,ms); }`:``}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
if(gRough>=0.) roughnessFactor=gRough; roughnessFactor=mix(roughnessFactor,.72,gSnow); ${t.rough||``}`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor*=1.-gSnow; ${t.metal||``}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
${t.normal||``}`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
{ float ns=nearSh(vWP+normalize(vWN)*.006); vec3 st=sunTint(gW)*cloudShade(vWP.xz); reflectedLight.directDiffuse*=ns; reflectedLight.directSpecular*=ns; reflectedLight.directDiffuse*=st; reflectedLight.directSpecular*=st; vec3 at=ambTint(gW)*(1.-.45*overAt(vWP.xz)*gW.y); reflectedLight.indirectDiffuse*=at*gAO; reflectedLight.indirectSpecular*=at*gAO; { float gy=.85*overAt(vWP.xz)*gW.y; vec3 lw=vec3(.3,.55,.15); reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,dot(reflectedLight.indirectSpecular,lw)*vec3(.92,1.,1.06),gy); reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,dot(reflectedLight.indirectDiffuse,lw)*mix(vec3(1.),diffuseColor.rgb/max(dot(diffuseColor.rgb,lw),1e-3),.8),gy); } reflectedLight.indirectDiffuse+=diffuseColor.rgb*uFlash*vec3(.7,.8,1.); ${t.lit||``} ${t.key===`farmer`?Ey:Ty} }`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
${t.post||``}`),t.hook&&t.hook(e)},n.customProgramCacheKey=()=>t.key||=`sm`+(e2.n=(e2.n||0)+1),n}var t2={tCloud:{value:null}},n2=`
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
`,r2=class{constructor(e){this.mat=new eu({side:1,depthWrite:!1,uniforms:Object.assign({uDisk:{value:1}},G,t2),vertexShader:`varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`,fragmentShader:`precision highp float; varying vec3 vD; uniform float uDisk; ${yy}
${n2}
void main(){ vec3 d=normalize(vD); if(d.y<-.02) d=normalize(vec3(d.x,.0,d.z)); gl_FragColor=vec4(skyFull(d,uCam,uDisk>.5),1.); }`}),this.mesh=new xs(new vl(10,48,24),this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10,this.mesh.layers.enable(1),e.add(this.mesh)}makeEnv(e,t){let n=new xi,r=new xs(this.mesh.geometry,this.mat);n.add(r),this.mat.uniforms.uDisk.value=0;let i=t.fromScene(n,0,.1,100);return this.mat.uniforms.uDisk.value=1,i}};function i2(e=64){let t=x1(4242),n=new Uint8Array(e*e*e*2),r=e=>{let n=new Float32Array(e*e*e*3).map(()=>t());return(t,r,i)=>{let a=t*e,o=r*e,s=i*e,c=Math.floor(a),l=Math.floor(o),u=Math.floor(s),d=9;for(let t=-1;t<2;t++)for(let r=-1;r<2;r++)for(let i=-1;i<2;i++){let f=((u+t+e)%e*e+(l+r+e)%e)*e+(c+i+e)%e,p=c+i+n[f*3]-a,m=l+r+n[f*3+1]-o,h=u+t+n[f*3+2]-s,g=p*p+m*m+h*h;g<d&&(d=g)}return 1-Math.min(1,Math.sqrt(d))}},i=e=>{let n=new Float32Array(e*e*e).map(()=>t()),r=e=>e*e*(3-2*e);return(t,i,a)=>{let o=t*e,s=i*e,c=a*e,l=Math.floor(o),u=Math.floor(s),d=Math.floor(c),f=r(o-l),p=r(s-u),m=r(c-d),h=(t,r,i)=>n[((d+i)%e*e+(u+r)%e)*e+(l+t)%e],g=(e,t,n)=>e+(t-e)*n;return g(g(g(h(0,0,0),h(1,0,0),f),g(h(0,1,0),h(1,1,0),f),p),g(g(h(0,0,1),h(1,0,1),f),g(h(0,1,1),h(1,1,1),f),p),m)}},a=r(4),s=r(8),c=r(14),l=i(4),u=i(8),d=i(16);for(let t=0,r=0;t<e;t++)for(let i=0;i<e;i++)for(let o=0;o<e;o++,r+=2){let f=o/e,p=i/e,m=t/e,h=l(f,p,m)*.5+u(f,p,m)*.3+d(f,p,m)*.2,g=a(f,p,m)*.6+s(f,p,m)*.4;n[r]=Math.min(255,(h*.45+g*.62)*255),n[r+1]=Math.min(255,(s(f,p,m)*.35+c(f,p,m)*.65)*255)}let f=new cr(n,e,e,e);return f.format=ee,f.minFilter=f.magFilter=o,f.wrapS=f.wrapT=f.wrapR=cl,f.unpackAlignment=1,f.needsUpdate=!0,f}var a2=class{constructor(e){let[t,n,r,i]=e.cloud;this.w=t,this.h=n,this.sl=i,this.k=0;let a=()=>{let e=new or(t,n,{type:g,depthBuffer:!1});return e.texture.wrapS=cl,e};this.rt=a(),this.prev=a(),this.cur=a(),this.back=a(),t2.tCloud.value=this.rt.texture,this.fz={};for(let e in G){let t=G[e].value;this.fz[e]=typeof t==`number`?{value:t}:t?.clone&&!t.isTexture?{value:t.clone()}:G[e]}this.fz.uFlash={value:0},this.mixU={a:{value:null},b:{value:null},f:{value:1},uFlash:G.uFlash};let o=new xs(new _l(2,2),new eu({depthTest:!1,depthWrite:!1,uniforms:this.mixU,vertexShader:`varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`varying vec2 vU; uniform sampler2D a,b; uniform float f,uFlash; void main(){ vec4 c=mix(texture2D(a,vU),texture2D(b,vU),f); c.rgb+=uFlash*vec3(1.1,1.3,1.8)*.6*c.a; gl_FragColor=c; }`}));o.frustumCulled=!1,this.ms=new xi,this.ms.add(o),this.mat=new eu({depthTest:!1,depthWrite:!1,uniforms:Object.assign({t3:{value:i2()},tCloud:{value:null}},this.fz),vertexShader:`varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`precision highp float; precision highp sampler3D; varying vec2 vU; uniform sampler3D t3; ${yy}
${n2}
vec4 wAt(vec2 p){ float s=dot(p-uB.xy,uB.zw)+(texture(t3,vec3(p*.00013,.3)).r-.5)*2300.+(texture(t3,vec3(p*.00052,.7)).r-.5)*900.; float lc=length(p-uCam.xz); s+=(n2(vec2(2800./(lc+500.)*7.+2.,3.5))-.5)*.62*lc; float wd=420.+.09*lc; gSt=smoothstep(-wd,wd,s); return mix(skA(-s),skB(s),gSt); }
float stormAt(vec4 w){ return w.y*mix(uOver.x,uOver.y,gSt); }
float dens(vec3 p,vec4 w,float storm,bool fine){ float b=mix(dot(w,vec4(900.,820.,1150.,640.)),520.,storm),th=mix(dot(w,vec4(620.,1500.,320.,760.)),1700.,storm); float h=(p.y-b)/th; if(h<0.||h>1.) return 0.; vec3 q=p-vec3(uGust.x,0.,uGust.y)*.7; float big=texture(t3,q*vec3(.000062,.0001,.000062)).r; float cov=mix(dot(w,vec4(.54,.62,.30,.80)),1.07,storm); float prof=smoothstep(0.,.10,h)*mix(smoothstep(1.,.35,h),smoothstep(1.,.70,h),w.y); float d=texture(t3,q*vec3(.00021,.00030,.00021)).r*.50+texture(t3,q*vec3(.00058,.00066,.00058)).r*.22+big*.46; d=d-(1.06-cov*.78); d=d*prof*3.6-(1.-prof)*.28; if(d<=0.) return 0.; if(fine){ float e=texture(t3,q*.0017).g*.60+texture(t3,q*.0051).g*.40; d-=(1.-e)*.62*(1.-smoothstep(.1,1.,d))*mix(1.,.45,w.w); } return clamp(d,0.,1.)*mix(1.,.55,w.w); }
void main(){ float el=vU.y*vU.y,az=(vU.x-.5)*6.28318; vec3 d=vec3(cos(az)*sqrt(max(0.,1.-el*el)),el,sin(az)*sqrt(max(0.,1.-el*el))); vec3 ro=vec3(uCam.x,uCam.y-10.,uCam.z); float dy=max(d.y+.018,.004); float t0=500./dy,t1=2350./dy; float far=26000.; if(t0>far){ gl_FragColor=vec4(0.); return; } t1=min(t1,far); 
 float N=${r}.; float jt=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); vec3 L=vec3(0.); float T=1.; float mu=dot(d,uSun); float ph=mix(.55+.45*mu*mu,1.9*pow(max(mu,0.),7.)+.35,.6); float stp=(t1-t0)/N; float tl=0.;
 for(int i=0;i<${r};i++){ float t=t0+(float(i)+jt)*stp; vec3 p=ro+d*t; p.y=t*dy; vec4 w=wAt(p.xz); float so=stormAt(w); float de=dens(p,w,so,true); if(de>.003){ if(tl==0.) tl=t; float od=0.; vec3 sd=normalize(vec3(uSun.x,uSun.y+.16,uSun.z)); for(int k=0;k<5;k++){ float ls=45.*pow(1.95,float(k)); od+=dens(p+sd*ls,w,so,k<2)*ls; } float be=exp(-od*.0068)+.32*exp(-od*.0014); float pw=1.-exp(-de*9.); 
   vec3 sc=pal(w,vec3(2.0,1.42,.98),vec3(2.7,1.75,1.05),vec3(3.2,1.85,.92),vec3(1.02,.96,.92))*mix(1.,.16,so); float hh=clamp((p.y-500.)/1700.,0.,1.); vec3 am=pal(w,vec3(.40,.44,.52),vec3(.30,.37,.50),vec3(.42,.40,.47),vec3(.36,.43,.54))*(.55+.85*hh)*mix(1.,.62*(.45+1.1*smoothstep(.3,.75,texture(t3,p*vec3(.00016,.0004,.00034)+.4).r)),so);
   vec3 lum=sc*be*ph*mix(.6,1.,pw)+am; lum+=uFlash*vec3(1.1,1.3,1.8)*(.3+de); float a=1.-exp(-de*min(stp,260.)*.016); L+=T*a*lum; T*=1.-a; if(T<.02) break; } }
 float al=1.-T; if(al>.001){ vec4 w=wAt(ro.xz+d.xz*tl); float so=stormAt(w); float hz=1.-exp(-tl*mix(.000085,.00013,w.w+w.x*.5)); vec3 b=skyBase(d,w,so); L=mix(L,b*al,hz); al*=smoothstep(far,far*.55,tl); L*=smoothstep(far,far*.55,tl); } gl_FragColor=vec4(L,al); }`}),this.cam=new pd(-1,1,1,-1,0,1),this.sc=new xi;let s=new xs(new _l(2,2),this.mat);s.frustumCulled=!1,this.sc.add(s),this.full=!0}freeze(){for(let e in this.fz){if(e===`uFlash`||this.fz[e]===G[e])continue;let t=G[e].value;typeof t==`number`?this.fz[e].value=t:this.fz[e].value.copy(t)}}slice(e,t){let n=Math.ceil(this.w/this.sl);this.back.scissorTest=!0,this.back.scissor.set(t*n,0,n,this.h),e.setRenderTarget(this.back),e.render(this.sc,this.cam)}render(e){let t=G.uTime.value,n=this.sl;if((Math.abs(t-(this.lt??-9))>.6||this.fz.uCam.value.distanceTo(G.uCam.value)>90)&&(this.full=!0),this.lt=t,this.full){this.freeze();for(let t=0;t<n;t++)this.slice(e,t);[this.cur,this.back]=[this.back,this.cur],this.k=0,this.mixU.f.value=1,this.mixU.a.value=this.mixU.b.value=this.cur.texture,this.full=!1,this.solid=!0}else this.k===0&&this.freeze(),this.slice(e,this.k++),this.solid||(this.mixU.f.value=this.k/n),this.k>=n&&(this.k=0,this.solid=!1,[this.prev,this.cur,this.back]=[this.cur,this.back,this.prev],this.mixU.a.value=this.prev.texture,this.mixU.b.value=this.cur.texture,this.mixU.f.value=0);e.setRenderTarget(this.rt),e.render(this.ms,this.cam),e.setRenderTarget(null)}};function o2(e,t){let n=[],r=[],i=(t,n)=>(n+e)*(2*e+1)+t+e;for(let t=-e;t<=e;t++)for(let r=-e;r<=e;r++)n.push(r,0,t);let a=e/2-3;for(let n=-e;n<e;n++)for(let o=-e;o<e;o++){if(t&&o>=-a&&o<a&&n>=-a&&n<a)continue;let e=i(o,n),s=i(o+1,n),c=i(o,n+1),l=i(o+1,n+1);o+n&1?r.push(e,c,s,s,c,l):r.push(e,c,l,e,l,s)}let o=new vo;return o.setAttribute(`position`,new L(n,3)),o.setAttribute(`normal`,new L(new Float32Array(n.length).map((e,t)=>+(t%3==1)),3)),o.setIndex(r),o.boundingSphere=new so(new I,1e5),o}var s2=`
float gKind,gWet,gCr,gFace=1.,gRut=0.,gSt=0.,gSp=0.; vec3 gN;
void groundShade(inout vec3 col,vec2 p,float dist){
  vec4 gi=groundInfo(p); gKind=gi.y; vec3 pr=printAt(p); vec4 s0=texture(tS0,guv(jig(p))),s1=texture(tS1,guv(jig(p))),s3=texture(tS3,guv(jig(p))); vec4 lw=lagW(p); float moist=s0.w,crust=s3.x,frz=s3.y;
  float fpx=max(length(dFdx(p)),length(dFdy(p))); gCr=1.; float n=fbm2(p*.9),nf=n2(p*7.3)*.6+n2(p*19.)*.4,nl=fbm2(p*.06); vec2 q=toUV(p);
  // 法線
  float e=clamp(dist*.004,.06,1.5); vec3 nn; if(gKind<4.5&&dist<260.){ float hx=groundH(p+vec2(e,0.))-printAt(p+vec2(e,0.)).x,hz=groundH(p+vec2(0.,e))-printAt(p+vec2(0.,e)).x,h0=gi.x-pr.x; nn=normalize(vec3(h0-hx,e,h0-hz)); } else if(gKind>4.5){ float E=7.; nn=normalize(vec3(hillH(p-vec2(E,0.))-hillH(p+vec2(E,0.)),2.*E,hillH(p-vec2(0.,E))-hillH(p+vec2(0.,E)))); } else nn=vec3(0.,1.,0.);
  float bump=dist<60.?1.-dist/60.:0.; nn=normalize(nn+vec3(n2(p*9.+3.)-.5,0.,n2(p*9.+51.)-.5)*(gKind>1.5&&gKind<2.5?.20:.55)*bump+vec3(n2(p*2.3+13.)-.5,0.,n2(p*2.3+71.)-.5)*(gKind>1.5&&gKind<2.5?.10:.5)*bump); gN=nn; gRough=.92; gWet=0.;
  vec3 mud=mix(vec3(.105,.078,.052),vec3(.060,.045,.032),moist),dry=vec3(.235,.185,.125);
  vec4 ly=vec4(0.); float hw=9.,pw=0.,yd=0.; if(gKind<1.5){ int r=rowOf(q.y),c=colOf(r,q.x); ly=lay(r,c); vec4 pd=texelFetch(tPad,ivec2(c,r),0); pw=pd.x; hw=gi.x-pr.x-ly.y-pw; if(pd.w>.5&&gKind<.5) yd=1.; }
  if(yd>.5){ // 院子：踩實的土，一塊一塊長草，靠田埂的地方草多
    float fn=1.-smoothstep(.012,.05,fpx),g2=n2(p*29.)*.55+n2(p*71.+5.)*.45,g0=n2(p*.33+3.)*.55+n2(p*1.3)*.30+n2(p*4.1)*.15+.22*(1.-smoothstep(.3,3.2,gi.z)); vec3 ea=mix(vec3(.250,.205,.150),vec3(.165,.132,.098),n)*(.72+.5*nf)*mix(1.,.80+.42*g2,fn),gr=grassTone(lw)*(.50+.75*n)*mix(1.,.45+1.1*g2,fn); col=mix(ea,gr,smoothstep(.44,.60,g0)*.92); gRough=.96; gWet=moist*.3; gKind=1.; }
  else if(gKind<.5){ // 田
    col=mix(mud,dry,crust*.9)*(.75+.5*n); 
    // 龜裂：兩層 Voronoi 邊
    if(crust>.05&&dist<160.){ vec2 c=p*1.15,ic=floor(c); float d1=9.,d2=9.; for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 g=ic+vec2(i,j); float d=length(g+hash22(g)-c); if(d<d1){d2=d1;d1=d;} else d2=min(d2,d); } float cr=1.-smoothstep(.02,.10+.06*crust,d2-d1); col*=1.-.75*cr*smoothstep(.1,.6,crust)*(1.-dist/160.); col*=.9+.2*hash22(ic).x; }
    // 遠處的稻子：直接用植被色，和實體稻子的平均色對上
    float far=max(smoothstep(110.,300.,dist),smoothstep(35.,120.,dist)*smoothstep(.18,.5,(uCam.y-gi.x)/max(dist,1.))); vec3 rc=riceTone(lw,s1.y,p,ly.z)*gustLit(p); float cover=smoothstep(.1,.75,s1.x)*s1.z; float row=.86+.14*sin(q.x*21.)*(1.-smoothstep(20.,90.,dist)); col=mix(col,rc*row*(.8+.35*n)*(.82+.3*nl),far*mix(.35,.97,cover)*smoothstep(.25,.6,s1.z)*(1.-pr.y)); gWet=moist*(1.-crust)*(1.-frz); gRough=mix(.9,.36,gWet*.8); gAO=mix(1.,.42,cover*(1.-far)); }
  else if(gKind<1.5){ // 田埂：短草、踩禿的土、貼著水面那一圈吸飽水的爛泥
    float fn=1.-smoothstep(.012,.05,fpx),side=smoothstep(.93,.72,nn.y); vec2 sv=vec2(p.x+p.y,hw*1.5); float g2=mix(n2(p*31.)*.55+n2(p*67.+5.)*.45,n2(sv*vec2(47.,9.)+3.)*.6+n2(sv*vec2(23.,31.))*.4,side), clod=n2(sv*vec2(5.5,9.)+1.)*.5+n2(sv*vec2(14.,21.))*.32+n2(sv*vec2(37.,49.))*.18; /* 側坡用「沿田埂、往上」的座標，不然俯視座標的紋理會被拉長 */ vec3 gr=grassTone(lw)*vec3(.92,.86,.9)*(.55+.75*n)*mix(1.,.42+1.15*g2,fn); float bare=smoothstep(.47,.70,n2(p*1.3+9.)*.55+n2(p*4.7+2.)*.30+nf*.18+(1.-nn.y)*.10); bare=mix(bare,smoothstep(.40,.56,n2(sv*vec2(.9,1.6)+4.)*.42+clod*.42+.16*smoothstep(.45,.05,hw)),side); vec3 so=mix(dry*.78,mud*1.5,moist*.7)*(.7+.6*nf)*mix(1.,.8+.4*g2,fn); so=mix(so,so*vec3(.80,.90,1.)*(.38+1.15*clod),side); col=mix(gr*(1.-.22*side),so,bare*.88);
    float wt=(1.-smoothstep(.015,.17,hw+(n2(p*2.9)-.5)*.10+(n2(p*9.)-.5)*.03))*smoothstep(.004,.03,pw)*(1.-.8*frz); col=mix(col,mud*vec3(.70,.86,.98)*(.50+.45*nf+.5*clod*side),wt*.94); col=mix(col,vec3(.060,.072,.026)*(.6+.8*nf),exp(-pow((hw-.045)/.030,2.))*.55*smoothstep(.02,.05,pw)*(lw.x+lw.y)); gRough=mix(.95,.40+.22*nf,wt); gWet=wt*.6;
float bk=side*smoothstep(.22,-.10,dot(nn,uSun)); gAO=1.+(.55+.75*(1.-smoothstep(12.,30.,dist)))*bk*(1.-.35*frz); gRough=mix(gRough,.92,bk*.8); col=mix(col,mix(vec3(.118,.092,.064),vec3(.215,.172,.120),clod)*(.55+.75*n2(sv*vec2(3.1,4.7)+9.)),bk*.55*(1.-smoothstep(12.,40.,dist))*(1.-.7*frz)); { // 近看：糊過又曬乾的土。小土塊有明暗、有法線；草皮是一絲絲的；越靠水越深、越亮
      float nb=1.-smoothstep(12.,30.,dist); if(nb>.0&&frz<.95){ vec2 bp=mix(p,sv*vec2(.72,.95),side)+(vec2(n2(p*17.),n2(p*17.+7.))-.5)*.016; float f1=1.-smoothstep(.014,.045,fpx),f2=1.-smoothstep(.04,.12,fpx); vec2 bw=bp+(vec2(n2(bp*41.),n2(bp*41.+9.))-.5)*.007; vec4 b1=canopy(bw,.026),b2=canopy(bw+4.1,.075); float th=n2(p*3.7+31.)*.6+n2(p*11.)*.4,k1=smoothstep(.10,.55,b1.z)*step(.70-.30*th,b1.w)*f1,k2=smoothstep(.12,.5,b2.z)*step(1.02-.22*th,b2.w)*f2,g3=n2(bp*vec2(83.,83.))*.55+n2(bp*vec2(171.,171.)+3.)*.45;
        float ck=0.; if(side<.6&&dist<14.){ vec2 c=bp*5.2+(n4(bp*7.).xy-.5)*.5,i0=floor(c); float d1=9.,d2=9.; for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 g=i0+vec2(i,j); float d=length(g+hash22(g)-c); if(d<d1){d2=d1;d1=d;} else d2=min(d2,d); } ck=(1.-smoothstep(.0,.075,d2-d1))*smoothstep(.10,.22,hw)*smoothstep(.45,.6,n2(p*1.9+3.))*f1; } // 曬得到的地方裂開細縫
        float up2=n2(bp*vec2(61.,13.)+(n2(p*3.)-.5)*5.),fib=mix(up2,n2(bp*vec2(17.,71.)),step(.5,n2(p*5.+2.)))*.6+g3*.4; vec3 soil=mix(vec3(.082,.060,.040),vec3(.265,.206,.140),smoothstep(.05,.27,hw+(th-.5)*.10))*(.62+.62*g3)*mix(.86,1.12,n); soil=mix(soil,soil*mix(.78,1.22,b1.w)*(.60+.48*b1.z),k1*.7); soil=mix(soil,soil*mix(.85,1.15,b2.w)*(.55+.55*b2.z),k2*.7); soil*=1.-.62*ck; vec3 mat=mix(mix(gr,vec3(dot(gr,vec3(.35,.5,.15)))*vec3(1.22,1.06,.60),.66*side+.12)*(1.-.22*side),vec3(.225,.185,.090),smoothstep(.55,.85,n2(p*6.1+17.))*.55)*(.34+1.25*fib);
        float bm=clamp(bare+(fib-.5)*.7*(1.-bare)*bare*4.,0.,1.); col=mix(col,mix(mat,soil,bm),nb*.92); vec2 bn=(b1.xy*k1*.30+b2.xy*k2*.38)*bm; vec2 al=normalize(vec2(1.,1.)); gN=normalize(gN+(mix(vec3(bn.x,0.,bn.y),vec3(al.x*bn.x*.5,bn.y,al.y*bn.x*.5),side)+vec3(g3-.5,0.,fib-.5)*.42*f1*(1.-.55*side))*nb);
        float sat=(1.-smoothstep(.0,.115,hw+(n2(p*4.3)-.5)*.055+(g3-.5)*.02))*smoothstep(.004,.03,pw)*(1.-frz); col*=mix(vec3(1.),vec3(.56,.53,.54),sat*nb); col=mix(col,vec3(.052,.066,.022)*(.5+.9*fib),exp(-pow((hw-.030)/.022,2.))*.62*nb*smoothstep(.02,.05,pw)*(lw.x+lw.y)*smoothstep(.35,.6,n2(p*2.3+7.))); gRough=mix(gRough,mix(.90,.46+.25*g3,sat),nb); gWet=max(gWet*(1.-nb),sat*.55); } }
    { float k=side*(1.-smoothstep(5.,18.,dist)),c3=n2(sv*vec2(43.,61.)+13.)*.55+n2(sv*vec2(97.,131.)+5.)*.45; col*=mix(1.,.42+1.16*smoothstep(.18,.82,c3),k*.62); gN=normalize(gN+vec3(0.,(c3-.5)*1.1,0.)*k); } } // 背光的側坡：水面把天光反上來，泥塊才看得出來
  else if(gKind<2.5){ float rut=0.; col=mix(vec3(.29,.27,.24),vec3(.20,.175,.14),n)*(.85+.3*nf); for(int k=0;k<14;k++){ if(SEP[k].z<2.) continue; float s=q.y-SEP[k].x-(SEP[k].z==3.?${(-2.1).toFixed(2)}:0.); if(abs(s)<2.4){ rut=max(rut,exp(-pow((abs(s)-.72)/.24,2.))); float mid=exp(-pow(s/.32,2.))+smoothstep(1.35,1.8,abs(s)); col=mix(col,grassTone(lw)*(.7+.6*n),clamp(mid*(.35+n*.9)-.15,0.,.9)); } } col*=1.-.28*rut; gRough=.93; gWet=moist*rut; gRut=rut;
    // 農路：壓實的土裡嵌著大小碎石，車轍裡較少
    if(dist<70.){ vec2 gp=p+(vec2(n2(p*19.),n2(p*19.+7.))-.5)*.012; vec4 g1=canopy(gp,.046),g2=canopy(gp+3.7,.15); float gd=smoothstep(.30,.75,n2(p*1.7+21.)*.6+n2(p*5.3)*.4+(1.-rut)*.12); float f1=1.-smoothstep(.016,.05,fpx),f2=1.-smoothstep(.04,.13,fpx),k1=step(.90-.30*gd,g1.w),m1=smoothstep(.30,.50,g1.z)*k1*f1*(1.-.45*rut),m2=smoothstep(.42,.58,g2.z)*step(.93-.10*gd,g2.w)*f2*(1.-.7*rut); float gr2=n2(p*47.)*.5+n2(p*113.)*.5; col*=mix(1.,.80+.40*gr2,f1)*(.90+.22*n2(p*3.1+5.)); float gz=1.-smoothstep(.20,.34,col.g-col.r*.92+.16); vec3 sc1=mix(vec3(.24,.225,.205),vec3(.44,.42,.385),fract(g1.w*7.)),sc2=mix(vec3(.22,.21,.20),vec3(.46,.43,.38),fract(g2.w*9.)); col=mix(col,sc1*(.55+.6*g1.z),m1*.85*gz); col=mix(col,sc2*(.5+.65*g2.z),m2*.9*gz); gSt=m2*gz;  gN=normalize(gN+vec3(g1.x,0.,g1.y)*.42*m1*gz+vec3(g2.x,0.,g2.y)*.60*m2*gz+vec3(n2(p*31.)-.5,0.,n2(p*31.+9.)-.5)*.22*f1); } }
  else if(gKind<3.5){ float jt=smoothstep(.985,1.,abs(fract(q.x*.4)-.5)*2.); col=vec3(.36,.355,.33)*(.7+.45*n)*(1.-.45*jt); float moss=smoothstep(.35,.7,n2(p*.8)+.2*n); col=mix(col,vec3(.10,.13,.06),moss*.55*(lw.x+lw.y+.4*lw.z)); gRough=.88; }
  else if(gKind<4.5){ col=vec3(.17,.16,.13)*(.7+.5*n); gRough=.6; }
  else { // 山坡：一棵棵樹冠（受光面、樹冠間的暗縫、各自的顏色），山溝深、稜線亮
    vec3 fo=forestTone(lw,p); vec2 wp=p+(vec2(n2(p*.34),n2(p*.34+9.))-.5)*4.6+(vec2(n2(p*1.1+3.),n2(p*1.1+15.))-.5)*1.9; vec4 cn=canopy(wp,11.),cb=canopy(wp+37.,5.6); float ck=n2(p*.031+5.)*.7+n2(p*.11)*.3; { float ha=cn.z*(1.25-ck),hb=cb.z*(.35+ck*.9); if(hb>ha) cn=vec4(cb.xyz,cb.w); cn.z=max(cn.z*.75,clamp(max(ha,hb),0.,1.)); } gFace=smoothstep(-.03,.14,dot(nn,uSun)); float nearG=1.-smoothstep(30.,110.,dist),fd=(1.-smoothstep(1.8,5.5,fpx))*(1.-nearG*.8); const float E2=30.; float cv=(hillH(p+vec2(E2,0.))+hillH(p-vec2(E2,0.))+hillH(p+vec2(0.,E2))+hillH(p-vec2(0.,E2)))*.25-gi.x; float gu=clamp(.5-cv*.07,0.,1.);
    col=fo*mix(.80,(.46+.62*cn.z)*(.84+.30*cn.w),fd)*mix(.42,1.22,gu)*(.84+.32*n2(p*.021)); col=mix(col,col*vec3(1.16,1.05,.80),smoothstep(.72,.95,cn.w)*fd*(lw.x+lw.y)); col*=mix(1.,.38+1.05*cn.z*(.75+.5*cn.w),(1.-gFace)*fd); // 背光時沒有太陽分明暗，改用樹冠之間的遮蔽撐出樹林的樣子。葉叢：樹冠裡再碎成一團一團，遠了就淡掉
    float lf=1.-smoothstep(.25,1.1,fpx); vec2 lp=p; float l1=n2(lp*.62),l2=n2(lp*1.55+7.),l3=n2(lp*3.7+3.); float lv=l1*.5+l2*.32+l3*.18; col*=mix(1.,.56+.88*smoothstep(.22,.80,lv),max(lf,.45*fd)); vec3 ln=vec3(n2(lp*.62+31.)-.5+(n2(lp*1.55+17.)-.5)*.9,0.,n2(lp*.62+57.)-.5+(n2(lp*1.55+43.)-.5)*.9);
    gCr=mix(.62,smoothstep(.18,.80,cn.z+(lv-.5)*1.1-.10),fd); gN=normalize(nn+vec3(cn.x,0.,cn.y)*.62*fd+ln*1.25*lf); gAO=mix(1.,.45+.55*cn.z,fd);
    float gr=smoothstep(.55,.9,1.-nn.y); col=mix(col,vec3(.20,.18,.15),gr*.25); gRough=1.; col=mix(col,grassTone(lw)*(.6+.8*n),nearG*.8); }
  // 腳印裡是翻出來的濕泥
  col=mix(col,mix(mud*1.25,dry*.62,.22+.35*nf)*(.50+.62*nf+.35*n2(p*3.7+3.)),clamp(pr.y*1.2+smoothstep(-.02,-.25,pr.x),0.,1.)*(gKind<4.5?1.:.4)); if(pr.y>.1||pr.x<-.05){ gRough=mix(gRough,.42+.30*nf,.8*(1.-frz)); }
  { // 擠出來的泥圈：一塊塊翻起的田土，底下吸飽水發灰，上緣開始乾；背光面靠水面反上來的天光
    float rk=smoothstep(-.02,-.13,pr.x)*(1.-smoothstep(38.,75.,dist))*(gKind<4.5?1.:0.); if(rk>.01){ float f2=1.-smoothstep(.05,.16,fpx),f3=1.-smoothstep(.018,.06,fpx); vec2 rp=p+vec2(.55,-.75)*pr.x+(vec2(n2(p*3.1),n2(p*3.1+7.))-.5)*.22+(vec2(n2(p*13.),n2(p*13.+7.))-.5)*.05; vec4 c1=canopy(rp,.66),c2=canopy(rp+3.1,.25),c3=canopy(rp+7.7,.09); float g5=n2(p*27.)*.6+n2(p*61.)*.4,up3=smoothstep(.06,.62,-pr.x+(c1.w-.5)*.30+(c2.w-.5)*.16);
      vec3 cl=mix(vec3(.050,.040,.029),vec3(.150,.110,.070),up3)*mix(1.,.50+.62*c1.z,.8)*mix(1.,.62+.50*c2.z,f2*.85)*mix(1.,.72+.40*c3.z,f3)*mix(.80,1.22,c2.w)*mix(1.,.72+.56*g5,f3); col=mix(col,cl,rk*.92*(1.-.6*frz)); gN=normalize(gN+(vec3(c1.x,0.,c1.y)*.50+vec3(c2.x,0.,c2.y)*.46*f2+vec3(c3.x,0.,c3.y)*.30*f3)*rk); gRough=mix(gRough,mix(.34+.30*c2.w,.90,up3),rk*(1.-frz)); gWet=max(gWet,.5*(1.-up3)*rk); gAO=mix(gAO,(.62+.45*c1.z)*(1.+.45*smoothstep(.25,-.15,dot(nn,uSun))),rk); } }
  // 雪與霜：先在凸起與草尖，再蓋滿；腳印裡是髒的
  float sn=s0.z; float up=nn.y; float cov=smoothstep(.0,.30,sn*1.45-.42+(nf-.5)*.75+(up-.9)*1.2+(gKind>.5&&gKind<1.5?.12:0.)-(gKind<.5?.10:0.)); if(gKind<4.5) cov=max(cov,smoothstep(.12,.50,sn)*.97*smoothstep(60.,200.,dist)); cov*=smoothstep(.0,.06,sn); cov*=1.-clamp(pr.y*1.1,0.,.92)*step(pr.z,40.); { float br=n2(p*1.9+5.)*.50+n2(p*7.1)*.28+n2(p*21.)*.22; cov*=1.-gRut*.90*smoothstep(.34,.60,br)*(1.-smoothstep(60.,160.,dist)*.5); cov*=1.-.85*gSt; } if(gKind>4.5) cov*=.10+.84*gCr; if(gKind>3.5&&gKind<4.5) cov*=.2;
  if(cov>.02&&gKind<4.5&&dist<240.){ vec3 dr=driftAt(p); float fd=1.-smoothstep(90.,240.,dist); gN=normalize(mix(gN,vec3(gN.x*.35+dr.y*fd,1.,gN.z*.35+dr.z*fd),cov*.85)); cov*=mix(1.,smoothstep(.18,.42,dr.x+sn*.35),.5); } vec3 sno=mix(vec3(.80,.84,.90),vec3(.90,.92,.95),n); if(gKind<4.5) sno*=1.+.30*smoothstep(90.,240.,dist); /* 遠處不畫風吹的雪脊，少掉的迎光面補回來 */
  if(cov>.05&&dist<36.&&gKind<4.5){ // 近看要有雪粒：細碎的起伏、踩硬的灰面、偶爾一點閃光
    float fg=1.-smoothstep(10.,36.,dist),o1=1.-smoothstep(.16,.50,fpx*17.),o2=1.-smoothstep(.16,.50,fpx*43.),o3=1.-smoothstep(.16,.50,fpx*97.),a1=mix(.5,n2(p*17.),o1),a2=mix(.5,n2(p*43.+9.),o2),a3=mix(.5,n2(p*97.+3.),o3); gN=normalize(gN+vec3((n2(p*17.+31.)-.5)*.34*o1+(n2(p*43.+3.)-.5)*.40*o2+(n2(p*97.+41.)-.5)*.26*o3,0.,(a1-.5)*.34+(a2-.5)*.40+(a3-.5)*.26)*.68*fg*cov); sno*=mix(1.,.80+.30*(a1*.34+a2*.38+a3*.28)-.10*gRut,fg); vec2 ic=floor(p*74.),h=hash22(ic); vec3 V=normalize(uCam-vWP); gSp=step(.975,h.x)*pow(max(sin(h.y*6.283+dot(V,vec3(23.,17.,31.))),0.),10.)*(1.-smoothstep(.25,.75,fpx*74.))*cov; }
  col=mix(col,sno,cov); gRough=mix(gRough,.55,cov); col=mix(col,vec3(.55,.60,.66),frz*.18*(1.-cov)); gSnow=0.; }
`,c2=`
// 陣風帶：一塊一塊順風掃過稻田，近處的葉片和遠處的地面讀同一份，風紋才接得起來
float gustAt(vec2 p){ return smoothstep(.40,.70,n2((p-uGust)*.026)*.70+n2((p-uGust*.72+41.)*.071)*.34); }
float gustLit(vec2 p){ return mix(1.,mix(.80,1.30,gustAt(p)),smoothstep(.6,3.,uWind.z)); }
// 每塊田的主人、插秧日期、肥料都不同：h 是那塊田的亂數
vec3 padVar(float h){ return fract(h*vec3(7.13,13.7,23.1)+vec3(.13,.57,.31)); }
vec3 riceTone(vec4 w,float gold,vec2 p,float h){ vec3 v=padVar(h); float m=n2(p*.07)*.6+n2(p*.23+7.)*.4; vec3 g=vec3(.150,.262,.058)*w.x+vec3(.070,.158,.030)*w.y+vec3(.335,.235,.062)*w.z+vec3(.36,.285,.165)*w.w; g*=mix(vec3(1.),mix(vec3(.80,.94,1.10),vec3(1.42,1.14,.78),v.y),.75*(w.x+w.y)); vec3 y=mix(vec3(.30,.27,.060),vec3(.47,.315,.080),smoothstep(.05,.6,v.x)); return mix(g,y,gold*w.z*.8)*(.66+.68*m)*mix(.86,1.12,v.z); }
vec3 grassTone(vec4 w){ return vec3(.112,.198,.050)*w.x+vec3(.070,.152,.034)*w.y+vec3(.30,.235,.085)*w.z+vec3(.21,.19,.13)*w.w; }
// 樹冠層：回傳（指向冠緣的方向、冠頂高度、每棵的亂數）
vec4 canopy(vec2 p,float s){ p/=s; p+=(vec2(n2(p*2.1),n2(p*2.1+9.))-.5)*.42; vec2 ic=floor(p),bo=vec2(0.); float bd=9.,bh=0.; for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 g=ic+vec2(i,j),h=hash22(g),o=p-(g+.5+(h-.5)*.9); float r=.56+.36*fract(h.x*7.3+h.y*3.1),d=length(o)/r; if(d<bd){ bd=d; bo=o/r; bh=fract(h.x*13.7+h.y*5.9); } } return vec4(bo,1.-min(bd*bd,1.),bh); }
// 山溝侵蝕紋：q=(沿山走向的距離, 高度)
float gully(vec2 q){ q.x+=(n2(q*vec2(.0022,.0030))-.5)*320.+(n2(q*vec2(.009,.011)+5.)-.5)*60.; float f=0.,a=.62; vec2 k=vec2(1./260.,1./1500.); for(int i=0;i<4;i++){ float r=abs(n2(q*k+float(i)*7.1)*2.-1.); f+=a*sqrt(r); a*=.42; k*=vec2(2.3,2.6); } return f; }
vec3 forestTone(vec4 w,vec2 p){ float v=n2(p*.045),v2=n2(p*.19+4.); vec3 s=mix(vec3(.072,.135,.046),vec3(.112,.172,.058),v*.6+v2*.4),u=mix(vec3(.032,.080,.028),vec3(.052,.106,.034),v*.6+v2*.4),a=mix(mix(vec3(.13,.13,.038),vec3(.33,.17,.045),smoothstep(.4,.75,v2)),vec3(.09,.12,.035),smoothstep(.55,.8,v)),n=mix(vec3(.10,.105,.095),vec3(.17,.16,.15),v2); return s*w.x+u*w.y+a*w.z+n*w.w; }
`,l2=class{constructor(e,t){this.levels=[];let n=t.gridN,r=[o2(n,!1),o2(n,!0)];this.mat=e2({roughness:.95,metalness:0},{key:`ground`,vertSeason:!0,noSnow:!0,vpars:`uniform vec4 uLv; varying float vDst;`,vnormal:`vec2 wxz=position.xz*uLv.x+uLv.yz; { vec2 g=position.xz; vec2 m=smoothstep(.72,.96,abs(g)/${n}.); float k=max(m.x,m.y); vec2 od=mod(g,2.); wxz-=od*uLv.x*k*uLv.w; } gNoCarve=1.; vec4 gv=groundInfo(wxz); float gy=gv.x-printAt(wxz).x; if(uLv.x<1.1&&gv.y<1.5){ vec2 qv=toUV(wxz); int rv=rowOf(qv.y); float wv0=texelFetch(tPad,ivec2(colOf(rv,qv.x),rv),0).x; gy-=.05*smoothstep(.12,.05,gv.x-gv.w-wv0)*smoothstep(.01,.03,wv0)*smoothstep(.25,.19,wv0); } /* 水線附近的網格壓低一點：岸線改由水面著色器逐像素決定，才不會是 25 公分一段的折線 */ { vec2 ag=abs(position.xz); if(uLv.x>${t.gridS*1.01}&&max(ag.x,ag.y)<${n/2}.+.5) gy-=.10*uLv.x; } vec3 objectNormal=vec3(0.,1.,0.);`,vert:`vec3 transformed=vec3(wxz.x,gy,wxz.y);`,fpars:c2+s2,color:`gNoCarve=1.; if(plainCanal(vWP.xz)) discard; float dst=distance(vWP,uCam); { vec3 c=diffuseColor.rgb; groundShade(c,vWP.xz,dst); diffuseColor.rgb=c; }`,normal:`normal=normalize((viewMatrix*vec4(gN,0.)).xyz);`,lit:`reflectedLight.directDiffuse*=gFace; reflectedLight.directSpecular*=gFace; reflectedLight.directSpecular+=reflectedLight.directDiffuse*gSp*7.;`});let i=this.mat,a=e=>{let t=i.clone();return t.onBeforeCompile=(e,n)=>{i.onBeforeCompile(e,n),e.uniforms.uLv=t.userData.lv},t.customProgramCacheKey=()=>`ground`+n,t.userData={lv:{value:new ir}},t};for(let n=0;n<8;n++){let i=new xs(r[+!!n],a(n));i.frustumCulled=!1,i.receiveShadow=!0,i.castShadow=n<7&&n>2,i.layers.enable(1),e.add(i),this.levels.push({m:i,s:t.gridS*2**n})}this.n=n}update(e){for(let{m:t,s:n}of this.levels){let r=n*2;t.material.userData.lv.value.set(n,Math.round(e.position.x/r)*r,Math.round(e.position.z/r)*r,t===this.levels[this.levels.length-1].m?0:1)}}},u2=class{constructor(e,t){this.rt=new or(4,4,{type:g,generateMipmaps:!0,minFilter:c}),this.cam=new fd,this.cam.layers.set(1),this.y=12,this.tm={value:new lr},this.scale=t.reflect;let n=[],r=[],i=[],a=(e,t,a,o,s,c,l,u,d)=>{let f=n.length/3;for(let i=0;i<=c;i++)for(let f=0;f<=s;f++){let p=e+(t-e)*f/s,m=a+(o-a)*i/c,[h,g]=l0(p,m);n.push(h,u(p,m),g),r.push(l,d)}for(let e=0;e<c;e++)for(let t=0;t<s;t++){let n=f+e*(s+1)+t;i.push(n,n+s+1,n+1,n+1,n+s+1,n+s+2)}};for(let e=0;e<t0;e++)for(let t=0;t<72;t++)a(v0(e,t)+h0(t)-.3,v0(e,t+1)-h0(t+1)+.3,e0[e][0]+e0[e][1]-.45,e0[e+1][0]-e0[e+1][1]+.45,2,6,e*72+t,()=>y0(e,t),0);for(let e of iv)a(E1.u0,E1.u1,e.v-1.2,e.v+1.2,144,1,0,t=>u0(t,e0[e.i][0])-.42,1);let o=new vo;o.setAttribute(`position`,new L(n,3)),o.setAttribute(`aPad`,new L(r,2)),o.setIndex(i),this.mat=new eu({transparent:!0,depthWrite:!0,uniforms:Object.assign({tRef:{value:this.rt.texture},uTM:this.tm,uSunC:{value:new yi(1,.8,.55)}},G,t2),premultipliedAlpha:!0,blending:5,blendSrc:201,blendDst:205,vertexShader:`attribute vec2 aPad; varying vec3 vWP; varying vec4 vR; varying vec4 vPd; varying float vK; varying float vLz; uniform mat4 uTM; ${yy}
void main(){ vec3 p=position; vLz=lay(int(aPad.x+.5)/COLS,int(aPad.x+.5)%COLS).z; vPd=texelFetch(tPad,ivec2(int(aPad.x+.5)%COLS,int(aPad.x+.5)/COLS),0); vK=aPad.y; if(vK<.5) p.y+=vPd.x; vWP=p; vR=uTM*vec4(p.x,p.y,p.z,1.); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`precision highp float; varying vec3 vWP; varying vec4 vR; varying vec4 vPd; varying float vK; varying float vLz; uniform sampler2D tRef,tMS; uniform mat4 uMSm; ${yy}
${c2}
${n2}
// 機甲擋住太陽的程度：離得越遠，影子邊緣越糊
${wy}
float mechShade(vec3 p){ vec3 h=(uMSm*vec4(p,1.)).xyz; vec2 u=h.xy*.5+.5; if(min(u.x,u.y)<.01||max(u.x,u.y)>.99) return 0.; float d=h.z*199.5; float l=log2(max(d*.045,1.)); return textureLod(tMS,u,l).r*smoothstep(-14.,4.,d); }
vec2 wv(vec2 p,float a,float f,float sp){ return (n4(p*f+vec2(uTime*sp,uTime*sp*.7)).xy+n4(p*f*1.7-vec2(uTime*sp*.8,-uTime*sp*.6)).zw-1.)*a; }
// 重腳踩冰：放射裂紋約 0.3 秒內竄出去，近處再碎成環狀
float iceHit(vec2 p){ float k=0.; for(int i=0;i<uNP;i++){ vec2 q=p-uPr[i].xy; float r=length(q); if(r>38.) continue; vec2 sd=floor(uPr[i].xy); float go=1.-exp(-uPr2[i].x*7.),an=atan(q.y,q.x)/6.28318+.5;
  for(int j=0;j<2;j++){ float N=j==0?13.:31.,s=an*N,id=floor(s); vec2 h=hash22(vec2(id+sd.y,float(j)*7.+sd.x)); float st=j==0?3.1:1.9,u=r/st,iu=floor(u); float z=mix(hash22(vec2(id*3.+iu,sd.x+float(j))).x,hash22(vec2(id*3.+iu+1.,sd.x+float(j))).x,u-iu); float cw=r*6.28318/N; float ln=abs(s-id-.5-(h.y-.5)*.45-(z-.5)*min(.5,1.5/cw))*cw; float len=(j==0?16.+22.*h.x:8.+12.*h.x)*go; float wd=(j==0?.075:.04)*(1.-r/max(len,.1))+.012; k=max(k,(1.-smoothstep(wd*.4,wd,ln))*step(r,len)*(j==0?1.:.75)); }
  float N=13.,id=floor(an*N),am=((id+.5)/N-.5)*6.28318,ch=dot(q,vec2(cos(am),sin(am))); for(int c=0;c<3;c++){ vec2 h=hash22(vec2(id+sd.x,float(c)*5.+sd.y)); float R=8.5+float(c)*4.6+3.*h.x; if(h.y>.30+.22*float(c)) k=max(k,(1.-smoothstep(.015,.05,abs(ch-R)))*step(R,24.*go)*.8); }
  } return k; }
// 冰晶：每顆種子往六向長出羽狀的針，越冷伸得越遠，最後連成一片
float crystal(vec2 p){ vec2 c=p*.62,i0=floor(c); float b=9.; for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 g=i0+vec2(i,j),h=hash22(g),d=c-g-h; float r=length(d),a=atan(d.y,d.x)+h.x*6.28; float s=abs(fract(a*.95493)-.5)*2.; s=1.-s; float ne=n2(vec2(a*9.+h.y*50.,r*2.5)); float br=abs(fract(r*7.+s*1.4)-.5)*2.; b=min(b,r*(.58+.85*sqrt(s))+(ne-.5)*.26+br*.07*(1.-s)+h.y*.22); } return b; }
// 冰裂：回傳離裂縫多遠（公尺）。邊緣抖動一點，線有粗有細、會中斷
float crackAt(vec2 p,float f,float k){ vec2 c=p*f+(n4(p*f*8.2+k).xy-.5)*.07,i0=floor(c); float d1=9.,d2=9.; for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 gg=i0+vec2(i,j); float d=length(gg+hash22(gg+k)-c); if(d<d1){d2=d1;d1=d;} else d2=min(d2,d); } return (d2-d1)/f; }
// 冰裡的氣泡：水草呼出來、凍在半路的一串串白點
float bubbles(vec2 p,float f){ vec2 c=p*f,i=floor(c),h=hash22(i),q=c-i-.25-.5*h; float R=.05+.17*fract(h.x*7.7+h.y*3.1)*fract(h.y*9.3),d=length(q); return smoothstep(R,R*.72,d)*(.45+.55*smoothstep(R*.35,R*.9,d))*step(.52,n2(p*1.3+f)); }
void main(){ vec2 p=vWP.xz; float dist=distance(vWP,uCam); vec3 pr=printAt(p); float g=groundH(p)-pr.x; float wy=vWP.y; if(pr.y>.05&&vK<.5) wy=min(wy,mix(wy,g+pr.z*.10,pr.y*step(.3,pr.x))); float depth=wy-g; if(vK<.5&&dist<60.){ float nk=(1.-smoothstep(25.,60.,dist))*(1.-smoothstep(.03,.13,depth)); depth-=(n2(p*2.9)*.022+n2(p*8.7)*.016+n2(p*27.)*.007)*nk; } if(depth<.002) discard;
  vec4 s0=texture(tS0,guv(jig(p))),s3=texture(tS3,guv(jig(p))),w=seasonAt(p); float ov=overAt(p); float ice=s0.y*.255; vec3 V=normalize(uCam-vWP);
  float wind=clamp(uWind.z*.045+.10,0.,1.6); float gust=smoothstep(.35,.75,n2((p-uGust)*.03)); float fade=1./(1.+dist*.012);
  float paw=smoothstep(.42,.70,n2((p-uGust*.9)*.045)*.65+n2((p-uGust*.9)*.13+9.)*.38)*clamp(uWind.z*.22,0.,1.); vec2 nn=wv(p,.026*wind*(.3+gust),1.3,.9)+wv(p,.040*wind*gust,.42,.5)+wv(p,.012+.030*paw,5.,1.7)*fade+wv(p,.034*paw,11.,2.6)*fade*fade; vec3 rg=rings(p,11.5,2.5,9.); { float ch=min(length(rg.xy)*1.1,1.)*smoothstep(260.,60.,dist); nn-=rg.xy*.24*smoothstep(260.,60.,dist)*step(dist,420.); nn+=wv(p,.26*ch,1.9,1.3)*fade+wv(p,.22*ch,5.3,2.1)*fade*fade; } /* 大波背上要騎著碎波，不然只是一條條抹開的寬帶 */ if(dist<150.) nn-=seis(p)*.9*smoothstep(150.,30.,dist);
  vec2 fq=p-uFarm.xz; float fr=length(fq),wkF=0.; if(fr<11.){ for(int i=0;i<10;i++){ float t=uWk[i].z; if(t<0.||t>3.4) continue; vec2 k=p-uWk[i].xy; float r=length(k)+.01,e=(r-.12-.86*t)/(.10+.20*t); float env=exp(-e*e)*exp(-t*1.05)*uWk[i].w; nn-=k/r*sin((r-.86*t)*30./(1.+.75*t))*env*.42; wkF+=env*smoothstep(.55,.05,t); } } // 農夫涉水：每一步留下一圈往外走的漣漪
  float rain=ov*w.y; if(rain>.05&&dist<70.){ for(int k=0;k<2;k++){ vec2 c=p*(1.7+float(k)),ic=floor(c); vec2 h=hash22(ic+floor(uTime*3.+hash22(ic).x*7.)*13.); vec2 d=fract(c)-.2-h*.6; float r=length(d),t=fract(uTime*3.+hash22(ic).x*7.); nn+=d/(r+.01)*sin((r-t*.45)*55.)*.22*exp(-pow((r-t*.45)*16.,2.))*(1.-t)*rain; } }
  if(vK>.5){ nn+=wv(vec2(toUV(p).x*1.+uTime*1.8,p.y*2.6),.10,1.1,.3); }
  // 結冰：從田埂與低處先結，裂紋往前爬
  float ed=smoothstep(.0,.22,depth); float gi=clamp(ice/max(.012,(vK>.5?.2:vPd.x)*.8),0.,1.); if(vK>.5) gi=smoothstep(.35,1.,s3.y); float cy=dist<130.&&gi>.001&&gi<.999?mix(crystal(p),fbm2(p*.5),smoothstep(70.,130.,dist)):fbm2(p*.5); float gr=gi*1.55+(1.-ed)*.30*smoothstep(0.,.12,gi)+(fbm2(p*.13)-.5)*.5*(1.-gi)-.02; float ic=gi<.999?smoothstep(.0,.05+dist*.0012,gr-cy):1.; float rimI=gi<.999?exp(-abs(gr-cy-.03)*26.)*step(.01,gi)*(1.-gi):0.; float th=smoothstep(.25,1.,gi);
  float cr=0.; if(ic>.01&&dist<220.){ vec2 c=p*.28+(n4(p*2.3).xy-.5)*.05,i0=floor(c); float d1=9.,d2=9.; for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 gg=i0+vec2(i,j); float d=length(gg+hash22(gg)-c); if(d<d1){d2=d1;d1=d;} else d2=min(d2,d); } cr=(1.-smoothstep(.003,.016,d2-d1))*smoothstep(220.,60.,dist)*(.4+.6*n2(p*.7)); if(dist<170.){ float hk=iceHit(p); cr=max(cr,hk*1.5); nn+=hk*.12*(n4(p*3.).xy-.5); } }
  vec3 dr=ic>.01?driftAt(p*1.15+40.):vec3(0.); float fw=smoothstep(70.,260.,dist); dr.x=mix(dr.x,.50+(n2(p*.019+3.)*.5+n2(p*.052)*.32+n2(p*.15)*.18-.5)*.62,fw); dr.yz*=1.-fw; float fpw=max(length(dFdx(p)),length(dFdy(p)));
#define OCT(f) (1.-smoothstep(.16,.50,fpw*(f)))
  float ngr=1.-smoothstep(16.,75.,dist); float gra=((n2(p*6.)-.5)*.09*OCT(6.)+(n2(p*19.)-.5)*.09*OCT(19.)+(n2(p*51.)-.5)*.07*OCT(51.))*ngr; float sc=ic*smoothstep(.49-.15*fw+.012*ngr,.60+min(dist*.0006,.16)+.03*fw-.010*ngr,gra+dr.x*.92+s0.z*.16-.07+(n2(p*.017+5.)-.5)*.34+(n2(p*.045)-.5)*.12)*smoothstep(.12,.5,s0.z)*(1.-clamp(pr.y*1.4,0.,1.)); nn*=1.-ic*.96; nn+=(n4(p*1.9).xy-.5)*.018*ic; nn-=dr.yz*sc*.9; vec3 N=normalize(vec3(-nn.x,1.,-nn.y)); float cs=max(dot(N,V),.02); float F=.021+.979*pow(1.-cs,5.); F=mix(F,.05+.80*pow(1.-cs,4.),ic)*(1.-sc*.93);
  vec2 uv=vR.xy/vR.w; vec2 off=N.xz*vec2(.42,1.15)*(.25+.75*smoothstep(0.,30.,dist))*.35; uv+=off; uv.y+=0.; float pol=smoothstep(.38,.66,n2(p*.31+4.)*.6+n2(p*1.1)*.4); float lod=mix(wind*.4,mix(2.3,.55,pol),ic); vec3 R=reflect(-V,N); R.y=abs(R.y); vec3 rc=vec3(0.); { float sm=(.0035+.012*wind*gust+.020*paw)*(1.-ic)*smoothstep(1.,14.,dist),ws=0.; float jt=(n2(p*23.)-.5)*.7; for(int i=-2;i<=2;i++){ float k=float(i)+jt,ww=exp(-k*k*.32); rc+=textureLod(tRef,clamp(uv+vec2(0.,k*sm),.002,.998),lod+paw*1.2*(1.-ic)).rgb*ww; ws+=ww; } rc/=ws; } // 水波把倒影上下拉長，陣風吹皺的地方更散
  float turb=clamp(vPd.z*.9+pr.y*.6+rain*.4,0.,1.); vec3 L0=sunTint(w)*cloudShade(p)*(1.-.94*mechShade(vWP))*mix(.12,1.,nearSh(vWP)); vec3 amb=ambTint(w)*vec3(.42,.50,.58); vec3 mud=mix(vec3(.055,.048,.030),vec3(.20,.145,.085),turb); vec3 body=mud*(L0*vec3(1.6,1.2,.85)*max(uSun.y,.1)*2.2+amb*1.35);
  float ab=1.-exp(-depth*(vK>.5?3.2:mix(4.2,15.,turb))); 
  float h=max(dot(normalize(V+uSun),N),0.); vec3 sp=L0*vec3(1.,.72,.42)*((pow(h,900.)*26.+pow(h,120.)*.8)*(1.-ic*.8)+ic*(1.-sc)*(pow(h,46.)*.42+pow(h,420.)*3.*pol));
  float foam=smoothstep(.16,.5,abs(rg.z))*step(dist,300.)*.35*n2(p*3.)+min(wkF,1.)*.55*smoothstep(.45,.75,n2(p*19.)*.6+n2(p*43.)*.4);
  vec3 col=rc*F+body*ab*(1.-F)+sp+foam*(L0*.35+amb); float a=F+(1.-F)*ab;
  float milk=smoothstep(.46,.78,fbm2(p*.42+9.)*.7+n2(p*2.7)*.3)*mix(1.,.45,pol); vec3 iceC=mix(vec3(.030,.056,.066),vec3(.105,.205,.250),th*(.35+.65*n2(p*.9+3.))); iceC=mix(iceC,vec3(.42,.53,.60),milk*.50*th);
  if(ic>.01&&dist<75.){ // 冰有厚度：往下看的視線偏一點再取樣，裂面、氣泡就沉在冰裡
    float nf=1.-smoothstep(28.,75.,dist); vec2 pv=-V.xz/max(V.y,.22); float dp=min(depth,.09); float wn=n2(p*1.9+11.); vec2 pb=p+pv*dp*.55;
    float c1=crackAt(p,.28,0.),c2=crackAt(pb,.28,0.),c3=crackAt(p,.95,5.); float brk=smoothstep(.30,.55,n2(p*.8+21.)); 
    float plane=smoothstep(.16,.0,c1)*.34+smoothstep(.10,.0,c2)*.42; float hair=(1.-smoothstep(.003,max(.012,fpw*1.6),c3))*brk*.55*min(1.,.012/max(fpw*1.1,1e-4)); float bub=max(bubbles(pb,5.)*OCT(26.),bubbles(p+pv*dp*.9+3.7,9.)*.7*OCT(46.));
    iceC=mix(iceC,vec3(.30,.47,.55),clamp(plane*(.4+.9*wn),0.,1.)*nf*th); iceC=mix(iceC,vec3(.74,.83,.88),clamp(hair+bub*.62*smoothstep(26.,9.,dist),0.,1.)*nf*th);
    float fro=smoothstep(.55,.80,n2(p*3.1)*.45+mix(.5,n2(p*9.7),OCT(9.7))*.30+mix(.5,n2(p*31.),OCT(31.))*.25+(1.-pol)*.22); iceC=mix(iceC,vec3(.62,.72,.79),fro*.42*nf*th); }
  iceC=mix(iceC,vec3(.47,.545,.60),.60*fw*th); iceC=mix(iceC,vec3(.70,.80,.86),clamp(cr*.85+rimI*.8,0.,1.)); float nl=max(dot(N,uSun),0.); vec3 iL=L0*vec3(1.5,1.15,.85)*(max(uSun.y,.1)*1.6+nl*1.1)+amb*1.45; iceC=mix(iceC,vec3(.74,.715,.79),sc); /* 和地上的雪同一個亮度 */ vec3 icF=rc*F*1.05+iceC*iL*(1.-F)+sp; col=mix(col,icF,ic); a=mix(a,mix(.62,.98,max(th,sc)),ic); col+=rimI*(1.-ic)*vec3(.5,.6,.68)*iL*.5; a=max(a,rimI*.5);
  if(vK<.5){ vec4 s1=texture(tS1,guv(jig(p))); float cov=smoothstep(.38,.80,s1.x*1.109)*smoothstep(.2,.6,s1.z)*(1.-pr.y)*(1.-ic); float fc=max(smoothstep(90.,280.,dist),smoothstep(35.,120.,dist)*smoothstep(.18,.5,V.y)); col*=1.-cov*mix(.35,.74,smoothstep(2.,14.,dist))*(1.-fc); a=mix(a,mix(max(a,.80),a*.12,fc),cov); float mt=cov*smoothstep(0.,.25,fc)*(1.-smoothstep(.85,1.,fc))*smoothstep(.55,.97,depth/max(vPd.x,.01)); if(mt>.01) col=mix(col,riceTone(lagW(p),s1.y,p,vLz)*gustLit(p)*(L0*vec3(1.5,1.2,.85)*max(uSun.y,.1)*1.5+amb*.9),mt*.85); /* 中距離退場的途中往稻色過渡，不然稻叢間會露出灰紫的天色 */ } if(vK<.5&&dist>170.&&ic<.98){ /* 俯瞰的遠處：稀疏的稻株平均成一層稻色，蓋在映著天的水上 */ float top=smoothstep(.20,.42,V.y)*smoothstep(170.,290.,dist); if(top>.01){ vec4 s1=texture(tS1,guv(jig(p))),lw=lagW(p); float h1=s1.x*1.109,yv=smoothstep(.04,.40,h1)*(1.-smoothstep(.38,.80,h1)*.6)*smoothstep(.2,.6,s1.z)*(1.-pr.y)*(1.-ic)*(1.-smoothstep(.35,.8,lw.w)*.7)*top*.80*smoothstep(.55,.97,depth/max(vPd.x,.01)); vec3 rt=riceTone(lw,s1.y,p,vLz)*gustLit(p); col=mix(col,rt*(L0*vec3(1.5,1.2,.85)*max(uSun.y,.1)*3.2+amb*1.7),yv); a=mix(a,1.,yv); } } if(vK<.5&&dist<40.&&w.x+w.y>.05&&ic<.5){ /* 浮萍：貼著田埂聚成一片片 */ vec2 c=(p+nn*.03)*88.,i0=floor(c); float dn=smoothstep(.80,.30,depth/max(vPd.x,.03))*smoothstep(.50,.64,n2(p*.9+27.)*.56+n2(p*3.7)*.28+n2(p*11.)*.16)*smoothstep(.20,.13,vPd.x)*(1.-.8*rain)*(1.-smoothstep(14.,40.,dist)); if(dn>.01){ float d1=9.,id=0.; for(int j=0;j<=1;j++)for(int i=0;i<=1;i++){ vec2 g=i0+vec2(i,j)-step(fract(c),vec2(.5)),h=hash22(g); float d=length(g+.5+(h-.5)*.7-c)/(.30+.26*h.y); if(h.x<dn*1.6&&d<d1){ d1=d; id=h.y; } } float lf=mix(dn*.62,1.-smoothstep(.80,1.10,d1),1.-smoothstep(.25,.9,fpw*88.)); vec3 dc=mix(vec3(.055,.105,.020),vec3(.125,.175,.040),id)*(1.12-.35*min(d1,1.)); col=mix(col,dc*(L0*mix(.45,1.,smoothstep(.25,.75,depth/max(vPd.x,.03)))*1.55*max(uSun.y+.12,.1)*2.1+amb*1.2),lf*(1.-ic)); a=mix(a,1.,lf*(1.-ic)); } } float sh=smoothstep(.0,.045,depth); col*=mix(sh,1.,ic); a*=mix(sh,1.,ic); col+=uFlash*vec3(.10,.12,.15)*a; gl_FragColor=vec4(col,clamp(a,0.,1.)); }`}),this.mesh=new xs(o,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,e.add(this.mesh)}size(e,t){let n=this.scale*(this.k||1);this.rt.setSize(Math.max(2,e*n|0),Math.max(2,t*n|0))}render(e,t,n,r){this.y+=(r-this.y)*1;let i=this.y,a=this.cam;n.updateMatrixWorld();let o=n.matrixWorld.elements,s=new I(o[12],2*i-o[13],o[14]),c=new I(-o[8],o[9],-o[10]);a.position.copy(s),a.up.set(o[4],-o[5],o[6]),a.lookAt(s.clone().add(c)),a.updateMatrixWorld(),a.near=n.near,a.far=n.far,a.projectionMatrix.copy(n.projectionMatrix),this.tm.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse);let l=new So(new I(0,1,0),-(i-.25)).applyMatrix4(a.matrixWorldInverse),u=new ir(l.normal.x,l.normal.y,l.normal.z,l.constant),d=a.projectionMatrix,f=new ir((Math.sign(u.x)+d.elements[8])/d.elements[0],(Math.sign(u.y)+d.elements[9])/d.elements[5],-1,(1+d.elements[10])/d.elements[14]);u.multiplyScalar(2/u.dot(f)),d.elements[2]=u.x,d.elements[6]=u.y,d.elements[10]=u.z+1,d.elements[14]=u.w,a.projectionMatrixInverse.copy(d).invert();let p=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1,e.setRenderTarget(this.rt),e.clear(),e.render(t,a),e.setRenderTarget(null),e.shadowMap.autoUpdate=p}},d2=`attribute vec2 aHill; attribute vec4 aBl; attribute vec2 aTile; uniform vec4 uLod; centroid varying vec4 vRice; centroid varying vec3 vRC; varying vec3 vEar; ${c2}
void riceV(out vec3 P,out vec3 N){ vec2 q=aTile+aHill; P=vec3(0.,-999.,0.); N=vec3(0.,1.,0.); vRice=vec4(0.); vRC=vec3(0.); vEar=vec3(0.); if(q.x<${E1.u0+1}.||q.x>${E1.u1-1}.||q.y<${n0-1}.||q.y>${r0+1}.) return;
  vec2 xz=toXZ(q); vec2 hh=hash22(floor(q*7.)+.5); float dist=distance(xz,uCam.xz); float band=.84+.32*hh.x; if(dist>uLod.y*band||dist<uLod.x*(.84+.32*hh.x)) return;
  int r=rowOf(q.y),c=colOf(r,q.x); vec4 l=lay(r,c); float mg=min(min(q.x-l.x-edgeHW(c),l.w-q.x-edgeHW(c+1)),min(q.y-SEP[r].x-SEP[r].y,SEP[r+1].x-SEP[r+1].y-q.y)); vec2 g=guv(jig(xz)); vec4 s1=texture(tS1,g),s0=texture(tS0,g),lw=lagW(xz); float k=floor(aBl.y),rn=fract(aBl.y),t=aBl.z; vec3 pr=vec3(0.); if(dist<260.) pr=printAt(xz);
  float gold=s1.y,health=s1.z,H,wid,lean,droop; vec3 col; float y0; float weed=0.; bool paddy=mg>.62; float stub=0.,gs=gustAt(xz),calm=smoothstep(.6,4.,uWind.z); vec3 pv=padVar(l.z); if(paddy&&uLod.w<0.) return;
  if(paddy){ if(health<.02) return; H=s1.x*1.109; float n=n2(q*.4)*.5+n2(q*.09)*.5; H*=(.84+.32*n)*mix(.86,1.10,pv.z); stub=smoothstep(.35,.8,lw.w)*step(s1.x,.4); H=mix(H,.115+.085*rn+.03*hh.y,stub); y0=l.y-pr.x; float dmg=smoothstep(.12,.5,health); H*=mix(.16,1.,dmg)*(1.-pr.y*.93); if(H<.035) return; float K0=uLod.z; float young=1.-smoothstep(.2,.7,s1.x); float keep=mix(mix(1.,.55,young),1.,stub); if(k>K0*keep&&uLod.w<2.) return; 
    wid=mix(mix(.0052,.0080,smoothstep(.25,.8,s1.x)),.0048,stub); lean=mix(.20,.42,rn)*(1.-.80*stub); droop=mix(.18,.62,gold*(1.-lw.w))+mix(.65,0.,dmg)*2.; droop*=1.-stub; col=riceTone(lw,gold,xz,l.z)*mix(1.,gustLit(xz),1.-stub); { float lf=fract(rn*7.7+hh.y*3.); col=mix(col,vec3(.150,.185,.040)*(.7+.6*lf),step(.60,lf)*.62*gold*lw.z*(1.-.5*pv.x)); col=mix(col,col*vec3(1.5,1.25,.8),step(lf,.10)*.6*(lw.x+lw.y)); col=mix(col,mix(vec3(.40,.29,.13),vec3(.25,.19,.11),lf),stub*.95); } float rk=smoothstep(.03,.30,-pr.x); if(rk>.02){ if(hh.y<rk*.62) return; H*=1.-.62*rk; lean+=.75*rk; droop+=1.1*rk; col=mix(col,vec3(.10,.078,.052),rk*.72); } }
  else { vec4 gi=groundInfo(xz); if(gi.y>=2.5) return; float pw=texelFetch(tPad,ivec2(c,r),0).x,hw=gi.x-l.y-pw; if(pw>.015&&hw<.012+.07*hh.x) return; float road=step(1.5,gi.y); if(mg>.0&&hh.y<.45) return; if(road>.5){ float s=1e3; for(int i=0;i<2;i++){ if(SEP[r+i].z>1.5) s=min(s,abs(q.y-SEP[r+i].x-(SEP[r+i].z==3.?${(-2.1).toFixed(2)}:0.))); } if(s>.28&&s<1.6||hh.y<.35) return; } weed=1.; y0=gi.x-pr.x; H=(.08+.30*hh.x*hh.x+.14*n2(xz*.6))*(1.-.5*road)*(1.-.45*lw.w)*(1.-pr.y); wid=.0058; lean=mix(.35,.85,rn); droop=.5; if(uLod.w<0.){ H=H*.60+.03; lean*=1.1; wid=.0040; if(n2(xz*1.3+9.)*.7+n2(xz*4.7+2.)*.3>.64+.16*hh.y) return; } float dn=n2(xz*2.1+3.); col=grassTone(lw)*vec3(.95,.88,.9)*(.45+.7*hh.y+.35*dn); col=mix(col,vec3(.27,.225,.10)*(.6+.6*hh.y),step(.80,fract(rn*5.3+hh.x*7.))*.75); }
  float ww=uLod.w<=0.?1.:uLod.w==1.?1.75:uLod.w==2.?5.2:15.; if(uLod.w>1.) H*=.96; float a=aBl.x+hh.x*6.28; if(stub>.5) t=min(t,uLod.w<.5?.8:.6667); vec2 d=vec2(cos(a),sin(a)); float hk=H*(.70+.38*rn); 
  // 風：陣風波沿風向掃過，加上每株自己的抖動；機甲腳步的氣流從落點往外壓
  float wv=uWind.z; vec2 bend=uWind.xy*(wv*(.004+.026*gs+.008*n2((xz-uGust*.6)*.16))+.16*gs*calm)*(1.-.9*stub)+vec2(sin(uTime*(3.1+hh.x)+hh.y*40.),cos(uTime*(2.7+hh.y)+hh.x*40.))*.018*(1.+wv*.06)*(1.-.9*stub); bend+=uWind.xy*s1.w*.9; bend+=waveAt(xz)*(.75+.5*hh.x);
  for(int i=0;i<8;i++){ float tt=uRing[i].z; if(tt<0.||tt>5.) continue; vec2 e=xz-uRing[i].xy; float rr=length(e)+.1; float fr=5.+30.*tt*exp(-tt*.16); float am=uRing[i].w*5.2*exp(-tt*.75)*exp(-pow((rr-fr)/(rr<fr?7.+tt*5.:3.2),2.))*(18./(18.+rr*.45))*smoothstep(0.,.08,tt); bend+=e/rr*am*(1.+.35*(hh.x-.5)); float bk2=uRing[i].w*.9*exp(-tt*.9)*smoothstep(fr-6.,fr-22.,rr)*(20./(20.+rr*.5)); bend+=e/rr*bk2*sin(tt*7.-rr*.12+hh.y); }
  vec2 fe=xz-uFarm.xz; float fd=length(fe); bend+=fe/(fd+.05)*smoothstep(.75,.12,fd)*1.1*step(abs(y0-uFarm.y),1.3); float bl=length(bend); bend*=1./(1.+bl*.75); bl=length(bend); 
  float cv=smoothstep(4.,34.,dist); float tt2=t*t; vec2 off=d*(mix(.018,.034,stub)*sqrt(ww)+hk*lean*(t*.45+tt2*.55)*(1.+droop*.5))+bend*hk*tt2; float up=hk*t*(1.-droop*lean*tt2*.75)*(1.-.42*min(bl*bl,1.)*t); vec2 sd=vec2(-d.y,d.x); float tw=wid*ww*(1.-pow(t,mix(1.7,6.,stub))*mix(.92,.35,stub)); 
  // 稻穗：莖直上去，最後三成彎成弓形往下垂，穗上兩排穀粒在片段著色器裡挖出來。遠的兩級只在上半截染色
  float ear=(paddy&&mod(k,3.)<.5)?smoothstep(.40,.80,gold*mix(.7,1.15,pv.x))*(1.-lw.w)*smoothstep(.45,.65,s1.x):0.; vec3 earC=mix(vec3(.40,.30,.075),vec3(.50,.315,.105),pv.x)*(.8+.4*rn);
  if(ear>.02&&uLod.w<1.5){ float t1=uLod.w<.5?.2:.3333,s=max(0.,(t-t1)/(1.-t1)),lo=min(t/t1,1.),La=(.23+.10*rn)*ear*(uLod.w<.5?1.:1.1),ph=.35+.25*hh.y,pb=1.75+.6*pv.x,X=(cos(ph)-cos(ph+pb*s))/pb,Y=(sin(ph+pb*s)-sin(ph))/pb; vec2 of2=d*(.012+hk*.20*lo*(.5+rn)+La*X)+bend*hk*(lo*.8+s*.3); float up2=hk*.94*lo*(1.-.42*min(bl*bl,1.)*lo)+La*Y; off=mix(off,of2,ear); up=mix(up,up2,ear); float ew=s>0.?.0112*smoothstep(0.,.22,s)*(1.-.50*smoothstep(.70,1.,s)):0.; tw=mix(tw,(.0026+ew)*sqrt(ww),ear); col=mix(col,s>.001?earC:col*.8,ear); vEar=vec3(aBl.w,.2+s+floor(hh.y*31.)*2.,ear); float ca=cos(s*1.1),sa=sin(s*1.1); sd=mat2(ca,sa,-sa,ca)*sd; }
  else if(ear>.02||(paddy&&uLod.w>1.5)) col=mix(col,earC,gold*lw.z*.55*smoothstep(.35,.9,t));
  if(uLod.w<1.5&&dist<30.) tw=max(tw,dist*mix(.00046,.00056,smoothstep(10.,24.,dist))); else tw=max(tw,dist*.0006*(1.-t*.7));
  if(paddy){ /* 從高處往遠看，一叢叢會變成網點：葉片收掉，稻色交給水面和地面平均鋪 */ float dy=uCam.y-y0,d3=length(vec2(dist,dy)),top=smoothstep(.20,.42,dy/d3)*smoothstep(170.,290.,d3); tw*=1.-smoothstep(hh.y*.6,hh.y*.6+.4,top); }
  P=vec3(xz.x+off.x+sd.x*aBl.w*tw,y0+up,xz.y+off.y+sd.y*aBl.w*tw); { float nk=1.-.72*cv; N=normalize(vec3((d.x*.55+sd.x*aBl.w*.25)*nk-bend.x*.8*t,1.-.45*t*lean+bl*.3,(d.y*.55+sd.y*aBl.w*.25)*nk-bend.y*.8*t)); } col=mix(col,col*vec3(1.55,1.48,1.32)+vec3(.018,.022,.012),smoothstep(.10,.75,bl)*smoothstep(.1,.7,t)); // 倒伏的葉片翻出淺色葉背
 
  // 霜雪從葉尖往下長
  float cp=n2(xz*.055)*.65+n2(xz*.21+5.)*.35-.5; float fz=max(s0.z,smoothstep(.415,.240,s0.x+cp*.075)*.9); float fr=smoothstep(1.02-fz*1.35,1.12-fz*.95,t+(hh.y-.5)*.3)*smoothstep(.02,.2,fz); if(stub>.5) fr=smoothstep(.56,.86,t+.12*rn)*.75*fz; float ao=mix(.30,1.06,smoothstep(0.,.85,t)); if(weed>.5) ao=mix(.55,1.,t); if(uLod.w>1.5) ao=mix(.72,1.,t); col*=mix(mix(.80,1.18,rn),.99,cv*.8); ao=mix(ao,mix(.62,1.03,t),cv*.7); col*=paddy&&stub<.5?mix(uLod.w>1.5?vec3(1.):vec3(.70,.58,.50),vec3(1.20,1.20,1.12),smoothstep(-.35*cv,.85,t)):vec3(mix(.72,1.18,t)); col=mix(col,vec3(.80,.87,.96),fr*.92); vRC=col; vRice=vec4(ao,t,fr,weed); }
`,f2=class{constructor(e,t){this.lods=[];let n=t.rice;[[0,n[0],6,.24,.3,9,5],[n[0],n[1],12,.24,.3,6,3],[n[1],n[2],28,.52,.6,5,1],[n[2],n[3],72,1.5,1.8,5,1],[0,Math.min(16,n[0]*.8),4,.105,.105,6,2]].forEach(([n,r,i,a,o,s,c],l)=>{if(r<=n)return;let u=function(e,t,n,r,i,a){let o=x1(a),s=[],c=[],l=[],u=Math.round(e/t),d=Math.round(e/n),f=0;for(let e=0;e<d;e++)for(let a=0;a<u;a++){let u=(a+.5)*t+(o()-.5)*t*.35,d=(e+.5)*n+(o()-.5)*n*.35;for(let e=0;e<r;e++){let t=(e+o()*.8)/r*6.283,n=o();for(let r=0;r<=i;r++){let a=r/i;r===i?(s.push(u,d),c.push(t,e+n*.999,a,0),f++,l.push(f-3,f-2,f-1)):(s.push(u,d,u,d),c.push(t,e+n*.999,a,-1,t,e+n*.999,a,1),f+=2,r<i-1&&l.push(f-2,f-1,f,f-1,f+1,f))}}}let p=new md;return p.setAttribute(`position`,new L(new Float32Array(f*3),3)),p.setAttribute(`aHill`,new L(s,2)),p.setAttribute(`aBl`,new L(c,4)),p.setIndex(l),p}(i,a*t.riceSp,o*t.riceSp,s,c,31+l),d=Math.ceil((r*2.6/i+2)**2*.9)+8,f=new ws(new Float32Array(d*2),2);f.setUsage(bt),u.setAttribute(`aTile`,f),u.instanceCount=0;let p=new ir(n,r,s*.62,l===4?-1:l),m=new xs(u,e2({side:2},{lambert:!0,key:`rice`,vertSeason:!0,noSnow:!0,uniforms:{uLod:{value:p}},vpars:d2,vnormal:`vec3 riceP,objectNormal; riceV(riceP,objectNormal);`,vert:`vec3 transformed=riceP;`,shUp:1.6,fpars:`centroid varying vec4 vRice; centroid varying vec3 vRC; varying vec3 vEar;`,color:`/* 次像素的葉片在 MSAA 下會外插出負值，雪地上變成黑點 */ diffuseColor.rgb=clamp(vRC,0.,1.2); gAO=clamp(vRice.x,0.,1.2); if(vEar.z>.3){ float es=mod(vEar.y,2.)-.2; if(es>.015){ float g=es*24.,nr=1.-smoothstep(.22,.6,fwidth(g)); float sd=vEar.x>0.?.5:0.; vec2 id=vec2(floor(g+sd)+sd*77.,floor(vEar.y*.5)*13.),h2=hash22(id+3.); vec2 c=vec2(abs(vEar.x),fract(g+sd)); c.x+=(h2.x-.5)*.34; c.y+=(c.x-.4)*.55; float e=length(vec2((c.x-.52)/(.36+.14*h2.y),(fract(c.y)-.5)/.50)); if(nr>.5&&(e>1.||h2.y>.90)&&abs(vEar.x)>.13) discard; diffuseColor.rgb*=mix(1.,(.55+.70*(1.-min(e*e,1.)))*(.78+.44*h2.x),nr); } }`,normal:`normal=normalize((viewMatrix*vec4(normalize(normalize(vWN)+uSun*.75*step(.3,vEar.z)),0.)).xyz);`,lit:`reflectedLight.indirectDiffuse+=diffuseColor.rgb*st*mix(vec3(.34,.44,.18),vec3(.62,.46,.24),gW.z)*gAO*(.35+.65*clamp(vRice.y,0.,1.))*(1.-.6*gW.w); vec3 vv=normalize(vWP-uCam); float bk=pow(max(dot(vv,uSun),0.),3.)*.62+.13; reflectedLight.directDiffuse*=mix(.45,1.,gAO); reflectedLight.directDiffuse+=diffuseColor.rgb*directLight.color*st*bk*(.25+.75*clamp(vRice.y,0.,1.))*(1.-.55*clamp(vRice.z,0.,1.))*mix(vec3(1.10,1.06,.55),vec3(.92,1.,1.12),vRice.z);`}));m.frustumCulled=!1,m.receiveShadow=l!==3,m.renderOrder=1,e.add(m),this.lods.push({m,a:n,b:r,S:i,at:f,max:d,a0:n,b0:r,v:p,i:l})}),this.fr=new lc,this.pm=new lr,this.sp=new so}near(e){for(let t of this.lods)t.a=t.a0*e,t.b=t.i===3?t.b0:t.b0*e,t.v.set(t.a,t.b,t.v.z,t.v.w)}update(e){this.pm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.fr.setFromProjectionMatrix(this.pm);let t=c0(e.position.x,e.position.z);for(let n of this.lods){let r=0,i=n.S,a=n.b*1.18,o=n.at.array,s=Math.floor((t[0]-a)/i),c=Math.ceil((t[0]+a)/i),l=Math.floor((t[1]-a)/i),u=Math.ceil((t[1]+a)/i);for(let t=l;t<u;t++)for(let l=s;l<c;l++){let s=(l+.5)*i,c=(t+.5)*i;if(s<E1.u0-i||s>E1.u1+i||c<n0-i||c>r0+i)continue;let[u,d]=l0(s,c),f=Math.hypot(u-e.position.x,d-e.position.z);f-i>a||f+i<n.a*.8||(this.sp.center.set(u,u0(s,c),d),this.sp.radius=i*.9+1.5,!this.fr.intersectsSphere(this.sp)||r>=n.max||(o[r*2]=l*i,o[r*2+1]=t*i,r++))}n.m.geometry.instanceCount=r,n.at.needsUpdate=!0,n.m.visible=r>0}}},p2=new lr,m2=new pn,h2=new yr,g2=new yi,_2=class{constructor(){this.p=[],this.n=[],this.c=[],this.k=[],this.i=[],this.f=[]}add(e,t,n,r,i=0,a=0,o=0,s=8947848,c=[.6,.3,0],l=1,u=1,d=1){return p2.compose(new I(t,n,r),m2.setFromEuler(h2.set(i,a,o)),new I(l,u,d)),this.addM(e,p2,s,c)}addM(e,t,n,r){let i=new gn().getNormalMatrix(t),a=e.attributes.position,o=e.attributes.normal,s=e.attributes.aF,c=this.p.length/3,l=new I;g2.set(n);for(let e=0;e<a.count;e++)l.fromBufferAttribute(a,e).applyMatrix4(t),this.p.push(l.x,l.y,l.z),l.fromBufferAttribute(o,e).applyMatrix3(i).normalize(),this.n.push(l.x,l.y,l.z),this.c.push(g2.r,g2.g,g2.b),this.k.push(r[0],r[1],r[2]),s?this.f.push(s.getX(e),s.getY(e),s.getZ(e),s.getW(e)):this.f.push(9,9,18,18);if(e.index)for(let t=0;t<e.index.count;t++)this.i.push(c+e.index.getX(t));else for(let e=0;e<a.count;e++)this.i.push(c+e);return this}box(e,t,n,r,i,a,o,s,c,l,u){return this.add(x2(r,i,a),e,t,n,c,l,u,o,s)}cyl(e,t,n,r,i,a,o,s,c,l,u,d=14){return this.add(b2(r,i,a,d),e,t,n,c,l,u,o,s)}rod(e,t,n,r,i,a=6,o){let s=new I(...e),c=new I(...t),l=c.clone().sub(s),u=l.length();if(u<1e-5)return this;let d=new pn().setFromUnitVectors(new I(0,1,0),l.divideScalar(u));return p2.compose(s.add(c).multiplyScalar(.5),d,new I(1,1,1)),this.addM(b2(o??n,n,u,a),p2,r,i)}rail(e,t=0xc9a227,n=1.1){for(let r=0;r<e.length-1;r++){let i=e[r],a=e[r+1],o=Math.hypot(a[0]-i[0],a[1]-i[1],a[2]-i[2]),s=Math.max(1,Math.round(o/2));for(let e=0;e<=s;e++){let r=e/s,o=i[0]+(a[0]-i[0])*r,c=i[1]+(a[1]-i[1])*r,l=i[2]+(a[2]-i[2])*r;this.rod([o,c,l],[o,c+n,l],.045,t,[.6,.3,0],4)}for(let e of[n,n*.5])this.rod([i[0],i[1]+e,i[2]],[a[0],a[1]+e,a[2]],.04,t,[.6,.3,0],4)}return this}ladder(e,t,n=0xc9a227){let r=new I(...e),i=new I(...t),a=i.clone().sub(r),o=a.length(),s=new I().crossVectors(a,new I(1,0,.01)).normalize().multiplyScalar(.28);s.length()<.1&&s.set(0,0,.28);for(let e of[-1,1])this.rod([r.x+s.x*e,r.y+s.y*e,r.z+s.z*e],[i.x+s.x*e,i.y+s.y*e,i.z+s.z*e],.04,n,[.6,.3,0],4);for(let e=0;e<o/.5;e++){let t=e*.5/o,i=r.x+a.x*t,c=r.y+a.y*t,l=r.z+a.z*t;this.rod([i-s.x,c-s.y,l-s.z],[i+s.x,c+s.y,l+s.z],.025,n,[.6,.3,0],3)}return this}build(){let e=new vo;return e.setAttribute(`position`,new L(this.p,3)),e.setAttribute(`normal`,new L(this.n,3)),e.setAttribute(`color`,new L(this.c,3)),e.setAttribute(`aMat`,new L(this.k,3)),this.wear&&e.setAttribute(`aF`,new L(this.f,4)),e.setIndex(this.i),e.computeBoundingSphere(),e}},v2=new Map,y2=new Map;function b2(e,t,n,r){let i=[e,t,n,r].map(e=>e.toFixed(3)).join();if(!y2.has(i)){let a=new il(e,t,n,r),o=a.attributes.position,s=a.attributes.normal,c=[];for(let r=0;r<o.count;r++)Math.abs(s.getY(r))>.99?c.push(Math.max(e,t)-Math.hypot(o.getX(r),o.getZ(r)),9,18,18):c.push(9,o.getY(r)+n/2,18,n);a.setAttribute(`aF`,new L(c,4)),y2.set(i,a)}return y2.get(i)}function x2(e,t,n){let r=[e,t,n].map(e=>e.toFixed(3)).join();if(v2.has(r))return v2.get(r);let i=Math.min(e,t,n)*.06+Math.min(.12,Math.min(e,t,n)*.1),a=new vo,o=[],s=[],c=[],l=e/2,u=t/2,d=n/2,f=(e,t)=>{let n=o.length/3;for(let n of e)o.push(...n),s.push(...t);e.length===4?c.push(n,n+1,n+2,n,n+2,n+3):c.push(n,n+1,n+2)};for(let e of[-1,1]){let t=t=>e>0?t:t.reverse();f(t([[e*l,-u+i,-d+i],[e*l,u-i,-d+i],[e*l,u-i,d-i],[e*l,-u+i,d-i]]),[e,0,0]),f(t([[-l+i,e*u,-d+i],[-l+i,e*u,d-i],[l-i,e*u,d-i],[l-i,e*u,-d+i]]),[0,e,0]),f(t([[-l+i,-u+i,e*d],[l-i,-u+i,e*d],[l-i,u-i,e*d],[-l+i,u-i,e*d]]),[0,0,e])}let p=Math.SQRT1_2;for(let e of[-1,1])for(let t of[-1,1]){let n=n=>e*t>0?n:n.reverse();f(n([[e*l,t*(u-i),d-i],[e*l,t*(u-i),-d+i],[e*(l-i),t*u,-d+i],[e*(l-i),t*u,d-i]]),[e*p,t*p,0]),f(n([[-l+i,e*u,t*(d-i)],[-l+i,e*(u-i),t*d],[l-i,e*(u-i),t*d],[l-i,e*u,t*(d-i)]]),[0,e*p,t*p]),f(n([[e*l,-u+i,t*(d-i)],[e*l,u-i,t*(d-i)],[e*(l-i),u-i,t*d],[e*(l-i),-u+i,t*d]]),[e*p,0,t*p]);for(let n of[-1,1]){let r=1/Math.sqrt(3);f((e*t*n>0?e=>e:e=>e.reverse())([[e*l,t*(u-i),n*(d-i)],[e*(l-i),t*u,n*(d-i)],[e*(l-i),t*(u-i),n*d]]),[e*r,t*r,n*r])}}a.setAttribute(`position`,new L(o,3)),a.setAttribute(`normal`,new L(s,3));{let r=[];for(let a=0;a<o.length;a+=3){let c=[0,1,2].filter(e=>Math.abs(s[a+e])<.1),l=[e,t,n];c.length===2?r.push(o[a+c[0]]+l[c[0]]/2-i,o[a+c[1]]+l[c[1]]/2-i,l[c[0]]-2*i,l[c[1]]-2*i):r.push(0,0,1,1)}a.setAttribute(`aF`,new L(r,4))}return a.setIndex(c),v2.set(r,a),a}var S2=0xb9b3a0,C2=0xc2571d,K=2763822,q=7304054,w2=0xc9a227,T2=6963240,J=[.62,.15,0],Y=[.38,.85,1],E2=[.85,.2,2],e4=[.62,.15,.25],t4=[.74,.25,0],n4=5.6,r4=7.8,i4=74,a4=[[17,1],[17,8],[-23,1],[-23,8]];function o4(e,t,n,r,i,a,o,s,c,l=1){for(let u=0;u<c;u++){let c=B(n,r,t()),u=B(i,a,t()),d=(.5+t()*1.8)*l,f=(.4+t()*1.6)*l,p=(.2+t()*.5)*l,m=t(),h=o+s*p/2;if(m<.55)e.box(c,u,h,d,f,p,m<.2?K:m<.3?C2:q,m<.2?E2:J);else if(m<.8)e.cyl(c,u,h,.16*l,.16*l,f*2,q,Y,0,0,t()<.5?0:Math.PI/2,8);else{e.box(c,u,h,d,f,p*.5,K,E2);for(let t=0;t<4;t++)e.box(c,u-f/2+(t+.5)*f/4,h+s*p*.3,d*.9,f*.08,.06,q,Y)}}}function s4(e,t,n,r,i=0){e.box(t,n+1,r,1,2,.12,C2,J,0,i,0);let a=Math.sin(i),o=Math.cos(i);e.box(t+a*.1+o*.3,n+1,r+o*.1-a*.3,.1,.3,.1,K,E2,0,i,0),e.box(t+a*.12,n+2.35,r+o*.12,.3,.18,.12,0xffd9a0,[.4,0,3],0,i,0)}function c4(e,t){let n=new _2;t(n);for(let t of[1,-1]){let r=e.p.length/3;for(let r=0;r<n.p.length;r+=3)e.p.push(n.p[r],n.p[r+1],n.p[r+2]*t),e.n.push(n.n[r],n.n[r+1],n.n[r+2]*t);e.c.push(...n.c),e.k.push(...n.k),e.f.push(...n.f);for(let i=0;i<n.i.length;i+=3)t>0?e.i.push(r+n.i[i],r+n.i[i+1],r+n.i[i+2]):e.i.push(r+n.i[i],r+n.i[i+2],r+n.i[i+1])}}function l4(e,t,n,r,i,a,o,s,c,l=[0,1,0]){let u=new I(...n).sub(new I(...t)).normalize(),d=new I(...l),f=new I().crossVectors(u,d).normalize(),p=new I().crossVectors(f,u),m=(e,a)=>{let o=B(r[0],i[0],a)*[1,1,-1,-1][e],s=B(r[1],i[1],a)*[1,-1,-1,1][e];return[0,1,2].map(e=>B(t[e],n[e],a)+p.getComponent(e)*o+f.getComponent(e)*s)},h=typeof c==`function`?c:()=>c;for(let t=0;t<a;t++){let n=t/a,r=(t+1)/a,i=h(t);for(let a=0;a<4;a++){let c=(a+1)%4;e.rod(m(a,n),m(a,r),o,i,J,7),e.rod(m(a,r),m(c,r),s,i,J,5),(a+t)%2?e.rod(m(a,n),m(c,r),s,i,J,5):e.rod(m(c,n),m(a,r),s,i,J,5)}}}function u4(e,t,n,r,i=.08,a=K){let o=t;for(let s=1;s<=7;s++){let c=s/7,l=[0,1,2].map(e=>B(t[e],n[e],c));l[1]-=r*4*c*(1-c),e.rod(o,l,i,a,E2,6),o=l}for(let r of[t,n])e.box(r[0],r[1],r[2],i*3,i*3.4,i*3,q,Y)}function d4(e,t,n,r,i=.27){e.add(new yl(i,.035,5,14),t,n,r,Math.PI/2,0,0,C2,J),e.box(t,n,r,i*1.8,.04,.05,C2,J),e.box(t,n,r,.05,.04,i*1.8,C2,J),e.rod([t,n-.5,r],[t,n,r],.035,q,Y,5)}var f4=-1.5;function p4(e){let t=e.attributes.normal.array,n=e.index.array;for(let e=0;e<t.length;e++)t[e]=-t[e];for(let e=0;e<n.length;e+=3){let t=n[e];n[e]=n[e+1],n[e+1]=t}return e}function m4(e){let t=new _2;x1(17+e),t.wear=!0;let n=e?15.5:18;if(e<2){for(let r of[-1,1]){let i=r*(e?.75:1.25);t.box(n*.27,.35,i,n*.56,e?1.7:2.4,.42,S2,J,0,0,.06),t.box(n*.75,.3,i,n*.54,e?1.3:1.7,.42,S2,J,0,0,-.05),t.cyl(0,0,i*1.25,e?1:1.4,e?1:1.4,.5,C2,J,Math.PI/2,0,0,20),t.cyl(n,0,i*1.25,.8,.8,.5,K,Y,Math.PI/2,0,0,16)}for(let r=1;r<7;r++)t.cyl(n*r/7,.3,0,.22,.22,e?1.5:2.5,q,Y,Math.PI/2,0,0,8);t.cyl(0,0,0,.7,.7,e?2.6:3.8,q,Y,Math.PI/2,0,0,14),t.rod([1.5,e?1.9:2.3,0],[n*.5,e?1.8:2.1,0],e?.42:.6,K,Y,12),t.rod([n*.5,e?1.8:2.1,0],[n*.9,1,0],e?.24:.34,0xb0b4b8,[.15,1,1],10),t.rod([1,-.7,1.6-e*.6],[n-1,-.5,1.5-e*.6],.1,T2,Y,6)}else{t.cyl(0,0,0,.8,.8,3,K,Y,Math.PI/2,0,0,16),t.box(1.2,0,0,2.4,1.4,3.4,q,J);for(let[e,n,r]of[[6,0xb8781f,J],[5.7,0xb8781f,[.55,1,.4]]])t.add(e<6?p4(new il(e,e,13,18,1,!0,Math.PI-.62,1.24)):new il(e,e,13,18,1,!0,Math.PI-.62,1.24),8.4,0,0,Math.PI/2,Math.PI/2,0,n,r);for(let e=0;e<6;e++)t.box(3.42,-2.62,-5.45+e*2.18,.16,.95,1.98,8357e3,[.35,.9,1],0,0,.47);t.box(3.75,-3.65,0,.5,.95,13.2,9278102,[.3,.95,1]),t.box(3.5,3.6,0,.55,.5,13.1,0xffffff,e4);for(let e of[-3.1,3.1])t.box(2.75,e,0,1.2,.4,12.8,0xa86c1c,J);for(let e=0;e<8;e++)t.box(4.1,-4.15,-5.8+e*1.66,.5,1,.7,0x9aa0a4,[.3,.95,1],0,0,.3);for(let e=0;e<6;e++)t.box(1.95,0,-5.4+e*2.16,.9,6.4,.28,0xa86c1c,J);for(let e of[-1,1])t.box(3.2,0,e*6.55,2.3,7.1,.3,0xb8781f,J)}return t.build()}var h4=()=>e2({vertexColors:!0,side:2},{key:`mech`,uniforms:{},vpars:`attribute vec3 aMat; attribute vec4 aF; uniform vec4 uWhip; varying vec4 vF; varying vec3 vMt; varying vec3 vLP; varying vec3 vLN;`,vert:`vec3 transformed=position; { float wq=max(position.y-17.,0.)/40.; transformed.xz+=uWhip.xy*wq*wq; transformed.y-=dot(uWhip.xy,uWhip.xy)*.012*wq; } vMt=aMat; vF=aF; vLP=position; vLN=normal;`,fpars:`varying vec3 vMt; varying vec4 vF; varying vec3 vLP; varying vec3 vLN; uniform float uBlink; float tri(vec3 p){ vec3 a=abs(vLN); return a.x>a.y&&a.x>a.z?fbm2(p.zy):a.y>a.z?fbm2(p.xz):fbm2(p.xy); }`,color:`{ float big=tri(vLP*.35),fin=tri(vLP*2.6),strk=n2(vec2((abs(vLN.x)>.6?vLP.z:vLP.x)*2.2,vLP.y*.16)); vec3 pc=diffuseColor.rgb; gRough=vMt.x;
   if(vMt.z<.5){ // 舊漆：褪色、板縫、從接縫往下流的鏽水；掉漆集中在稜邊，先露底漆再露鏽鐵
     vec2 e2=min(vF.xy,vF.zw-vF.xy); float ed=max(min(e2.x,e2.y),0.),run=e2.x<e2.y?vF.y:vF.x,small=smoothstep(.5,2.2,min(vF.z,vF.w)); vec3 a=abs(vLN);
     if(vMt.z>.2&&vMt.z<.3){ float st=step(.5,fract((vLP.x+vLP.y+vLP.z)*.42)); pc=mix(vec3(.62,.40,.035),vec3(.022,.022,.024),st); }
     vec3 q=abs(fract(vLP/vec3(3.1,2.7,3.3)+.13)-.5); float ln=fwidth(vLP.y)+fwidth(vLP.x)+fwidth(vLP.z),sw=clamp(ln*.2,.006,.05); vec2 qs=a.x>.7?q.yz:a.y>.7?q.xz:q.xy; float sm=(1.-smoothstep(.0,sw,.5-max(qs.x,qs.y)))*small*(1.-smoothstep(.12,.7,ln));
     pc*=.82+.30*big; pc=mix(pc,vec3(dot(pc,vec3(.3,.55,.15)))*1.12,.22*big+.10*max(vLN.y,0.)); pc*=1.-.34*sm; float sk=smoothstep(.50,.86,strk*.62+big*.30+.22*exp(-abs(fract(vLP.y/2.7+.13)-.98)*7.)); pc=mix(pc,pc*vec3(.60,.42,.28),sk*.62*(1.-a.y)); pc*=1.-.22*smoothstep(.35,.0,ed)*small; pc=mix(pc,pc*1.25+.02,.35*smoothstep(.10,.0,ed));
     float wr=fin*.60+big*.30+.40*exp(-ed*(3.4+5.*fin))*smoothstep(.30,.72,n2(vLP.xz*.55+vLP.y*.4)*.6+n2(vLP.zy*1.7+3.)*.4),fz=1.-smoothstep(.03,.12,ln),g1=n2(vLP.xy*9.+vLP.z*7.)*.5+n2(vLP.zy*23.+vLP.x*11.)*.5; wr+=(g1-.5)*.17*fz; float pr=smoothstep(.700,.735,wr),chip=smoothstep(.750,.785,wr); pr=max(pr,smoothstep(.80,.88,g1+.55*(wr-.62))*fz*.9); pc=mix(pc,vec3(.30,.115,.050)*(.8+.4*fin),pr*.85); pc=mix(pc,vec3(.085,.052,.036)*(.5+1.1*fin),chip*.92); gRough=mix(gRough,.88,pr);
     if(vMt.x>.735&&vMt.x<.745&&a.y>.7&&vLN.y>.5){ /* 甲板：防滑鋼板的菱形凸紋、走出來的亮痕、油漬和積灰 */ vec2 dq=vLP.xz/.16; vec2 dc=fract(dq)-.5; float alt=mod(floor(dq.x)+floor(dq.y),2.); vec2 dd=alt>.5?vec2(dc.x+dc.y,dc.x-dc.y):vec2(dc.x-dc.y,dc.x+dc.y); float tp=(1.-smoothstep(.55,1.,length(dd*vec2(1.1,3.6))))*(1.-smoothstep(.03,.10,ln)); pc*=.80+.55*tp; float oil=smoothstep(.56,.74,n2(vLP.xz*.55+3.)*.6+n2(vLP.xz*1.7)*.4); pc=mix(pc,pc*vec3(.42,.40,.38),oil*.7); gRough=mix(gRough,.34,oil*.6); pc=mix(pc,vec3(.21,.18,.14),smoothstep(.5,.8,big)*.35); }
     if(vMt.z>.3){ // 推土鏟面：下半被土磨亮、上半剩殘漆，直向刮痕，凹處結著乾泥
       float t=clamp((vLP.y+3.6)/7.2,0.,1.),sc=n2(vec2(vLP.z*5.5,vLP.y*.22)),s2=n2(vec2(vLP.z*17.,vLP.y*.5+9.)),wv=n2(vec2(vLP.z*.42+3.,1.7)); float br=smoothstep(.10,-.10,t-.40-.34*(wv-.5)-.42*(sc-.5)-.16*(s2-.5));
       vec3 stl=mix(vec3(.24,.235,.225),vec3(.50,.50,.49),sc*.55+s2*.45); stl=mix(stl,vec3(.17,.085,.045),smoothstep(.56,.80,fin*.55+big*.45)*.75); pc=mix(pc,stl,br); gRough=mix(gRough,.34+.25*s2,br);
       float cl=smoothstep(.46,.78,fin*.62+n2(vLP.zy*vec2(1.3,.45)+5.)*.34+.20*(1.-abs(t*2.-.70))); pc=mix(pc,mix(pc*.55,vec3(.15,.108,.07),.55)*(.7+.6*fin),cl*.85); gRough=mix(gRough,.93,cl); }
     if(small>.5&&ln<.16&&vMt.z<.3){ float bd=length(vec2(fract(run/.62)-.5,(ed-.30)/.62))*.62; float bo=1.-smoothstep(.055,.055+ln*.7,bd); pc=mix(pc,pc*.62,bo*(1.-smoothstep(.05,.16,ln))); } }
   else if(vMt.z<1.5){ pc*=.55+.7*big; float r=smoothstep(.52,.72,fin*.5+big*.5); pc=mix(pc,vec3(.13,.065,.04),r*.6); gRough=mix(vMt.x,.85,r*.7); }
   else if(vMt.z<2.5) pc*=.6+.6*big;
   float hw=vWP.y-groundH(vWP.xz); float mudL=smoothstep(11.,1.,hw+big*9.-3.); pc=mix(pc,vec3(.095,.07,.048)*(.7+.7*fin),mudL*.88*step(vMt.z,2.5)); gRough=mix(gRough,.75,mudL); diffuseColor.rgb=pc; }`,normal:`{ vec3 wq=vLP*.33; vec3 dn=vec3(n2(wq.yz+wq.x)-.5,n2(wq.zx+wq.y+7.)-.5,n2(wq.xy+wq.z+13.)-.5); normal=normalize(normal+(viewMatrix*vec4(dn,0.)).xyz*.16*step(vMt.z,.5)); }`,metal:`metalnessFactor=vMt.y*(1.-gSnow)*(vMt.z<.5?.12:1.);`,post:`if(vMt.z>2.5){ float bl=vColor.r>.9&&vColor.g<.3?smoothstep(.55,1.,uBlink):1.; float le=smoothstep(.02,.50,vF.x),fc=abs(dot(normalize(vWN),normalize(uCam-vWP))); /* 燈罩：中間燙、邊緣暗，一圈圈稜紋 */ gl_FragColor.rgb=vColor.rgb*(vColor.r>.9&&vColor.g<.3?26.*bl+.3:9.)*(vF.x<5.?mix(.05,1.3,le*le)*mix(.55,1.,fc)*(.62+.38*smoothstep(.15,.45,abs(fract(vF.x*7.)-.5))):mix(.12,1.,fc*fc)*(vColor.r>.9&&vColor.g>.5?.05:1.)); float off=smoothstep(.0,.12,uMoss); /* 報廢後斷電：燈和加熱靴底慢慢熄掉 */ gl_FragColor.rgb=mix(gl_FragColor.rgb,vColor.rgb*.09,off); }`}),g4=new I(0,1,0),_4={plate:{on:[`mud`,`canal`,`scour`,`crust`],at:`ft`,geo(){let e=new _2;e.wear=!0;for(let t of[-1,1]){e.box(0,-4.85,t*7.6,15,.6,5.6,w2,J,t*.07,0,0);for(let n=0;n<5;n++)e.box(-6+n*3,-4.449999999999999,t*7.7,.5,.5,5.4,K,E2,t*.07,0,0);e.box(0,-4.699999999999999,t*10.3,15.2,1.3,.4,C2,J);for(let n of[-4,4])e.rod([n,.6000000000000005,t*3],[n,-4.3999999999999995,t*9],.38,q,Y,10)}for(let t of[-1,1])e.box(t*9.4,-4.8,0,5,.6,8.8,w2,J,0,0,t*-.08),e.rod([t*5,-.5999999999999996,0],[t*10.6,-4.3999999999999995,0],.38,q,Y,10);return e.build()}},heat:{on:[`lock`,`melt`,`slip`],at:`ft`,geo(){let e=new _2;e.wear=!0;for(let t=0;t<4;t++)e.add(new yl(1,.062,8,30),0,-4.6+t*1.15,0,Math.PI/2,0,0,0x9c3a12,[.4,0,3],8-t*.75,5.4-t*.55,5);for(let[t,n]of[[-6.5,-5],[0,-5.4],[6.5,-5],[-6.5,5],[0,5.4],[6.5,5]])e.cyl(t,-2.9999999999999996,n,.55,.55,4.6,K,E2,0,0,0,10),e.cyl(t,-6.1,n,.7,.05,2.2,q,Y,0,0,0,8);return e.build()}},blade:{on:[`vine`],at:`lg`,geo(){let e=new _2;e.wear=!0,e.box(5,17,0,3,19,.5,q,[.25,.95,1]),e.box(3.7,17,0,.9,19.6,1.8,C2,J);for(let t=0;t<10;t++)e.box(6.6,8.6+t*1.9,0,1.5,1.5,.4,8225414,[.3,1,1],0,0,.78);return e.build()}},weight:{on:[`wind`],at:`pel`,geo(){let e=new _2;e.wear=!0;for(let t of[-1,1]){for(let n of[-5,1])e.rod([n,2,t*14],[n-1,-7.5,t*19],.45,q,Y,10);let n=t*19.4;for(let t=0;t<9;t++)e.box(-6.9+t*1.08,-9.2+t%3*.08,n,.92,4.3-t%2*.25,3.9,t%4==1?6969908:t%2?5591884:6776156,J);for(let t of[-1,1]){e.box(-2.6,-11.6,n+t*1.6,11.2,.55,.5,0xffffff,e4),e.box(-2.6,-6.8,n+t*1.6,11.2,.5,.45,w2,J);for(let r of[-7.9,-2.6,2.7])e.box(r,-9.2,n+t*2.12,.45,5.2,.3,w2,J);e.box(-2.6+t*5.45,-9.2,n,.35,5.2,4.2,w2,J);for(let r of[-6,.8])e.rod([r,-6.6,n+t*1.6],[r+.4,-7.4,n+t*1.2],.12,K,Y,6),e.cyl(r,-6.4,n+t*1.6,.22,.22,.3,K,Y,0,0,0,6)}e.box(-2.6,-6.6,n,1.2,.7,3.6,K,J);for(let t of[-6,1])e.box(t-.5,-7,n,1,1.1,1.2,q,J)}return e.build()}},lamp:{on:[`smoke`],at:`pel`,geo(){let e=new _2;e.wear=!0;for(let[t,n,r]of[[-13,8,5],[2.6,8,3]]){e.rod([16.4,n,t],[16.4,n+r*2.1+1,t],.3,q,Y,8);for(let i=0;i<r;i++){let r=n+2+i*2.1;e.cyl(16.9,r,t,1,.85,1.3,K,E2,0,0,Math.PI/2,16),e.cyl(17.62,r,t,.82,.82,.16,0xffe9c0,[.3,0,3],0,0,Math.PI/2,16)}}return e.build()}},rods:{on:[`bolt`],at:`pel`,geo(){let e=new _2;e.wear=!0;for(let[t,n,r]of[[-22,-14,17],[-22,14,17],[16,-14.4,12],[16,14.4,12],[-10,-4,23]]){e.rod([t,8,n],[t,8+r,n],.24,0xb87333,Y,8,.1),e.add(new vl(.75,14,10),t,8+r,n,0,0,0,0xb87333,[.25,1,1]);for(let r=1;r<4;r++)e.cyl(t,8.6+r*1.3,n,.75,.75,.3,0xd9d4c4,J,0,0,0,12)}return e.build()}}},v4=class{constructor(e){this.g=new fi,e.add(this.g);let t=this.mat=h4();this.blink={value:0},this.whip={value:new ir},this.wv={x:0,z:0},this.pl={vp:0,vr:0,dv:0};let n=t.onBeforeCompile;t.onBeforeCompile=(e,t)=>{n(e,t),e.uniforms.uBlink=this.blink,e.uniforms.uWhip=this.whip};let r=h4(),i=r.onBeforeCompile;r.onBeforeCompile=(e,t)=>{i(e,t),e.uniforms.uBlink=this.blink,e.uniforms.uWhip={value:new ir}};let a=(e,n=this.g,r=t)=>{let i=new xs(e,r);return i.castShadow=i.receiveShadow=!0,i.layers.enable(1),i.frustumCulled=!1,n.add(i),i};this.pel=new fi,this.g.add(this.pel),this.hull=a(function(){let e=new _2,t=x1(5);e.wear=!0,e.box(-.5,4.4,0,21,6.4,6.6,S2,J),e.box(13,4.5,0,7.4,6.8,29,S2,J),e.box(-15.6,4.7,0,13.4,7.4,29,S2,J),c4(e,e=>{e.box(-2,4.2,13.3,36,5.6,2.4,S2,J),e.box(-2,7.2,13.3,38,.5,3.6,5988704,t4),e.box(-2,1.3,13.3,38,.5,3.4,q,Y);for(let t=0;t<15;t++){let n=-19.5+t*2.5;n>-7.5&&n<7||e.box(n,4.2,14.62,.22,5.4,.5,S2,J)}e.box(-14,4.3,14.8,8.4,2,.5,C2,J);for(let t of[-8.6,9])e.box(t,7.9,7.8,.9,1.6,6.4,0xffffff,e4),e.cyl(t+(t<0?.7:-.7),7.6,7.8,.55,.55,5,q,Y,Math.PI/2,0,0,12)}),e.box(15.9,1.4,0,2.2,1.7,29.4,0xffffff,e4),e.box(13,8.1,0,8.4,.4,30.4,5988704,t4);for(let t of[-8.4,3.2]){e.cyl(17.2,5.2,t,1.9,1.9,6.4,q,Y,Math.PI/2,0,0,22);for(let n of[-3.3,3.3]){e.cyl(17.2,5.2,t+n,2.5,2.5,.4,C2,J,Math.PI/2,0,0,26),e.box(17,3.4,t+n*1.12,1.6,4,.5,K,E2);let r=t+n+Math.sign(n)*.24;for(let t=0;t<8;t++){let i=t*.785+.2;e.box(17.2+Math.cos(i)*1.45,5.2+Math.sin(i)*1.45,r,1.75,.16,.14,C2,J,0,0,i),e.cyl(17.2+Math.cos(i+.39)*1.55,5.2+Math.sin(i+.39)*1.55,r-Math.sign(n)*.02,.3,.3,.06,1842463,E2,Math.PI/2,0,0,14)}e.add(new yl(2.44,.09,5,34),17.2,5.2,r,0,0,0,q,Y),e.cyl(17.2,5.2,r+Math.sign(n)*.06,.62,.7,.3,q,Y,Math.PI/2,0,0,18);for(let t=0;t<10;t++){let i=t*.628;e.cyl(17.2+Math.cos(i)*.5,5.2+Math.sin(i)*.5,r+Math.sign(n)*.24,.05,.05,.08,K,Y,Math.PI/2,0,0,6)}}for(let n=0;n<9;n++)e.add(new yl(1.95,.13,5,22),17.2,5.2,t-2.6+n*.65,0,0,0,K,Y);e.box(17.2,5.2,t+4.2,1.6,1.6,1.4,K,E2)}for(let[t,n]of[[4.2,9.6],[6.4,11.6],[2.9,-13]]){e.box(17.1,t,n,.9,.9,1.5,K,E2),e.cyl(17.62,t,n,.3,.3,.14,0xffe2b0,[.3,0,3],0,0,-Math.PI/2,12);for(let r=0;r<6;r++)e.box(16.75+r*.13,t+.47,n,.05,.16,1.3,q,Y);e.box(17.75,t+.43,n,.5,.05,1.4,5988704,J,0,0,-.12);for(let r of[-1,1])e.box(17.72,t+.12,n+r*.7,.42,.6,.05,5988704,J),e.box(17,t,n+r*.8,.22,.9,.06,w2,J),e.cyl(17,t,n+r*.84,.1,.1,.06,q,Y,Math.PI/2,0,0,8);for(let r=-1;r<2;r++)e.rod([17.74,t+r*.19,n-.36],[17.74,t+r*.19,n+.36],.018,q,Y,4);e.rod([16.7,t-.3,n+.4],[16.7,t-1.3,n+.5],.05,K,E2,5)}for(let t=0;t<5;t++)e.box(-23.6,3.6,-9.2+t*4.6,2.8,5,4.3,t%2?9078912:8026482,E2);e.box(-23.6,.7,0,3.2,.8,23.6,0xffffff,e4),e.box(-15.6,8.6,0,14.6,.4,30.4,5988704,t4);for(let t=0;t<4;t++){let n=-11+t*6.1+(t>1?3.4:0);for(let t of[-1,1]){e.box(-17.4,11.6,n+t*1.35,9.2,5.6,.35,K,E2,t*-.46,0,0);for(let r=0;r<16;r++)e.box(-21.7+r*.575,11.6,n+t*1.62,.1,5.4,.28,q,Y,t*-.46,0,0)}e.cyl(-17.4,14.2,n,.5,.5,9.6,S2,J,0,0,Math.PI/2,12);for(let t of[-20.4,-17.4,-14.4])e.cyl(t,9.3,n,1.25,1.25,.5,q,Y,0,0,0,18)}for(let t=0;t<4;t++){let n=-15.4+t%2*2,r=-1.2+t*.9;e.cyl(n,14.4,r,.62,.7,11,K,Y,0,0,.06,14),e.cyl(n-.35,20,r,.85,.62,1,T2,Y,0,0,.06,14),e.add(new yl(.72,.1,5,16),n,12.5,r,Math.PI/2,0,0,q,Y)}l4(e,[-12,7,-14],[-17.5,13.5,-35],[1.3,1.1],[.7,.8],9,.2,.1,w2);for(let t of[-.55,0,.55])e.rod([-12+t,6.9,-14],[-17.5+t,13.4,-35],.34,K,E2,6);e.rod([-11,19,-13.4],[-16.8,14,-32],.07,K,Y,4),e.rod([-11,8,-13.4],[-11,19.2,-13.4],.32,S2,J,8),e.box(-17.8,13.1,-35.6,2.2,2.4,1.6,C2,J),e.cyl(-17.9,14.9,-35.6,.2,.2,.36,0xff2818,[.4,0,3]),e.cyl(-11.2,10,12.4,1.2,1.4,3.6,S2,J,0,0,0,16),e.box(-11.2,13,12.4,3.2,2.6,2.8,C2,J),l4(e,[-10.2,13.4,12.4],[7.5,23.5,13.6],[.8,.7],[.35,.35],9,.14,.07,S2),e.rod([-11.6,17.6,12.4],[7.5,23.7,13.6],.06,K,Y,4),e.rod([-11.6,14,12.4],[-11.6,17.7,12.4],.16,q,Y),e.rod([7.4,23.3,13.6],[7.4,15.5,13.6],.06,K,Y,4),e.box(7.4,15,13.6,.7,1,.5,w2,J);for(let t=0;t<3;t++)e.cyl(12.6,9.9,5+t*3.3,1.45,1.45,6.6,t===1?9411220:S2,J,0,0,Math.PI/2,20);e.box(12.8,9.7,-4.6,6.1,2.7,2.5,7175546,J),e.box(12.8,9.7,-8.2,6.1,2.7,2.5,C2,J),e.box(12.4,12.4,-6.4,5.2,2.5,2.5,S2,J),e.box(12.4,9.5,-12,4,2.2,3.4,K,E2),e.rod([14.6,8.4,1.2],[14.6,17,1.2],.16,q,Y),e.box(14.6,17.1,1.2,.7,.5,.7,K,E2),e.box(14.6,17.55,1.2,.3,.34,3.6,S2,J,0,.5,0);for(let[t,n]of[[13.2,1],[14.6,-1],[15.6,1]])e.rod([14.6,t,1.2],[14.6,t,1.2+n*1.1],.05,q,Y,5),e.cyl(14.6,t+.22,1.2+n*1.1,.2,.24,.36,S2,J,0,0,0,12);for(let[t,n]of[[11.6,0],[16.4,-1.4],[16.2,3.2]])e.rod([14.6,15.8,1.2],[t,8.3,n],.025,K,Y,4);for(let t of[-2,-2.6,2,2.6])e.rod([10,8.6,t],[-9,8.6,t],.17,t>0?q:C2,t>0?Y:J,8);for(let t of[-1,1])for(let n of[-22,16])e.rod([n,8,t*14.9],[n,10,t*14.9],.07,q,Y),e.cyl(n,10.1,t*14.9,.1,.1,.2,t<0?0xff2818:2162544,[.4,0,3]);c4(e,e=>{e.rail([[17,8.3,15.1],[-22.6,8.8,15.1]]),e.rail([[9.2,8.3,11.4],[9.2,8.3,4.2]]),e.rail([[-8.8,8.8,4.2],[-8.8,8.8,11.4]]),e.rail([[9,7.7,3.3],[3,7.7,3.3]]),e.rail([[-6,7.7,3.3],[-9,7.7,3.3]]),e.ladder([-9.5,1.5,14.9],[-9.5,8,14.9]),s4(e,8.4,1.6,14.55),s4(e,-20.6,1.6,14.55),o4(e,t,-21,-10,2,7.6,14.5,1,14,.8),o4(e,t,8.6,16,1.6,7.2,14.5,1,9,.7),o4(e,t,-9,9,2,7,3.3,1,16,.8);for(let t of[2.2,2.9])e.rod([9,t,14.8],[-9,t,14.8],.14,t>2.5?q:T2,Y,7)}),e.rail([[17.1,8.3,-15.1],[17.1,8.3,15.1]]),e.rail([[-22.8,8.8,-15.1],[-22.8,8.8,15.1]]);for(let n=0;n<20;n++){let n=-11.6+t()*2,r=(t()-.5)*26,i=.5+t()*1.6;e.box(n,8.8+i/2,r,.7+t()*1.6,i,.8+t()*1.8,t()<.25?C2:t()<.5?K:S2,J)}(function(e,t){for(let t=0;t<3;t++){let n=5+t*3.3,r=t===1?9411220:S2;for(let t of[10.5,14.7])e.box(t,8.72,n,.55,.95,2.5,K,E2),e.add(new yl(1.47,.055,5,30),t,9.9,n,0,Math.PI/2,0,q,Y);e.add(new yl(1.47,.03,4,30),12.6,9.9,n,0,Math.PI/2,0,r,J),e.cyl(16.02,9.9,n,.95,1.36,.26,r,J,0,0,-Math.PI/2,22),e.cyl(13.3,11.45,n,.42,.42,.5,q,J,0,0,0,16),e.cyl(13.3,11.74,n,.56,.56,.1,K,Y,0,0,0,16);for(let t=0;t<8;t++){let r=t*.785;e.cyl(13.3+Math.cos(r)*.49,11.82,n+Math.sin(r)*.49,.035,.035,.08,q,Y,0,0,0,6)}e.box(16.22,9.95,n+.5,.1,1.5,.12,K,E2),e.box(16.28,9.6,n+.5,.03,.75,.06,0x9fc2a0,[.2,0,0]),e.rod([16.1,9,n-.35],[16.75,9,n-.35],.12,q,Y,8),e.box(16.42,9,n-.35,.26,.34,.34,8138524,J),d4(e,16.42,9.55,n-.35),e.box(16.17,10.25,n-.3,.04,.42,.42,w2,J,.785,0,0),e.rod([12,11.4,n],[12,12.5,n],.07,q,Y,6),e.add(new yl(.16,.07,5,10,3.14),12.16,12.5,n,0,0,0,q,Y)}e.rod([16.75,9,3.6],[16.75,9,13.2],.16,T2,Y,8),e.rod([16.75,9,3.6],[16.75,8.3,3.6],.16,T2,Y,8),e.box(11.2,11.62,8.3,1,.08,10.6,q,Y);for(let t of[10.72,11.68])e.rail([[t,11.66,3],[t,11.66,13.6]]);for(let t of[3.2,6.65,9.95,13.4])for(let n of[10.75,11.65])e.rod([n,8.3,t],[n,11.6,t],.06,q,Y,5);e.ladder([11.2,8.3,13.75],[11.2,11.7,13.75]);for(let[t,n,r,i,a,o,s,c]of[[12.8,9.7,-4.6,6.1,2.7,2.5,7175546,1],[12.8,9.7,-8.2,6.1,2.7,2.5,C2,-1],[12.4,12.4,-6.4,5.2,2.5,2.5,S2,1],[12.4,12.4,-6.4,5.2,2.5,2.5,S2,-1]]){let l=Math.floor((i-.7)/.3);for(let u=0;u<l;u++)e.box(t-i/2+.5+u*.3,n,r+c*(o/2+.03),.15,a-.55,.08,s,J);for(let l of[-1,1]){e.box(t,n+l*(a/2-.09),r+c*(o/2+.04),i,.16,.1,s,J);for(let s of[-1,1])e.box(t+s*(i/2-.08),n+l*(a/2-.08),r+c*(o/2-.06),.2,.18,.3,q,J)}let u=t+i/2;for(let t of[-1,1]){e.box(u+.03,n,r+t*o*.235,.06,a-.4,o*.43,s,J);for(let i of[.1,.34])e.rod([u+.1,n-a/2+.2,r+t*o*i],[u+.1,n+a/2-.2,r+t*o*i],.028,q,Y,5),e.box(u+.11,n-.15,r+t*o*i,.06,.08,.3,q,Y)}}for(let[t,n]of[[11.1,-6.4],[13.4,-6.4]]){e.box(t,14.05,n,1.6,.8,1.5,0x9a978c,J),e.cyl(t,14.48,n,.55,.55,.08,K,E2,0,0,0,16);for(let r=0;r<5;r++)e.box(t,13.8+r*.12,n+.77,1.3,.04,.05,K,E2);for(let r=0;r<3;r++)e.box(t,14.54,n,1.05,.03,.07,q,Y,0,r*1.05,0)}e.box(12.4,9.7,-13.74,2.6,1.4,.06,1513498,E2);for(let t=0;t<8;t++)e.box(12.4,9.1+t*.17,-13.79,2.6,.05,.12,q,Y,.6,0,0);e.rod([10.2,8.5,-6.4],[10.2,13,-6.4],.1,K,E2,6),e.rod([10.2,13,-6.4],[9.9,13.3,-6.4],.1,K,E2,6),e.ladder([16,8.3,-6.4],[15.2,11.2,-6.4]),e.box(16.3,8.42,-9.2,.5,.2,9.6,q,J);for(let t=0;t<9;t++)e.box(16.3,8.54,-13.4+t*1.05,.54,.04,.08,K,E2);for(let t of[-1.2,2.2])e.box(10.4,8.46,t,1.4,.3,1.4,5988704,J),e.box(10.4,8.64,t,1.5,.08,1.5,K,J),d4(e,10.4,8.95,t,.3);for(let n=0;n<14;n++){let r=n%5,i=n/5|0;e.cyl(12.2+r*.66+t()*.06,8.76,-1.9+i*.66+t()*.06,.29,.29,.88,[3103339,3103339,9190174,5857370][t()*4|0],J,0,0,0,14)}e.box(13.5,8.36,-1.25,3.5,.1,2.2,7033910,E2);for(let t of[-14.2,0,14.2])e.box(16.7,8.9,t,.3,.8,.6,0xa3281a,J),e.rod([16.7,8.3,t],[16.7,8.5,t],.05,K,E2,5);for(let t of[-10.3,10.6])e.cyl(15.9,8.62,t*1.28,.2,.24,.6,K,J,0,0,0,12),e.cyl(15.9,8.95,t*1.28,.3,.3,.1,K,J,0,0,0,12);for(let t of[9.35,9.95])e.box(t,8.31,0,.1,.03,29.6,w2,J);e.box(13.2,8.31,3.05,7.2,.03,.1,w2,J),e.box(13.2,8.31,-2.7,7.2,.03,.1,w2,J)})(e,t),function(e){for(let t=0;t<5;t++){let n=-9.2+t*4.6,r=t%2?q:7631723;for(let t of[-1,1])e.box(-25.03,3.6+t*2.2,n,.2,.36,4.1,r,J),e.box(-25.03,3.6,n+t*1.88,.2,4.7,.34,r,J);if(t%2){e.box(-25.01,3.6,n,.08,4.1,3.5,1052947,E2);for(let t=0;t<13;t++)e.box(-25.07,1.72+t*.31,n,.26,.045,3.45,q,Y,0,0,.62);e.box(-25.130000000000003,3.6,n,.1,4.1,.1,q,Y),e.cyl(-25.09,5.95,n,.07,.07,2.2,T2,Y,Math.PI/2,0,0,6)}else{for(let t of[-1,1]){e.box(-25.01,3.6,n,.14,.26,5.3,r,J,t*.82,0,0),e.add(new yl(.3,.085,6,14),-23.6,6.35,n+t*1.3,0,0,0,K,Y);for(let r of[-1,1])e.cyl(-25.150000000000002,3.6+t*2.2,n+r*1.7,.12,.12,.1,K,Y,0,0,Math.PI/2,6)}e.cyl(-25.11,3.6,n,.5,.5,.18,r,J,0,0,Math.PI/2,18)}}for(let t of[-1,1])e.box(-25.080000000000002,5.3,t*11.75,.3,.9,.5,K,E2),e.cyl(-25.25,5.3,t*11.75,.17,.17,.06,0xff2818,[.4,0,3],0,0,Math.PI/2,12),e.ladder([-23.43,1.4,t*12.4],[-23.43,8.8,t*12.4])}(e);for(let t=0;t<6;t++)e.box(-21+t*2.2,.75,0,.5,.8,28,q,J),t<3&&e.box(10.4+t*2.4,.85,0,.5,.7,28,q,J);for(let t of[-11,-10.2,-3,2.4,3.1,11])e.rod([-21.5,.35,t],[-9.4,.35,t],.24,t>0?q:T2,Y,8);e.add(new yl(4.35,.3,8,44),f4,.6,0,Math.PI/2,0,0,w2,J);for(let t=0;t<8;t++){let n=t/8*6.283+.2;e.box(f4+Math.cos(n)*3.6,.9,Math.sin(n)*3.2,1.2,.9,.7,K,E2,0,-n,0)}for(let[t,n]of[[-12,-8],[-12,8],[-20,0],[13,-11],[13,4]])e.box(t,.4,n,1.1,.5,1.1,K,E2),e.cyl(t,.1,n,.4,.4,.16,0xffdba0,[.3,0,3],0,0,0,12);return e.build()}(),this.pel),this.gyro=a(function(){let e=new _2;e.wear=!0,e.add(new yl(3.3,.72,12,48),0,0,0,Math.PI/2,0,0,9080722,[.22,1,1],1,1,1.15);for(let t=0;t<24;t++){let n=t/24*6.283;e.box(Math.cos(n)*3.3,0,Math.sin(n)*3.3,.5,1.76,.3,t%6?q:C2,t%6?Y:J,0,-n,0)}return e.build()}(),this.pel),this.gyro.position.set(-1.5,-.3,0),this.drill=a(function(){let e=new _2;e.wear=!0,e.cyl(0,-9,0,.55,.55,20,q,Y,0,0,0,12);for(let t=0;t<6;t++)e.cyl(0,-2.5-t*3,0,.8,.8,.7,K,Y,0,0,0,12);e.box(0,0,0,3,2.2,3,C2,J);for(let t=0;t<22;t++){let n=t*.75,r=2.2-t*.075;e.box(Math.cos(n)*r*.55,-19-t*.28,Math.sin(n)*r*.55,r*1.15,.22,.9,q,[.3,.95,1],.25,-n,0)}return e.cyl(0,-22.5,0,.9,.12,8,K,Y,0,0,0,10),e.build()}(),this.pel),this.der=new fi,this.pel.add(this.der),this.derM=a(function(){let e=new _2;e.wear=!0,l4(e,[f4,8.2,0],[f4,49,0],[3.9,3.5],[1.1,1.1],12,.36,.15,e=>e%4<2?C2:S2,[1,0,0]),e.box(f4,8.5,0,9.4,.8,8.2,K,E2),e.box(f4,49.5,0,3.6,1.1,3.6,K,E2);for(let t of[-.7,.7])e.cyl(f4,50.7,t,1,1,.3,q,Y,Math.PI/2,0,0,18);e.rail([[-3.3,50,-1.8],[.30000000000000004,50,-1.8],[.30000000000000004,50,1.8],[-3.3,50,1.8],[-3.3,50,-1.8]]),e.rod([f4,50,0],[f4,56,0],.11,q,Y),e.cyl(f4,56.2,0,.35,.35,.7,0xff2a1a,[.4,0,3]),e.ladder([-5.6,8.6,.4],[-2.8,49.5,.4]),e.box(f4,27.4,0,7.4,.2,7,q,Y),e.rail([[-5.2,27.5,-3.5],[2.2,27.5,-3.5],[2.2,27.5,3.5],[-5.2,27.5,3.5],[-5.2,27.5,-3.5]]);for(let t=0;t<16;t++)e.rod([-4.4+t%8*.36,8.8,t<8?-2.5:-2.05],[-3.4+t%8*.22,29.5,t<8?-1.9:-1.6],.13,t%5?q:T2,Y,6);return e.build()}(),this.der),this.derA=this.derV=0,this.ev=[],this.drill.position.set(-1.5,1,0);let o=function(){let e=new _2;x1(9),e.wear=!0,l4(e,[0,8,0],[0,i4,0],[2.5,2.3],[2.5,2.3],18,.62,.23,e=>(e>>1)%2?S2:C2,[1,0,0]);for(let t of[-1,1])for(let n of[-1,1]){e.box(t*3,41,n*2.3,.3,65,.62,q,Y);for(let r=9;r<73;r+=1.1)e.box(t*3.24,r,n*2.3,.34,.5,.56,q,Y)}e.box(0,5.6,0,4.6,5.6,4.4,q,J),e.box(0,8.2,0,6.6,1.1,6,K,J);for(let t of[-1,1])e.box(0,3.4,t*2.35,3.4,6.8,.7,q,J),e.box(t*2.4,5.2,0,.7,4.6,3,q,J);e.cyl(0,0,0,1.15,1.15,7.2,0xa9adb0,[.2,1,1],Math.PI/2,0,0,20);for(let t of[-1,1]){e.box(t*2.8,4.1,0,.1,1.5,1.7,5988704,J);for(let[n,r]of[[3.45,-.75],[3.45,.75],[4.75,-.75],[4.75,.75],[3.45,0],[4.75,0]])e.cyl(t*2.87,n,r,.07,.07,.07,q,Y,0,0,Math.PI/2,6);for(let n of[-1.62,1.62])e.box(t*2.5,5.2,n,.3,4.7,.16,K,J);e.box(0,6.2,t*2.76,2.5,.22,.16,K,J),e.box(0,4.6,t*2.76,2.5,.22,.16,K,J);for(let n of[-1.3,1.3])e.box(n,3.6,t*2.76,.2,5.6,.16,K,J);e.box(0,5.4,t*2.86,1.3,.8,.4,8138524,J);for(let n=0;n<4;n++){let r=-.48+n*.32;e.cyl(r,5,t*3,.06,.06,.16,q,Y,0,0,0,6),u4(e,[r,4.92,t*3],[(r<0?-1:1)*(1.5+n%2*.4),2.2,t*3.1],.5+n%2*.2,.065)}for(let n of[-2.9,2.9])for(let r=0;r<5;r++)e.cyl(n,8.82,t*(r-2)*.55,.1,.1,.16,q,Y,0,0,0,6);u4(e,[t*1.9,8,3.05],[t*1.5,6.4,2.95],.5,.09)}e.ladder([-2.75,9,.2],[-2.75,i4,.2]);for(let t of[13.2,27.5])e.box(-3.3,t,0,1.5,.14,5.4,q,Y),e.rail([[-4,t,-2.7],[-4,t,2.7]]);return e.rod([-2.2,9,1.6],[-2.2,73,1.6],.12,K,E2,6),e.rod([-2.2,9,1.25],[-2.2,73,1.25],.09,T2,Y,6),e.box(0,74.1,0,6.4,.3,6,q,Y),e.rail([[-3.1,74.2,-2.9],[3.1,74.2,-2.9],[3.1,74.2,2.9],[-3.1,74.2,2.9],[-3.1,74.2,-2.9]]),e.rod([0,i4,0],[0,76.6,0],.1,q,Y),e.cyl(0,76.8,0,.32,.32,.6,0xff2a1a,[.4,0,3]),e.build()}(),s=function(){let e=new _2;x1(11),e.wear=!0;for(let t of[-4.6,4.2])for(let n of[-1,1])e.box(n*4.35,t,0,1.3,1.5,7,C2,J),e.box(0,t,n*3.05,7.6,1.5,.8,C2,J);for(let t of[-1,1])for(let n of[-1,1]){e.box(t*4.5,-.2,n*3.05,1.1,7.6,.85,S2,J);for(let r of[-2.3,1.7])e.box(t*5.5,r,n*2.3,1.5,1.9,1.7,K,E2),e.cyl(t*6.7,r,n*2.3,.62,.62,1.5,K,Y,0,0,Math.PI/2,14)}for(let t of[-1,1])e.cyl(0,0,t*3.75,1.5,1.7,1.2,q,Y,t*Math.PI/2,0,0,22),e.box(0,0,t*3.2,4.4,2.6,.5,S2,J);return e.rail([[-5,5,3.4],[5,5,3.4]]),e.rail([[-5,5,-3.4],[5,5,-3.4]]),e.build()}(),c=function(){let e=new _2;e.wear=!0;for(let t of[-2.3,2.3]){e.cyl(0,0,t,.62,.62,.66,q,Y,Math.PI/2,0,0,14);for(let n=0;n<8;n++){let r=n/8*6.283;e.box(Math.cos(r)*.74,Math.sin(r)*.74,t,.34,.26,.6,0x9aa0a4,Y,0,0,r)}}return e.cyl(0,0,0,.3,.3,4.6,q,Y,Math.PI/2,0,0,10),e.build()}(),l=function(){let e=new _2,t=x1(13);e.wear=!0,e.box(0,-4.8,0,14,1.6,9,K,J),e.box(0,-3.6999999999999997,0,12.4,.9,7.6,q,J);for(let t=0;t<7;t++)e.box(-6+t*2,-5.5,0,.7,.5,9.1,q,Y);for(let t of[-1,1]){e.box(0,-4.6,t*4.55,13,.9,.14,0xffffff,e4),e.box(t*7.05,-4.6,0,.14,.9,8.2,0xffffff,e4),e.box(0,-1.8999999999999995,t*3.95,3.2,4.4,.7,q,J),e.cyl(0,0,t*3.95,1.75,1.75,.8,C2,J,Math.PI/2,0,0,24),e.cyl(0,0,t*4.4,1,1,.3,K,Y,Math.PI/2,0,0,16);for(let n=0;n<6;n++){let r=n/6*6.283;e.cyl(Math.cos(r)*1.35,Math.sin(r)*1.35,t*4.4,.16,.16,.2,q,Y,Math.PI/2,0,0,6)}for(let n of[-1,1])e.box(n*3.2,-2.4999999999999996,t*3.95,4.4,.5,.6,q,J,0,0,n*-.62),e.rod([n*5.4,-3.3999999999999995,t*2.4],[n*3.6,-1.1999999999999993,t*2],.5,K,Y,12),e.rod([n*3.6,-1.1999999999999993,t*2],[n*2.3,.8000000000000007,t*1.6],.3,0xb0b4b8,[.15,1,1],10),e.cyl(n*5.4,-3.1999999999999997,t*2.4,.7,.8,.6,q,Y,0,0,0,12)}return o4(e,t,-5.6,5.6,-3.1999999999999997,-2.5999999999999996,2.9,1,8,.55),o4(e,t,-5.6,5.6,-3.1999999999999997,-2.5999999999999996,-2.9,-1,8,.55),c4(e,e=>{e.rail([[6,-3.1999999999999997,3.7],[2.2,-3.1999999999999997,3.7]]),e.rail([[-2.2,-3.1999999999999997,3.7],[-6,-3.1999999999999997,3.7]]),e.ladder([-5,-5.3999999999999995,4.75],[-5,-2.9999999999999996,4.4])}),e.build()}();this.lg=[0,1].map(()=>a(o,this.g,r)),this.jk=[0,1].map(()=>a(s)),this.ft=[0,1].map(()=>a(l)),this.pin=[0,1].map(e=>[[-1,-2.3],[-1,1.7],[1,-2.3],[1,1.7]].map(([t,n])=>{let r=a(c,this.jk[e]);return r.position.set(t*4.12,n,0),r.userData.s=t,r})),this.slide=[0,0],this.pist=[0,1,2,3].map(()=>{let e=new _2;return e.wear=!0,e.cyl(0,.5,0,.6,.6,1,3816768,Y,0,0,0,12),a(e.build())}),this.rods=[0,1,2,3].map(()=>{let e=new _2;return e.wear=!0,e.cyl(0,.5,0,.34,.34,1,0xb0b4b8,[.15,1,1],0,0,0,10),a(e.build())}),this.arms=[0,1].map(e=>({a:a(m4(0)),b:a(m4(1)),c:a(m4(2)),tip:null,dr:0})),this.dp={x:0,z:0,vx:0,vz:0},this.gyroA=0,this.arm=[{e:0},{e:0}],this.jit=0,this.pv=new I,this.hv=new I,this.kelly=a((()=>{let e=new _2;e.wear=!0,e.cyl(0,12,0,.5,.5,24,q,Y,0,0,0,12);for(let t=0;t<6;t++)e.cyl(0,2+t*4,0,.72,.72,.6,K,Y,0,0,0,12);return e.build()})(),this.pel),this.drA=0,this.gear=Object.values(_4).map(e=>{let t=e.geo();return{on:e.on,k:0,m:e.at===`pel`?[a(t,this.pel)]:[0,1].map(n=>a(t,this[e.at][n]))}}),this.decal();for(let e of this.lg)this.signs(e)}decal(){let e=document.createElement(`canvas`);e.width=2048,e.height=512;let t=e.getContext(`2d`);t.scale(2,2),t.clearRect(0,0,1024,256),t.fillStyle=`#1f2224`,t.font=`900 220px "Noto Sans CJK TC","Noto Sans TC",sans-serif`,t.textBaseline=`middle`,t.fillText(`整地－07`,20,135),t.globalCompositeOperation=`destination-out`;for(let e=0;e<900;e++)t.beginPath(),t.arc(Math.random()*1024,Math.random()*256,Math.random()*5,0,7),t.fill();let n=new Ec(e);n.colorSpace=ht,n.anisotropy=8;for(let e of[-1,1]){let t=new xs(new _l(11,2.75),e2({map:n,transparent:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-4,depthWrite:!1},{key:`decal`}));t.position.set(-.3,4.7,e*14.56),e<0&&(t.rotation.y=Math.PI),t.layers.enable(1),this.pel.add(t)}}signs(e){let t=(e,t,n)=>{let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=r.getContext(`2d`);i.textAlign=`center`,i.textBaseline=`middle`,n(i),i.globalCompositeOperation=`destination-out`;for(let n=0;n<e*t/700;n++)i.globalAlpha=.5+Math.random()*.5,i.beginPath(),i.arc(Math.random()*e,Math.random()*t,Math.random()**3*9,0,7),i.fill();let a=new Ec(r);return a.colorSpace=ht,a.anisotropy=8,a},n=`"Noto Sans CJK TC","Noto Sans TC",sans-serif`;this.sgT||=[t(512,384,e=>{e.fillStyle=`#c99a1e`,e.fillRect(6,6,500,372),e.fillStyle=`#1b1c1d`,e.fillRect(20,20,472,150),e.fillStyle=`#c99a1e`,e.font=`900 128px `+n,e.fillText(`危險`,256,98),e.fillStyle=`#1b1c1d`,e.font=`900 92px `+n,e.fillText(`人員勿近`,256,232),e.font=`700 50px `+n,e.fillText(`落腳範圍 100 公尺`,256,326)}),t(128,2048,e=>{e.fillStyle=`#d8d4c6`,e.fillRect(0,0,128,2048),e.fillStyle=`#1b1c1d`;for(let t=0;t<60;t++)e.fillRect(0,2048-(t+1)*34.13,t%5?34:64,t%5?6:10);e.font=`900 58px `+n;for(let t=1;t<12;t++)e.fillText(String(t*5),88,2048-t*5*34.13+4)})];let r=e=>(this.sgM||=[])[e]||=e2({map:this.sgT[e],transparent:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-4,depthWrite:!1,side:2},{key:`decal`}),i=(t,n,i,a,o,s,c)=>{let l=new xs(new _l(n,i),r(t));l.position.set(a,o,s),l.rotation.y=c,l.layers.enable(1),l.frustumCulled=!1,e.add(l)};for(let e of[-1,1])i(0,2.5,1.88,e*2.79,6.15,0,e*Math.PI/2),i(1,.8,60,e*3.06,41,-1.72,e*Math.PI/2)}bone(e,t,n,r){let i=t.clone().sub(n).normalize(),a=new I().crossVectors(r,i).normalize(),o=new I().crossVectors(i,a);e.matrixAutoUpdate=!1,e.matrix.makeBasis(o,i,a).setPosition(t),e.matrixWorldNeedsUpdate=!0}span(e,t,n){let r=n.clone().sub(t),i=r.length();e.position.copy(t),e.quaternion.setFromUnitVectors(g4,r.divideScalar(i)),e.scale.set(1,i,1)}update(e,t,n){let r=e.pelvis,i=e.yaw,a=e=>Math.sign(e)*(Math.abs(e)<.35?Math.abs(e):.35+(Math.abs(e)-.35)*.2),o={p:a(e.lean.p),r:a(e.lean.r),vp:e.lean.vp,vr:e.lean.vr};if(!isFinite(r.x))return;let s=new I(Math.cos(i),0,Math.sin(i)),c=new I(-Math.sin(i),0,Math.cos(i));if(this.lastP&&Math.hypot(r.x-this.lastP.x,r.z-this.lastP.z)>12)for(let e of this.arms)e.tip=null;this.lastP={x:r.x,z:r.z},e.strikeT!==this.lastSt&&(this.lastSt=e.strikeT,this.jit=1),this.jit*=Math.exp(-n/.28);let l=(Math.sin(t*47)*.5+Math.sin(t*71+1)*.4)*this.jit*.34;if(n>0){let t=this.whip.value,r=this.wv,i=this.pl,a=Math.max(1,Math.ceil(n/.02)),s=n/a,c=o.vp-i.vp,l=o.vr-i.vr,u=e.dropV-i.dv;i.vp=o.vp,i.vr=o.vr,i.dv=e.dropV,r.x+=-c*120-u*.5,r.z+=l*110;for(let e=0;e<a;e++)r.x+=(-t.x*26-r.x*.75)*s,r.z+=(-t.y*26-r.z*.75)*s,t.x=z(t.x+r.x*s,-4,4),t.y=z(t.y+r.z*s,-4,4)}let u=e.mode===`walk`?Math.sin(e.t/e.stepT*Math.PI)*(e.st?-1:1)*.035:0,d=new pn().setFromAxisAngle(c,o.p*-1).premultiply(new pn().setFromAxisAngle(s,o.r)),f=new pn().setFromAxisAngle(g4,-i+u);if(this.pel.position.set(r.x,r.y+l*.3,r.z),this.pel.quaternion.copy(d).multiply(f),o.p*o.p+o.r*o.r>.02){let e=99,t=this.pv;for(let[n,r]of a4)for(let i of[-1,1])t.set(n,r,i*14.5).applyQuaternion(this.pel.quaternion),e=Math.min(e,t.y);this.pel.position.y=Math.max(this.pel.position.y,U(r.x,r.z)-1.8-e)}this.pel.updateMatrixWorld(!0),this.gyroA+=n*(e.reboot>0?3:9+e.inst*26),this.gyro.rotation.y=this.gyroA,this.gyro.rotation.z=z(-o.p*.8,-.3,.3),this.gyro.rotation.x=z(o.r*.8,-.3,.3);let p=e.com.vx-(this.pvx??e.com.vx),m=e.com.vz-(this.pvz??e.com.vz);if(this.pvx=e.com.vx,this.pvz=e.com.vz,n>0){let e=this.dp;-o.p;let t=o.r;e.vx+=(-(e.x+o.p)*1.1-e.vx*.25-(p*s.x+m*s.z)/22/n*n)*n-(p*s.x+m*s.z)*.02,e.vz+=(-(e.z+t)*1.1-e.vz*.25)*n-(p*c.x+m*c.z)*.02,e.x=z(e.x+e.vx*n,-.6,.6),e.z=z(e.z+e.vz*n,-.6,.6),this.drill.rotation.set(-e.z,0,e.x)}let h=e.mode===`drill`?V(1.5,6.2,e.modeT):e.probeK;this.drA+=n*(.15+7*h*h),this.drill.rotation.set(this.drill.rotation.x*(1-h),this.drA,this.drill.rotation.z*(1-h)),this.drill.position.y=this.kelly.position.y=B(1,Math.min(1,U(r.x,r.z)-r.y+25.2-(e.mode===`drill`?5:1.5)),h),this.kelly.position.x=-1.5,this.kelly.rotation.y=this.drA;{let t=e.fall;if(!(e.mode===`down`||e.mode===`fall`&&t.crashT!==void 0))this.derA=this.derV=0;else if(n>0&&e.modeT-(e.mode===`fall`?t.crashT:-9)>.55){let e=this.dtip||=new I,t=Math.ceil(n/.02);for(let e=0;e<t;e++)this.derV+=(.1+.55*Math.sin(this.derA+.35))*n/t,this.derA+=this.derV*n/t;e.set(f4,50,0),this.derM.localToWorld(e);let r=U(e.x,e.z);e.y<r+.6&&this.derV>0&&(this.derV>.12&&this.ev.push({k:`der`,x:e.x,y:r,z:e.z,s:this.derV}),this.derV*=-.16),e.y<r+.3&&(this.derV=Math.min(this.derV,0),this.derA-=Math.min(.02,(r+.3-e.y)/45))}let r=t.fw??1,i=t.lt??0,a=this.pv.set(f4+3.9*r,8.5,3.5*i);this.der.quaternion.setFromAxisAngle(this.hv.set(i,0,-r).normalize(),this.derA),this.der.position.copy(a),this.derM.position.copy(a).negate(),this.kelly.visible=this.derA<.03,this.der.updateMatrixWorld(!0)}if(this.lastM!==e){this.lastM=e;for(let t of this.gear)t.k=+!!t.on.some(t=>e.learned[t])}let g=e.mode===`stumble`&&e.fall.hit&&e.modeT-e.fall.hitT>7.2;for(let t of this.gear){let r=+!!t.on.some(t=>e.learned[t]||g&&e.learnNow.includes(t));t.k=H(t.k,r,1.3,n);let i=t.k>.01,a=Math.max(.01,t.k*(1+.5*(1-t.k)*t.k));for(let e of t.m)e.visible=i,e.scale.setScalar(a)}e.feet.forEach((t,r)=>{let i=r?1:-1,a=new I(0,-1,i*r4).applyMatrix4(this.pel.matrixWorld),o=new I(Math.cos(t.yaw),0,Math.sin(t.yaw)),c=new I(-Math.sin(t.yaw),0,Math.cos(t.yaw)),l=new pn().setFromAxisAngle(c,t.pitch*-1).multiply(new pn().setFromAxisAngle(o,t.roll)).multiply(new pn().setFromAxisAngle(g4,-t.yaw)),u=t.pitch>0?6.5:-6.5,d=new I(-u,n4,0).applyQuaternion(l).add(new I(u,0,0).applyAxisAngle(g4,-t.yaw)),f=new I(t.x,t.y,t.z).add(d);this.ft[r].position.copy(f),this.ft[r].quaternion.copy(l);let p=f.clone().sub(a),m=p.length();m>67&&(this.over=Math.max(this.over||0,m-67),p.multiplyScalar(67/m),m=67,f.copy(a).add(p),this.ft[r].position.copy(f));let h=f.clone().multiplyScalar(2).sub(a);this.bone(this.lg[r],f,h,s),this.bone(this.jk[r],a,f,s);{let t=n>0&&this.slide[r]?(m-this.slide[r])/n:0;if(e.mode!==`walk`&&e.mode!==`drill`&&t<-2.5&&t>-60)for(let e of[-1,1])this.ev.push({k:`grind`,p:new I(e*3.3,-4.2,i*2.3).applyMatrix4(this.jk[r].matrix),v:-t,dt:n})}this.slide[r]=m;for(let e of this.pin[r])e.rotation.z=e.userData.s*m/.8;[-1,1].forEach((e,t)=>{let n=new I(e>0?9.6:-9.2,2.2,i*r4).applyMatrix4(this.pel.matrixWorld),a=new I(e*4.6,-4.8,0).applyMatrix4(this.jk[r].matrix),o=n.clone().lerp(a,.55);this.span(this.pist[r+t*2],n,o),this.span(this.rods[r+t*2],o,a)})});let _=e.brace||0,v=e.fall;this.arms.forEach((t,i)=>{let a=i?1:-1,o=new I(15.4,1.2,a*7.2).applyMatrix4(this.pel.matrixWorld),l=new I(23.5+(e.mode===`walk`?Math.sin((e.t-.5)/e.stepT*Math.PI)*(e.st===i?1:-1)*.5:0)+e.inst*3,-12.5+e.drop*.8+Math.abs(e.inst)*6,a*(6.65+e.inst*9)).applyMatrix4(this.pel.matrixWorld),u=l;if(_>.01&&v){let e=r.x+v.dx*21+c.x*a*11+s.x*4,i=r.z+v.dz*21+c.z*a*11+s.z*4,o=U(e,i)+2.8-(t.dig||0);t.hit?t.dig=(t.dig||0)+(1.7-(t.dig||0))*(1-Math.exp(-n/.45)):_>.8&&t.pos&&t.pos.y-4.7<U(t.pos.x,t.pos.z)+.9&&(t.hit=!0,this.ev.push({k:`dig`,x:t.pos.x,y:U(t.pos.x,t.pos.z),z:t.pos.z,yaw:Math.atan2(s.z,s.x)})),u=l.clone().lerp(new I(e,Math.max(o,r.y-34),i),V(0,1,_))}else t.hit=!1,t.dig=0;t.tip||=u.clone(),t.tip.lerp(u,1-Math.exp(-n/(_>.1?.25:.45)));let d=t.tip.clone().sub(o),f=d.length();f>33.3&&(d.multiplyScalar(33.3/f),f=33.3),f<6&&(f=6);let p=d.clone().normalize(),m=Math.acos(z((324+f*f-240.25)/(36*f),-1,1)),h=new I(0,1,0).addScaledVector(s,.55);h.addScaledVector(p,-h.dot(p)).normalize();let g=o.clone().addScaledVector(p,18*Math.cos(m)).addScaledVector(h,18*Math.sin(m)),y=o.clone().addScaledVector(p,f),b=(e,t,n)=>{let r=n.clone().sub(t).normalize(),i=new I().crossVectors(r,g4).normalize(),a=new I().crossVectors(i,r);e.matrixAutoUpdate=!1,e.matrix.makeBasis(r,a,i).setPosition(t),e.matrixWorldNeedsUpdate=!0};b(t.a,o,g),b(t.b,g,y);let x=new I(s.x,-.15-_*.5,s.z).normalize(),S=new I().crossVectors(x,g4).normalize(),C=new I().crossVectors(S,x);t.c.matrixAutoUpdate=!1,t.c.matrix.makeBasis(x,C,S).setPosition(y),t.c.matrixWorldNeedsUpdate=!0,t.pos=y}),this.blink.value=e.reboot>0||e.mode===`down`?0:Math.max(0,Math.sin(t*2.2))**12,this.gyro.visible=!0}},y4=class{constructor(e,t=1024){this.mech=e,this.rt=new or(t,t,{generateMipmaps:!0,minFilter:c,depthBuffer:!0}),this.sc=new xi,this.sc.overrideMaterial=new rs({color:0xffffff,side:2}),this.sc.matrixWorldAutoUpdate=!1,this.sc.children=[e.g],this.cam=new pd(-78,78,78,-78,1,400),this.cc=new yi}render(e,t){let n=this.cam,r=this.mech.pel.position,i=t.uSun.value;this.mech.g.updateMatrixWorld(!0),n.position.copy(r).addScaledVector(i,200),n.lookAt(r),n.updateMatrixWorld(),t.uMSm.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let a=e.getRenderTarget(),o=e.getClearAlpha(),s=e.shadowMap.autoUpdate;e.getClearColor(this.cc),e.setClearColor(0,1),e.shadowMap.autoUpdate=!1,e.setRenderTarget(this.rt),e.clear(),e.render(this.sc,n),e.setRenderTarget(a),e.setClearColor(this.cc,o),e.shadowMap.autoUpdate=s,t.tMS.value=this.rt.texture}},b4=[.9,0,0],x4=[.35,.05,0],S4=[.88,0,4],C4=[.9,0,5],w4=[.85,0,6],T4=[.93,0,7],E4=[.92,0,8],e3=[.62,0,9],t3=[.95,0,10],n3=[.5,.05,11],r3=[.9,0,12],i3=[.85,0,13],a3=9856330,o3=5798284,s3=3752014,c3=2042919,l3=0xb03a4e,u3=0xdccfb2,d3=0xcfba88,f3=9400126,p3=0xd9d2c0,m3=.38,h3=.36,g3=.265,_3=.235,v3=.088,y3=.395,b3=.166,x3=[[0,0,0],[.025,.537,0]];for(let[e,t]of[[-.03,v3],[-.41000000000000003,v3],[-.77,v3],[y3,b3],[.13,b3]])for(let n of[-1,1])x3.push([0,e,n*t]);var S3=class{constructor(){this.p=[],this.c=[],this.k=[],this.r=[],this.i=[],this.b=[],this.w=[],this.e=[],this.fl=[]}loft(e,t,n,r,i,{seg:a=16,sub:o=4,fold:s,minY:c=-9,close:l=0,uv:u,fly:d}={}){let f=(e,t,n,r,i)=>.5*(2*t+(n-e)*i+(2*e-5*t+4*n-r)*i*i+(3*t-e-3*n+r)*i*i*i),p=e.length,m=[];for(let t=0;t<p-1;t++)for(let n=0;n<o;n++)m.push(e[0].map((r,i)=>f(e[Math.max(0,t-1)][i],e[t][i],e[t+1][i],e[Math.min(p-1,t+2)][i],n/o)));m.push(e[p-1]);let h=new yi(n),g=new I(...t),_=new I,v=new I,y=0,b=this.p.length/3;m.forEach((e,t)=>{let n=m[Math.max(0,t-1)],o=m[Math.min(m.length-1,t+1)];_.set(o[0]-n[0],o[1]-n[1],o[2]-n[2]).normalize(),v.crossVectors(_,g).normalize();let l=new I().crossVectors(v,_).normalize();t&&(y+=Math.hypot(e[0]-m[t-1][0],e[1]-m[t-1][1],e[2]-m[t-1][2])),a&&this.e.push(b+t*(a+1),b+t*(a+1)+a);for(let n=0;n<=a;n++){let o=n/a*Math.PI*2,f=s?s(o%6.2831853,y,t/(m.length-1)):0,p=Math.cos(o)*(Math.max(5e-4,e[3])+f),g=Math.sin(o)*(Math.max(5e-4,e[4])+f),_=e[0]+v.x*p+l.x*g,b=Math.max(c,e[1]+v.y*p+l.y*g),x=e[2]+v.z*p+l.z*g;this.p.push(_,b,x),this.c.push(h.r,h.g,h.b),this.k.push(...r);{let t=u?u(o,y):[o*(e[3]+e[4])*.5,y];this.r.push(t[0],t[1],0)}this.fl.push(d?d(o,t/(m.length-1)):0);let[S,C,w]=i(_,b,x,y);this.b.push(S,C),this.w.push(w)}});let x=m.length;for(let e=0;e<x-1;e++)for(let t=0;t<a;t++){let n=a+1,r=b+e*n+t,i=r+1;this.i.push(r,r+n,i,i,r+n,i+n)}if(l)for(let e=1;e<a-1;e++){let t=b+(x-1)*(a+1);this.i.push(t,t+e,t+e+1)}return{b0:b,m:x,seg:a}}at(e,t,n){let r=(t/6.2831853%1+1)%1*e.seg,i=z(n)*(e.m-1),a=Math.min(e.seg-1,Math.floor(r)),o=Math.min(e.m-2,Math.floor(i)),s=r-a,c=i-o,l=e.seg+1,u=[[e.b0+o*l+a,(1-s)*(1-c)],[e.b0+o*l+a+1,s*(1-c)],[e.b0+(o+1)*l+a,(1-s)*c],[e.b0+(o+1)*l+a+1,s*c]],d=(e,t,n)=>u.reduce((r,[i,a])=>r+e[i*t+n]*a,0),f=[0,1,2].map(e=>d(this.p,3,e)),p=[0,0,0];for(let t=0;t<e.seg;t+=4)for(let n=0;n<3;n++)p[n]+=this.p[(e.b0+o*l+t)*3+n]/Math.ceil(e.seg/4);let m=new I(f[0]-p[0],(f[1]-p[1])*.2,f[2]-p[2]).normalize(),h=u.reduce((e,t)=>t[1]>e[1]?t:e)[0];return{P:f,N:m,r:[d(this.r,3,0),d(this.r,3,1)],b:[this.b[h*2],this.b[h*2+1]],w:d(this.w,1,0),f:d(this.fl,1,0)}}put(e,t,n,r,i=1){this.p.push(e.P[0]+e.N.x*t,e.P[1]+e.N.y*t,e.P[2]+e.N.z*t),this.c.push(n.r*i,n.g*i,n.b*i),this.k.push(...r),this.r.push(...e.r,0),this.b.push(...e.b),this.w.push(e.w),this.fl.push(e.f)}patch(e,t,n,r,i,a,o,s,c,l,u=.06,d=.05){let f=new yi(c),p=this.p.length/3,m=(e,t)=>{let n=[0,t*.25,t,t*1.6];for(let r=1;r<e;r++)n.push(t*1.6+(1-t*3.2)*r/e);return n.push(1-t*1.6,1-t,1-t*.25,1),n},h=m(a,u),g=m(o,d);for(let a of g)for(let o of h){let c=Math.min(Math.min(o,1-o)/u,Math.min(a,1-a)/d);this.put(this.at(e,B(t,n,o),B(r,i,a)),c<.01?4e-4:s,f,l,c<.01?.42:Math.abs(c-1)<.02?.62:1)}let _=h.length;for(let e=0;e<g.length-1;e++)for(let t=0;t<_-1;t++){let n=p+e*_+t;this.i.push(n,n+_,n+1,n+1,n+_,n+_+1)}}dot(e,t,n,r,i,a,o){let s=new yi(a),c=this.at(e,t,n),l=this.p.length/3,u=new I(0,1,0).cross(c.N).normalize(),d=c.N.clone().cross(u);this.put(c,i*.7,s,o,.6);for(let[e,t,n]of[[.45,i*.7,.8],[.72,i,1.15],[1,i*.55,.9],[1.04,-.001,.4]])for(let i=0;i<12;i++){let a=i/12*6.2832,l=Math.cos(a)*r*e,f=Math.sin(a)*r*e;this.put({...c,P:[c.P[0]+u.x*l+d.x*f,c.P[1]+u.y*l+d.y*f,c.P[2]+u.z*l+d.z*f]},t,s,o,n)}for(let e=0;e<12;e++){this.i.push(l,l+1+e,l+1+(e+1)%12);for(let t=0;t<3;t++){let n=l+1+t*12+e,r=l+1+t*12+(e+1)%12;this.i.push(n,n+12,r,r,n+12,r+12)}}}build(){let e=this.p.length/3,t=new Float32Array(this.p),n=new vo;this.n=e,this.A=new Float32Array(e*6);for(let n=0;n<e;n++)for(let e=0;e<2;e++){let r=x3[this.b[n*2+e]];for(let i=0;i<3;i++)this.A[n*6+e*3+i]=t[n*3+i]-r[i]}return this.I=new Uint16Array(this.i),this.B=new Uint8Array(this.b),this.Wt=new Float32Array(this.w),this.P=t,this.N=new Float32Array(e*3),n.setAttribute(`position`,this.pa=new to(t,3).setUsage(bt)),n.setAttribute(`normal`,this.na=new to(this.N,3).setUsage(bt)),n.setAttribute(`color`,new L(this.c,3)),n.setAttribute(`aMat`,new L(this.k,3)),n.setAttribute(`aRest`,new L(this.r,3)),n.setIndex(new to(this.I,1)),this.g=n}pose(e,t=0,n=0,r=null,i=null){let{A:a,B:o,Wt:s,P:c,N:l,I:u,n:d}=this;for(let l=0;l<d;l++){let u=s[l],d=e[o[l*2]],f=e[o[l*2+1]],p=l*6,m=a[p],h=a[p+1],g=a[p+2],_=0,v=0,y=0;if(u>0&&(_=u*(d[0]*m+d[4]*h+d[8]*g+d[12]),v=u*(d[1]*m+d[5]*h+d[9]*g+d[13]),y=u*(d[2]*m+d[6]*h+d[10]*g+d[14])),u<1){let e=1-u;m=a[p+3],h=a[p+4],g=a[p+5],_+=e*(f[0]*m+f[4]*h+f[8]*g+f[12]),v+=e*(f[1]*m+f[5]*h+f[9]*g+f[13]),y+=e*(f[2]*m+f[6]*h+f[10]*g+f[14])}let b=this.fl[l];if(b&&n){let e=b*n,a=this.r[l*3]*34,o=this.r[l*3+1]*26,s=e*(Math.sin(t*11+a-o)*.6+Math.sin(t*17.3-a*1.7-o)*.4),c=-e*(.7+.7*Math.sin(t*9+a*.8-o));_+=i.x*s+r.x*c,y+=i.z*s+r.z*c,v+=e*.5*Math.sin(t*12+a*1.3-o)}c[l*3]=_,c[l*3+1]=v,c[l*3+2]=y}l.fill(0);for(let e=0;e<u.length;e+=3){let t=u[e]*3,n=u[e+1]*3,r=u[e+2]*3,i=c[n]-c[t],a=c[n+1]-c[t+1],o=c[n+2]-c[t+2],s=c[r]-c[t],d=c[r+1]-c[t+1],f=c[r+2]-c[t+2],p=a*f-o*d,m=o*s-i*f,h=i*d-a*s;for(let e of[t,n,r])l[e]+=p,l[e+1]+=m,l[e+2]+=h}let f=this.e;for(let e=0;e<f.length;e+=2)for(let t=0;t<3;t++){let n=f[e]*3+t,r=f[e+1]*3+t;l[n]=l[r]=l[n]+l[r]}for(let e=0;e<d*3;e+=3){let t=1/(Math.hypot(l[e],l[e+1],l[e+2])||1);l[e]*=t,l[e+1]*=t,l[e+2]*=t}this.pa.needsUpdate=this.na.needsUpdate=!0}},C3=(e,t,n)=>Math.exp(-(((e-t)/n)**2));function w3(e,t){let n=new _2,r=-e,i=p3,a={open:.55,hold:.3,grip:1}[t];n.add(new vl(.036,16,12),.001,-.04,0,0,0,0,i,t3,.98,1.2,.5),n.rod([0,.014,0],[0,-.03,0],.025,i,t3,14,.03);let o=(e,t,r,a)=>{n.rod(e,t,r,i,t3,9,a),n.add(new vl(a*1.02,9,7),...t,0,0,0,i,t3)};for(let e=0;e<4;e++){let s=.026-e*.0166,c=[.034,.038,.036,.029][e],l=[s,-.07,0];if(n.add(new vl(.0096,9,7),...l,0,0,0,i,t3),t===`grip`){let e=[s,-.07-c*.85,r*.01],t=[s,-.074-c*.85,r*.038],n=[s,-.072,r*.046];o(l,e,.0095,.009),o(e,t,.009,.0084),o(t,n,.0084,.0076)}else{let e=[s*1.05,-.07-c,r*.012*a],t=[s*1.04,-.07-c-.026*(1-.3*a),r*.034*a];o(l,e,.0095,.0088),o(e,t,.0087,.0074)}}let s=t===`grip`?[[.028,-.024,r*.006],[.04,-.056,r*.026],[.022,-.078,r*.046]]:t===`hold`?[[.028,-.024,r*.004],[.052,-.05,r*.018],[.05,-.08,r*.044]]:[[.028,-.024,0],[.046,-.056,r*.012],[.046,-.082,r*.026]];return o(s[0],s[1],.011,.01),o(s[1],s[2],.0098,.0082),n}var T3=e=>{let t=e.build?e.build():e;return t.setAttribute(`aRest`,new to(t.attributes.position.array.slice(),3)),t},E3={p:new I(.5,1.1,0),r:.165,d:new I(-.52,.854,0).normalize()},e6=[.1,.945],t6=(e=>[e.r,e.g,e.b].map(e=>e.toFixed(4)).join(`,`))(new yi(u3)),n6=(e=0,t=0,n=0)=>new I(e,t,n),r6=n6(0,1,0),i6=class{constructor(e){this.g=new fi,e.add(this.g);let t=e2({vertexColors:!0,side:2},{key:`farmer`,noSnow:!0,vpars:`attribute vec3 aMat; attribute vec3 aRest; varying vec3 vMt; varying vec3 vLP;`,vert:`vec3 transformed=position; vMt=aMat; vLP=aRest;`,fpars:`varying vec3 vMt; varying vec3 vLP; vec2 cyl2(){ return vLP.z==0.?vLP.xy:vec2(atan(vLP.z,vLP.x+.012)*.1,vLP.y); }`,color:`{ vec3 c=diffuseColor.rgb; gRough=vMt.x; float fl=vMt.z,op=0.; if(fl>13.5){ op=vMt.y; fl=op>1.?5.:9.; if(op>1.){ c=vec3(${t6}); gRough=.9; } } vec2 cy=cyl2(); float w=n2(vLP.xy*260.)*.5+n2(vLP.zy*260.+7.)*.5,nb=n2(cy*21.)*.6+n2(cy*47.)*.4;
        if(fl>3.5&&fl<4.5){ // 袖套：小碎花
          vec2 f=cy*vec2(34.,34.); f.x+=.5*mod(floor(f.y),2.); vec2 id=floor(f),q=fract(f)-.5+(hash22(id)-.5)*.3; float r=length(q),pe=.24+.07*cos(atan(q.y,q.x)*5.+hash22(id).x*6.); c=mix(c,hash22(id).y>.45?vec3(.80,.70,.62):vec3(.66,.36,.10),smoothstep(pe,pe-.08,r)*.92); c=mix(c,vec3(.55,.32,.04),smoothstep(.10,.05,r)); vec2 q2=fract(f+vec2(.5,.45))-.5; c=mix(c,vec3(.10,.20,.09),smoothstep(.13,.08,length(q2*vec2(1.,2.)))*.8); c*=.80+.3*w; }
        else if(fl>4.5&&fl<5.5){ // 包巾：大朵小朵的花
          vec2 f=cy*vec2(31.,31.); f.x+=.5*mod(floor(f.y),2.); vec2 id=floor(f),q=fract(f)-.5+(hash22(id+3.)-.5)*.22; float r=length(q),big=step(.30,hash22(id).x),pe=mix(.17,.33,big)+mix(.03,.075,big)*cos(atan(q.y,q.x)*5.+hash22(id).y*6.); c=mix(c,hash22(id+7.).y>.38?mix(vec3(.46,.085,.10),vec3(.62,.20,.20),smoothstep(.1,.3,r)):vec3(.085,.21,.27),smoothstep(pe,pe-.09,r)*.92); c=mix(c,vec3(.72,.55,.25),smoothstep(.09,.04,r)*big); vec2 q2=fract(f+vec2(.42,.55))-.5; c=mix(c,vec3(.10,.22,.11),smoothstep(.15,.09,length(q2*vec2(1.,2.1)))*.8); c*=.80+.28*w; if(op>0.){ float e=(op-1.)*22.; c*=mix(.80,1.,smoothstep(0.,.5,e))*(1.-.38*smoothstep(.5,.0,abs(e-2.6))*step(.35,fract(cy.x*210.))); } }
        else if(fl>5.5&&fl<6.5){ float an=atan(vLP.z,vLP.x+(vLP.x<-.13?.205:.004)),rr=length(vec2(vLP.x+(vLP.x<-.13?.205:.004),vLP.z)); float rg=vLP.x<-.13?vLP.y*95.:(rr+vLP.y*.8)*150.; float wv=sin(rg*6.283*.5)*sin(an*70.+3.14*floor(rg)); c*=.78+.24*smoothstep(-.6,.8,wv)+.14*(n2(vec2(an*24.,rg))-.5); c*=.86+.22*nb; }
        else if(fl>6.5&&fl<8.5){ float tp=(cy.x+cy.y)*2600.,tw=1.-smoothstep(.7,1.8,fwidth(tp)); c*=.84+.22*w+.08*sin(tp)*.5*tw; c*=.84+.30*nb; if(fl<7.5) c=mix(c,vec3(.12,.085,.055),smoothstep(.30,.52,cy.y+nb*.22-.10)*.55); else { c=mix(c,c*1.25+.015,smoothstep(.55,.8,nb)*.4); if(vLP.z==0.&&c.b>c.r*1.2){ float bk=smoothstep(.16,.02,abs(n2(cy*vec2(5.,7.)+4.)-.5)*2.); c*=1.-.16*bk; c=mix(c,vec3(.13,.10,.07),smoothstep(.40,.62,cy.y+nb*.2-.1)*.35); } } }
        else if(fl>8.5&&fl<9.5){ c*=.88+.18*n2(vLP.yz*75.+vLP.x*40.)+.08*(w-.5); c*=1.-.14*smoothstep(.55,.75,n2(vec2(vLP.y*420.,vLP.z*60.))); gRough=.55+.15*w; }
        else if(fl>9.5&&fl<10.5){ c*=.80+.26*w; c=mix(c,vec3(.20,.15,.10),smoothstep(.45,.75,nb+(-vLP.y-.06)*3.)*.45); }
        else if(fl>10.5&&fl<11.5){ // 舊烤漆：褪色、碰掉的漆、底下濺上來的泥
          float e=n2(vLP.xy*13.+vLP.z*9.)*.55+n2(vLP.zy*31.+vLP.x*17.)*.45,h=vWP.y-groundH(vWP.xz); c=mix(c*(.72+.45*n2(vLP.xz*5.+vLP.y*3.)),vec3(dot(c,vec3(.33)))*1.3+.02,.12); float ch=smoothstep(.66,.72,e); c=mix(c,vec3(.115,.058,.032)*(.7+.6*w),ch*.9); float md=smoothstep(.78,.18,h+e*.55-.12); c=mix(c,vec3(.135,.100,.066)*(.75+.5*e),md*.82); gRough=mix(gRough,.92,max(md,ch)); }
        else if(fl>11.5&&fl<12.5){ float al=abs(dFdx(vLP.x))+abs(dFdy(vLP.x)); float g=n2(vec2((vLP.x+vLP.z*.3)*4.,(vLP.y*1.+vLP.z)*95.)),g2=n2(vec2(vLP.x*1.3+7.,vLP.z*22.+vLP.y*30.)); c*=.55+.62*g*.6+.45*g2*.6; c=mix(c,vec3(.26,.235,.20)*(.6+.6*g),.35); c=mix(c,vec3(.10,.075,.05),smoothstep(.55,.85,n2(vLP.xz*6.+vLP.y*8.))*.5); }
        else if(fl>12.5){ float e=n2(vLP.xy*17.+vLP.z*13.)*.6+n2(vLP.xy*47.)*.4,rr=length(vLP.xy); c*=.8+.5*e; c=mix(c,vec3(.155,.118,.078)*(.7+.6*w),smoothstep(.34,.70,e+.10*gW.x)*.72); }
        else if(vMt.x<.4&&c.g<.05&&vMt.x>.3){ float md=smoothstep(.155,.27,vLP.y+n2(vLP.xy*38.)*.06)*step(vLP.z,0.); c=mix(c,vec3(.115,.082,.052),md*.75); gRough=mix(.30,.85,md)+.1*nb; } else if(vMt.x>.3) c*=.86+.26*w; diffuseColor.rgb=c; }`,normal:`{ float fl=vMt.z; if(fl>13.5) fl=vMt.y>1.?5.:9.; bool cl=(fl>3.5&&fl<5.5)||(fl>6.5&&fl<8.5); if(cl||fl>9.5&&fl<10.5){ float fd=1.-smoothstep(3.5,13.,distance(vWP,uCam)); vec2 cy=cyl2(); float h; if(cl){ float a1=n2(cy*vec2(7.,4.)+3.),a2=n2(vec2(cy.x*13.+cy.y*5.,cy.y*6.-cy.x*2.)+a1*1.4),a3=n2(vec2(cy.x*8.-cy.y*7.,cy.y*30.+cy.x*9.)+a1*1.6); h=a2*.0095+(fl>6.5&&fl<7.5?1.9:1.)*a3*a3*.0062+n2(cy*vec2(120.,120.))*.0003; } else h=n2(vLP.xy*240.)*.0005+n2(vLP.zy*240.)*.0005; h*=fd; vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px); float dt=dot(px,r1); vec3 gn=abs(dt)*normal-sign(dt)*(dFdx(h)*r1+dFdy(h)*r2); float ln=length(gn); if(ln>1e-14) normal=gn/ln; } }`,metal:`metalnessFactor=vMt.z>13.5?0.:vMt.y;`,post:`if(vMt.z>2.5&&vMt.z<3.5) gl_FragColor.rgb=vColor.rgb*5.;`}),n=(e,n=this.g)=>{let r=new xs(e,t);return r.receiveShadow=!0,r.frustumCulled=!1,r.layers.enable(1),n.add(r),r},r=()=>{let e=new di;return this.g.add(e),e},i=()=>[r(),r()];this.bd=n(T3(function(){let e=new _2,t=[[.075,0],[.082,.01],[.096,.1],[.106,.2],[.112,.265],[.116,.27],[.116,.285],[.108,.287],[.102,.2],[.07,.03]].map(([e,t])=>new F(e,t));e.add(new gl(t,26),-.205,.085,0,0,0,.1,f3,w4,.8,1,1.06);for(let t of[.1,.19])e.add(new yl(.096+t*.05,.005,5,26),-.205-t*.1,.085+t,0,Math.PI/2,-.1,0,7164460,b4,.82,1.08,1);for(let t of[-1,1]){let n=[[.12,.115,.148],[.22,.12,.154],[.33,.12,.158],[.395,.108,.146],[.432,.09,.122],[.458,.066,.082]],r=(e,r,i)=>{let a=0;for(;a<n.length-2&&e>n[a+1][0];)a++;let o=z((e-n[a][0])/(n[a+1][0]-n[a][0])),s=B(n[a][1],n[a+1][1],o),c=B(n[a][2],n[a+1][2],o);return[i*(s*Math.sqrt(Math.max(.02,1-(r/c)**2))+.009),e,t*r]},i=new ml([r(.32,.062,-1),r(.39,.07,-1),r(.432,.076,-1),[-.008,.468,t*.08],r(.436,.08,1),r(.39,.086,1),r(.33,.092,1),r(.26,.098,1),r(.2,.112,1),r(.165,.13,1),[0,.15,t*.162],r(.14,.13,-1),r(.135,.08,-1)].map(e=>new I(...e))).getPoints(44).map(e=>e.toArray());for(let t=0;t<i.length-1;t++)e.rod(i[t],i[t+1],.0098,5981744,b4,7),e.add(new vl(.0098,7,5),...i[t+1],0,0,0,5981744,b4)}for(let t=0;t<44;t++){let n=t*2.4,r=.012*Math.sqrt(t),i=-.232+Math.cos(n)*r,a=Math.sin(n)*r,o=.1+t*7%11*.009,s=[i+Math.cos(n)*r*.5,.34+o*.6,a+Math.sin(n)*r*.5];e.rod([i,.3,a],s,.003,6262572,b4,4,.0026),e.rod(s,[i+Math.cos(n)*(r*1.4+.02),.34+o,a+Math.sin(n)*(r*1.4+.02)],.0026,8367674,b4,4,6e-4)}return e}())),this.hd=n(T3(function(){let e=new _2,t=[],n=[],r=[],i=[],a=new yi(a3),o=new yi(0xa85f48),s=new yi;for(let e=0;e<=84;e++)for(let n=0;n<128;n++){let c=n/128*2-1,l=Math.PI*(.52*c+.48*c*c*c),u=Math.PI/2-e/84*Math.PI,d=Math.cos(u),f=d*Math.cos(l),p=Math.sin(u),m=d*Math.sin(l),h=Math.abs(l),g=.04-.055*C3(l,0,.3)+.05*V(.3,.8,h),_=u>.1?(u-.1)/.3:(u-.1)/(.1-(g-.1)),v=Math.hypot(l/.74,_),y=V(.9,1.06,v),b=.08*(1-.2*V(.05,.9,-p)),x=0;x+=.0215*C3(l,0,.15)*C3(u,-.15,.15)+.0125*C3(l,0,.105)*C3(u,.06,.17),x-=.0095*C3(h,.37,.17)*C3(u,.085,.115),x+=.0055*C3(h,.34,.3)*C3(u,.27,.085)+.0065*C3(h,.56,.24)*C3(u,-.1,.16),x+=.005*C3(l,0,.34)*C3(u,-.42,.11)+.0095*C3(l,0,.34)*C3(u,-.74,.17),x-=.0012*C3(h,.62,.05)*C3(u,.08,.1)+.001*C3(u,.4,.015)*C3(l,0,.5);let S=V(.05,-.25,u),C=y*(.0062+.0048*C3(v,1.07,.07)+S*(.0165*C3(l,0,.62)*V(-.25,-.62,u)+.0013*Math.sin(u*15+h*5+Math.sin(l*2.3)*1.6)+.001*Math.sin(l*7+u*6))+.003*V(1.1,2.2,h)*Math.sin(l*5+u*9)*Math.sin(u*7-l*3)),w=x*(1-y*.3)+C;t.push(.012+f*(.098+w),.085+p*(.118+w),m*(b+w)),s.copy(a),s.lerp(o,.22*C3(h,.55,.22)*C3(u,-.05,.15)+.2*C3(l,0,.12)*C3(u,-.05,.1)),s.multiplyScalar(1-.3*C3(h,.37,.15)*C3(u,.115,.07)-.45*V(.78,1,v)),r.push(s.r,s.g,s.b),i.push([.8,v,14])}for(let e=0;e<84;e++)for(let t=0;t<128;t++){let r=e*128+t,i=e*128+(t+1)%128;n.push(r,i,r+128,i,i+128,r+128)}let c=new vo;c.setAttribute(`position`,new L(t,3)),c.setIndex(n),c.computeVertexNormals();let l=c.attributes.normal;for(let n=0;n<t.length;n++)e.p.push(t[n]);for(let t=0;t<l.count;t++)e.n.push(l.getX(t),l.getY(t),l.getZ(t));e.c.push(...r);for(let t of i)e.k.push(...t);e.i.push(...n);for(let t of[-1,1]){let n=.0905,r=.095,i=t*.0315;e.add(new vl(.0118,18,14),n,r,i,0,0,0,7761251,[.25,0,0]),e.add(new vl(.008,18,14),.0948,.0942,i-t*.0012,0,0,0,1708300,[.12,0,0]),e.add(new vl(.013,22,12,0,6.2832,0,1.45),n,r,i,0,0,-.03,8410172,e3),e.add(new vl(.0132,22,2,0,6.2832,1.42,.055),n,r,i,0,0,-.03,2825494,b4),e.add(new vl(.0127,22,10,0,6.2832,1.83,1.2),n,r,i,0,0,.02,8410172,e3);for(let n=0;n<6;n++){let r=.0135+n*.007,i=e=>.1115+.0046*Math.sin(Math.min(1,e*.62+.25)*3)-.005*e*e;e.rod([.1075-n*n*85e-5,i(n/6),t*r],[.1075-(n+1)*(n+1)*85e-5,i((n+1)/6),t*(r+.0072)],n?.0036-n*35e-5:.0022,3485742,b4,6)}}e.add(new vl(.02,12,10),-.102,.015,0,0,0,0,u3,C4,.8,1,1.3);for(let t of[-1,1])e.add(new al(.034,.15,11),-.122,-.055,t*.022,t*-.16,0,-.22,u3,C4,.38,1,1);let u=-.004,d=(t,n,r,i=d3,a=w4)=>{let o=[],s=[];for(let e=0;e<=t;e++)for(let i=0;i<n;i++)o.push(...r(e/t,i/n*6.28318));for(let e=0;e<t;e++)for(let t=0;t<n;t++){let r=e*n+t,i=e*n+(t+1)%n;s.push(r,i,r+n,i,i+n,r+n)}let c=new vo;c.setAttribute(`position`,new L(o,3)),c.setIndex(s),c.computeVertexNormals(),e.add(c,0,0,0,0,0,-.07,i,a)},f=(e,t)=>{let n=.112+.15*e;return[u+Math.cos(t)*n*1.04,.15-.01*e-.046*e*e+(.01*Math.cos(t*2)+.006*Math.sin(t*3+1))*e*e,Math.sin(t)*n]};return d(9,56,f),d(9,56,(e,t)=>{let n=f(e,t);return n[1]-=.006*(1-e),n},0xa9935f),d(1,56,(e,t)=>{let n=f(1,t);return[n[0],n[1]-.003+.006*e,n[2]]},0xb59c62),d(10,40,(e,t)=>{let n=Math.min(1,e/.62),r=Math.max(0,(e-.62)/.38),i=n<1||!r?.113-.017*n:.096*Math.cos(r*1.571);return[u+Math.cos(t)*i*1.08,.146+.078*n+.022*Math.sin(r*1.571)-.016*C3(Math.sin(t)*i,0,.035)*r,Math.sin(t)*i*(1-.1*n*C3(Math.cos(t),1,.6))]}),d(1,40,(e,t)=>[u+Math.cos(t)*.122*e,.151,Math.sin(t)*.116*e],3813150,b4),e.add(new il(.1115,.1165,.024,32,1,!0),u,.16599999999999998,0,0,0,-.07,7288112,E4,1.08,1,1),e}())),this.t=i(),this.s=i(),this.f=i(),this.ua=i(),this.la=i(),this.h=[-1,1].map(e=>({o:n(T3(w3(e,e>0?`hold`:`open`))),g:n(T3(w3(e,`grip`)))})),this.dev=n(T3(function(){let e=new _2;e.box(.002,-.09,-.036,.084,.142,.028,0x9c3226,n3),e.box(.002,-.09,-.0515,.074,.13,.006,0xd9cda6,[.6,.02,0]),e.box(.002,-.122,-.055499999999999994,.05,.034,.004,0xffa838,[.4,0,3]);for(let t of[-.02,.024])e.cyl(t,-.076,-.06,.0115,.0125,.014,2302239,[.5,.1,0],Math.PI/2,0,0,14),e.box(t,-.071,-.0675,.003,.01,.002,0xe8e2d0,b4);for(let t=0;t<4;t++)e.cyl(-.024+t*.0175,-.044,-.056999999999999995,.0052,.0052,.008,[8367674,3116890,0xd08a2a,9417944][t],b4,Math.PI/2,0,0,10);return e.rod([.032,-.158,-.036],[.034,-.3,-.066],.003,0xc0c4c8,[.25,.9,1],7,.0024),e.rod([.034,-.3,-.066],[.036,-.4,-.087],.0022,0xc0c4c8,[.25,.9,1],7,.0014),e.add(new vl(.0042,9,7),.036,-.4,-.087,0,0,0,0xb02a1c,b4),e.cyl(.032,-.16,-.036,.008,.008,.012,2236962,b4,0,0,0,10),e}())),this.sk=function(){let e=new S3,t=(e,t,n)=>Math.sin(e*2+t*46+n)*Math.sin(e-t*17+n*2.3),n=[1,0,0],r=[0,0,1],i=e.loft([[.012,.478,0,.05,.054],[.006,.458,0,.066,.082],[-.002,.432,0,.09,.122],[-.002,.395,0,.108,.146],[.006,.33,0,.12,.158],[.004,.24,0,.12,.154],[-.004,.14,0,.114,.147],[-.004,.05,0,.12,.153],[.004,-.03,0,.138,.168],[.01,-.105,0,.152,.18]],r,o3,E4,(e,t,n)=>[0,n<0?2:3,1-B(.3,.8,V(-.03,.07,e))*V(.06,-.105,t)*V(0,.11,Math.abs(n))],{seg:56,fly:(e,t)=>V(.72,1,t)*.55,sub:5,fold:(e,n,r)=>.0062*t(e,n*.8,1)*V(.12,.5,r)+.0075*Math.sin(e*5+1.1*Math.sin(e*2))*V(.62,1,r)-.008*Math.exp(-(((r-.66)/.05)**2))*(.6+.4*Math.sin(e*7))});e.loft([[.004,.06,0,.108,.146],[0,0,0,.114,.15],[0,-.06,0,.106,.142],[0,-.105,0,.072,.104],[0,-.125,0,.02,.03]],r,s3,T4,()=>[0,0,1],{seg:24,close:1});{let t=Math.PI;e.patch(i,t-.035,t+.165,.16,1,2,22,.0022,6259092,E4,.16,.004);for(let n=0;n<5;n++)e.dot(i,t+.065,.345+n*.138,.0068,.0052,0xd8d0b8,[.45,0,0]);for(let n of[-1,1]){let r=t+n*.78;e.patch(i,r-.33,r+.33,.765,.925,5,6,.0026,5535114,E4,.07,.06),e.patch(i,r-.33-.01,r+.33+.01,.762,.795,5,1,.0042,6259092,E4,.05,.22)}e.patch(i,0,6.2831,.972,.9995,54,1,.0018,5535114,E4,.002,.22),e.patch(i,-1.05,1.05,.335,.352,14,1,.0014,5535114,E4,.01,.3)}e.loft([[.034,.59,0,.07,.062],[.034,.556,0,.076,.064],[.028,.522,0,.082,.078],[.018,.49,0,.098,.108],[.008,.46,0,.112,.134],[.004,.436,0,.12,.15]],r,u3,C4,(e,t)=>[1,0,V(.47,.575,t)],{seg:48,sub:5,uv:(e,t)=>{let n=.165+t,r=(e-Math.PI)*.4;return[n*Math.sin(r),n*Math.cos(r)]},fly:(e,t)=>V(.55,1,t)*(.35+.65*V(.1,1,Math.cos(e))),fold:(e,t,n)=>(.0055*Math.sin(e*6+t*30)+.0035*Math.sin(e*11-t*50))*V(0,.3,n)+.01*V(.6,1,n)*Math.sin(e*4+.6)});for(let i of[0,1]){let a=i?1:-1,o=8+i,s=10+i,c=2+i,l=4+i,u=6+i,d=a*b3,f=a*v3;e.loft([[0,.426,a*.06,.04,.056],[-.002,.424,a*.104,.05,.06],[0,.403,a*.143,.056,.057],[0,.352,a*.168,.055,.055],[0,.26,d,.05,.051],[0,.17,d,.047,.047],[0,.1,d,.041,.041]],n,o3,E4,(e,t,n)=>t>.29?[0,o,1-V(.072,.165,Math.abs(n)+V(.39,.32,t)*.1)]:[o,s,V(.08,.18,t)],{fold:(e,n)=>.0045*t(e,n,a)*V(.05,.16,n)}),e.loft([[0,.212,d,.044,.045],[0,.206,d,.055,.055],[0,.16,d,.055,.055],[0,.11,d,.053,.052],[0,.03,d,.049,.049],[0,-.05,d,.043,.044],[0,-.08,d,.036,.036],[0,-.09,d,.033,.033],[0,-.106,d,.043,.044]],n,l3,S4,(e,t)=>[o,s,V(.08,.18,t)],{sub:5,fold:(e,n,r)=>.0038*t(e,n,a+3)+.004*Math.exp(-(((n-.075)/.035)**2))*Math.sin(n*190+2*Math.sin(e))+.003*Math.sin(e*9)*(1-V(0,.08,r)+V(.88,1,r))});let p=e.loft([[0,.03,a*.07,.078,.068],[0,-.05,a*.078,.091,.08],[0,-.15,f,.088,.08],[0,-.27,f,.079,.074],[.004,-.37,f,.071,.067],[.002,-.42,f,.068,.065],[-.004,-.465,f,.076,.072],[-.005,-.495,f,.078,.075],[-.004,-.515,f,.064,.062],[0,-.56,f,.05,.05]],r,s3,T4,(e,t)=>t>-.22?[0,c,V(-.13,.03,t)*.8]:[c,l,V(-.47,-.35,t)],{seg:36,sub:7,fold:(e,n)=>.0042*t(e,n,a+5)*V(.12,.3,n)+.0105*(.5+.5*Math.sin(n*74+1.4*Math.sin(e*2+a)+e))**2*Math.exp(-(((n-.47)/.075)**2))*(1-.35*Math.cos(e+Math.PI))+.008*(.5+.5*Math.sin(n*58+2.2*Math.cos(e)+a))**2*Math.exp(-(((n-.13)/.06)**2))+.0048*Math.sin(e*3+n*9)*V(.08,.25,n)*V(.48,.36,n)});i&&e.patch(p,Math.PI-.62,Math.PI+.52,.455,.6,7,8,.0024,5986892,T4,.06,.05),e.loft([[0,-.5,f,.066,.066],[0,-.507,f,.073,.073],[0,-.522,f,.071,.071],[0,-.6,f,.062,.061],[-.004,-.69,f,.054,.052],[-.004,-.745,f,.054,.05],[.004,-.792,f,.057,.048],[.045,-.812,f,.05,.046],[.095,-.814,f,.043,.049],[.14,-.816,f,.038,.047],[.17,-.82,f,.027,.036],[.183,-.825,f,.003,.006]],r,c3,x4,(e,t)=>[l,u,Math.max(V(-.765,-.665,t),V(-.8,-.7,t)*V(.06,0,e))],{seg:24,minY:-.836}),e.loft([[.062,-.8195,f,.1,.038],[.062,-.8205,f,.121,.047],[.062,-.823,f,.1245,.0495],[.062,-.836,f,.1245,.0495],[.062,-.8405,f,.121,.047],[.062,-.841,f,.02,.01]],r,6181434,[.82,0,0],()=>[u,u,1],{seg:28,sub:2,close:1,fold:e=>.01*Math.sin(e*2)**2-.006*Math.exp(-(((Math.cos(e)-.15)/.3)**2))})}return e}(),n(this.sk.build()),this.bones=[this.bd,this.hd,...this.t,...this.s,...this.f,...this.ua,...this.la],this.cart=new fi,e.add(this.cart),this.spare=[],this.cb=n(T3(function(){let e=new _2,t=0x9a2e20,n=8808522,r=5593436,i=3422266,a=5002064,o=Math.PI/2,s=[.42,.8,1],c=Math.sin,l=Math.cos;for(let t of[-1,1])e.box(.03,.45,t*.25,2.7,.1,.055,i,n3);for(let t of[-1.24,-.55,.06,.66,1.32])e.box(t,.45,0,.055,.08,.5,i,n3);e.cyl(1,.3,0,.034,.034,.84,i,n3,o,0,0,12),e.cyl(-.75,.34,0,.045,.045,1,i,n3,o,0,0,12),e.add(new vl(.12,16,12),-.75,.36,0,0,0,0,i,n3,1,1,.9),e.rod([-.7,.38,0],[.7,.46,0],.026,i,n3,10);for(let t of[-1,1]){for(let n=0;n<4;n++)e.box(-.75,.425+n*.013,t*.25,.62-n*.12,.011,.05,2829614,n3);e.box(1,.39,t*.25,.1,.14,.07,i,n3)}e.box(.98,.635,0,.42,.27,.29,a,n3),e.box(.98,.5,0,.5,.04,.36,i,n3),e.cyl(1.24,.645,0,.092,.092,.16,a,n3,0,0,o,20);for(let t=0;t<5;t++)e.cyl(1.185+t*.028,.645,0,.112,.112,.01,a,n3,0,0,o,20);e.box(1.33,.645,0,.045,.17,.17,a,n3);for(let[t,n]of[[-.06,-.06],[.06,-.06],[-.06,.06],[.06,.06]])e.cyl(1.36,.645+t,n,.011,.011,.02,9080722,s,0,0,o,6);e.box(1.06,.86,-.02,.24,.18,.28,t,n3),e.box(1.186,.86,-.02,.012,.145,.235,1382168,b4);for(let t=0;t<9;t++)e.box(1.193,.86,-.125+t*.0262,.008,.145,.006,0x9aa0a2,s);e.cyl(1.06,.965,-.02,.032,.032,.03,9080722,s,0,0,0,14),e.cyl(.8,.885,0,.098,.098,.34,t,n3,o,0,0,26);for(let n of[-1,1])e.cyl(.8,.885,n*.172,.102,.102,.012,t,n3,o,0,0,26),e.box(.8,.885,n*.1,.215,.215,.016,i,n3);e.cyl(.8,.992,.06,.026,.026,.03,2763306,b4,0,0,0,14),e.add(new yl(.155,.026,10,34),.98,.64,.215,0,0,0,3093301,n3),e.cyl(.98,.64,.2,.04,.04,.09,6975604,s,o,0,0,14);for(let t=0;t<6;t++){let n=t/6*6.283;e.rod([.98,.64,.212],[.98+l(n)*.15,.64+c(n)*.15,.212],.012,3093301,n3,7)}e.cyl(.68,.52,.215,.07,.07,.04,3093301,n3,o,0,0,20),e.rod([.985,.815,.215],[.7,.592,.215],.009,1184532,b4,6),e.rod([.94,.468,.215],[.665,.452,.215],.009,1184532,b4,6),e.rod([1.16,.74,-.12],[1.18,.86,-.21],.02,5979436,n3,10),e.rod([1.18,.86,-.21],[1.18,.98,-.21],.02,5979436,n3,10),e.cyl(1.18,1.08,-.21,.044,.044,.2,4862502,n3,0,0,0,18),e.rod([1.18,1.18,-.21],[1.17,1.36,-.21],.017,5979436,n3,10),e.cyl(1.152,1.372,-.21,.023,.023,.006,5979436,n3,0,0,.55,14),e.cyl(.9,.98,.17,.05,.05,.13,1908512,b4,0,0,0,18),e.cyl(.9,1.052,.17,.056,.056,.018,3817024,s,0,0,0,18),e.rod([.9,.91,.17],[.98,.8,.13],.02,1908512,b4,8);for(let t of[.5,.72])e.rod([1.44,t,-.33],[1.44,t,.33],.019,6975604,s,12);for(let t of[-.33,-.12,.12,.33])e.rod([1.44,.43,t],[1.44,.74,t],.016,6975604,s,10);for(let n of[-1,1])e.rod([1.3,.46,n*.25],[1.44,.5,n*.25],.022,i,n3,8),e.rod([1.44,.74,n*.2],[1.4,.84,n*.2],.011,i,n3,8),e.cyl(1.385,.885,n*.2,.062,.044,.1,t,n3,0,0,-o,22),e.add(new yl(.061,.008,8,26),1.436,.885,n*.2,0,o,0,0xa9afb2,s),e.cyl(1.434,.885,n*.2,.056,.056,.006,0xffe6b8,[.25,0,3],0,0,o,22);for(let n of[-1,1]){for(let r=0;r<9;r++){let i=.3+r*.3;e.box(1+l(i)*.372,.3+c(i)*.372,n*.43,.013,.118,.215,t,n3,0,0,i)}e.rod([1,.672,n*.33],[1,.55,n*.25],.012,i,n3,7)}e.box(.665,.76,0,.04,.44,.56,t,n3,0,0,.12),e.box(.625,.945,0,.1,.05,.5,2237735,n3,0,0,.3);for(let t of[-.15,.13])e.cyl(.588,.965,t,.036,.036,.012,0xd8d2bd,[.3,0,0],0,0,o+.55,18);e.box(.36,.505,0,.62,.022,.84,5922657,n3);for(let t=0;t<9;t++)e.box(.1+t*.065,.518,0,.012,.006,.8,7172981,n3);for(let t of[-1,1])e.box(.56,.56,t*.17,.1,.018,.09,2237735,b4,0,0,.7);e.rod([.64,.8,0],[E3.p.x,E3.p.y,0],.019,2237735,n3,12);for(let[t,n]of[[.3,.92],[.36,.86]])e.rod([.44,.51,t],[.38,n,t+.01],.009,9080722,s,8),e.add(new vl(.021,12,10),.38,n,t+.01,0,0,0,1842204,[.4,0,0]);e.box(.06,.66,0,.34,.3,.46,i,n3),e.box(.09,.855,0,.42,.085,.6,2503738,[.55,0,0]),e.box(.09,.812,0,.44,.012,.62,i,n3),e.box(-.105,1.05,0,.075,.32,.58,2503738,[.55,0,0],0,0,.14);for(let t of[-1,1])e.rod([-.06,.8,t*.24],[-.15,1.24,t*.24],.014,r,s,8);e.box(.17,.899,-.17,.09,.004,.06,0xb5a789,b4,0,.3,0);let u=-.76;for(let t=0;t<7;t++)e.box(u,.755,-.492+t*.164,1.22,.034,.154,[n,8019264,9401172][t%3],r3);for(let t of[-1.3,-.94,-.58,-.22])e.box(t,.705,0,.06,.07,1.12,i,n3);for(let t of[-1,1]){e.box(u,.595,t*.25,1.16,.14,.05,i,n3);for(let r=0;r<3;r++)e.box(u,.84+r*.118,t*.575,1.26,.098,.026,[8216643,n,9401172][(r+ +(t>0))%3],r3);for(let n of[-1.33,-.94,-.56,-.18]){e.box(n,.9299999999999999,t*.597,.045,.44,.016,r,n3);for(let r=0;r<3;r++)e.cyl(n,.84+r*.118,t*.607,.01,.01,.012,9080722,s,o,0,0,6)}e.box(u,1.15,t*.583,1.3,.022,.05,r,n3)}for(let t of[-1.385,-.135]){for(let r=0;r<3;r++)e.box(t,.84+r*.118,0,.026,.098,1.13,[n,9401172,8216643][r],r3);for(let n of[-.42,0,.42])e.box(t+(t<-1?-.02:.02),.9299999999999999,n,.016,.44,.045,r,n3)}for(let t of[-1,1])e.box(-1.418,.66,t*.5,.02,.06,.11,0xa02018,[.25,0,0]),e.rod([-1.4,1.115,t*.57],[-1.4,.815,t*.53],.006,r,s,5),e.box(-1.14,.45,t*.53,.012,.3,.2,1513498,b4,0,0,.06);let d=(t,n,r,i,a)=>{let o=new vl(1,28,18),s=o.attributes.position;for(let e=0;e<s.count;e++){let t=[s.getX(e),s.getY(e),s.getZ(e)],n=(e,t)=>Math.sign(e)*Math.abs(e)**t;s.setXYZ(e,n(t[0],.62)*(1+.03*c(t[1]*7+t[2]*5)),n(t[1],.8)*(1+.06*c(t[0]*9+t[2]*4)),n(t[2],.62))}o.computeVertexNormals(),e.add(o,t,n,r,0,i,.03,a,E4,.29,.095,.185);for(let o of[-1,1])e.add(new al(.03,.07,9),t+o*.29*l(i),n+.02,r-o*.29*c(i),0,0,o*1.4,a,E4)};d(-1.02,.863,.2,.1,0xb9aa84),d(-1,1.04,.16,-.14,0xad9f7c),d(-1.03,.863,-.27,1.5,0xb4a580),e.cyl(-.4,.98,-.3,.165,.155,.4,3106448,[.5,0,0],0,0,0,30);for(let t of[.1,.24,.36])e.add(new yl(.166,.01,8,32),-.4,.755+t,-.3,o,0,0,3106448,[.5,0,0]);e.cyl(-.4,1.187,-.3,.172,.172,.022,2644092,[.5,0,0],0,0,0,30);for(let t=0;t<4;t++)e.add(new yl(.13-t%2*.012,.016,8,28),-.4,.789+t*.027,.26,o,0,0,0xa58c58,w4);return e.rod([-1.42,1.185,-.5],[-.02,1.225,-.46],.016,0x9a7a4e,r3,9),e.box(-1.46,1.115,-.505,.012,.17,.13,6120038,s,0,0,.25),e}()),this.cart),this.sw=n(T3(function(){let e=new _2;e.add(new yl(E3.r,.0125,10,40),0,0,0,0,0,0,1907997,[.45,0,0]);for(let t of[Math.PI/2+Math.PI,.35,Math.PI-.35])e.rod([0,0,-.012],[Math.cos(t)*E3.r,Math.sin(t)*E3.r,0],.008,5593436,[.4,.8,1],8);return e.cyl(0,0,-.004,.028,.034,.03,1907997,[.45,0,0],Math.PI/2,0,0,18),e}()),this.cart),this.sw.position.copy(E3.p),this.w=[[1,.3,.43,.3,.078],[1,.3,-.43,.3,.078],[-.75,.345,.5,.345,.095],[-.75,.345,-.5,.345,.095]].map(([e,t,r,i,a])=>{let o=n(T3(function(e,t){let n=new _2,r=(e,t,r,i=40)=>{let a=new gl(e.map(e=>new F(e[0],e[1])),i);n.add(a,0,0,0,Math.PI/2,0,0,t,r)},i=new lr,a=new lr;r([[e*.58,-t*.72],[e*.66,-t*.95],[e*.8,-t*1.04],[e*.91,-t*.92],[e*.945,-t*.6],[e*.955,0],[e*.945,t*.6],[e*.91,t*.92],[e*.8,t*1.04],[e*.66,t*.95],[e*.58,t*.72]],1776669,i3);let o=e>.32?15:13;for(let r=0;r<o*2;r++){let s=r%2?1:-1;i.makeRotationZ((r/2+0)/o*6.2832).multiply(a.makeTranslation(e*.955,0,s*t*.5)).multiply(a.makeRotationX(-s*.62)),n.addM(x2(.044,.03,t*1.12),i,1776669,i3),i.makeRotationZ(r/2/o*6.2832-s*0).multiply(a.makeTranslation(e*.89,-.035,s*t*.99)),n.addM(x2(.075,.028,.018),i,1776669,i3)}for(let n of[-1,1])r([[.012,n*.03],[e*.2,n*.03],[e*.26,n*.012],[e*.44,n*.006],[e*.5,n*.03],[e*.55,n*t*.55],[e*.6,n*t*.74],[e*.615,n*t*.78]],0xb7973f,n3,34);for(let t of[-1,1]){n.cyl(0,0,t*.046,.042,.046,.05,3817024,n3,Math.PI/2,0,0,16);for(let r=0;r<5;r++){let i=r/5*6.2832;n.cyl(Math.cos(i)*e*.29,Math.sin(i)*e*.29,t*.022,.013,.013,.024,9080722,[.4,.8,1],Math.PI/2,0,0,6)}}return n}(i,a)),this.cart);return o.position.set(e,t,r),o.rotation.order=`YXZ`,o.userData.r=i,o}),this.wr=0;let a=n6(0,0,1),o=n6().crossVectors(E3.d,a);this.swq=new pn().setFromRotationMatrix(new lr().makeBasis(a,o,n6().crossVectors(a,o))),this.swb=[a,o],this.foot=[0,1].map(()=>({p:n6(),from:n6(),sw:!1,it:-1,y:0})),this.lean=this.roll=this.dip=this.fallA=this.lookA=this.lookE=this.crouch=this.wr2=this.bl=0,this.v=n6(),this.tip=n6(),this.sigT=-9,this.up=0,this.hands=[n6(),n6()],this.tq=new pn}two(e,t,n,r,i,a,o,s,c){let l=t.clone().sub(e),u=l.length(),d=i+a-.004;u>d&&(t=e.clone().addScaledVector(l,d/u),u=d);let f=l.normalize(),p=z((i*i+u*u-a*a)/(2*i*u),-1,1),m=Math.acos(p),h=o.clone().addScaledVector(f,-o.dot(f)).normalize(),g=e.clone().addScaledVector(f,i*p).addScaledVector(h,i*Math.sin(m)),_=(e,t,n)=>{let r=t.clone().sub(n).normalize(),i=r.dot(c),a=c.clone().addScaledVector(r,-i).addScaledVector(n6().crossVectors(s,r),Math.abs(i));a.addScaledVector(r,-a.dot(r)).normalize();let o=n6().crossVectors(r,a);e.matrixAutoUpdate=!1,e.matrix.makeBasis(o,r,a).setPosition(t),e.matrixWorldNeedsUpdate=!0};return _(n,e,g),_(r,g,t),t}step(e,t,n,r,i,a,o,s,c){let l=e?1:-1,u=this.foot[e],d=o>.3,f=B(.5,.34,s),p=o>3.2?2.5:1.5,m=.5*p*f*Math.min(1,.35+o*.35)*(t.ice?.8:1),h=B(.095,.055,s),g=((t.stride+(e?.5:0))%1+1)%1,_=0,v=0,y=B(.09,.25,s)+t.wade*.28;if((u.p.distanceTo(r)>2.2||!u.p.lengthSq())&&(u.p.copy(r).addScaledVector(a,l*.1),u.sw=!1,u.it=-1),t.ice&&t.slip>.3&&u.p.addScaledVector(this.v.set(t.vx,0,t.vz),c*.3),d){u.it=-1;let e=r.clone().addScaledVector(i,m*B(.8,.92,s)).addScaledVector(a,l*h);if(g<f){u.sw&&=(u.p.copy(e).addScaledVector(i,-g/f*2*m),!1);let t=g/f;v=-.28*V(.14,0,t)+.62*V(.62,1,t);let n=u.p.x-r.x,o=u.p.z-r.z,s=n*i.x+o*i.z,d=n*a.x+o*a.z,p=1-Math.exp(-c/.05);Math.abs(s)>m+.3&&u.p.addScaledVector(i,(Math.sign(s)*(m+.3)-s)*p),Math.abs(d-l*h)>.3&&u.p.addScaledVector(a,(l*h-d)*p*.4)}else{u.sw||(u.sw=!0,u.from.copy(u.p));let t=(g-f)/(1-f),n=t*t*(3-2*t);e.addScaledVector(i,o*(1-t)*(1-f)*p/Math.max(o,.5)),u.p.lerpVectors(u.from,e,n),_=Math.sin(Math.PI*t**.85),v=B(.85*Math.min(1,.4+s),-.3,V(0,.8,t))}}else{u.sw=!1;let t=this.foot[1-e],n=r.clone().addScaledVector(a,l*(.105+(this.crouch>.3?.03:0))).addScaledVector(this.fw,l*(this.busy?.1:.035));if(u.it<0&&t.it<0&&Math.hypot(u.p.x-n.x,u.p.z-n.z)>.075&&(u.it=0,u.from.copy(u.p)),u.it>=0){u.it+=c/.24;let e=Math.min(1,u.it),t=e*e*(3-2*e);u.p.lerpVectors(u.from,n,t),_=Math.sin(Math.PI*e)*.55,v=.25*Math.sin(Math.PI*e),u.it>=1&&(u.it=-1)}}let b=z(U(u.p.x,u.p.z)-n.dentAt(u.p.x,u.p.z),t.y-.32,t.y+.32);return(t.ice||t.s?.kind===`paddy`||t.s?.canal)&&(b=t.y),u.y=H(u.y||b,b,.03,c),Math.abs(u.y-b)>.5&&(u.y=b),{p:n6(u.p.x,u.y+_*y+.073+Math.max(0,Math.sin(v))*.135+Math.max(0,-Math.sin(v))*.05,u.p.z),pitch:v}}update(e,t,n,r){let i=t.cart,a=(e,t)=>{e.position.set(t.x,t.y,t.z),e.rotation.set(0,-t.yaw,0),e.rotateZ(t.pitch),e.rotateX(t.roll)};a(this.cart,i);{let e=0;for(let n of t.carts)if(n!==i){let t=this.spare[e]||=this.cart.clone(!0);t.parent||this.cart.parent.add(t),t.visible=!0,a(t,n),e++}for(;e<this.spare.length;e++)this.spare[e].visible=!1}this.wr=(this.wr+i.v*r)%1e3,this.w.forEach((e,t)=>{e.rotation.set(0,t<2?-i.steer*.6:0,-this.wr/e.userData.r)});let o=e.state===`ride`,s=+!!o,c=s*(Math.sin(n*83)*.004+Math.sin(n*57)*.002);this.cb.position.y=c;let l=-z(i.steer*1.3,-.95,.95);this.sw.quaternion.copy(this.swq).multiply(this.tq.setFromAxisAngle(n6(0,0,1),l)),this.sw.position.y=E3.p.y+c,this.cart.updateMatrixWorld();let u=e.yaw,d=this.fw=n6(Math.cos(u),0,Math.sin(u)),f=n6(-Math.sin(u),0,Math.cos(u)),p=e.speed,m=V(2.8,4.6,p),h=V(.12,.9,p)*+!o,g=new pn().setFromAxisAngle(r6,-u),_=(e,t)=>new pn().setFromAxisAngle(e,t),v=e.state===`down`?e.stT/e.downFor:1,y=e.state===`down`?V(0,.22,e.stT)*(1-V(e.downFor-.75,e.downFor-.15,e.stT)):0;this.fallA=H(this.fallA,y,.05,r);let b=e.state===`turn`?e.act:null,x=b?.type;this.busy=!!b;let S=x===`straw`||x===`vine`||e.plant;this.crouch=H(this.crouch,e.state===`down`&&e.stT>e.downFor-.75?.9:S?1:x===`gate`?.22:0,.11,r),this.pa&&!e.air&&(this.dv=-1.9),this.pa=e.air,this.dv=(this.dv||0)+(-this.dip*260-(this.dv||0)*22)*r,this.dip=z(this.dip+this.dv*r,-.2,.05);let C=(p-(this.ps??p))/Math.max(r,.001);this.ps=p;let w=u-(this.py??u);w=Math.atan2(Math.sin(w),Math.cos(w))/Math.max(r,.001),this.py=u,this.lean=H(this.lean,z(.035+m*.19+h*.045+z(C,-20,20)*.011,-.18,.42)+e.wade*.12,.11,r),this.roll=H(this.roll,o?0:z(w*p*.01,-.24,.24),.12,r);let T=e.ice&&e.slip>.25?V(.25,.8,e.slip):0,E=e.stride*Math.PI*2,D=.792-.03*h*(1-m)-.055*m-.34*this.crouch-.05*e.wade-.1*T,O=h*B(Math.cos(E*2+.4)*.016-.008,-Math.abs(Math.sin(E+.35))*.06+.03,m),ee=h*(1-m*.6)*Math.sin(E+1.2)*.018+(1-h)*Math.sin(n*.55)*.01,k=n6(e.x,e.y,e.z),te=k.clone().add(n6(0,D+O+this.dip-this.fallA*.6,0)).addScaledVector(d,-.02-this.crouch*.12+m*.03).addScaledVector(f,ee);o&&te.set(e6[0],e6[1]+c*1.6,0).applyMatrix4(this.cart.matrixWorld);let ne=x===`gate`?Math.sin((b.o.turn||0)*4.2)*.05:0,re=o?.13-i.pitch-z(i.v*.004,0,.05):this.lean+this.crouch*.58+ne-this.fallA*1.35-T*.25,A=Math.sin(E)*h*B(.13,.3,m),ie=Math.sin(n*1.7)*.008*(1+m),ae=_(f,-re).multiply(_(d,(o?i.roll-i.steer*i.v*.006:this.roll)+Math.sin(E)*h*.035+T*Math.sin(n*9)*.22)).multiply(g.clone().multiply(_(r6,A)));this.bd.position.copy(te),this.bd.quaternion.copy(ae),this.bd.scale.set(1,1+ie,1),this.bd.updateMatrixWorld();let j=(e,t,n)=>n6(e,t,n).applyMatrix4(this.bd.matrixWorld),M=t.mech,oe=j(.025,.537,0),se=Math.hypot(M.com.x-e.x,M.com.z-e.z),ce=Math.atan2(M.com.z-e.z,M.com.x-e.x)-u;ce=Math.atan2(Math.sin(ce),Math.cos(ce));let le=se<420?1:.5,ue=+(Math.abs(ce)<2&&!b);this.lookA=H(this.lookA,ue*z(ce,-1.05,1.05)*le*(1-this.fallA),.16,r),this.lookE=H(this.lookE,b?-.32:ue*Math.atan2(58,se)*le*.62,.16,r),this.hd.position.copy(oe),this.hd.quaternion.copy(_(f,-re*.3+this.lookE)).multiply(_(r6,-u-this.lookA-A*.2));let de=p>.3?n6(e.vx/p,0,e.vz/p):d;for(let n=0;n<2;n++){let a=n?1:-1,l=j(0,-.03,a*v3),h,g=0;if(o)h=n6(.5,.6+c,a*.17).applyMatrix4(this.cart.matrixWorld),g=-.25-i.pitch,this.foot[n].p.copy(h);else if(e.air&&this.fallA<.3)h=k.clone().addScaledVector(f,a*.1).addScaledVector(d,n?.24:-.22),h.y+=n?.3:.16,g=n?-.1:.7,this.foot[n].p.copy(h),this.foot[n].sw=!0;else{let i=this.step(n,e,t,k,de,f,p,m,r);h=i.p,g=i.pitch,this.fallA>.02&&(h.lerp(te.clone().addScaledVector(d,.66-.12*n).addScaledVector(f,a*.2).add(n6(0,.04+.16*n,0)),this.fallA),this.foot[n].p.x=h.x,this.foot[n].p.z=h.z)}let v=this.two(l,h,this.t[n],this.s[n],m3,h3,d.clone().addScaledVector(f,a*(.1+this.crouch*.45+s*.12)).add(n6(0,s*.4,0)),d,f);this.f[n].position.copy(v),this.f[n].quaternion.copy(_(f,-g+this.fallA*.9)).multiply(_(r6,-u-a*(.1+this.crouch*.2)))}let fe=b?.o,pe=x===`gate`&&fe.wx!==void 0&&Math.hypot(fe.wx-e.x,fe.wz-e.z)<.95,me=o||pe,he=!me&&!S&&this.fallA<.5;for(let i=0;i<2;i++){let a=i?1:-1,s=j(0,y3,a*b3),u=Math.sin(E+(i?0:Math.PI)),p=(u*h+1)/2,g=n6(B(-.13,.19,p),B(-.055,-.03,p)+.02*Math.abs(u)*h,a*B(.245,.205,p)),y=n6(B(-.15,.29,p),B(.06,.26,p),a*B(.25,.13,p));g.lerp(y,m),h<.99&&g.lerp(n6(.045,-.062,a*.225),1-h);let C=j(g.x,g.y,g.z),w=.04;if(i&&!o&&C.lerp(j(.265,.15+Math.cos(E*2)*.01*h,.135),(1-m)*.92),e.wade>.2&&!o&&C.add(n6(0,.09,0)).addScaledVector(f,a*.07),i&&he){let e=n-this.sigT,i=Math.max(t.cl.over[0],t.cl.over[1]),a=e>=0&&e<1.25||i>.05;this.up=H(this.up,+!!a,a?.07:.22,r),this.up>.01&&C.lerp(j(.1,.815,.36),this.up)}if(e.air&&!o&&(C=j(i?.16:-.02,.3,a*.42)),T>0&&C.lerp(j(Math.sin(n*13+i*2.4)*.22,.42+Math.cos(n*13+i*2.4)*.16,a*.46),T),o){let e=(i?.3:Math.PI-.3)+l;C=E3.p.clone().addScaledVector(this.swb[0],Math.cos(e)*E3.r).addScaledVector(this.swb[1],Math.sin(e)*E3.r),C.y+=c,C.applyMatrix4(this.cart.matrixWorld),w=1e-4}else if(pe){let e=((fe.turn/1.7+i*.5)%1+1)%1,t=f.x*a>0?.3:Math.PI-.3,n=e<.72,r=n?0:(e-.72)/.28,o=t+(n?e-.36:B(.36,-.36,r*r*(3-2*r)))*1.7;C=n6(fe.wx+Math.cos(o)*.24,fe.wy+Math.sin(o)*.24,fe.wz).addScaledVector(d,-.075*Math.sin(Math.PI*r)),w=.006}else S?C=j(.4+Math.sin(n*9+i*2)*.03,-.02+Math.sin(n*9+i*2)*.05,a*.1):x===`pylon`?C=i?j(.4,.36,.1):j(.38,.2,-.14):b&&(C=j(.4,.22,a*.12));this.fallA>.02&&C.lerp(j(-.14+.2*Math.sin(n*7+i*3)*(1-v),.16,a*.46),this.fallA);let D=this.hands[i];(!D.lengthSq()||D.distanceTo(C)>2)&&D.copy(C),D.add(this.v.set(e.vx*r,0,e.vz*r)).lerp(C,1-Math.exp(-r/w));let O=d.clone().multiplyScalar(-.55).addScaledVector(f,a*B(.55,.3,m)).add(n6(0,-.75,0)),ee=this.two(s,D,this.ua[i],this.la[i],g3,_3,O,d,f);if(me)for(let e=0;e<3;e++){let e=this.la[i].matrix.elements;ee=this.two(s,D.clone().add(n6(e[4],e[5],e[6]).multiplyScalar(.07)),this.ua[i],this.la[i],g3,_3,O,d,f)}let k=this.h[i];k.o.visible=!me,k.g.visible=me;let te=me?k.g:k.o;te.position.copy(ee),te.quaternion.setFromRotationMatrix(this.la[i].matrix),i&&he&&te.quaternion.multiply(_(r6,-1.15*(1-m*.5))).multiply(_(n6(0,0,1),.1)),i&&(he?(this.dev.position.copy(ee),this.dev.quaternion.copy(te.quaternion)):(this.dev.position.copy(j(.05,-.075,.15)),this.dev.quaternion.copy(ae).multiply(_(r6,Math.PI)).multiply(_(n6(0,0,1),Math.PI+.12))))}this.dev.updateMatrix(),this.tip.set(.036,-.4,-.087).applyMatrix4(this.dev.matrix);for(let e of this.bones)e.matrixAutoUpdate&&e.updateMatrix();{let a=t.cl.windAt(e.x,e.z,this._wd||={});this.fly=H(this.fly||0,Math.min(.034,.003+.016*Math.min(1,(o?Math.abs(i.v):p)/5)+.0011*Math.hypot(a.x||0,a.z||0))*(1-this.fallA),.3,r),this.sk.pose(this.bones.map(e=>e.matrix.elements),n,this.fly,d,f)}}},a6=9856590,o6=9331532,s6=0x9d978a,c6=0xc9bfa8,l6=4864044,u6=0x9a978f,d6=4155992,f6=0xb98a2c,p6=0xc4c8ca,X=[.9,0,0],m6=[.9,0,4],h6=[.5,.7,1],g6=[.9,0,5],_6=[.4,0,3],v6=[.45,0,0],y6=new yi;_2.prototype.raw=function(e,t,n,r){let i=new vo;i.setAttribute(`position`,new L(e,3)),i.setIndex(r),i.computeVertexNormals();let a=i.attributes.normal.array,o=this.p.length/3;for(let n=0;n<e.length;n++)this.p.push(e[n]),this.n.push(a[n]),this.c.push(t[n]);for(let t=0;t<e.length/3;t++)this.k.push(...n),this.f.push(9,9,18,18);for(let e of r)this.i.push(o+e);return this};var b6=(e,t,n,r,i,a)=>{let o=e/2+r,s=n*o/(e/2);return{L:o,y:(e,r)=>t+n+.13-s*(1.2*r-.2*r*r)+i*Math.min(1,Math.abs(e)/a)**6*(.35+.65*r)}};function x6(e,t,n,r,i,a={}){let o=a.ov??.85,s=t/2+(a.side??.48),c=a.pitch??.27,l=b6(n,r,i,o,a.lift??.12,s),u=Math.max(5,Math.round(l.L/(a.row??.3))),d=Math.round(2*s/c),f=y6.set(a.col??o6).clone(),p=a.seed??1;for(let t of[-1,1]){let n=[],r=[],i=[];for(let e=0;e<u;e++){let o=n.length/3;for(let i=0;i<2;i++){let o=(e+i*1.06)/u;for(let u=0;u<=d*5;u++){let d=-s+u/5*c,m=Math.cos(u/5*6.2832),h=c*.22*(m>0?Math.sqrt(m):-.25*Math.sqrt(-m));n.push(d,l.y(d,Math.min(1,o))+h+i*c*.13+(S1(Math.floor(u/5+.5)*7+e*131,p)-.5)*.018,t*o*l.L);let g=S1(Math.floor(u/5+.5)+e*977+(t>0?5e3:0),p),_=a.glaze?.85+.3*g:g>.95?1.42:g<.09?.42:.74+.46*g;r.push(f.r*_,f.g*_*(g<.09?1.35:1),f.b*_*(g<.09?1.4:1))}}let m=d*5+1;for(let e=0;e<d*5;e++){let n=o+e,r=[n,n+m,n+1,n+1,n+m,n+m+1];i.push(...t>0?r:r.reverse())}}e.raw(n,r,a.glaze?v6:X,i);{let n=[],r=[],i=[];for(let e=0;e<=6;e++)for(let i=0;i<=12;i++){let a=-s+.05+(2*s-.1)*i/12,o=e/6;n.push(a,l.y(a,o)-.13,t*o*(l.L-.03)),r.push(.055,.04,.03)}for(let e=0;e<6;e++)for(let t=0;t<12;t++){let n=e*13+t;i.push(n,n+1,n+12+1,n+1,n+12+2,n+12+1)}e.raw(n,r,X,i)}if(!a.small)for(let n=-s+.3;n<s;n+=.62)e.box(n,l.y(n,.9)-.2,t*l.L*.9,.09,.1,.72,l6,X,t*.3);for(let n of[-1,1])for(let r=0;r<7;r++){let i=e=>[n*(s-.02),l.y(s,e)+.05,t*e*l.L];e.rod(i(r/7),i((r+1.05)/7),.075*(a.small?.5:1),a.trim??c6,X,6)}}return l}function S6(e,t,n,r,i,a,o,s=.02){for(let c of[-1,1]){let l=[],u=[],d=[];y6.set(a);for(let e=0;e<=14;e++){let a=(e/14-.5)*r,o=Math.abs(a)/t.L;l.push(c*(n/2-s),i-.05,a,c*(n/2-s),t.y(n/2,o)-.1,a);for(let e=0;e<2;e++)u.push(y6.r,y6.g,y6.b);if(e<14){let t=e*2,n=[t,t+1,t+2,t+1,t+3,t+2];d.push(...c>0?n:n.reverse())}}e.raw(l,u,o,d)}}function C6(e,t,n,r,i,a=c6){let o=t/2-2.6*r,s=t/2+(i?1.7:.35)*r,c=null;for(let t=0;t<=26;t++){let l=B(-s,s,t/26),u=z((Math.abs(l)-o)/(s-o)),d=n+(i?(r<1?.95:1.35)*r*u**2.3:.1*u*u),f=(.46-(i?.34:.05)*u)*r,p=(.3-(i?.2:0)*u)*r;if(c){let n=(l+c[0])/2,o=(d+c[1])/2,s=Math.atan2(d-c[1],l-c[0]),m=Math.hypot(d-c[1],l-c[0])+.05;e.box(n,o,0,m,(f+c[2])/2,(p+c[3])/2,a,X,0,0,s),e.box(n,o+(f+c[2])/4+.03*r,0,m,.09*r,(p+c[3])/2+.1*r,9060400,X,0,0,s),i&&u<.5&&t%2&&e.box(n,o,0,m*.62,f*.42,p+.05*r,[4157286,0xa87a34,4874118][t%3],v6,0,0,s)}c=[l,d,f,p]}if(i)for(let t of[-1,1])for(let i of[-1,1])e.rod([t*(s-.1*r),n+(r<1?.9:1.3)*r,0],[t*(s+.55*r),n+(r<1?1.35:1.95)*r,i*.16*r],.045*r,9060400,X,5,.012*r);else for(let i of[-1,1])e.add(new il(.5*r,.5*r,.34*r,18),i*(t/2+.3*r),n+.02*r,0,0,0,Math.PI/2,a,X),e.add(new il(.3*r,.3*r,.38*r,14),i*(t/2+.3*r),n+.02*r,0,0,0,Math.PI/2,9060400,X)}function w6(e,t,n,r,i,a,o){e.box(t,n,r-.02,i+.3,a+.3,.1,s6,X),e.box(t,n,r+.025,i,a,.03,o?0xffc070:1316890,o?_6:[.25,.1,0]);let s=Math.round(i/.16);for(let o=0;o<=s;o++)e.box(t-i/2+o*i/s,n,r+.06,.045,a,.05,d6,X);e.box(t,n,r+.07,i,.05,.04,d6,X),e.box(t,n-a/2-.16,r+.07,i+.42,.09,.22,s6,X)}function T6(e,t,n,r=1.5,i=2.25,a){e.box(t,i/2+.1,n,r+.34,i+.3,.12,s6,X);for(let a of[-1,1]){e.box(t+a*r/4,i/2+.08,n+.06,r/2-.03,i,.07,7023135,X);for(let[i,o]of[[.55,.7],[1.45,.85]])e.box(t+a*r/4,i,n+.1,r/2-.22,o,.03,8205350,X);e.box(t+a*.1,1.15,n+.12,.05,.12,.04,f6,h6),e.box(t+a*(r/2+.3),1.42,n+.09,.23,1.55,.025,0xc22a1a,X);for(let i=0;i<5;i++)e.box(t+a*(r/2+.3),.86+i*.28,n+.105,.11,.13,.012,1840144,X)}e.box(t,i+.38,n+.09,1.25,.26,.025,0xc22a1a,X);for(let r=0;r<4;r++)e.box(t-.42+r*.28,i+.38,n+.105,.13,.13,.012,1840144,X);e.box(t,.1,n+.35,r+.7,.16,.7,s6,X)}function E6(e,t,n,r,i,a,o,s,c={}){let l=new lr().makeRotationY(i).setPosition(t,n,r),u=new _2,d=o*.31,f=c.plas?c6:a6,p=c.plas?X:m6,m=c.main?1.15:0;u.box(0,-.1,0,a+.7,.6,o+.7,u6,X);let h=o/2;if(u.box(0,s/2,-m/2,a,s,o-m,f,p),m)for(let e of[-1,1])u.box(e*(a/2+2.1)/2,s/2,h-m/2,a/2-2.1,s,m,f,p);for(let e of[-1,1]){let t=m?2.1:0,n=a/2-t;u.box(e*(t+n/2),.5,h+.025,n,.78,.08,s6,X),u.box(e*(t+n/2),s-.24,h+.02,n,.36,.07,c6,X),u.box(e*(t+n/2),s-.46,h+.05,n,.08,.14,9063480,X),u.box(e*(a/2+.015),.5,0,.08,.78,o,s6,X);for(let t of[-1,1])u.box(e*(a/2-.14),s/2,t*(o/2-.14),.36,s,.36,a6,m6)}let g=x6(u,a,o,s,d,{lift:c.swallow?.34:.1,seed:c.seed??3});S6(u,g,a,o,s,c.plas?c6:c.swallow?a6:0xb9ac94,c.plas||!c.swallow?X:m6);for(let e of[-1,1])u.box(e*(a/2+.01),s-.02,0,.1,.1,o,9063480,X),u.add(new il(.26,.26,.08,14),e*(a/2+.01),s+d*.45,0,0,0,Math.PI/2,d6,v6),u.add(new il(.16,.16,.1,12),e*(a/2+.01),s+d*.45,0,0,0,Math.PI/2,1052688,X);if(C6(u,a,s+d+.42,1,c.swallow,c.swallow?0xb8a98c:c6),T6(u,0,h-m,c.main?1.7:1.15,c.main?2.35:2.05),m){for(let e of[-1,1])u.cyl(e*1.9200000000000002,s/2+.1,h-.12,.15,.16,s,8007458,X,0,0,0,14),u.cyl(e*1.9200000000000002,.22,h-.12,.22,.26,.3,s6,X,0,0,0,14),u.box(e*1.9200000000000002,1.7,h+.045,.2,1.7,.025,0xc22a1a,X),u.add(new vl(.21,14,10),e*1.15,s-.62,h-.15,0,0,0,0xc4301c,[.6,0,0],1,.86,1),u.box(e*1.15,s-.88,h-.15,.05,.2,.05,f6,X),w6(u,e*1.45,1.75,h-m+.06,.62,.95,c.lit);u.box(0,s-.18,h-.12,4.2,.3,.2,7023135,X),u.box(0,s-.4,h-.1,3.7,.1,.12,4157286,v6),u.add(new vl(.07,8,6),0,s-.55,h-.5,0,0,0,0xffc070,_6)}let _=c.main?3.45:1.9,v=Math.floor((a/2-_-.3)/2.3)+1;for(let e of[-1,1])for(let t=0;t<v;t++)w6(u,e*(_+t*2.3),1.72,h+.06,1,1.05,c.lit&&(t+ +(e>0))%3==0);if(c.tower){let e=-a*.28,t=g.y(e,.42)+.1;for(let n of[-.42,.42])for(let r of[-.42,.42])u.rod([e+n,g.y(e,.42)-.3,o*.16+r],[e+n*.9,t+.95,o*.16+r*.9],.03,p6,h6,5);u.cyl(e,t+1.65,o*.16,.58,.58,1.25,p6,[.28,.85,1],0,0,0,20),u.add(new vl(.58,18,7,0,6.2832,0,1.571),e,t+2.27,o*.16,0,0,0,p6,[.28,.85,1],1,.32,1);for(let n of[1.25,1.65,2.05])u.add(new yl(.585,.016,5,22),e,t+n,o*.16,Math.PI/2,0,0,0x9aa0a4,h6);u.rod([e+.5,t+1.1,o*.16],[e+.6,s-.3,o/2+.12],.022,9278616,h6,5)}if(c.antenna){let e=a*.3,t=s+d;u.rod([e,t-.3,0],[e,t+3,0],.022,9278616,h6,5),u.rod([e-.75,t+2.8,0],[e+.75,t+2.85,0],.014,9278616,h6,4);for(let n=0;n<8;n++)u.rod([e-.7+n*.2,t+2.82,-.42+n*.03],[e-.7+n*.2,t+2.82,.42-n*.03],.008,0x9aa0a4,h6,3)}e.addM2(u.build(),l)}function eb(e,t,n,r,i,a={}){let o=new _2,s=x1(a.seed??9);o.box(0,-.1,2.6,21.4,.5,17.4,9275516,g6),o.box(0,.02,11.6,5,.24,1.2,9275516,X);for(let e of[-1,1]){let t=e*6.6;o.box(t,.55,11.1,8,.9,.24,a6,m6),o.box(t,1.05,11.1,8.1,.1,.34,s6,X);for(let e=0;e<9;e++)o.box(t-4+.55+e*.86,.7,11.1,.34,.34,.27,d6,v6);o.box(e*2.55,.85,11.1,.44,1.5,.44,a6,m6),o.box(e*2.55,1.66,11.1,.56,.12,.56,s6,X)}for(let[e,t,n,r]of[[-3.4,4.6,4.6,6.4],[2.4,6,3.6,4.6]]){o.box(e,.165,t,n,.05,r,0xb08a42,X);for(let i=0;i<r/.3-1;i++)o.rod([e-n/2+.12,.185,t-r/2+.28+i*.3],[e+n/2-.12-s()*.2,.185,t-r/2+.28+i*.3+(s()-.5)*.05],.045,i%2?0xc29a4c:0xb48d42,X,4)}o.rod([.4,.22,3.2],[-1.3,.3,1.6],.022,0x9c7a44,X,5),o.box(.45,.25,3.25,.9,.05,.12,8216116,X,0,.75);let c=(e,t,n,r)=>o.add(new gl([[0,0],[.24,0],[.36,.18],[.42,.42],[.36,.66],[.27,.74],[.3,.8],[.26,.8],[.24,.7]].map(([e,t])=>new F(e*n,t*n)),18),e,.14,t,0,0,0,r,[.45,0,0]);c(8.7,-4.9,1.15,4861986),c(9.6,-4.3,.95,5584166),c(-8.9,-5,1.05,4861986);for(let e=0;e<9;e++){let t=e<5?4.2+e*.62:-4.4-(e-5)*.66,n=-5.55;c(t,n,.42+s()*.12,[0x9a5638,8210996,6122096][e%3]);for(let e=0;e<11;e++){let r=s()*6.28,i=.1+s()*.18,a=.35+s()*.45;o.rod([t,.45,n],[t+Math.cos(r)*i,.45+a,n+Math.sin(r)*i],.03,[4025130,5209904,3498028][e%3],X,3,.004)}if(e%2)for(let r=0;r<5;r++)o.add(new vl(.05,6,5),t+(s()-.5)*.4,.85+s()*.35,n+(s()-.5)*.4,0,0,0,e%4==1?0xc8447a:0xd9a52a,X)}{for(let e of[4.4,9.6])for(let t of[-1,1])o.rod([e,.1,9.2+t*.5],[e,2.15,9.2-t*.06],.03,0x9c8a4c,X,5);for(let e of[2.05])o.rod([3.9000000000000004,e,9.2],[10.1,e,9.2],.026,0xa8964f,X,6);let e=[[0xd8d4c8,.62,.85],[5930912,.7,1],[0xc26a72,.55,.75],[0xe0dccf,1.25,1.3],[3949650,.46,1.05],[0xd0a850,.58,.8]],t=4.75;for(let[n,r,i]of e){let e=[],a=[],s=[];y6.set(n);for(let o=0;o<=5;o++)for(let s=0;s<=6;s++){let c=o/5;e.push(t+r*s/6,2.05-i*c,9.2+.1*c+.055*Math.sin(s*1.9+n%7)*c+.1*c*c),a.push(y6.r,y6.g,y6.b)}for(let e=0;e<5;e++)for(let t=0;t<6;t++){let n=e*7+t;s.push(n,n+7,n+1,n+1,n+7,n+8)}o.raw(e,a,X,s),t+=r+.14}}for(let e=0;e<6;e++)for(let t=0;t<13-e;t++)o.cyl(-9.75,.22+e*.15,-2.2+t*.17+e*.085,.075,.08,.75+s()*.15,[7295542,8217154,6047280][t%3],X,0,0,Math.PI/2,7);o.cyl(6.4,.82,-1.8,.62,.62,.05,0xb4483a,[.5,0,0],0,0,0,22),o.cyl(6.4,.48,-1.8,.04,.3,.68,9278616,h6,0,0,0,10);for(let e=0;e<4;e++){let t=e*1.6+.3,n=6.4+Math.cos(t)*1.15,r=-1.8+Math.sin(t)*1.15;o.box(n,.52,r,.38,.05,.38,[0xb03428,3104666][e%2],[.4,0,0],0,t);for(let t of[-1,1])for(let i of[-1,1])o.rod([n+t*.19,.13,r+i*.19],[n+t*.15,.52,r+i*.15],.02,[0xb03428,3104666][e%2],[.4,0,0],4)}e.addM2(o.build(),new lr().makeRotationY(i).setPosition(t,n,r))}function tb(e,t,n){let r=x1(t),i=(e,t,n)=>new I(e,t,n),a=[],o=(t,a,o,s,c,l,u)=>{let d=t.clone(),f=o;for(let p=1;p<=c;p++){let m=p/c,h=t.clone().lerp(a,m).add(i((r()-.5)*l,(r()-.5)*l*.5,(r()-.5)*l).multiplyScalar(+(p<c))),g=B(o,s,m);e.tube(d,h,f,g,u*(p-1)/c,u*m,-2,n?9:7),d=h,f=g}return d},s=(e,t,c,l,u)=>{let d=e.clone().addScaledVector(t,c),f=o(e,d,l,l*.62,u>1?3:2,c*.16,.15);if(u<=0){a.push(f);return}let p=u>1?3:2+ +(r()<.6);for(let e=0;e<p;e++){let e=r()*6.28,a=.55+r()*.45,o=t.clone().add(i(Math.cos(e)*a,.18+r()*.25-(n?.14:0),Math.sin(e)*a)).normalize();s(f,o,c*(.62+r()*.22),l*.6,u-1)}u===1&&a.push(f)};if(n){for(let e=0;e<11;e++){let t=e/11*6.28+r()*.5,n=1.5+r()*.7,a=i(Math.cos(t)*.35,3+r()*.8,Math.sin(t)*.35);o(i(Math.cos(t)*n,-.2,Math.sin(t)*n),i(Math.cos(t)*n*.5,1.1,Math.sin(t)*n*.5),.34+r()*.16,.36,2,.12,0),o(i(Math.cos(t)*n*.5,1.1,Math.sin(t)*n*.5),a,.36,.34,2,.2,0)}for(let e=0;e<9;e++){let t=e/9*6.28+r()*.5,n=.22+r()*.5;s(i(0,3.1,0),i(Math.cos(t)*Math.cos(n),Math.sin(n),Math.sin(t)*Math.cos(n)),3+r()*1,.36,2)}s(i(0,3.2,0),i(.1,1,0),2.6,.34,2);for(let t of a)if(r()<.45){let n=1.2+r()*3.4,a=2+(r()*3|0);for(let o=0;o<a;o++){let a=i((r()-.5)*.9,-.2,(r()-.5)*.9).add(t);e.tube(a,i(a.x+(r()-.5)*.2,Math.max(0,a.y-n),a.z+(r()-.5)*.2),.02,.01,.3,1,-2,3)}}}if(n)for(let e=0;e<46;e++){let t=e*2.4,n=6*Math.sqrt((e+.5)/46),s=6.4+3*Math.sqrt(1-(n/6.3)**2)+(r()-.5)*.8,c=i(Math.cos(t)*n,s,Math.sin(t)*n);e%3==0&&o(i(Math.cos(t)*n*.35,5,Math.sin(t)*n*.35),c,.1,.03,3,.5,.3),a.push(c)}if(!n){let e=1.5+r()*.7,t=o(i(0,-.2,0),i((r()-.5)*.5,e,(r()-.5)*.5),.19,.15,3,.1,0);for(let e=0;e<4;e++){let n=e/4*6.28+r(),a=.55+r()*.5;s(t,i(Math.cos(n)*Math.cos(a),Math.sin(a),Math.sin(n)*Math.cos(a)),1.15+r()*.45,.1,1)}}let c=a.reduce((e,t)=>e.add(t),i(0,0,0)).multiplyScalar(1/a.length),l=Math.max(...a.map(e=>e.y)),u=Math.min(...a.map(e=>e.y));for(let t of a){let a=n?105:92,o=(n?1.45:.98)*(.8+r()*.45);for(let s=0;s<a;s++){let a=r()*6.28,s=r()*2-1,d=o*r()**.42,f=Math.sqrt(1-s*s),p=i(Math.cos(a)*f,s*.7,Math.sin(a)*f),m=t.clone().addScaledVector(p,d),h=r()*6.28,g=z((m.y-u+o)/(l-u+2*o)),_=z(m.clone().sub(c).length()/(n?6:2.6));e.blade(m,i(Math.cos(h)*.8+p.x*.6,r()*.5-.3+p.y*.3,Math.sin(h)*.8+p.z*.6),(n?.3:.26)+r()*.16,.075,.22,r,.5,z(.18+d/o*.52*(.55+.45*s)+.4*g*_),1)}}return e.build()}function nb(e){let t=x1(e),n=new _2,r=e=>e<1.06?B(.7,.78,e/1.06):B(.9,.07,z(e-1.02,0,1)**1.12),i=[];for(let e=0;e<=14;e++){let t=e/14*2.04;i.push(new F(Math.max(.03,r(t)-.07),t))}n.add(new gl(i,20),0,0,0,0,0,0,7232048,X),n.rod([0,1.8,0],[.03,2.42,.02],.032,l6,X,7,.026);let a=new yi,o=[0xc2a058,0xb8924a,0xcfb274,0xa98f5c,0xb39a55,0x9b8a62],s=(e,t,r,i,a,o,s,c)=>{let l=n.p.length/3,u=e.length;for(let d=0;d<u;d++){let f=d/(u-1),p=e[d],m=t*(1-f*.62),h=B(s,c,Math.min(1,f*1.5));for(let e of[-1,1]){n.p.push(p[0]+r*m*e,p[1],p[2]+i*m*e);let t=Math.hypot(a[0]+r*e*.5,a[1],a[2]+i*e*.5);n.n.push((a[0]+r*e*.5)/t,a[1]/t,(a[2]+i*e*.5)/t),n.c.push(o.r*h,o.g*h,o.b*h),n.k.push(.92,0,0),n.f.push(9,9,18,18)}if(d){let e=l+d*2;n.i.push(e-2,e-1,e,e-1,e+1,e)}}};for(let e=0;e<12;e++){let n=e>4,i=n?1.24+(e-5)*.128:.22+e*.215,c=r(i),l=Math.max(7,Math.round(c*34));for(let u=0;u<l;u++){let d=(u+t()*.8)/l*6.283+e*.37,f=(t()-.5)*(n?.22:.5),p=n?.34+t()*.16:.3+t()*.2,m=t()*(n?.045:.07),h=o[t()*o.length|0],g=.78+t()*.4;for(let e=0;e<13;e++){let e=d+(t()-.5)*.34/Math.max(.35,c),o=Math.cos(e),l=Math.sin(e),u=p*(.7+t()*.5),_=i+.03+t()*.13,v=(f+(t()-.5)*.3)*u,y=[];for(let e=0;e<4;e++){let a=e/3,s=Math.max(.015,_-u*a*(n?.74+.16*a:.95)),d=(n?c-.05+(i+.06-s)*.92-.075*a*a:r(Math.min(s,1.05))-.05+.06*a*a)+m+.02+(t()-.5)*.012*a;y.push([o*d-l*v*a,s,l*d+o*v*a])}let b=n?.72:.06;a.set(h).multiplyScalar(g*(.92+t()*.16)*(n?1.08:.92-.42*V(.62,1.05,i))),s(y,.006+t()*.006,-l,o,[o*(1-b*.5),b,l*(1-b*.5)],a,.38,1)}}}for(let e=0;e<90;e++){let n=t()*6.283,r=.1+t()*.26,i=.03+t()*.15,c=Math.cos(n),l=Math.sin(n);a.set(o[e%6]).multiplyScalar(.8+t()*.4),s([[c*.035,1.96,l*.035],[c*(.05+i*.3),1.98+r*.6,l*(.05+i*.3)],[c*(.05+i),1.98+r,l*(.05+i)]],.007,-l,c,[c*.7,.6,l*.7],a,.5,1)}for(let e of[2,2.025])n.add(new yl(.075,.012,5,14),0,e,0,Math.PI/2+.06,0,0,7165222,X);for(let e=0;e<150;e++){let n=t()*6.283,r=.72+t()*t()*.85,i=t()*6.283,c=.12+t()*.24,l=Math.cos(n)*r,u=Math.sin(n)*r,d=Math.cos(i),f=Math.sin(i);a.set(o[e%6]).multiplyScalar(.6+t()*.4),s([[l,.02,u],[l+d*c*.5,.03+t()*.04,u+f*c*.5],[l+d*c,.02,u+f*c]],.007,-f,d,[0,1,0],a,1,1)}return n.build()}function rb(e,t){let n=e.index.array,r=e.attributes.position.array,i=e.attributes.aLf.array,a=r.length/3,o=new Int32Array(a).map((e,t)=>t),s=e=>{for(;o[e]!==e;)e=o[e]=o[o[e]];return e};for(let e=0;e<n.length;e+=3){let t=s(n[e]);o[s(n[e+1])]=t,o[s(n[e+2])]=t}let c=new Map;for(let e=0;e<n.length;e+=3){let t=s(n[e]),r=c.get(t);r||c.set(t,r=[]),r.push(n[e],n[e+1],n[e+2])}let l=[],u=new Float32Array(r),d=0,f=Math.min(2.6,Math.sqrt(t)*1.08);for(let e of c.values()){if(i[e[0]*4+1]<-.5){l.push(...e);continue}if(d++%t)continue;let n=[...new Set(e)].sort((e,t)=>e-t),a=[0,0,0];for(let e of n)for(let t=0;t<3;t++)a[t]+=r[e*3+t]/n.length;for(let e of n)for(let t=0;t<3;t++)u[e*3+t]=a[t]+(r[e*3+t]-a[t])*f;n.length===6&&e.length===12?l.push(n[0],n[1],n[4],n[1],n[5],n[4]):l.push(...e)}let p=new vo;return p.setAttribute(`position`,new to(u,3)),p.setAttribute(`normal`,e.attributes.normal),p.setAttribute(`aLf`,e.attributes.aLf),p.setIndex(l),p}var ib=new I(0,1,0),ab=new lr,ob=new pn,sb=class{constructor(e,t,n,r,i=[110,260]){this.l=r,this.D=i,this.lv=new Int8Array(r.length).fill(-1),this.mt=r.map(e=>ab.compose(new I(e[0],e[1],e[2]),ob.setFromAxisAngle(ib,e[3]),new I(e[4],e[4],e[4])).clone()),this.k=0,this.x=1e9,this.z=0,this.im=[t,rb(t,2),rb(t,6)].map(t=>{let i=new ac(t,n,r.length);return i.count=0,i.castShadow=i.receiveShadow=!0,i.layers.enable(1),i.frustumCulled=!1,e.add(i),i})}update(e,t){let n=e.position.x,r=e.position.z;if(t===this.k&&Math.hypot(n-this.x,r-this.z)<4)return;this.k=t,this.x=n,this.z=r;let i=[0,0,0],a=!1,o=this.l.map((i,o)=>{let s=Math.hypot(i[0]-n,i[2]-r,e.position.y-i[1]-6)/t/i[4],c=this.lv[o],l=e=>c>=0&&c<=e?6:-6,u=s<this.D[0]+l(0)?0:s<this.D[1]+l(1)*2?1:2;return u!==c&&(a=!0,this.lv[o]=u),u});a&&(o.forEach((e,t)=>this.im[e].setMatrixAt(i[e]++,this.mt[t])),this.im.forEach((e,t)=>{e.count=i[t],e.visible=i[t]>0,e.instanceMatrix.needsUpdate=!0}))}};function cb(e,t,n=120){let r=t.geometry,i=r.index.array,a=r.attributes.position.array,o=new Map;for(let e=0;e<i.length;e+=3){let t=i[e]*3,r=Math.round(a[t]/n)+`,`+Math.round(a[t+2]/n),s=o.get(r);s||o.set(r,s=[]),s.push(i[e],i[e+1],i[e+2])}for(let n of o.values()){let i=new vo;for(let e in r.attributes)i.setAttribute(e,r.attributes[e]);i.setIndex(n);let o=new la,s=new I;for(let e of n)o.expandByPoint(s.fromArray(a,e*3));i.boundingBox=o,i.boundingSphere=o.getBoundingSphere(new so),i.boundingSphere.radius+=1;let c=new xs(i,t.material);c.castShadow=t.castShadow,c.receiveShadow=t.receiveShadow,c.layers.mask=t.layers.mask,e.add(c)}}var lb=5916214,ub=0x9a978f,db=[.9,0,0],fb=[.5,.7,1],pb=(e,t)=>U(e,t);_2.prototype.addM2=function(e,t){let n=new gn().getNormalMatrix(t),r=e.attributes.position,i=e.attributes.normal,a=this.p.length/3,o=new I;for(let e=0;e<r.count;e++)o.fromBufferAttribute(r,e).applyMatrix4(t),this.p.push(o.x,o.y,o.z),o.fromBufferAttribute(i,e).applyMatrix3(n).normalize(),this.n.push(o.x,o.y,o.z);let s=e.attributes.color.array,c=e.attributes.aMat.array;for(let e=0;e<s.length;e++)this.c.push(s[e]);for(let e=0;e<c.length;e++)this.k.push(c[e]);let l=e.index.array;for(let e=0;e<l.length;e++)this.i.push(a+l[e]);return this};var mb=(e,t,n=``)=>e2({side:2},{lambert:!0,key:e,vertSeason:!0,noSnow:!0,vpars:`attribute vec4 aLf; varying vec4 vLf; ${n}`,vert:`vec3 transformed=position; vLf=aLf; { vec3 wp=(modelMatrix*
#ifdef USE_INSTANCING
instanceMatrix*
#endif
vec4(transformed,1.)).xyz; float g=n2((wp.xz-uGust)*.03); float a=aLf.x*(uWind.z*.012)*(.4+g*1.6); vec2 o=uWind.xy*a*aLf.w+waveAt(wp.xz)*aLf.x*(.20+.10*aLf.y)*aLf.w; o+=vec2(sin(uTime*2.3+aLf.y*40.+wp.x),cos(uTime*1.9+aLf.y*50.+wp.z))*.02*aLf.x*(1.+uWind.z*.06); for(int i=0;i<8;i++){ /* 機甲落腳：震波掃過，枝葉跟著一顫 */ vec2 q=wp.xz-uRing[i].xy; float r=length(q)+.1,t=uRing[i].z-r/130.; if(t<0.||t>2.8) continue; float k=uRing[i].w*exp(-t*1.6)*(1.-exp(-t*14.))*(50./(50.+r)); o+=(q/r*sin(t*10.+aLf.y*5.)+vec2(-q.y,q.x)/r*sin(t*17.+aLf.y*40.)*.45)*k*aLf.x*.085; } transformed.xz+=o; transformed.y-=dot(o,o)*.06/max(1.,aLf.w); }`,fpars:`varying vec4 vLf; ${c2}`,color:`{ vec4 lw=lagW(vWP.xz); vec3 c; float r=vLf.y,fst=0.; /* 貼到鏡頭前的葉子一片片讓開，不擋住農夫與機甲 */ { float cd=distance(vWP,uCam); if(cd<7.){ float ig=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))); if(r<-.5? ig>smoothstep(3.7,4.5,cd) : mix(fract(r*17.3),ig,.22)>smoothstep(2.6,7.,cd)) discard; } } ${t} float sn=texture(tS0,guv(vWP.xz)).z; float up=normalize(vWN).y; c=mix(c,vec3(.78,.85,.94),smoothstep(.25,.6,sn*1.1+(n2(vWP.xz*4.+vWP.y*3.)-.5)*.9+up*.25-.25)*(r<-.5?.8*smoothstep(.35,.95,dot(normalize(vWN).xz,-uWind.xy)*.8+(n2(vec2(vWP.x*9.+vWP.z*9.,vWP.y*1.7))-.5)*1.1) : .9*mix(1.,smoothstep(.12,.62,up*.75+(n2(vWP.xz*1.1+vWP.y*1.4)-.5)*1.5),min(fst,1.))*(fst>1.5?.62*smoothstep(.95,.62,vLf.z)*smoothstep(.38,.62,n2(vWP.xz*2.3+vWP.y*1.9)):1.))); diffuseColor.rgb=c; gAO=mix(.45,1.,vLf.z); }`,lit:`float bk=pow(max(dot(normalize(vWP-uCam),uSun),0.),3.); reflectedLight.directDiffuse+=diffuseColor.rgb*directLight.color*st*(bk*.8+.12)*step(-.5,vLf.y)*vLf.z*mix(vec3(1.05,1.1,.5),vec3(.46,.5,.56),gW.w);`}),hb=class{constructor(){this.p=[],this.n=[],this.l=[],this.i=[]}blade(e,t,n,r,i,a,o,s=1,c=2){let l=new I(-t.z,0,t.x).normalize(),u=this.p.length/3,d=a();for(let a=0;a<=c;a++){let f=a/c,p=e.x+t.x*n*f,m=e.y+t.y*n*f-i*n*f*f,h=e.z+t.z*n*f,g=r*(a===c?.05:1-.45*f);this.p.push(p-l.x*g,m,h-l.z*g,p+l.x*g,m,h+l.z*g);for(let e=0;e<2;e++)this.n.push(t.x*.5,.85,t.z*.5),this.l.push(o,d,s*(.6+.4*f),1);a<c&&this.i.push(u+a*2,u+a*2+1,u+a*2+2,u+a*2+1,u+a*2+3,u+a*2+2)}}tube(e,t,n,r,i,a,o=-1,s=5){let c=t.clone().sub(e).normalize(),l=new I(1,0,.01).cross(c).normalize(),u=c.clone().cross(l),d=this.p.length/3;for(let c=0;c<=s;c++){let f=c/s*6.283,p=Math.cos(f),m=Math.sin(f);for(let[s,c,d]of[[e,n,i],[t,r,a]])this.p.push(s.x+(l.x*p+u.x*m)*c,s.y+(l.y*p+u.y*m)*c,s.z+(l.z*p+u.z*m)*c),this.n.push(l.x*p+u.x*m,l.y*p+u.y*m,l.z*p+u.z*m),this.l.push(d,o,.8,1);c<s&&this.i.push(d+c*2,d+c*2+2,d+c*2+1,d+c*2+1,d+c*2+2,d+c*2+3)}}build(){let e=new vo;return e.setAttribute(`position`,new L(this.p,3)),e.setAttribute(`normal`,new L(this.n,3)),e.setAttribute(`aLf`,new L(this.l,4)),e.setIndex(this.i),e}};function gb(e){let t=x1(e),n=new hb;for(let e=0;e<26;e++){let e=t()*6.28,r=Math.sqrt(t())*1.5,i=9+t()*6,a=.1+t()*.22,o=new I(Math.cos(e)*r,0,Math.sin(e)*r),s=Math.cos(e)*a,c=Math.sin(e)*a,l=o.clone();for(let e=1;e<=5;e++){let r=e/5,a=new I(o.x+s*i*r*r*1.1,i*r*(1-.12*r*r),o.z+c*i*r*r*1.1);if(n.tube(l,a,.055*(1-r*.6)+.01,.055*(1-r*.6),(r-.2)**2*i*1.2,r*r*i*1.2,-1,4),e>=2)for(let e=0;e<11;e++){let e=t()*6.28,o=l.clone().lerp(a,t()),s=.7+t()*1,c=o.clone().add(new I(Math.cos(e)*t()*1,(t()-.3)*.6,Math.sin(e)*t()*1));n.blade(c,new I(Math.cos(e)*.8,.15-t()*.5,Math.sin(e)*.8),s,.1+t()*.05,.35,t,r*r*i*1.25,.55+.45*t(),2)}l=a}}return n.build()}function _b(e){let t=x1(e),n=new hb,r=9+t()*4,i=new I;for(let e=1;e<=5;e++){let t=e/5,a=new I(Math.sin(t*1.4)*.25,r*t,Math.cos(t*2)*.12-.12);n.tube(i,a,.078,.072,(t-.2)**2*r*.35,t*t*r*.35,-2,7),i=a}n.tube(i,i.clone().add(new I(0,1,0)),.088,.05,r*.35,r*.37,-3,7);for(let e=0;e<9;e++){let a=e/9*6.28+t()*.4,o=1.05-e%3*.48,s=i.clone().add(new I(0,.95,0)),c=2.3+t()*.3,l=e=>new I(s.x+Math.cos(a)*c*e*Math.cos(o*(1-e*.9)),s.y+Math.sin(o)*c*e-1.55*e*e*(1.35-o*.5),s.z+Math.sin(a)*c*e*Math.cos(o*(1-e*.9))),u=l(0);for(let e=1;e<=6;e++){let t=l(e/6);n.tube(u,t,.022*(1.1-e/7),.022*(1-e/7),r*.35+(e-1)*.23,r*.35+e*.23,-3,4),u=t}for(let e=0;e<34;e++){let i=(e+1.5)/35,o=l(i);for(let e of[-1,1]){let s=a+e*(1.25-.75*i)+(t()-.5)*.12,c=new I(Math.cos(s),-.1-.3*t(),Math.sin(s));n.blade(o,c,.66*(1-Math.abs(i-.42)*.95)*(.9+t()*.2),.026,.42+t()*.25,t,r*.35+i*1.4,.72+.25*t(),2)}}}return n.build()}var vb=(e,t,n,r=!0,i)=>{let a=new ac(e,t,n.length),o=new lr,s=new pn,c=new I(0,1,0);return n.forEach((e,t)=>a.setMatrixAt(t,o.compose(new I(e[0],e[1],e[2]),s.setFromAxisAngle(c,e[3]),new I(e[4],e[4],e[4])))),a.castShadow=r,a.receiveShadow=!0,a.layers.enable(1),a.frustumCulled=!1,i.add(a),a},yb=class{constructor(e,t,n){this.w=t,this.scene=e;let r=t.solids.length,i=x1(77),a=this.pm=e2({vertexColors:!0,side:2},{key:`prop`,vpars:`attribute vec3 aMat; varying vec3 vMt;`,vert:`vec3 transformed=position; vMt=aMat;`,fpars:`varying vec3 vMt;`,color:`{ vec3 a=abs(vWN); vec2 q=a.y>.7?vWP.xz:a.x>a.z?vWP.zy:vWP.xy; float n=fbm2(q*1.7),f=n2(q*23.); gRough=vMt.x; vec3 c=diffuseColor.rgb; bool red=c.r>c.g*1.9&&c.r<.35; vec2 bw=fwidth(q/vec2(.24,.075)); if(vMt.z>3.5&&vMt.z<4.5&&a.y<.7){ vec2 b=q/vec2(.24,.075); b.x+=.5*mod(floor(b.y),2.); vec2 e=abs(fract(b)-.5); float mo=max(smoothstep(.44,.48,e.x),smoothstep(.36,.46,e.y)); float bf=1.-smoothstep(.22,.60,max(bw.x,bw.y)); c*=mix(1.,.72+.5*hash22(floor(b)).x,bf); c=mix(c,vec3(.30,.27,.235),mix(.20,mo*.75,bf)); c=mix(c,vec3(.30,.27,.24),smoothstep(.55,.8,n2(q*.7+4.))*.22); } if(red&&a.y>.55){ float lk=smoothstep(.42,.78,n2(q*.55)*.6+n2(q*2.1)*.4); c=mix(c,vec3(.085,.080,.062),lk*.62); c=mix(c,vec3(.33,.27,.21),smoothstep(.62,.85,n2(q*1.3+20.))*.35); c*=.75+.5*n2(q*vec2(5.,5.)+3.); } c*=.72+.5*n; c*=.92+.16*f; float dr=smoothstep(.45,.8,n2(vec2(q.x*3.,q.y*.25))); c*=1.-.28*dr; if(vMt.z>4.5){ float ju=toUV(vWP.xz).x; float jt=smoothstep(.490,.497,abs(fract(ju/3.)-.5)); c*=1.-.5*jt; vec4 lw=lagW(vWP.xz); c=mix(c,vec3(.085,.12,.05),smoothstep(.40,.72,n*.7+n2(q*.6)*.45)*.65*(lw.x+lw.y+.3*lw.z)); } diffuseColor.rgb=c; }`,metal:`metalnessFactor=vMt.y;`,post:`if(vMt.z>2.5&&vMt.z<3.5) gl_FragColor.rgb=mix(vec3(1.9,1.05,.42),vec3(1.2,.62,.25),n2(vWP.xy*3.));`}),o=new _2,s=[],c=[],l=[],u=[],d=[];for(let e of g0){let n=(e.u0+e.u1)/2,r=(e.v0+e.v1)/2,[a,c]=l0(n,r),f=-Math.atan((o0(n+5)-o0(n-5))/10),p=e.u1-e.u0,m=e.v1-e.v0,h=e.level-.1,g=r>0?Math.PI:0,_=(e,t)=>{let n=g?-1:1,r=Math.cos(f),i=Math.sin(f);return[a+(e*r+t*i)*n,c+(-e*i+t*r)*n]},v=(e,n,r,i,a,...s)=>{let[c,l]=_(e,n);E6(o,c,h,l,f+g+r,i,a,...s);let u=Math.max(1,Math.round(i/a));for(let o=0;o<u;o++){let s=(o+.5)/u*i-i/2,[c,l]=_(e+Math.cos(r)*s,n-Math.sin(r)*s);t.solids.push({x:c,z:l,r:a*.56})}},y=(t,n,r=1)=>{let[a,o]=_(t,n);d.push([a,e.level,o,i()*6,r*(.7+i()*.7)])};if(e.type===`sanheyuan`){v(0,-9.6,0,19,7,3.7,{swallow:!0,lit:!0,main:!0,antenna:!0,seed:11}),v(-13.6,2,Math.PI/2,14,5.4,3.05,{lit:!0,tower:!0,seed:12}),v(13.6,2,-Math.PI/2,14,5.4,3.05,{seed:13}),v(-20.8,3,Math.PI/2,10,4.2,2.7,{plas:!0,seed:14}),eb(o,a,h,c,f+g,{seed:Math.round(n)});{let[e,t]=_(17.6,12.5);u.push([e,h-.1,t,2,1.15]);let[n,r]=_(-17.5,13.2);u.push([n,h-.1,r,4,.95])}for(let e=0;e<70;e++){let t=i()*21-10.5;y(t,11.55+i()*.5),e%2&&y((i()<.5?-1:1)*(16.9+i()*.5),i()*15-5),e%3==0&&y(t*.9,-13.5-i()*1.2,1.3),y((i()*2-1)*(p/2-1),(i()*2-1)*(m/2-1)>0?m/2-.8-i()*4:-m/2+.8+i()*2,1.1)}for(let e=0;e<12;e++){let[t,n]=_(-p/2+2+e*(p-4)/11,-m/2+1.6);s.push([t,h-.8,n,i()*6,.75+i()*.35])}for(let e=0;e<9;e++){let[t,n]=_(-p/2+3+e*(p-6)/8+i(),m/2-2);(e<3||e>5)&&l.push([t,h-.3,n,i()*6,.85+i()*.3])}}else{let[e,t]=_(0,-5);{let[e,t]=_(1,-2);o.box(e,h-.1,t,21,.5,13,9275516,[.9,0,5],0,f,0);for(let e=0;e<60;e++)y((i()*2-1)*(p/2-1),(i()*2-1)*(m/2-1),1.1)}o.box(e,h+2,t,14,4,8,9149084,fb,0,f,0);for(let n of[-1,1])o.box(e+Math.sin(f)*n*2.3,h+4.7,t+Math.cos(f)*n*2.3,15.4,.1,5.3,5601926,fb,n*.27,f,0);let[n,r]=_(0,-.95);o.box(n,h+1.5,r,4,3,.12,3753804,fb,0,f,0);let[a,c]=_(10,-6);o.cyl(a,h+3.4,c,.9,.9,2,0xc8ccd0,[.25,.9,1],0,0,0,18),o.box(a,h+1.2,c,1.6,2.4,1.6,ub,db,0,f,0);for(let e=0;e<5;e++){let[t,n]=_(-p/2+2+e*3,-m/2+2);s.push([t,h-.8,n,i()*6,.7+i()*.3])}for(let e=0;e<4;e++){let[t,n]=_(p/2-2,-m/2+6+e*5);l.push([t,h-.3,n,i()*6,.9+i()*.3])}}}for(let e of t.ropes)s.push([e.ax,pb(e.ax,e.az+1.8)-.1,e.az+1.8,i()*6,.95]),s.push([e.bx,pb(e.bx,e.bz-1.5)-.1,e.bz-1.5,i()*6,.85]);for(let[e,n]of[[-226.8,26],[221.4,24],[33.2,62]])for(let r=-760;r<760;r+=n*(1+i()*1.8)){let[n,a]=l0(r,e);if(i()<.72&&!(e===33.2&&r>-500&&r<-410))for(let e=0;e<1+i()*3;e++){let r=n+e*2.6;rv(r,a).kind!==`canal`&&!t.ropes.some(e=>Math.hypot(e.ax-r,e.az-a)<6)&&l.push([r,pb(r,a)-.1,a,i()*6,.8+i()*.4])}}for(let e=0;e<260;e++){let e=i()<.5?-1:1,[t,n]=l0(-780+i()*1570,e*(322+i()*22));(i()<.5?c:u).push([t,pb(t,n)-.3,n,i()*6,.9+i()*.7])}let f=mb(`bamboo`,`if(r<-.5) c=vec3(.16,.20,.06)*lw.x+vec3(.11,.17,.05)*lw.y+vec3(.26,.22,.08)*lw.z+vec3(.20,.18,.11)*lw.w; else { c=(vec3(.17,.27,.05)*lw.x+vec3(.075,.165,.035)*lw.y+vec3(.24,.22,.055)*lw.z+vec3(.17,.17,.09)*lw.w)*(.7+.6*r); }`),p=mb(`palm`,`if(r<-2.5) c=vec3(.15,.23,.06); else if(r<-1.5) c=mix(vec3(.40,.40,.36),vec3(.27,.285,.23),smoothstep(.05,.13,fract(vWP.y*4.)))*(.75+.5*n2(vWP.xy*3.)); else { fst=2.; c=(vec3(.11,.21,.045)*lw.x+vec3(.06,.15,.035)*lw.y+vec3(.15,.18,.05)*lw.z+vec3(.12,.14,.07)*lw.w)*(.7+.6*r); }`),m=mb(`tree`,`if(r<-.5) c=mix(vec3(.070,.066,.060),vec3(.150,.146,.136),n2(vec2((vWP.x+vWP.z)*7.,vWP.y*1.6))*.7+n2(vWP.xy*19.)*.3); else { c=forestTone(lw,vWP.xz*1.7+r*9.)*(.75+.7*r); if(lw.w>.3&&r<lw.w*.55&&vLf.w>.5) discard; }`),h=s.concat(c);this.lods=[],this.lk=n.trees>4e3?1:n.trees>2500?.75:.45;for(let t=0;t<3;t++)for(let[n,r,i]of[[gb(3+t),f,h],[_b(9+t),p,l],[tb(new hb,21+t),m,u]])this.lods.push(new sb(e,n,r,i.filter((e,n)=>n%3===t)));vb(function(e,t){let n=x1(t);for(let t=0;t<26;t++){let t=n()*6.28,r=n()*.28;e.blade(new I(Math.cos(t)*r,-.03,Math.sin(t)*r),new I(Math.cos(t)*.45,1,Math.sin(t)*.45),.22+n()*.42,.012,.35,n,.25,1,2)}return e.build()}(new hb,7),mb(`tuft`,`c=(grassTone(lw)*1.05)*(.6+.6*r);`),d,!1,e),t.solids.push(...s.map(e=>({x:e[0],z:e[2],r:1.4*e[4]})),...l.map(e=>({x:e[0],z:e[2],r:.35})));let g=(e,t)=>{let n=x1(e*977+5),r=[],i=[],a=[],o=7+e%3,s=[.85,1.25,1][e%3],c=[1.15,.8,1][e%3];for(let l=0;l<o;l++){let u=l/(o-1),d=l*2.4+n()*.9,f=l===o-1?.08:(.62-.34*u)*(.8+n()*.5)*c,p=(.52-.2*u)*(.75+n()*.5),m=Math.cos(d)*f,h=(-.35+1.15*u+(n()-.5)*.25)*s,g=Math.sin(d)*f,_=new hl(1,+(l<5&&!t)).attributes.position;for(let t=0;t<_.count;t++){let n=_.getX(t),o=_.getY(t),s=_.getZ(t),c=.62+.78*w1(n*1.9+l*3+5,o*1.9+s*2.3+e,3),d=n*c*p,f=o*c*p*.82,v=s*c*p;r.push(m+d,h+f,g+v);let y=Math.hypot(m+d,(h+f)*.8+.3,g+v)||1,b=n*.6+(m+d)/y*.6,x=o*.6+((h+f)*.8+.3)/y*.6,S=s*.6+(g+v)/y*.6,C=Math.hypot(b,x,S)||1;i.push(b/C,x/C,S/C),a.push(.15,S1(l,e),z(.3+.45*(o*.5+.5)+.32*u),1)}for(let o=0;o<(t?8:22);o++){let s=n()*6.283,c=n()*1.5-.5,d=Math.sqrt(Math.max(0,1-c*c)),f=[Math.cos(s)*d,c,Math.sin(s)*d],_=p*(.72+n()*.3),v=[m+f[0]*_,h+f[1]*_*.82,g+f[2]*_],y=(.05+n()*.06)*(t?1.7:1.05),b=new I(n()-.5,n()-.5,n()-.5).normalize(),x=new I(...f),S=new I().crossVectors(x,b).normalize(),C=x.clone().multiplyScalar(.7).addScaledVector(b,.6).normalize(),w=(e,t)=>[v[0]+S.x*e*y+C.x*t*y,v[1]+S.y*e*y+C.y*t*y,v[2]+S.z*e*y+C.z*t*y];for(let t of[w(-1,-.6),w(1,-.6),w(.1,1.9)])r.push(...t),i.push(f[0]*.8,f[1]*.6+.4,f[2]*.8),a.push(.2,S1(l*31+o,e),z(.4+.4*(c*.5+.5)+.32*u),1)}}let l=new vo;return l.setAttribute(`position`,new L(r,3)),l.setAttribute(`normal`,new L(i,3)),l.setAttribute(`aLf`,new L(a,4)),l},_=[];for(let e=0;_.length<n.trees&&e<n.trees*6;e++){let e=i()<.5?-1:1,t=-1150+i()*2300,n=18+330*i()*i(),r=o0(t)+e*(r0+n);if(t>780||Math.abs(t)<780||i()<.6){let a=t>800?o0(t)+e*(50+i()*500):t<-800?e*(70+i()*400):r;_.push([t,pb(t,a)+.3,a,i()*6,3.4+i()*i()*6.4,Math.abs(t)<800&&n<52])}}let v=mb(`forest`,`fst=1.; vec3 an=abs(normalize(vWN)); vec2 lq=an.y>.6?vWP.xz:an.x>an.z?vWP.zy:vWP.xy; float l1=n2(lq*1.9),l2=n2(lq*5.3+7.); c=forestTone(lw,vWP.xz*.23+r*31.)*(.80+.42*r); c*=.52+.86*smoothstep(.18,.85,l1*.55+l2*.45);`);for(let t=0;t<6;t++){let r=g(t%3,t>2),i=_.filter((e,n)=>n%3==t%3&&e[5]===t<3);for(let t=0;t<8;t++){let a=i.filter(e=>(e[0]<-480?0:e[0]<0?1:e[0]<480?2:3)*2+ +(e[2]>0)===t);if(!a.length)continue;let o=vb(r,v,a,n.trees>2500,e);o.computeBoundingSphere(),o.boundingSphere.radius+=6,o.frustumCulled=!0}}this.poles=[];for(let e=-770;e<=780;e+=41){let[t,n]=l0(e,31.7);this.poles.push([t,pb(t,n),n]);let r=pb(t,n);o.cyl(t,r+4.2,n,.11,.17,8.6,ub,db,0,0,0,10),o.box(t,r+8,n,.12,.12,2,7169628,db);for(let e of[-1,0,1])o.cyl(t,r+8.18,n+e*.85,.05,.07,.2,0xe6e2da,[.2,0,0],0,0,0,8);Math.round(e)%3==0&&o.cyl(t+.3,r+6.9,n,.28,.28,.8,8883600,fb,0,0,0,12)}this.wires();let y=new _2;y.add(new yl(.24,.024,8,22),0,0,0,0,0,0,0xb02a1c,[.5,.3,0]);for(let e=0;e<5;e++)y.box(Math.cos(e/5*6.283)*.12,Math.sin(e/5*6.283)*.12,0,.24,.026,.02,0xb02a1c,[.5,.3,0],0,0,e/5*6.283);y.cyl(0,0,0,.045,.045,.1,3355443,fb,Math.PI/2,0,0,10);let b=y.build(),x=new _2().box(0,.6,0,.05,1.25,1.9,6048314,[.7,.5,1]).build();this.gates=t.cl.gates.map(t=>{let n=u0(t.u,e0[t.sep][0])+.3,r=-Math.atan((o0(t.x+3)-o0(t.x-3))/6);for(let e of[-1,1])o.box(t.x+Math.sin(r)*e*1.25,n+.1,t.z+Math.cos(r)*e*1.25,.34,2.6,.34,ub,db,0,r,0);o.box(t.x,n+1.35,t.z,.3,.24,2.85,ub,db,0,r,0),o.cyl(t.x,n+.9,t.z,.03,.03,1.5,7829367,fb);let i=new xs(b,a),s=new xs(x,a);i.position.set(t.x+Math.sin(r)*1.25*-1,n+1.05,t.z+Math.cos(r)*1.25*-1-.28),t.wy=n+1.05,s.position.set(t.x,n-1.4,t.z),s.rotation.y=r;for(let t of[i,s])t.castShadow=t.receiveShadow=!0,t.layers.enable(1),e.add(t);return{g:t,wh:i,pl:s,y:n}});let S=new _2;S.cyl(0,.35,0,.62,.75,.7,ub,db,0,0,0,12),S.cyl(0,2.4,0,.3,.36,3.6,0xd8d3c4,[.55,.2,0],0,0,0,18),S.cyl(0,4.35,0,.38,.3,.4,4016716,fb,0,0,0,18);for(let e=0;e<4;e++)S.add(new yl(.62-e*.07,.035,8,28),0,4.8+e*.28,0,Math.PI/2,0,0,0xb87a3a,[.35,.9,1]);S.cyl(0,5.3,0,.05,.05,1.8,4016716,fb),S.box(.33,1.7,0,.1,.8,.42,4872784,[.5,.3,0]),S.box(0,2.9,0,.66,.14,.66,9056288,db);let C=S.build();for(let n of t.pylons){let t=new xs(C,a);t.position.set(n.x,pb(n.x,n.z),n.z),t.castShadow=t.receiveShadow=!0,t.layers.enable(1),e.add(t)}let w=new vl(.13,12,8);this.lamps=t.pylons.map(t=>{let n=new xs(w,new rs({color:0xffffff}));return n.position.set(t.x,pb(t.x,t.z)+6.3,t.z),n.layers.enable(1),e.add(n),n});for(let e=0;e<200;e++)i();let T=[nb(5),nb(23)];this.straws=t.straws.map((t,n)=>{let r=new xs(T[n&1],a);return r.rotation.y=n*2.1,r.position.set(t.x,pb(t.x,t.z),t.z),r.castShadow=r.receiveShadow=!0,r.layers.enable(1),e.add(r),r}),t.solids.push(...t.straws.map(e=>({x:e.x,z:e.z,r:.85}))),this.vmat=e2({side:2},{key:`vine`,vpars:`attribute vec3 aV; uniform vec4 uV; varying float vS; varying vec2 vK;`,vert:`vec3 transformed=position; vS=aV.x; vK=aV.yz; { float g=uV.x; float k=smoothstep(g+.02,g-.02,aV.x); transformed=mix(aV.yyy*0.+vec3(transformed.x,transformed.y-(1.-k)*30.,transformed.z),transformed,k); }`,fpars:`varying float vS; varying vec2 vK; uniform vec4 uV; `+c2,color:`if(vS>uV.x) discard; { float cd=distance(vWP,uCam); if(cd<8.){ float ig=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))); if(ig>smoothstep(3.6,8.,cd)) discard; } } /* 貼到鏡頭前要讓開 */
 if(vK.y>8.) diffuseColor.rgb=mix(vec3(.085,.19,.035),vec3(.185,.115,.040),uV.y*.85)*(.45+.8*vK.x); else { float a=vK.x+vS*7.; vec2 q=vec2(a*9.,vS*150.); float ao=clamp((fract(vK.y)-.02)/.9,0.,1.); q.x+=floor(vK.y)*5.; float fib=n2(q*vec2(1.6,.2))*.4+n2(q*vec2(4.7,.5))*.35+n2(q*vec2(9.,3.))*.25,cr=smoothstep(.30,.48,n2(q*vec2(2.6,.16)+3.)*.55+n2(q*vec2(6.3,.5))*.45),mo=smoothstep(.52,.72,n2(vec2(a*2.+floor(vK.y),vS*34.))); vec3 b=mix(vec3(.10,.155,.045),vec3(.215,.155,.095),uV.y)*(.45+1.1*fib)*mix(.32,1.,cr); b=mix(b,vec3(.085,.12,.035)*(.6+fib),mo*.55); diffuseColor.rgb=b*mix(.22,1.25,ao); gAO=mix(.25,1.,ao)*mix(.6,1.,cr); } gRough=.95;`}),this.vines=t.ropes.map(t=>{let n=this.vmat.clone(),r=this.vmat.onBeforeCompile,i={value:new ir};n.onBeforeCompile=(e,t)=>{r(e,t),e.uniforms.uV=i},n.customProgramCacheKey=()=>`vine`;let a=pb(t.ax,t.az)+5.2,o=pb(t.bx,t.bz)+5,s=[],c=[],l=[],u=[],d=x1(t.id+5);for(let e=0;e<7;e++){let n=e<4?.155:.065,r=e*1.5708,i=e<4?.235:.5,d=s.length/3;for(let f=0;f<=110;f++){let p=f/110,m=12*p*(1-p),h=r+p*26,g=B(t.ax,t.bx,p)+Math.cos(h)*i,_=B(a,o,p)-m+Math.sin(h)*i-(e>=4?Math.sin(p*40+e)**2*.62:0),v=B(t.az,t.bz,p);for(let t=0;t<9;t++){let r=Math.cos(t/8*6.2832),i=Math.sin(t/8*6.2832),a=n*(1+.22*Math.sin(p*90+e*2+t*2.4));s.push(g+r*a,_+i*a,v),c.push(r,i,0),l.push(p,t/8,e+.02+.9*V(-.55,.75,r*Math.cos(h)+i*Math.sin(h)))}if(f<110)for(let e=0;e<8;e++){let t=d+f*9+e,n=t+1;u.push(t,t+9,n,n,t+9,n+9)}}}for(let e=0;e<2600;e++){let e=Math.min(1,Math.max(0,Math.floor(d()*58)/58+(d()-.5)*.022)),n=d()*6.283,r=.11+d()*.19,i=r*.21,f=Math.cos(n),p=Math.sin(n),m=.3+d()*.3,h=B(t.ax,t.bx,e)+f*m,g=B(a,o,e)-12*e*(1-e)+.28-d()*d()*1.25,_=B(t.az,t.bz,e)+p*m,v=s.length/3;s.push(h,g,_,h+f*r*.3-p*i,g-r*.42,_+p*r*.3+f*i,h+f*r*.45,g-r,_+p*r*.45,h+f*r*.3+p*i,g-r*.42,_+p*r*.3-f*i);for(let t=0;t<4;t++)c.push(f*.75,.6,p*.75),l.push(e,.3+d()*.7,9);u.push(v,v+1,v+2,v,v+2,v+3)}let f=new vo;f.setAttribute(`position`,new L(s,3)),f.setAttribute(`normal`,new L(c,3)),f.setAttribute(`aV`,new L(l,3)),f.setIndex(u);let p=new xs(f,n);return p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1,p.layers.enable(1),e.add(p),{m:p,uv:i,v:t}}),this.head(o,t,u,m,f,i),this.shrine(o,...l0(-383,31),1),this.shrine(o,...l0(150,-118.4),.8);for(let[e,t]of[[-405,-50],[-300,60],[-140,-48],[60,55],[240,-52]]){let[n,r]=l0(e,t),i=pb(n,r);o.rod([n,i,r],[n,i+1.9,r],.035,lb,db),o.rod([n-.7,i+1.45,r],[n+.7,i+1.4,r],.03,lb,db),o.add(new il(.16,.3,.8,10),n,i+1.15,r,0,0,0,9263690,db),o.box(n-.5,i+1.38,r,.5,.2,.14,9263690,db),o.box(n+.5,i+1.38,r,.5,.2,.14,9263690,db),o.add(new vl(.14,10,8),n,i+1.78,r,0,0,0,0xcbb88a,db),o.add(new il(.12,.3,.1,14),n,i+1.9,r,0,0,0,0xb09a62,db)}{let t=new xs(o.build(),a);t.castShadow=t.receiveShadow=!0,t.layers.enable(1),cb(e,t)}this.solids=t.solids.slice(r),this.canals(e),this.mountains(e),this.egrets(e,i)}lod(e,t){for(let n of this.lods)n.update(e,t*this.lk)}shrine(e,t,n,r){(function(e,t,n,r,i){let a=new _2;a.box(0,.16,.1,3.3,.42,3.4,s6,X),a.box(0,.1,-1.85,1.5,.24,.5,s6,X),a.box(0,1.15,.75,2.1,1.6,1.3,a6,m6);for(let e of[-1,1]){a.box(e*.98,1.15,-.1,.2,1.6,.55,a6,m6),a.box(e*.98,1.15,-.42,.24,1.6,.1,9188390,X),a.box(e*.98,1.2,-.485,.15,1.1,.02,0xc9982e,X);for(let t=0;t<4;t++)a.box(e*.98,.82+t*.25,-.5,.08,.1,.012,2756616,X);a.cyl(e*1.12,1.12,-1.05,.085,.095,1.6,9188390,v6,0,0,0,12),a.cyl(e*1.12,.42,-1.05,.14,.16,.14,s6,X,0,0,0,12),a.add(new vl(.15,14,10),e*.72,1.62,-1.12,0,0,0,0xd23a1e,[.4,0,0],1,.85,1),a.rod([e*.72,1.4,-1.12],[e*.72,1.24,-1.12],.016,f6,X,4)}a.box(0,1.9,-1.02,2.6,.2,.16,9188390,X),a.box(0,1.9,-1.115,.95,.2,.03,1780298,X);for(let e=0;e<3;e++)a.box(-.26+e*.26,1.9,-1.135,.15,.13,.01,f6,h6);a.box(0,1.15,.02,1.76,1.6,.06,2757132,X),a.box(0,.72,-.12,1.5,.55,.42,8004632,X),a.box(0,1.52,-.02,1.3,.5,.03,0xc8761e,_6);for(let[e,t]of[[0,.15],[-.38,.1],[.38,.1]])a.add(new vl(t,12,9),e,1.05+t,-.12,0,0,0,0xb58a2e,[.4,.5,0],1,1.2,.8),a.add(new vl(t*.55,10,8),e,1.05+t*2.5,-.12,0,0,0,0xc79a62,X),a.box(e,1.05+t*3.1,-.12,t,t*.3,t*.7,1840144,X);for(let e of[-1,1])a.add(new vl(.05,8,6),e*.62,1.1,-.22,0,0,0,0xff7a30,_6);S6(a,x6(a,2.6,3,2,.82,{ov:.28,side:.22,pitch:.15,row:.17,lift:.22,col:0xa86a3c,glaze:1,small:1,trim:9188390}),2.6,3,2,8669242,X),C6(a,2.6,3.05,.42,!0,0xb8a98c),a.cyl(0,.55,-1.55,.24,.17,.22,0x9a7a34,[.4,.8,1],0,0,0,16),a.add(new yl(.24,.025,6,18),0,.66,-1.55,Math.PI/2,0,0,0xb08c3c,[.35,.8,1]);for(let e=0;e<3;e++){let t=e*2.09;a.rod([Math.cos(t)*.17,.44,-1.55+Math.sin(t)*.17],[Math.cos(t)*.22,.28,-1.55+Math.sin(t)*.22],.03,9071660,h6,5)}for(let e=0;e<7;e++){let t=e*2.4,n=.03+e*.012,r=Math.cos(t)*n,i=-1.55+Math.sin(t)*n;a.rod([r,.62,i],[r*1.5,.98+e%3*.05,i+r*.2],.006,9062954,X,3),a.add(new vl(.011,5,4),r*1.5,.98+e%3*.05,i+r*.2,0,0,0,0xff4a18,_6)}e.addM2(a.build(),new lr().makeScale(i,i,i).setPosition(t,n,r))})(e,t,pb(t,n),n,r),this.w.solids.push({x:t,z:n+.4*r,r:1.5*r})}head(e,t,n,r,i,a){let[o,s]=l0(772,4),c=pb(o-30,s);this.weir={x:o,y:c+3,z:s};let l=new xs(function(e,t,n,r){let i=4024944,a=3093558,o=[],s=[],c=[],l=r-26;e.box(t+.6,n+.1,r,3.4,2.6,58,u6,g6),e.box(t-1.9,n-.2,r,2.4,1.6,58,u6,g6),e.box(t-6.6,n+.15,r,.45,1.9,56,u6,g6);for(let i of[-1,1])e.box(t-3.6,n+.9,r+i*28.2,7.6,3.4,.7,u6,g6),e.box(t+.4,n+2.3,r+i*27.8,3.6,5.2,2.2,u6,g6);for(let r=0;r<7;r++){let a=l+r*8.6;e.box(t-.1,n+2.4,a,4.4,5.6,1.05,u6,g6),e.cyl(t-2.3,n+2.4,a,.52,.52,5.6,u6,g6,0,0,0,14),e.box(t-.1,n+5.32,a,4.9,.26,1.4,u6,g6);for(let r of[-.8,.8])e.rod([t+r,n+5.3,a],[t+r,n+7.5,a],.09,i,h6,6)}e.box(t,n+5.55,r,2.4,.26,54,u6,g6),e.rail([[t-1.12,n+5.68,r-26.6],[t-1.12,n+5.68,r+26.6]],0xa8a69c,1.05),e.rail([[t+1.12,n+5.68,r-26.6],[t+1.12,n+5.68,r+26.6]],0xa8a69c,1.05);for(let a of[-.8,.8])e.box(t+a,n+7.55,r,.16,.22,52.6,i,h6);let u=(e,t,n,r,i,a)=>(o.push(e,t,n),s.push(r,i,a),o.length/3-1);for(let r=0;r<6;r++){let s=l+(r+.5)*8.6,d=r===1?.62:r===4?.56:r===2?.12:0,f=n+2.65+d;e.box(t-.95,f,s,.1,2.55,7.5,i,[.55,.45,0]);for(let n=0;n<4;n++)e.box(t-1.08,f-1.1+n*.73,s,.2,.12,7.5,i,[.55,.45,0]);for(let n=0;n<6;n++)e.box(t-1.06,f,s-3.75+.3+n*6.9/5,.16,2.5,.1,i,[.55,.45,0]);for(let r of[-1,1])e.rod([t-.95,f+1.2,s+r*2.4],[t-.95,n+7.4,s+r*2.4],.035,a,h6,5);if(e.box(t,n+6.05,s,.8,.75,1,5601868,[.5,.3,0]),e.cyl(t,n+6.5,s+.95,.24,.24,.8,a,h6,Math.PI/2,0,0,14),e.rod([t,n+6.3,s-2.5],[t,n+6.3,s+2.5],.05,a,h6,6),e.add(new yl(.34,.03,6,18),t-.55,n+6.3,s,0,Math.PI/2,0,0xb02a1c,[.5,.3,0]),d>.05){let e=o.length/3,i=n+1.4+d,a=d>.3?1:.25;for(let e=0;e<=14;e++)for(let o=0;o<=14;o++){let c=e/14,l=o/14;u(t-1-(d>.3?2.9:2.2)*c,Math.max(n+.55,i-(i-n-.5)*c*c),s-3.7+l*7.4,l*7.5+r*13,c,a)}for(let t=0;t<14;t++)for(let n=0;n<14;n++){let r=e+t*15+n;c.push(r,r+1,r+14+1,r+1,r+14+2,r+14+1)}}}{let e=o.length/3;for(let e=0;e<=10;e++)for(let i=0;i<=60;i++){let a=i/60,o=r-27.8+a*55.6,s=e/10,c=Math.max(...[[1,1],[4,.9],[2,.3]].map(([e,t])=>t*Math.max(0,1-Math.max(0,Math.abs(o-l-(e+.5)*8.6)-3.2)/2.6)));u(t-1.2-s*5.3,n+.62,o,o-r,c*Math.max(0,1-Math.abs(s-.45)*1.5),2)}for(let t=0;t<10;t++)for(let n=0;n<60;n++){let r=e+t*61+n;c.push(r,r+1,r+60+1,r+1,r+60+2,r+60+1)}}for(let r=0;r<12;r++)e.box(t-2.84,n+1.1+r*.22,l+3*8.6,.03,.215,.26,r%2?0xe8e4da:0xb0322a,[.7,0,0]);let d=new vo;return d.setAttribute(`position`,new L(o,3)),d.setAttribute(`aW`,new L(s,3)),d.setIndex(c),d}(e,o,c,s),new eu({side:2,transparent:!0,uniforms:G,vertexShader:`attribute vec3 aW; varying vec3 vP,vW; void main(){ vP=position; vW=aW; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`precision highp float; varying vec3 vP,vW; ${bb()}
    void main(){ vec4 w=seasonAt(vP.xz); float T=uTime*(1.-w.w),fr=w.w,a,f; vec3 V=normalize(vP-uCam),sun=sunTint(w)*vec3(2.5,1.75,1.1),amb=ambTint(w)*vec3(.40,.48,.58); vec3 c;
     if(vW.z<1.5){ float d=sqrt(vW.y+.02); float s1=n2(vec2(vW.x*2.6,d*3.2-T*1.7)),s2=n2(vec2(vW.x*7.5+3.,d*6.-T*2.9)),s3=n2(vec2(vW.x*19.,d*9.-T*4.)); f=s1*.45+s2*.35+s3*.2; f=mix(f,.62+.25*s2,fr); float th=mix(.72,.18,smoothstep(0.,.75,vW.y)); float foam=smoothstep(th-.10,th+.42,f); c=mix(vec3(.10,.15,.12),vec3(.62,.67,.67)*(.62+.62*smoothstep(.25,.8,s3*.55+s2*.45)),foam); a=mix(.80,.97,foam)*smoothstep(.12,.36,f+vW.z-.55); a*=vW.z<.5?.75:1.; c*=sun*.42+amb; }
     else { float n=n2(vP.xz*1.7+vec2(-T*.5,T*.13))*.6+n2(vP.xz*5.1+vec2(-T*.9,0.))*.4; float foam=smoothstep(.62,.95,vW.y*.9+n*.62)*(1.-fr*.4); float fz=pow(1.-max(-V.y,0.),4.); vec3 sk=mix(vec3(.30,.38,.50),vec3(.62,.56,.52),.4)*(ambTint(w)); c=mix(vec3(.045,.065,.045)*(sun*.4+amb),sk,.10+.62*fz+(n-.5)*.18); c=mix(c,vec3(.80,.84,.84)*(sun*.42+amb),max(foam,fr*.7)); a=1.; }
     gl_FragColor=vec4(c,a); }`}));l.layers.enable(1),l.frustumCulled=!1,this.scene.add(l);let[u,d]=l0(742,-36);vb(tb(new hb,5,!0),r,[[u,pb(u,d)-.3,d,1,1.35],[o+10,c+1.5,s+42,3,1]],!0,this.scene),this.shrine(e,u-9,d+7,1.5)}canals(e){let t=[],n=[],r=[],i=[],a=i0,o=[[-a-.34,-.25],[-a-.34,.3],[-a,.3],[-a+.04,-1.36],[a-.04,-1.36],[a,.3],[a+.34,.3],[a+.34,-.25]];for(let e of iv){let a=t.length/3;for(let n=0;n<=400;n++){let a=E1.u0-14+(E1.u1-E1.u0+28)*n/400,s=u0(a,e0[e.i][0]);for(let n=0;n<o.length;n++)for(let c=0;c<2;c++){let[c,l]=l0(a,e.v+o[n][0]);t.push(c,s+o[n][1]+(e0[e.i][2]===3?.1:0),l);let u=n===3||n===4?.42:.92;r.push(.5*u,.49*u,.455*u),i.push(.9,0,5)}}let s=o.length*2;for(let e=0;e<400;e++)for(let t=0;t<o.length-1;t++){let r=a+e*s+t*2+1,i=r+1;n.push(r,i,r+s,i,i+s,r+s)}}let s=new vo;s.setAttribute(`position`,new L(t,3)),s.setAttribute(`color`,new L(r,3)),s.setAttribute(`aMat`,new L(i,3)),s.setIndex(n),s.computeVertexNormals();let c=new xs(s,this.pm);c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,c.layers.enable(1),e.add(c)}wires(){let e=[];this.wireP=[];for(let t=0;t<this.poles.length-1;t++)for(let n of[-1,0,1]){let r=this.poles[t],i=this.poles[t+1];for(let a=0;a<12;a++)for(let o of[a,a+1]){let a=o/12;e.push(B(r[0],i[0],a),B(r[1],i[1],a)+8.25-4*a*(1-a)*(1+.15*n),B(r[2],i[2],a)+n*.85),this.wireP.push(4*a*(1-a),t*1.7+n)}}let t=new vo;t.setAttribute(`position`,new L(e,3)),t.setAttribute(`aW`,new L(this.wireP,2)),this.wu={value:new F};let n=new fc({color:789775});n.onBeforeCompile=e=>{Object.assign(e.uniforms,G,{uShk:this.wu}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aW; uniform float uTime; uniform vec4 uWind; uniform vec2 uShk;`).replace(`#include <begin_vertex>`,`vec3 transformed=position; float sw=sin(uTime*2.1+aW.y)*(.03+uWind.z*.006)+uWind.z*uWind.z*.0004; transformed.xz+=uWind.xy*sw*aW.x*2.; transformed.y+=aW.x*uShk.x*sin(uTime*13.+aW.y*2.)*.35;`)};let r=new wc(t,n);r.frustumCulled=!1,r.layers.enable(1),this.scene.add(r)}mountains(e){for(let t=0;t<6;t++){let n=2600+t*t*420+t*900,r=[],i=[],a=[];for(let e=0;e<=10;e++)for(let a=0;a<=900;a++){let o=a/900*6.2832,s=Math.cos(o),c=Math.sin(o),l=V(-.55,.8,s),u=Math.abs(c),d=(90+130*t+(t>2?260:0))*(.25+1.35*l+.45*u*(1-l))*(s<-.75?.35:1)*(.3+1.15*T1(s*(2.1+t*.6)+t*7.3+9,c*(2.1+t*.6)+4+t,6)+.34*T1(s*11+t*3.1,c*11+7,5)),f=e/10,p=n+(1-f)*-700+T1(s*9+t,c*9+f*1.3,4)*260*(1-f);r.push(s*p,-60+(d+60)*f**.8*(.86+.28*T1(s*14+f,c*14+t,4)*(1-f*.4)),c*p),i.push(a/900,f)}for(let e=0;e<10;e++)for(let t=0;t<900;t++){let n=e*901+t;a.push(n,n+900+1,n+1,n+1,n+900+1,n+900+2)}let o=new vo;o.setAttribute(`position`,new L(r,3)),o.setIndex(a),o.computeVertexNormals();let s=new xs(o,new eu({side:2,uniforms:Object.assign({uK:{value:t}},G,t2),vertexShader:`varying vec3 vP; varying vec3 vN; void main(){ vP=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`precision highp float; varying vec3 vP; varying vec3 vN; uniform float uK; ${bb()}
${n2}
${c2}
void main(){ vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; if(dot(n,vP)>0.) n=-n; vec3 d=normalize(vP-uCam); vec4 w=skySeason(normalize(vec3(d.x,max(d.y,.06),d.z)),uCam); float storm=w.y*mix(uOver.x,uOver.y,gSt); float nn=fbm2(vP.xz*.006+vP.y*.004); float R=length(vP.xz); vec2 dr=vP.xz/R; vec3 T=vec3(-dr.y,0.,dr.x); vec2 q=vec2(atan(vP.z,vP.x)*R,vP.y+R*.35); float px=distance(vP,uCam)*.0011,e=max(14.,px*2.); float g0=gully(q),gx=gully(q+vec2(e,0.)),gy=gully(q+vec2(0.,e)); vec3 Up=normalize(cross(T,n)); if(Up.y<0.) Up=-Up; n=normalize(n-(T*(gx-g0)+Up*(gy-g0))*(74./e));
     vec4 cn=canopy(vec2(q.x,q.y*1.6),24.); float fd=1.-smoothstep(6.,13.,px*1.6); n=normalize(n+(T*cn.x+Up*cn.y)*.55*fd); float cav=smoothstep(.15,.85,g0); vec3 a=forestTone(w,q*.12)*(.6+.8*nn)*mix(.55,1.12,cav)*mix(.85,(.42+.8*cn.z)*(.7+.6*cn.w),fd); float sn=smoothstep(380.,900.,vP.y+nn*320.)*.0+w.w*smoothstep(60.,420.,vP.y+nn*260.); a=mix(a,vec3(.72,.80,.90),sn*.85*smoothstep(.25,.65,abs(n.y)+nn*.4)); vec3 L0=sunTint(w)*vec3(5.6,3.5,2.0)*max(dot(n,uSun),0.)*(1.-.75*storm); vec3 c=a*(L0+ambTint(w)*vec3(.40,.52,.70)*mix(.6,1.,cav)); float D=distance(vP,uCam); vec3 f=mix(skyBase(normalize(vec3(d.x,.035,d.z)),w,storm),skyBase(normalize(vec3(d.x,max(d.y,.035)+.05,d.z)),w,storm)*vec3(.80,.86,.93),smoothstep(0.,.10,d.y)*(1.-storm)); /* 遠山要比後面的天空深一點，不然像白紙剪的 */ float t=exp(-D*(.00022+.00010*w.x+.00016*w.w-.00006*w.z)-max(0.,140.-vP.y)*.0022); gl_FragColor=vec4(mix(f,c,t),1.); }`}));s.frustumCulled=!1,s.layers.enable(1),s.renderOrder=-5,s.position.set(0,0,0),e.add(s)}}egrets(e,t){let n=[],r=[],i=[],a=[],o=[],s=(e,t,o,s,c)=>(n.push(...e),r.push(...t),i.push(...o),a.push(s,c),n.length/3-1),c=(e,t,r,i=10,a=0)=>{let c=e.length,l=n.length/3,u=(e,t)=>{let n=e[Math.max(0,t-1)],r=e[Math.min(c-1,t+1)],i=Math.hypot(r[0]-n[0],r[1]-n[1])||1;return[(r[0]-n[0])/i,(r[1]-n[1])/i]};for(let n=0;n<c;n++){let d=u(e,n),f=u(t,n);for(let u=0;u<i;u++){let p=u/i*6.2832,m=Math.cos(p),h=Math.sin(p),g=(e,t)=>[e[0]-t[1]*m*e[2],e[1]+t[0]*m*e[2],a+h*e[2]];if(s(g(e[n],d),g(t[n],f),[-f[1]*m,f[0]*m,h],0,r),n<c-1){let e=l+n*i+u,t=l+n*i+(u+1)%i;o.push(e,t,e+i,t,t+i,e+i)}}}},l=[[-.36,-.005,.003],[-.28,0,.032],[-.17,.008,.062],[-.04,.02,.078],[.07,.038,.068]];c([...l,[.15,.08,.042],[.195,.14,.026],[.19,.195,.019],[.2,.24,.019],[.235,.278,.026],[.275,.284,.024],[.31,.278,.012]],[...l,[.15,.05,.056],[.2,.045,.044],[.215,.075,.034],[.2,.1,.03],[.235,.118,.03],[.275,.115,.025],[.31,.107,.012]],0),c([[.305,.279,.0115],[.36,.272,.007],[.425,.262,.001]],[[.305,.108,.0115],[.36,.1,.007],[.425,.09,.001]],1,6);for(let e of[-.028,.028])c([[-.02,-.03,.01],[-.03,-.18,.0065],[-.015,-.335,.006],[.05,-.345,.004]],[[-.2,-.01,.01],[-.34,-.02,.0065],[-.48,-.03,.006],[-.55,-.03,.004]],2,5,e);for(let e of[-1,1]){let t=n.length/3;for(let n=0;n<11;n++){let r=n/10,i=.1+.065*Math.sin(Math.min(1,r/.42)*1.571)-.17*Math.max(0,r-.42)**1.35*2.2,a=-.17+.02*Math.sin(r*9)-(r>.5?.02:0)+.19*Math.max(0,r-.72)**1.2*2.6;for(let c=0;c<5;c++){let l=c/4;if(s([i+(Math.min(a,i-.03)-i)*l,.022*(1-(l*1.6-.6)**2),l],[r,l,e],[0,1,0],e*(r+.001),0),n<10&&c<4){let e=t+n*5+c;o.push(e,e+1,e+5,e+1,e+5+1,e+5)}}}}let u=new md;u.setAttribute(`position`,new L(n,3)),u.setAttribute(`pF`,new L(r,3)),u.setAttribute(`nB`,new L(i,3)),u.setAttribute(`aW`,new L(a,2)),u.setIndex(o);let d=this.eN=90;this.eA=new ws(new Float32Array(d*4),4),this.eB=new ws(new Float32Array(d*4),4),u.setAttribute(`iA`,this.eA),u.setAttribute(`iB`,this.eB);let f=new eu({side:2,uniforms:G,vertexShader:`attribute vec3 pF,nB; attribute vec2 aW; attribute vec4 iA,iB; varying vec3 vP,vN; varying vec3 vC;
    void main(){ float fl=iB.y,k=smoothstep(0.,.6,fl); vec3 p=mix(position,pF,k),n=nB; float s=sign(aW.x),t=abs(aW.x); vC=vec3(aW.y,t,pF.y);
     if(t>0.){ float a=sin(iB.x)*.62+.10,b=sin(iB.x-1.0)*.55-.16; vec2 o=vec2(0.); float dl=t*.56/8.; for(int i=0;i<8;i++){ float u=(float(i)+.5)/8.*t,an=a*(1.-.25*u)+b*smoothstep(.28,.72,u); o+=vec2(cos(an),sin(an))*dl; } vec3 op=vec3(position.x-.03*t*cos(iB.x),.045+position.y+o.y-(position.z-.4)*.05*cos(iB.x)*t,s*(.035+o.x));
      vec3 fo=vec3(.11-t*.42-position.z*.05,.078-position.z*.085*(1.-t*.5)-t*.045,s*(.048+.034*sin(position.z*1.7))*(1.-t*.6)); p=mix(fo,op,k); n=vec3(0.); }
     float pt=clamp(iB.w,-.35,.45)*k,cp=cos(pt),sp=sin(pt); p=vec3(p.x*cp-p.y*sp,p.x*sp+p.y*cp,p.z); float c=cos(iB.z),sn=sin(iB.z); p*=1.35; p.y+=.30*(1.-min(fl,1.))+.16; p=vec3(p.x*c-p.z*sn,p.y,p.x*sn+p.z*c)+iA.xyz; vN=vec3(n.x*c-n.z*sn,n.y,n.x*sn+n.z*c); vP=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`precision highp float; varying vec3 vP,vN; varying vec3 vC; ${bb()}
    void main(){ vec4 w=seasonAt(vP.xz); bool wg=vC.y>0.; vec3 c=vC.x>1.5?vec3(.035,.035,.03):vC.x>.5?vec3(.10,.085,.05):vec3(.86,.87,.85); float d; vec3 V=normalize(vP-uCam);
     if(wg){ vec3 n=cross(dFdx(vP),dFdy(vP)); float ln=length(n); n=ln>1e-10?n/ln:vec3(0.,1.,0.); float a=dot(n,uSun),v=dot(n,-V); d=a*v>0.?abs(a):abs(a)*.62; float f=vC.z; float fe=smoothstep(.35,.5,abs(fract(vC.y*(f>.45?21.:13.)+f*.6)-.5)); c*=1.-.22*fe*smoothstep(.30,.62,f)-.10*smoothstep(.40,.46,f)*(1.-smoothstep(.46,.56,f)); d=.22+.78*d; }
     else { vec3 n=vN/max(length(vN),1e-4); d=.16+.84*max(dot(n,uSun)*.8+.2,0.); c*=.78+.22*clamp(n.y*.6+.6,0.,1.); }
     gl_FragColor=vec4(c*(sunTint(w)*vec3(2.6,1.7,1.0)*d+ambTint(w)*vec3(.40,.48,.58)),1.); }`});this.eg=new xs(u,f),this.eg.frustumCulled=!1,this.eg.layers.enable(1),e.add(this.eg),this.birds=Array.from({length:d},(e,n)=>{let r=[[-640,8],[-520,-44],[-395,52],[-250,-10],[-60,40],[120,-50],[330,12],[520,48]][n%8],[i,a]=l0(r[0]+(t()-.5)*60,r[1]+(t()-.5)*34);return{x:i,z:a,y:pb(i,a),hx:i,hz:a,vx:0,vy:0,vz:0,st:0,ph:t()*6,yaw:t()*6,r:t(),t:t()*5,fl:0}})}rebind(e){e!==this.w&&(this.w=e,this.gates.forEach((t,n)=>{t.g=e.cl.gates[n],t.g.wy=t.y+1.05,t.g.wx=t.wh.position.x,t.g.wz=t.wh.position.z}),this.vines.forEach((t,n)=>{t.v=e.ropes[n]}),e.solids.push(...this.solids),this.birds.forEach(e=>{e.x=e.hx,e.z=e.hz,e.st=0,e.vx=e.vy=e.vz=0,e.fl=0,e.perch=null}))}roost(e,t){e.forEach((e,t)=>{if(t>=this.birds.length)return;let n=this.birds[t],r=t*1.7;n.perch=e,n.st=3,n.t=-t*.22,n.fl=1,n.x=e[0]+Math.cos(r)*(38+t*2.2),n.z=e[2]+Math.sin(r)*(38+t*2.2),n.y=e[1]+9+t%5*2.5,n.vx=n.vy=n.vz=0})}update(e,t){let n=this.w,r=n.mech;this.gates.forEach(e=>{e.wh.rotation.z=e.g.turn,e.pl.position.y=e.y-1.45+e.g.open*1.15}),this.vines.forEach(e=>{e.uv.value.set(e.v.cut?0:e.v.grow,e.v.stiff,0,0),e.m.visible=e.v.grow>.01&&!e.v.cut}),this.straws.forEach((e,t)=>{let r=n.straws[t];e.scale.setScalar(r.fuel>0?.35+.65*r.fuel:.001)});let i=n.cl.power/100;this.lamps.forEach((e,r)=>{let a=.45+.55*Math.sin(t*(1.4+(1-i)*4)+r)**2,o=n.cl.season[n.cl.sideIdx(n.pylons[r].x,n.pylons[r].z)];e.material.color.setRGB(...[[.9,1.6,.5],[.5,2,1.1],[2.4,1.2,.3],[.7,1.4,2.6]][o]).multiplyScalar((.25+i*2.2)*a)});let a=0;for(let e of r.feet)e.planted&&e.tPlant<4&&(a=Math.max(a,Math.exp(-e.tPlant*1.1)));this.wu.value.x=a,this.birds.forEach((i,a)=>{let o=Math.hypot(r.com.x-i.x,r.com.z-i.z),s=Math.hypot(n.farmer.x-i.x,n.farmer.z-i.z);if(i.t+=e,i.st===3){let t=i.perch,n=t[0]-i.x,r=t[1]-i.y,a=t[2]-i.z,o=Math.hypot(n,a),s=Math.min(9.5,1.1+o*.62);i.t<0?i.y+=0:o<.45&&Math.abs(r)<.5?(i.x=t[0],i.y=t[1],i.z=t[2],i.st=4,i.vx=i.vy=i.vz=0):(i.vx=H(i.vx,n/(o+.01)*s,.35,e),i.vz=H(i.vz,a/(o+.01)*s,.35,e),i.vy=H(i.vy,z((r+Math.min(6,o*.12))*.9,-4,3),.3,e),i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.yaw=Math.atan2(i.vz,i.vx),i.fl=H(i.fl,o<2?.7:1,.2,e))}else if(i.st===4)i.fl=H(i.fl,0,.3,e),Math.sin(t*.3+i.ph*7)>.97&&(i.yaw+=e*1.5);else if(i.st===0){if(i.fl=H(i.fl,0,.3,e),i.y=U(i.x,i.z),o<105+i.r*55||s<7+i.r*6){i.st=1,i.t=-i.r*.8;let e=Math.atan2(i.z-r.com.z,i.x-r.com.x)+(i.r-.5)*.9;i.dx=Math.cos(e),i.dz=Math.sin(e)}else Math.sin(t*.3+i.ph*7)>.97&&(i.yaw+=e*1.5)}else if(i.t>0){i.fl=H(i.fl,1,.15,e);let t=i.t,n=i.dx*9+Math.sin(t*.35+i.ph)*4,r=i.dz*9+Math.cos(t*.3+i.ph)*4;i.vx=H(i.vx,n,1.1,e),i.vz=H(i.vz,r,1.1,e);let a=U(i.x,i.z)+(t<14+i.r*6?22+i.r*22:0);i.vy=H(i.vy,z((a-i.y)*.5,-3,4.5),.5,e),Math.abs(i.x)>730&&(i.dx=-Math.sign(i.x)*Math.abs(i.dx||.7)),Math.abs(i.z)>300&&(i.dz=-Math.sign(i.z)*Math.abs(i.dz||.7)),i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.yaw=Math.atan2(i.vz,i.vx),i.ph+=0,t>16+i.r*6&&i.y<U(i.x,i.z)+.4&&o>170&&(i.st=0,i.vx=i.vy=i.vz=0)}i.fa=(i.fa||i.ph)+e*(9.5+i.r*2)*(i.vy>.5?1.25:.8),this.eA.array.set([i.x,i.y,i.z,i.perch?1.35:1],a*4),this.eB.array.set([i.fa,i.fl,i.yaw,i.vy*.09],a*4)}),this.eA.needsUpdate=this.eB.needsUpdate=!0}};function bb(){return yy}var xb=[[.75,1.5,.35],[.25,1.7,.85],[2.1,.95,.18],[.55,1.15,2.4]],Sb=[[.42,.5,.46],[.2,.26,.27],[1.25,.82,.36],[.95,1.05,1.22]],Cb=[.6,.7,.5,.95],wb=6.3,Tb=.34,Eb=(e,t,n)=>new eu({transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,uniforms:Object.assign(e,G),vertexShader:t,fragmentShader:n}),e8=class{constructor(e,t){let n=new _l(2,1,1,24);n.translate(0,.5,0);let r=(t,r=6)=>{let i=new xs(n,t);return i.frustumCulled=!1,i.renderOrder=r,i.visible=!1,i.layers.enable(1),e.add(i),i};this.beams=t.pylons.map(e=>{let t=r(Eb({uC:{value:new I},uBase:{value:new ir(e.x,U(e.x,e.z)+4.6,e.z,0)},uH:{value:0}},`varying vec2 vQ; uniform vec4 uBase; ${yy}
void main(){ vQ=vec2(position.x,position.y); vec3 p=uBase.xyz; vec2 d=p.xz-uCam.xz; float l=length(d); vec2 s=vec2(-d.y,d.x)/max(l,.01); float w=max(1.6,l*.021); p.y+=position.y*140.; p.xz+=s*position.x*w; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,`precision highp float; varying vec2 vQ; uniform vec3 uC; uniform vec4 uBase; uniform float uH; ${yy}
void main(){ float x=abs(vQ.x),core=exp(-x*x*60.),halo=exp(-x*x*7.)*(1.-x); float up=smoothstep(uH,uH-.12,vQ.y)*pow(max(1.-vQ.y,0.),1.6); float flow=.75+.25*sin(vQ.y*90.-uTime*16.); float a=(core*1.1+halo*.55)*up*flow*uBase.w; if(a<.003) discard; gl_FragColor=vec4((uC*(halo*1.0+core*1.6)+vec3(core*1.3))*up*flow*uBase.w,min(a,.85)); }`));return t.userData={p:e,t:-99,on:0},t}),this.veils=Array.from({length:16},()=>{let e=r(Eb({uC:{value:new I},uP:{value:new ir},uT:{value:new ir}},`varying vec2 vQ,vM; varying float vL; uniform vec4 uP,uT; ${yy}
void main(){ vQ=position.xy; vec3 p=uP.xyz; vec2 d=p.xz-uCam.xz; float l=length(d); vec2 s=vec2(-d.y,d.x)/max(l,.01); vL=l; vM=vec2(position.x*uT.x,position.y*78.); p.y+=vM.y; p.xz+=s*vM.x; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,`precision highp float; varying vec2 vQ,vM; varying float vL; uniform vec3 uC; uniform vec4 uP,uT; ${yy}
void main(){ float t=uT.y,sp=uT.z; float e=exp(-vQ.x*vQ.x*3.2)*(1.-vQ.x*vQ.x)*smoothstep(1.,.35,vQ.y)*smoothstep(0.,.05,vQ.y); float fall=smoothstep(1.-t*1.5,1.25-t*1.5,vQ.y); vec2 q=vM; q.x+=q.y*.10; float n=n2(vec2(q.x*.09,q.y*.035+uTime*sp*.035))*.6+n2(vec2(q.x*.30,q.y*.10*uT.w+uTime*sp*.10))*.4; float st=0.; for(int k=0;k<2;k++){ float fk=float(k); vec2 g=vec2(q.x*(.55-.2*fk),(q.y*uT.w+uTime*sp*(uT.w<.5?.7:.45))*(.55-.2*fk)); vec2 c=floor(g),h=hash22(c+fk*31.7); float l=length((fract(g)-.5-(h-.5)*.6)*vec2(uT.w<.5?2.6:1.,1.)); st+=step(.45,h.x*.6+h.y*.4)*smoothstep(.24,.05,l); } float a=e*fall*(smoothstep(.25,.85,n)*.80+st*.55)*uP.w*smoothstep(25.,70.,vL); if(a<.004) discard; gl_FragColor=vec4(uC*a,a*.85); }`),5);return e.userData.t=-99,e}),this.vi=0;let i=new _l(2,2);i.rotateX(-Math.PI/2),this.rings=t.pylons.map(t=>{let n=Eb({uC:{value:new I},uR:{value:0},uA:{value:0}},`varying vec2 vQ; void main(){ vQ=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,`precision highp float; varying vec2 vQ; uniform vec3 uC; uniform float uR,uA; void main(){ float r=length(vQ),a=(exp(-pow((r-uR)*16.,2.))+.25*smoothstep(uR,0.,r))*smoothstep(1.,.9,r)*uA; if(a<.003) discard; gl_FragColor=vec4(uC*a*1.4,a*.5); }`),r=new xs(i,n);return r.position.set(t.x,U(t.x,t.z)+.9,t.z),r.scale.setScalar(46),r.renderOrder=5,r.visible=!1,e.add(r),r}),this.links=Array.from({length:12},()=>{let e=r(Eb({uC:{value:new I},uA:{value:new I},uE:{value:new I},uK:{value:0},uF:{value:0}},`varying vec2 vQ; uniform vec3 uA,uE; ${yy}
void main(){ vQ=position.xy; vec3 d=uE-uA,p=mix(uA,uE,position.y); p.y+=sin(position.y*3.1416)*min(length(d)*.03,2.5); vec3 v=p-uCam,s=normalize(cross(d,v)); p+=s*position.x*max(.035,length(v)*.007); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,`precision highp float; varying vec2 vQ; uniform vec3 uC; uniform float uK,uF; void main(){ float x=abs(vQ.x),b=uK-vQ.y,tr=b<0.?exp(b*60.):.30+.70*exp(-b*5.); float a=exp(-x*x*9.)*(1.-x)*tr*uF; if(a<.003) discard; gl_FragColor=vec4((uC*1.5+vec3(1.2)*exp(-x*x*40.))*a,a*.8); }`));return e.userData.t=-99,e}),this.li=0,this.tip=r(Eb({uC:{value:new I},uA:{value:new I},uF:{value:0}},`varying vec2 vQ; uniform vec3 uA; ${yy}
void main(){ vQ=vec2(position.x,position.y*2.-1.); vec4 p=viewMatrix*vec4(uA,1.); p.xy+=vQ*max(.24,-p.z*.035); gl_Position=projectionMatrix*p; }`,`precision highp float; varying vec2 vQ; uniform vec3 uC; uniform float uF; void main(){ float r=length(vQ),a=(exp(-r*r*70.)*1.6+exp(-r*r*9.)*.45)*smoothstep(1.,.6,r)*uF; if(a<.003) discard; gl_FragColor=vec4((uC*1.4+vec3(1.5)*exp(-r*r*70.))*a,min(a,1.)*.8); }`),7),this.a=new I,this.reset(t)}reset(e){this.w=e,this.go=[null,null],this.t0=-99;for(let e of[...this.beams,...this.links])e.userData.t=-99,e.userData.on=0,e.visible=!1;for(let e of[...this.rings,...this.veils])e.visible=!1;this.tip.visible=!1}seen(e,t){let n=this.head(e,this.a).project(t);return n.z<1&&Math.abs(n.x)<.92}head(e,t){let n=this.w.pylons[e];return t.set(n.x,U(n.x,n.z)+wb,n.z)}link(e,t,n,r,i){let a=this.links[this.li=(this.li+1)%this.links.length],o=a.material.uniforms;o.uA.value.copy(t),this.head(n,o.uE.value),o.uC.value.set(...xb[r]),a.userData.t=e,a.userData.d=i,a.visible=!0}send(e,t,n,r){let i=this.w,a=i.farmer,o=-1,s=1e9;i.pylons.forEach((e,n)=>{let c=Math.hypot(e.x-a.x,e.z-a.z)+(i.cl.sideIdx(e.x,e.z)===t?0:40)+(this.seen(n,r)?0:260);c<s&&(s=c,o=n)}),this.t0=e,this.s=n,this.go[t]={t:e,s:n,lit:new Set,row:0,first:o,sent:!1}}light(e,t,n,r){let i=this.beams[t];i.userData.t=e,i.userData.s=n;let a=this.w.pylons[t];r({type:`pylon`,x:a.x,y:U(a.x,a.z)+4,z:a.z,s:1,d:{}})}update(e,t,n,r){let i=this.w,a=i.cl;for(let t=0;t<2;t++){let o=this.go[t];if(!o)continue;let s=e-o.t;if(!o.sent&&s>.16&&(o.sent=!0,o.first>=0&&this.link(e,n,o.first,o.s,Tb)),s<.5)continue;let c=t=>{o.lit.add(t),this.light(e,t,o.s,r)};for(o.first>=0&&!o.lit.has(o.first)&&c(o.first);o.row<2&&a.wr[t]>[6,110][o.row];){let n=(t?1:-1)*[34,135][o.row++],r=a.b,s=Math.cos(r.a),c=Math.sin(r.a),l=i.farmer,u=-(l.x-r.x)*c+(l.z-r.z)*s;for(let i of[-130,-50,30,110]){let a=u*.5+i,l=r.x+s*n-c*a,d=r.z+c*n+s*a;if(Math.abs(l)>860||Math.abs(d)>390)continue;let f=this.veils[this.vi=(this.vi+1)%this.veils.length];Object.assign(f.userData,{t:e+Math.abs(i)*.003,s:o.s,sd:t,k:1}),f.material.uniforms.uP.value.set(l,U(l,d)-1,d,0),f.visible=!0}}i.pylons.forEach((n,r)=>{if(o.lit.has(r)||a.sideIdx(n.x,n.z)!==t||Math.abs(a.side(n.x,n.z))>a.wr[t])return;let i=[...o.lit].sort((e,t)=>Math.abs(e-r)-Math.abs(t-r))[0];i!==void 0&&this.link(e-.12,this.head(i,this.a),r,o.s,.3),c(r)})}this.beams.forEach((n,r)=>{let i=n.userData,o=i.p,s=a.sideIdx(o.x,o.z),c=e-i.t,l=n.material.uniforms,u=a.over[s],d=c>=0&&c<9?Math.min(1,c/.1)*(.25+.75*Math.exp(-Math.max(0,c-1.3)*.9))*V(9,6,c):0;i.on+=(u*.7-i.on)*(1-Math.exp(-t*5));let f=Math.max(d,i.on*(.8+.2*Math.sin(e*11+r))),p=i.on>d?a.season[s]:i.s;n.visible=f>.01,l.uBase.value.w=f,l.uH.value=i.on>d?1.15:Math.min(1.15,.15+c*2.4),l.uC.value.set(...xb[p??0]);let m=this.rings[r],h=c/1.7;if(m.visible=h>=0&&h<1,m.visible){let e=m.material.uniforms;e.uR.value=1-(1-h)**2,e.uA.value=(1-h)*1.1,e.uC.value.set(...xb[i.s])}});for(let n of this.veils)if(n.visible){let r=n.userData,i=e-r.t,o=n.material.uniforms;r.k+=(+(a.season[r.sd]===r.s)-r.k)*Math.min(1,t*3),o.uP.value.w=V(0,.5,i)*V(9,5,i)*Cb[r.s]*r.k,o.uT.value.set(34+50*(1-Math.exp(-i*.5)),i,[16,26,-2,5][r.s],[.22,.16,1,.8][r.s]),o.uC.value.set(...Sb[r.s]),i>9&&(n.visible=!1)}for(let t of this.links)if(t.visible){let n=e-t.userData.t,r=n/t.userData.d;t.material.uniforms.uK.value=r,t.material.uniforms.uF.value=V(1.1,.35,n),n>1.1&&(t.visible=!1)}let o=e-this.t0,s=Math.max(a.over[0],a.over[1]),c=Math.max(o<1.3?V(0,.12,o)*V(1.3,.7,o):0,s*.6);if(this.tip.visible=c>.01,this.tip.visible){let e=this.tip.material.uniforms;e.uA.value.copy(n),e.uF.value=c,e.uC.value.set(...xb[o<1.3?this.s:a.season[a.over[0]>a.over[1]?0:1]])}}},t8=1.3,n8=3.3,r8=class{constructor(e,t){let n=this.N=t.parts,r=new md;r.setAttribute(`position`,new L([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]),this.a=[`iP`,`iV`,`iS`].map(e=>{let t=new ws(new Float32Array(n*4),4);return t.setUsage(bt),r.setAttribute(e,t),t}),this.a[0].array.fill(-1e4),this.i=0,this.R=x1(99);let i=this.mat=new eu({transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,uniforms:Object.assign({},G),vertexShader:`attribute vec4 iP,iV,iS; varying vec2 vQ; varying vec4 vI; varying vec3 vP; varying float vA,vTm,vG; ${yy}
void main(){ float t=uTime-iP.w,l=iV.w; vQ=position.xy; vI=iS; vTm=t; if(t<0.||t>l){ gl_Position=vec4(2.,2.,2.,1.); return; } float u=t/l,ty=iS.z; float gr=ty<.5?9.8:ty<1.5?9.:ty<2.5?-.05:ty<3.5?-.35:ty<4.5?1.6:ty<5.5?9.8:ty<6.5?.9:9.8; float dr=ty<.5?.12:ty<1.5?.45:ty<2.5?1.15:ty<3.5?.55:ty<4.5?1.1:ty<5.5?.1:ty<6.5?1.4:.25; float e=(1.-exp(-dr*t))/dr; vec3 p=iP.xyz+iV.xyz*e; p.y-=gr*(t-e)/dr*1.; vec3 v=iV.xyz*exp(-dr*t); v.y-=gr*(1.-exp(-dr*t))/dr; float wk=ty>1.5&&ty<4.5||ty>5.5&&ty<6.5?1.:0.; p.xz+=uWind.xy*uWind.z*wk*(t-e*.9)*(ty>2.5&&ty<3.5?.75:.55); if(wk>0.) p+=(n4(vec2(iS.w*71.,t*.35)).xyz-.5)*t*(ty>5.5?2.2:1.1);
 float s=mix(iS.x,iS.y,ty<.5||ty>4.5?u:1.-pow(1.-u,2.2)); vec4 mv=viewMatrix*vec4(p,1.); if(ty>5.5&&ty<6.5) s*=clamp(-mv.z/12.,.12,1.); vec2 q=position.xy; float an=iS.w*6.28+t*(ty>4.5?(iS.w-.5)*14.:(iS.w-.5)*.5); if(ty<.5) an=0.; /* 土塊在片段著色器裡自己翻滾 */ if(ty>.5&&ty<1.5||ty>6.5){ vec3 vv=(viewMatrix*vec4(v,0.)).xyz; vec2 d=normalize(vv.xy+1e-4); float st=1.+min(length(vv.xy)*.10,2.2); q=d*q.x*st+vec2(-d.y,d.x)*q.y; } else { float c=cos(an),sn=sin(an); q=vec2(q.x*c-q.y*sn,q.x*sn+q.y*c); } mv.xy+=q*s; vP=p; vG=9.; if(ty>1.5&&ty<4.5) vG=(p.y+s*(q.x*viewMatrix[1][0]+q.y*viewMatrix[1][1])-groundH(p.xz)-.2)/clamp(s*.45,.3,4.); /* 煙霧貼片碰到地面前先淡掉，不要切出直線 */ float fi=smoothstep(0.,ty>1.5&&ty<4.5&&(ty<3.1||ty>3.5)?.10:.02,u),fo=1.-smoothstep(ty<1.5?.72:.35,1.,u); vA=fi*fo; if(ty>1.5&&ty<4.5) vA*=smoothstep(1.5+s,6.+s*2.,-mv.z); if(ty>.5&&ty<1.5&&iS.y>.05) vA*=smoothstep(s*1.6,s*7.+1.5,-mv.z); /* 貼到鏡頭前的水花要散掉 */ if(ty<1.5||ty>4.5&&ty<5.5){ float g=groundH(p.xz); if(p.y<g-.2) vA=0.; } gl_Position=projectionMatrix*mv; }`,fragmentShader:`precision highp float; varying vec2 vQ; varying vec4 vI; varying vec3 vP; varying float vA,vTm,vG; ${yy}
float drops(vec2 g,float den){ g=mat2(.81,.59,-.59,.81)*g; g.y+=hash22(vec2(floor(g.x),3.)).x; /* 每一行錯開，不排成格子 */ den*=.62; vec2 c=floor(g),h=hash22(c),h2=hash22(c+17.3); float w=max(fwidth(g.x),fwidth(g.y)*.7),r=.09+.30*h.x*h.x,l=length((fract(g)-.5-(vec2(h.y,h2.y)-.5)*.62)*vec2(.80,1.)); return mix(step(h2.x,den)*smoothstep(r+w*.7,r-w*.7,l),den*.17,smoothstep(.35,.9,w)); }
void main(){ if(vA<.004) discard; float r=length(vQ),ty=vI.z; vec4 w=seasonAt(vP.xz); vec3 V=normalize(vP-uCam); float ph=pow(max(dot(V,uSun),0.),4.); vec3 L0=sunTint(w)*vec3(2.5,1.7,1.05)*(1.-overAt(vP.xz)*w.y*.8),A=ambTint(w)*vec3(.50,.60,.72)+uFlash; float faint=ty>2.2&&ty<2.45||ty>4.2&&ty<4.45?.30:1.; float n=fbm2(vQ*1.6+vI.w*37.),n2_=n2(vQ*6.+vI.w*91.); vec3 nn=normalize(vec3(vQ,sqrt(max(0.,1.-r*r))+.2)); vec3 c; float a; float ra0=vI.w*6.28,rc=cos(ra0),rs=sin(ra0); vec3 nb=normalize(vec3(nn.x*rc-nn.y*rs,nn.x*rs+nn.y*rc,nn.z)+vec3(n-.5,n2_-.5,0.)*1.1); float bl=clamp(.62+.62*dot(nb,(viewMatrix*vec4(uSun,0.)).xyz)+.16*nb.y,.25,1.35);
 if(ty<.5){ // 土塊：十個隨機切面圍成的一塊，繞著自己的軸翻滾，輪廓和受光面跟著變
  float fw=fwidth(vQ.x); vec3 N=nn; float cr=1.; a=smoothstep(.85,.60,r+(n-.5)*.6);
  if(fw<.30){ vec2 h0=hash22(vec2(vI.w*977.,3.)),h1=hash22(vec2(vI.w*613.,8.)); vec3 ax=normalize(vec3(h0-.5,h1.x-.35)+1e-3); float an=vI.w*40.+vTm*(1.5+6.*h1.y),ca=cos(an),sa=sin(an); vec2 q=vQ*1.02+(vec2(n2(vQ*3.1+vI.w*50.),n2(vQ*3.1+vI.w*71.))-.5)*.20+(vec2(n2(vQ*9.+vI.w*30.),n2(vQ*9.+vI.w*17.))-.5)*.09; float zf=9.,zb=-9.,id=0.;
   for(int k=0;k<10;k++){ float fk=float(k); vec2 h=hash22(vec2(fk*7.+1.,floor(vI.w*4096.))); float z=1.-(fk+.5)*.2,ph=fk*2.4+h.x*1.3,rr=sqrt(1.-z*z); vec3 m=vec3(cos(ph)*rr,sin(ph)*rr,z); m=m*ca+cross(ax,m)*sa+ax*dot(ax,m)*(1.-ca); float zz=(.42+.44*h.y-dot(q,m.xy))/(abs(m.z)<.02?.02*sign(m.z+1e-5):m.z); if(m.z>0.){ if(zz<zf){ zf=zz; N=m; id=h.x; } } else zb=max(zb,zz); }
   float th=zf-zb; a=smoothstep(0.,max(fw*2.,.10),th); cr=mix(.72,1.18,id)*(.70+.60*n2(vQ*7.+vI.w*23.)); N=normalize(N+vec3(n2(vQ*5.+vI.w*11.)-.5,n2(vQ*5.+vI.w*19.)-.5,0.)*.7); }
  vec3 ls=(viewMatrix*vec4(uSun,0.)).xyz,us=(viewMatrix*vec4(0.,1.,0.,0.)).xyz; float wet=step(.55,fract(vI.w*7.3))*(1.-w.z*.7); vec3 mu=mix(vec3(.082,.062,.043),vec3(.165,.120,.075),w.z*.75)*cr*(1.-.25*wet); c=mu*(A*(.95+.55*dot(N,us))+L0*(.10+.95*max(dot(N,ls),0.)+.25*ph)); c+=wet*(A*.05+L0*.18*pow(max(dot(N,normalize(ls+vec3(0.,0.,1.))),0.),24.)); a*=.98; }
 else if(ty<1.5&&vI.y<.05){ a=smoothstep(1.,.55,r)*(.34+.40*r); float gl=smoothstep(.90,.985,dot(nn,normalize(vec3(-.35,.5,.8)))); c=vec3(.36,.37,.36)*(A*(.55+.6*smoothstep(-.9,.9,vQ.y))+L0*(.10+.9*ph))+L0*gl*.8; a=max(a,gl*.8); } // 小水珠：圓的，有一點反光
 else if(ty<1.5){ float x=vQ.x*.5+.5,gz=clamp(vI.y*1.7,1.,3.4); float d=smoothstep(1.,.15,abs(vQ.y)/(.25+.75*sqrt(max(0.,1.-vQ.x*vQ.x))))*smoothstep(0.,.2,x)*smoothstep(1.,.65,x); d*=.55+.9*n; gz*=exp2(clamp(floor(log2(.055/max(1e-4,fwidth(vQ.y)*2.3*gz))),0.,5.)); /* 離鏡頭越近，水珠切得越細 */ vec2 g=vec2(vQ.x*1.5,vQ.y*2.3)*gz+vI.w*vec2(50.,91.); g+=(vec2(n2(g*.9),n2(g*.9+5.))-.5)*1.4; float k1=drops(g*1.5,d*.62),k2=drops(g*3.3+7.,d*.80),k3=drops(g*7.1+3.,d); a=min(1.,k1*.92+k2*.78+k3*.62+d*.055); /* 大中小三層水珠，底下墊一點水霧 */ vec3 mu=mix(vec3(.135,.103,.070),vec3(.53,.50,.445),clamp(k2*.55+k3*.85+.18*n2_-k1*.25,0.,1.)); if(ty>1.2) mu=mix(mu,mix(vec3(.24,.235,.21),vec3(.72,.74,.73),clamp(k2*.5+k3*.9+.25*n2_,0.,1.)),.78); c=mu*(A*1.05+L0*(.36+1.0*ph)); if(ty>1.2) c+=(A*.35+L0*(.10+.9*ph))*k3*.55; }
 else if(ty<2.5){ a=smoothstep(1.,.0,r+(n-.5)*.9)*.34; c=vec3(.74,.75,.76)*(A*.95+L0*(.36*bl+1.5*ph))*mix(.8,1.05,bl); }
 else if(ty>3.1&&ty<3.5){ /* 引擎排煙：剛出管口濃黑，拉開後變薄變灰 */ float k=exp(-vTm*.75); a=smoothstep(1.,.05,r+(n-.5)*1.25)*(.10+.62*k); c=mix(vec3(.33,.325,.32),vec3(.060,.057,.054),k)*(A*(.75+.3*bl)+L0*(.42*bl+.55*ph))*(.6+.75*n); }
 else if(ty<3.5){ a=smoothstep(1.,.05,r+(n-.5)*1.1)*.50; c=vec3(.40,.365,.325)*(A*(.7+.3*bl)+L0*(.52*bl+1.3*ph))*(.55+.8*n); }
 else if(ty<4.5){ a=smoothstep(1.,.1,r+(n-.5)*.8)*.42; c=vec3(.82,.88,.97)*(A*1.05+L0*(.35+.9*ph)); }
 else if(ty<5.5){ a=step(abs(vQ.x)*1.2+abs(vQ.y)*.8,.62+.3*n); c=mix(vec3(.30,.40,.47),vec3(.66,.76,.84),smoothstep(.35,.7,n2_))*(A*.9+L0*(.22+.6*n2_)); a*=.88; }
 else if(ty>6.5){ float hot=smoothstep(.0,.8,vA); a=smoothstep(1.,.3,abs(vQ.x))*smoothstep(.22,.0,abs(vQ.y)); c=mix(vec3(1.,.16,.02),vec3(1.,.62,.22),hot)*(2.+16.*hot); }
 else { a=step(abs(vQ.y),.20)*step(abs(vQ.x),.95); vec3 k=w.x*vec3(.35,.5,.12)+w.y*vec3(.14,.3,.06)+w.z*vec3(.75,.5,.16)+w.w*vec3(.8,.87,.95); c=k*(A+L0*.5); }
 a*=vA*faint*smoothstep(0.,1.,vG); gl_FragColor=vec4(c*a,a); }`});this.m=new xs(r,i),this.m.frustumCulled=!1,this.m.renderOrder=6,e.add(this.m);let a=t.weather,o=new md;o.setAttribute(`position`,r.attributes.position),o.setIndex(r.index);let s=new Float32Array(a*4),c=x1(5);for(let e=0;e<a*4;e++)s[e]=c();o.setAttribute(`iW`,new ws(s,4)),this.wm=new xs(o,new eu({transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,uniforms:Object.assign({},G),vertexShader:`attribute vec4 iW; varying vec2 vQ; varying float vK,vA; varying vec3 vP; ${yy}
void main(){ vQ=position.xy; float far=step(.45,iW.w); vec3 B=mix(vec3(26.,18.,26.),vec3(110.,55.,110.),far); 
 vec3 b0=uCam+(iW.xyz-.5)*B; vec4 w=seasonAt(b0.xz); float ov=overAt(b0.xz); float snow=step(.5,w.w); float amt=snow>.5?w.w*(.42+.58*ov):w.y*ov+w.x*.10+w.x*ov*.5; vA=0.; vK=snow; if(fract(iW.w*17.31)>amt){ gl_Position=vec4(2.,2.,2.,1.); return; }
 vec3 vel=snow>.5?vec3(uWind.x*uWind.z*.55,-1.15-.6*iW.w,uWind.y*uWind.z*.55):vec3(uWind.x*uWind.z*.42,-14.-4.*iW.w,uWind.y*uWind.z*.42); vec3 p=iW.xyz*B+vel*uTime; if(snow>.5) p+=vec3(sin(uTime*1.3+iW.x*40.),sin(uTime*1.7+iW.z*30.)*.3,cos(uTime*1.1+iW.y*40.))*.45; p=uCam-B*.5+mod(p-uCam+B*.5,B); vP=p; vec4 mv=viewMatrix*vec4(p,1.); float d=-mv.z; if(d<.35){ gl_Position=vec4(2.,2.,2.,1.); return; }
 vec3 vv=(viewMatrix*vec4(vel-vec3(0.),0.)).xyz; vec2 dd=normalize(vv.xy+1e-4); if(snow>.5){ float s=(.010+.014*fract(iW.w*7.7))*(1.+far*.9); s=max(s,d*.0011); vec2 q=position.xy; float st=1.+min(uWind.z*.06,2.); q=dd*q.x*st+vec2(-dd.y,dd.x)*q.y; mv.xy+=q*s; vA=.85*smoothstep(.35,1.5,d)*(1.-smoothstep(B.x*.36,B.x*.5,d)); } else { float s0=max(.0026,d*.0008),s=max(s0,d*1.15/(projectionMatrix[1][1]*uResY)); mv.xy+=dd*position.x*(.16+.006*uWind.z)*(1.+far*1.4)+vec2(-dd.y,dd.x)*position.y*s; vA=.42*sqrt(s0/s)*smoothstep(.35,2.5,d)*(1.-smoothstep(B.x*.36,B.x*.5,d)); } if(p.y<groundH(p.xz)) vA=0.; gl_Position=projectionMatrix*mv; }`,fragmentShader:`precision highp float; varying vec2 vQ; varying float vK,vA; varying vec3 vP; ${yy}
void main(){ if(vA<.01) discard; vec4 w=seasonAt(vP.xz); vec3 V=normalize(vP-uCam); float ph=pow(max(dot(V,uSun),0.),6.); vec3 A=ambTint(w)*vec3(.55,.65,.78)+uFlash*2.,L0=sunTint(w)*vec3(2.4,1.6,1.)*(.4+2.*ph); float a=vK>.5?smoothstep(1.,.35,length(vQ)):(1.-abs(vQ.x))*(1.-vQ.y*vQ.y); a*=vA; vec3 c=vK>.5?vec3(.95)*(A+L0*.5):vec3(.75)*(A+L0*.25); gl_FragColor=vec4(c*a,a); }`})),this.wm.frustumCulled=!1,this.wm.renderOrder=7,e.add(this.wm);{let t=new vo,n=[],r=[];for(let e=0;e<=160;e++)for(let t=0;t<=14;t++)n.push(e/160,t/14,0);for(let e=0;e<160;e++)for(let t=0;t<14;t++){let n=e*15+t;r.push(n,n+14+1,n+1,n+1,n+14+1,n+14+2)}t.setAttribute(`position`,new L(n,3)),t.setIndex(r);let i=`varying vec2 vS; varying vec3 vP; varying float vT,vH; uniform vec4 uE,uF; uniform vec2 uHL; ${yy}
void main(){ float t=uTime-uE.w,an=position.x*6.28318,v=position.y; vT=t; vS=vec2(position.x,v); if(t<0.||t>2.6){ gl_Position=vec4(2.,2.,2.,1.); return; } float c=cos(uF.x),s=sin(uF.x),ca=cos(an),sa=sin(an); float k=1./pow(pow(abs(ca)/uHL.x,5.)+pow(abs(sa)/uHL.y,5.),.2); vec2 l=vec2(ca,sa)*k; vec2 dl=normalize(vec2(ca/uHL.x,sa/uHL.y)*uHL.y+l*.06); vec2 e=vec2(l.x*c-l.y*s,l.x*s+l.y*c),d=vec2(dl.x*c-dl.y*s,dl.x*s+dl.y*c);
 float ns=n2(vec2(position.x*11.,uF.w*7.))*.65+n2(vec2(position.x*27.,uF.w*13.))*.35; float ns0=mix(ns,n2(vec2(0.,uF.w*7.))*.65+n2(vec2(0.,uF.w*13.))*.35,smoothstep(.93,1.,position.x)); float tau=t-(1.-v)*.30; float V=uF.z*(.30+.70*v)*(.62+.76*ns0*v+.2*(1.-v)); float el=.78+.34*ns0-.20*v; vec3 p=vec3(uE.x+e.x,uE.y-.3,uE.z+e.y); if(tau>0.){ float dr=(1.-exp(-.35*tau))/.35; p.xz+=d*V*cos(el)*dr; p.y+=V*sin(el)*dr-4.9*tau*tau; } vH=p.y-uE.y; p.y=max(p.y,uE.y-.25); vP=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,a=`precision highp float; varying vec2 vS; varying vec3 vP; varying float vT,vH; uniform vec4 uE,uF; uniform vec2 uHL; ${yy}
void main(){ vec4 w=seasonAt(vP.xz); vec3 V=normalize(vP-uCam); float ph=pow(max(dot(V,uSun),0.),5.); vec3 L0=sunTint(w)*vec3(2.5,1.7,1.05)*(1.-overAt(vP.xz)*w.y*.8),A=ambTint(w)*vec3(.50,.60,.72)+uFlash; vec3 dx=dFdx(vP),dy=dFdy(vP); vec3 n=normalize(cross(dx,dy)); if(dot(n,V)>0.) n=-n; float u=vS.x*240.; float f=n2(vec2(u*.55+uF.w*9.,vS.y*2.2-vT*.7))*.5+n2(vec2(u*1.6,vS.y*5.-vT*1.6))*.32+n2(vec2(u*4.6,vS.y*13.))*.18; float tear=mix(.20,.74,smoothstep(.0,1.05,vT*.75+vS.y*vS.y*.75)); { vec2 g=vec2(u*1.1,vS.y*17.-vT*3.); vec2 h=hash22(floor(g)); f=mix(f,1.-length(fract(g)-.5)*1.7*(.6+h.x),smoothstep(.25,.8,vS.y)*.75); } /* 越往上越碎成水珠 */ float a=smoothstep(tear,tear+.13,f)*(1.-smoothstep(.9,1.7,vT))*smoothstep(0.,.05,vT); a*=mix(.97,.80,vS.y)*smoothstep(-.25,.15,vH)*(1.-smoothstep(.45,1.0,vT+vS.y*.30-.25)*smoothstep(.15,.6,vS.y)); if(a<.01) discard; float thick=smoothstep(tear,tear+.4,f); a*=smoothstep(4.,16.,distance(vP,uCam)); vec3 mud=mix(vec3(.31,.27,.215),vec3(.115,.088,.060),uF.y*(.55+.45*thick)); float nl=max(dot(n,uSun),0.); vec3 c=mud*(A*(.75+.35*n.y)+L0*(.12+.75*nl+ph*.9*(1.-thick*.7))); c+=L0*pow(max(dot(reflect(V,n),uSun),0.),24.)*.35+A*pow(1.-abs(dot(n,V)),4.)*.35; gl_FragColor=vec4(c*a,a); }`;this.sh=Array.from({length:5},()=>{let n=new xs(t,new eu({transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,uniforms:Object.assign({uE:{value:new ir(0,0,0,-99)},uF:{value:new ir},uHL:{value:new F(7,4.5)}},G),vertexShader:i,fragmentShader:a}));return n.frustumCulled=!1,n.renderOrder=5,n.visible=!1,n.layers.enable(1),e.add(n),n}),this.shi=0}{let t=new vo,n=[],r=[];for(let e=0;e<=260;e++)for(let t=0;t<=22;t++)n.push(e/260,t/22,0);for(let e=0;e<260;e++)for(let t=0;t<22;t++){let n=e*23+t;r.push(n,n+22+1,n+1,n+1,n+22+1,n+22+2)}t.setAttribute(`position`,new L(n,3)),t.setIndex(r);let i=`varying vec2 vS; varying vec3 vP,vN; varying float vT,vC; uniform vec4 uE,uF; ${yy}
float an1(float x,float f,float o){ return mix(n2(vec2(x*f,o)),n2(vec2(0.,o)),smoothstep(.93,1.,x)); }
void main(){ float t=uTime-uE.w,an=position.x*6.28318,v=position.y; vT=t; if(t<0.||t>3.4){ gl_Position=vec4(2.,2.,2.,1.); return; } float c=cos(uF.x),s=sin(uF.x),ca=cos(an),sa=sin(an); vec2 hl=vec2(7.2,4.7); float k=1./pow(pow(abs(ca)/hl.x,4.)+pow(abs(sa)/hl.y,4.),.25); vec2 l=vec2(ca,sa)*k,dl=normalize(vec2(ca/hl.x,sa/hl.y)*hl.y+l*.06); vec2 e=vec2(l.x*c-l.y*s,l.x*s+l.y*c),d=vec2(dl.x*c-dl.y*s,dl.x*s+dl.y*c);
 float q=an1(position.x,9.,uF.w*7.)*.6+an1(position.x,23.,uF.w*3.)*.4; float D=(12.5+5.*(q-.5))*(1.-exp(-t*.95)),W=1.5+2.0*min(t,1.6)+D*.10; float q3=an1(position.x,58.,uF.w*5.); float H=uF.z*(.40+.95*q+.45*(q3-.4)*smoothstep(.05,.5,t))*smoothstep(0.,.14,t)*exp(-t*1.15); vS=vec2(position.x,v);
 float x=pow(v,1.7),sh=pow(max(sin(3.14159*x),0.),1.35),va=max(0.,v-.03),vb=min(1.,v+.03),s1=pow(max(sin(3.14159*pow(va,1.7)),0.),1.35),s2=pow(max(sin(3.14159*pow(vb,1.7)),0.),1.35); float slope=H*(s2-s1)/((vb-va)*W); vec2 p=uE.xz+e+d*(D-W*(1.-v)); vC=sh*clamp(H/uF.z*1.6,0.,1.); vP=vec3(p.x,groundH(p)+uF.y*.9-.02+H*sh,p.y); vN=normalize(vec3(-d.x*slope,1.,-d.y*slope)); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,a=`precision highp float; varying vec2 vS; varying vec3 vP,vN; varying float vT,vC; uniform vec4 uE,uF; ${yy}
void main(){ vec4 w=seasonAt(vP.xz); vec3 V=normalize(vP-uCam); vec3 L0=sunTint(w)*vec3(2.5,1.7,1.05)*(1.-overAt(vP.xz)*w.y*.8),A=ambTint(w)*vec3(.50,.60,.72)+uFlash; vec2 q=vP.xz; float n1=fbm2(q*1.3-vec2(vT*.6,0.)),nb=n2(q*5.+uF.w*9.); float n5=n2(q*vec2(11.,11.)-vec2(0.,vT*2.)); vec3 n=normalize(vN+vec3(n1-.5+(n5-.5)*.9,0.,nb-.5+(n2(q*12.7+4.)-.5)*.9)*1.05); if(dot(n,V)>0.) n=normalize(n-V*dot(n,V)*1.05); float nl=max(dot(n,uSun),0.),fr=pow(1.-max(dot(n,-V),0.),4.); vec3 mud=vec3(.108,.079,.051)*(.45+.75*n1+.45*n5); vec3 c=mud*(A*1.2+L0*nl)+A*vec3(.62,.68,.74)*(.025+.23*fr)+L0*pow(max(dot(reflect(V,n),uSun),0.),40.)*.7;
 float fo=smoothstep(.55,.95,vC*.75+(n2(q*3.1+uF.w)*.55+n2(q*8.3)*.45-.5)*1.1)*smoothstep(1.9,.3,vT); c=mix(c,vec3(.40,.365,.30)*(A+L0*.45),fo*.75); /* 脊頂一點碎沫 */
 float a=smoothstep(.02,.15,vC+(nb-.5)*.12+(n5-.5)*.06)*(1.-smoothstep(1.7,3.2,vT))*smoothstep(.0,.10,vS.y)*smoothstep(1.,.93,vS.y); a*=smoothstep(5.,15.,distance(vP,uCam)); if(a<.12) discard; gl_FragColor=vec4(c*a,a); }`;this.sw=Array.from({length:4},()=>{let n=new xs(t,new eu({transparent:!0,depthWrite:!0,side:2,blending:5,blendSrc:201,blendDst:205,uniforms:Object.assign({uE:{value:new ir(0,0,0,-99)},uF:{value:new ir}},G),vertexShader:i,fragmentShader:a}));return n.frustumCulled=!1,n.renderOrder=4,n.visible=!1,n.layers.enable(1),e.add(n),n}),this.swi=0}this.bg=new vo,this.bg.setAttribute(`position`,new to(new Float32Array(1200),3)),this.bl=new wc(this.bg,new fc({color:new yi(9,11,16),transparent:!0,depthWrite:!1})),this.bl.frustumCulled=!1,this.bl.visible=!1,this.bl.layers.enable(1),e.add(this.bl),this.boltT=-9,this.hi=0,this.lo=1e9,this.em=0}put(e,t,n,r,i,a,o,s,c,l,u){let d=this.i,f=this.R;this.i=(d+1)%this.N,this.a[0].array.set([t,n,r,e],d*4),this.a[1].array.set([i,a,o,s],d*4),this.a[2].array.set([c,l,u,f()],d*4),this.dirty=!0}bolt(e,t,n,r){let i=this.bg.attributes.position.array,a=this.R;i.fill(0);let o=0,s=(e,t,n,r,c,l,u,d)=>{let f=e,p=t,m=n;for(let h=1;h<=u&&o<1188;h++){let g=h/u,_=Math.sin(g*3.14)*d,v=B(e,r,g)+(a()-.5)*_,y=B(t,c,g)+(a()-.5)*_*.5,b=B(n,l,g)+(a()-.5)*_;i[o++]=f,i[o++]=p,i[o++]=m,i[o++]=v,i[o++]=y,i[o++]=b,d>30&&a()<.25&&s(v,y,b,v+(a()-.5)*160,y-60-a()*90,b+(a()-.5)*160,7,24),f=v,p=y,m=b}};s(t+90*(a()-.5),n+620,r+90*(a()-.5),t,n,r,30,60),this.bg.attributes.position.needsUpdate=!0,this.boltT=e}sheet(e,t,n,r,i,a,o,s=7.1,c=4.6){let l=this.sh[this.shi=(this.shi+1)%this.sh.length],u=l.material.uniforms;u.uE.value.set(t,n,r,e),u.uF.value.set(i,o,a,this.R()*10),u.uHL.value.set(s,c),l.visible=!0,l.userData.t=e}swell(e,t,n,r,i,a,o){let s=this.sw[this.swi=(this.swi+1)%this.sw.length],c=s.material.uniforms;c.uE.value.set(t,n,r,e),c.uF.value.set(i,o,a,this.R()*10),s.visible=!0,s.userData.t=e}grind(e,t){let n=this.R,r=Math.min(40,t.v*t.dt*26+n());for(let i=1;i<r;i++){let r=n()*6.283,i=3+n()*11;this.put(e+n()*t.dt,t.p.x,t.p.y+n()*2,t.p.z,Math.cos(r)*i,-2+n()*9,Math.sin(r)*i,.7+n()*1.6,.3+n()*.35,.12,7)}n()<t.dt*9&&this.put(e,t.p.x,t.p.y,t.p.z,(n()-.5)*3,-1.5,(n()-.5)*3,3+n()*2,1.2,5+n()*3,3)}wade(e,t,n){let r=this.R,i=n.speed,a=16+34*t.s,o=n.y+n.wade;for(let s=0;s<a;s++){let a=r()*6.283,s=(.35+r()*.9)*(.7+.22*i),c=.003+r()*r()*r()*.017;this.put(e+r()*.05,t.x+Math.cos(a)*.1,o,t.z+Math.sin(a)*.1,Math.cos(a)*s+n.vx*.35*r(),(.9+r()*1.5)*(.7+.16*i),Math.sin(a)*s+n.vz*.35*r(),.3+r()*.35,c,c,1)}}heel(e,t){let n=this.R,r=t.d,i=Math.cos(r.yaw),a=Math.sin(r.yaw),o=z(.25+r.water*7)*(1-r.frz);for(let s=0;s<90;s++){let s=(n()-.5)*9,c=t.x-i*6.8-a*s,l=t.z-a*6.8+i*s,u=2+n()*5;this.put(e+n()*.1,c,t.y+.1,l,-i*u+(n()-.5)*3,1.5+n()*5,-a*u+(n()-.5)*3,.8+n()*.7,.08+n()*.2,.3+n()*.5,r.frz>.5?5:+(n()<o))}}step(e,t,n=1){let r=this.R,i=t.d||{},a=i.yaw||0,o=Math.cos(a),s=Math.sin(a),c=z((i.water||0)*9)*(1-(i.frz||0)),l=i.frz||0,u=i.dry||0,d=()=>{let e=r()*6.283,n=Math.cos(e),i=Math.sin(e),a=1/Math.max(Math.abs(n)/7.2,Math.abs(i)/4.7),c=n*a,l=i*a;return[t.x+c*o-l*s,t.z+c*s+l*o,n*o-i*s,n*s+i*o]},f=(1-l)*(1-u*.85);f>.25&&this.sheet(e,t.x,t.y,t.z,a,(9.5+3.5*Math.min(1,(i.water||0)*8))*Math.sqrt(n)*f,1-.3*c),f>.25&&this.swell(e,t.x,t.y,t.z,a,(.75+1.05*c)*f*Math.sqrt(n),i.water||0);for(let i=0;i<260*n*c;i++){let[n,i,a,o]=d(),s=3+r()*10;this.put(e+r()*.16,n,t.y+.1,i,a*s+(r()-.5)*3,3.5+r()*11.5*(1-s/22),o*s+(r()-.5)*3,1.1+r()*1.2,.14+r()*.3,.35+r()*.8,r()<.72*c?t8:1)}if(f>.25)for(let i=0;i<20*f;i++){let[i,a,o,s]=d(),l=(8+9*r()*r()+2.5*c)*Math.sqrt(n),u=.72+r()*.55,f=(r()-.5)*.7,p=(o-s*f)*Math.cos(u),m=(s+o*f)*Math.cos(u),h=e+r()*.1,g=.07+r()*.08;for(let e=0;e<20;e++){let e=l*(.3+.75*r()**.75),n=r(),o=r()>.3+.45*c;this.put(h+r()*.08,i,t.y+.1,a,p*e+(r()-.5)*g*e*1.5,Math.sin(u)*e+(r()-.5)*g*e,m*e+(r()-.5)*g*e*1.5,1.3+r()*1.4,o?.05+n*.1+n**10*.5:.2+r()*.3,o?.05+n*.09+n**10*.45:.45+r()*.55,o?0:r()<.8*c?t8:1)}}for(let i=0;i<260*n*(1-l)*(1-u*.6);i++){let[n,i,a,o]=d(),s=2+r()*7.5;this.put(e+r()*.2,n,t.y,i,a*s,2.5+r()*8,o*s,1.2+r()*1.2,.04+r()*r()*.32,.04+r()*.15,0)}let p=l>.4||(i.snow||0)>.3,m=p||u>.4;for(let i=0;i<(p?96:m?90:9)*n;i++){let[n,i,a,o]=d(),s=7+r()*9;this.put(e+.1+r()*.35,n+a*3,t.y+.3+r(),i+o*3,a*s,.5+r()*1.3,o*s,m?3+r()*4:1.6+r()*1.6,1+r(),3.5+r()*4,p?4:u>.4?3:2.3)}if(f>.3)for(let i=0;i<150*n;i++){let[n,i,a,o]=d();this.put(e+.35+r()*1.1,n+a*.3,t.y-.1,i+o*.3,a*(.6+r()*1.6),1.2+r()*2.4,o*(.6+r()*1.6),.7+r()*.5,.14+r()*.34,.1,0)}for(let i=0;i<190*n*l;i++){let[n,i,a,o]=d(),s=2+r()*9;this.put(e+r()*.1,n,t.y+.1,i,a*s,2+r()*9,o*s,1.2+r()*1.3,.05+r()*r()*.55,.04+r()*.3,5)}if(u>.3&&l<.4){for(let i=0;i<26*u;i++){let[i,a,o,s]=d(),c=(6+7*r()*r())*Math.sqrt(n),l=.55+r()*.55,u=(r()-.5)*.8,f=(o-s*u)*Math.cos(l),p=(s+o*u)*Math.cos(l),m=e+r()*.08;for(let e=0;e<16;e++){let e=c*(.25+.8*r()),n=r();this.put(m+r()*.06,i,t.y+.1,a,f*e+(r()-.5)*1.4,Math.sin(l)*e+(r()-.5),p*e+(r()-.5)*1.4,2+r()*1.4,.07+n*.16+n**9*.75,.06+n*.15+n**9*.7,0)}}for(let i=0;i<46*n;i++){let[n,i,a,o]=d(),s=9+r()*11;this.put(e+.04+r()*.16,n,t.y+.4,i,a*s,.2+r()*.9,o*s,2.4+r()*3,.8+r()*.8,4+r()*4.5,3)}}if(u>.3)for(let i=0;i<170*n;i++){let[n,i,a,o]=d(),s=2+r()*6;this.put(e+r()*.2,n,t.y+.2,i,a*s,2+r()*6,o*s,2.5+r()*2.5,.05+r()*.08,.06,6)}}gush(e,t,n,r){let i=this.R;for(let a=0;a<1500;a++){let o=i(),s=o*4.6,c=Math.min(1,s/.5)*(1-o**3*.8),l=i()*6.283,u=i()*i()*3.4,d=i();this.put(e+s,t+Math.cos(l)*.8,n+.2,r+Math.sin(l)*.8,Math.cos(l)*u,(11+12*d)*c,Math.sin(l)*u,2.2+2.4*d*c,.22+i()*.4,1.1+i()*1.5,1),a%18==0&&this.put(e+s,t,n+2+i()*12*c,r,Math.cos(l)*2.4,1+i()*3,Math.sin(l)*2.4,3.5+i()*2.5,2,6+i()*4,2.3),a%4==0&&this.put(e+s,t,n+.3,r,Math.cos(l)*u*1.5,(9+10*d)*c,Math.sin(l)*u*1.5,3.4,.08+i()*.4,.06,0)}}dig(e,t,n){let r=this.R,i=Math.cos(t.yaw),a=Math.sin(t.yaw),o=n.frz||0,s=z((n.water||0)*9)*(1-o),c=n.crust||0;o<.5&&this.swell(e,t.x+i*1.5,t.y,t.z+a*1.5,t.yaw+Math.PI/2,1.1+.7*s,n.water||0);for(let n=0;n<34;n++){let n=(r()-.5)*15,c=7+13*r()*r(),l=.6+r()*.75,u=(r()-.5)*.9+n*.05,d=r()<.22?-.7:1,f=(i*d-a*u)*Math.cos(l),p=(a*d+i*u)*Math.cos(l),m=t.x+i*d-a*n,h=t.z+a*d+i*n,g=e+r()*.14;for(let e=0;e<17;e++){let e=c*(.25+.8*r()),n=r(),i=o>.5?0:r()>.55*s;this.put(g+r()*.08,m+(r()-.5),t.y+.2,h+(r()-.5),f*e+(r()-.5)*1.3,Math.sin(l)*e+(r()-.5),p*e+(r()-.5)*1.3,1.6+r()*1.6,i||o>.5?.06+n*.15+n**8*.8:.22+r()*.3,i||o>.5?.05+n*.14+n**8*.75:.5+r()*.6,o>.5?5:+!i)}}for(let n=0;n<26;n++){let n=(r()-.5)*16,s=4+r()*9;this.put(e+.05+r()*.3,t.x-a*n,t.y+.6,t.z+i*n,i*s-a*n*.3,.3+r()*1.2,a*s+i*n*.3,2.4+r()*3,1+r(),4+r()*4,o>.4?4:c>.4?3:2.3)}}bore(e,t){let n=this.R,r=60*t.s|0;for(let i=0;i<r;i++){let r=n()*6.283,i=1.5+n()*4.5;this.put(e+n()*.8,t.x+Math.cos(r)*1.1,t.y+.3,t.z+Math.sin(r)*1.1,Math.cos(r)*i,6+n()*11*t.s,Math.sin(r)*i,1.6+n()*1.2,.1+n()*.42,.06,n()<.72?0:1)}for(let r=0;r<5;r++){let r=n()*6.283;this.put(e+n()*.8,t.x,t.y+1+n()*3,t.z,Math.cos(r)*3,1.5+n()*2,Math.sin(r)*3,3.2+n()*2,1.2,5.5,2)}}lift(e,t){let n=this.R;for(let r=0;r<70;r++)this.put(e+n()*1.6,t.x+(n()-.5)*13,t.g+1+n()*5,t.z+(n()-.5)*8,(n()-.5)*1.5,-.5+n()*2.5,(n()-.5)*1.5,1.4+n(),.06+n()*.26,.05,0)}crash(e,t){let n=this.R,r=t.d,i=r.dx,a=r.dz,o=-a,s=i,c=r.frz||0,l=r.dry||0,u=z(.15+(r.water||0)*8)*(1-c),d=(e,n,r)=>{let c=t.x+i*e+o*n*r,l=t.z+a*e+s*n*r;return[c,U(c,l),l]};for(let t=0;t<260;t++){let t=n()*96-42,r=n()<.5?-1:1,[l,f,p]=d(t,r,7+n()*5),m=9+n()*17,h=n()*n();this.put(e+.28+n()*1,l,f+.5+n()*1.5,p,o*r*m+i*(n()-.4)*9,.6+h*11,s*r*m+a*(n()-.4)*9,3.5+n()*6,2+n()*2.5,6+n()*9,c>.4?4:n()<.25+.6*u?2.3:3)}for(let t=0;t<58;t++){let t=n()*92-40,r=n()<.5?-1:1,[l,f,p]=d(t,r,8+n()*4),m=t>-5&&t<34?1:.7,h=(13+n()*21)*m,g=.72+n()*.62,_=(n()-.35)*.9,v=e+(t+40)*.0035+n()*.1,y=.09+n()*.13,b=(o*r+i*_)*Math.cos(g),x=(s*r+a*_)*Math.cos(g),S=60+n()*50;for(let e=0;e<S;e++){let e=h*(.35+.75*n()**.7),t=(n()-.5)*y*e*1.6,r=(n()-.5)*y*e*1.6,i=n(),a=u<.3||n()>.25+.38*u;this.put(v+n()*.16,l+(n()-.5)*3,f,p+(n()-.5)*3,b*e+t,Math.sin(g)*e+(n()-.5)*y*e,x*e+r,2.2+n()*2.4,a?.06+i*.14+i**14*1.25:.16+n()*.34,a?.06+i*.13+i**14*1.15:.5+n()*.7,a?c>.5&&n()<.6?5:0:1)}for(let e=0;e<9;e++){let t=h*(.25+e*.085);this.put(v+n()*.12,l,f+.5,p,b*t,Math.sin(g)*t,x*t,1.1+n()*1.1,.9+n()*.8,3+n()*3,c>.4?4:u>.5?2.3:3)}}for(let t=0;t<420;t++){let t=n()<.5?-1:1,[r,i,a]=d(n()*90-38,t,6+n()*7),c=3+n()*15;this.put(e+n()*.3,r,i+.5,a,o*t*c,8+n()*22,s*t*c,5+n()*5,.1+n()*.16,.1+n()*.08,6)}for(let t=0;t<4;t++){let[r,o,s]=d(-28+t*20,0,0);c<.6&&this.sheet(e+t*.05,r,o,s,Math.atan2(a,i),(17+n()*5)*(1-l*.5),.95-.35*u,13,11)}}update(e,t,n,r){let i=this.R;this.em+=t;let a=n.farmer;for(;this.em>.05;){this.em-=.05;for(let t of n.puffs)t.a>.9&&i()<.5&&this.put(e,t.x+i()-.5,U(t.x,t.z)+1.4,t.z+i()-.5,i()-.5,1.8+i()*2.2,i()-.5+t.dir*1.2,11+i()*7,1,9+i()*7,3);let t=n.cl.b,o=Math.cos(t.a),s=Math.sin(t.a),c=(r.position.x-t.x)*o+(r.position.z-t.z)*s;if(Math.abs(c)<260){let a=+(i()<.35&&r.position.y-U(r.position.x,r.position.z)<8),c=3+Math.min(12,n.cl.speed*.3),l=-(r.position.x-t.x)*s+(r.position.z-t.z)*o;for(let r=0;r<a;r++){let r=l+(i()-.5)*190,a=(i()-.5)*20,c=t.x+o*a-s*r,u=t.z+s*a+o*r,d=U(c,u),f=n.cl.season.includes(3);this.put(e,c,d+.3+i()*1.6,u,o*(i()-.5)*3,.3+i()*1.4,s*(i()-.5)*3,4+i()*4,1.4+i(),5+i()*5,f?4.3:2.3)}for(let n=0;n<c;n++){let n=l+(i()-.5)*150,r=(i()-.5)*16,a=t.x+o*r-s*n,c=t.z+s*r+o*n,u=U(a,c);this.put(e,a+(i()-.5)*30,u+.2+i()*3,c+(i()-.5)*20,(i()-.5)*5,1+i()*3,(i()-.5)*5,3+i()*3,.03+i()*.05,.03,6)}}for(let a=0;a<2;a++){let l=n.cl.wr[a];if(l>700)continue;let u=a?1:-1;if(Math.abs(c*u-l)>190)continue;let d=-(r.position.x-t.x)*s+(r.position.z-t.z)*o,f=n.cl.season[a],p=30+.4*l;for(let n=0;n<70;n++){let n=d+(i()-.5)*200,a=u*(l+(i()-.7)*14),c=t.x+o*a-s*n,m=t.z+s*a+o*n;if(Math.hypot(c-r.position.x,m-r.position.z)>170)continue;let h=U(c,m),g=o*u*p*(.1+i()*.22),_=s*u*p*(.1+i()*.22);this.put(e+i()*.05,c,h+.2+i()*1.6,m,g,2+i()*5,_,2+i()*2.5,.03+i()*.06,.04,f===3&&i()<.7?5:6)}}let l=n.cl.windAt(a.x,a.z,{});if(l.v>14)for(let t=0;t<5;t++){let t=r.position.x+(i()-.5)*60,n=r.position.z+(i()-.5)*60;this.put(e,t-l.x*.4,U(t,n)+.5+i()*4,n-l.z*.4,l.x*.5,i()*2,l.z*.5,1.6+i(),.03+i()*.06,.04,6)}if(a.wade>.05&&a.speed>.8)for(let t=0;t<2;t++){let t=.005+i()*i()*.01;this.put(e,a.x+(i()-.5)*.3,a.y+a.wade,a.z+(i()-.5)*.3,a.vx*.5+(i()-.5)*1.1,.6+i()*1.3,a.vz*.5+(i()-.5)*1.1,.45,t,t,1)}if(n.cl.T[Math.max(0,n.cl.idx(a.x,a.z))]<2&&Math.sin(e*1.7)>.75){let t=a.yaw;this.put(e,a.x+Math.cos(t)*.22,a.y+1.42,a.z+Math.sin(t)*.22,Math.cos(t)*.7+a.vx*.6,.12,Math.sin(t)*.7+a.vz*.6,1.1,.03,.2,2)}let u=n.mech;for(let t of n.mech.feet){if(t.planted){if(t.wetness=Math.min(1,.35+(t.water||0)*5+t.sink*.22)*(1-.85*(t.frzMax||0)),t.air=0,t.suckT>0&&u.mode===`walk`){let n=Math.cos(t.yaw),r=Math.sin(t.yaw);for(let a=0;a<9;a++){let a=-7+i()*5,o=(i()<.5?-1:1)*(4+i()*1.4),s=t.x+a*n-o*r,c=t.z+a*r+o*n;this.put(e,s,t.g+.1,c,(i()-.5)*1.6,1.5+i()*3.2,(i()-.5)*1.6,.9+i()*.5,.06+i()*i()*.36,.06+i()*.2,i()<.6?0:1)}}continue}t.air=(t.air||0)+.05;let n=(t.wetness??.8)*Math.exp(-t.air/1.15),r=Math.cos(t.yaw),a=Math.sin(t.yaw),o=Math.cos(t.pitch),s=Math.sin(t.pitch),c=t.pitch>0?6.5:-6.5,l=(e,n)=>{let i=c+(e-c)*o;return[t.x+i*r-n*a,t.y+(c-e)*s-.1,t.z+i*a+n*r]},d=t.vx||0,f=t.vz||0;for(let r=0;r<26*n;r++){let n=i()<.5,r=l(n?(t.pitch>0?6.6:-6.6)+(i()-.5)*.6:(i()-.5)*13,n?(i()-.5)*9:i()<.5?-4.6:4.6);this.put(e+i()*.05,r[0],r[1],r[2],d*.8+(i()-.5),-.5-i()*1.5,f*.8+(i()-.5),1.3+i()*.5,.16+i()*.26,.3+i()*.5,1)}for(let t=0;t<7*n;t++)if(i()<.8){let t=l((i()-.5)*13,(i()-.5)*8.6);this.put(e+i()*.05,t[0],t[1],t[2],d*.7+(i()-.5)*1.4,-i(),f*.7+(i()-.5)*1.4,1.7,.1+i()*i()*.62,.08+i()*.3,0)}}let d=n.mech;if(d.strikeT!==this.eSt&&(this.eSt=d.strikeT,this.eB=1),this.eB=(this.eB||0)*.982,d.mode!==`down`&&i()<.55+.45*this.eB){let t=Math.cos(d.yaw),n=Math.sin(d.yaw),r=i()*4|0,a=-15.9+r%2*2,o=-1.2+r*.9,s=8+5*this.eB+i()*2;this.put(e,d.pelvis.x+t*a-n*o,d.pelvis.y+20.6,d.pelvis.z+n*a+t*o,d.com.vx*.6+(i()-.5),s,d.com.vz*.6+(i()-.5),5+i()*5,.6+.3*i(),5+i()*5,n8)}}for(let t of this.sh)t.visible&&e-t.userData.t>2.7&&(t.visible=!1);for(let t of this.sw)t.visible&&e-t.userData.t>3.4&&(t.visible=!1);if(this.dirty){for(let e of this.a)e.needsUpdate=!0;this.dirty=!1}let o=e-this.boltT;this.bl.visible=o>=0&&o<.28&&Math.sin(o*90)>-.4,G.uFlash.value=o>=0&&o<.8?(Math.exp(-o*9)+.6*Math.exp(-(((o-.16)/.03)**2)))*1.6:0}},i8=`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,a8=`uniform sampler2D tD; uniform mat4 uIP,uIV; uniform vec2 uRes; float dep(vec2 u){ return textureLod(tD,u,0.).r; } vec3 vpos(vec2 u,float d){ vec4 p=uIP*vec4(vec3(u,d)*2.-1.,1.); return p.xyz/p.w; }`,o8=class{constructor(e,t){this.r=e,this.q=t;let n={type:g,depthBuffer:!1};this.main=new or(4,4,{type:g,samples:t.msaa}),this.main.depthTexture=new el(4,4,h),this.ao=new or(4,4,{depthBuffer:!1}),this.ao2=this.ao.clone(),this.ray=new or(4,4,n),this.hdr=new or(4,4,n),this.mips=Array.from({length:6},()=>new or(4,4,n)),this.ups=Array.from({length:5},()=>new or(4,4,n)),this.cam=new pd(-1,1,1,-1,0,1),this.quad=new xs(new _l(2,2)),this.quad.frustumCulled=!1,this.sc=new xi,this.sc.add(this.quad);let r=(e,t)=>new eu({vertexShader:i8,fragmentShader:`precision highp float; varying vec2 vUv;
`+e,uniforms:t,depthTest:!1,depthWrite:!1}),i=this.cu={tD:{value:this.main.depthTexture},uIP:{value:new lr},uIV:{value:new lr},uRes:{value:new F}};this.mAO=r(`${a8} float h(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); } void main(){ float d=dep(vUv); if(d>=1.){ gl_FragColor=vec4(1.); return; } vec3 p=vpos(vUv,d); vec2 px=1./uRes; vec3 dx=vpos(vUv+vec2(px.x,0.),dep(vUv+vec2(px.x,0.)))-p,dx2=p-vpos(vUv-vec2(px.x,0.),dep(vUv-vec2(px.x,0.))); vec3 dy=vpos(vUv+vec2(0.,px.y),dep(vUv+vec2(0.,px.y)))-p,dy2=p-vpos(vUv-vec2(0.,px.y),dep(vUv-vec2(0.,px.y))); if(abs(dx2.z)<abs(dx.z)) dx=dx2; if(abs(dy2.z)<abs(dy.z)) dy=dy2; vec3 n=normalize(cross(dx,dy)); float D=-p.z,oc=0.; float R=mix(.55,6.,smoothstep(8.,160.,D)); float rs=R/D*.9; float a=h(gl_FragCoord.xy)*6.283; for(int i=0;i<12;i++){ float f=(float(i)+.5)/12.; float an=a+float(i)*2.39996; vec2 o=vec2(cos(an),sin(an)*uRes.x/uRes.y)*rs*sqrt(f)*.5; vec3 q=vpos(vUv+o,dep(vUv+o))-p; float l=length(q); oc+=max(0.,dot(n,q)/(l+.02*R)-.10)*smoothstep(R*1.6,R*.2,l); } gl_FragColor=vec4(vec3(clamp(1.-oc/12.*1.9,0.,1.)),1.); }`,i),this.mBl=r(`${a8} uniform sampler2D tA; uniform vec2 uD; void main(){ float d0=-vpos(vUv,dep(vUv)).z,s=0.,w=0.; for(int i=-3;i<=3;i++){ vec2 u=vUv+uD*float(i)/uRes; float d=-vpos(u,dep(u)).z; float k=exp(-float(i*i)*.12)*exp(-abs(d-d0)/(.03*d0+.05)); s+=texture2D(tA,u).r*k; w+=k; } gl_FragColor=vec4(vec3(s/w),1.); }`,Object.assign({tA:{value:null},uD:{value:new F}},i)),this.mRay=r(`uniform sampler2D tC,tD; uniform vec3 uSS; void main(){ vec2 u=vUv,st=(uSS.xy-u)/26.*.92; float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); u+=st*j; vec3 s=vec3(0.); float k=1.; for(int i=0;i<26;i++){ float d=textureLod(tD,u,0.).r; if(d>=.99999&&u.x>0.&&u.x<1.&&u.y<1.) s+=min(textureLod(tC,u,0.).rgb,vec3(4.))*k; k*=.955; u+=st; } gl_FragColor=vec4(s/26.*uSS.z,1.); }`,{tC:{value:this.main.texture},tD:{value:this.main.depthTexture},uSS:{value:new I}}),this.mComp=r(`${a8} uniform sampler2D tC,tA,tR; ${yy}
${n2}
    // 鋒面：冷暖空氣相接，凝成一道貼地翻捲、頂端撕碎的矮霧。高過機甲膝蓋就會把機身洗灰，所以三十公尺以上全退掉。只在交界那片薄板裡走十二步；靠近鏡頭的部分淡掉，站在交界上也不會糊住。回傳預乘的顏色與不透明度
    float ign(){ return .5+(fract(52.9829189*fract(dot(gl_FragCoord.xy+floor(mod(uTime*60.,32.))*vec2(5.588,3.317),vec2(.06711056,.00583715))))-.5)*.7; }
    vec4 front(vec3 wd,float D,float off,vec4 wa,vec4 wb,vec2 ov,float gap){ if(gap<.02) return vec4(0.); float ds=dot(wd.xz,uB.zw),s0=dot(uCam.xz-uB.xy,uB.zw)-off; vec2 al=vec2(-uB.w,uB.z); float sg=22.,sd=ds<0.?min(ds,-.004):max(ds,.004);
     float a=(-sg-s0)/sd,b=(sg-s0)/sd,ta=clamp(min(a,b),12.,D),tb=min(clamp(max(a,b),ta,D),ta+260.); if(tb-ta<.05) return vec4(0.); if(uCam.y+wd.y*ta>60.&&wd.y>0.) return vec4(0.);
     vec3 fA=fogCol(wd,wa,ov.x*wa.y),fB=fogCol(wd,wb,ov.y*wb.y); float mu=max(dot(wd,uSun),0.),ph=pow(mu,4.)*.75+.16; vec3 lA=fA*1.02+sunTint(wa)*vec3(1.5,1.,.6)*ph*(1.-ov.x),lB=fB*1.10+sunTint(wb)*vec3(1.3,1.,.75)*ph*.8*(1.-ov.y);
     float g=groundH((uCam+wd*mix(ta,tb,.35)).xz),T=1.,j=ign(); vec3 C=vec3(0.); float pr=0.; for(int i=0;i<12;i++){ float q=(float(i)+j)/12.,t=ta+(tb-ta)*q*q,dt=(tb-ta)*2.*q/12.; vec3 Q=uCam+wd*t; float y=Q.y-g; if(y>120.) continue; y=max(y,0.); float u=dot(Q.xz,al),s=dot(Q.xz-uB.xy,uB.zw)-off;
      float n1=n2(vec2(u*.021+3.,uTime*.03)),n3=n2(vec2(u*.055+uTime*.09,y*.045-uTime*.11)),n5=n2(vec2(u*.16-uTime*.10+s*.05,y*.13-uTime*.30)),n7=n2(vec2(u*.41+s*.2,y*.37-uTime*.7)); s+=(n2(vec2(u*.035,y*.030-uTime*.05))-.5)*22.+(n3-.5)*9.; float hs=mix(2.6,15.,n1*n1)*mix(.6,1.,gap);
      float ro=n3*.52+n5*.33+n7*.15,up=y/hs; float de=exp(-s*s/(60.+y*2.2))*exp(-up)*smoothstep(.22+.16*min(up,1.6),.62+.12*min(up,1.),ro+.22*exp(-y*.22)); de*=mix(.012,.034,gap)*(1.-smoothstep(9.,30.,y))*smoothstep(12.,70.,t)*exp(-t*.0011)*smoothstep(0.,6.,D-t+1.5);
      float k=1.-exp(-de*dt); vec3 L=mix(lA,lB,smoothstep(-9.,9.,s))*(.80+.35*ro+.10*min(up,1.5)); C+=T*k*L; T*=1.-k; } float A=1.-T; return vec4(C,A)*((1.-exp(-A*1.2))*.70/max(A,1e-3)); }
    // 雨幕與雪幕：遠處一層層垂下來的柔簾，只掛在下雪、下春雨的那一側。細絲會把雪畫成大雨，所以只用低頻
    vec3 veil(vec3 c,vec3 wd,float D){ vec2 hd=normalize(wd.xz+1e-5); float te=wd.y/max(length(wd.xz),.15),dn=smoothstep(-.42,-.12,te),cw=smoothstep(-.25,.25,abs(hd.x)-abs(hd.y)); if(dn<=0.) return c; for(int i=2;i>=0;i--){ float t=(i==0?150.:i==1?330.:700.); float tr=t*length(vec2(1.,te)); if(tr>D) continue; vec2 P=uCam.xz+hd*t; float y=uCam.y+te*t-12.; if(y>330.) continue; float s=dot(P-uB.xy,uB.zw)+(n2(vec2(y*.012+float(i)*7.,2.))-.5)*50.; vec4 w=mix(sideA(-s),sideB(s),smoothstep(-40.,40.,s)); float sn=w.w,rn=w.x; if(sn+rn<.02) continue;
      // 橫向座標用兩張平面交疊，不用方位角：方位角繞回的地方會留一條直縫
      float k0=sqrt(330./t),ly=y*mix(.10,.42,sn),br=0.,fi=0.; for(int m=0;m<2;m++){ float cwm=m==0?1.-cw:cw; if(cwm<.004) continue; float x=(m==0?hd.x:hd.y+3.)*t*1.15+ly; br+=cwm*(n2(vec2(x*.013*k0+float(i)*13.+uTime*.02,y*.0045))*.62+n2(vec2(x*.047*k0+uTime*.05,y*.011+uTime*.10))*.38); fi+=cwm*n2(vec2(x*.19*k0,y*.020+uTime*.5)); }
      float k=smoothstep(.36,.80,br)*(.82+.36*fi)*smoothstep(330.,40.,y)*smoothstep(0.,t*.12,D-tr)*dn; vec3 L=fogCol(wd,w,0.)*mix(1.04,1.16,sn); c=mix(c,L,k*(sn*.10+rn*.09)*smoothstep(60.,20.,uCam.y)); } return c; }
    // 腰際薄雲：機甲四周離地四十幾到七十公尺的幾層碎雲，視線穿過哪一層就在那裡取樣，天空與機身前面都看得到
    uniform vec3 uMe; float waist(vec3 wd,float D){ float T=1.; vec2 al=normalize(uWind.xy+1e-3); for(int i=0;i<5;i++){ float yb=uMe.y+43.+float(i)*6.,t=(yb-uCam.y)/(abs(wd.y)<.004?.004:wd.y); if(t<45.||t>D||t>1500.) continue; vec3 Q=uCam+wd*t; vec2 r=Q.xz-uMe.xz; float m=exp(-dot(r,r)/13000.); if(m<.02) continue; vec2 p=Q.xz-uGust*.6; p=vec2(dot(p,al),dot(p,vec2(-al.y,al.x))); float n=fbm2(vec2(p.x*.017,p.y*.036)+float(i)*vec2(.23,.14)+uTime*.004); float de=smoothstep(.46,.72,n)*m*(1.-abs(float(i)-2.)*.22); T*=exp(-de*min(6./abs(wd.y),34.)*.034*smoothstep(0.,14.,D-t)*smoothstep(45.,130.,t)); } return 1.-T; }
    void main(){ vec3 c=max(textureLod(tC,vUv,0.).rgb,0.); float d=dep(vUv); vec3 v=vpos(vUv,min(d,.999999)); vec3 wd=normalize((uIV*vec4(v,0.)).xyz); float ao=textureLod(tA,vUv,0.).r; 
     if(d<1.){ vec3 wp=(uIV*vec4(v,1.)).xyz; float D=distance(wp,uCam); float lum=dot(c,vec3(.3,.6,.1)); c*=mix(vec3(ao),vec3(1.),smoothstep(.5,2.2,lum)*.6);
      // 沿視線穿過交界：前後兩段各用自己那一季的霧
      float s0=dot(uCam.xz-uB.xy,uB.zw),s1=dot(wp.xz-uB.xy,uB.zw); vec4 w0=s0<0.?sideA(-s0):sideB(s0),w1=s1<0.?sideA(-s1):sideB(s1); float o0=s0<0.?uOver.x:uOver.y,o1=s1<0.?uOver.x:uOver.y; float f=(s0*s1<0.)?abs(s0)/(abs(s0)+abs(s1)):1.; 
      // 高度霧：低處濃，腰際另有一層薄雲
      float H=70.,y0=uCam.y-12.,y1=wp.y-12.,dy=y1-y0; float F0=y0<0.?y0:H*(1.-exp(-y0/H)),F1=y1<0.?y1:H*(1.-exp(-y1/H)); float hf=abs(dy)>.5?(F1-F0)/dy:exp(-max(y0,0.)/H); hf=clamp(hf,0.,1.);
      float Dn=D*(1.-exp(-D/210.)); float Da=Dn*f,Db=Dn*(1.-f); float ta=exp(-Da*fogDen(w0,o0)*hf),tb=exp(-Db*fogDen(w1,o1)*hf); vec3 fa=fogCol(wd,w0,o0*w0.y),fb=fogCol(wd,w1,o1*w1.y);
      float band=0.; { float yb=62.; float tt=(yb-uCam.y)/(wp.y-uCam.y); float lay=exp(-pow((wp.y-yb)/17.,2.)); float nn=fbm2(vec2(wp.x*.009+uTime*.035,wp.z*.009+wp.y*.018)); band=lay*smoothstep(.36,.78,nn)*smoothstep(130.,420.,D)*(w1.x*.75+w1.w*.65+w1.z*.35+w1.y*.35); }
      c=mix(fogCol(wd,w1,o1*w1.y)*1.06,c,1.-band*.62*step(0.,wp.y-20.)); c=mix(fb,c,tb); c=mix(fa,c,ta); }
     { float ms=dot(uMe.xz-uB.xy,uB.zw); vec4 mw=ms<0.?sideA(-ms):sideB(ms); float mo=ms<0.?uOver.x:uOver.y,wa=waist(wd,d<1.?distance((uIV*vec4(v,1.)).xyz,uCam):1e5)*(dot(mw,vec4(.80,.50,.55,.55))+mo*.2); if(wa>.003){ float mu=max(dot(wd,uSun),0.); vec3 wc=fogCol(wd,mw,mo*mw.y)*1.10+sunTint(mw)*(pow(mu,6.)*.7+.10)*(1.-mo); c=mix(c,wc,min(wa*(d<1.?.26:1.),d<1.?.10:.54)*mix(1.,.45,smoothstep(40.,110.,uCam.y-uMe.y))); } }
     { float Df=d<1.?distance((uIV*vec4(v,1.)).xyz,uCam):4000.; c=veil(c,wd,Df); vec4 fr=front(wd,Df,0.,sideA(30.),sideB(30.),uOver.xy,uGap); c=c*(1.-fr.a)+fr.rgb;
      // 換季的第二道鋒面：同一道霧牆，跟著新季節往外推
      if(uWv.x>14.&&uWv.x<800.){ fr=front(wd,Df,-uWv.x,uSA0,uSA,uOver.xx,(.9+1.1*uSA.w)*smoothstep(14.,50.,uWv.x)*smoothstep(800.,420.,uWv.x)); c=c*(1.-fr.a)+fr.rgb; } if(uWv.y>14.&&uWv.y<800.){ fr=front(wd,Df,uWv.y,uSB,uSB0,uOver.yy,(.9+1.1*uSB.w)*smoothstep(14.,50.,uWv.y)*smoothstep(800.,420.,uWv.y)); c=c*(1.-fr.a)+fr.rgb; } }
     c+=textureLod(tR,vUv,0.).rgb; if(!(c.r>=0.&&c.g>=0.&&c.b>=0.)) c=vec3(0.); gl_FragColor=vec4(min(c,vec3(200.)),1.); }`,Object.assign({tC:{value:this.main.texture},tA:{value:this.ao2.texture},tR:{value:this.ray.texture}},i,G,t2)),this.mDown=r(`uniform sampler2D tC; uniform vec2 uT; uniform float uF; void main(){ vec3 s=vec3(0.); float w=0.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec3 c=texture2D(tC,vUv+vec2(x,y)*uT).rgb; float k=(x==0?2.:1.)*(y==0?2.:1.); if(uF>.5) k/=1.+dot(c,vec3(.3)); s+=c*k; w+=k; } gl_FragColor=vec4(s/w,1.); }`,{tC:{value:null},uT:{value:new F},uF:{value:0}}),this.mUp=r(`uniform sampler2D tC,tB; uniform vec2 uT; void main(){ vec3 s=vec3(0.); for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++) s+=texture2D(tC,vUv+vec2(x,y)*uT).rgb*(x==0?2.:1.)*(y==0?2.:1.)/16.; gl_FragColor=vec4(mix(texture2D(tB,vUv).rgb,s,.62),1.); }`,{tC:{value:null},tB:{value:null},uT:{value:new F}}),this.mFin=r(`uniform sampler2D tC,tB; uniform vec2 uRes; uniform float uExp,uT,uFade,uSat,uVig; float curve(float x){ const float a=.22,b=.30,c=.10,d=.20,e=.01,f=.30; return ((x*(a*x+c*b)+d*e)/(x*(a*x+b)+d*f))-e/f; }
    vec3 tm(vec3 x){ // AgX 式：在較寬的空間壓縮，亮處往白收
      const mat3 A=mat3(.842479,.0423282,.0423756,.0784336,.878468,.0784336,.0792237,.0791661,.879142),B=mat3(1.19687,-.0528968,-.0529716,-.0980208,1.1519,-.0980434,-.0990297,-.0989611,1.15107); x=A*x; x=clamp((log2(max(x,1e-10))+12.47393)/16.5,0.,1.); vec3 x2=x*x,x4=x2*x2; x=15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232; 
      float l=dot(x,vec3(.2126,.7152,.0722)); x=pow(max(x,0.),vec3(1.32,1.30,1.27)); x=l+(x-l)*uSat; x=B*x; return pow(clamp(x,0.,1.),vec3(2.2)); }
    void main(){ vec3 c=texture2D(tC,vUv).rgb,b=texture2D(tB,vUv).rgb; c=mix(c,b,.075); c*=uExp; vec2 q=vUv-.5; q.x*=uRes.x/uRes.y*.75; c*=1.-uVig*smoothstep(.25,1.05,length(q)*1.25); c=tm(c*1.0); float l=dot(c,vec3(.21,.72,.07)); c=mix(c*vec3(.95,1.0,1.06),c*vec3(1.055,1.0,.94),smoothstep(.0,.55,l)); c=pow(max(c,0.),vec3(1./2.2)); c=mix(c,c*c*(3.-2.*c),.20); c=max(c-.022,0.)*1.05; /* 全片共用的對比：壓實暗部、放開亮部 */ float g=fract(sin(dot(gl_FragCoord.xy+uT*61.,vec2(12.9898,78.233)))*43758.5453)-.5; c+=g*(.018*(1.-l)+.004); gl_FragColor=vec4(c*(1.-uFade),1.); }`,{tC:{value:this.hdr.texture},tB:{value:null},uRes:i.uRes,uExp:{value:1},uT:{value:0},uFade:{value:0},uSat:{value:1.32},uVig:{value:.42}}),this.mCopy=r(`uniform sampler2D tC; void main(){ gl_FragColor=texture2D(tC,vUv); }`,{tC:{value:null}}),this.v=new I,this.white=new Cs(new Uint8Array([255,255,255,255]),1,1),this.white.needsUpdate=!0}size(e,t){this.w=e,this.h=t,this.main.setSize(e,t),this.hdr.setSize(e,t);let n=e>>1,r=t>>1;this.ao.setSize(n,r),this.ao2.setSize(n,r),this.ray.setSize(e>>2,t>>2);let i=e,a=t;this.mips.forEach((e,t)=>{i=Math.max(2,i>>1),a=Math.max(2,a>>1),e.setSize(i,a),t<5&&this.ups[t].setSize(i,a)})}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.sc,this.cam)}run(e,t,n=(e,t)=>t()){let r=this.cu;r.uIP.value.copy(e.projectionMatrixInverse),r.uIV.value.copy(e.matrixWorld),r.uRes.value.set(this.w,this.h),n(`ao`,()=>{this.q.ao?(this.pass(this.mAO,this.ao),this.mBl.uniforms.tA.value=this.ao.texture,this.mBl.uniforms.uD.value.set(2,0),this.pass(this.mBl,this.ao2),this.mBl.uniforms.tA.value=this.ao2.texture,this.mBl.uniforms.uD.value.set(0,2),this.pass(this.mBl,this.ao),this.mComp.uniforms.tA.value=this.ao.texture):this.mComp.uniforms.tA.value=this.white}),n(`rays`,()=>{let t=this.v.copy(G.uSun.value).multiplyScalar(5e3).add(e.position).project(e),n=new I;e.getWorldDirection(n);let r=n.dot(G.uSun.value),i=r>0?Math.min(1,r*1.6)*Math.max(0,1-Math.max(0,Math.max(Math.abs(t.x),Math.abs(t.y))-1)*1.1):0;G.uSun.value,this.mRay.uniforms.uSS.value.set(t.x*.5+.5,t.y*.5+.5,i*.16),this.pass(this.mRay,this.ray)}),n(`comp`,()=>this.pass(this.mComp,this.hdr)),n(`bloom`,()=>{let e=this.hdr;this.mips.forEach((t,n)=>{this.mDown.uniforms.tC.value=e.texture,this.mDown.uniforms.uT.value.set(1/e.width,1/e.height),this.mDown.uniforms.uF.value=+(n===0),this.pass(this.mDown,t),e=t});for(let t=4;t>=0;t--)this.mUp.uniforms.tC.value=e.texture,this.mUp.uniforms.tB.value=this.mips[t].texture,this.mUp.uniforms.uT.value.set(1/e.width,1/e.height),this.pass(this.mUp,this.ups[t]),e=this.ups[t];this.mFin.uniforms.tB.value=e.texture}),this.mFin.uniforms.uT.value=t%10,n(`final`,()=>this.pass(this.mFin,null))}},s8=e=>Math.atan2(Math.sin(e),Math.cos(e)),c8=e=>{let t=V(0,14,e.phaseT),n=e.mech.pelvis,[r,i]=e.mech.feet,a=(r.x>i.x?r:i).z>n.z?-1:1,o=n.x+70-8*t,s=n.z+a*(27-5*t),c=U(o,s),l=U(n.x,n.z);return[new I(o,Math.max(c,l)+10.5+3*t,s),new I(n.x,l+15+9*t,n.z),66]},l8=e=>{let t=e.mech,n=t.fall;if(!l8.at){let t=e.farmer,[r]=b1(n,t.x,t.z),i=n.ox+n.dx*58-t.x,a=n.oz+n.dz*58-t.z,o=Math.hypot(i,a),s=i/o,c=a/o;if(r>34&&o<175)for(let[n,r]of[[6.4,1.9],[6.4,-1.9],[5,3.6],[5,-3.6],[9,1.2],[9,-1.2]]){let i=r*(f8.tall?.42:1),a=t.x-s*n-c*i,o=t.z-c*n+s*i;if(!(Math.abs(a)>780||Math.abs(c0(a,o)[1])>235||e.solids.some(e=>{let t=e.x-a,n=e.z-o,r=t*s+n*c;return r>-1&&r<60&&Math.abs(t*c-n*s)<e.r+.8+r*.17}))){l8.at={x:a,z:o,man:1};break}}}if(!l8.at){let t=n.ox+n.dx*30,r=n.oz+n.dz*30,i=Math.atan2(n.dz,n.dx),a=[...e.ropes.flatMap(e=>[[e.ax,e.az],[e.bx,e.bz]]),...e.pylons.map(e=>[e.x,e.z]),...e.straws.map(e=>[e.x,e.z])],o=-1e9;for(let e of[1,-1,1.35,-1.35,.7,-.7,1.8,-1.8])for(let n of[92,112]){let s=t+Math.cos(i+e)*n,c=r+Math.sin(i+e)*n,l=c0(z(s,-780,780),z(c,-380,380))[1],u=40;for(let[e,i]of a){let a=z(((e-s)*(t-s)+(i-c)*(r-c))/(n*n),0,.8);u=Math.min(u,Math.hypot(s+(t-s)*a-e,c+(r-c)*a-i)/(.35+a))}let d=Math.min(u,34)-(Math.abs(l)>150?60:0)-Math.abs(Math.abs(e)-1)*6-(n>100?2:0)-(Math.abs(l-30)<6?8:0);d>o&&(o=d,l8.at={x:s,z:c})}}let r=l8.at,i=U(r.x,r.z),a=t.pelvis,o=12+14*z((n.th||0)/1.43);return[new I(r.x,i+(r.man?1.95:2.6),r.z),new I(a.x+n.dx*o,i+Math.max(14,(a.y-i)*.74),a.z+n.dz*o),r.man?64:60]},u8=e=>{let t=e.mech.fall,n=t.ox+t.dx*45,r=t.oz+t.dz*45,i=[...e.ropes.flatMap(e=>[[e.ax,e.az],[e.bx,e.bz]]),...e.pylons.map(e=>[e.x,e.z]),...e.straws.map(e=>[e.x,e.z])],a=Math.atan2(t.dz,t.dx),o=-1e9,s=null;for(let e of[-1,1])for(let t of[1.57,1.3,1.84,1.05])for(let c of[58,66,74]){let l=a+e*t,u=n+Math.cos(l)*c,d=r+Math.sin(l)*c,f=rv(u,d),p=n+Math.cos(l)*(c+16),m=r+Math.sin(l)*(c+16);if(Math.abs(p)>770||Math.abs(c0(p,m)[1])>215)continue;let h=40;for(let[e,t]of i)for(let i of[0,.25,.5,.8])h=Math.min(h,Math.hypot(p+(n-p)*i-e,m+(r-m)*i-t));let g=(f.kind===`paddy`?30:0)+(rv(p,m).kind===`paddy`?8:0)+Math.min(h,16)*1.5-Math.abs(t-1.57)*10-Math.abs(c-62)*.2+Math.cos(l)*-6;g>o&&(o=g,s={x:u,z:d,X:n,Z:r,dx:Math.cos(l+1.57),dz:Math.sin(l+1.57),ax:Math.cos(l),az:Math.sin(l)})}return s},d8=e=>{let t=e.plant,n=e.farmer,r=e.phaseT-t.t,i=V(0,40,r),a=V(0,8,r)*.3+i*.7,o=5.4+20*a,s=1.75+5.4*i*i+.7*a,c=(1.9+4.5*a)*(f8.tall?.45:1),l=B(n.x,t.x,.35),u=B(n.z,t.z,.35),d=l+t.ax*o+t.dx*c,f=u+t.az*o+t.dz*c;return[new I(d,Math.max(U(d,f),U(t.x,t.z))+s,f),new I(t.X+t.dx*2,U(t.X,t.Z)+15-5*i,t.Z+t.dz*2),52]},f8=class e{constructor(e){this.cam=e,this.yaw=Math.PI,this.pitch=.02,this.p=new I,this.t=new I,this.init=!1,this.sh=0,this.bird=0,this.look=0,this.fov=58,this.shT=0,this.bx=0,this.bz=0}kick(e,t=1,n=0){this.jv=(this.jv||0)-n*3/(1+(e/70)**1.6),this.sh=Math.min(1.3,this.sh+t/(1+(e/60)**1.5))}update(t,n,r,i,a){let o=n.farmer,s=n.mech,c=this.cam,l=e.tall=c.aspect<.8;r&&(this.yaw=s8(this.yaw+r.dx*.0026),this.pitch=z(this.pitch+r.dy*.002,-.55,.95));let u=s.pelvis.x-o.x,d=s.pelvis.z-o.z,f=Math.hypot(u,d),p=Math.atan2(d,u),m=(r?r.idle:9)>1.6;this.force=Math.max(0,(this.force||0)-t);let h=this.lookKey||this.force>0||0;this.look=H(this.look,+!!h,.22,t),this.bird=H(this.bird,+!!this.birdOn,.32,t);let g=s8(p-(l?0:.12)-this.yaw);if(m||h){let e=h?0:l?.03:.14;Math.abs(g)>e&&(this.yaw=s8(this.yaw+(g-Math.sign(g)*e)*(1-Math.exp(-t/(h?.16:1.5)))));let n=Math.atan2(s.pelvis.y+(l?30:44)-o.y,f),r=this.fov*.00873;this.pitch=H(this.pitch,-z(n+.05-r,.03,Math.max(.1,r-.13)),h?.25:1.2,t)}let _=+(o.state===`ride`),v=V(115,48,f)*(1-this.look),y=5.2+_*2.6+(l?.8:0)-this.look*.6+v*(l?.8:2.1),b=Math.cos(this.yaw),x=Math.sin(this.yaw),S=Math.cos(this.pitch),C=Math.sin(this.pitch),w=(l?.25:1.72+v*.62)+_*.5,T=o.x+-x*w,E=o.z+b*w,D=y;for(let e of n.solids)if(e.r>=.6){let t=e.x-o.x,n=e.z-o.z;if(Math.abs(t)>14||Math.abs(n)>14)continue;let r=T-b*y-o.x,i=E-x*y-o.z,a=Math.hypot(r,i),s=(t*r+n*i)/a;s>.6&&s<a+e.r&&Math.abs(t*i-n*r)/a<e.r+.3&&(D=Math.min(D,Math.max(2.2,(s-e.r-.3)/a*y)))}this.cd=this.init?H(this.cd,D,D<this.cd?.1:.5,t):D;let O=this.cd,ee=w*B(.35,1,z((O-2.2)/(y-2.2))),k=o.x-x*ee,te=o.z+b*ee;{let e=rv(k-b*O,te-x*O);this.hr=H(this.hr||0,e.kind===`paddy`?.42:0,.35,t)}let ne=new I(k-b*S*O,o.y+1.38-.36*v*(1-this.hr/.42)+this.hr+_*.75+Math.max(-.2,C*O),te-x*S*O),re=U(ne.x,ne.z)+.55;ne.y<re&&(ne.y=re);let A=new I(ne.x+b*S*17,ne.y-C*17,ne.z+x*S*17);if(this.bird>.002){let e=V(0,1,this.bird),t=B(o.x,n.cl.b.x,.35)+this.bx,r=this.bz,i=new I(t+150,u0(t,0)+190,r+8),a=new I(t-62,u0(t,0),r);ne.lerp(i,e),A.lerp(a,e)}if(!this.init||t===0)this.p.copy(ne),this.t.copy(A),this.init=!0;else{let e=1-Math.exp(-t/.055);this.v=this.v||new I,this.p.lerp(ne,e),this.t.lerp(A,1-Math.exp(-t/.04))}if(a>0){let e=V(0,1,a),t=l0(o.farStart??-470,12),n=new I(t[0]+6,U(...t)+.62,t[1]+2),r=new I(t[0]-40,U(...t)+6,t[1]-3);c.position.lerpVectors(this.p,n,e),this.t2=this.t.clone().lerp(r,e)}else c.position.copy(this.p),this.t2=this.t;this.sh*=Math.exp(-t*1.9),this.shT+=t;let ie=this.sh*this.sh*.42+this.sh*.05,ae=this.shT;this.jv=(this.jv||0)+(-(this.jy||0)*90-(this.jv||0)*9)*t,this.jy=(this.jy||0)+this.jv*t,c.position.y+=this.jy+(Math.sin(ae*31)+Math.sin(ae*47+1)*.6)*ie*.22,c.position.x+=Math.sin(ae*26+2)*ie*.1,c.lookAt(this.t2),c.rotateZ((Math.sin(ae*23)+Math.sin(ae*37))*ie*.01);let j=V(120,40,f),M=B((l?72:60)+15*j,B(l?60:46,74,j),this.look)+o.speed*.28;if(this.fov=H(this.fov,B(M,52,this.bird),.15,t),Math.abs(c.fov-this.fov)>.01&&(c.fov=this.fov,c.updateProjectionMatrix()),this.cine){let e=this.cine(n),t=c.position.clone().sub(this.p);c.position.copy(e[0]).addScaledVector(t,a>0?0:1),c.lookAt(e[1]),c.fov=e[2]*(l?1.2:1),this.fov=60,c.updateProjectionMatrix()}}},Z=(...e)=>new I(...e),p8=(e,t)=>U(e,t),m8=(e,t,n)=>{let[r,i]=l0(e,t);return Z(r,p8(r,i)+n,i)},h8=(e=4.7,t=1.95,n=1,r=26,i=60)=>a=>{let o=a.farmer,s=a.mech,c=Math.atan2(s.pelvis.z-o.z,s.pelvis.x-o.x),l=Math.cos(c),u=Math.sin(c);return[Z(o.x-l*e-u*n,Math.max(o.y+t,p8(o.x-l*e-u*n,o.z-u*e+l*n)+.5),o.z-u*e+l*n),Z(s.pelvis.x,o.y+r,s.pelvis.z),i]},g8=(e,t,n,r,i,a=0)=>o=>{let s=o.mech,c=Math.cos(s.yaw),l=Math.sin(s.yaw),u=s.pelvis,d=u.x+c*e-l*t,f=u.z+l*e+c*t;return[Z(d,Math.max(p8(d,f)+1.2,u.y+n),f),Z(u.x+c*a,u.y+r,u.z+l*a),i]},_8=e=>{let t=e.farmer,n=e.mech,r=Math.atan2(n.pelvis.z-t.z,n.pelvis.x-t.x),i=Math.cos(r),a=Math.sin(r),o=t.x-i*6.2-a*1.7,s=t.z-a*6.2+i*1.7;return[Z(o,Math.max(t.y+1.75,p8(o,s)+.5),s),Z(n.pelvis.x,t.y+33,n.pelvis.z),56]},v8={open:{w:{sim:1},intro:1,cam:e=>{let t=l0(-470,12);return[Z(t[0]+6,p8(...t)+.75,t[1]+2),Z(t[0]-60,p8(...t)+13,t[1]-8),52]}},behind:{w:{mx:-575,fx:-455,fv:25,seasons:[1,0],bx:-505,sim:2.6},cam:h8()},play:{w:{mx:-420,fx:-290,fv:25,seasons:[1,3],bx:-340,ba:0,sim:2},cam:h8()},mech:{w:{mx:-480,fx:-395,seasons:[2,0],bx:-300,sim:3.2},cam:g8(92,66,-46,-4,50)},mechb:{w:{mx:-480,fx:-395,seasons:[2,0],bx:-300,sim:3.2},cam:g8(-74,-58,-30,0,50)},belly:{w:{mx:-480,fx:-395,seasons:[1,1],bx:-900,sim:4.4},cam:g8(24,26,-49,2,74)},detail:{w:{mx:-480,fx:-395,seasons:[2,0],bx:-300,sim:3.2},cam:g8(27,24,13,6,46,2)},paddy:{w:{mx:-470,fx:-300,seasons:[0,0],bx:-900,sim:3},cam:e=>[m8(-352,-4,1.05),Z(e.mech.pelvis.x,32,e.mech.pelvis.z+4),50]},rice:{w:{mx:-480,fx:-330,seasons:[2,2],bx:-900,sim:1},cam:()=>[m8(-318,8,1.35),m8(-326,5,.55),42]},sumwin:{w:{mx:-352,fx:-240,fv:25,seasons:[1,3],bx:-296,bz:5,ba:-1.35,sim:2.6},cam:_8},crossw:{w:{mx:-330,fx:-262,fv:25,seasons:[1,3],bx:-285,sim:2.6},cam:e=>[m8(-238,46,3.2),Z(-318,36,-4),62]},spraut:{w:{mx:-352,fx:-240,fv:25,seasons:[2,0],bx:-296,bz:2,ba:-1.38,sim:2.6},cam:_8},splitw:{w:{mx:-352,fx:-240,fv:25,seasons:[1,3],bx:-296,bz:-4,ba:-1.45,sim:2.6},cam:_8},splita:{w:{mx:-352,fx:-240,fv:25,seasons:[2,0],bx:-296,bz:-4,ba:-1.45,sim:2.6},cam:_8},crossa:{w:{mx:-330,fx:-262,fv:25,seasons:[0,2],bx:-285,sim:2.6},cam:e=>[m8(-238,46,3.2),Z(-318,36,-4),62]},turnw:{w:{mx:-420,fx:-290,fv:25,seasons:[1,0],bx:-300,ba:0,sim:2},do:e=>e.setSeason(1,3),cam:()=>[m8(-330,60,34),m8(-90,-10,8),58]},turna:{w:{mx:-330,fx:-230,fv:25,seasons:[1,3],bx:-190,ba:0,sim:2},do:e=>e.setSeason(0,2),cam:()=>[m8(-170,70,30),m8(-420,-10,14),58]},sweepi:{w:{mx:-520,fx:-250,seasons:[1,3],bx:-190,sim:.5},do:e=>e.dragTo(-420,0),cam:()=>[m8(-240,9,1.5),m8(-262,3,.2),55]},sweepa:{w:{mx:-520,fx:-250,seasons:[0,2],bx:-190,sim:.5},do:e=>e.dragTo(-420,0),cam:()=>[m8(-240,9,1.5),m8(-262,3,.2),55]},sweepm:{w:{mx:-520,fx:-250,seasons:[3,0],bx:-190,sim:.5},do:e=>e.dragTo(-420,0),cam:()=>[m8(-240,9,1.5),m8(-262,3,.2),55]},spring:{w:{mx:-300,seasons:[0,0],bx:-900,sim:2},cam:()=>[m8(-196,22,2.6),m8(-300,-8,16),58]},summer:{w:{mx:-300,seasons:[1,1],bx:-900,sim:2},cam:()=>[m8(-196,22,2.6),m8(-300,-8,16),58]},autumn:{w:{mx:-300,seasons:[2,2],bx:-900,sim:2},cam:()=>[m8(-196,22,2.6),m8(-300,-8,16),58]},winter:{w:{mx:-300,seasons:[3,3],bx:-900,sim:2},cam:()=>[m8(-196,22,2.6),m8(-300,-8,16),58]},house:{w:{mx:-700,fx:-455,seasons:[2,1],bx:-600,sim:1},cam:()=>{let e=g0[0],t=l0((e.u0+e.u1)/2-5,e.v0-14);return[Z(t[0],e.level+4.2,t[1]),Z(t[0]+6,e.level+3,t[1]+40),54]}},source:{w:{mx:480,fx:600,seasons:[1,0],bx:520,sim:1},cam:()=>[m8(672,28,5),m8(752,-14,6),56]},weir:{w:{mx:480,fx:600,seasons:[1,0],bx:520,sim:1},cam:()=>[m8(738,21,4.6),m8(772,-4,1.6),58]},typhoon:{w:{mx:-330,fx:-262,fv:25,seasons:[1,3],bx:-215,over:[1,0],sim:6},cam:h8(5.2,1.8,1.3,30,58)},farmer:{w:{mx:-560,fx:-455,seasons:[0,0],bx:-900,sim:1.5},cam:e=>{let t=e.farmer;return[Z(t.x-1.9,t.y+1.25,t.z-1.3),Z(t.x,t.y+.92,t.z),44]}},run:{w:{mx:-620,fx:-405,seasons:[0,0],bx:-900,sim:1.6,input:{mx:-1,run:!0}},cam:e=>{let t=e.farmer;return[Z(t.x-1,t.y+1.1,t.z-3.2),Z(t.x,t.y+.85,t.z),40]}},face:{w:{mx:-560,fx:-455,seasons:[0,0],bx:-900,sim:1.5},cam:e=>{let t=e.farmer,n=Math.cos(t.yaw+.5),r=Math.sin(t.yaw+.5);return[Z(t.x+n*1.05,t.y+1.5,t.z+r*1.05),Z(t.x,t.y+1.36,t.z),34]}},ride:{w:{mx:-560,fx:-455,seasons:[0,0],bx:-900,sim:2.4,ride:1,input:{mx:-1,mz:.12}},cam:e=>{let t=e.cart,n=Math.cos(t.yaw),r=Math.sin(t.yaw);return[Z(t.x+n*3.1-r*-2.6,t.y+1.75,t.z+r*3.1+n*-2.6),Z(t.x+n*.1,t.y+.82,t.z+r*.1),42]}},wade:{w:{mx:-560,fx:-455,fv:10,seasons:[0,0],bx:-900,sim:1.6,input:{mx:-1}},cam:e=>{let t=e.farmer;return[Z(t.x-2.3,t.y+1.15,t.z-2.1),Z(t.x,t.y+.75,t.z),42]}},slip:{w:{mx:-560,fx:-455,fv:10,seasons:[3,3],bx:-900,sim:1.2,input:{mx:-1,run:!0}},cam:e=>{let t=e.farmer;return[Z(t.x-2.6,t.y+1.15,t.z-2.6),Z(t.x,t.y+.6,t.z),46]}},straw:{w:{mx:-560,fx:-390,seasons:[2,2],bx:-900,sim:1.2},cam:e=>{let t=e.straws[0],n=U(t.x,t.z);return[Z(t.x+2.9,n+1.45,t.z-2.5),Z(t.x,n+1.05,t.z),46]}},strawb:{w:{mx:-560,fx:-384,seasons:[3,3],bx:-900,sim:6},cam:e=>{let t=e.straws[0],n=U(t.x,t.z);return[Z(t.x-3.1,n+1.5,t.z-2.4),Z(t.x,n+1.05,t.z),46]}},gate:{w:{mx:-560,seasons:[0,0],bx:-900,atGate:1,sim:.7,input:{act:!0}},cam:e=>{let t=e.farmer;return[Z(t.x-2,t.y+1.45,t.z-1.6),Z(t.x+.1,t.y+.95,t.z+.3),46]}},tumble:{w:{mx:-560,fx:-455,seasons:[0,0],bx:-900,sim:1,input:{mx:-1,run:!0}},do:e=>{e.input.mx=0,e.farmer.knock(-3.2,.4,2,`slip`)},cam:e=>{let t=e.farmer;return[Z(t.x-1.6,t.y+1.2,t.z-2.9),Z(t.x,t.y+.55,t.z),46]}},step:{w:{mx:-470,fx:-300,seasons:[1,1],bx:-900,sim:4.2},cam:e=>{let t=e.mech,n=v8.step.at||={x:t.target.x,z:t.target.z};return[Z(n.x+44,p8(n.x+44,n.z+17)+2.1,n.z+17),Z(n.x,p8(n.x,n.z)+7,n.z),52]}},liftw:{w:{mx:-470,fx:-300,seasons:[0,0],bx:-900,sim:6.6},cam:e=>{let t=e.mech,n=t.feet[t.sw],r=v8.liftw.at||={x:n.x,z:n.z,s:t.sw?27:-27},i=r.x+9,a=r.z+r.s;return[Z(i,p8(i,a)+1.9,a),Z(r.x+4,p8(r.x,r.z)+5,r.z),60]}},eye:{w:{mx:-470,fx:-392,fv:25,seasons:[0,0],bx:-900,sim:4.2},cam:h8(4.7,1.95,1,22,62)},slap:{w:{mx:-470,fx:-392,fv:25,seasons:[0,0],bx:-900,sim:6.35},cam:h8(4.7,1.95,1,22,62)},probes:{w:{mx:-420,fx:-260,seasons:[0,0],bx:-900,sim:1},cam:e=>[Z(-405,p8(-405,128)+9,128),Z(-405,50,0),50]},stepi:{w:{mx:-470,fx:-300,seasons:[3,3],bx:-900,sim:4.2},cam:e=>v8.stepw.cam(e)},stepd:{w:{mx:-470,fx:-300,seasons:[2,2],bx:-900,sim:4.2},cam:e=>v8.stepw.cam(e)},printi:{w:{mx:-470,fx:-300,seasons:[3,3],bx:-900,sim:15},cam:e=>v8.print.cam(e)},gait:{w:{mx:-372,fx:-220,seasons:[0,0],bx:-900,sim:6},cam:e=>[Z(-322,p8(-322,128)+9,128),Z(-322,50,0),50]},stuck:{w:{mx:-470,fx:-300,seasons:[1,1],bx:-900,sim:1.2},init:e=>{e.cl.water.fill(.27),e.cl.moist.fill(1.4)},cam:e=>{let t=e.mech,n=t.feet[t.sw],r=v8.stuck.at||={x:n.x,z:n.z,s:t.sw?1:-1},i=r.x+24,a=r.z+r.s*22;return[Z(i,p8(i,a)+2.4,a),Z(r.x+1,p8(r.x,r.z)+4,r.z),54]}},ripple:{w:{mx:-470,fx:-300,seasons:[0,0],bx:-900,sim:6.4},cam:e=>{let t=e.mech,n=t.feet[t.st],r=v8.ripple.at||={x:n.x,z:n.z},i=r.x+34,a=r.z-16;return[Z(i,p8(i,a)+2.6,a),Z(r.x+14,p8(r.x,r.z)-1.5,r.z-5),60]}},print:{w:{mx:-470,fx:-300,seasons:[0,0],bx:-900,sim:15},cam:e=>{let t=e.prints[Math.max(0,e.prints.length-4)],n=t.side?1:-1,r=t.x+13,i=t.z+n*11;return[Z(r,p8(r,i)+4.2,i),Z(t.x-1,p8(t.x,t.z)-.8,t.z-n),58]}},stepw:{w:{mx:-470,fx:-300,seasons:[0,0],bx:-900,sim:4.2},cam:e=>{let t=e.mech,n=v8.stepw.at||={x:t.target.x,z:t.target.z},r=n.x+30,i=n.z-24;return[Z(r,p8(r,i)+1.8,i),Z(n.x+2,p8(n.x,n.z)+5,n.z),56]}},stumble:{w:{mx:-480,fx:-376,fv:25,seasons:[1,1],bx:-900,sim:3},do:e=>e.mech.push(`mud`,2,-14),cam:e=>[m8(-392,25,1.9),Z(e.mech.com.x,38,e.mech.com.z),66]},ear:{w:{mx:-480,fx:-330,seasons:[2,2],bx:-900,sim:1},cam:()=>[m8(-318,7.6,1.15),m8(-322,6.4,.72),38]},shore:{w:{mx:-480,fx:-330,seasons:[0,0],bx:-900,sim:1},cam:()=>{let e=v0(b0(6),x0(b0(6),-330));return[m8(e+2.2,7.4,1.25),m8(e-1.6,4.4,.05),46]}},stub:{w:{mx:-480,fx:-330,seasons:[3,3],bx:-900,sim:1},cam:()=>[m8(-318,8,1.35),m8(-326,5,.1),46]},park:{w:{mx:20,fx:-300,seasons:[0,0],bx:-900,sim:2},init:e=>{let t=m8(-222,24.4,0);e.farmer.x=t.x,e.farmer.z=t.z,e.farmer.yaw=0},cam:h8(5.2,1.95,1.3,20,60)},flood:{w:{mx:-552,fx:-523,fv:21.2,seasons:[1,1],bx:-700,over:[1,1],sim:7},init:e=>{e.cl.water.fill(.42)},cam:h8(5.6,1.9,1.6,4,66)},windw:{w:{mx:-520,fx:-300,seasons:[1,1],bx:-900,sim:4},cam:()=>[m8(-290,32,9),m8(-420,-8,2),52]},gear:{w:{mx:-480,fx:-376,fv:25,seasons:[1,1],bx:-900,sim:3},init:e=>{for(let t of[`mud`,`lock`,`vine`,`wind`,`smoke`,`bolt`])e.mech.learned[t]=!0},cam:e=>[m8(-392,25,1.9),Z(e.mech.com.x,38,e.mech.com.z),66]},gearf:{w:{mx:-470,fx:-300,seasons:[3,3],bx:-900,sim:1.6},init:e=>{for(let t of[`mud`,`lock`,`vine`])e.mech.learned[t]=!0},cam:e=>{let t=e.mech,n=t.feet[t.st],r=n.x+30,i=n.z+20;return[Z(r,p8(r,i)+2.2,i),Z(n.x,p8(n.x,n.z)+9,n.z),58]}},probe:{w:{mx:-475,fx:-376,fv:25,seasons:[1,0],bx:-900,sim:14},cam:e=>[m8(-405,24.6,1.9),Z(e.mech.com.x,30,e.mech.com.z),68]},lost:{w:{mx:676,fx:560,fv:25,seasons:[1,0],bx:500,sim:12},cam:e=>c8(e)},fallfar:{w:{mx:-480,fx:-200,fv:25,seasons:[1,2],bx:-430,sim:3,after:7.6},do:e=>{l8.at=null,e.mech.strikes=2,e.mech.push(`vine`,14,-5)},cam:e=>e.mech.mode===`fall`?l8(e):v8.fall.cam(e)},fall:{w:{mx:-480,fx:-376,fv:25,seasons:[1,2],bx:-430,sim:3},do:e=>{e.mech.strikes=2,e.mech.push(`vine`,14,-5)},cam:e=>[m8(-372,26,1.9),Z(e.mech.com.x+14,32,e.mech.com.z),70]},crash:{w:{mx:-480,fx:-376,fv:25,seasons:[1,2],bx:-430,sim:3,after:8.8},do:e=>{e.mech.strikes=2,e.mech.push(`vine`,14,-5)},cam:e=>[m8(-372,26,1.9),Z(e.mech.com.x+14,32,e.mech.com.z),70]},ending:{w:{mx:-480,fx:-376,fv:25,seasons:[1,0],bx:-430,sim:3,after:25},do:e=>{e.mech.strikes=2,e.mech.push(`vine`,14,-5)},cam:e=>e.plant?d8(e):[m8(-372,26,1.9),Z(e.mech.com.x+14,32,e.mech.com.z),70]},surge:{w:{mx:-480,fx:-400,fv:75,seasons:[1,0],bx:-420,sim:3,after:8.9},do:e=>{l8.at=null,e.mech.strikes=2,e.mech.push(`vine`,14,-5)},cam:e=>e.mech.mode===`fall`?l8(e):v8.fall.cam(e)},crashw:{w:{mx:-480,fx:-376,fv:25,seasons:[1,0],bx:-430,sim:3,after:8.8},do:e=>{e.mech.strikes=2,e.mech.push(`vine`,14,-5)},cam:e=>[m8(-372,26,1.9),Z(e.mech.com.x+14,32,e.mech.com.z),70]},bird:{w:{mx:-330,fx:-262,fv:25,seasons:[1,3],bx:-285,sim:3},cam:()=>[Z(-120,205,12),Z(-345,10,0),52]}},y8=78,b8=384,x8=class{constructor(e){this.scene=e,this.on=!1,this.t=0;let t=mb(`reed`,`fst=2.; c=(vec3(.13,.22,.05)*lw.x+vec3(.075,.17,.035)*lw.y+vec3(.40,.29,.12)*lw.z+vec3(.27,.22,.14)*lw.w)*(.65+.6*r);`),n=mb(`drape`,`if(r<-.5) c=vec3(.10,.11,.05); else c=(vec3(.10,.19,.04)*lw.x+vec3(.05,.13,.03)*lw.y+vec3(.26,.13,.04)*lw.z+vec3(.15,.12,.08)*lw.w)*(.6+.7*r);`),r=mb(`sapling`,`if(r<-.5) c=vec3(.11,.10,.09); else { c=forestTone(lw,vWP.xz*1.7+r*9.)*(.8+.7*r); if(lw.w>.3&&r<lw.w*.55&&vLf.w>.5) discard; }`);this.kinds=[[function(e){let t=x1(e),n=new hb;for(let e=0;e<30;e++){let e=t()*6.28,r=t()*.22,i=new I(Math.cos(e)*r,-.08,Math.sin(e)*r),a=.2+t()*.55;n.blade(i,new I(Math.cos(e)*a,1,Math.sin(e)*a).normalize(),.8+t()*1,.022+t()*.014,.2+t()*.55,t,.5,.55+.45*t(),3)}return n.build()}(3),t,640],[function(e){let t=x1(e),n=new hb;for(let e=0;e<6;e++){let r=(t()-.5)*1.6,i=(t()-.5)*.5,a=.45+t()*.55,o=new I(r,.1,i);for(let s=1;s<=5;s++){let c=new I(r+Math.sin(s*1.3+e)*.1,.1-a*s/5,i+Math.cos(s*1.7+e)*.06);n.tube(o,c,.012,.01,s*.05,s*.06,-3,3);for(let e=0;e<7;e++){let e=o.clone().lerp(c,t()),r=t()*6.28;n.blade(e,new I(Math.cos(r),-.35-t()*.5,Math.sin(r)).normalize(),.1+t()*.1,.035,.3,t,s*.06,.5+.5*t(),1)}o=c}}return n.build()}(5),n,200],[tb(new hb,33),r,16]].map(([t,n,r])=>{let i=new ac(t,n,r);return i.castShadow=i.receiveShadow=!0,i.layers.enable(1),i.frustumCulled=!1,i.visible=!1,i.count=0,e.add(i),{im:i,max:r,l:[]}}),this.hm=new eu({side:2,vertexShader:`varying vec3 p; void main(){ vec4 w=modelMatrix*vec4(position,1.); p=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`precision highp float; varying vec3 p; void main(){ vec3 n=normalize(cross(dFdx(p),dFdy(p))); gl_FragColor=vec4(p.y,abs(n.y),0.,1.); }`})}stop(){this.on=!1,G.uMoss.value=0;for(let e of this.kinds)e.im.visible=!1,e.l=[]}scan(e,t,n,r){let i=new or(b8,b8,{type:h,minFilter:bu,magFilter:bu}),a=new pd(-78,y8,y8,-78,1,700);a.position.set(n,400,r),a.up.set(0,0,-1),a.lookAt(n,0,r),a.updateMatrixWorld(),t.g.updateMatrixWorld(!0);let o=[];t.g.traverse(e=>{e.isMesh&&(o.push([e,e.material]),e.material=this.hm)});let s=e.getClearColor(new yi),c=e.getClearAlpha(),l=e.shadowMap.autoUpdate,u=e.getRenderTarget();e.shadowMap.autoUpdate=!1,e.setClearColor(0,0),e.setRenderTarget(i),e.clear(),e.render(t.g,a);let d=new Float32Array(b8*b8*4);e.readRenderTargetPixels(i,0,0,b8,b8,d),e.setRenderTarget(u),e.setClearColor(s,c),e.shadowMap.autoUpdate=l;for(let[e,t]of o)e.material=t;return i.dispose(),d}start(e,t,n){this.stop();let r=n.mech.fall,i=r.ox+r.dx*45,a=r.oz+r.dz*45,o=this.scan(e,t,i,a),s=x1(41),c=156/b8,l=(e,t)=>{let n=(t*b8+e)*4;return e<0||t<0||e>=b8||t>=b8||!o[n+3]?-999:o[n]},u=[];for(let e=0;e<6e4;e++){let t=s()*b8|0,n=s()*b8|0,r=l(t,n);if(r<-900)continue;let d=i+(t+.5)*c-y8,f=a-((n+.5)*c-y8),p=U(d,f),m=r-p,h=o[(n*b8+t)*4+1];if(m<1.2)continue;let g=r,_=0;for(let[e,r]of[[3,0],[-3,0],[0,3],[0,-3]]){let i=Math.max(l(t+e,n+r),p);i<g&&(g=i,_=Math.atan2(-r,e))}let v=Math.max(Math.abs(l(t+1,n)-r),Math.abs(l(t,n+1)-r))<.7,[y,b,x]=this.kinds;if(r-g>4&&b.l.length<b.max?b.l.push([d,r,f,-_+Math.PI/2,Math.min(9,(r-g)*(.35+s()*.5)),3+s()*15]):v&&h>.42&&(x.l.length<x.max&&s()<.02&&m>4?x.l.push([d,r-.1,f,s()*6.28,.45+s()*.75,6+s()*12]):y.l.length<y.max&&y.l.push([d,r-.05,f,s()*6.28,.55+s()*s()*1.5,1.5+s()*13])),v&&h>.5&&m>4&&u.push([d,r,f]),y.l.length>=y.max&&b.l.length>=b.max&&e>3e4)break}let[d,,f]=this.kinds,p=n.plant,m=p.x+p.ax*12,h=p.z+p.az*12,g=U(m,h)+3,_=e=>{for(let t=.3;t<1;t+=.006){let n=m+(e[0]-m)*t,r=h+(e[2]-h)*t;if(Math.hypot(e[0]-n,e[2]-r)<.5)break;if(l((n-i+y8)/c|0,(y8-r+a)/c|0)>g+(e[1]+.45-g)*t)return!1}return f.l.every(t=>Math.hypot(t[0]-e[0],t[2]-e[2])>1+t[4]*2.6)};this.perch=[];for(let e of u){if(this.perch.length>=24)break;let t=1.3+s()*s()*9;this.perch.every(n=>Math.hypot(n[0]-e[0],n[2]-e[2])>t)&&_(e)&&this.perch.push(e)}d.l=d.l.filter(e=>this.perch.every(t=>Math.hypot(e[0]-t[0],e[2]-t[2])>1.3)),this.t=0,this.on=!0;for(let e of this.kinds)e.im.count=e.l.length,e.im.visible=!0;this.pose()}pose(){let e=this.M||=new lr,t=new pn,n=new I(0,1,0),r=new I,i=new I;this.kinds.forEach((a,o)=>{a.l.forEach((s,c)=>{let l=V(0,o===2?9:5,this.t-s[5])+1e-4;r.set(s[0],s[1],s[2]),o===1?i.set(1.1*Math.min(1,l*2),s[4]*l,1.1*Math.min(1,l*2)):i.set(s[4]*l,s[4]*l*(.85+c%7*.3/6),s[4]*l),a.im.setMatrixAt(c,e.compose(r,t.setFromAxisAngle(n,s[3]),i))}),a.im.instanceMatrix.needsUpdate=!0})}update(e){!this.on||e<=0||(this.t+=e,G.uMoss.value=z(this.t/24),this.t<30&&this.pose())}},S8=1100,C8=30,w8=class{constructor(e){let t=new vo,n=[],r=[];for(let e=0;e<=S8;e++)for(let t=0;t<=C8;t++)n.push(e/S8,t/C8,0);for(let e=0;e<S8;e++)for(let t=0;t<C8;t++){let n=e*31+t;r.push(n,n+C8+1,n+1,n+1,n+C8+1,n+C8+2)}t.setAttribute(`position`,new L(n,3)),t.setIndex(r),this.u={uO:{value:new ir},uD:{value:new ir(1,0,1,0)}},this.on=!1,this.m=new xs(t,new eu({side:2,transparent:!0,depthWrite:!0,uniforms:Object.assign(this.u,G),vertexShader:`varying vec3 vP,vNn; varying vec4 vS; uniform vec4 uO,uD; ${yy}
const float LA=${82 .toFixed(1)};
vec4 wv(float u,float v,out vec4 o){ float t=uO.w; vec2 d=uD.xy,s=vec2(-d.y,d.x),A=uO.xz+d*${6 .toFixed(1)},B=uO.xz+d*${88 .toFixed(1)}; vec2 b,n; float q,m;
 if(u<.32){ q=u/.32; b=mix(A,B,q); n=s; m=q*LA; } else if(u<.5){ q=(u-.32)/.18*3.14159; b=B; n=s*cos(q)+d*sin(q); m=LA+q*30.; } else if(u<.82){ q=(u-.5)/.32; b=mix(B,A,q); n=-s; m=LA+94.25+q*LA; } else { q=(u-.82)/.18*3.14159; b=A; n=-s*cos(q)-d*sin(q); m=2.*LA+94.25+q*30.; }
 float R0=2.*LA+188.5,fd=smoothstep(R0-14.,R0,m); float al=m; // 沿著浪走的公尺數；最後一小段接回起點
 #define N1(f,o) mix(n2(vec2(al*f,o)),n2(vec2((al-R0)*f,o)),fd)
 float c1=N1(.050,3.+uD.w),c2=N1(.135,9.+uD.w+t*.12),c3=N1(.42,t*.6+uD.w)+(N1(.95,t*1.1+uD.w)-.5)*.6; float fw=.72+.34*dot(n,d),T=max(0.,t-(1.-c1)*.18);
 float H=10.5*pow(min(1.,T/.55),1.4)*exp(-T*.33)*(.30+.70*uD.z)*(.46+.66*c1+.34*c2+.20*c3)*fw,D=7.+${32 .toFixed(1)}*(1.-exp(-${_1}*T))/${_1}*(.86+.26*c1);
 // 剖面：長長的後坡、浪頭、往前捲的水舌、內凹的前面
 float cu=smoothstep(.2,1.2,T)*(1.-smoothstep(3.2,6.,T))*(.55+.75*c2); float a,h; if(v<.62){ float k=v/.62; a=mix(-3.4,-.35,k); h=k*k*(3.-2.*k)*.98; } else if(v<.76){ float k=(v-.62)/.14; a=mix(-.35,.10+.50*cu,k); h=.98+.05*sin(k*3.14)-.20*k*k*cu; } else { float k=(v-.76)/.24; a=mix(.10+.50*cu,.62,k)-sin(k*3.14159)*.62*cu; h=mix(1.-.22*cu,0.,k*(2.-k)*.5+k*k*.5); }
 vec2 p=b+n*(D+a*max(H,.6)); float w0=min(v*8.,(1.-v)*12.); o=vec4(al,v,H,T); return vec4(p.x,-.35*(1.-clamp(w0,0.,1.))+h*H+(n2(p*.55+t)-.5)*.14*H*(1.-h*.5),p.y,D); }
void main(){ float t=uO.w,u=position.x,v=position.y; if(t<=0.||t>11.) { gl_Position=vec4(2.,2.,2.,1.); return; } vec4 o,oo; vec3 p=wv(u,v,o).xyz; float eu=.0016,ev=.022; vec3 pu=wv(fract(u+eu),v,oo).xyz-wv(fract(u-eu+1.),v,oo).xyz,pv=wv(u,min(1.,v+ev),oo).xyz-wv(u,max(0.,v-ev),oo).xyz; vNn=normalize(cross(pu,pv)+vec3(0.,1e-5,0.)); vS=o; p.y+=groundH(p.xz); vP=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`precision highp float; varying vec3 vP,vNn; varying vec4 vS; uniform vec4 uO,uD; ${yy}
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
 gl_FragColor=vec4(c,al0); }`})),this.m.frustumCulled=!1,this.m.renderOrder=4,this.m.visible=!1,this.m.layers.enable(1),e.add(this.m)}start(e,t,n){this.t0=e,this.on=!0,this.wet=n,this.ox=t.ox,this.oz=t.oz,this.dx=t.dx,this.dz=t.dz,this.u.uO.value.set(t.ox,0,t.oz,0),this.u.uD.value.set(t.dx,t.dz,n,t.ox*.13%7),this.m.visible=!0}stop(){this.on=!1,this.m.visible=!1}at(e,t,n){if(!this.on)return 0;let r=n-this.t0,i=z((e-this.ox)*this.dx+(t-this.oz)*this.dz,6,88),a=Math.hypot(e-this.ox-this.dx*i,t-this.oz-this.dz*i),o=y1(r,this.wet),s=a-v1(r),c=s/(s>0?17:6+o*2.2);return r>0&&r<11?o*Math.exp(-c*c):0}update(e,t,n){if(!this.on)return;let r=e-this.t0;if(r>11)return this.stop();if(this.u.uO.value.w=r,t<=0||r<.12||r>7)return;let i=n.R,a=y1(r,this.wet),o=v1(r),s=32*Math.exp(-_1*r),c=Math.min(150,t*60*34*(.35+this.wet));for(let t=0;t<c;t++){let t=i()*6.283,r=6+i()*82,c=i()<.62,l,u,d;if(c){let e=i()<.5?1:-1;l=-this.dz*e,u=this.dx*e,d=r}else l=Math.cos(t),u=Math.sin(t),d=l*this.dx+u*this.dz>0?88:6;let f=this.ox+this.dx*d+l*o,p=this.oz+this.dz*d+u*o,m=U(f,p),h=i(),g=i()<.3+.6*this.wet;if(g&&i()<.4){let t=a*(.55+i()*.5);n.put(e,f+l*t,m+.2,p+u*t,l*s*(1+i()*.4),.8+i()*2.6,u*s*(1+i()*.4),.5+i()*.6,.1+i()*.2,.4+i()*.8,1)}else g?n.put(e,f+(i()-.5)*3,m+a*(.55+.4*h),p+(i()-.5)*3,l*s*(.8+i()*.5)+(i()-.5)*3,1+i()*(2+a*.8),u*s*(.8+i()*.5)+(i()-.5)*3,.7+i()*1,.1+i()*.22,.35+i()*.7,1):n.put(e,f,m+a*.3*h+.5,p,l*s*.9,.5+i()*3,u*s*.9,3+i()*3.5,1.4+i()*1.6,5+i()*7,i()<this.wet?2.3:3)}}},T8=class{constructor(e){this.k=new Set,this.hit=new Set,this.dx=this.dy=this.wheel=0,this.mx=innerWidth/2,this.my=innerHeight/2,this.btn=0,this.mode=matchMedia(`(pointer: coarse)`).matches&&!matchMedia(`(any-pointer: fine)`).matches?`touch`:`kb`,this.stick={x:0,y:0},this.touch={},this.idle=9,this.pad={},addEventListener(`keydown`,e=>{[`Tab`,`Space`,`ArrowUp`,`ArrowDown`].includes(e.code)&&e.preventDefault(),e.repeat||this.hit.add(e.code),this.k.add(e.code),this.mode=`kb`}),addEventListener(`keyup`,e=>this.k.delete(e.code)),addEventListener(`blur`,()=>{this.k.clear(),this.btn=0}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`mousedown`,e=>{this.btn|=1<<e.button,this.hit.add(`Mouse`+e.button),this.mode=`kb`,this.lock()}),addEventListener(`mouseup`,e=>{this.btn&=~(1<<e.button)}),this.el=e,addEventListener(`mousemove`,e=>{e.sourceCapabilities&&e.sourceCapabilities.firesTouchEvents||(this.mx=e.clientX,this.my=e.clientY,(document.pointerLockElement||this.btn)&&(this.dx+=e.movementX,this.dy+=e.movementY,Math.abs(e.movementX)+Math.abs(e.movementY)>1&&(this.idle=0)))}),addEventListener(`wheel`,e=>{this.wheel+=Math.sign(e.deltaY)},{passive:!0});let t=this.touch;e.addEventListener(`touchstart`,e=>{e.preventDefault(),this.mode=`touch`;for(let n of e.changedTouches)n.clientX<innerWidth*.42&&!t.l?t.l={id:n.identifier,x:n.clientX,y:n.clientY,cx:n.clientX,cy:n.clientY}:t.r||={id:n.identifier,x:n.clientX,y:n.clientY}},{passive:!1}),e.addEventListener(`touchmove`,e=>{e.preventDefault();for(let n of e.changedTouches)t.l&&n.identifier===t.l.id&&(t.l.cx=n.clientX,t.l.cy=n.clientY),t.r&&n.identifier===t.r.id&&(this.dx+=(n.clientX-t.r.x)*1.8,this.dy+=(n.clientY-t.r.y)*1.8,t.r.x=n.clientX,t.r.y=n.clientY,this.mx=n.clientX,this.my=n.clientY,this.idle=0)},{passive:!1});let n=e=>{for(let n of e.changedTouches)t.l&&n.identifier===t.l.id&&(t.l=null),t.r&&n.identifier===t.r.id&&(t.r=null)};e.addEventListener(`touchend`,n),e.addEventListener(`touchcancel`,n),this.virt=new Set}lock(){if(!(document.pointerLockElement||!this.el.requestPointerLock||this.noLock||this.mode!==`kb`))try{let e=this.el.requestPointerLock();e&&e.catch&&e.catch(()=>{})}catch{}}unlock(){this.lkT=performance.now(),document.pointerLockElement&&document.exitPointerLock()}rumble(e){if(!(e<.07||this.noRum))try{if(this.mode===`pad`)for(let t of navigator.getGamepads())t&&t.vibrationActuator?.playEffect&&t.vibrationActuator.playEffect(`dual-rumble`,{duration:90+Math.min(1,e)*520,strongMagnitude:Math.min(1,e),weakMagnitude:Math.min(1,e*.45)})?.catch?.(()=>{});else this.mode===`touch`&&e>.22&&navigator.vibrate&&navigator.vibrate(Math.min(160,e*90)|0)}catch{}}down(...e){return e.some(e=>this.k.has(e)||this.virt.has(e))}pressed(...e){return e.some(e=>this.hit.has(e))}poll(e){this.idle+=e;let t=0,n=0;this.down(`KeyD`,`ArrowRight`)&&t++,this.down(`KeyA`,`ArrowLeft`)&&t--,this.down(`KeyW`,`ArrowUp`)&&n++,this.down(`KeyS`,`ArrowDown`)&&n--;let r=Math.hypot(t,n);r>1&&(t/=r,n/=r);let i=this.down(`ShiftLeft`,`ShiftRight`),a=this.touch;if(a.l){let e=(a.l.cx-a.l.x)/55,r=(a.l.cy-a.l.y)/55,o=Math.hypot(e,r),s=o>1?1/o:1;o>.15&&(t=e*s,n=-r*s,i=o>.85)}let o=0,s=0,c=this.down(`KeyR`),l=this.down(`KeyE`),u=!!(this.btn&4)||this.down(`KeyF`),d=+!!this.down(`KeyC`)-!!this.down(`KeyZ`)+this.wheel*0,f=navigator.getGamepads?navigator.getGamepads():[];for(let e of f)if(e&&e.connected&&e.buttons.length>9){let r=e=>Math.abs(e)<.16?0:(e-Math.sign(e)*.16)/.84,a=r(e.axes[0]),f=r(e.axes[1]);(a||f)&&(t=a,n=-f,i=Math.hypot(a,f)>.85,this.mode=`pad`),o=r(e.axes[2]||0),s=r(e.axes[3]||0),(o||s)&&(this.idle=0,this.mode=`pad`);let p=t=>e.buttons[t]&&e.buttons[t].pressed,m=(e,t)=>{p(e)&&!this.pad[e]&&(this.hit.add(t),this.mode=`pad`),this.pad[e]=p(e)};m(0,`Space`),m(12,`Digit1`),m(15,`Digit2`),m(13,`Digit3`),m(14,`Digit4`),m(8,`Tab`),m(9,`Escape`),m(3,`Enter`),m(1,`PadB`),p(0)&&!this.pa&&this.hit.add(`PadA`),this.pa=p(0);{let e=p(12)||f<-.6?-1:p(13)||f>.6?1:p(14)||a<-.6?-1:p(15)||a>.6?1:0;e&&!this.ph&&this.hit.add(e<0?`PadU`:`PadD`),this.ph=e}l||=p(2),c||=e.buttons[7]?.value>.4,u||=e.buttons[6]?.value>.4,p(11)?this.virt.add(`KeyV`):this.virt.delete(`KeyV`),d+=+!!p(5)-!!p(4)}return this.st={x:t,y:n,run:i,act:l,over:c,drag:u,rot:d,wheel:this.wheel,dx:this.dx+o*900*e,dy:this.dy+s*620*e},this.dx=this.dy=this.wheel=0,this.st}flush(){this.hit.clear()}},E8=[`#a9c95a`,`#2f9e7a`,`#dca33a`,`#bcd8ee`],ex=[`春`,`夏`,`秋`,`冬`],tx=[[7,4.5],[7,-4.5],[-7,-4.5],[-7,4.5]],nx={mud:`泥`,lock:`凍`,slip:`滑`,melt:`融`,crust:`殼`,wind:`風`,vine:`藤`,smoke:`煙`,scour:`洪`,bolt:`雷`,canal:`圳`},rx=class{constructor(e){let t=document.createElement(`div`);t.id=`hud`,t.innerHTML=`<style>
#hud{position:fixed;inset:0;pointer-events:none;font-family:"Noto Serif CJK TC","Noto Serif TC","Songti TC",serif;color:#f4efe2;user-select:none;-webkit-user-select:none;text-shadow:0 1px 5px #0009}
#dial{transition:opacity .8s;position:absolute;left:50%;bottom:max(18px,env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;align-items:center;gap:10px}#dial canvas{width:92px;height:92px}
.sz{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font-size:19px;background:#10161599;border:1px solid #fff3;transition:opacity .18s,border-color .18s,box-shadow .18s;position:relative}.sz i{position:absolute;top:-15px;font:600 10px/1 system-ui;opacity:.65;font-style:normal}.sz.on{border-color:var(--c);box-shadow:0 0 0 2px var(--c) inset;color:var(--c)}.sz.no{opacity:.35}
#sl{position:absolute;top:max(14px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);display:flex;gap:8px;opacity:0;transition:opacity .6s}#sl span{width:25px;height:25px;border-radius:50%;border:1px solid #fff7;display:grid;place-items:center;font-size:14px;background:#10161566;transition:background .4s,border-color .4s;box-sizing:border-box}#sl span.in{background:#c2502a;border-color:#ffd9a8;animation:pop .7s}@keyframes pop{0%{transform:scale(2.6);opacity:0}60%{transform:scale(.9);opacity:1}}#rc{position:absolute;left:calc(100% + 12px);bottom:4px;width:40px!important;height:84px!important;transition:filter .4s}#rc.hurt{filter:drop-shadow(0 0 5px #ff6a3a) saturate(1.5)}
#bal{position:absolute;top:calc(max(14px,env(safe-area-inset-top)) + 52px);left:50%;transform:translateX(-50%);opacity:0;transition:opacity .35s}#bal canvas{width:128px;height:94px}#tip{position:absolute;left:50%;bottom:152px;transform:translateX(-50%);display:flex;gap:9px;align-items:center;opacity:0;transition:opacity .2s;font-size:17px;letter-spacing:.12em}#tip b{font:600 14px/1 system-ui;border:1px solid #fffb;border-radius:5px;padding:5px 8px;background:#0007;letter-spacing:0}#tip u{display:block;height:2px;width:0;background:#ffd98a;position:absolute;bottom:-9px;left:0}
#go{position:absolute;top:calc(max(14px,env(safe-area-inset-top)) + 34px);left:50%;transform:translateX(-50%);width:min(230px,44vw);height:16px;transition:opacity .6s}#go:before{content:"";position:absolute;left:0;right:20px;top:7px;height:2px;background:#fff6;box-shadow:0 0 4px #0008}#go i{position:absolute;top:2px;width:12px;height:12px;margin-left:-6px;background:#c2502a;border:1px solid #ffd9a8;border-radius:2px;box-sizing:border-box}#go b{position:absolute;right:0;top:0;width:13px;height:13px;background:#6fc3ea;border-radius:50% 0 50% 50%;transform:rotate(-45deg) ;box-shadow:0 0 5px #0008}#go.near b{animation:nb .7s infinite alternate}@keyframes nb{to{background:#ff6a3a}}
#co{position:absolute;left:50%;bottom:172px;transform:translateX(-50%);display:flex;gap:12px;align-items:center;white-space:nowrap;background:#0d1412c4;border-radius:8px;padding:10px 18px;font-size:22px;font-weight:600;letter-spacing:.08em;opacity:0;transition:opacity .25s}#co b{font:700 19px/1 system-ui,"Noto Sans CJK TC",sans-serif;letter-spacing:0;background:#ffd98a;color:#20180a;border-radius:6px;padding:7px 11px;text-shadow:none}#co b:empty{display:none}#co b.h{animation:hd 1s infinite alternate}@keyframes hd{to{box-shadow:0 0 0 5px #ffd98a55}}#co small{font-size:15px;font-weight:400;opacity:.8}#co small:empty{display:none}#co u{position:absolute;left:0;bottom:0;height:3px;background:#ffd98a;border-radius:0 0 0 8px;width:0}
#mk{position:absolute;left:0;top:0;opacity:0;transition:opacity .25s;text-align:center;font:600 14px/1 system-ui}#mk i{display:block;width:16px;height:16px;margin:-8px;border:solid #ffd98a;border-width:0 4px 4px 0;filter:drop-shadow(0 0 3px #000)}#mk span{position:absolute;white-space:nowrap;left:0;top:-38px;transform:translateX(-50%)}.sz.want,.tb.want{animation:wt .6s infinite alternate;opacity:1!important}@keyframes wt{from{box-shadow:0 0 0 2px #ffd98a}to{box-shadow:0 0 0 8px #ffd98a66}}
#how{display:none;font-size:16px;line-height:1.9;letter-spacing:.06em;background:#0f1614e0;border-radius:6px;padding:12px 20px;margin-top:6px}#how.on{display:block}#menu.hw button:not([data-a=how]){display:none}#menu.hw>div{display:block}#menu.hw button{width:100%}#how kbd{font:600 13px system-ui;border:1px solid #fff8;border-radius:4px;padding:2px 7px;margin-right:9px}
#hud.touch #co{bottom:auto;top:176px;font-size:18px;padding:8px 14px}
#ttl{position:absolute;left:7vw;top:50%;transform:translateY(-60%);opacity:0;transition:opacity 1.6s;letter-spacing:.32em}#ttl h1{font-weight:600;font-size:clamp(44px,8vw,112px);margin:0;writing-mode:vertical-rl;line-height:1}#end{position:absolute;inset:0;display:grid;place-items:end center;padding-bottom:15vh;opacity:0;transition:opacity 1.4s;text-align:center}#end h2{font-weight:600;font-size:clamp(30px,5vw,60px);letter-spacing:.4em;margin:0 0 .3em .4em}#end p{margin:.2em;font-size:18px;letter-spacing:.16em;opacity:.9}#end button,#menu button{pointer-events:auto;font:inherit;color:inherit;background:#0f1614aa;border:1px solid #fff5;border-radius:4px;padding:10px 24px;margin:14px 6px 0;font-size:17px;letter-spacing:.2em;cursor:pointer}
#menu{position:absolute;inset:0;background:#0a0f0e99;display:none;place-items:center;pointer-events:auto}#menu>div{display:grid;gap:4px;min-width:min(280px,80vw)}#menu button{margin:4px 0}#learn{position:absolute;top:154px;left:50%;transform:translateX(-50%);font-size:16px;letter-spacing:.2em;opacity:0;transition:opacity .5s;white-space:nowrap}#learn.big{font-size:clamp(20px,2.4vw,30px);font-weight:600;letter-spacing:.3em}
.tb{--r:env(safe-area-inset-right,0px);--b:env(safe-area-inset-bottom,0px);position:absolute;width:58px;height:58px;border-radius:50%;background:#1016157a;border:1px solid #fff4;display:none;place-items:center;font-size:16px;letter-spacing:.06em;pointer-events:auto;touch-action:none;transition:background .15s,opacity .25s,border-color .2s}.tb.dn{background:#f4efe255}#hud.touch .tb{display:grid}#hud.touch .sz{pointer-events:auto;width:46px;height:46px;touch-action:none}#hud.touch .sz i,#hud.touch #tip{display:none}
.tb[data-k=KeyE]{width:78px;height:78px;right:calc(16px + var(--r));bottom:calc(16px + var(--b));font-size:19px;opacity:.5}.tb[data-k=KeyE].hot{opacity:1;border-color:#ffd98a;background:conic-gradient(#ffd98acc calc(var(--p,0)*1%),#1c1a10b0 0)}.tb[data-k=Space]{right:calc(106px + var(--r));bottom:calc(18px + var(--b))}.tb[data-k=KeyF]{right:calc(84px + var(--r));bottom:calc(83px + var(--b))}.tb[data-k=KeyR]{right:calc(19px + var(--r));bottom:calc(107px + var(--b))}.tb[data-k=KeyV],.tb[data-k=Tab]{width:46px;height:46px;font-size:15px;left:calc(16px + env(safe-area-inset-left,0px));top:calc(14px + env(safe-area-inset-top,0px))}.tb[data-k=Tab]{top:calc(70px + env(safe-area-inset-top,0px))}
#stk{position:absolute;left:calc(74px + env(safe-area-inset-left,0px));top:calc(100% - 78px - env(safe-area-inset-bottom,0px));width:104px;height:104px;margin:-52px;border-radius:50%;border:1px solid #fff4;background:#10161533;display:none;opacity:.45;transition:opacity .3s}#stk b{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px;border-radius:50%;background:#f4efe255;border:1px solid #fff6}#stk.on{opacity:.9}#hud.touch #stk{display:block}
#pb{position:absolute;right:16px;top:max(14px,env(safe-area-inset-top));width:38px;height:38px;display:grid;place-items:center;pointer-events:auto;cursor:pointer;opacity:.55;font:600 15px system-ui}#hud.photo>*:not(#pbar){display:none!important}#hud.paused>*:not(#menu),#hud.cut .tb,#hud.cut #stk{visibility:hidden}#pbar{position:absolute;bottom:16px;left:50%;transform:translateX(-50%);display:none;gap:14px;align-items:center;pointer-events:auto;font-size:15px;white-space:nowrap;background:#0f1614c0;padding:9px 16px;border-radius:6px;max-width:94vw;box-sizing:border-box;flex-wrap:wrap;justify-content:center}#pbar label{display:flex;gap:9px;align-items:center}#pbar input{width:min(120px,26vw);accent-color:#ffd98a}#hud.photo #pbar{display:flex}#pbar button{font:inherit;color:inherit;background:none;border:1px solid #fff6;border-radius:4px;padding:5px 12px;cursor:pointer}
#menu button.sel,#end button.sel{border-color:#ffd98a;background:#3a3218d0}
@media (max-width:640px){#dial{gap:6px}#dial canvas{width:74px;height:74px}.sz{width:36px;height:36px}#hud.touch #dial{bottom:calc(178px + env(safe-area-inset-bottom,0px));margin-left:-18px}#hud.touch .sz{width:44px;height:44px}#learn.big{letter-spacing:.2em}#end{padding-bottom:7vh}#end p{padding:0 14px;line-height:1.7}}@media (max-width:380px){#dial{gap:4px}#hud.touch .sz{width:40px;height:40px}}
@media (max-height:480px){#menu>div{grid-template-columns:1fr 1fr;gap:6px 10px;min-width:min(440px,80vw)}#menu button{margin:0}#learn{top:140px}#hud.touch #co{top:auto;bottom:114px}#hud.touch #dial{bottom:calc(10px + env(safe-area-inset-bottom,0px))}#hud.touch #rc{left:auto;right:calc(100% + 10px)}#end{padding-bottom:8vh}}</style>
<div id="ttl"><h1>節氣</h1></div><div id="bal"><canvas width="256" height="188"></canvas></div><div id="sl"><span></span><span></span><span></span></div><div id="learn"></div><div id="go"><i></i><b></b></div><div id="mk"><span></span><i></i></div><div id="co"><b></b><span></span><small></small><u></u></div><div id="tip"><b></b><span></span><u></u></div>
<div id="dial"><div class="sz" style="--c:${E8[0]}"><i>1</i>春</div><div class="sz" style="--c:${E8[1]}"><i>2</i>夏</div><canvas width="184" height="184"></canvas><div class="sz" style="--c:${E8[2]}"><i>3</i>秋</div><div class="sz" style="--c:${E8[3]}"><i>4</i>冬</div><canvas id="rc" width="80" height="168"></canvas></div>
<div id="stk"><b></b></div><div class="tb" data-k="KeyE">動手</div><div class="tb" data-k="KeyR">催發</div><div class="tb" data-k="KeyF">交界</div><div class="tb" data-k="Space">跳</div><div class="tb" data-k="KeyV">望</div><div class="tb" data-k="Tab">瞰</div>
<div id="pb">II</div><div id="end"><div><h2></h2><p></p><button data-a="again">再來一局</button><button data-a="free">隨意玩</button></div></div><div id="menu"><div><button data-a="resume">繼續</button><button data-a="again">重新開始</button><button data-a="how">怎麼玩</button><button data-a="coach">提示：開</button><button data-a="free">自由模式</button><button data-a="photo">相片模式</button><button data-a="music">配樂：開</button><button data-a="sound">聲音：開</button><button data-a="qual">畫質：自動</button><div id="how"></div></div></div>
<div id="pbar"><label>時間<input data-r="sun" type="range" min="0" max="100" value="29"></label><label>鏡頭<input data-r="fov" type="range" min="0" max="100" value="50"></label><button data-a="save">存圖</button><button data-a="unphoto">離開</button></div>`,document.body.append(t),this.d=t;let n=e=>t.querySelector(e);this.$=n,this.dc=n(`#dial canvas`).getContext(`2d`),this.bc=n(`#bal canvas`).getContext(`2d`),this.sz=[...t.querySelectorAll(`.sz`)],this.on=e,t.addEventListener(`click`,t=>{let n=t.target.dataset?.a;n&&e(n,t.target)}),n(`#pb`).onclick=()=>e(`pause`),this.sz.forEach((t,n)=>t.addEventListener(`pointerdown`,()=>e(`season`,n)));for(let n of t.querySelectorAll(`.tb`)){n.addEventListener(`pointerdown`,t=>{t.preventDefault(),n.setPointerCapture(t.pointerId),n.classList.add(`dn`),e(`vdown`,n.dataset.k)});for(let t of[`pointerup`,`pointercancel`])n.addEventListener(t,()=>{n.classList.remove(`dn`),e(`vup`,n.dataset.k)})}for(let n of t.querySelectorAll(`#pbar input`))n.oninput=()=>e(n.dataset.r,n.value/100);this.stk=n(`#stk`),this.act=n(`.tb[data-k=KeyE]`),this.si=0,this.bal=0,this.last=``}title(e){this.$(`#ttl`).style.opacity=+!!e}menu(e){this.$(`#how`).classList.contains(`on`)&&this.how(),this.$(`#menu`).style.display=e?`grid`:`none`,this.d.classList.toggle(`paused`,!!e),this.open=e?`#menu`:this.ended?`#end`:``,this.sel(-1)}label(e,t){this.$(`#menu [data-a=${e}]`).textContent=t}sel(e){this.si=e;for(let e of this.d.querySelectorAll(`.sel`))e.classList.remove(`sel`);e>=0&&this.open&&this.d.querySelectorAll(this.open+` button`)[e]?.classList.add(`sel`)}nav(e){let t=this.d.querySelectorAll(this.open+` button`);t.length&&(e?this.sel(((this.si<0?e>0?-1:0:this.si)+e+t.length)%t.length):t[Math.max(0,this.si)].click())}stick(e){let t=this.stk,n=t.firstChild;if(this.sk===!!e&&!e)return;if(this.sk=!!e,t.classList.toggle(`on`,!!e),!e){t.style.left=t.style.top=``,n.style.transform=``;return}t.style.left=e.x+`px`,t.style.top=e.y+`px`;let r=e.cx-e.x,i=e.cy-e.y,a=Math.min(1,44/(Math.hypot(r,i)||1));n.style.transform=`translate(${r*a}px,${i*a}px)`}end(e,t){let n=this.$(`#end`);if(this.ended=!!e,this.open!==`#menu`&&(this.open=e?`#end`:``,this.sel(-1)),!e){n.style.opacity=0,n.style.pointerEvents=`none`;for(let e of n.querySelectorAll(`button`))e.style.pointerEvents=`none`}else{n.querySelector(`h2`).textContent=e,n.querySelector(`p`).innerHTML=t,n.style.opacity=1;for(let e of n.querySelectorAll(`button`))e.style.pointerEvents=`auto`}}guide(e,t){let n=this.$(`#go`),r=e.mech,i=Math.max(0,Math.min(1,(r.com.x+800)/1500));n.style.opacity=e.phase===`play`&&!e.freeMode?.9:0,n.firstChild.style.left=`calc((100% - 22px) * ${i.toFixed(3)})`,n.classList.toggle(`near`,i>.72);let a=t.coach,o=this.$(`#co`),s=this.$(`#mk`),c=t.mark;o.style.opacity=a&&a.text?1:0;let l=a&&a.season!==void 0?a.season:-1;if(this.sz.forEach((e,t)=>e.classList.toggle(`want`,t===l)),t.mode===`touch`)for(let e of this.d.querySelectorAll(`.tb`))e.classList.toggle(`want`,!!a&&e.dataset.k===`Key`+a.key);if(a&&a.text){let e=a.season===void 0?a.key?{kb:a.key,pad:{V:`R3`,R:`RT`,E:`X`}[a.key],touch:{V:`望`,R:`催發`,E:`動手`}[a.key]}[t.mode]:``:t.mode===`pad`?`↑→↓←`[a.season]:t.mode===`touch`?ex[a.season]:a.season+1,n=o.children[0],r=(a.hold?`按住　`:``)+a.text;n.textContent!==``+e&&(n.textContent=e),n.classList.toggle(`h`,!!a.hold),o.children[1].textContent!==r&&(o.children[1].textContent=r),o.children[2].textContent!==(a.sub||``)&&(o.children[2].textContent=a.sub||``),o.children[3].style.width=a.prog===void 0?0:Math.max(0,Math.min(1,a.prog))*100+`%`}let u=c&&(c.go||c.off);s.style.opacity=+!!u,u&&(s.style.transform=`translate(${c.x|0}px,${c.y|0}px)`,s.children[1].style.transform=`rotate(${c.off?c.a-Math.PI/4:Math.PI/4}rad)`,s.children[0].textContent=c.d>3?Math.round(c.d)+` 公尺`:``)}how(e){let t=this.$(`#how`),n=t.classList.toggle(`on`);this.$(`#menu`).classList.toggle(`hw`,n),this.label(`how`,n?`返回`:`怎麼玩`),n&&(t.innerHTML=`在它走到水源地前，絆倒三次<br>山谷的天氣歸路邊的氣候樁管，遙控器能指揮它們<br>`+{kb:[[`1–4`,`換你看的那一側的季節`],[`R`,`按住：颱風、暴雪、春雨、秋陽`],[`F`,`按住：把季節交界拉過來`],[`E`,`開水門、牽藤、點火、上車`],[`V`,`看向機甲`]],pad:[[`十字鍵`,`換你看的那一側的季節`],[`RT`,`按住：颱風、暴雪、春雨、秋陽`],[`LT`,`按住：把季節交界拉過來`],[`X`,`開水門、牽藤、點火、上車`],[`R3`,`看向機甲`]],touch:[[`春夏秋冬`,`換你看的那一側的季節`],[`催發`,`按住：颱風、暴雪、春雨、秋陽`],[`交界`,`按住：把季節交界拉過來`],[`動手`,`開水門、牽藤、點火、上車`],[`望`,`看向機甲`]]}[e].map(([e,t])=>`<kbd>${e}</kbd>${t}`).join(`<br>`))}hush(){this.$(`#learn`).style.opacity=0,this.lt=0}learn(e,t){let n=this.$(`#learn`);n.classList.toggle(`big`,!!t),n.textContent=e,n.style.opacity=1,this.lt=3.4}rice(e,t){if(this.rt>t-.5&&this.rw===e&&this.rt<=t)return;let n=e.cl.ricePct(),r=this.rcv||=this.$(`#rc`),i=r.getContext(`2d`);r.classList.toggle(`hurt`,this.rw===e&&n<this.rv-.003),this.rt=t;let a=this.rw===e&&Math.abs(n-this.rd)<.004;if(this.rw=e,this.rv=n,a)return;this.rd=n;let o=n*12;i.clearRect(0,0,80,168),i.lineCap=`round`,i.strokeStyle=`#d9cf9a`,i.lineWidth=3,i.shadowColor=`#000a`,i.shadowBlur=5;let s=e=>[22+34*e*e,160-138*e+34*e*e*e];i.beginPath();for(let e=0;e<=20;e++)i.lineTo(...s(e/20));i.stroke();for(let e=0;e<12;e++){let t=.34+.66*e/11,[n,r]=s(t),a=e%2?1:-1,c=Math.max(0,Math.min(1,o-e));i.save(),i.translate(n+a*8,r-5),i.rotate(a*.55+t*.7),i.beginPath(),i.ellipse(0,0,5.4,10.5,0,0,7),i.fillStyle=c>0?`rgba(${240-60*(1-c)},${190-90*(1-c)},${84-30*(1-c)},${.45+.55*c})`:`#1a1d1b88`,i.fill(),c<=0&&(i.strokeStyle=`#fff5`,i.lineWidth=1.5,i.stroke()),i.restore()}}sole(e,t,n,r){let i=this.bc;i.clearRect(0,0,256,188),i.save(),i.translate(128,96),i.lineJoin=`round`;let a=Math.cos(-n-Math.PI/2),o=Math.sin(-n-Math.PI/2),s=(e.feet[0].x+e.feet[1].x)/2,c=(e.feet[0].z+e.feet[1].z)/2,l=(e,t)=>[((e-s)*a-(t-c)*o)*3.1,((e-s)*o+(t-c)*a)*3.1*.8],u=(e,t)=>{let n=Math.cos(e.yaw),r=Math.sin(e.yaw);i.beginPath();for(let[a,o]of tx)i.lineTo(...l(e.x+(n*a-r*o)*t,e.z+(r*a+n*o)*t));i.closePath()};i.beginPath();for(let t of e.poly){let n=e.feet.reduce((e,n)=>Math.hypot(e.x-t[0],e.z-t[1])<Math.hypot(n.x-t[0],n.z-t[1])?e:n);i.lineTo(...l(n.x+(t[0]-n.x)*1.4,n.z+(t[1]-n.z)*1.4))}i.closePath(),i.fillStyle=`#0004`,i.fill(),i.setLineDash([3,6]),i.strokeStyle=`#fff7`,i.lineWidth=1.5,i.stroke(),i.setLineDash([]),e.feet.forEach((e,n)=>{let a=t[n];if(u(e,1.4),i.shadowColor=`#000a`,i.shadowBlur=6,i.fillStyle=a?`#1b2024d0`:`#1b202440`,i.fill(),i.shadowBlur=0,a&&a[1]>.02){i.save(),u(e,1.4),i.clip(),i.fillStyle=a[0],i.globalAlpha=a[2]?.65+.35*Math.sin(r*14):1,i.beginPath(),i.rect(-140,-100,280,200);let t=1.4*Math.max(0,1-a[1]),n=Math.cos(e.yaw),o=Math.sin(e.yaw);t>.02&&tx.slice().reverse().forEach(([r,a],s)=>{let c=l(e.x+(n*r-o*a)*t,e.z+(o*r+n*a)*t);s?i.lineTo(...c):i.moveTo(...c)}),i.fill(`evenodd`),i.restore()}u(e,1.4),i.strokeStyle=a?`#fffd`:`#fff6`,i.lineWidth=2,i.stroke()});let d=l(e.xi.x,e.xi.z),f=Math.hypot(d[0],d[1]),p=f>80?80/f:1;d[0]*=p,d[1]*=p;let m=`hsl(${46-e.inst*44} 96% ${66-e.inst*10}%)`;if(e.inst>.3){let t=l(e.cop.x,e.cop.z);i.beginPath(),i.moveTo(...t),i.lineTo(...d),i.strokeStyle=m,i.lineWidth=3,i.stroke()}i.beginPath(),i.arc(d[0],d[1],7+e.inst*4,0,7),i.fillStyle=m,i.shadowColor=`#000c`,i.shadowBlur=6,i.fill(),e.grace>.1&&e.mode===`walk`&&(i.beginPath(),i.arc(d[0],d[1],17,-Math.PI/2,-Math.PI/2+6.283*Math.min(1,e.grace/30)),i.strokeStyle=`#fff4d0`,i.lineWidth=4,i.stroke()),i.restore()}update(e,t){this.ph!==e.phase&&(this.ph=e.phase,this.$(`#dial`).style.opacity=+(e.phase===`play`));{let n=!!t.cine||e.phase!==`play`;this.cv!==n&&(this.cv=n,this.d.classList.toggle(`cut`,n))}if(this.cn!==!!t.cine){this.cn=!!t.cine;for(let e of[`#dial`,`#bal`,`#sl`,`#go`,`#co`,`#mk`]){let t=this.$(e);t&&(t.style.transition=`opacity .5s`,t.style.visibility=this.cn?`hidden`:``)}for(let e of this.sz)e.style.visibility=this.cn?`hidden`:``}let n=Math.max(0,t.t-(this.t0??t.t));this.t0=t.t,this.lt>0&&(this.lt-=n)<=0&&(this.$(`#learn`).style.opacity=0);let r=e.cl,i=this.dc;this.md!==t.mode&&(this.md=t.mode,this.d.classList.toggle(`touch`,t.mode===`touch`),this.sz.forEach((e,n)=>{e.firstChild.textContent=t.mode===`pad`?`↑→↓←`[n]:n+1})),t.mode===`touch`&&this.stick(t.stick);let a=[r.season,r.power|0,t.rel*60|0,t.side,r.over.map(e=>e*20|0),t.t*6|0].join();if(a!==this.last){this.last=a,i.clearRect(0,0,184,184),i.save(),i.translate(92,92),i.rotate(t.rel);for(let e of[0,1])i.beginPath(),i.arc(0,0,60,e?-Math.PI/2:Math.PI/2,e?Math.PI/2:Math.PI*1.5),i.closePath(),i.fillStyle=E8[r.season[e]]+(t.side===e?`f0`:`90`),i.fill(),r.over[e]>.05&&(i.strokeStyle=`#fff`,i.lineWidth=3*r.over[e],i.stroke());i.beginPath();for(let e=0;e<=20;e++){let n=-64+e*6.4;i.lineTo(Math.sin(e*1.3+t.t*2)*2.4,n)}i.strokeStyle=`#fffdf2`,i.lineWidth=3,i.stroke(),i.restore(),i.textAlign=`center`,i.textBaseline=`middle`,i.font=`600 30px "Noto Serif CJK TC",serif`;for(let e of[0,1]){let n=t.rel+(e?0:Math.PI);i.fillStyle=r.season[e]===1?`#f2f6ea`:`#1b221f`,i.fillText(ex[r.season[e]],92+Math.cos(n)*31,93+Math.sin(n)*31)}i.beginPath(),i.arc(92,92,78,0,7),i.strokeStyle=`#0008`,i.lineWidth=9,i.stroke(),i.beginPath(),i.arc(92,92,78,-Math.PI/2,-Math.PI/2+r.power/100*Math.PI*2),i.strokeStyle=r.power<16?`#e2683c`:`#ffe2a0`,i.lineWidth=5,i.stroke()}this.sz.forEach((e,n)=>{e.classList.toggle(`on`,r.season[t.side]===n),e.classList.toggle(`no`,!r.free&&r.power<16&&r.season[t.side]!==n)});let o=e.mech,s=o.hist||[];this.hs!==s.length+``+(this.hw===e)&&(this.hw=e,this.hs=s.length+`true`,this.$(`#sl`).style.opacity=e.freeMode?s.length?.92:0:.92,this.$(`#sl`).querySelectorAll(`span`).forEach((e,t)=>{e.textContent=nx[s[t]]||``,e.classList.toggle(`in`,!!s[t])})),this.rice(e,t.t);let c=o.feet.map(e=>e.planted?e.melted?[`#58c8ff`,1,1]:e.broke?[`#e39a45`,1,1]:e.lockIce>.012||e.wasLocked?[`#cdeeff`,Math.min(1,.35+(e.lockIce||0)*9),0]:e.scour>.25?[`#4f9fb0`,Math.min(1,e.scour),0]:[`#a8713c`,Math.max(0,Math.min(1,(e.sink-1.1)/1.9)),0]:null),l=o.inst>.22||o.mode!==`walk`||o.grace>.2||c.some(e=>e&&e[1]>.3);this.bal+=(+!!l-this.bal)*.1;let u=this.$(`#bal`);u.style.opacity=this.bal*.95,this.bal>.05&&o.poly&&this.sole(o,c,t.yaw??o.yaw,t.t);let d=e.farmer.nearest,f=this.$(`#tip`),p=``;if(d&&e.phase===`play`&&(p={gate:d.o.target?`關水`:`放水`,vine:`引藤`,straw:`點火`,pylon:`汲電`,cart:`上車`}[d.type],d.type===`straw`&&e.cl.w2[e.cl.idx(d.o.x,d.o.z)]<.4&&(p=`太濕`)),f.style.opacity=p&&t.coach?.key!==`E`?1:0,this.guide(e,t),t.mode===`touch`){let t=this.act,n=p||(e.farmer.state===`ride`?`下車`:`動手`);t.textContent!==n&&(t.textContent=n),t.classList.toggle(`hot`,!!p),t.style.setProperty(`--p`,Math.min(1,e.farmer.actT/.8)*100|0)}p&&(f.querySelector(`b`).textContent=t.mode===`pad`?`X`:`E`,f.querySelector(`span`).textContent=p,f.querySelector(`u`).style.width=Math.min(1,e.farmer.actT/.8)*100+`%`)}},ix=e=>Math.atan2(Math.sin(e),Math.cos(e)),ax=[`storm`,`thaw`,`mud`,`slip`,`freezewind`,`vine`],ox={storm:[`bolt`,`wind`,`mud`],thaw:[`melt`],mud:[`mud`],vine:[`vine`],freezewind:[`lock`,`wind`],slip:[`slip`]},sx=class{constructor(e,t=!0){this.w=e,this.on=t,this.cue=null,this.age=0,this.p=`storm`,this.m={t:0},this.strikes=0,this.skip={},this.T=0}update(e,t,n){let r=this.w,i=r.mech;if(!this.on||r.phase!==`play`||r.freeMode){this.cue=null;return}i.mode===`walk`&&!(i.grace>3)&&(this.m.t+=e),i.strikes===this.strikes?this.m.t>80&&!this.m.busy&&(this.skip[this.p]=(this.skip[this.p]||0)+1,this.next()):(this.strikes=i.strikes,this.next()),this.T+=e;let a=this.pick(t,n),o=this.cue,s=!!a==!!o&&(!a||a.id===o.id);this.age+=e,s?this.cue=a:(!o||this.age>.7||a?.now)&&(this.cue=a,this.age=0)}next(){let e=this.w.mech.learned,t=t=>ox[t].filter(t=>e[t]).length/ox[t].length+(this.skip[t]||0)+(t===this.p?.6:0);this.p=[...ax].sort((e,n)=>t(e)-t(n)||ax.indexOf(e)-ax.indexOf(n))[0],this.m={t:0}}gate(){let e=this.w,t=e.mech,n=e.farmer,r=this.m;if(r.g?.target||r.none)return null;let i=n.state===`ride`?10:4.6,a=t.mode===`walk`?0:14;return r.g&&r.g.x>t.com.x+10?r.g:(r.g=e.cl.gates.filter(e=>Math.abs(e.v-30)<2&&e.x>t.com.x+30+Math.max(0,Math.hypot(e.x-n.x,e.z-n.z)/i-a)*5.2).sort((e,t)=>Math.abs(e.x-n.x)-Math.abs(t.x-n.x))[0],r.g?.target?null:(!r.g&&t.mode===`walk`&&!(t.grace>3)&&(r.none=!0),r.g||null))}toGate(e){let t=this.w.farmer,n={x:e.x,y:3,z:e.z};return Math.hypot(e.x-t.x,e.z-t.z)>2.6?{id:`gogate`,text:t.state===`ride`?`開到水門`:`跑到水門`,sub:`路邊有車可搭`,at:n,go:e}:{id:`gate`,key:`E`,hold:!0,text:`放水，把田泡軟`,at:n,go:e}}pick(e,t){let n=this.w,r=n.mech,i=n.farmer,a=n.cl,o=this.m,s={x:r.pelvis.x,y:r.pelvis.y,z:r.pelvis.z},c=a.sideIdx(r.com.x,r.com.z);if(this.T<5.5)return{id:`goal`,text:`別讓它走到水源地`,sub:`絆倒它三次`,at:s};if(r.mode===`fall`||r.mode===`down`||r.mode===`drill`)return null;if(r.mode!==`walk`&&this.p===`mud`&&this.m.up!==0&&(this.m.up=(this.m.up||0)+1)>260){let e=this.gate();if(e)return this.toGate(e)}if(r.mode!==`walk`)return{id:`up`,text:this.strikes<3?`再絆 ${3-this.strikes} 次`:``,sub:`同一招會失靈`};let l=Math.abs(ix(Math.atan2(r.com.z-i.z,r.com.x-i.x)-t)),u=()=>e===c&&l<.75?null:{id:`look`,key:`V`,text:`看著機甲`,at:s},d=(e,t)=>u()||(a.power<16?f():{id:`sea`+e,key:e,season:e,text:t,at:s}),f=()=>({id:`power`,text:`等電力回來`,prog:a.power/45,dial:!0});if(r.com.x<-760)return!o.try&&a.season[c]!==3?r.com.x<-850?{...d(3,`試試看，換成冬天`),...a.power<16?{}:{sub:`遙控器會叫醒氣候樁`}}:{id:`come`,text:`等它踏進田裡`,at:s}:(o.try||=this.T,this.T-o.try<7?{id:`see`,text:`看，氣候樁讓那一側入冬了`,at:s}:a.season[c]===1?{id:`come`,text:`等它踏進田裡`,prog:a.power/100,at:s}:d(1,`再換回夏天`));let p=(e,t)=>(a.power<3&&(o.dry=!0),a.power>45&&(o.dry=!1),o.dry?f():u()||{id:`over`,key:`R`,hold:!0,text:e,prog:t,at:s}),m=r.feet[r.st];if(r.grace>3&&this.p!==`vine`&&!(this.p===`mud`&&this.gate()))return{id:`grace`,text:`它剛站穩，先存電力`,prog:a.power/100,dial:!0};if(this.p===`mud`){let e=this.gate();return e?(o.busy=!0,this.toGate(e)):(o.busy=!1,o.g&&r.com.x<o.g.x-70?r.grace>3?{id:`grace`,text:`它剛站穩，先存電力`,prog:a.power/100,dial:!0}:{id:`lure`,text:`等它走進水田`,at:s}:a.season[c]===1?p(`颱風來，讓它拔不出腳`):d(1,`換夏天，泥最深`))}if(this.p===`storm`)return a.season[c]===1?p(`颳颱風、打雷`,a.storm[c]):d(1,`換夏天`);if(this.p===`slip`)return a.season[c]===3?p(`颳暴雪，讓它打滑`):d(3,`換冬天，讓地結冰`);if(this.p===`thaw`){if(!o.go){if(a.season[c]!==3)return d(3,`換冬天，讓它踩在冰上`);if(m.frzMax>.85&&r.t>1.2&&a.power>=24)o.go=n.t;else return a.power>42?p(`加強寒流`):{id:`ice`,text:`等它腳下結冰`,prog:Math.min(1,(m.frzMax||0)/.85),at:s}}return n.t-o.go>16&&(o.go=0),a.season[c]===0?p(`讓冰融得更快`):{...d(0,`換春天，冰會塌`),now:!0}}if(this.p===`freezewind`)return r.feet.some(e=>e.planted&&e.wasLocked)&&(o.go||=n.t),o.go?(n.t-o.go>25&&(o.go=0),a.season[c]===1?p(`颱風吹倒它`,a.storm[c]):d(1,`腳凍住了，換夏天`)):a.season[c]===3?a.power>45?p(`加強寒流`):{id:`ice`,text:`等它的腳凍住`,at:s}:d(3,`換冬天，凍住它的腳`);if(this.p===`vine`){let s=o.v;if((!s||s.cut||r.com.x>s.ax+40)&&!(s=o.v=n.ropes.find(e=>e.ax>r.com.x+(i.x>r.com.x?150:210)&&!e.cut)))return this.skip.vine=9,this.next(),null;o.busy=!0;let c={x:(s.ax+s.bx)/2,y:5,z:(s.az+s.bz)/2},l=a.sideIdx(c.x,c.z),u=Math.abs(ix(Math.atan2(c.z-i.z,c.x-i.x)-t)),d=()=>e===l&&u<.8?null:{id:`lookv`,text:`看著竹叢`,at:c};if(!s.seeded){let e={x:s.ax,y:4,z:s.az};return Math.hypot(s.ax-i.x,s.az-i.z)>3.2?{id:`go`,text:i.state===`ride`?`開到竹叢`:`跑到竹叢`,sub:`路邊有車可搭`,at:e,go:s}:{id:`seed`,key:`E`,hold:!0,text:`把藤牽過去`,at:e,go:s}}let p=s.grow<1?0:2;if(a.season[l]!==p)return d()||(a.power<16?f():{id:`sea`+p,key:p,season:p,text:p===0?`換春天，讓藤長起來`:`換秋天，讓藤變硬`,at:c});if(s.grow>=1&&s.stiff>.85)return{id:`trap`,text:`等它踢到藤`,at:c};a.power<3&&(o.dry=!0),a.power>35&&(o.dry=!1);let m=s.grow<1?s.grow:s.stiff;return o.dry?{...f(),prog:a.power/35}:d()||{id:`over`,key:`R`,hold:!0,text:p===0?`藤長快一點`:`曬硬它`,prog:m,at:c}}return null}},cx=class{constructor(){this.on=!0,this.music=!0,this.pn=0,this.vL=[0,0,0,0],this.vR=[0,0,0,0]}start(e){if(this.c){!this.held&&this.c.state!==`running`&&this.c.resume?.();return}let t;try{t=this.c=e||new AudioContext}catch{return}let n=t.sampleRate,r=(e,r)=>{let i=t.createBuffer(1,n*e,n),a=i.getChannelData(0),o={};for(let e=0;e<a.length;e++)a[e]=r(e,o);return i},i=7,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff*2-1;this.white=r(3,()=>a()),this.brown=r(5,(e,t)=>(t.v=((t.v||0)+a()*.06)*.996)*2.2);let o=t.createBuffer(2,n*4.5,n);for(let e=0;e<2;e++){let t=o.getChannelData(e),r=0;for(let i=0;i<t.length;i++){let o=i/n,s=[.62,1.15,1.9,2.7].reduce((t,n,r)=>t+Math.exp(-(((o-n-e*.05)/.09)**2))*(.8/(r+1)),0),c=a()*(Math.exp(-o*1.5)*.35+s);r+=(c-r)*z(.35*Math.exp(-o*.7),.03,1),t[i]=r}}this.out=t.createGain(),this.out.gain.value=this.on?.8:0;let s=t.createDynamicsCompressor();s.threshold.value=-16,s.ratio.value=4,s.attack.value=.012,s.release.value=.22;let c=t.createBiquadFilter();c.type=`highpass`,c.frequency.value=32,c.Q.value=.6;let l=t.createWaveShaper(),u=new Float32Array(2049);for(let e=0;e<2049;e++){let t=(e/1024-1)*4;u[e]=Math.tanh(t*.9)*.93}l.curve=u,l.oversample=`2x`;let d=t.createGain();d.gain.value=.25,this.out.connect(c).connect(s).connect(d).connect(l).connect(t.destination),this.rev=t.createConvolver(),this.rev.buffer=o;let f=t.createGain();f.gain.value=.55,this.rev.connect(f).connect(this.out),this.bg=t.createGain(),this.bg.connect(this.out);let p=(e,n,r=0)=>{let i=t.createBufferSource();i.buffer=e,i.loop=!0,i.loopStart=0;let a=i;for(let[e,r,i]of n){let n=t.createBiquadFilter();n.type=e,n.frequency.value=r,n.Q.value=i,a.connect(n),a=n}let o=t.createGain(),s=t.createStereoPanner();return o.gain.value=0,a.connect(o).connect(s).connect(this.bg),i.start(0,Math.random()*2),{g:o.gain,f:a,p:s.pan}};this.b={wind:p(this.brown,[[`bandpass`,420,.7],[`highpass`,130,.5]]),rice:p(this.white,[[`bandpass`,3400,.6]]),water:p(this.white,[[`bandpass`,1150,.9],[`lowpass`,2600,.4]]),rain:p(this.white,[[`highpass`,1100,.3],[`lowpass`,7500,.3]]),cic:p(this.white,[[`bandpass`,5200,9]]),crk:p(this.white,[[`bandpass`,4300,14]]),hum:p(this.brown,[[`lowpass`,95,1.2]]),engine:p(this.brown,[[`bandpass`,130,2]]),gale:p(this.brown,[[`bandpass`,620,1.6]])},this.t=0,this.nf=0,this.th=9}burst(e,t,n,r,i,a,o=0,s=.004,c=`bandpass`,l=.3){let u=this.c;if(!u||a<.002)return;a*=e===this.brown?.42:1.7;let d=u.currentTime+o,f=u.createBufferSource();f.buffer=e,f.loop=!0;let p=u.createBiquadFilter();p.type=c,p.Q.value=r,p.frequency.setValueAtTime(t,d),p.frequency.exponentialRampToValueAtTime(Math.max(18,n),d+i);let m=u.createGain();if(m.gain.setValueAtTime(0,d),m.gain.linearRampToValueAtTime(a,d+s),m.gain.exponentialRampToValueAtTime(6e-4,d+i),f.connect(p).connect(m),this.pn){let e=u.createStereoPanner(),t=u.createGain();t.gain.value=1.35,e.pan.value=this.pn,m.connect(e).connect(t).connect(this.amb?this.bg:this.out)}else m.connect(this.amb?this.bg:this.out);if(l){let e=u.createGain();e.gain.value=l,m.connect(e).connect(this.rev)}f.start(d,Math.random()*2),f.stop(d+i+.05)}crashDelay(e){return Math.max(e/343,1.25)}breath(e,t,n=0){this.bg&&this.bg.gain.setTargetAtTime(e,this.c.currentTime+n,t)}hold(e){this.held=e;let t=this.c;t&&(e?(this.out.gain.setTargetAtTime(0,t.currentTime,.05),setTimeout(()=>{this.held&&t.state===`running`&&t.suspend()},260)):(t.resume?.(),this.out.gain.setTargetAtTime(this.on?.8:0,t.currentTime,.12)))}pan(e,t,n,r){if(!r)return 0;let i=r.matrixWorld.elements,a=e-n.x,o=t-n.z;return z((a*i[0]+o*i[2])/Math.max(9,Math.hypot(a,o)),-1,1)*.72}event(e,t,n){this.c&&(this.pn=this.pan(e.x,e.z,t,n),this.play(e,t),this.pn=0)}play(e,t){let n=Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z),r=n/343,i=1/(1+n/55),a=Math.exp(-n/420),o=this.brown,s=this.white,c=e.d||{};switch(e.type){case`step`:{let e=i**.75;this.burst(o,170,70,1.1,.5,e*1.8,r,.008,`lowpass`,.5),this.burst(s,900,380,.8,.35,e*.1*a,r+.02,.02,`bandpass`,.2);break}case`dig`:this.burst(o,170,55,.8,1.1,1.7*i,r,.01,`lowpass`,.5),this.burst(s,950,240,.7,.7,.55*i,r,.012,`bandpass`,.2);break;case`slap`:{let e=2.6*i**.75;this.burst(o,120,46,.8,1.4,e*.85,r,.012,`lowpass`,.7),this.burst(o,280,90,.9,.8,e*2.9*a,r,.006),this.burst(s,360,130,.8,.5,e*.5*a,r,.005,`bandpass`,.5),this.burst(s,1500,300,.6,1.3,e*.17*a*(c.water?1.4:.6),r+.05,.03,`bandpass`,.2);let t=z((c.water||0)*9)*(1-(c.frz||0));if(t>.05&&this.burst(s,620,170,.5,1.7,e*.3*a*t,r+.1,.2,`lowpass`,.25),t>.05&&n<260)for(let n=0;n<16;n++)this.burst(s,1700+Math.random()*2600,900,1.6,.05+Math.random()*.12,e*.11*a*t*(1-n/22),r+.22+n*.07+Math.random()*.08,.004,`bandpass`,.12);if(c.frz>.4)for(let t=0;t<7;t++)this.burst(s,2600+t*700,1500,5,.12,e*.16*a,r+t*.05+Math.random()*.1);this.groan(r+.35,e*.16);break}case`lift`:this.burst(o,160,420,1.6,1.4,.8*i*z(e.s*.5),r,.3),this.burst(s,700,1700,2.2,.8,.16*i*a,r+.5,.2);break;case`suck`:this.burst(o,90,260,3,1.8,1.4*i,r,.5);break;case`strain`:case`lock`:this.groan(r,.7*i),this.burst(s,2100,700,7,.25,.35*i*a,r);break;case`crack`:case`melt`:for(let e=0;e<9;e++)this.burst(s,900+Math.random()*1800,400,3,.16,.5*i*a,r+Math.random()*.5);this.burst(o,140,45,1,1,1.4*i,r+.15,.02,`lowpass`);break;case`probe`:this.groan(r,1.1*i,1.8),this.burst(s,700,260,3,2.4,.5*i*a,r+.3,.4);break;case`probed`:this.groan(r,.8*i,1.4);break;case`gush`:this.burst(o,60,40,1.6,3.2,3*i,r,.2,`bandpass`,.3),this.burst(s,900,380,1.2,4.8,.8*i*a,r+.1,.5);break;case`bore`:this.burst(o,88,74,2.2,1.05,2.2*i*e.s,r,.12,`bandpass`,.3),this.burst(s,420,360,4,1,.3*i*a*e.s,r,.15);break;case`snag`:this.burst(s,500,120,5,.5,1.1*i,r),this.groan(r+.1,i);break;case`knee`:this.burst(o,130,44,.7,2.2,3*i**.7,r,.01,`lowpass`,.9),this.burst(s,1200,200,.6,2,.6*i,r+.05,.02),this.burst(o,300,90,.9,.9,4*i,r,.008);break;case`topple`:this.fallT=1,this.breath(.35,.9),this.groan(r,1.5*i,2.6);break;case`won`:this.fallT=0,this.breath(1,3);break;case`stumble`:this.groan(r,1.5*i,2.6);break;case`brace`:this.fallT&&this.breath(.06,.5),this.burst(o,200,40,1,1.4,2.4*i,r),this.groan(r,1.8*i,2);break;case`grind`:{let t=this.c.currentTime;if(t<(this.gt||0))break;this.gt=t+.1;let n=Math.min(1,e.s/14),c=1500+Math.random()*1300;this.burst(s,c,c*.62,6,.24,.42*i*a*n,r,.012,`bandpass`,.4),this.burst(o,430+Math.random()*160,260,3.5,.26,2*i*n,r,.01,`bandpass`,.5),Math.random()<.1&&this.groan(r,.7*i*n,.7);break}case`crash`:{let e=this.crashDelay(n);this.breath(0,.05),this.breath(1,3.5,e+3),this.burst(o,150,40,.6,5.5,4.6*i**.55,e,.01,`lowpass`,1),this.burst(s,1100,140,.5,4.5,.8*i**.6,e+.06,.03,`lowpass`,.8),this.burst(o,320,70,.8,2.2,6*i**.6,e,.008);for(let t=0;t<40;t++)this.burst(s,500+Math.random()*2600,260,1.2,.06+Math.random()*.16,.3*i*a*(1-t/55),e+.9+t*.09+Math.random()*.1,.004,`bandpass`,.2);for(let t=0;t<12;t++)this.groan(e+.3+t*.33*Math.random()*2,.7*i,1.2);break}case`bolt`:this.burst(s,5e3,300,.5,.9,1.7*i,r,.002,`lowpass`,.8),this.burst(o,300,40,.6,4.5,3*i**.6,r+.1,.03,`lowpass`,1);break;case`foot`:{let t=.05+e.s*.1;c.wade>.1?this.burst(s,700+Math.random()*500,420,1.4,.22,t*1.4,0,.02,`bandpass`,.02):c.ice?this.burst(s,2600,1300,3,.07,t,0,.002,`bandpass`,.02):c.snow>.3?this.burst(s,1700,700,.9,.16,t,0,.03,`bandpass`,0):this.burst(s,480,210,1.2,.09,t*1.1,0,.003,`bandpass`,.02);break}case`land`:this.burst(o,220,80,1,.18,.6,0);break;case`knock`:this.burst(o,260,70,1,.4,1.2,0),this.burst(s,900,300,1,.35,.3,.03);break;case`gate`:this.burst(s,1300,500,6,.4,.3,0),this.burst(s,620,900,.8,2.6,.3,.2,.6);break;case`fire`:this.burst(s,900,2200,.7,1.6,.25,0,.3);break;case`pylon`:{let e=i**.6;this.burst(o,210,60,.9,.5,1.5*e,r,.004,`lowpass`,.6),this.burst(s,5200,1800,.7,.1,.3*e*a,r,.002,`bandpass`,.3),this.burst(s,900,2600,.6,1.5,.14*e*a,r+.04,.35,`bandpass`,.6);break}case`season`:for(let e=0;e<7;e++)this.burst(s,3200+Math.random()*3e3,2200,.8,.018+Math.random()*.03,.16,e*.035+Math.random()*.02,.001,`bandpass`,.05);this.burst(s,300,2400,.8,1.6,.22,0,.7,`bandpass`,.6),this.burst(o,120,260,1,1.4,.8,0,.5,`bandpass`,.5);break;case`deny`:this.burst(s,260,180,4,.14,.35,0);break;case`learn`:this.burst(s,1500,1500,12,.09,.35*i+.05,r),this.burst(s,1100,1100,12,.14,.35*i+.05,r+.16)}}groan(e,t,n=1){let r=80+Math.random()*110;for(let i=0;i<6;i++){let a=r*[1,1.47,2.09,2.76,3.9,5.3][i]*(.94+Math.random()*.12);this.burst(this.brown,a*1.1,a*(.62+Math.random()*.3),5.5,(.6+Math.random()*.9)*n,t*3.1/(1+i*.35),e+i*.06+Math.random()*.08,.1,`bandpass`,.5)}}update(e,t,n,r){let i=this.c;if(!i||this.held)return;let a=n.position,o=n.matrixWorld.elements,s=Math.hypot(o[0],o[2])||1,c=o[0]/s*26,l=o[2]/s*26,u=this.vL,d=this.vR,f=t.cl;f.weights(a.x-c,a.z-l,u),f.weights(a.x+c,a.z+l,d);let p=u.map((e,t)=>(e+d[t])/2),m=f.windAt(a.x,a.z,this._w||={}),h=f.over[f.sideIdx(a.x-c,a.z-l)]*u[1],g=f.over[f.sideIdx(a.x+c,a.z+l)]*d[1],_=(h+g)/2,v=i.currentTime,y=(e,t,n=.25)=>e.setTargetAtTime(t,v,n),b=this.b,x=.6+.4*Math.sin(r*.7)*Math.sin(r*.23+1),S=(e,t,n)=>y(e.p,z((n-t)/(n+t+.08),-1,1)*.85,.4),C=e=>e[1]+e[2]*1.4+.3*e[0];y(b.wind.g,(.035+m.v*.01+p[3]*.11)*x),y(b.rice.g,(.03+m.v*.006)*x*C(p)),S(b.rice,C(u),C(d)),y(b.gale.g,z((m.v-16)/40)*.7*x),y(b.rain.g,_*.26+p[0]*.012),S(b.rain,h+u[0]*.05,g+d[0]*.05),y(b.cic.g,Math.max(0,p[1]-_)*.95*(.6+.4*Math.sin(r*38))*(.5+.5*Math.sin(r*.4))),S(b.cic,u[1],d[1]),y(b.crk.g,p[2]*.6*(Math.sin(r*2.9)>0?1:.1)),S(b.crk,u[2],d[2]);let w=0,T=0,E=0;for(let e of f.gates){if(!(e.open>.05))continue;let t=Math.hypot(e.x-a.x,e.z-a.z),n=e.open/(1+(t/7)**2);n>w&&(w=n,T=e.x,E=e.z)}let D=1-p[3];y(b.water.g,(.05*p[0]+.034*p[1]+.014*p[2]+w*.2)*D),y(b.water.p,this.pan(T,E,a,n)*z(w*3),.4);let O=t.mech.com,ee=Math.hypot(O.x-a.x,O.z-a.z);if(y(b.hum.g,.17/(1+(ee/60)**1.6)),y(b.hum.p,this.pan(O.x,O.z,a,n)*.6,.3),y(b.engine.g,t.farmer.state===`ride`?.5:0),b.engine.f.frequency.value=90+t.cart.v*9,this.fallT)this.th=Math.max(this.th,6);else{if(this.amb=!0,this.th-=e*(1+_*3),this.th<0&&(this.th=16+Math.random()*26,p[1]>.25)){this.pn=(Math.random()-.5)*1.5;let e=.42+Math.random()*.4+_*.5;for(let t=0,n=0;t<4;t++,n+=.5+Math.random()*.9)this.burst(this.brown,120+Math.random()*60,42,.7,2.6+Math.random()*2.4,e*[1,.7,.85,.4][t],n,.25+Math.random()*.35,`lowpass`,.8);this.pn=0}if(this.nf-=e,this.nf<0){if(this.nf=.06+Math.random()*.22,p[0]>.15){let e=700+Math.random()*1500,t=2+Math.random()*4|0;this.pn=(Math.random()*(u[0]+d[0])<u[0]?-1:1)*(.15+Math.random()*.75);for(let n=0;n<t;n++)this.burst(this.white,e,e*1.12,11,.055,.75*p[0]*(.3+Math.random()*.9),n*.075,.012,`bandpass`,.25);this.pn=0}if(this.music&&Math.random()<.022){let e=[110,146.8,164.8,220][Math.random()*4|0];for(let t of[1,2.01,2.98])this.burst(this.white,e*t,e*t,60,5,.2/t,Math.random()*.05,1.4,`bandpass`,1)}}this.amb=!1}}mute(e){this.on=!e,this.out&&!this.held&&this.out.gain.setTargetAtTime(e?0:.8,this.c.currentTime,.05)}},lx=[[1.5,1,1,1],[1.25,1,1,1],[1,1,1,1],[.85,.9,1,1],[.75,.7,.8,1],[.62,.5,.65,0],[.5,.34,.5,0]],ux=class{constructor(e=2){this.top=e,this.lv=2,this.ft=16,this.warm=2.5,this.slow=this.good=0,this.wait=12,this.up=99,this.from=null,this.hold=0}step(e,t){if(this.warm>0)return this.warm-=t,this.ft=Math.min(e,30),!1;if(this.ft+=(Math.min(e,120)-this.ft)*Math.min(1,t*4),this.up+=t,this.hold>0)return this.hold-=t,!1;if(this.ft>20.5)return this.good=0,this.slow+=t,this.slow<(this.ft>40?.8:1.8)?!1:this.lv>=lx.length-1?this.from&&this.ft>this.from.ft*.94&&this.ft<36?(this.lv=this.from.lv,this.from=null,this.hold=180,this.slow=0,!0):!1:(this.up<9&&(this.wait=Math.min(300,this.wait*2.5)),this.from||={lv:this.lv,ft:this.ft},this.go(this.ft>34?2:1));if(this.slow=0,this.ft<18.5){if(this.from=null,this.lv>this.top&&(this.good+=t)>this.wait)return this.up=0,this.go(-1)}else this.good=0;return!1}go(e){return this.lv=Math.max(this.top,Math.min(lx.length-1,this.lv+e)),this.slow=this.good=0,this.warm=.7,!0}},dx=new URLSearchParams(location.search),fx=(e,t)=>dx.has(e)?+dx.get(e):t,px={high:{msaa:4,ao:!0,gridN:128,gridS:.25,rice:[20,62,210,640],riceSp:1,reflect:.6,parts:12e3,weather:15e3,trees:5200,cloud:[3072,1024,72,16],shadow:4096,dpr:1.5},mid:{msaa:4,ao:!0,gridN:96,gridS:.35,rice:[13,42,150,480],riceSp:1.2,reflect:.45,parts:7e3,weather:8e3,trees:3200,cloud:[2048,768,48,16],shadow:2048,dpr:1.25},low:{msaa:2,ao:!1,gridN:64,gridS:.5,rice:[7,26,100,340],riceSp:1.45,reflect:.3,parts:3500,weather:3500,trees:1600,cloud:[1024,384,30,12],shadow:1024,dpr:1}},mx=matchMedia(`(pointer: coarse)`).matches,hx={get(e){try{return localStorage.getItem(e)}catch{return null}},set(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}},gx=dx.get(`q`)||hx.get(`q`)||(mx?`low`:`high`);px[gx]||(gx=`high`);var _x=px[gx];{let e=`shadowmap_pars_fragment`;uf[e]=uf[e].replace(`float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;`,`float phi = 0.7;`)}var vx=new i1({antialias:!1,powerPreference:`high-performance`});vx.toneMapping=0,vx.outputColorSpace=P,vx.shadowMap.enabled=!0,vx.shadowMap.type=1,vx.info.autoReset=!1,document.body.append(vx.domElement);var yx=new xi,Q=new fd(58,1,.2,16e3),bx=new f8(Q),xx=G.uSun.value,Sx=new g1(0xffffff,1);Sx.castShadow=!0,Sx.shadow.mapSize.set(_x.shadow,_x.shadow),Sx.shadow.camera.far=900,Sx.shadow.camera.near=1,Sx.shadow.bias=-4e-4,Sx.shadow.normalBias=.04,Sx.shadow.radius=1.4,Sx.layers.enable(1),yx.add(Sx);var Cx=new ed(0x9fb8d8,4867124,.58);Cx.layers.enable(1),yx.add(Cx);function wx(e=.19,t=2.62){xx.set(Math.cos(e)*Math.cos(t),Math.sin(e),Math.cos(e)*Math.sin(t)).normalize(),Sx.position.copy(xx);let n=V(.03,.5,e);Sx.color.setRGB(1,B(.58,.86,n),B(.28,.7,n)),Sx.intensity=8.3*V(-.02,.12,e),Tx=!0}var Tx=!0,Ex,$,e5=null,t5=[],n5=[],r5=0,i5=1,a5=1,o5=0,s5=0,c5=!1,l5=!1,u5=null,d5=0,f5=0,p5=dx.has(`noui`),m5=()=>{let e=dx.get(`sea`);return{seed:fx(`seed`,7),free:dx.has(`free`),seasons:e?[+e[0],+e[1]]:void 0,bx:dx.has(`bx`)?fx(`bx`):void 0,ba:dx.has(`ba`)?fx(`ba`):void 0,mx:dx.has(`mx`)?fx(`mx`):void 0,fx:dx.has(`fx`)?fx(`fx`):void 0,fv:dx.has(`fv`)?fx(`fv`):void 0}};$=new ry(m5()),wx(fx(`sun`,.19),fx(`az`,2.62));var h5=new w8(yx),g5=new x8(yx),_5=new a2(_x),v5=new r2(yx),y5=new l2(yx,_x),b5=new u2(yx,_x),x5=new f2(yx,_x),S5=new v4(yx),C5=new y4(S5),w5=new i6(yx),T5=new by(w5),E5=new yb(yx,$,_x),e7=new e8(yx,$),t7=new r8(yx,_x),n7=new o8(vx,_x),r7=new cx,i7=new dp(vx),a7=new T8(vx.domElement),o7=new rx(r9),s7=1,c7=1,l7=new ux(gx===`low`&&(devicePixelRatio||1)>1?0:2);function u7(){let e=lx[l7.lv];x5.near(e[1]),b5.k=e[2],n7.q={..._x,ao:_x.ao&&!!e[3]},d7()}function d7(){s7=Math.max(2,innerWidth),c7=Math.max(2,innerHeight);let e=Math.min(devicePixelRatio||1,_x.dpr)*lx[l7.lv][0],t=Math.max(2,Math.round(s7*e)),n=Math.max(2,Math.round(c7*e));vx.setPixelRatio(1),vx.setSize(t,n,!1),G.uResY.value=n,Object.assign(vx.domElement.style,{width:s7+`px`,height:c7+`px`,touchAction:`none`}),Q.aspect=t/n,Q.updateProjectionMatrix(),n7.size(t,n),b5.size(t,n)}addEventListener(`resize`,d7),d7();var f7=null,p7=new I;function m7(e){!f7||c5||l5||e5||u5||s5>.3||bx.cine?f7&&(f7.cue=null):f7.update(e,s9.side,bx.yaw)}function h7(){f7=new sx($,hx.get(`coach`)!==`0`),$.onEvent=w7,E5.rebind($),e7.reset($),w5.sigT=-9,t5=[],n5=[],h5.stop(),g5.stop(),_5.full=!0,o7.end(null),bx.init=!1,bx.cine=null,bx.force=0,i5=a5=1,o5=0,v7.length=0,y7.length=0}function g7(e=$.freeMode,t=m5()){if(Ex!==void 0){try{sessionStorage.setItem(`free`,e?`1`:``)}catch{}location.reload()}else if(a7.noLock=!1,t7.a[0].array.fill(-1e4),t7.dirty=!0,$=new ry({...t,free:e}),dx.has(`autoplay`)&&(e5=new cy($,dx.get(`autoplay`)===`lose`?`lose`:`win`)),h7(),bx.yaw=Math.PI,bx.pitch=0,s5=dx.has(`nointro`)||t.mx!==void 0?0:1,o7.title(s5>0),c5=!1,o7.menu(!1),d5=1,f5=0,s5>0)for(let[e,t]of[[.5,.9],[2.3,1.2]])v7.push([e,()=>{let e=Q.position;t5.unshift({x:e.x-38,z:e.z-6,t:r5,s:t}),bx.kick(60,.35)}])}function _7(e,t){a7.noLock=!0,a7.unlock(),o7.end(e,t)}var v7=[],y7=[],b7={mud:`深泥`,lock:`結冰`,slip:`冰滑`,melt:`融冰`,crust:`乾裂`,wind:`強風`,vine:`藤索`,smoke:`濃煙`,scour:`洪水`,bolt:`落雷`,canal:`水圳`},x7={mud:`陷進深泥`,lock:`腳被凍住`,slip:`踩冰打滑`,melt:`冰融腳陷`,crust:`踩破乾殼`,wind:`被風推倒`,vine:`絆到藤索`,smoke:`煙裡踩偏`,scour:`水掏腳底`,bolt:`落雷斷電`,canal:`踏進水圳`};function S7(e){let t=$.mech.pelvis,n=$.farmer,r=Math.atan2(t.z-n.z,t.x-n.x)-bx.yaw;!l5&&!bx.birdOn&&Math.abs(Math.atan2(Math.sin(r),Math.cos(r)))>.5&&(bx.force=e)}function C7(e){o7.learn(x7[e.d.cause]+(e.d.second&&e.d.second!==e.d.cause?`　`+x7[e.d.second]:``),!0)}function w7(e){let t=$.farmer,n=Math.hypot(e.x-t.x,e.z-t.z),r=Q.position,i=(t,n=e.x,r=e.z)=>{t5.unshift({x:n,z:r,t:r5,s:t}),t5.length>8&&t5.pop()};if((e.type===`foot`||e.type===`land`)&&e.d?.wade>.05){let n=(e.d.side?1:-1)*.1,r=t.x-Math.sin(t.yaw)*n+Math.cos(t.yaw)*.15,i=t.z+Math.cos(t.yaw)*n+Math.sin(t.yaw)*.15;t7.wade(r5,{x:r,z:i,s:e.s},t),n5.unshift({x:r,z:i,t:e.t,s:.45+.75*e.s}),n5.length=Math.min(n5.length,10)}switch(e.type){case`season`:w5.sigT=r5,e7.send(r5,e.d.side,e.d.s,Q);break;case`gush`:t7.gush(r5,e.x,e.y,e.z),i(1.4),bx.kick(60,1.4);break;case`step`:t7.heel(r5,e),i(.22,e.x-Math.cos(e.d.yaw)*6,e.z-Math.sin(e.d.yaw)*6),v7.push([n/300,()=>bx.kick(n,.3)]);break;case`slap`:t7.step(r5,e),i(.7+.14*Math.min(3,e.d.sink)),v7.push([n/300,()=>bx.kick(n,1.25,1)]);break;case`lift`:t7.lift(r5,{x:e.x,z:e.z,g:e.y});break;case`knee`:t7.step(r5,{...e,d:{water:.2,yaw:e.d.yaw}},2),i(1.3),bx.kick(n,2);break;case`dig`:t7.dig(r5,e,$.cl.soil(e.x,e.z,{})),i(1),bx.kick(n,1.2,.5);break;case`brace`:e.d&&t7.step(r5,{...e,d:{water:.2}},1.6),i(1.2),bx.kick(n,1.6);break;case`crash`:t7.crash(r5,e),h5.start(r5,$.mech.fall,z(.12+(e.d.water||0)*9)*(1-(e.d.frz||0))),i(2.2),i(1.6,e.x+e.d.dx*30,e.z+e.d.dz*30),bx.kick(n,1.1),v7.push([r7.crashDelay(n),()=>bx.kick(n*.4,3)]);break;case`crack`:case`melt`:t7.step(r5,{...e,d:{frz:e.type===`melt`?.5:0,dry:+(e.type===`crack`),water:e.type===`melt`?.15:0}},.8),i(.8),bx.kick(n,1);break;case`snag`:t7.step(r5,{...e,d:{}},.3),bx.kick(n,.7);break;case`bolt`:t7.bolt(r5,e.x,e.y,e.z),bx.kick(n,.8);break;case`stumble`:a5=.45,o5=1.3,C7(e),S7(2);break;case`topple`:a5=.5,o5=3,C7(e),S7(3),v7.push([2.2,()=>{$.mech.mode===`fall`&&(l8.at=null,bx.birdOn=!1,bx.cine=l8,o7.hush())}]);break;case`bore`:t7.bore(r5,e),i(.5*e.s),bx.kick(n,.22*e.s);break;case`learn`:y7.length||v7.push([.05,()=>{o7.learn(`它學會防`+y7.join(`、`)+`了`),y7.length=0}]),y7.push(b7[e.d.cause]);break;case`won`:o7.hush(),f7?.on&&!$.freeMode&&!e5&&(hx.set(`coach`,`0`),n9()),v7.push([2.6,()=>{let e=u8($),t=$.farmer;e&&(t.state=`free`,t.x=e.x,t.z=e.z,t.vx=t.vz=0,t.y=U(e.x,e.z),t.yaw=Math.atan2(e.dz,e.dx),$.plant={...e,t:$.phaseT},g5.start(vx,S5,$),bx.birdOn=!1,bx.cine=d8,d5=1)}]),v7.push([4.2,()=>g5.on&&E5.roost(g5.perch)]),v7.push([15,()=>_7(`它　睡　了`,`留住 <b>${Math.round($.score.rice*100)}</b> 分稻　·　${Math.floor($.score.time/60)} 分 ${Math.round($.score.time%60)} 秒`)]);break;case`lost`:bx.birdOn=!1,o7.hush(),v7.push([1.2,()=>{bx.cine=c8,d5=1}]),v7.push([10.5,()=>_7(`水　斷　了`,`鑽桿下去了`)])}r7.event(e,r,Q)}function T7(e){l5||c5===e||(c5=e,o7.menu(e),r7.hold(e),a7.virt.clear(),a7.k.clear(),a7.btn=0,e?a7.unlock():!bx.birdOn&&!o7.ended&&a7.lock())}var E7={high:`高`,mid:`中`,low:`低`},e9=()=>o7.label(`qual`,`畫質：`+(Ex===void 0?E7[hx.get(`q`)]||`自動`:(E7[Ex]||`自動`)+`（重新開始後換）`)),t9=()=>{o7.label(`sound`,`聲音：`+(r7.on?`開`:`關`)),o7.label(`music`,`配樂：`+(r7.music?`開`:`關`))},n9=()=>o7.label(`coach`,`提示：`+(hx.get(`coach`)===`0`?`關`:`開`));function r9(e,t){if(e===`coach`){let e=hx.get(`coach`)===`0`;hx.set(`coach`,e?`1`:`0`),f7&&(f7.on=e),n9()}if(e===`how`&&o7.how(a7.mode),e===`again`&&(g7(!1),a7.lock()),e===`free`&&(g7(!0),a7.lock()),(e===`resume`||e===`pause`)&&T7(e===`pause`),e===`season`&&$.setSeason(s9.side,t),e===`vdown`&&(a7.virt.add(t),a7.hit.add(t)),e===`vup`&&a7.virt.delete(t),e===`sound`&&(r7.mute(r7.on),hx.set(`snd`,r7.on?`1`:`0`),t9()),e===`music`&&(r7.music=!r7.music,hx.set(`mus`,r7.music?`1`:`0`),t9()),e===`qual`){let e=hx.get(`q`)||``,t={"":`high`,high:`mid`,mid:`low`,low:``}[e];i9===void 0&&(i9=e),hx.set(`q`,t||null),Ex=t===i9?void 0:t,e9()}if(e===`photo`&&a9(!0),e===`unphoto`&&a9(!1),e===`save`){nS(0);let e=document.createElement(`a`);e.href=vx.domElement.toDataURL(`image/jpeg`,.94);let t=new Date,n=e=>String(e).padStart(2,`0`);e.download=`節氣_${t.getFullYear()}${n(t.getMonth()+1)}${n(t.getDate())}_${n(t.getHours())}${n(t.getMinutes())}${n(t.getSeconds())}.jpg`,e.click()}e===`sun`&&wx(.03+t*.55),e===`fov`&&(o9.fov=B(95,14,t))}var i9;function a9(e){if(e!==l5&&(l5=e,o7.menu(!1),c5=e,r7.hold(!1),a7.virt.clear(),e?(a7.unlock(),o9.sun=xx.y,o9.fov=Q.fov,o7.d.querySelector(`[data-r=fov]`).value=(95-Q.fov)/.81,o7.d.querySelector(`[data-r=sun]`).value=(Math.asin(xx.y)-.03)/.55*100):(wx(Math.asin(o9.sun)),a7.lock()),o7.d.classList.toggle(`photo`,e),e)){let e=new yr().setFromQuaternion(Q.quaternion,`YXZ`);o9.y=e.y,o9.x=e.x}}var o9={x:0,y:0,fov:54.5,sun:.19},s9={x:0,z:0,side:0},c9=new rf,l9=new F;function u9(){bx.birdOn&&a7.mode===`kb`?l9.set(a7.mx/innerWidth*2-1,1-a7.my/innerHeight*2):l9.set(0,-.06),c9.setFromCamera(l9,Q);let e=c9.ray.origin,t=c9.ray.direction,n=420;t.y<-.002&&(n=Math.min(700,(e.y-u0(z(e.x,-800,800),0))/-t.y)),s9.x=e.x+t.x*n,s9.z=e.z+t.z*n;let r=s9;if(r.side=$.cl.sideIdx(e.x+t.x*Math.min(n,260),e.z+t.z*Math.min(n,260)),!(bx.birdOn&&a7.mode===`kb`)&&!f9){let n=$.mech.com,i=Math.atan2(n.z-e.z,n.x-e.x)-Math.atan2(t.z,t.x);Math.abs(Math.atan2(Math.sin(i),Math.cos(i)))<Math.max(.16,Math.atan2(22,Math.hypot(n.x-e.x,n.z-e.z)))&&(r.side=$.cl.sideIdx(n.x,n.z))}}function d9(e){let t=a7.poll(e),n=$,r=n.input;if(t.idle=a7.idle,(a7.pressed(`Escape`)||a7.pressed(`KeyP`))&&(performance.now()-cS<350||(l5?a9(!1):a7.pressed(`KeyP`)?a9(!0):T7(!c5))),o7.open){let e=e=>a7.pressed(e);if((e(`ArrowUp`)||e(`PadU`)||e(`ArrowLeft`))&&o7.nav(-1),(e(`ArrowDown`)||e(`PadD`)||e(`ArrowRight`))&&o7.nav(1),e(`PadA`)||o7.open===`#menu`&&e(`Enter`)&&a7.mode===`kb`)return a7.flush(),o7.nav(0),t;if(e(`PadB`)&&c5)return a7.flush(),T7(!1),t;if(c5)return a7.flush(),t}else if(l5&&a7.pressed(`PadB`))return a7.flush(),a9(!1),t;if(a7.pressed(`KeyM`)&&r9(`sound`),a7.pressed(`Enter`)&&!c5&&n.phase!==`play`&&n.phaseT>5)return g7(!1),a7.flush(),t;if(a7.pressed(`Tab`)&&(bx.birdOn=!bx.birdOn,bx.birdOn?(a7.noLock=!0,a7.unlock()):(a7.noLock=!1,a7.lock()),bx.bx=bx.bz=0),bx.lookKey=a7.down(`KeyV`),l5){let n=(a7.down(`ShiftLeft`)?60:14)*e;return o9.y-=t.dx*.002,o9.x=z(o9.x-t.dy*.002,-1.5,1.5),Q.quaternion.setFromEuler(new yr(o9.x,o9.y,0,`YXZ`)),Q.translateZ(-t.y*n),Q.translateX(t.x*n),Q.position.y+=((a7.down(`KeyE`)||t.act?1:0)-(a7.down(`KeyQ`)||t.drag?1:0))*n,t.wheel&&(o9.fov=z(o9.fov+t.wheel*3,14,95),o7.d.querySelector(`[data-r=fov]`).value=(95-o9.fov)/.81),Math.abs(Q.fov-o9.fov)>.01&&(Q.fov=o9.fov,Q.updateProjectionMatrix()),Q.position.y=Math.max(Q.position.y,U(Q.position.x,Q.position.z)+.25),a7.flush(),t}if(!c5&&!e5){let i=Math.cos(bx.yaw),a=Math.sin(bx.yaw);bx.birdOn?(bx.bx+=t.y*-120*e,bx.bz+=t.x*-120*e,r.mx=r.mz=0):(r.mx=i*t.y-a*t.x,r.mz=a*t.y+i*t.x),r.run=t.run,r.act=t.act,a7.pressed(`Space`)&&(r.jump=!0),[`Digit1`,`Digit2`,`Digit3`,`Digit4`].forEach((e,t)=>{a7.pressed(e)&&n.setSeason(s9.side,t)}),t.drag?(n.dragTo(s9.x,s9.z),t.wheel&&n.rotate(t.wheel*.12)):(t.wheel&&n.rotate(t.wheel*.12),f9&&(n.cl.b.tx=n.cl.b.x,n.cl.b.tz=n.cl.b.z)),f9=t.drag,t.rot&&n.rotate(t.rot*e*.9),n.over(s9.side,t.over),n.over(1-s9.side,!1),(t.x||t.y||t.dx)&&(p9=!0)}return a7.flush(),t}var f9=!1,p9=!1,m9=0,h9=1,g9={w:null,l:[],p:[],c:[],on:!1};function _9(){if(g9.w===$)return;g9.w=$,g9.on=!1;let e=g9.l=[],t=(t,n,r=``)=>{for(let i of n.split(` `))typeof t[i]==`number`&&e.push([t,i,+!!r.includes(i)])},n=$,r=n.mech;t(n.farmer,`x y z stride speed vx vz yaw`,`yaw`);for(let e of n.carts)t(e,`x y z v steer pitch roll yaw`,`yaw`);t(r,`yaw`,`yaw`),t(r.pelvis,`x y z`),t(r.com,`x y z`);for(let e of r.feet)t(e,`x y z pitch roll yaw`,`yaw`);r.lean&&typeof r.lean==`object`&&t(r.lean,Object.keys(r.lean).join(` `)),typeof r.lean==`number`&&t(r,`lean`),t(r.fall,`th fw lt`);for(let e of n.cl.gates)t(e,`turn open`)}function v9(){let{l:e,p:t}=g9;for(let n=0;n<e.length;n++)t[n]=e[n][0][e[n][1]];g9.on=!0}function y9(e,t){o5>0&&(o5-=e)<=0&&(a5=1),i5=H(i5,a5,.12,e);let n=c5?0:e*i5;if(r5+=n,!c5){m9+=n;let e=0;for(;m9>=1/60-1e-9&&e++<8;)_9(),v9(),e5&&e5.step(1/60),$.step(1/60),m9-=1/60;e>=8&&(m9=0)}if(c5){d5=H(d5,f5,.5,e),l5&&(r7.update(e,$,Q,r5),h9=1);return}s5>0&&(s5=Math.max(0,s5-e/(p9?1.2:5.5)))<.35&&o7.title(!1),d5=H(d5,f5,.5,e);for(let t=v7.length-1;t>=0;t--)(v7[t][0]-=e)<=0&&(v7[t][1](),v7.splice(t,1));let r=g9.on&&g9.w===$&&!dx.has(`nosm`)&&!g9.off;r&&function(e){let{l:t,p:n,c:r}=g9;for(let i=0;i<t.length;i++){let[a,o,s]=t[i],c=r[i]=a[o],l=c-n[i];s&&(l=Math.atan2(Math.sin(l),Math.cos(l))),l!==0&&Math.abs(l)<2.5&&(a[o]=c-l*(1-e))}}(z(m9*60)),(h9+=n)>.066&&(h9=0,function(e,t){let n=e.cl;for(let e=0,t=0;e<uy;e++,t+=4)dy[t]=(n.T[e]+25)*3.6,dy[t+1]=n.ice[e]*1e3,dy[t+2]=n.snow[e]*255,dy[t+3]=Math.min(1,n.moist[e])*255,fy[t]=n.rh[e]*230,fy[t+1]=n.gold[e]*255,fy[t+2]=n.health[e]*255,fy[t+3]=n.flat[e]*255,py[t]=n.w0[e]*255,py[t+1]=n.w1[e]*255,py[t+2]=n.w2[e]*255,py[t+3]=n.w3[e]*255,my[t]=n.crust[e]*255,my[t+1]=n.frz[e]*255,my[t+2]=n.smoke[e]*255;for(let e of[`tS0`,`tS1`,`tS2`,`tS3`])G[e].value.needsUpdate=!0;for(let e=0;e<n.water.length;e++)hy[e*4+3]=_0[e],hy[e*4]=_0[e]?0:n.water[e],hy[e*4+1]=n.flow[e],hy[e*4+2]=n.turb[e];G.tPad.value.needsUpdate=!0}($,r5)),E5.update(n,r5),w5.update($.farmer,$,r5,Math.max(n,1e-5)),e7.update(r5,n,w5.tip,e=>r7.event(e,Q.position,Q)),S5.update($.mech,r5,Math.max(n,1e-5));for(let e of S5.ev.splice(0))e.k===`grind`?(t7.grind(r5,e),r7.event({type:`grind`,x:e.p.x,y:e.p.y,z:e.p.z,s:e.v},Q.position,Q)):e.k===`dig`?w7({type:`dig`,x:e.x,y:e.y,z:e.z,s:1,yaw:e.yaw,d:{}}):w7({type:`brace`,x:e.x,y:e.y,z:e.z,s:1,d:{}});t7.update(r5,n,$,Q),h5.update(r5,n,t7),g5.update(n),!l5&&!u5?bx.update(e,$,t,r5,s5):u5&&b9();{let e=Q.position,t=h5.at(e.x,e.z,r5);t>.05&&(e.y=Math.max(e.y,U(e.x,e.z)+t*1.25+.9))}r7.update(e,$,Q,r5),r&&function(){let{l:e,c:t}=g9;for(let n=0;n<e.length;n++)e[n][0][e[n][1]]=t[n]}()}function b9(){let e=u5($);e&&(Q.position.copy(e[0]),Q.up.set(0,1,0),Q.fov=e[2]*(Q.aspect<1?1.25:1),Q.updateProjectionMatrix(),Q.lookAt(e[1]))}var x9=vx.getContext(),S9=x9.getExtension(`EXT_disjoint_timer_query_webgl2`),C9=null,w9=(e,t)=>{if(!C9||!S9)return t();let n=x9.createQuery();x9.beginQuery(S9.TIME_ELAPSED_EXT,n),t(),x9.endQuery(S9.TIME_ELAPSED_EXT),C9.push([e,n])},T9=null,E9=0,eS=0,tS=new I;function nS(){if(Q.updateMatrixWorld(),function(e,t,n,r){let i=e.cl,a=i.b;G.uTime.value=t,G.uB.value.set(a.x,a.z,Math.cos(a.a),Math.sin(a.a));for(let[e,t]of[[G.uSA,i.season[0]],[G.uSB,i.season[1]],[G.uSA0,i.old[0]],[G.uSB0,i.old[1]]])e.value.set(+(t===0),+(t===1),+(t===2),+(t===3));G.uWv.value.set(i.wr[0],i.wr[1]),G.uGap.value=i.dT/40,G.uOver.value.set(i.over[0],i.over[1],i.storm[0],i.storm[1]),G.uCam.value.copy(n.position);{let t=e.mech,n=t.feet[0],r=t.feet[1];G.uMe.value.set(t.pelvis.x,n.planted?n.y:r.y,t.pelvis.z)}i.windAt(n.position.x,n.position.z,_y),G.uWind.value.set(_y.x/(_y.v+.01),_y.z/(_y.v+.01),_y.v,0);{let e=vy(t-(_y.t??t))*(8.9+.79*_y.v);_y.t=t,G.uGust.value.x+=G.uWind.value.x*e,G.uGust.value.y+=G.uWind.value.y*e}let o=e.prints.map(e=>[Math.hypot(e.x-n.position.x,e.z-n.position.z),e]).sort((e,t)=>e[0]-t[0]).slice(0,24);G.uNP.value=o.length,o.forEach(([,t],n)=>{G.uPr.value[n].set(t.x,t.z,t.yaw,t.sink),G.uPr2.value[n].set(e.t-t.t,+!!t.foot,0,0)}),r.forEach((e,n)=>G.uRing.value[n].set(e.x,e.z,t-e.t,e.s));let s=e.farmer;G.uFarm.value.set(s.x,s.y,s.z,s.speed);{let t=e.cart;G.uCart.value.set(t.x,t.y,t.z,t.yaw)}}($,r5,Q,t5),G.uWk.value.forEach((e,t)=>{let n=n5[t];n?e.set(n.x,n.z,$.t-n.t,n.s):e.z=-1}),vx.info.reset(),w9(`clouds`,()=>_5.render(vx)),Tx){Tx=!1;let e=T9;T9=v5.makeEnv(vx,i7),yx.environment=T9.texture,yx.environmentIntensity=.46,e?.dispose()}C5.render(vx,G),T5.render(vx,$),y5.update(Q),x5.update(Q),E5.lod(Q,lx[l7.lv][1]);let e=c0(z(Q.position.x,-780,780),z(Q.position.z,-300,300)),t=Q.getWorldDirection(new I),[n,r]=l0(z(e[0]+t.x*14,-780,780),z(e[1]+t.z*14,-300,300)),i=c0(n,r),a=b0(i[1]),o=x0(a,i[0]);w9(`shadow+reflect`,()=>{vx.shadowMap.autoUpdate=!0,vx.shadowMap.needsUpdate=!0,b5.render(vx,yx,Q,y0(a,o)+$.cl.water[a*72+o])}),w9(`scene`,()=>{vx.setRenderTarget(n7.main),vx.clear(),vx.render(yx,Q)}),n7.mFin.uniforms.uFade.value=d5,n7.mFin.uniforms.uExp.value=function(){Q.getWorldDirection(tS);let e=tS.dot(xx),t=$.cl.sideIdx(Q.position.x+tS.x*150,Q.position.z+tS.z*150),n=$.cl.season[t]===1&&$.cl.over[t]||0,r=B(B(1.36,.95,V(-.45,.95,e)),1.42,n),i=performance.now()/1e3;return E9=!E9||u5||iS?r:H(E9,r,.55,Math.min(.1,i-eS)),eS=i,E9}(),n7.run(Q,r5,w9)}var rS=0,iS=dx.has(`manual`),aS=!dx.has(`q`)&&!hx.get(`q`);function oS(e){if(requestAnimationFrame(oS),iS)return;let t=e-rS,n=Math.min(.1,t/1e3);if(rS=e,n<=0)return;let r=d9(n);u9(),m7(n),y9(n,r),aS&&!document.hidden&&!l5&&l7.step(t,n)&&u7(),nS(),p5||sS()}function sS(){o7.update($,{yaw:bx.yaw,cine:!!bx.cine||s5>.3||$.phase===`lost`,side:s9.side,rel:Math.atan2(Math.sin($.cl.b.a-bx.yaw-Math.PI/2+Math.PI),Math.cos($.cl.b.a-bx.yaw-Math.PI/2+Math.PI))+Math.PI,mode:a7.mode,stick:a7.touch.l,t:r5,coach:f7?.cue,mark:function(){let e=f7?.cue;if(!e?.at)return null;let t=$.farmer;p7.set(e.at.x,e.at.y??2,e.at.z).project(Q);let n=p7.x,r=p7.y,i=p7.z>1;i&&(n=-n,r=-r);let a=i||Math.abs(n)>.94||Math.abs(r)>.9;if(a){let e=Math.max(Math.abs(n)/.9,Math.abs(r)/.6,.001);n/=e,r/=e}return{x:(n+1)/2*innerWidth,y:(1-r)/2*innerHeight,off:a,a:Math.atan2(-r,n),d:e.go?Math.hypot(e.at.x-t.x,e.at.z-t.z):0,go:!!e.go}}()})}for(let e of[`pointerdown`,`pointerup`,`touchend`,`keydown`])addEventListener(e,()=>r7.start());var cS=-1e9,lS=()=>{l5||iS||c5||o7.ended||e5||$.phase!==`play`||T7(!0)};document.addEventListener(`pointerlockchange`,()=>{!document.pointerLockElement&&performance.now()-(a7.lkT||-1e9)>300&&(cS=performance.now(),lS())}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(lS(),r7.hold(!0)):(!c5||l5)&&r7.hold(!1)}),addEventListener(`blur`,lS),vx.domElement.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),setTimeout(()=>location.reload(),400)});{let e=bx.kick.bind(bx);bx.kick=(t,n=1,r=0)=>{e(t,n,r),a7.rumble(n*.55/(1+(t/60)**1.5))}}r7.on=hx.get(`snd`)!==`0`,r7.music=hx.get(`mus`)!==`0`,t9(),e9(),n9(),p5&&(o7.d.style.display=`none`);{let e=dx.has(`free`);try{e||=sessionStorage.getItem(`free`)===`1`,sessionStorage.removeItem(`free`)}catch{}g7(e)}dx.has(`nointro`)&&(d5=0),window.__game={get coach(){return f7},get aim(){return s9},scenery:E5,qa:l7,applyQ:u7,hud:o7,setPhoto:a9,setPause:T7,get paused(){return c5},growth:g5,pend:v7,three:`188`,get world(){return $},get bot(){return e5},SHOTS:v8,rig:bx,cam:Q,scene:yx,mech:S5,fm:w5,renderer:vx,U:G,input:a7,snd:r7,fx:t7,step(e,t=!0){g9.off=!0;let n=Math.max(1,Math.round(e*60));for(let e=0;e<n;e++)y9(1/60,null);t&&(nS(),p5||sS())},play(e,t=!1){for(let t=0;t<Math.round(e*60);t++){let e=d9(1/60);Q.updateMatrixWorld(),u9(),m7(1/60),y9(1/60,e)}t&&(nS(),p5||sS());let n=c9.ray.direction;return{yaw:bx.yaw,dy:Math.atan2(n.z,n.x),el:Math.asin(n.y),cx:Q.position.x,cy:Q.position.y,cz:Q.position.z,side:s9.side}},pace(e,t){g9.off=!1;let n=[];for(let r=0;r<Math.round(t*e);r++){let t=d9(1/e);Q.updateMatrixWorld(),y9(1/e,t),n.push([w5.bd.position.x,w5.bd.position.z,Q.position.x,Q.position.z])}return n},sim(e){for(let t=0;t<Math.round(e*60);t++)e5&&e5.step(1/60),$.step(1/60)},shot(e,t={}){let n=v8[e];n.at=v8.stepw.at=null;let r={...n.w,...t.w||{}};if(e5=null,t7.a[0].array.fill(-1e4),$=new ry({seed:7,...r}),h7(),r.over&&($.cl.overT=[!!r.over[0],!!r.over[1]]),r.atGate){let e=$.cl.gates.filter(e=>e.x>-470&&Math.abs(e.v-29.7)<1).sort((e,t)=>e.x-t.x)[0];$.farmer.x=e.x+.1,$.farmer.z=e.z-1.95,$.farmer.yaw=Math.PI/2,$.farmer.y=U($.farmer.x,$.farmer.z)}if(r.ride){let e=$.cart;$.farmer.state=`ride`,$.farmer.held=!0,e.yaw=Math.PI}r.input&&Object.assign($.input,r.input),$.cl.free=!0,u5=n.cam,s5=0,d5=f5=0,o7.title(!1),o7.end(null),o7.d.style.display=`none`,n.init&&n.init($),_5.full=!0,b9();for(let e=0;e<Math.round((r.sim||1)*60);e++)r.input&&Object.assign($.input,r.input),y9(1/60,null);n.do&&n.do($);for(let e=0;e<Math.round((n.w.after||0)*60);e++)y9(1/60,null);n.at=v8.stepw.at=null,nS()},setCam(e){u5=e},unfix(){u5=null,bx.init=!1},render:nS,newGame:g7,setSun:wx,async gpu(e=12){let t={};for(let n=0;n<e;n++){C9=[],y9(1/60,null),nS();let n=C9;C9=null;for(let[r,i]of n){for(let e=0;e<400&&!x9.getQueryParameter(i,x9.QUERY_RESULT_AVAILABLE);e++)await new Promise(e=>setTimeout(e,1));t[r]=(t[r]||0)+x9.getQueryParameter(i,x9.QUERY_RESULT)/1e6/e}}return{ms:t,total:Object.values(t).reduce((e,t)=>e+t,0),calls:vx.info.render.calls,tris:vx.info.render.triangles,size:[n7.w,n7.h]}},height(e){return e.map(e=>U(...e))}},dx.has(`shot`)?__game.shot(dx.get(`shot`)):(y9(1/60,null),nS()),window.__game.ready=!0;{let e=document.querySelector(`#ld`);e&&(e.style.opacity=0,setTimeout(()=>e.remove(),700))}requestAnimationFrame(e=>{rS=e,oS(e)});