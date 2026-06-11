import{s as Ue,r as si,u as ri,v as ni,w as ai,T as oi,o as Ne,b as li,t as hi,p as Gt,a as ci,f as Xt,c as ui,g as Yt,h as Ht,d as Ct,j as fi,k as Zt,i as Qt,x as di,Q as pi}from"./scheduler.CWxVNxnO.js";import{S as ke,i as Ge,a as Ve,t as qe,f as mi,b as gi,d as xi,m as yi,e as vi}from"./index.URqns744.js";import{h as Mi}from"./transform.CdOiP0Oe.js";import{w as We}from"./singletons.D2q5qJjW.js";class wi{constructor({autoplay:t=!0}={}){this.queue=[],this.last=performance.now(),this.autoplay=t,this.frame=this.frame.bind(this),typeof window<"u"&&requestAnimationFrame(this.frame)}frame(t){this.autoplay&&this.update(t),requestAnimationFrame(this.frame)}step(t){this.update(this.last+t)}update(t){let e=t-this.last;this.autoplay&&(e=Math.min(150,e)),this.last=t;for(let s=this.queue.length-1;s>=0;s--){let r=this.queue[s];if(r.fps){let n=t-r.last;if(this.autoplay&&(n=Math.min(r.delta*5,n)),n<r.delta)continue;r(n===1/0?r.delta:n,t,++r.frame),r.last=t;continue}r(e,t)}}add(t,e){e&&(t.fps=e,t.last=-1/0,t.frame=-1,t.delta=1e3/e),this.queue.includes(t)||this.queue.unshift(t)}remove(t){this.queue.includes(t)&&this.queue.splice(this.queue.indexOf(t),1)}}const bt=new wi,at={linear:function(i){return i},inQuad:function(i){return i*i},outQuad:function(i){return i*(2-i)},inOutQuad:function(i){return(i*=2)<1?.5*i*i:-.5*(--i*(i-2)-1)},inCubic:function(i){return i*i*i},outCubic:function(i){return--i*i*i+1},inOutCubic:function(i){return(i*=2)<1?.5*i*i*i:.5*((i-=2)*i*i+2)},inQuart:function(i){return i*i*i*i},outQuart:function(i){return 1- --i*i*i*i},inOutQuart:function(i){return(i*=2)<1?.5*i*i*i*i:-.5*((i-=2)*i*i*i-2)},inQuint:function(i){return i*i*i*i*i},outQuint:function(i){return--i*i*i*i*i+1},inOutQuint:function(i){return(i*=2)<1?.5*i*i*i*i*i:.5*((i-=2)*i*i*i*i+2)},inSine:function(i){return 1-Math.cos(i*Math.PI/2)},outSine:function(i){return Math.sin(i*Math.PI/2)},inOutSine:function(i){return .5*(1-Math.cos(Math.PI*i))},inExpo:function(i){return i===0?0:Math.pow(1024,i-1)},outExpo:function(i){return i===1?1:1-Math.pow(2,-10*i)},inOutExpo:function(i){return i===0?0:i===1?1:(i*=2)<1?.5*Math.pow(1024,i-1):.5*(-Math.pow(2,-10*(i-1))+2)},inCirc:function(i){return 1-Math.sqrt(1-i*i)},outCirc:function(i){return Math.sqrt(1- --i*i)},inOutCirc:function(i){return(i*=2)<1?-.5*(Math.sqrt(1-i*i)-1):.5*(Math.sqrt(1-(i-=2)*i)+1)},inElastic:function(i,t=1,e=.4){var s;return i===0?0:i===1?1:(!t||t<1?(t=1,s=e/4):s=e*Math.asin(1/t)/(2*Math.PI),-(t*Math.pow(2,10*(i-=1))*Math.sin((i-s)*(2*Math.PI)/e)))},outElastic:function(i,t=1,e=.4){var s;return i===0?0:i===1?1:(!t||t<1?(t=1,s=e/4):s=e*Math.asin(1/t)/(2*Math.PI),t*Math.pow(2,-10*i)*Math.sin((i-s)*(2*Math.PI)/e)+1)},inOutElastic:function(i,t=1,e=.4){var s;return i===0?0:i===1?1:(!t||t<1?(t=1,s=e/4):s=e*Math.asin(1/t)/(2*Math.PI),(i*=2)<1?-.5*(t*Math.pow(2,10*(i-=1))*Math.sin((i-s)*(2*Math.PI)/e)):t*Math.pow(2,-10*(i-=1))*Math.sin((i-s)*(2*Math.PI)/e)*.5+1)},inBack:function(i){var t=1.70158;return i*i*((t+1)*i-t)},outBack:function(i){var t=1.70158;return--i*i*((t+1)*i+t)+1},inOutBack:function(i){var t=2.5949095;return(i*=2)<1?.5*(i*i*((t+1)*i-t)):.5*((i-=2)*i*((t+1)*i+t)+2)},inBounce:function(i){return 1-at.outBounce(1-i)},outBounce:function(i){return i<1/2.75?7.5625*i*i:i<2/2.75?7.5625*(i-=1.5/2.75)*i+.75:i<2.5/2.75?7.5625*(i-=2.25/2.75)*i+.9375:7.5625*(i-=2.625/2.75)*i+.984375},inOutBounce:function(i){return i<.5?at.inBounce(i*2)*.5:at.outBounce(i*2-1)*.5+.5}};class Ei{constructor(t=bt){const e=this.queue=[];let s=this.defaultEase="outCubic";this.render=this.render.bind(this),t.add(this.render),this.Animate=class{constructor(r,n,a){if(r&&r.forEach&&typeof r[0]=="object")return this.stagger(r,n,a);this.elapsed=0,this.object=r,this.duration=n,this.delay=0,this.suffix={},this.from={},this.to=Object.assign({},a),["ease","delay","spring","damping","repeat","repeatDelay","yoyo","yoyoEase"].forEach(o=>{this.to[o]!==void 0&&(this[o]=this.to[o],delete this.to[o])}),at[this.ease]||(this.ease=s),this.yoyo&&(this.yoyoEase=at[this.yoyoEase]||(this.ease.includes("inOut")||this.ease==="linear"?at[this.ease]:this.ease.includes("out")?at[this.ease.replace("out","in")]:at[this.ease.replace("in","out")])),this.ease=at[this.ease],["update","complete"].forEach(o=>{this.to[o]!==void 0&&(this[o+"Callbacks"]||(this[o+"Callbacks"]=[]),this[o+"Callbacks"].push(this.to[o]),delete this.to[o])}),r&&!r._anims&&(Object.defineProperty(r,"_anims",{enumerable:!1,writable:!0}),r._anims={});for(const o in this.to)if(r._anims[o]&&r._anims[o].override(o),this.from[o]=r[o],r._anims[o]=this,typeof this.from[o]=="string"){const l=this.from[o].split(/([^\d-.]+)/);this.from[o]=Number.parseFloat(this.from[o]),typeof this.to[o]=="string"&&(this.to[o]=Number.parseFloat(this.to[o])),l.length>2&&(this.suffix[o]=l[l.length-2])}return e.push(this),this}update(r){this.elapsed+=r;const n=Math.max(0,Math.min(1,(this.elapsed-this.delay)/this.duration)),a=this.ease(n,this.spring,this.damping);for(const o in this.to)this.object[o]=this.from[o]+(this.to[o]-this.from[o])*a,this.suffix[o]&&(this.object[o]+=this.suffix[o]);this.updateCallbacks&&this.updateCallbacks.forEach(o=>o&&o(n)),n===1&&this.complete()}complete(){if(this.repeat){this.repeat>0&&this.repeat--,this.elapsed=0,this.delay=this.repeatDelay||0,this.yoyo&&this.reverse();return}for(const r in this.to)delete this.object._anims[r];this.stop(),this.completeCallbacks&&this.completeCallbacks.forEach(r=>r&&r()),this._promise&&this._promise.resolve()}stop(){e.includes(this)&&e.splice(e.indexOf(this),1)}stagger(r,n,a){const o=a.stagger||0,l=typeof a.stagger=="function"?a.stagger:(f,p)=>o<0?-o*(p-1)+o*f:o*f,h=a.staggerComplete;a.stagger&&delete a.stagger,a.staggerComplete&&delete a.staggerComplete;const c=a.delay||0;let u;const d=r.map((f,p)=>{a.delay=c+l(p,r.length);const g=new At(f,n,a);return(!u||a.delay>u.delay)&&(u=g),g});return h&&u.onComplete(h),d}reverse(){for(const n in this.to){const a=this.to[n];this.to[n]=this.from[n],this.from[n]=a}const r=this.ease;this.ease=this.yoyoEase,this.yoyoEase=r}override(r){delete this.from[r],delete this.to[r],Object.keys(this.to).length||this.stop()}onUpdate(r){return this.updateCallbacks||(this.updateCallbacks=[]),this.updateCallbacks.push(r),this}onComplete(r){return this.completeCallbacks||(this.completeCallbacks=[]),this.completeCallbacks.push(r),this}promise(){return this._promise?this._promise:this._promise=bi()}static clear(r){if(!(!r||!r._anims))for(const n in r._anims)r._anims[n].stop(),delete r._anims[n]}static setDefaultEase(r){s=r}},this.Timeout=(r,n,a)=>{const o={};n&&(o.complete=n),a&&(o.update=a);const l=new this.Animate(null,r,o),h=l.promise();return h.clear=l.stop.bind(l),h}}render(t,e){for(let s=this.queue.length-1;s>=0;s--){const r=this.queue[s];r.update&&r.update(t,e)}}}function bi(){let i;const t=new Promise(e=>i=e);return t.resolve=i,t}const{Animate:At,Timeout:pn}=new Ei;let Lt=class extends Array{constructor(t=0,e=t){return super(t,e),this}get x(){return this[0]}set x(t){this[0]=t}get y(){return this[1]}set y(t){this[1]=t}set(t,e=t){return t.length?this.copy(t):(this[0]=t,this[1]=e,this)}copy(t){return this[0]=t[0],this[1]=t[1],this}len(){return Math.sqrt(this[0]*this[0]+this[1]*this[1])}};class Ai{constructor(){const t=this;if(this.pixel=new Lt,this.normal=new Lt(.5),this.tilt=new Lt,this.normalFlip=new Lt(.5),!(typeof window<"u"))return;let s,r;n();function n(){window.addEventListener("pointerdown",o),window.addEventListener("pointermove",l),window.addEventListener("touchmove",l),window.addEventListener("pointerup",h),window.addEventListener("resize",a),window.addEventListener("orientationchange",a),a()}function a(){s=window.innerWidth,r=window.innerHeight}function o(u){c(u)}function l(u){c(u)}function h(){}function c(u){u.changedTouches&&u.changedTouches.length&&(u.x=u.changedTouches[0].pageX,u.y=u.changedTouches[0].pageY),u.x===void 0&&(u.x=u.pageX,u.y=u.pageY),t.pixel.set(u.x,u.y),t.normal.x=t.pixel.x/s,t.normal.y=t.pixel.y/r,t.normalFlip.x=t.normal.x,t.normalFlip.y=1-t.normal.y,t.tilt.x=t.normalFlip.x*2-1,t.tilt.y=t.normalFlip.y*2-1}}}const _i=new Ai;class Ri{constructor(){this.data={},this.events={}}link(t,e){Array.isArray(t)||(t=[t]);let s=!1;t.forEach(r=>{this.data[r]!==void 0&&(s=!0),this.events[r]||(this.events[r]=[]),this.events[r].push(e)}),s&&e&&e(this.data)}unlink(t,e){Array.isArray(t)||(t=[t]),t.forEach(s=>{this.events[s]&&this.events[s].includes(e)&&this.events[s].splice(this.events[s].indexOf(e),1)})}push(t,e){let s=[];for(let r in t){if(!e&&(typeof t[r]!="object"&&this.data[r]===t[r]||Array.isArray(t[r])&&wt(this.data[r],t[r]))){delete t[r];continue}this.events[r]&&this.events[r].forEach(n=>{s.includes(n)||s.push(n)})}Object.entries(t).length!==0&&(Object.assign(this.data,t),s.length&&s.forEach(r=>r&&r(this.data)))}}var Kt=Object.prototype.hasOwnProperty;function Jt(i,t,e){for(e of i.keys())if(wt(e,t))return e}function wt(i,t){var e,s,r;if(i===t)return!0;if(i&&t&&(e=i.constructor)===t.constructor){if(e===Date)return i.getTime()===t.getTime();if(e===RegExp)return i.toString()===t.toString();if(e===Array){if((s=i.length)===t.length)for(;s--&&wt(i[s],t[s]););return s===-1}if(e===Set){if(i.size!==t.size)return!1;for(s of i)if(r=s,r&&typeof r=="object"&&(r=Jt(t,r),!r)||!t.has(r))return!1;return!0}if(e===Map){if(i.size!==t.size)return!1;for(s of i)if(r=s[0],r&&typeof r=="object"&&(r=Jt(t,r),!r)||!wt(s[1],t.get(r)))return!1;return!0}if(e===ArrayBuffer)i=new Uint8Array(i),t=new Uint8Array(t);else if(e===DataView){if((s=i.byteLength)===t.byteLength)for(;s--&&i.getInt8(s)===t.getInt8(s););return s===-1}if(ArrayBuffer.isView(i)){if((s=i.byteLength)===t.byteLength)for(;s--&&i[s]===t[s];);return s===-1}if(!e||typeof i=="object"){s=0;for(e in i)if(Kt.call(i,e)&&++s&&!Kt.call(t,e)||!(e in t)||!wt(i[e],t[e]))return!1;return Object.keys(t).length===s}}return i!==i&&t!==t}let Ti=Date.now()%1e9;class ct{static sign(t){return t=+t,t===0||isNaN(t)?Number(t):t>0?1:-1}static round(t,e=0){let s=Math.pow(10,e);return Math.round(t*s)/s}static random(t,e,s=0){return typeof t>"u"?Math.random():t===e?t:(t=t||0,e=e||1,ct.round(t+Math.random()*(e-t),s))}static flip(t=-1,e=1){return Math.random()>.5?t:e}static degrees(t){return t*(180/Math.PI)}static radians(t){return t*(Math.PI/180)}static clamp(t,e=0,s=1){return Math.min(Math.max(t,Math.min(e,s)),Math.max(e,s))}static map(t,e=-1,s=1,r=0,n=1,a){const o=(t-e)*(n-r)/(s-e)+r;return a?ct.clamp(o,Math.min(r,n),Math.max(r,n)):o}static mix(t,e,s){return t*(1-s)+e*s}static step(t,e){return e<t?0:1}static smoothstep(t,e,s){const r=ct.clamp((s-t)/(e-t));return r*r*(3-2*r)}static fract(t){return t-Math.floor(t)}static mod(t,e){return(t%e+e)%e}static guid(){return(Math.random()*1e9>>>0)+Ti++}static padInt(t,e=2,s){s&&(t=Math.min(t,Math.pow(10,e)-1));let r=Math.floor(t).toString();return Math.pow(10,Math.max(0,e-r.length)).toString().slice(1)+r}static powerOfTwo(t){return Math.log2(t)%1===0}}class It{static shuffle(t){let e=t.length,s,r;for(;e!==0;)r=ct.random(0,e,0),e-=1,s=t[e],t[e]=t[r],t[r]=s;return t}static random(t,e){let s=ct.random(0,t.length-1);if(!e)return t[s];for(t.randomStore||(t.randomStore=[]),e=Math.min(e,t.length);~t.randomStore.indexOf(s);)(s+=1)>t.length-1&&(s=0);return t.randomStore.push(s),t.randomStore.length>=e&&t.randomStore.shift(),t[s]}static remove(t,e){const s=t.indexOf(e);if(~s)return t.splice(s,1)}static last(t){return t[t.length-1]}static filterList(t,e){for(let s=t.length-1;s>=0;s--)t[s].includes(e)||t.splice(s,1);return t}static excludeList(t,e){for(let s=t.length-1;s>=0;s--)t[s].includes(e)&&t.splice(s,1);return t}}class $t{static includes(t,e){if(!Array.isArray(e))return~t.indexOf(e);for(let s=e.length-1;s>=0;s--)if(~t.indexOf(e[s]))return!0;return!1}static includesAll(t,e){if(!Array.isArray(e))return~t.indexOf(e);for(let s=e.length-1;s>=0;s--)if(!~t.indexOf(e[s]))return!1;return!0}static equals(t,e){if(!Array.isArray(e))return t===e;for(let s=e.length-1;s>=0;s--)if(t===e[s])return t;return!1}static replaceAll(t,e,s){return t.split(e).join(s)}static delimit(t,e=","){return t.replace(/\B(?=(\d{3})+(?!\d))/g,e)}static capitalize(t){return t.charAt(0).toUpperCase()+t.slice(1)}}function Et(i){let t=i[0],e=i[1],s=i[2];return Math.sqrt(t*t+e*e+s*s)}function Vt(i,t){return i[0]=t[0],i[1]=t[1],i[2]=t[2],i}function Ci(i,t,e,s){return i[0]=t,i[1]=e,i[2]=s,i}function te(i,t,e){return i[0]=t[0]+e[0],i[1]=t[1]+e[1],i[2]=t[2]+e[2],i}function ee(i,t,e){return i[0]=t[0]-e[0],i[1]=t[1]-e[1],i[2]=t[2]-e[2],i}function Li(i,t,e){return i[0]=t[0]*e[0],i[1]=t[1]*e[1],i[2]=t[2]*e[2],i}function Ii(i,t,e){return i[0]=t[0]/e[0],i[1]=t[1]/e[1],i[2]=t[2]/e[2],i}function Bt(i,t,e){return i[0]=t[0]*e,i[1]=t[1]*e,i[2]=t[2]*e,i}function Pi(i,t){let e=t[0]-i[0],s=t[1]-i[1],r=t[2]-i[2];return Math.sqrt(e*e+s*s+r*r)}function Di(i,t){let e=t[0]-i[0],s=t[1]-i[1],r=t[2]-i[2];return e*e+s*s+r*r}function ie(i){let t=i[0],e=i[1],s=i[2];return t*t+e*e+s*s}function Fi(i,t){return i[0]=-t[0],i[1]=-t[1],i[2]=-t[2],i}function Si(i,t){return i[0]=1/t[0],i[1]=1/t[1],i[2]=1/t[2],i}function qt(i,t){let e=t[0],s=t[1],r=t[2],n=e*e+s*s+r*r;return n>0&&(n=1/Math.sqrt(n)),i[0]=t[0]*n,i[1]=t[1]*n,i[2]=t[2]*n,i}function je(i,t){return i[0]*t[0]+i[1]*t[1]+i[2]*t[2]}function se(i,t,e){let s=t[0],r=t[1],n=t[2],a=e[0],o=e[1],l=e[2];return i[0]=r*l-n*o,i[1]=n*a-s*l,i[2]=s*o-r*a,i}function Bi(i,t,e,s){let r=t[0],n=t[1],a=t[2];return i[0]=r+s*(e[0]-r),i[1]=n+s*(e[1]-n),i[2]=a+s*(e[2]-a),i}function Oi(i,t,e){let s=t[0],r=t[1],n=t[2],a=e[3]*s+e[7]*r+e[11]*n+e[15];return a=a||1,i[0]=(e[0]*s+e[4]*r+e[8]*n+e[12])/a,i[1]=(e[1]*s+e[5]*r+e[9]*n+e[13])/a,i[2]=(e[2]*s+e[6]*r+e[10]*n+e[14])/a,i}function zi(i,t,e){let s=t[0],r=t[1],n=t[2],a=e[3]*s+e[7]*r+e[11]*n+e[15];return a=a||1,i[0]=(e[0]*s+e[4]*r+e[8]*n)/a,i[1]=(e[1]*s+e[5]*r+e[9]*n)/a,i[2]=(e[2]*s+e[6]*r+e[10]*n)/a,i}function Ui(i,t,e){let s=t[0],r=t[1],n=t[2];return i[0]=s*e[0]+r*e[3]+n*e[6],i[1]=s*e[1]+r*e[4]+n*e[7],i[2]=s*e[2]+r*e[5]+n*e[8],i}function Ni(i,t,e){let s=t[0],r=t[1],n=t[2],a=e[0],o=e[1],l=e[2],h=e[3],c=o*n-l*r,u=l*s-a*n,d=a*r-o*s,f=o*d-l*u,p=l*c-a*d,g=a*u-o*c,x=h*2;return c*=x,u*=x,d*=x,f*=2,p*=2,g*=2,i[0]=s+c+f,i[1]=r+u+p,i[2]=n+d+g,i}const ki=function(){const i=[0,0,0],t=[0,0,0];return function(e,s){Vt(i,e),Vt(t,s),qt(i,i),qt(t,t);let r=je(i,t);return r>1?0:r<-1?Math.PI:Math.acos(r)}}();function Gi(i,t){return i[0]===t[0]&&i[1]===t[1]&&i[2]===t[2]}class S extends Array{constructor(t=0,e=t,s=t){return super(t,e,s),this}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(t){this[0]=t}set y(t){this[1]=t}set z(t){this[2]=t}set(t,e=t,s=t){return t.length?this.copy(t):(Ci(this,t,e,s),this)}copy(t){return Vt(this,t),this}add(t,e){return e?te(this,t,e):te(this,this,t),this}sub(t,e){return e?ee(this,t,e):ee(this,this,t),this}multiply(t){return t.length?Li(this,this,t):Bt(this,this,t),this}divide(t){return t.length?Ii(this,this,t):Bt(this,this,1/t),this}inverse(t=this){return Si(this,t),this}len(){return Et(this)}distance(t){return t?Pi(this,t):Et(this)}squaredLen(){return ie(this)}squaredDistance(t){return t?Di(this,t):ie(this)}negate(t=this){return Fi(this,t),this}cross(t,e){return e?se(this,t,e):se(this,this,t),this}scale(t){return Bt(this,this,t),this}normalize(){return qt(this,this),this}dot(t){return je(this,t)}equals(t){return Gi(this,t)}applyMatrix3(t){return Ui(this,this,t),this}applyMatrix4(t){return Oi(this,this,t),this}scaleRotateMatrix4(t){return zi(this,this,t),this}applyQuaternion(t){return Ni(this,this,t),this}angle(t){return ki(this,t)}lerp(t,e){return Bi(this,this,t,e),this}clone(){return new S(this[0],this[1],this[2])}fromArray(t,e=0){return this[0]=t[e],this[1]=t[e+1],this[2]=t[e+2],this}toArray(t=[],e=0){return t[e]=this[0],t[e+1]=this[1],t[e+2]=this[2],t}transformDirection(t){const e=this[0],s=this[1],r=this[2];return this[0]=t[0]*e+t[4]*s+t[8]*r,this[1]=t[1]*e+t[5]*s+t[9]*r,this[2]=t[2]*e+t[6]*s+t[10]*r,this.normalize()}}const re=new S;let Vi=1,qi=1,ne=!1;class vt{constructor(t,e={}){t.canvas||console.error("gl not passed as first argument to Geometry"),this.gl=t,this.attributes=e,this.id=Vi++,this.VAOs={},this.drawRange={start:0,count:0},this.instancedCount=0,this.gl.renderer.bindVertexArray(null),this.gl.renderer.currentGeometry=null,this.glState=this.gl.renderer.state;for(let s in e)this.addAttribute(s,e[s])}addAttribute(t,e){if(this.attributes[t]=e,e.id=qi++,e.size=e.size||1,e.type=e.type||(e.data.constructor===Float32Array?this.gl.FLOAT:e.data.constructor===Uint16Array?this.gl.UNSIGNED_SHORT:this.gl.UNSIGNED_INT),e.target=t==="index"?this.gl.ELEMENT_ARRAY_BUFFER:this.gl.ARRAY_BUFFER,e.normalized=e.normalized||!1,e.stride=e.stride||0,e.offset=e.offset||0,e.count=e.count||(e.stride?e.data.byteLength/e.stride:e.data.length/e.size),e.divisor=e.instanced||0,e.needsUpdate=!1,e.usage=e.usage||this.gl.STATIC_DRAW,e.buffer||this.updateAttribute(e),e.divisor){if(this.isInstanced=!0,this.instancedCount&&this.instancedCount!==e.count*e.divisor)return console.warn("geometry has multiple instanced buffers of different length"),this.instancedCount=Math.min(this.instancedCount,e.count*e.divisor);this.instancedCount=e.count*e.divisor}else t==="index"?this.drawRange.count=e.count:this.attributes.index||(this.drawRange.count=Math.max(this.drawRange.count,e.count))}updateAttribute(t){const e=!t.buffer;e&&(t.buffer=this.gl.createBuffer()),this.glState.boundBuffer!==t.buffer&&(this.gl.bindBuffer(t.target,t.buffer),this.glState.boundBuffer=t.buffer),e?this.gl.bufferData(t.target,t.data,t.usage):this.gl.bufferSubData(t.target,0,t.data),t.needsUpdate=!1}setIndex(t){this.addAttribute("index",t)}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}setInstancedCount(t){this.instancedCount=t}createVAO(t){this.VAOs[t.attributeOrder]=this.gl.renderer.createVertexArray(),this.gl.renderer.bindVertexArray(this.VAOs[t.attributeOrder]),this.bindAttributes(t)}bindAttributes(t){t.attributeLocations.forEach((e,{name:s,type:r})=>{if(!this.attributes[s]){console.warn(`active attribute ${s} not being supplied`);return}const n=this.attributes[s];this.gl.bindBuffer(n.target,n.buffer),this.glState.boundBuffer=n.buffer;let a=1;r===35674&&(a=2),r===35675&&(a=3),r===35676&&(a=4);const o=n.size/a,l=a===1?0:a*a*4,h=a===1?0:a*4;for(let c=0;c<a;c++)this.gl.vertexAttribPointer(e+c,o,n.type,n.normalized,n.stride+l,n.offset+c*h),this.gl.enableVertexAttribArray(e+c),this.gl.renderer.vertexAttribDivisor(e+c,n.divisor)}),this.attributes.index&&this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,this.attributes.index.buffer)}draw({program:t,mode:e=this.gl.TRIANGLES}){this.gl.renderer.currentGeometry!==`${this.id}_${t.attributeOrder}`&&(this.VAOs[t.attributeOrder]||this.createVAO(t),this.gl.renderer.bindVertexArray(this.VAOs[t.attributeOrder]),this.gl.renderer.currentGeometry=`${this.id}_${t.attributeOrder}`),t.attributeLocations.forEach((r,{name:n})=>{const a=this.attributes[n];a.needsUpdate&&this.updateAttribute(a)});let s=2;this.attributes.index?.type===this.gl.UNSIGNED_INT&&(s=4),this.isInstanced?this.attributes.index?this.gl.renderer.drawElementsInstanced(e,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*s,this.instancedCount):this.gl.renderer.drawArraysInstanced(e,this.drawRange.start,this.drawRange.count,this.instancedCount):this.attributes.index?this.gl.drawElements(e,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*s):this.gl.drawArrays(e,this.drawRange.start,this.drawRange.count)}getPosition(){const t=this.attributes.position;if(t.data)return t;if(!ne)return console.warn("No position buffer data found to compute bounds"),ne=!0}computeBoundingBox(t){t||(t=this.getPosition());const e=t.data,s=t.size;this.bounds||(this.bounds={min:new S,max:new S,center:new S,scale:new S,radius:1/0});const r=this.bounds.min,n=this.bounds.max,a=this.bounds.center,o=this.bounds.scale;r.set(1/0),n.set(-1/0);for(let l=0,h=e.length;l<h;l+=s){const c=e[l],u=e[l+1],d=e[l+2];r.x=Math.min(c,r.x),r.y=Math.min(u,r.y),r.z=Math.min(d,r.z),n.x=Math.max(c,n.x),n.y=Math.max(u,n.y),n.z=Math.max(d,n.z)}o.sub(n,r),a.add(r,n).divide(2)}computeBoundingSphere(t){t||(t=this.getPosition());const e=t.data,s=t.size;this.bounds||this.computeBoundingBox(t);let r=0;for(let n=0,a=e.length;n<a;n+=s)re.fromArray(e,n),r=Math.max(r,this.bounds.center.squaredDistance(re));this.bounds.radius=Math.sqrt(r)}remove(){for(let t in this.VAOs)this.gl.renderer.deleteVertexArray(this.VAOs[t]),delete this.VAOs[t];for(let t in this.attributes)this.gl.deleteBuffer(this.attributes[t].buffer),delete this.attributes[t]}}let Wi=1;const ae={};class ot{constructor(t,{vertex:e,fragment:s,uniforms:r={},transparent:n=!1,cullFace:a=t.BACK,frontFace:o=t.CCW,depthTest:l=!0,depthWrite:h=!0,depthFunc:c=t.LEQUAL}={}){t.canvas||console.error("gl not passed as first argument to Program"),this.gl=t,this.uniforms=r,this.id=Wi++,e||console.warn("vertex shader not supplied"),s||console.warn("fragment shader not supplied"),this.transparent=n,this.cullFace=a,this.frontFace=o,this.depthTest=l,this.depthWrite=h,this.depthFunc=c,this.blendFunc={},this.blendEquation={},this.transparent&&!this.blendFunc.src&&(this.gl.renderer.premultipliedAlpha?this.setBlendFunc(this.gl.ONE,this.gl.ONE_MINUS_SRC_ALPHA):this.setBlendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA)),this.vertexShader=t.createShader(t.VERTEX_SHADER),this.fragmentShader=t.createShader(t.FRAGMENT_SHADER),this.program=t.createProgram(),t.attachShader(this.program,this.vertexShader),t.attachShader(this.program,this.fragmentShader),this.setShaders({vertex:e,fragment:s})}setShaders({vertex:t,fragment:e}){if(t&&(this.gl.shaderSource(this.vertexShader,t),this.gl.compileShader(this.vertexShader),this.gl.getShaderInfoLog(this.vertexShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.vertexShader)}
Vertex Shader
${oe(t)}`)),e&&(this.gl.shaderSource(this.fragmentShader,e),this.gl.compileShader(this.fragmentShader),this.gl.getShaderInfoLog(this.fragmentShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.fragmentShader)}
Fragment Shader
${oe(e)}`)),this.gl.linkProgram(this.program),!this.gl.getProgramParameter(this.program,this.gl.LINK_STATUS))return console.warn(this.gl.getProgramInfoLog(this.program));this.uniformLocations=new Map;let s=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_UNIFORMS);for(let a=0;a<s;a++){let o=this.gl.getActiveUniform(this.program,a);this.uniformLocations.set(o,this.gl.getUniformLocation(this.program,o.name));const l=o.name.match(/(\w+)/g);o.uniformName=l[0],o.nameComponents=l.slice(1)}this.attributeLocations=new Map;const r=[],n=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){const o=this.gl.getActiveAttrib(this.program,a),l=this.gl.getAttribLocation(this.program,o.name);l!==-1&&(r[l]=o.name,this.attributeLocations.set(o,l))}this.attributeOrder=r.join("")}setBlendFunc(t,e,s,r){this.blendFunc.src=t,this.blendFunc.dst=e,this.blendFunc.srcAlpha=s,this.blendFunc.dstAlpha=r,t&&(this.transparent=!0)}setBlendEquation(t,e){this.blendEquation.modeRGB=t,this.blendEquation.modeAlpha=e}applyState(){this.depthTest?this.gl.renderer.enable(this.gl.DEPTH_TEST):this.gl.renderer.disable(this.gl.DEPTH_TEST),this.cullFace?this.gl.renderer.enable(this.gl.CULL_FACE):this.gl.renderer.disable(this.gl.CULL_FACE),this.blendFunc.src?this.gl.renderer.enable(this.gl.BLEND):this.gl.renderer.disable(this.gl.BLEND),this.cullFace&&this.gl.renderer.setCullFace(this.cullFace),this.gl.renderer.setFrontFace(this.frontFace),this.gl.renderer.setDepthMask(this.depthWrite),this.gl.renderer.setDepthFunc(this.depthFunc),this.blendFunc.src&&this.gl.renderer.setBlendFunc(this.blendFunc.src,this.blendFunc.dst,this.blendFunc.srcAlpha,this.blendFunc.dstAlpha),this.gl.renderer.setBlendEquation(this.blendEquation.modeRGB,this.blendEquation.modeAlpha)}use({flipFaces:t=!1}={}){let e=-1;this.gl.renderer.state.currentProgram===this.id||(this.gl.useProgram(this.program),this.gl.renderer.state.currentProgram=this.id),this.uniformLocations.forEach((r,n)=>{let a=this.uniforms[n.uniformName];for(const o of n.nameComponents){if(!a)break;if(o in a)a=a[o];else{if(Array.isArray(a.value))break;a=void 0;break}}if(!a)return le(`Active uniform ${n.name} has not been supplied`);if(a&&a.value===void 0)return le(`${n.name} uniform is missing a value parameter`);if(a.value.texture)return e=e+1,a.value.update(e),Ot(this.gl,n.type,r,e);if(a.value.length&&a.value[0].texture){const o=[];return a.value.forEach(l=>{e=e+1,l.update(e),o.push(e)}),Ot(this.gl,n.type,r,o)}Ot(this.gl,n.type,r,a.value)}),this.applyState(),t&&this.gl.renderer.setFrontFace(this.frontFace===this.gl.CCW?this.gl.CW:this.gl.CCW)}remove(){this.gl.deleteProgram(this.program)}}function Ot(i,t,e,s){s=s.length?ji(s):s;const r=i.renderer.state.uniformLocations.get(e);if(s.length)if(r===void 0||r.length!==s.length)i.renderer.state.uniformLocations.set(e,s.slice(0));else{if(Xi(r,s))return;r.set?r.set(s):Yi(r,s),i.renderer.state.uniformLocations.set(e,r)}else{if(r===s)return;i.renderer.state.uniformLocations.set(e,s)}switch(t){case 5126:return s.length?i.uniform1fv(e,s):i.uniform1f(e,s);case 35664:return i.uniform2fv(e,s);case 35665:return i.uniform3fv(e,s);case 35666:return i.uniform4fv(e,s);case 35670:case 5124:case 35678:case 36306:case 35680:return s.length?i.uniform1iv(e,s):i.uniform1i(e,s);case 35671:case 35667:return i.uniform2iv(e,s);case 35672:case 35668:return i.uniform3iv(e,s);case 35673:case 35669:return i.uniform4iv(e,s);case 35674:return i.uniformMatrix2fv(e,!1,s);case 35675:return i.uniformMatrix3fv(e,!1,s);case 35676:return i.uniformMatrix4fv(e,!1,s)}}function oe(i){let t=i.split(`
`);for(let e=0;e<t.length;e++)t[e]=e+1+": "+t[e];return t.join(`
`)}function ji(i){const t=i.length,e=i[0].length;if(e===void 0)return i;const s=t*e;let r=ae[s];r||(ae[s]=r=new Float32Array(s));for(let n=0;n<t;n++)r.set(i[n],n*e);return r}function Xi(i,t){if(i.length!==t.length)return!1;for(let e=0,s=i.length;e<s;e++)if(i[e]!==t[e])return!1;return!0}function Yi(i,t){for(let e=0,s=i.length;e<s;e++)i[e]=t[e]}let zt=0;function le(i){zt>100||(console.warn(i),zt++,zt>100&&console.warn("More than 100 program warnings - stopping logs."))}const Ut=new S;let Hi=1;class Zi{constructor({canvas:t=document.createElement("canvas"),width:e=300,height:s=150,dpr:r=1,alpha:n=!1,depth:a=!0,stencil:o=!1,antialias:l=!1,premultipliedAlpha:h=!1,preserveDrawingBuffer:c=!1,powerPreference:u="default",autoClear:d=!0,webgl:f=2}={}){const p={alpha:n,depth:a,stencil:o,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:u};this.dpr=r,this.alpha=n,this.color=!0,this.depth=a,this.stencil=o,this.premultipliedAlpha=h,this.autoClear=d,this.id=Hi++,f===2&&(this.gl=t.getContext("webgl2",p)),this.isWebgl2=!!this.gl,this.gl||(this.gl=t.getContext("webgl",p)),this.gl||console.error("unable to create webgl context"),this.gl.renderer=this,this.setSize(e,s),this.state={},this.state.blendFunc={src:this.gl.ONE,dst:this.gl.ZERO},this.state.blendEquation={modeRGB:this.gl.FUNC_ADD},this.state.cullFace=!1,this.state.frontFace=this.gl.CCW,this.state.depthMask=!0,this.state.depthFunc=this.gl.LEQUAL,this.state.premultiplyAlpha=!1,this.state.flipY=!1,this.state.unpackAlignment=4,this.state.framebuffer=null,this.state.viewport={x:0,y:0,width:null,height:null},this.state.textureUnits=[],this.state.activeTextureUnit=0,this.state.boundBuffer=null,this.state.uniformLocations=new Map,this.state.currentProgram=null,this.extensions={},this.isWebgl2?(this.getExtension("EXT_color_buffer_float"),this.getExtension("OES_texture_float_linear")):(this.getExtension("OES_texture_float"),this.getExtension("OES_texture_float_linear"),this.getExtension("OES_texture_half_float"),this.getExtension("OES_texture_half_float_linear"),this.getExtension("OES_element_index_uint"),this.getExtension("OES_standard_derivatives"),this.getExtension("EXT_sRGB"),this.getExtension("WEBGL_depth_texture"),this.getExtension("WEBGL_draw_buffers")),this.getExtension("WEBGL_compressed_texture_astc"),this.getExtension("EXT_texture_compression_bptc"),this.getExtension("WEBGL_compressed_texture_s3tc"),this.getExtension("WEBGL_compressed_texture_etc1"),this.getExtension("WEBGL_compressed_texture_pvrtc"),this.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"),this.vertexAttribDivisor=this.getExtension("ANGLE_instanced_arrays","vertexAttribDivisor","vertexAttribDivisorANGLE"),this.drawArraysInstanced=this.getExtension("ANGLE_instanced_arrays","drawArraysInstanced","drawArraysInstancedANGLE"),this.drawElementsInstanced=this.getExtension("ANGLE_instanced_arrays","drawElementsInstanced","drawElementsInstancedANGLE"),this.createVertexArray=this.getExtension("OES_vertex_array_object","createVertexArray","createVertexArrayOES"),this.bindVertexArray=this.getExtension("OES_vertex_array_object","bindVertexArray","bindVertexArrayOES"),this.deleteVertexArray=this.getExtension("OES_vertex_array_object","deleteVertexArray","deleteVertexArrayOES"),this.drawBuffers=this.getExtension("WEBGL_draw_buffers","drawBuffers","drawBuffersWEBGL"),this.parameters={},this.parameters.maxTextureUnits=this.gl.getParameter(this.gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),this.parameters.maxAnisotropy=this.getExtension("EXT_texture_filter_anisotropic")?this.gl.getParameter(this.getExtension("EXT_texture_filter_anisotropic").MAX_TEXTURE_MAX_ANISOTROPY_EXT):0}setSize(t,e){this.width=t,this.height=e,this.gl.canvas.width=t*this.dpr,this.gl.canvas.height=e*this.dpr,this.gl.canvas.style&&Object.assign(this.gl.canvas.style,{width:t+"px",height:e+"px"})}setViewport(t,e,s=0,r=0){this.state.viewport.width===t&&this.state.viewport.height===e||(this.state.viewport.width=t,this.state.viewport.height=e,this.state.viewport.x=s,this.state.viewport.y=r,this.gl.viewport(s,r,t,e))}setScissor(t,e,s=0,r=0){this.gl.scissor(s,r,t,e)}enable(t){this.state[t]!==!0&&(this.gl.enable(t),this.state[t]=!0)}disable(t){this.state[t]!==!1&&(this.gl.disable(t),this.state[t]=!1)}setBlendFunc(t,e,s,r){this.state.blendFunc.src===t&&this.state.blendFunc.dst===e&&this.state.blendFunc.srcAlpha===s&&this.state.blendFunc.dstAlpha===r||(this.state.blendFunc.src=t,this.state.blendFunc.dst=e,this.state.blendFunc.srcAlpha=s,this.state.blendFunc.dstAlpha=r,s!==void 0?this.gl.blendFuncSeparate(t,e,s,r):this.gl.blendFunc(t,e))}setBlendEquation(t,e){t=t||this.gl.FUNC_ADD,!(this.state.blendEquation.modeRGB===t&&this.state.blendEquation.modeAlpha===e)&&(this.state.blendEquation.modeRGB=t,this.state.blendEquation.modeAlpha=e,e!==void 0?this.gl.blendEquationSeparate(t,e):this.gl.blendEquation(t))}setCullFace(t){this.state.cullFace!==t&&(this.state.cullFace=t,this.gl.cullFace(t))}setFrontFace(t){this.state.frontFace!==t&&(this.state.frontFace=t,this.gl.frontFace(t))}setDepthMask(t){this.state.depthMask!==t&&(this.state.depthMask=t,this.gl.depthMask(t))}setDepthFunc(t){this.state.depthFunc!==t&&(this.state.depthFunc=t,this.gl.depthFunc(t))}activeTexture(t){this.state.activeTextureUnit!==t&&(this.state.activeTextureUnit=t,this.gl.activeTexture(this.gl.TEXTURE0+t))}bindFramebuffer({target:t=this.gl.FRAMEBUFFER,buffer:e=null}={}){this.state.framebuffer!==e&&(this.state.framebuffer=e,this.gl.bindFramebuffer(t,e))}getExtension(t,e,s){return e&&this.gl[e]?this.gl[e].bind(this.gl):(this.extensions[t]||(this.extensions[t]=this.gl.getExtension(t)),e?this.extensions[t]?this.extensions[t][s].bind(this.extensions[t]):null:this.extensions[t])}sortOpaque(t,e){return t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.program.id!==e.program.id?t.program.id-e.program.id:t.zDepth!==e.zDepth?t.zDepth-e.zDepth:e.id-t.id}sortTransparent(t,e){return t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.zDepth!==e.zDepth?e.zDepth-t.zDepth:e.id-t.id}sortUI(t,e){return t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.program.id!==e.program.id?t.program.id-e.program.id:e.id-t.id}getRenderList({scene:t,camera:e,frustumCull:s,sort:r}){let n=[];if(e&&s&&e.updateFrustum(),t.traverse(a=>{if(!a.visible)return!0;a.draw&&(s&&a.frustumCulled&&e&&!e.frustumIntersectsMesh(a)||n.push(a))}),r){const a=[],o=[],l=[];n.forEach(h=>{h.program.transparent?h.program.depthTest?o.push(h):l.push(h):a.push(h),h.zDepth=0,!(h.renderOrder!==0||!h.program.depthTest||!e)&&(h.worldMatrix.getTranslation(Ut),Ut.applyMatrix4(e.projectionViewMatrix),h.zDepth=Ut.z)}),a.sort(this.sortOpaque),o.sort(this.sortTransparent),l.sort(this.sortUI),n=a.concat(o,l)}return n}render({scene:t,camera:e,target:s=null,update:r=!0,sort:n=!0,frustumCull:a=!0,clear:o}){s===null?(this.bindFramebuffer(),this.setViewport(this.width*this.dpr,this.height*this.dpr)):(this.bindFramebuffer(s),this.setViewport(s.width,s.height)),(o||this.autoClear&&o!==!1)&&(this.depth&&(!s||s.depth)&&(this.enable(this.gl.DEPTH_TEST),this.setDepthMask(!0)),this.gl.clear((this.color?this.gl.COLOR_BUFFER_BIT:0)|(this.depth?this.gl.DEPTH_BUFFER_BIT:0)|(this.stencil?this.gl.STENCIL_BUFFER_BIT:0))),r&&t.updateMatrixWorld(),e&&e.updateMatrixWorld(),this.getRenderList({scene:t,camera:e,frustumCull:a,sort:n}).forEach(h=>{h.draw({camera:e})})}}function Xe(i,t){return i[0]=t[0],i[1]=t[1],i[2]=t[2],i[3]=t[3],i}function Ye(i,t,e,s,r){return i[0]=t,i[1]=e,i[2]=s,i[3]=r,i}function Qi(i,t,e){return i[0]=t[0]*e,i[1]=t[1]*e,i[2]=t[2]*e,i[3]=t[3]*e,i}function He(i,t){let e=t[0],s=t[1],r=t[2],n=t[3],a=e*e+s*s+r*r+n*n;return a>0&&(a=1/Math.sqrt(a)),i[0]=e*a,i[1]=s*a,i[2]=r*a,i[3]=n*a,i}function Ze(i,t){return i[0]*t[0]+i[1]*t[1]+i[2]*t[2]+i[3]*t[3]}function Ki(i){return i[0]=0,i[1]=0,i[2]=0,i[3]=1,i}function Ji(i,t,e){e=e*.5;let s=Math.sin(e);return i[0]=s*t[0],i[1]=s*t[1],i[2]=s*t[2],i[3]=Math.cos(e),i}function he(i,t,e){let s=t[0],r=t[1],n=t[2],a=t[3],o=e[0],l=e[1],h=e[2],c=e[3];return i[0]=s*c+a*o+r*h-n*l,i[1]=r*c+a*l+n*o-s*h,i[2]=n*c+a*h+s*l-r*o,i[3]=a*c-s*o-r*l-n*h,i}function $i(i,t,e){e*=.5;let s=t[0],r=t[1],n=t[2],a=t[3],o=Math.sin(e),l=Math.cos(e);return i[0]=s*l+a*o,i[1]=r*l+n*o,i[2]=n*l-r*o,i[3]=a*l-s*o,i}function ts(i,t,e){e*=.5;let s=t[0],r=t[1],n=t[2],a=t[3],o=Math.sin(e),l=Math.cos(e);return i[0]=s*l-n*o,i[1]=r*l+a*o,i[2]=n*l+s*o,i[3]=a*l-r*o,i}function es(i,t,e){e*=.5;let s=t[0],r=t[1],n=t[2],a=t[3],o=Math.sin(e),l=Math.cos(e);return i[0]=s*l+r*o,i[1]=r*l-s*o,i[2]=n*l+a*o,i[3]=a*l-n*o,i}function is(i,t,e,s){let r=t[0],n=t[1],a=t[2],o=t[3],l=e[0],h=e[1],c=e[2],u=e[3],d,f,p,g,x;return f=r*l+n*h+a*c+o*u,f<0&&(f=-f,l=-l,h=-h,c=-c,u=-u),1-f>1e-6?(d=Math.acos(f),p=Math.sin(d),g=Math.sin((1-s)*d)/p,x=Math.sin(s*d)/p):(g=1-s,x=s),i[0]=g*r+x*l,i[1]=g*n+x*h,i[2]=g*a+x*c,i[3]=g*o+x*u,i}function ss(i,t){let e=t[0],s=t[1],r=t[2],n=t[3],a=e*e+s*s+r*r+n*n,o=a?1/a:0;return i[0]=-e*o,i[1]=-s*o,i[2]=-r*o,i[3]=n*o,i}function rs(i,t){return i[0]=-t[0],i[1]=-t[1],i[2]=-t[2],i[3]=t[3],i}function ns(i,t){let e=t[0]+t[4]+t[8],s;if(e>0)s=Math.sqrt(e+1),i[3]=.5*s,s=.5/s,i[0]=(t[5]-t[7])*s,i[1]=(t[6]-t[2])*s,i[2]=(t[1]-t[3])*s;else{let r=0;t[4]>t[0]&&(r=1),t[8]>t[r*3+r]&&(r=2);let n=(r+1)%3,a=(r+2)%3;s=Math.sqrt(t[r*3+r]-t[n*3+n]-t[a*3+a]+1),i[r]=.5*s,s=.5/s,i[3]=(t[n*3+a]-t[a*3+n])*s,i[n]=(t[n*3+r]+t[r*3+n])*s,i[a]=(t[a*3+r]+t[r*3+a])*s}return i}function as(i,t,e="YXZ"){let s=Math.sin(t[0]*.5),r=Math.cos(t[0]*.5),n=Math.sin(t[1]*.5),a=Math.cos(t[1]*.5),o=Math.sin(t[2]*.5),l=Math.cos(t[2]*.5);return e==="XYZ"?(i[0]=s*a*l+r*n*o,i[1]=r*n*l-s*a*o,i[2]=r*a*o+s*n*l,i[3]=r*a*l-s*n*o):e==="YXZ"?(i[0]=s*a*l+r*n*o,i[1]=r*n*l-s*a*o,i[2]=r*a*o-s*n*l,i[3]=r*a*l+s*n*o):e==="ZXY"?(i[0]=s*a*l-r*n*o,i[1]=r*n*l+s*a*o,i[2]=r*a*o+s*n*l,i[3]=r*a*l-s*n*o):e==="ZYX"?(i[0]=s*a*l-r*n*o,i[1]=r*n*l+s*a*o,i[2]=r*a*o-s*n*l,i[3]=r*a*l+s*n*o):e==="YZX"?(i[0]=s*a*l+r*n*o,i[1]=r*n*l+s*a*o,i[2]=r*a*o-s*n*l,i[3]=r*a*l-s*n*o):e==="XZY"&&(i[0]=s*a*l-r*n*o,i[1]=r*n*l-s*a*o,i[2]=r*a*o+s*n*l,i[3]=r*a*l+s*n*o),i}const os=Xe,ls=Ye,hs=Ze,cs=He;class _t extends Array{constructor(t=0,e=0,s=0,r=1){super(t,e,s,r),this.onChange=()=>{},this._target=this;const n=["0","1","2","3"];return new Proxy(this,{set(a,o){const l=Reflect.set(...arguments);return l&&n.includes(o)&&a.onChange(),l}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}get w(){return this[3]}set x(t){this._target[0]=t,this.onChange()}set y(t){this._target[1]=t,this.onChange()}set z(t){this._target[2]=t,this.onChange()}set w(t){this._target[3]=t,this.onChange()}identity(){return Ki(this._target),this.onChange(),this}set(t,e,s,r){return t.length?this.copy(t):(ls(this._target,t,e,s,r),this.onChange(),this)}rotateX(t){return $i(this._target,this._target,t),this.onChange(),this}rotateY(t){return ts(this._target,this._target,t),this.onChange(),this}rotateZ(t){return es(this._target,this._target,t),this.onChange(),this}inverse(t=this._target){return ss(this._target,t),this.onChange(),this}conjugate(t=this._target){return rs(this._target,t),this.onChange(),this}copy(t){return os(this._target,t),this.onChange(),this}normalize(t=this._target){return cs(this._target,t),this.onChange(),this}multiply(t,e){return e?he(this._target,t,e):he(this._target,this._target,t),this.onChange(),this}dot(t){return hs(this._target,t)}fromMatrix3(t){return ns(this._target,t),this.onChange(),this}fromEuler(t,e){return as(this._target,t,t.order),e||this.onChange(),this}fromAxisAngle(t,e){return Ji(this._target,t,e),this.onChange(),this}slerp(t,e){return is(this._target,this._target,t,e),this.onChange(),this}fromArray(t,e=0){return this._target[0]=t[e],this._target[1]=t[e+1],this._target[2]=t[e+2],this._target[3]=t[e+3],this.onChange(),this}toArray(t=[],e=0){return t[e]=this[0],t[e+1]=this[1],t[e+2]=this[2],t[e+3]=this[3],t}}const us=1e-6;function fs(i,t){return i[0]=t[0],i[1]=t[1],i[2]=t[2],i[3]=t[3],i[4]=t[4],i[5]=t[5],i[6]=t[6],i[7]=t[7],i[8]=t[8],i[9]=t[9],i[10]=t[10],i[11]=t[11],i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15],i}function ds(i,t,e,s,r,n,a,o,l,h,c,u,d,f,p,g,x){return i[0]=t,i[1]=e,i[2]=s,i[3]=r,i[4]=n,i[5]=a,i[6]=o,i[7]=l,i[8]=h,i[9]=c,i[10]=u,i[11]=d,i[12]=f,i[13]=p,i[14]=g,i[15]=x,i}function ps(i){return i[0]=1,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=1,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=1,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,i}function ms(i,t){let e=t[0],s=t[1],r=t[2],n=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],p=t[12],g=t[13],x=t[14],m=t[15],E=e*o-s*a,y=e*l-r*a,b=e*h-n*a,w=s*l-r*o,v=s*h-n*o,_=r*h-n*l,R=c*g-u*p,A=c*x-d*p,P=c*m-f*p,D=u*x-d*g,F=u*m-f*g,L=d*m-f*x,C=E*L-y*F+b*D+w*P-v*A+_*R;return C?(C=1/C,i[0]=(o*L-l*F+h*D)*C,i[1]=(r*F-s*L-n*D)*C,i[2]=(g*_-x*v+m*w)*C,i[3]=(d*v-u*_-f*w)*C,i[4]=(l*P-a*L-h*A)*C,i[5]=(e*L-r*P+n*A)*C,i[6]=(x*b-p*_-m*y)*C,i[7]=(c*_-d*b+f*y)*C,i[8]=(a*F-o*P+h*R)*C,i[9]=(s*P-e*F-n*R)*C,i[10]=(p*v-g*b+m*E)*C,i[11]=(u*b-c*v-f*E)*C,i[12]=(o*A-a*D-l*R)*C,i[13]=(e*D-s*A+r*R)*C,i[14]=(g*y-p*w-x*E)*C,i[15]=(c*w-u*y+d*E)*C,i):null}function Qe(i){let t=i[0],e=i[1],s=i[2],r=i[3],n=i[4],a=i[5],o=i[6],l=i[7],h=i[8],c=i[9],u=i[10],d=i[11],f=i[12],p=i[13],g=i[14],x=i[15],m=t*a-e*n,E=t*o-s*n,y=t*l-r*n,b=e*o-s*a,w=e*l-r*a,v=s*l-r*o,_=h*p-c*f,R=h*g-u*f,A=h*x-d*f,P=c*g-u*p,D=c*x-d*p,F=u*x-d*g;return m*F-E*D+y*P+b*A-w*R+v*_}function ce(i,t,e){let s=t[0],r=t[1],n=t[2],a=t[3],o=t[4],l=t[5],h=t[6],c=t[7],u=t[8],d=t[9],f=t[10],p=t[11],g=t[12],x=t[13],m=t[14],E=t[15],y=e[0],b=e[1],w=e[2],v=e[3];return i[0]=y*s+b*o+w*u+v*g,i[1]=y*r+b*l+w*d+v*x,i[2]=y*n+b*h+w*f+v*m,i[3]=y*a+b*c+w*p+v*E,y=e[4],b=e[5],w=e[6],v=e[7],i[4]=y*s+b*o+w*u+v*g,i[5]=y*r+b*l+w*d+v*x,i[6]=y*n+b*h+w*f+v*m,i[7]=y*a+b*c+w*p+v*E,y=e[8],b=e[9],w=e[10],v=e[11],i[8]=y*s+b*o+w*u+v*g,i[9]=y*r+b*l+w*d+v*x,i[10]=y*n+b*h+w*f+v*m,i[11]=y*a+b*c+w*p+v*E,y=e[12],b=e[13],w=e[14],v=e[15],i[12]=y*s+b*o+w*u+v*g,i[13]=y*r+b*l+w*d+v*x,i[14]=y*n+b*h+w*f+v*m,i[15]=y*a+b*c+w*p+v*E,i}function gs(i,t,e){let s=e[0],r=e[1],n=e[2],a,o,l,h,c,u,d,f,p,g,x,m;return t===i?(i[12]=t[0]*s+t[4]*r+t[8]*n+t[12],i[13]=t[1]*s+t[5]*r+t[9]*n+t[13],i[14]=t[2]*s+t[6]*r+t[10]*n+t[14],i[15]=t[3]*s+t[7]*r+t[11]*n+t[15]):(a=t[0],o=t[1],l=t[2],h=t[3],c=t[4],u=t[5],d=t[6],f=t[7],p=t[8],g=t[9],x=t[10],m=t[11],i[0]=a,i[1]=o,i[2]=l,i[3]=h,i[4]=c,i[5]=u,i[6]=d,i[7]=f,i[8]=p,i[9]=g,i[10]=x,i[11]=m,i[12]=a*s+c*r+p*n+t[12],i[13]=o*s+u*r+g*n+t[13],i[14]=l*s+d*r+x*n+t[14],i[15]=h*s+f*r+m*n+t[15]),i}function xs(i,t,e){let s=e[0],r=e[1],n=e[2];return i[0]=t[0]*s,i[1]=t[1]*s,i[2]=t[2]*s,i[3]=t[3]*s,i[4]=t[4]*r,i[5]=t[5]*r,i[6]=t[6]*r,i[7]=t[7]*r,i[8]=t[8]*n,i[9]=t[9]*n,i[10]=t[10]*n,i[11]=t[11]*n,i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15],i}function ys(i,t,e,s){let r=s[0],n=s[1],a=s[2],o=Math.hypot(r,n,a),l,h,c,u,d,f,p,g,x,m,E,y,b,w,v,_,R,A,P,D,F,L,C,k;return Math.abs(o)<us?null:(o=1/o,r*=o,n*=o,a*=o,l=Math.sin(e),h=Math.cos(e),c=1-h,u=t[0],d=t[1],f=t[2],p=t[3],g=t[4],x=t[5],m=t[6],E=t[7],y=t[8],b=t[9],w=t[10],v=t[11],_=r*r*c+h,R=n*r*c+a*l,A=a*r*c-n*l,P=r*n*c-a*l,D=n*n*c+h,F=a*n*c+r*l,L=r*a*c+n*l,C=n*a*c-r*l,k=a*a*c+h,i[0]=u*_+g*R+y*A,i[1]=d*_+x*R+b*A,i[2]=f*_+m*R+w*A,i[3]=p*_+E*R+v*A,i[4]=u*P+g*D+y*F,i[5]=d*P+x*D+b*F,i[6]=f*P+m*D+w*F,i[7]=p*P+E*D+v*F,i[8]=u*L+g*C+y*k,i[9]=d*L+x*C+b*k,i[10]=f*L+m*C+w*k,i[11]=p*L+E*C+v*k,t!==i&&(i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15]),i)}function vs(i,t){return i[0]=t[12],i[1]=t[13],i[2]=t[14],i}function Ke(i,t){let e=t[0],s=t[1],r=t[2],n=t[4],a=t[5],o=t[6],l=t[8],h=t[9],c=t[10];return i[0]=Math.hypot(e,s,r),i[1]=Math.hypot(n,a,o),i[2]=Math.hypot(l,h,c),i}function Ms(i){let t=i[0],e=i[1],s=i[2],r=i[4],n=i[5],a=i[6],o=i[8],l=i[9],h=i[10];const c=t*t+e*e+s*s,u=r*r+n*n+a*a,d=o*o+l*l+h*h;return Math.sqrt(Math.max(c,u,d))}const Je=function(){const i=[1,1,1];return function(t,e){let s=i;Ke(s,e);let r=1/s[0],n=1/s[1],a=1/s[2],o=e[0]*r,l=e[1]*n,h=e[2]*a,c=e[4]*r,u=e[5]*n,d=e[6]*a,f=e[8]*r,p=e[9]*n,g=e[10]*a,x=o+u+g,m=0;return x>0?(m=Math.sqrt(x+1)*2,t[3]=.25*m,t[0]=(d-p)/m,t[1]=(f-h)/m,t[2]=(l-c)/m):o>u&&o>g?(m=Math.sqrt(1+o-u-g)*2,t[3]=(d-p)/m,t[0]=.25*m,t[1]=(l+c)/m,t[2]=(f+h)/m):u>g?(m=Math.sqrt(1+u-o-g)*2,t[3]=(f-h)/m,t[0]=(l+c)/m,t[1]=.25*m,t[2]=(d+p)/m):(m=Math.sqrt(1+g-o-u)*2,t[3]=(l-c)/m,t[0]=(f+h)/m,t[1]=(d+p)/m,t[2]=.25*m),t}}();function ws(i,t,e,s){let r=Et([i[0],i[1],i[2]]);const n=Et([i[4],i[5],i[6]]),a=Et([i[8],i[9],i[10]]);Qe(i)<0&&(r=-r),e[0]=i[12],e[1]=i[13],e[2]=i[14];const l=i.slice(),h=1/r,c=1/n,u=1/a;l[0]*=h,l[1]*=h,l[2]*=h,l[4]*=c,l[5]*=c,l[6]*=c,l[8]*=u,l[9]*=u,l[10]*=u,Je(t,l),s[0]=r,s[1]=n,s[2]=a}function Es(i,t,e,s){const r=i,n=t[0],a=t[1],o=t[2],l=t[3],h=n+n,c=a+a,u=o+o,d=n*h,f=n*c,p=n*u,g=a*c,x=a*u,m=o*u,E=l*h,y=l*c,b=l*u,w=s[0],v=s[1],_=s[2];return r[0]=(1-(g+m))*w,r[1]=(f+b)*w,r[2]=(p-y)*w,r[3]=0,r[4]=(f-b)*v,r[5]=(1-(d+m))*v,r[6]=(x+E)*v,r[7]=0,r[8]=(p+y)*_,r[9]=(x-E)*_,r[10]=(1-(d+g))*_,r[11]=0,r[12]=e[0],r[13]=e[1],r[14]=e[2],r[15]=1,r}function bs(i,t){let e=t[0],s=t[1],r=t[2],n=t[3],a=e+e,o=s+s,l=r+r,h=e*a,c=s*a,u=s*o,d=r*a,f=r*o,p=r*l,g=n*a,x=n*o,m=n*l;return i[0]=1-u-p,i[1]=c+m,i[2]=d-x,i[3]=0,i[4]=c-m,i[5]=1-h-p,i[6]=f+g,i[7]=0,i[8]=d+x,i[9]=f-g,i[10]=1-h-u,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,i}function As(i,t,e,s,r){let n=1/Math.tan(t/2),a=1/(s-r);return i[0]=n/e,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=n,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=(r+s)*a,i[11]=-1,i[12]=0,i[13]=0,i[14]=2*r*s*a,i[15]=0,i}function _s(i,t,e,s,r,n,a){let o=1/(t-e),l=1/(s-r),h=1/(n-a);return i[0]=-2*o,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=-2*l,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=2*h,i[11]=0,i[12]=(t+e)*o,i[13]=(r+s)*l,i[14]=(a+n)*h,i[15]=1,i}function Rs(i,t,e,s){let r=t[0],n=t[1],a=t[2],o=s[0],l=s[1],h=s[2],c=r-e[0],u=n-e[1],d=a-e[2],f=c*c+u*u+d*d;f===0?d=1:(f=1/Math.sqrt(f),c*=f,u*=f,d*=f);let p=l*d-h*u,g=h*c-o*d,x=o*u-l*c;return f=p*p+g*g+x*x,f===0&&(h?o+=1e-6:l?h+=1e-6:l+=1e-6,p=l*d-h*u,g=h*c-o*d,x=o*u-l*c,f=p*p+g*g+x*x),f=1/Math.sqrt(f),p*=f,g*=f,x*=f,i[0]=p,i[1]=g,i[2]=x,i[3]=0,i[4]=u*x-d*g,i[5]=d*p-c*x,i[6]=c*g-u*p,i[7]=0,i[8]=c,i[9]=u,i[10]=d,i[11]=0,i[12]=r,i[13]=n,i[14]=a,i[15]=1,i}function ue(i,t,e){return i[0]=t[0]+e[0],i[1]=t[1]+e[1],i[2]=t[2]+e[2],i[3]=t[3]+e[3],i[4]=t[4]+e[4],i[5]=t[5]+e[5],i[6]=t[6]+e[6],i[7]=t[7]+e[7],i[8]=t[8]+e[8],i[9]=t[9]+e[9],i[10]=t[10]+e[10],i[11]=t[11]+e[11],i[12]=t[12]+e[12],i[13]=t[13]+e[13],i[14]=t[14]+e[14],i[15]=t[15]+e[15],i}function fe(i,t,e){return i[0]=t[0]-e[0],i[1]=t[1]-e[1],i[2]=t[2]-e[2],i[3]=t[3]-e[3],i[4]=t[4]-e[4],i[5]=t[5]-e[5],i[6]=t[6]-e[6],i[7]=t[7]-e[7],i[8]=t[8]-e[8],i[9]=t[9]-e[9],i[10]=t[10]-e[10],i[11]=t[11]-e[11],i[12]=t[12]-e[12],i[13]=t[13]-e[13],i[14]=t[14]-e[14],i[15]=t[15]-e[15],i}function Ts(i,t,e){return i[0]=t[0]*e,i[1]=t[1]*e,i[2]=t[2]*e,i[3]=t[3]*e,i[4]=t[4]*e,i[5]=t[5]*e,i[6]=t[6]*e,i[7]=t[7]*e,i[8]=t[8]*e,i[9]=t[9]*e,i[10]=t[10]*e,i[11]=t[11]*e,i[12]=t[12]*e,i[13]=t[13]*e,i[14]=t[14]*e,i[15]=t[15]*e,i}class nt extends Array{constructor(t=1,e=0,s=0,r=0,n=0,a=1,o=0,l=0,h=0,c=0,u=1,d=0,f=0,p=0,g=0,x=1){return super(t,e,s,r,n,a,o,l,h,c,u,d,f,p,g,x),this}get x(){return this[12]}get y(){return this[13]}get z(){return this[14]}get w(){return this[15]}set x(t){this[12]=t}set y(t){this[13]=t}set z(t){this[14]=t}set w(t){this[15]=t}set(t,e,s,r,n,a,o,l,h,c,u,d,f,p,g,x){return t.length?this.copy(t):(ds(this,t,e,s,r,n,a,o,l,h,c,u,d,f,p,g,x),this)}translate(t,e=this){return gs(this,e,t),this}rotate(t,e,s=this){return ys(this,s,t,e),this}scale(t,e=this){return xs(this,e,typeof t=="number"?[t,t,t]:t),this}add(t,e){return e?ue(this,t,e):ue(this,this,t),this}sub(t,e){return e?fe(this,t,e):fe(this,this,t),this}multiply(t,e){return t.length?e?ce(this,t,e):ce(this,this,t):Ts(this,this,t),this}identity(){return ps(this),this}copy(t){return fs(this,t),this}fromPerspective({fov:t,aspect:e,near:s,far:r}={}){return As(this,t,e,s,r),this}fromOrthogonal({left:t,right:e,bottom:s,top:r,near:n,far:a}){return _s(this,t,e,s,r,n,a),this}fromQuaternion(t){return bs(this,t),this}setPosition(t){return this.x=t[0],this.y=t[1],this.z=t[2],this}inverse(t=this){return ms(this,t),this}compose(t,e,s){return Es(this,t,e,s),this}decompose(t,e,s){return ws(this,t,e,s),this}getRotation(t){return Je(t,this),this}getTranslation(t){return vs(t,this),this}getScaling(t){return Ke(t,this),this}getMaxScaleOnAxis(){return Ms(this)}lookAt(t,e,s){return Rs(this,t,e,s),this}determinant(){return Qe(this)}fromArray(t,e=0){return this[0]=t[e],this[1]=t[e+1],this[2]=t[e+2],this[3]=t[e+3],this[4]=t[e+4],this[5]=t[e+5],this[6]=t[e+6],this[7]=t[e+7],this[8]=t[e+8],this[9]=t[e+9],this[10]=t[e+10],this[11]=t[e+11],this[12]=t[e+12],this[13]=t[e+13],this[14]=t[e+14],this[15]=t[e+15],this}toArray(t=[],e=0){return t[e]=this[0],t[e+1]=this[1],t[e+2]=this[2],t[e+3]=this[3],t[e+4]=this[4],t[e+5]=this[5],t[e+6]=this[6],t[e+7]=this[7],t[e+8]=this[8],t[e+9]=this[9],t[e+10]=this[10],t[e+11]=this[11],t[e+12]=this[12],t[e+13]=this[13],t[e+14]=this[14],t[e+15]=this[15],t}}function Cs(i,t,e="YXZ"){return e==="XYZ"?(i[1]=Math.asin(Math.min(Math.max(t[8],-1),1)),Math.abs(t[8])<.99999?(i[0]=Math.atan2(-t[9],t[10]),i[2]=Math.atan2(-t[4],t[0])):(i[0]=Math.atan2(t[6],t[5]),i[2]=0)):e==="YXZ"?(i[0]=Math.asin(-Math.min(Math.max(t[9],-1),1)),Math.abs(t[9])<.99999?(i[1]=Math.atan2(t[8],t[10]),i[2]=Math.atan2(t[1],t[5])):(i[1]=Math.atan2(-t[2],t[0]),i[2]=0)):e==="ZXY"?(i[0]=Math.asin(Math.min(Math.max(t[6],-1),1)),Math.abs(t[6])<.99999?(i[1]=Math.atan2(-t[2],t[10]),i[2]=Math.atan2(-t[4],t[5])):(i[1]=0,i[2]=Math.atan2(t[1],t[0]))):e==="ZYX"?(i[1]=Math.asin(-Math.min(Math.max(t[2],-1),1)),Math.abs(t[2])<.99999?(i[0]=Math.atan2(t[6],t[10]),i[2]=Math.atan2(t[1],t[0])):(i[0]=0,i[2]=Math.atan2(-t[4],t[5]))):e==="YZX"?(i[2]=Math.asin(Math.min(Math.max(t[1],-1),1)),Math.abs(t[1])<.99999?(i[0]=Math.atan2(-t[9],t[5]),i[1]=Math.atan2(-t[2],t[0])):(i[0]=0,i[1]=Math.atan2(t[8],t[10]))):e==="XZY"&&(i[2]=Math.asin(-Math.min(Math.max(t[4],-1),1)),Math.abs(t[4])<.99999?(i[0]=Math.atan2(t[6],t[5]),i[1]=Math.atan2(t[8],t[0])):(i[0]=Math.atan2(-t[9],t[10]),i[1]=0)),i}const de=new nt;class Ls extends Array{constructor(t=0,e=t,s=t,r="YXZ"){super(t,e,s),this.order=r,this.onChange=()=>{},this._target=this;const n=["0","1","2"];return new Proxy(this,{set(a,o){const l=Reflect.set(...arguments);return l&&n.includes(o)&&a.onChange(),l}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(t){this._target[0]=t,this.onChange()}set y(t){this._target[1]=t,this.onChange()}set z(t){this._target[2]=t,this.onChange()}set(t,e=t,s=t){return t.length?this.copy(t):(this._target[0]=t,this._target[1]=e,this._target[2]=s,this.onChange(),this)}copy(t){return this._target[0]=t[0],this._target[1]=t[1],this._target[2]=t[2],this.onChange(),this}reorder(t){return this._target.order=t,this.onChange(),this}fromRotationMatrix(t,e=this.order){return Cs(this._target,t,e),this.onChange(),this}fromQuaternion(t,e=this.order,s){return de.fromQuaternion(t),this._target.fromRotationMatrix(de,e),s||this.onChange(),this}fromArray(t,e=0){return this._target[0]=t[e],this._target[1]=t[e+1],this._target[2]=t[e+2],this}toArray(t=[],e=0){return t[e]=this[0],t[e+1]=this[1],t[e+2]=this[2],t}}class it{constructor(){this.parent=null,this.children=[],this.visible=!0,this.matrix=new nt,this.worldMatrix=new nt,this.matrixAutoUpdate=!0,this.worldMatrixNeedsUpdate=!1,this.position=new S,this.quaternion=new _t,this.scale=new S(1),this.rotation=new Ls,this.up=new S(0,1,0),this.rotation._target.onChange=()=>this.quaternion.fromEuler(this.rotation,!0),this.quaternion._target.onChange=()=>this.rotation.fromQuaternion(this.quaternion,void 0,!0)}setParent(t,e=!0){this.parent&&t!==this.parent&&this.parent.removeChild(this,!1),this.parent=t,e&&t&&t.addChild(this,!1)}addChild(t,e=!0){~this.children.indexOf(t)||this.children.push(t),e&&t.setParent(this,!1)}removeChild(t,e=!0){~this.children.indexOf(t)&&this.children.splice(this.children.indexOf(t),1),e&&t.setParent(null,!1)}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.worldMatrixNeedsUpdate||t)&&(this.parent===null?this.worldMatrix.copy(this.matrix):this.worldMatrix.multiply(this.parent.worldMatrix,this.matrix),this.worldMatrixNeedsUpdate=!1,t=!0);for(let e=0,s=this.children.length;e<s;e++)this.children[e].updateMatrixWorld(t)}updateMatrix(){this.matrix.compose(this.quaternion,this.position,this.scale),this.worldMatrixNeedsUpdate=!0}traverse(t){if(!t(this))for(let e=0,s=this.children.length;e<s;e++)this.children[e].traverse(t)}decompose(){this.matrix.decompose(this.quaternion._target,this.position,this.scale),this.rotation.fromQuaternion(this.quaternion)}lookAt(t,e=!1){e?this.matrix.lookAt(this.position,t,this.up):this.matrix.lookAt(t,this.position,this.up),this.matrix.getRotation(this.quaternion._target),this.rotation.fromQuaternion(this.quaternion)}}const Is=new nt,Ps=new S,Ds=new S;class Fs extends it{constructor(t,{near:e=.1,far:s=100,fov:r=45,aspect:n=1,left:a,right:o,bottom:l,top:h,zoom:c=1}={}){super(),Object.assign(this,{near:e,far:s,fov:r,aspect:n,left:a,right:o,bottom:l,top:h,zoom:c}),this.projectionMatrix=new nt,this.viewMatrix=new nt,this.projectionViewMatrix=new nt,this.worldPosition=new S,this.type=a||o?"orthographic":"perspective",this.type==="orthographic"?this.orthographic():this.perspective()}perspective({near:t=this.near,far:e=this.far,fov:s=this.fov,aspect:r=this.aspect}={}){return Object.assign(this,{near:t,far:e,fov:s,aspect:r}),this.projectionMatrix.fromPerspective({fov:s*(Math.PI/180),aspect:r,near:t,far:e}),this.type="perspective",this}orthographic({near:t=this.near,far:e=this.far,left:s=this.left||-1,right:r=this.right||1,bottom:n=this.bottom||-1,top:a=this.top||1,zoom:o=this.zoom}={}){return Object.assign(this,{near:t,far:e,left:s,right:r,bottom:n,top:a,zoom:o}),s/=o,r/=o,n/=o,a/=o,this.projectionMatrix.fromOrthogonal({left:s,right:r,bottom:n,top:a,near:t,far:e}),this.type="orthographic",this}updateMatrixWorld(){return super.updateMatrixWorld(),this.viewMatrix.inverse(this.worldMatrix),this.worldMatrix.getTranslation(this.worldPosition),this.projectionViewMatrix.multiply(this.projectionMatrix,this.viewMatrix),this}lookAt(t){return super.lookAt(t,!0),this}project(t){return t.applyMatrix4(this.viewMatrix),t.applyMatrix4(this.projectionMatrix),this}unproject(t){return t.applyMatrix4(Is.inverse(this.projectionMatrix)),t.applyMatrix4(this.worldMatrix),this}updateFrustum(){this.frustum||(this.frustum=[new S,new S,new S,new S,new S,new S]);const t=this.projectionViewMatrix;this.frustum[0].set(t[3]-t[0],t[7]-t[4],t[11]-t[8]).constant=t[15]-t[12],this.frustum[1].set(t[3]+t[0],t[7]+t[4],t[11]+t[8]).constant=t[15]+t[12],this.frustum[2].set(t[3]+t[1],t[7]+t[5],t[11]+t[9]).constant=t[15]+t[13],this.frustum[3].set(t[3]-t[1],t[7]-t[5],t[11]-t[9]).constant=t[15]-t[13],this.frustum[4].set(t[3]-t[2],t[7]-t[6],t[11]-t[10]).constant=t[15]-t[14],this.frustum[5].set(t[3]+t[2],t[7]+t[6],t[11]+t[10]).constant=t[15]+t[14];for(let e=0;e<6;e++){const s=1/this.frustum[e].distance();this.frustum[e].multiply(s),this.frustum[e].constant*=s}}frustumIntersectsMesh(t,e=t.worldMatrix){if(!t.geometry.attributes.position||((!t.geometry.bounds||t.geometry.bounds.radius===1/0)&&t.geometry.computeBoundingSphere(),!t.geometry.bounds))return!0;const s=Ps;s.copy(t.geometry.bounds.center),s.applyMatrix4(e);const r=t.geometry.bounds.radius*e.getMaxScaleOnAxis();return this.frustumIntersectsSphere(s,r)}frustumIntersectsSphere(t,e){const s=Ds;for(let r=0;r<6;r++){const n=this.frustum[r];if(s.copy(n).dot(t)+n.constant<-e)return!1}return!0}}function Ss(i,t){return i[0]=t[0],i[1]=t[1],i[2]=t[2],i[3]=t[4],i[4]=t[5],i[5]=t[6],i[6]=t[8],i[7]=t[9],i[8]=t[10],i}function Bs(i,t){let e=t[0],s=t[1],r=t[2],n=t[3],a=e+e,o=s+s,l=r+r,h=e*a,c=s*a,u=s*o,d=r*a,f=r*o,p=r*l,g=n*a,x=n*o,m=n*l;return i[0]=1-u-p,i[3]=c-m,i[6]=d+x,i[1]=c+m,i[4]=1-h-p,i[7]=f-g,i[2]=d-x,i[5]=f+g,i[8]=1-h-u,i}function Os(i,t){return i[0]=t[0],i[1]=t[1],i[2]=t[2],i[3]=t[3],i[4]=t[4],i[5]=t[5],i[6]=t[6],i[7]=t[7],i[8]=t[8],i}function zs(i,t,e,s,r,n,a,o,l,h){return i[0]=t,i[1]=e,i[2]=s,i[3]=r,i[4]=n,i[5]=a,i[6]=o,i[7]=l,i[8]=h,i}function Us(i){return i[0]=1,i[1]=0,i[2]=0,i[3]=0,i[4]=1,i[5]=0,i[6]=0,i[7]=0,i[8]=1,i}function Ns(i,t){let e=t[0],s=t[1],r=t[2],n=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*a-o*h,d=-c*n+o*l,f=h*n-a*l,p=e*u+s*d+r*f;return p?(p=1/p,i[0]=u*p,i[1]=(-c*s+r*h)*p,i[2]=(o*s-r*a)*p,i[3]=d*p,i[4]=(c*e-r*l)*p,i[5]=(-o*e+r*n)*p,i[6]=f*p,i[7]=(-h*e+s*l)*p,i[8]=(a*e-s*n)*p,i):null}function pe(i,t,e){let s=t[0],r=t[1],n=t[2],a=t[3],o=t[4],l=t[5],h=t[6],c=t[7],u=t[8],d=e[0],f=e[1],p=e[2],g=e[3],x=e[4],m=e[5],E=e[6],y=e[7],b=e[8];return i[0]=d*s+f*a+p*h,i[1]=d*r+f*o+p*c,i[2]=d*n+f*l+p*u,i[3]=g*s+x*a+m*h,i[4]=g*r+x*o+m*c,i[5]=g*n+x*l+m*u,i[6]=E*s+y*a+b*h,i[7]=E*r+y*o+b*c,i[8]=E*n+y*l+b*u,i}function ks(i,t,e){let s=t[0],r=t[1],n=t[2],a=t[3],o=t[4],l=t[5],h=t[6],c=t[7],u=t[8],d=e[0],f=e[1];return i[0]=s,i[1]=r,i[2]=n,i[3]=a,i[4]=o,i[5]=l,i[6]=d*s+f*a+h,i[7]=d*r+f*o+c,i[8]=d*n+f*l+u,i}function Gs(i,t,e){let s=t[0],r=t[1],n=t[2],a=t[3],o=t[4],l=t[5],h=t[6],c=t[7],u=t[8],d=Math.sin(e),f=Math.cos(e);return i[0]=f*s+d*a,i[1]=f*r+d*o,i[2]=f*n+d*l,i[3]=f*a-d*s,i[4]=f*o-d*r,i[5]=f*l-d*n,i[6]=h,i[7]=c,i[8]=u,i}function Vs(i,t,e){let s=e[0],r=e[1];return i[0]=s*t[0],i[1]=s*t[1],i[2]=s*t[2],i[3]=r*t[3],i[4]=r*t[4],i[5]=r*t[5],i[6]=t[6],i[7]=t[7],i[8]=t[8],i}function qs(i,t){let e=t[0],s=t[1],r=t[2],n=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],p=t[12],g=t[13],x=t[14],m=t[15],E=e*o-s*a,y=e*l-r*a,b=e*h-n*a,w=s*l-r*o,v=s*h-n*o,_=r*h-n*l,R=c*g-u*p,A=c*x-d*p,P=c*m-f*p,D=u*x-d*g,F=u*m-f*g,L=d*m-f*x,C=E*L-y*F+b*D+w*P-v*A+_*R;return C?(C=1/C,i[0]=(o*L-l*F+h*D)*C,i[1]=(l*P-a*L-h*A)*C,i[2]=(a*F-o*P+h*R)*C,i[3]=(r*F-s*L-n*D)*C,i[4]=(e*L-r*P+n*A)*C,i[5]=(s*P-e*F-n*R)*C,i[6]=(g*_-x*v+m*w)*C,i[7]=(x*b-p*_-m*y)*C,i[8]=(p*v-g*b+m*E)*C,i):null}class Ws extends Array{constructor(t=1,e=0,s=0,r=0,n=1,a=0,o=0,l=0,h=1){return super(t,e,s,r,n,a,o,l,h),this}set(t,e,s,r,n,a,o,l,h){return t.length?this.copy(t):(zs(this,t,e,s,r,n,a,o,l,h),this)}translate(t,e=this){return ks(this,e,t),this}rotate(t,e=this){return Gs(this,e,t),this}scale(t,e=this){return Vs(this,e,t),this}multiply(t,e){return e?pe(this,t,e):pe(this,this,t),this}identity(){return Us(this),this}copy(t){return Os(this,t),this}fromMatrix4(t){return Ss(this,t),this}fromQuaternion(t){return Bs(this,t),this}fromBasis(t,e,s){return this.set(t[0],t[1],t[2],e[0],e[1],e[2],s[0],s[1],s[2]),this}inverse(t=this){return Ns(this,t),this}getNormalMatrix(t){return qs(this,t),this}}let js=0;class ft extends it{constructor(t,{geometry:e,program:s,mode:r=t.TRIANGLES,frustumCulled:n=!0,renderOrder:a=0}={}){super(),t.canvas||console.error("gl not passed as first argument to Mesh"),this.gl=t,this.id=js++,this.geometry=e,this.program=s,this.mode=r,this.frustumCulled=n,this.renderOrder=a,this.modelViewMatrix=new nt,this.normalMatrix=new Ws,this.beforeRenderCallbacks=[],this.afterRenderCallbacks=[]}onBeforeRender(t){return this.beforeRenderCallbacks.push(t),this}onAfterRender(t){return this.afterRenderCallbacks.push(t),this}draw({camera:t}={}){t&&(this.program.uniforms.modelMatrix||Object.assign(this.program.uniforms,{modelMatrix:{value:null},viewMatrix:{value:null},modelViewMatrix:{value:null},normalMatrix:{value:null},projectionMatrix:{value:null},cameraPosition:{value:null}}),this.program.uniforms.projectionMatrix.value=t.projectionMatrix,this.program.uniforms.cameraPosition.value=t.worldPosition,this.program.uniforms.viewMatrix.value=t.viewMatrix,this.modelViewMatrix.multiply(t.viewMatrix,this.worldMatrix),this.normalMatrix.getNormalMatrix(this.modelViewMatrix),this.program.uniforms.modelMatrix.value=this.worldMatrix,this.program.uniforms.modelViewMatrix.value=this.modelViewMatrix,this.program.uniforms.normalMatrix.value=this.normalMatrix),this.beforeRenderCallbacks.forEach(s=>s&&s({mesh:this,camera:t}));let e=this.program.cullFace&&this.worldMatrix.determinant()<0;this.program.use({flipFaces:e}),this.geometry.draw({mode:this.mode,program:this.program}),this.afterRenderCallbacks.forEach(s=>s&&s({mesh:this,camera:t}))}}const me=new Uint8Array(4);function ge(i){return(i&i-1)===0}let Xs=1;class ut{constructor(t,{image:e,target:s=t.TEXTURE_2D,type:r=t.UNSIGNED_BYTE,format:n=t.RGBA,internalFormat:a=n,wrapS:o=t.CLAMP_TO_EDGE,wrapT:l=t.CLAMP_TO_EDGE,generateMipmaps:h=!0,minFilter:c=h?t.NEAREST_MIPMAP_LINEAR:t.LINEAR,magFilter:u=t.LINEAR,premultiplyAlpha:d=!1,unpackAlignment:f=4,flipY:p=s==t.TEXTURE_2D,anisotropy:g=0,level:x=0,width:m,height:E=m}={}){this.gl=t,this.id=Xs++,this.image=e,this.target=s,this.type=r,this.format=n,this.internalFormat=a,this.minFilter=c,this.magFilter=u,this.wrapS=o,this.wrapT=l,this.generateMipmaps=h,this.premultiplyAlpha=d,this.unpackAlignment=f,this.flipY=p,this.anisotropy=Math.min(g,this.gl.renderer.parameters.maxAnisotropy),this.level=x,this.width=m,this.height=E,this.texture=this.gl.createTexture(),this.store={image:null},this.glState=this.gl.renderer.state,this.state={},this.state.minFilter=this.gl.NEAREST_MIPMAP_LINEAR,this.state.magFilter=this.gl.LINEAR,this.state.wrapS=this.gl.REPEAT,this.state.wrapT=this.gl.REPEAT,this.state.anisotropy=0}bind(){this.glState.textureUnits[this.glState.activeTextureUnit]!==this.id&&(this.gl.bindTexture(this.target,this.texture),this.glState.textureUnits[this.glState.activeTextureUnit]=this.id)}update(t=0){const e=!(this.image===this.store.image&&!this.needsUpdate);if((e||this.glState.textureUnits[t]!==this.id)&&(this.gl.renderer.activeTexture(t),this.bind()),!!e){if(this.needsUpdate=!1,this.flipY!==this.glState.flipY&&(this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL,this.flipY),this.glState.flipY=this.flipY),this.premultiplyAlpha!==this.glState.premultiplyAlpha&&(this.gl.pixelStorei(this.gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,this.premultiplyAlpha),this.glState.premultiplyAlpha=this.premultiplyAlpha),this.unpackAlignment!==this.glState.unpackAlignment&&(this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT,this.unpackAlignment),this.glState.unpackAlignment=this.unpackAlignment),this.minFilter!==this.state.minFilter&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_MIN_FILTER,this.minFilter),this.state.minFilter=this.minFilter),this.magFilter!==this.state.magFilter&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_MAG_FILTER,this.magFilter),this.state.magFilter=this.magFilter),this.wrapS!==this.state.wrapS&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_WRAP_S,this.wrapS),this.state.wrapS=this.wrapS),this.wrapT!==this.state.wrapT&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_WRAP_T,this.wrapT),this.state.wrapT=this.wrapT),this.anisotropy&&this.anisotropy!==this.state.anisotropy&&(this.gl.texParameterf(this.target,this.gl.renderer.getExtension("EXT_texture_filter_anisotropic").TEXTURE_MAX_ANISOTROPY_EXT,this.anisotropy),this.state.anisotropy=this.anisotropy),this.image){if(this.image.width&&(this.width=this.image.width,this.height=this.image.height),this.target===this.gl.TEXTURE_CUBE_MAP)for(let s=0;s<6;s++)this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X+s,this.level,this.internalFormat,this.format,this.type,this.image[s]);else if(ArrayBuffer.isView(this.image))this.gl.texImage2D(this.target,this.level,this.internalFormat,this.width,this.height,0,this.format,this.type,this.image);else if(this.image.isCompressedTexture)for(let s=0;s<this.image.length;s++)this.gl.compressedTexImage2D(this.target,s,this.internalFormat,this.image[s].width,this.image[s].height,0,this.image[s].data);else this.gl.texImage2D(this.target,this.level,this.internalFormat,this.format,this.type,this.image);this.generateMipmaps&&(!this.gl.renderer.isWebgl2&&(!ge(this.image.width)||!ge(this.image.height))?(this.generateMipmaps=!1,this.wrapS=this.wrapT=this.gl.CLAMP_TO_EDGE,this.minFilter=this.gl.LINEAR):this.gl.generateMipmap(this.target)),this.onUpdate&&this.onUpdate()}else if(this.target===this.gl.TEXTURE_CUBE_MAP)for(let s=0;s<6;s++)this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X+s,0,this.gl.RGBA,1,1,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,me);else this.width?this.gl.texImage2D(this.target,this.level,this.internalFormat,this.width,this.height,0,this.format,this.type,null):this.gl.texImage2D(this.target,0,this.gl.RGBA,1,1,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,me);this.store.image=this.image}}}class xe{constructor(t,{width:e=t.canvas.width,height:s=t.canvas.height,target:r=t.FRAMEBUFFER,color:n=1,depth:a=!0,stencil:o=!1,depthTexture:l=!1,wrapS:h=t.CLAMP_TO_EDGE,wrapT:c=t.CLAMP_TO_EDGE,minFilter:u=t.LINEAR,magFilter:d=u,type:f=t.UNSIGNED_BYTE,format:p=t.RGBA,internalFormat:g=p,unpackAlignment:x,premultiplyAlpha:m}={}){this.gl=t,this.width=e,this.height=s,this.depth=a,this.buffer=this.gl.createFramebuffer(),this.target=r,this.gl.renderer.bindFramebuffer(this),this.textures=[];const E=[];for(let y=0;y<n;y++)this.textures.push(new ut(t,{width:e,height:s,wrapS:h,wrapT:c,minFilter:u,magFilter:d,type:f,format:p,internalFormat:g,unpackAlignment:x,premultiplyAlpha:m,flipY:!1,generateMipmaps:!1})),this.textures[y].update(),this.gl.framebufferTexture2D(this.target,this.gl.COLOR_ATTACHMENT0+y,this.gl.TEXTURE_2D,this.textures[y].texture,0),E.push(this.gl.COLOR_ATTACHMENT0+y);E.length>1&&this.gl.renderer.drawBuffers(E),this.texture=this.textures[0],l&&(this.gl.renderer.isWebgl2||this.gl.renderer.getExtension("WEBGL_depth_texture"))?(this.depthTexture=new ut(t,{width:e,height:s,minFilter:this.gl.NEAREST,magFilter:this.gl.NEAREST,format:this.gl.DEPTH_COMPONENT,internalFormat:t.renderer.isWebgl2?this.gl.DEPTH_COMPONENT16:this.gl.DEPTH_COMPONENT,type:this.gl.UNSIGNED_INT}),this.depthTexture.update(),this.gl.framebufferTexture2D(this.target,this.gl.DEPTH_ATTACHMENT,this.gl.TEXTURE_2D,this.depthTexture.texture,0)):(a&&!o&&(this.depthBuffer=this.gl.createRenderbuffer(),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.depthBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.DEPTH_COMPONENT16,e,s),this.gl.framebufferRenderbuffer(this.target,this.gl.DEPTH_ATTACHMENT,this.gl.RENDERBUFFER,this.depthBuffer)),o&&!a&&(this.stencilBuffer=this.gl.createRenderbuffer(),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.stencilBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.STENCIL_INDEX8,e,s),this.gl.framebufferRenderbuffer(this.target,this.gl.STENCIL_ATTACHMENT,this.gl.RENDERBUFFER,this.stencilBuffer)),a&&o&&(this.depthStencilBuffer=this.gl.createRenderbuffer(),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.depthStencilBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.DEPTH_STENCIL,e,s),this.gl.framebufferRenderbuffer(this.target,this.gl.DEPTH_STENCIL_ATTACHMENT,this.gl.RENDERBUFFER,this.depthStencilBuffer))),this.gl.renderer.bindFramebuffer({target:this.target})}setSize(t,e){if(!(this.width===t&&this.height===e)){this.width=t,this.height=e,this.gl.renderer.bindFramebuffer(this);for(let s=0;s<this.textures.length;s++)this.textures[s].width=t,this.textures[s].height=e,this.textures[s].needsUpdate=!0,this.textures[s].update(),this.gl.framebufferTexture2D(this.target,this.gl.COLOR_ATTACHMENT0+s,this.gl.TEXTURE_2D,this.textures[s].texture,0);this.depthTexture?(this.depthTexture.width=t,this.depthTexture.height=e,this.depthTexture.needsUpdate=!0,this.depthTexture.update(),this.gl.framebufferTexture2D(this.target,this.gl.DEPTH_ATTACHMENT,this.gl.TEXTURE_2D,this.depthTexture.texture,0)):(this.depthBuffer&&(this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.depthBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.DEPTH_COMPONENT16,t,e)),this.stencilBuffer&&(this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.stencilBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.STENCIL_INDEX8,t,e)),this.depthStencilBuffer&&(this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.depthStencilBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.DEPTH_STENCIL,t,e))),this.gl.renderer.bindFramebuffer({target:this.target})}}}const ye={black:"#000000",white:"#ffffff",red:"#ff0000",green:"#00ff00",blue:"#0000ff",fuchsia:"#ff00ff",cyan:"#00ffff",yellow:"#ffff00",orange:"#ff8000"};function ve(i){i.length===4&&(i=i[0]+i[1]+i[1]+i[2]+i[2]+i[3]+i[3]);const t=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(i);return t||console.warn(`Unable to convert hex string ${i} to rgb values`),[parseInt(t[1],16)/255,parseInt(t[2],16)/255,parseInt(t[3],16)/255]}function Ys(i){return i=parseInt(i),[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255]}function Me(i){return i===void 0?[0,0,0]:arguments.length===3?arguments:isNaN(i)?i[0]==="#"?ve(i):ye[i.toLowerCase()]?ve(ye[i.toLowerCase()]):(console.warn("Color format not recognised"),[0,0,0]):Ys(i)}class Dt extends Array{constructor(t){return Array.isArray(t)?super(...t):super(...Me(...arguments))}get r(){return this[0]}get g(){return this[1]}get b(){return this[2]}set r(t){this[0]=t}set g(t){this[1]=t}set b(t){this[2]=t}set(t){return Array.isArray(t)?this.copy(t):this.copy(Me(...arguments))}copy(t){return this[0]=t[0],this[1]=t[1],this[2]=t[2],this}}function Hs(i,t){return i[0]=t[0],i[1]=t[1],i}function Zs(i,t,e){return i[0]=t,i[1]=e,i}function we(i,t,e){return i[0]=t[0]+e[0],i[1]=t[1]+e[1],i}function Ee(i,t,e){return i[0]=t[0]-e[0],i[1]=t[1]-e[1],i}function Qs(i,t,e){return i[0]=t[0]*e[0],i[1]=t[1]*e[1],i}function Ks(i,t,e){return i[0]=t[0]/e[0],i[1]=t[1]/e[1],i}function Nt(i,t,e){return i[0]=t[0]*e,i[1]=t[1]*e,i}function Js(i,t){var e=t[0]-i[0],s=t[1]-i[1];return Math.sqrt(e*e+s*s)}function $s(i,t){var e=t[0]-i[0],s=t[1]-i[1];return e*e+s*s}function be(i){var t=i[0],e=i[1];return Math.sqrt(t*t+e*e)}function tr(i){var t=i[0],e=i[1];return t*t+e*e}function er(i,t){return i[0]=-t[0],i[1]=-t[1],i}function ir(i,t){return i[0]=1/t[0],i[1]=1/t[1],i}function sr(i,t){var e=t[0],s=t[1],r=e*e+s*s;return r>0&&(r=1/Math.sqrt(r)),i[0]=t[0]*r,i[1]=t[1]*r,i}function rr(i,t){return i[0]*t[0]+i[1]*t[1]}function Ae(i,t){return i[0]*t[1]-i[1]*t[0]}function nr(i,t,e,s){var r=t[0],n=t[1];return i[0]=r+s*(e[0]-r),i[1]=n+s*(e[1]-n),i}function ar(i,t,e){var s=t[0],r=t[1];return i[0]=e[0]*s+e[3]*r+e[6],i[1]=e[1]*s+e[4]*r+e[7],i}function or(i,t,e){let s=t[0],r=t[1];return i[0]=e[0]*s+e[4]*r+e[12],i[1]=e[1]*s+e[5]*r+e[13],i}function lr(i,t){return i[0]===t[0]&&i[1]===t[1]}class tt extends Array{constructor(t=0,e=t){return super(t,e),this}get x(){return this[0]}get y(){return this[1]}set x(t){this[0]=t}set y(t){this[1]=t}set(t,e=t){return t.length?this.copy(t):(Zs(this,t,e),this)}copy(t){return Hs(this,t),this}add(t,e){return e?we(this,t,e):we(this,this,t),this}sub(t,e){return e?Ee(this,t,e):Ee(this,this,t),this}multiply(t){return t.length?Qs(this,this,t):Nt(this,this,t),this}divide(t){return t.length?Ks(this,this,t):Nt(this,this,1/t),this}inverse(t=this){return ir(this,t),this}len(){return be(this)}distance(t){return t?Js(this,t):be(this)}squaredLen(){return this.squaredDistance()}squaredDistance(t){return t?$s(this,t):tr(this)}negate(t=this){return er(this,t),this}cross(t,e){return e?Ae(t,e):Ae(this,t)}scale(t){return Nt(this,this,t),this}normalize(){return sr(this,this),this}dot(t){return rr(this,t)}equals(t){return lr(this,t)}applyMatrix3(t){return ar(this,this,t),this}applyMatrix4(t){return or(this,this,t),this}lerp(t,e){return nr(this,this,t,e),this}clone(){return new tt(this[0],this[1])}fromArray(t,e=0){return this[0]=t[e],this[1]=t[e+1],this}toArray(t=[],e=0){return t[e]=this[0],t[e+1]=this[1],t}}class hr extends Array{constructor(t=0,e=t,s=t,r=t){return super(t,e,s,r),this}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}get w(){return this[3]}set x(t){this[0]=t}set y(t){this[1]=t}set z(t){this[2]=t}set w(t){this[3]=t}set(t,e=t,s=t,r=t){return t.length?this.copy(t):(Ye(this,t,e,s,r),this)}copy(t){return Xe(this,t),this}normalize(){return He(this,this),this}multiply(t){return Qi(this,this,t),this}dot(t){return Ze(this,t)}fromArray(t,e=0){return this[0]=t[e],this[1]=t[e+1],this[2]=t[e+2],this[3]=t[e+3],this}toArray(t=[],e=0){return t[e]=this[0],t[e+1]=this[1],t[e+2]=this[2],t[e+3]=this[3],t}}class Rt extends vt{constructor(t,{width:e=1,height:s=1,widthSegments:r=1,heightSegments:n=1,attributes:a={}}={}){const o=r,l=n,h=(o+1)*(l+1),c=o*l*6,u=new Float32Array(h*3),d=new Float32Array(h*3),f=new Float32Array(h*2),p=c>65536?new Uint32Array(c):new Uint16Array(c);Rt.buildPlane(u,d,f,p,e,s,0,o,l),Object.assign(a,{position:{size:3,data:u},normal:{size:3,data:d},uv:{size:2,data:f},index:{data:p}}),super(t,a)}static buildPlane(t,e,s,r,n,a,o,l,h,c=0,u=1,d=2,f=1,p=-1,g=0,x=0){const m=g,E=n/l,y=a/h;for(let b=0;b<=h;b++){let w=b*y-a/2;for(let v=0;v<=l;v++,g++){let _=v*E-n/2;if(t[g*3+c]=_*f,t[g*3+u]=w*p,t[g*3+d]=o/2,e[g*3+c]=0,e[g*3+u]=0,e[g*3+d]=o>=0?1:-1,s[g*2]=v/l,s[g*2+1]=1-b/h,b===h||v===l)continue;let R=m+v+b*(l+1),A=m+v+(b+1)*(l+1),P=m+v+(b+1)*(l+1)+1,D=m+v+b*(l+1)+1;r[x*6]=R,r[x*6+1]=A,r[x*6+2]=D,r[x*6+3]=A,r[x*6+4]=P,r[x*6+5]=D,x++}}}}class $e extends vt{constructor(t,{attributes:e={}}={}){Object.assign(e,{position:{size:2,data:new Float32Array([-1,-1,3,-1,-1,3])},uv:{size:2,data:new Float32Array([0,0,2,0,0,2])}}),super(t,e)}}const J={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,DOLLY_PAN:3},lt=new S,et=new tt,rt=new tt;function cr(i,{element:t=document,enabled:e=!0,target:s=new S,ease:r=.25,inertia:n=.85,enableRotate:a=!0,rotateSpeed:o=.1,autoRotate:l=!1,autoRotateSpeed:h=1,enableZoom:c=!0,zoomSpeed:u=1,zoomStyle:d="dolly",enablePan:f=!0,panSpeed:p=.1,minPolarAngle:g=0,maxPolarAngle:x=Math.PI,minAzimuthAngle:m=-1/0,maxAzimuthAngle:E=1/0,minDistance:y=0,maxDistance:b=1/0}={}){this.enabled=e,this.enablePan=f,this.enableRotate=a,this.enableZoom=c,this.target=s,this.zoomStyle=d,this.autoRotate=l,this.autoRotateSpeed=h,this.rotateSpeed=o,r=r||1,n=n||0,this.minDistance=y,this.maxDistance=b;const w={radius:1,phi:0,theta:0},v={radius:1,phi:0,theta:0},_={radius:1,phi:0,theta:0},R=new S,A=new S;A.copy(i.position).sub(this.target),_.radius=v.radius=A.distance(),_.theta=v.theta=Math.atan2(A.x,A.z),_.phi=v.phi=Math.acos(Math.min(Math.max(A.y/v.radius,-1),1)),this.offset=A,this.update=()=>{this.autoRotate&&Z(),v.radius*=w.radius,v.theta+=w.theta,v.phi+=w.phi,v.theta=Math.max(m,Math.min(E,v.theta)),v.phi=Math.max(g,Math.min(x,v.phi)),v.radius=Math.max(this.minDistance,Math.min(this.maxDistance,v.radius)),_.phi+=(v.phi-_.phi)*r,_.theta+=(v.theta-_.theta)*r,_.radius+=(v.radius-_.radius)*r,this.target.add(R);let T=_.radius*Math.sin(Math.max(1e-6,_.phi));A.x=T*Math.sin(_.theta),A.y=_.radius*Math.cos(_.phi),A.z=T*Math.cos(_.theta),i.position.copy(this.target).add(A),i.lookAt(this.target,!0),w.theta*=n,w.phi*=n,R.multiply(n),w.radius=1},this.forcePosition=()=>{A.copy(i.position).sub(this.target),_.radius=v.radius=A.distance(),_.theta=v.theta=Math.atan2(A.x,A.z),_.phi=v.phi=Math.acos(Math.min(Math.max(A.y/v.radius,-1),1)),i.lookAt(this.target)};const P=new tt,D=new tt,F=new tt;let L=J.NONE;this.mouseButtons={ORBIT:0,ZOOM:1,PAN:2};function C(){return Math.pow(.95,u)}function k(T,O){lt.set(O[0],O[1],O[2]),lt.multiply(-T),R.add(lt)}function Y(T,O){lt.set(O[4],O[5],O[6]),lt.multiply(T),R.add(lt)}const Q=(T,O)=>{let j=t===document?document.body:t;lt.copy(i.position).sub(this.target);let X=lt.distance();X*=Math.tan((i.fov||45)/2*Math.PI/180),k(2*T*X/j.clientHeight,i.matrix),Y(2*O*X/j.clientHeight,i.matrix)},$=T=>{this.zoomStyle==="dolly"?w.radius/=T:(i.fov/=T,i.type==="orthographic"?i.orthographic():i.perspective())},Z=()=>{const T=2*Math.PI/60/60*this.autoRotateSpeed;w.theta-=T},st=(T,O)=>{et.set(T,O),rt.sub(et,P).multiply(this.rotateSpeed);let j=t===document?document.body:t;w.theta-=2*Math.PI*rt.x/j.clientHeight,w.phi-=2*Math.PI*rt.y/j.clientHeight,P.copy(et)};function dt(T){et.set(T.clientX,T.clientY),rt.sub(et,F),rt.y>0?$(C()):rt.y<0&&$(1/C()),F.copy(et)}function I(T,O){et.set(T,O),rt.sub(et,D).multiply(p),Q(rt.x,rt.y),D.copy(et)}const G=T=>{if(this.enableZoom){let O=T.touches[0].pageX-T.touches[1].pageX,j=T.touches[0].pageY-T.touches[1].pageY,X=Math.sqrt(O*O+j*j);F.set(0,X)}if(this.enablePan){let O=.5*(T.touches[0].pageX+T.touches[1].pageX),j=.5*(T.touches[0].pageY+T.touches[1].pageY);D.set(O,j)}},z=T=>{if(this.enableZoom){let O=T.touches[0].pageX-T.touches[1].pageX,j=T.touches[0].pageY-T.touches[1].pageY,X=Math.sqrt(O*O+j*j);et.set(0,X),rt.set(0,Math.pow(et.y/F.y,u)),$(rt.y),F.copy(et)}if(this.enablePan){let O=.5*(T.touches[0].pageX+T.touches[1].pageX),j=.5*(T.touches[0].pageY+T.touches[1].pageY);I(O,j)}},B=T=>{if(this.enabled){switch(T.button){case this.mouseButtons.ORBIT:if(this.enableRotate===!1)return;P.set(T.clientX,T.clientY),L=J.ROTATE;break;case this.mouseButtons.ZOOM:if(this.enableZoom===!1)return;F.set(T.clientX,T.clientY),L=J.DOLLY;break;case this.mouseButtons.PAN:if(this.enablePan===!1)return;D.set(T.clientX,T.clientY),L=J.PAN;break}L!==J.NONE&&(window.addEventListener("mousemove",U,!1),window.addEventListener("mouseup",V,!1))}},U=T=>{if(this.enabled)switch(L){case J.ROTATE:if(this.enableRotate===!1)return;st(T.clientX,T.clientY);break;case J.DOLLY:if(this.enableZoom===!1)return;dt(T);break;case J.PAN:if(this.enablePan===!1)return;I(T.clientX,T.clientY);break}},V=()=>{window.removeEventListener("mousemove",U,!1),window.removeEventListener("mouseup",V,!1),L=J.NONE},W=T=>{!this.enabled||!this.enableZoom||L!==J.NONE&&L!==J.ROTATE||(T.stopPropagation(),T.preventDefault(),T.deltaY<0?$(1/C()):T.deltaY>0&&$(C()))},N=T=>{if(this.enabled)switch(T.preventDefault(),T.touches.length){case 1:if(this.enableRotate===!1)return;P.set(T.touches[0].pageX,T.touches[0].pageY),L=J.ROTATE;break;case 2:if(this.enableZoom===!1&&this.enablePan===!1)return;G(T),L=J.DOLLY_PAN;break;default:L=J.NONE}},q=T=>{if(this.enabled)switch(T.preventDefault(),T.stopPropagation(),T.touches.length){case 1:if(this.enableRotate===!1)return;st(T.touches[0].pageX,T.touches[0].pageY);break;case 2:if(this.enableZoom===!1&&this.enablePan===!1)return;z(T);break;default:L=J.NONE}},M=()=>{this.enabled&&(L=J.NONE)},H=T=>{this.enabled&&T.preventDefault()};function K(){t.addEventListener("contextmenu",H,!1),t.addEventListener("mousedown",B,!1),t.addEventListener("wheel",W,{passive:!1}),t.addEventListener("touchstart",N,{passive:!1}),t.addEventListener("touchend",M,!1),t.addEventListener("touchmove",q,{passive:!1})}this.remove=function(){t.removeEventListener("contextmenu",H),t.removeEventListener("mousedown",B),t.removeEventListener("wheel",W),t.removeEventListener("touchstart",N),t.removeEventListener("touchend",M),t.removeEventListener("touchmove",q),window.removeEventListener("mousemove",U),window.removeEventListener("mouseup",V)},K()}const Wt="catmullrom",jt="cubicbezier",ti="quadraticbezier",mt=new S,gt=new S,Ft=new S,_e=new S;function ur(i,t,e=.168,s=.168){if(t<1?mt.sub(i[1],i[0]).scale(e).add(i[0]):mt.sub(i[t+1],i[t-1]).scale(e).add(i[t]),t>i.length-3){const r=i.length-1;gt.sub(i[r-1],i[r]).scale(s).add(i[r])}else gt.sub(i[t],i[t+2]).scale(s).add(i[t+1]);return[mt.clone(),gt.clone()]}function Re(i,t,e,s){const r=1-i;mt.copy(t).scale(r**2),gt.copy(e).scale(2*r*i),Ft.copy(s).scale(i**2);const n=new S;return n.add(mt,gt).add(Ft),n}function Te(i,t,e,s,r){const n=1-i;mt.copy(t).scale(n**3),gt.copy(e).scale(3*n**2*i),Ft.copy(s).scale(3*n*i**2),_e.copy(r).scale(i**3);const a=new S;return a.add(mt,gt).add(Ft).add(_e),a}class xt{constructor({points:t=[new S(0,0,0),new S(0,1,0),new S(1,1,0),new S(1,0,0)],divisions:e=12,type:s=Wt}={}){this.points=t,this.divisions=e,this.type=s}_getQuadraticBezierPoints(t=this.divisions){const e=[],s=this.points.length;if(s<3)return console.warn("Not enough points provided."),[];const r=this.points[0];let n=this.points[1],a=this.points[2];for(let l=0;l<=t;l++){const h=Re(l/t,r,n,a);e.push(h)}let o=3;for(;s-o>0;){r.copy(a),n=a.scale(2).sub(n),a=this.points[o];for(let l=1;l<=t;l++){const h=Re(l/t,r,n,a);e.push(h)}o++}return e}_getCubicBezierPoints(t=this.divisions){const e=[],s=this.points.length;if(s<4)return console.warn("Not enough points provided."),[];let r=this.points[0],n=this.points[1],a=this.points[2],o=this.points[3];for(let h=0;h<=t;h++){const c=Te(h/t,r,n,a,o);e.push(c)}let l=4;for(;s-l>1;){r.copy(o),n=o.scale(2).sub(a),a=this.points[l],o=this.points[l+1];for(let h=1;h<=t;h++){const c=Te(h/t,r,n,a,o);e.push(c)}l+=2}return e}_getCatmullRomPoints(t=this.divisions,e=.168,s=.168){const r=[];if(this.points.length<=2)return this.points;let a;return this.points.forEach((o,l)=>{if(l===0)a=o;else{const[h,c]=ur(this.points,l-1,e,s),u=new xt({points:[a,h,c,o],type:jt});r.pop(),r.push(...u.getPoints(t)),a=o}}),r}getPoints(t=this.divisions,e=.168,s=.168){const r=this.type;return r===ti?this._getQuadraticBezierPoints(t):r===jt?this._getCubicBezierPoints(t):r===Wt?this._getCatmullRomPoints(t,e,s):this.points}}xt.CATMULLROM=Wt;xt.CUBICBEZIER=jt;xt.QUADRATICBEZIER=ti;class fr{constructor(t,{width:e,height:s,dpr:r,wrapS:n=t.CLAMP_TO_EDGE,wrapT:a=t.CLAMP_TO_EDGE,minFilter:o=t.LINEAR,magFilter:l=t.LINEAR,geometry:h=new $e(t),targetOnly:c=null}={}){this.gl=t,this.passes=[],this.geometry=h,this.uniform={value:null},this.targetOnly=c,r&&(this.dpr=r),e&&(this.width=e),s&&(this.height=s),r=this.dpr||this.gl.renderer.dpr,this.resolutionWidth=Math.floor(this.width||this.gl.renderer.width*r),this.resolutionHeight=Math.floor(this.height||this.gl.renderer.height*r);let u={dpr:this.dpr,width:this.resolutionWidth,height:this.resolutionHeight,wrapS:n,wrapT:a,minFilter:o,magFilter:l};const d=this.fbo={read:new xe(this.gl,u),write:new xe(this.gl,u),swap:()=>{let f=d.read;d.read=d.write,d.write=f}}}addPass({vertex:t=dr,fragment:e=pr,uniforms:s={},textureUniform:r="tMap",enabled:n=!0}={}){s[r]={value:this.fbo.read.texture};const a=new ot(this.gl,{vertex:t,fragment:e,uniforms:s}),l={mesh:new ft(this.gl,{geometry:this.geometry,program:a}),program:a,uniforms:s,enabled:n,textureUniform:r};return this.passes.push(l),l}resize({width:t,height:e,dpr:s}={}){s&&(this.dpr=s),t&&(this.width=t),e&&(this.height=e),s=this.dpr||this.gl.renderer.dpr,this.resolutionWidth=Math.floor(this.width||this.gl.renderer.width*s),this.resolutionHeight=Math.floor(this.height||this.gl.renderer.height*s),this.fbo.read.setSize(this.resolutionWidth,this.resolutionHeight),this.fbo.write.setSize(this.resolutionWidth,this.resolutionHeight)}render({scene:t,camera:e,texture:s,target:r=null,update:n=!0,sort:a=!0,frustumCull:o=!0,beforePostCallbacks:l}){const h=this.passes.filter(c=>c.enabled);s||(this.gl.renderer.render({scene:t,camera:e,target:h.length||!r&&this.targetOnly?this.fbo.write:r,update:n,sort:a,frustumCull:o}),this.fbo.swap(),l&&l.forEach(c=>c&&c())),h.forEach((c,u)=>{c.mesh.program.uniforms[c.textureUniform].value=!u&&s?s:this.fbo.read.texture,this.gl.renderer.render({scene:c.mesh,target:u===h.length-1&&(r||!this.targetOnly)?r:this.fbo.write,clear:!0}),this.fbo.swap()}),this.uniform.value=this.fbo.read.texture}}const dr=`
    attribute vec2 uv;
    attribute vec2 position;

    varying vec2 vUv;

    void main() {
        vUv = uv;
        gl_Position = vec4(position, 0, 1);
    }
`,pr=`
    precision highp float;

    uniform sampler2D tMap;
    varying vec2 vUv;

    void main() {
        gl_FragColor = texture2D(tMap, vUv);
    }
`;function mr({font:i,text:t,width:e=1/0,align:s="left",size:r=1,letterSpacing:n=0,lineHeight:a=1.4,wordSpacing:o=0,wordBreak:l=!1}){const h=this;let c,u,d,f;const p=/\n/,g=/\s/;x(),m();function x(){c={},i.chars.forEach(w=>c[w.char]=w)}function m(){i.common.lineHeight,d=i.common.base,f=r/d;let v=t.replace(/[ \n]/g,"").length;u={position:new Float32Array(v*4*3),uv:new Float32Array(v*4*2),id:new Float32Array(v*4),index:new Uint16Array(v*6)};for(let _=0;_<v;_++)u.id.set([_,_,_,_],_*4),u.index.set([_*4,_*4+2,_*4+1,_*4+1,_*4+2,_*4+3],_*6);E()}function E(){const w=[];let v=0,_=0,R=0,A=P();function P(){const L={width:0,glyphs:[]};return w.push(L),_=v,R=0,L}let D=100,F=0;for(;v<t.length&&F<D;){F++;const L=t[v];if(!A.width&&g.test(L)){v++,_=v,R=0;continue}if(p.test(L)){v++,A=P();continue}const C=c[L]||c[" "];if(A.glyphs.length){const Y=A.glyphs[A.glyphs.length-1][0];let Q=b(C.id,Y.id)*f;A.width+=Q,R+=Q}A.glyphs.push([C,A.width]);let k=0;if(g.test(L)?(_=v,R=0,k+=o*r):k+=n*r,k+=C.xadvance*f,A.width+=k,R+=k,A.width>e){if(l&&A.glyphs.length>1){A.width-=k,A.glyphs.pop(),A=P();continue}else if(!l&&R!==A.width){let Y=v-_+1;A.glyphs.splice(-Y,Y),v=_,A.width-=R,A=P();continue}}v++,F=0}A.width||w.pop(),y(w)}function y(w){const v=i.common.scaleW,_=i.common.scaleH;let R=.07*r,A=0;for(let P=0;P<w.length;P++){let D=w[P];for(let F=0;F<D.glyphs.length;F++){const L=D.glyphs[F][0];let C=D.glyphs[F][1];if(s==="center"?C-=D.width*.5:s==="right"&&(C-=D.width),g.test(L.char))continue;C+=L.xoffset*f,R-=L.yoffset*f;let k=L.width*f,Y=L.height*f;u.position.set([C,R-Y,0,C,R,0,C+k,R-Y,0,C+k,R,0],A*4*3);let Q=L.x/v,$=L.width/v,Z=1-L.y/_,st=L.height/_;u.uv.set([Q,Z-st,Q,Z,Q+$,Z-st,Q+$,Z],A*4*2),R+=L.yoffset*f,A++}R-=r*a}h.buffers=u,h.numLines=w.length,h.height=h.numLines*r*a,h.width=Math.max(...w.map(P=>P.width))}function b(w,v){for(let _=0;_<i.kernings.length;_++){let R=i.kernings[_];if(!(R.first<w)&&!(R.second<v))return R.first>w||R.first===w&&R.second>v?0:R.amount}return 0}this.resize=function(w){({width:e}=w),E()},this.update=function(w){({text:t}=w),m()}}const gr=`
    precision highp float;
    precision highp int;

    attribute vec3 position;
    attribute vec3 normal;

    uniform mat3 normalMatrix;
    uniform mat4 modelViewMatrix;
    uniform mat4 projectionMatrix;

    varying vec3 vNormal;

    void main() {
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
`,xr=`
    precision highp float;
    precision highp int;

    varying vec3 vNormal;

    void main() {
        gl_FragColor.rgb = normalize(vNormal);
        gl_FragColor.a = 1.0;
    }
`;function ei(i){return new ot(i,{vertex:gr,fragment:xr,cullFace:!1})}const pt=new S;let yr=0;class Ce{constructor(t,{points:e,vertex:s=vr,fragment:r=Mr,uniforms:n={},attributes:a={},geometry:o,onlyData:l,emigration:h=0,immigration:c=0,isFocused:u=1}){if(this.gl=t,this.onlyData=l,o)this.geometry=o;else{this.id=yr++,this.points=e,this.count=e.length,this.position=new Float32Array(this.count*3*2),this.prev=new Float32Array(this.count*3*2),this.next=new Float32Array(this.count*3*2),this.dist=new Float32Array(this.count*1*2),this.curveIndex=new Float32Array(this.count*1*2),this.migrationData=new Float32Array(this.count*3*2);const d=new Float32Array(this.count*1*2),f=new Float32Array(this.count*2*2),p=new Uint16Array((this.count-1)*3*2);for(let g=0;g<this.count;g++){d.set([-1,1],g*2);const x=g/(this.count-1);if(f.set([0,x,1,x],g*4),this.curveIndex.set([this.id,this.id],g*2),this.migrationData.set([h,c,u,h,c,u],g*6),g===this.count-1)continue;const m=g*2;p.set([m+0,m+1,m+2],(m+0)*3),p.set([m+2,m+1,m+3],(m+1)*3)}l||(this.geometry=new vt(t,Object.assign(a,{position:{size:3,data:this.position},prev:{size:3,data:this.prev},next:{size:3,data:this.next},dist:{size:1,data:this.dist},curveIndex:{size:1,data:this.curveIndex},migrationData:{size:3,data:this.migrationData},side:{size:1,data:d},uv:{size:2,data:f},index:{size:1,data:p}}))),this.updateGeometry(),l&&(this.data={position:this.position,prev:this.prev,next:this.next,dist:this.dist,curveIndex:this.curveIndex,migrationData:this.migrationData,side:d,uv:f,index:p})}l||(n.uResolution||(this.resolution=n.uResolution={value:new tt}),n.uDPR||(this.dpr=n.uDPR={value:1}),n.uThickness||(this.thickness=n.uThickness={value:1}),n.uColor||(this.color=n.uColor={value:new Dt("#000")}),n.uMiter||(this.miter=n.uMiter={value:1}),this.resize(),this.program=new ot(t,{vertex:s,fragment:r,uniforms:n}),this.mesh=new ft(t,{geometry:this.geometry,program:this.program}))}updateGeometry(){let t=0;this.points.forEach((e,s)=>{e.toArray(this.position,s*3*2),e.toArray(this.position,s*3*2+3),s?(e.toArray(this.next,(s-1)*3*2),e.toArray(this.next,(s-1)*3*2+3),t+=pt.copy(e).distance(this.points[s-1])):(pt.copy(e).sub(this.points[s+1]).add(e),pt.toArray(this.prev,s*3*2),pt.toArray(this.prev,s*3*2+3)),this.dist.set([t,t],s*2),s===this.points.length-1?(pt.copy(e).sub(this.points[s-1]).add(e),pt.toArray(this.next,s*3*2),pt.toArray(this.next,s*3*2+3)):(e.toArray(this.prev,(s+1)*3*2),e.toArray(this.prev,(s+1)*3*2+3))}),!this.onlyData&&(this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.prev.needsUpdate=!0,this.geometry.attributes.next.needsUpdate=!0,this.geometry.attributes.dist.needsUpdate=!0)}resize(){this.resolution&&this.resolution.value.set(this.gl.canvas.width,this.gl.canvas.height),this.dpr&&(this.dpr.value=this.gl.renderer.dpr)}}const vr=`
    precision highp float;

    attribute vec3 position;
    attribute vec3 next;
    attribute vec3 prev;
    attribute vec2 uv;
    attribute float side;

    uniform mat4 modelViewMatrix;
    uniform mat4 projectionMatrix;
    uniform vec2 uResolution;
    uniform float uDPR;
    uniform float uThickness;
    uniform float uMiter;

    varying vec2 vUv;

    vec4 getPosition() {
        mat4 mvp = projectionMatrix * modelViewMatrix;
        vec4 current = mvp * vec4(position, 1);
        vec4 nextPos = mvp * vec4(next, 1);
        vec4 prevPos = mvp * vec4(prev, 1);

        vec2 aspect = vec2(uResolution.x / uResolution.y, 1);    
        vec2 currentScreen = current.xy / current.w * aspect;
        vec2 nextScreen = nextPos.xy / nextPos.w * aspect;
        vec2 prevScreen = prevPos.xy / prevPos.w * aspect;
    
        vec2 dir1 = normalize(currentScreen - prevScreen);
        vec2 dir2 = normalize(nextScreen - currentScreen);
        vec2 dir = normalize(dir1 + dir2);
    
        vec2 normal = vec2(-dir.y, dir.x);
        normal /= mix(1.0, max(0.3, dot(normal, vec2(-dir1.y, dir1.x))), uMiter);
        normal /= aspect;

        float pixelWidthRatio = 1.0 / (uResolution.y / uDPR);
        float pixelWidth = current.w * pixelWidthRatio;
        normal *= pixelWidth * uThickness;
        current.xy -= normal * side;
    
        return current;
    }

    void main() {
        vUv = uv;
        gl_Position = getPosition();
    }
`,Mr=`
    precision highp float;

    uniform vec3 uColor;
    
    varying vec2 vUv;

    void main() {
        gl_FragColor.rgb = uColor;
        gl_FragColor.a = 1.0;
    }
`;class wr extends ut{constructor(t,{buffer:e,wrapS:s=t.CLAMP_TO_EDGE,wrapT:r=t.CLAMP_TO_EDGE,anisotropy:n=0,minFilter:a,magFilter:o}={}){if(super(t,{generateMipmaps:!1,wrapS:s,wrapT:r,anisotropy:n,minFilter:a,magFilter:o}),e)return this.parseBuffer(e)}parseBuffer(t){const e=new Er(t);e.mipmaps.isCompressedTexture=!0,this.image=e.mipmaps,this.internalFormat=e.glInternalFormat,e.numberOfMipmapLevels>1?this.minFilter===this.gl.LINEAR&&(this.minFilter=this.gl.NEAREST_MIPMAP_LINEAR):this.minFilter===this.gl.NEAREST_MIPMAP_LINEAR&&(this.minFilter=this.gl.LINEAR)}}function Er(i){const t=[171,75,84,88,32,49,49,187,13,10,26,10],e=new Uint8Array(i,0,12);for(let u=0;u<e.length;u++)if(e[u]!==t[u])return console.error("File missing KTX identifier");const s=Uint32Array.BYTES_PER_ELEMENT,r=new DataView(i,12,13*s),n=r.getUint32(0,!0)===67305985;if(r.getUint32(1*s,n)!==0)return console.warn("only compressed formats currently supported");this.glInternalFormat=r.getUint32(4*s,n);let o=r.getUint32(6*s,n),l=r.getUint32(7*s,n);this.numberOfFaces=r.getUint32(10*s,n),this.numberOfMipmapLevels=Math.max(1,r.getUint32(11*s,n));const h=r.getUint32(12*s,n);this.mipmaps=[];let c=12+13*4+h;for(let u=0;u<this.numberOfMipmapLevels;u++){const d=new Int32Array(i,c,1)[0];c+=4;for(let f=0;f<this.numberOfFaces;f++){const p=new Uint8Array(i,c,d);this.mipmaps.push({data:p,width:o,height:l}),c+=d,c+=3-(d+3)%4}o=o>>1,l=l>>1}}let Pt={};const Mt=[];class yt{static load(t,{src:e,wrapS:s=t.CLAMP_TO_EDGE,wrapT:r=t.CLAMP_TO_EDGE,anisotropy:n=0,format:a=t.RGBA,internalFormat:o=a,generateMipmaps:l=!0,minFilter:h=l?t.NEAREST_MIPMAP_LINEAR:t.LINEAR,magFilter:c=t.LINEAR,premultiplyAlpha:u=!1,unpackAlignment:d=4,flipY:f=!0}={}){const p=this.getSupportedExtensions(t);let g="none";if(typeof e=="string"&&(g=e.split(".").pop().split("?")[0].toLowerCase()),typeof e=="object"){for(const E in e)if(p.includes(E.toLowerCase())){g=E.toLowerCase(),e=e[E];break}}const x=e+s+r+n+a+o+l+h+c+u+d+f+t.renderer.id;if(Pt[x])return Pt[x];let m;switch(g){case"ktx":case"pvrtc":case"s3tc":case"etc":case"etc1":case"astc":m=new wr(t,{src:e,wrapS:s,wrapT:r,anisotropy:n,minFilter:h,magFilter:c}),m.loaded=this.loadKTX(e,m);break;case"webp":case"jpg":case"jpeg":case"png":m=new ut(t,{wrapS:s,wrapT:r,anisotropy:n,format:a,internalFormat:o,generateMipmaps:l,minFilter:h,magFilter:c,premultiplyAlpha:u,unpackAlignment:d,flipY:f}),m.loaded=this.loadImage(t,e,m,f);break;default:console.warn("No supported format supplied"),m=new ut(t)}return m.ext=g,Pt[x]=m,m}static getSupportedExtensions(t){if(Mt.length)return Mt;const e={pvrtc:t.renderer.getExtension("WEBGL_compressed_texture_pvrtc")||t.renderer.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"),s3tc:t.renderer.getExtension("WEBGL_compressed_texture_s3tc"),etc1:t.renderer.getExtension("WEBGL_compressed_texture_etc1"),astc:t.renderer.getExtension("WEBGL_compressed_texture_astc"),bc7:t.renderer.getExtension("EXT_texture_compression_bptc")};for(const s in e)e[s]&&Mt.push(s);return Mt.push("png","jpg","webp"),Mt}static loadKTX(t,e){return fetch(t).then(s=>s.arrayBuffer()).then(s=>e.parseBuffer(s))}static loadImage(t,e,s,r){return br(e,r).then(n=>(!t.renderer.isWebgl2&&(!Le(n.width)||!Le(n.height))&&(s.generateMipmaps&&(s.generateMipmaps=!1),s.minFilter===t.NEAREST_MIPMAP_LINEAR&&(s.minFilter=t.LINEAR),s.wrapS===t.REPEAT&&(s.wrapS=s.wrapT=t.CLAMP_TO_EDGE)),s.image=n,s.onUpdate=()=>{n.close&&n.close(),s.onUpdate=null},n))}static clearCache(){Pt={}}}function Le(i){return Math.log2(i)%1===0}function br(i,t){return new Promise(e=>{if(Ar())fetch(i,{mode:"cors"}).then(s=>s.blob()).then(s=>createImageBitmap(s,{imageOrientation:t?"flipY":"none",premultiplyAlpha:"none"})).then(e);else{const s=new Image;s.crossOrigin="",s.src=i,s.onload=()=>e(s)}})}function Ar(){if(!navigator.userAgent.toLowerCase().includes("chrome"))return!1;try{createImageBitmap}catch{return!1}return!0}const Ie=new S,_r=new S,Rr=new S,Tr=new S,Pe=new _t,Cr=new _t,Lr=new _t,Ir=new _t;class Pr{constructor(t,e=1){this.data=t,this.elapsed=0,this.weight=e,this.loop=!0,this.startTime=t.reduce((s,{times:r})=>Math.min(s,r[0]),1/0),this.endTime=t.reduce((s,{times:r})=>Math.max(s,r[r.length-1]),0),this.duration=this.endTime-this.startTime}update(t=1,e){const s=e?1:this.weight/t,r=this.duration?(this.loop?this.elapsed%this.duration:Math.min(this.elapsed,this.duration-.001))+this.startTime:0;this.data.forEach(({node:n,transform:a,interpolation:o,times:l,values:h})=>{if(!this.duration){let E=Ie,y=3;a==="quaternion"&&(E=Pe,y=4),E.fromArray(h,0),y===4?n[a].slerp(E,s):n[a].lerp(E,s);return}const c=Math.max(1,l.findIndex(E=>E>r))-1,u=c+1;let d=(r-l[c])/(l[u]-l[c]);o==="STEP"&&(d=0);let f=Ie,p=_r,g=Rr,x=Tr,m=3;a==="quaternion"&&(f=Pe,p=Cr,g=Lr,x=Ir,m=4),o==="CUBICSPLINE"?(f.fromArray(h,c*m*3+m*1),p.fromArray(h,c*m*3+m*2),g.fromArray(h,u*m*3+m*0),x.fromArray(h,u*m*3+m*1),f=this.cubicSplineInterpolate(d,f,p,g,x),m===4&&f.normalize()):(f.fromArray(h,c*m),x.fromArray(h,u*m),m===4?f.slerp(x,d):f.lerp(x,d)),m===4?n[a].slerp(f,s):n[a].lerp(f,s)})}cubicSplineInterpolate(t,e,s,r,n){const a=t*t,o=a*t,l=3*a-2*o,h=o-a,c=1-l,u=h-a+t;for(let d=0;d<e.length;d++)e[d]=c*e[d]+u*(1-t)*s[d]+l*n[d]+h*t*r[d];return e}}const De=new nt,Dr=new nt;class ii extends ft{constructor(t,{skeleton:e,geometry:s,program:r,mode:n=t.TRIANGLES}={}){super(t,{geometry:s,program:r,mode:n}),this.skeleton=e,this.program=r,this.createBoneTexture()}createBoneTexture(){if(!this.skeleton.joints.length)return;const t=Math.max(4,Math.pow(2,Math.ceil(Math.log(Math.sqrt(this.skeleton.joints.length*4))/Math.LN2)));this.boneMatrices=new Float32Array(t*t*4),this.boneTextureSize=t,this.boneTexture=new ut(this.gl,{image:this.boneMatrices,generateMipmaps:!1,type:this.gl.FLOAT,internalFormat:this.gl.renderer.isWebgl2?this.gl.RGBA32F:this.gl.RGBA,minFilter:this.gl.NEAREST,magFilter:this.gl.NEAREST,flipY:!1,width:t})}updateUniforms(){this.skeleton.joints.forEach((t,e)=>{De.multiply(t.worldMatrix,t.bindInverse),this.boneMatrices.set(De,e*16)}),this.boneTexture.needsUpdate=!0,this.program.uniforms.boneTexture.value=this.boneTexture,this.program.uniforms.boneTextureSize.value=this.boneTextureSize}draw({camera:t}={}){this.program.uniforms.boneTexture||Object.assign(this.program.uniforms,{boneTexture:{value:this.boneTexture},boneTextureSize:{value:this.boneTextureSize}}),this.updateUniforms();const e=this.worldMatrix;this.worldMatrix=Dr,super.draw({camera:t}),this.worldMatrix=e}}class Fr extends ft{constructor(...t){super(...t),this.frustumCulled=!1,this.isInstancedMesh=!0}addFrustumCull(){this.instanceTransforms=null,this.instanceLightmapScaleOffset=null,this.totalInstanceCount=0,this.frustumCullFunction=null,this.instanceRenderList=null,this.geometry.attributes.instanceMatrix||console.error(`mesh ${this.name?`"${this.name}" `:""}missing instanceMatrix attribute; unable to frustum cull`);const t=this.geometry.attributes.instanceMatrix.data;this.instanceTransforms=[];for(let e=0,s=0;e<t.length;e+=16,s++){const r=new it;r.index=s,r.matrix.fromArray(t,e),r.decompose(),this.instanceTransforms.push(r),r.setParent(this.parent)}if(this.totalInstanceCount=this.instanceTransforms.length,this.geometry.attributes.lightmapScaleOffset){const e=this.geometry.attributes.lightmapScaleOffset.data;for(let s=0,r=0;s<e.length;s+=4,r++)this.instanceTransforms[r].lightmapData=new hr().fromArray(e,s)}this.frustumCullFunction=({camera:e})=>{this.instanceRenderList=[],this.instanceTransforms.forEach(s=>{e.frustumIntersectsMesh(this,s.worldMatrix)&&this.instanceRenderList.push(s)}),this.instanceRenderList.forEach((s,r)=>{s.matrix.toArray(this.geometry.attributes.instanceMatrix.data,r*16),s.lightmapData&&(s.lightmapData.toArray(this.geometry.attributes.lightmapScaleOffset.data,r*4),this.geometry.attributes.lightmapScaleOffset.needsUpdate=!0)}),this.geometry.instancedCount=this.instanceRenderList.length,this.geometry.attributes.instanceMatrix.needsUpdate=!0},this.onBeforeRender(this.frustumCullFunction)}removeFrustumCull(){this.offBeforeRender(this.frustumCullFunction),this.geometry.instancedCount=this.totalInstanceCount,this.instanceTransforms.forEach((t,e)=>{t.matrix.toArray(this.geometry.attributes.instanceMatrix.data,e*16),t.lightmapData&&(t.lightmapData.toArray(this.geometry.attributes.lightmapScaleOffset.data,e*4),this.geometry.attributes.lightmapScaleOffset.needsUpdate=!0)}),this.geometry.attributes.instanceMatrix.needsUpdate=!0}}const Sr={5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array,"image/jpeg":Uint8Array,"image/png":Uint8Array},Br={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Or={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv2",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},zr={translation:"position",rotation:"quaternion",scale:"scale"};class Ur{static setBasisManager(t){this.basisManager=t}static async load(t,e){const s=e.split("/").slice(0,-1).join("/")+"/",r=await this.parseDesc(e);return this.parse(t,r,s)}static async parse(t,e,s){(e.asset===void 0||e.asset.version[0]<2)&&console.warn("Only GLTF >=2.0 supported. Attempting to parse."),e.extensionsRequired?.includes("KHR_texture_basisu")&&!this.basisManager&&console.warn("KHR_texture_basisu extension required but no manager supplied. Use .setBasisManager()");const r=await this.loadBuffers(e,s);t.renderer.bindVertexArray(null);const n=this.parseBufferViews(t,e,r),a=await this.parseImages(t,e,s,n),o=this.parseTextures(t,e,a),l=this.parseMaterials(t,e,o),h=this.parseSkins(t,e,n),c=this.parseMeshes(t,e,n,l,h),u=this.parseNodes(t,e,c,h,a);this.populateSkins(h,u);const d=this.parseAnimations(t,e,u,n),f=this.parseScenes(e,u),p=f[e.scene],g=this.parseLights(t,e,u,f);for(let x=u.length;x>=0;x--)u[x]||u.splice(x,1);return{json:e,buffers:r,bufferViews:n,images:a,textures:o,materials:l,meshes:c,nodes:u,lights:g,animations:d,scenes:f,scene:p}}static parseDesc(t){return t.match(/\.glb/)?fetch(t).then(e=>e.arrayBuffer()).then(e=>this.unpackGLB(e)):fetch(t).then(e=>e.json())}static unpackGLB(t){const e=new Uint32Array(t,0,3);if(e[0]!==1179937895)throw new Error("Invalid glTF asset.");if(e[1]!==2)throw new Error(`Unsupported glTF binary version, "${e[1]}".`);const s=new Uint32Array(t,12,2),r=20,n=s[0];if(s[1]!==1313821514)throw new Error("Unexpected GLB layout.");const a=new TextDecoder().decode(t.slice(r,r+n)),o=JSON.parse(a);if(r+n===t.byteLength)return o;const l=new Uint32Array(t,r+n,2);if(l[1]!==5130562)throw new Error("Unexpected GLB layout.");const h=r+n+8,c=l[0],u=t.slice(h,h+c);return o.buffers[0].binary=u,o}static resolveURI(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}static loadBuffers(t,e){return t.buffers?Promise.all(t.buffers.map(s=>{if(s.binary)return s.binary;const r=this.resolveURI(s.uri,e);return fetch(r).then(n=>n.arrayBuffer())})):null}static parseBufferViews(t,e,s){if(!e.bufferViews)return null;const r=e.bufferViews.map(n=>Object.assign({},n));return e.meshes&&e.meshes.forEach(({primitives:n})=>{n.forEach(({attributes:a,indices:o})=>{for(let l in a)r[e.accessors[a[l]].bufferView].isAttribute=!0;o!==void 0&&(r[e.accessors[o].bufferView].isAttribute=!0,r[e.accessors[o].bufferView].target=t.ELEMENT_ARRAY_BUFFER)})}),e.accessors.forEach(({bufferView:n,componentType:a})=>{r[n].componentType=a}),e.images&&e.images.forEach(({uri:n,bufferView:a,mimeType:o})=>{a!==void 0&&(r[a].mimeType=o)}),r.forEach(({buffer:n,byteOffset:a=0,byteLength:o,byteStride:l,target:h=t.ARRAY_BUFFER,name:c,extensions:u,extras:d,componentType:f,mimeType:p,isAttribute:g},x)=>{if(r[x].data=s[n].slice(a,a+o),!g)return;const m=t.createBuffer();t.bindBuffer(h,m),t.renderer.state.boundBuffer=m,t.bufferData(h,r[x].data,t.STATIC_DRAW),r[x].buffer=m}),r}static parseImages(t,e,s,r){return e.images?Promise.all(e.images.map(async({uri:n,bufferView:a,mimeType:o,name:l})=>{if(o==="image/ktx2"){const{data:c}=r[a];return await this.basisManager.parseTexture(c)}const h=new Image;if(h.name=l,n)h.src=this.resolveURI(n,s);else if(a!==void 0){const{data:c}=r[a],u=new Blob([c],{type:o});h.src=URL.createObjectURL(u)}return h.ready=new Promise(c=>{h.onload=()=>c()}),h})):null}static parseTextures(t,e,s){return e.textures?e.textures.map(r=>this.createTexture(t,e,s,r)):null}static createTexture(t,e,s,{sampler:r,source:n,name:a,extensions:o,extras:l}){n===void 0&&o&&o.KHR_texture_basisu&&(n=o.KHR_texture_basisu.source);const h=s[n];if(h.texture)return h.texture;const c={flipY:!1,wrapS:t.REPEAT,wrapT:t.REPEAT},u=r!==void 0?e.samplers[r]:null;if(u&&["magFilter","minFilter","wrapS","wrapT"].forEach(f=>{u[f]&&(c[f]=u[f])}),h.isBasis){c.image=h,c.internalFormat=h.internalFormat,h.isCompressedTexture&&(c.generateMipmaps=!1,h.length>1&&(this.minFilter=t.NEAREST_MIPMAP_LINEAR));const f=new ut(t,c);return f.name=a,h.texture=f,f}const d=new ut(t,c);return d.name=a,h.texture=d,h.ready.then(()=>{d.image=h}),d}static parseMaterials(t,e,s){return e.materials?e.materials.map(({name:r,extensions:n,extras:a,pbrMetallicRoughness:o={},normalTexture:l,occlusionTexture:h,emissiveTexture:c,emissiveFactor:u=[0,0,0],alphaMode:d="OPAQUE",alphaCutoff:f=.5,doubleSided:p=!1})=>{const{baseColorFactor:g=[1,1,1,1],baseColorTexture:x,metallicFactor:m=1,roughnessFactor:E=1,metallicRoughnessTexture:y}=o;return x&&(x.texture=s[x.index]),l&&(l.texture=s[l.index]),y&&(y.texture=s[y.index]),h&&(h.texture=s[h.index]),c&&(c.texture=s[c.index]),{name:r,extensions:n,extras:a,baseColorFactor:g,baseColorTexture:x,metallicFactor:m,roughnessFactor:E,metallicRoughnessTexture:y,normalTexture:l,occlusionTexture:h,emissiveTexture:c,emissiveFactor:u,alphaMode:d,alphaCutoff:f,doubleSided:p}}):null}static parseSkins(t,e,s){return e.skins?e.skins.map(({inverseBindMatrices:r,skeleton:n,joints:a})=>({inverseBindMatrices:this.parseAccessor(r,e,s),skeleton:n,joints:a})):null}static parseMeshes(t,e,s,r,n){return e.meshes?e.meshes.map(({primitives:a,weights:o,name:l,extensions:h,extras:c={}},u)=>{let d=0,f=[],p=!1;return e.nodes&&e.nodes.forEach(({mesh:x,skin:m,extras:E})=>{x===u&&(d++,m!==void 0&&f.push(m),E&&E.lightmap_scale_offset&&(p=!0))}),!!f.length?(a=f.map(x=>this.parsePrimitives(t,a,e,s,r,1,p).map(({geometry:m,program:E,mode:y})=>{const b=new ii(t,{skeleton:n[x],geometry:m,program:E,mode:y});return b.name=l,b.extras=c,h&&(b.extensions=h),b.frustumCulled=!1,b})),a.instanceCount=0,a.numInstances=d):a=this.parsePrimitives(t,a,e,s,r,d,p).map(({geometry:x,program:m,mode:E})=>{const y=x.attributes.instanceMatrix?Fr:ft,b=new y(t,{geometry:x,program:m,mode:E});return b.name=l,b.extras=c,h&&(b.extensions=h),b.numInstances=d,b}),{primitives:a,weights:o,name:l}}):null}static parsePrimitives(t,e,s,r,n,a,o){return e.map(({attributes:l,indices:h,material:c,mode:u=4,targets:d,extensions:f,extras:p})=>{const g=new ei(t);c!==void 0&&(g.gltfMaterial=n[c]);const x=new vt(t);p&&(x.extras=p),f&&(x.extensions=f);for(let m in l)x.addAttribute(Or[m],this.parseAccessor(l[m],s,r));return h!==void 0&&x.addAttribute("index",this.parseAccessor(h,s,r)),a>1&&x.addAttribute("instanceMatrix",{instanced:1,size:16,data:new Float32Array(a*16)}),o&&x.addAttribute("lightmapScaleOffset",{instanced:1,size:4,data:new Float32Array(a*4)}),{geometry:x,program:g,mode:u}})}static parseAccessor(t,e,s){const{bufferView:r,byteOffset:n=0,componentType:a,normalized:o=!1,count:l,type:h,min:c,max:u,sparse:d}=e.accessors[t],{data:f,buffer:p,byteOffset:g=0,byteStride:x=0,target:m}=s[r],E=Br[h],y=Sr[a],b=y.BYTES_PER_ELEMENT,w=x/b,v=!!x&&w!==E;let _;if(v){const R=new y(f,n);_=new y(l*E);for(let A=0;A<l;A++){const P=w*A,D=P+E;_.set(R.slice(P,D),A*E)}}else _=new y(f,n,l*E);return{data:_,size:E,type:a,normalized:o,buffer:p,stride:x,offset:n,count:l,min:c,max:u}}static parseNodes(t,e,s,r,n){if(!e.nodes)return null;const a=e.nodes.map(({camera:o,children:l,skin:h,matrix:c,mesh:u,rotation:d,scale:f,translation:p,weights:g,name:x,extensions:m,extras:E})=>{const y=new it;x&&(y.name=x),E&&(y.extras=E),m&&(y.extensions=m),E&&E.lightmapTexture!==void 0&&(E.lightmapTexture.texture=this.createTexture(t,e,n,{source:E.lightmapTexture.index})),c?(y.matrix.copy(c),y.decompose()):(d&&y.quaternion.copy(d),f&&y.scale.copy(f),p&&y.position.copy(p),y.updateMatrix());let b=!1,w=!0,v=!1;if(u!==void 0&&(h!==void 0?(s[u].primitives[s[u].primitives.instanceCount].forEach(R=>{E&&Object.assign(R.extras,E),R.setParent(y)}),s[u].primitives.instanceCount++,s[u].primitives.instanceCount===s[u].primitives.numInstances&&(delete s[u].primitives.numInstances,delete s[u].primitives.instanceCount)):s[u].primitives.forEach(R=>{E&&Object.assign(R.extras,E),R.geometry.isInstanced&&(b=!0,R.instanceCount?w=!1:R.instanceCount=0,R.geometry.attributes.instanceMatrix&&(v=!0,y.matrix.toArray(R.geometry.attributes.instanceMatrix.data,R.instanceCount*16)),R.geometry.attributes.lightmapScaleOffset&&R.geometry.attributes.lightmapScaleOffset.data.set(E.lightmap_scale_offset,R.instanceCount*4),R.instanceCount++,R.instanceCount===R.numInstances&&(delete R.numInstances,delete R.instanceCount,R.geometry.attributes.instanceMatrix&&(R.geometry.attributes.instanceMatrix.needsUpdate=!0),R.geometry.attributes.lightmapScaleOffset&&(R.geometry.attributes.lightmapScaleOffset.needsUpdate=!0))),b?w&&R.setParent(y):R.setParent(y)})),v){if(!w)return null;y.matrix.identity(),y.decompose()}return y});return e.nodes.forEach(({children:o=[]},l)=>{o.forEach(h=>{a[h]&&a[h].setParent(a[l])})}),s.forEach(({primitives:o},l)=>{o.forEach((h,c)=>{h.isInstancedMesh&&h.addFrustumCull()})}),a}static populateSkins(t,e){t&&t.forEach(s=>{s.joints=s.joints.map((r,n)=>{const a=e[r];return a.skin=s,a.bindInverse=new nt(...s.inverseBindMatrices.data.slice(n*16,(n+1)*16)),a}),s.skeleton&&(s.skeleton=e[s.skeleton])})}static parseAnimations(t,e,s,r){return e.animations?e.animations.map(({channels:n,samplers:a,name:o},l)=>{const h=n.map(({sampler:c,target:u})=>{const{input:d,interpolation:f="LINEAR",output:p}=a[c],{node:g,path:x}=u,m=s[g],E=zr[x],y=this.parseAccessor(d,e,r).data,b=this.parseAccessor(p,e,r).data;return m.animations||(m.animations=[]),m.animations.includes(l)||m.animations.push(l),{node:m,transform:E,interpolation:f,times:y,values:b}});return{name:o,animation:new Pr(h)}}):null}static parseScenes(t,e){return t.scenes?t.scenes.map(({nodes:s=[],name:r,extensions:n,extras:a})=>{const o=s.reduce((l,h)=>(e[h]&&l.push(e[h]),l),[]);return o.extras=a,o}):null}static parseLights(t,e,s,r){const n={directional:[],point:[],spot:[]};r.forEach(o=>o.forEach(l=>l.updateMatrixWorld()));const a=e.extensions?.KHR_lights_punctual?.lights||[];return s.forEach(o=>{if(!o?.extensions?.KHR_lights_punctual)return;const l=o.extensions.KHR_lights_punctual.light,h=a[l],c={name:h.name||"",color:{value:new S().set(h.color||1)}};switch(h.intensity!==void 0&&c.color.value.multiply(h.intensity),h.type){case"directional":c.direction={value:new S(0,0,1).transformDirection(o.worldMatrix)};break;case"point":c.position={value:new S().applyMatrix4(o.worldMatrix)},c.distance={value:h.range},c.decay={value:2};break;case"spot":Object.assign(c,h);break}n[h.type].push(c)}),n}}const Nr=i=>({intersecting:i&1,entry:i&2,observer:i&4}),Fe=i=>({intersecting:i[0],entry:i[1],observer:i[2]});function kr(i){let t;const e=i[9].default,s=si(e,i,i[8],Fe);return{c(){s&&s.c()},l(r){s&&s.l(r)},m(r,n){s&&s.m(r,n),t=!0},p(r,[n]){s&&s.p&&(!t||n&263)&&ri(s,e,r,r[8],t?ai(e,r[8],n,Nr):ni(r[8]),Fe)},i(r){t||(Ve(s,r),t=!0)},o(r){qe(s,r),t=!1},d(r){s&&s.d(r)}}}function Gr(i,t,e){let{$$slots:s={},$$scope:r}=t,{element:n=null}=t,{once:a=!1}=t,{intersecting:o=!1}=t,{root:l=null}=t,{rootMargin:h="0px"}=t,{threshold:c=0}=t,{entry:u=null}=t,{observer:d=null}=t;const f=oi();let p=null,g=null;const x=()=>{e(2,d=new IntersectionObserver(m=>{m.forEach(E=>{e(1,u=E),e(0,o=E.isIntersecting)})},{root:l,rootMargin:h,threshold:c}))};return Ne(()=>(x(),()=>{d&&(d.disconnect(),e(2,d=null))})),li(async()=>{u!==null&&(f("observe",u),u.isIntersecting&&(f("intersect",u),n&&a&&d?.unobserve(n))),await hi(),n!==null&&n!==g&&(d?.observe(n),g!==null&&d?.unobserve(g),g=n),p&&h!==p&&(d?.disconnect(),g=null,x()),p=h}),i.$$set=m=>{"element"in m&&e(3,n=m.element),"once"in m&&e(4,a=m.once),"intersecting"in m&&e(0,o=m.intersecting),"root"in m&&e(5,l=m.root),"rootMargin"in m&&e(6,h=m.rootMargin),"threshold"in m&&e(7,c=m.threshold),"entry"in m&&e(1,u=m.entry),"observer"in m&&e(2,d=m.observer),"$$scope"in m&&e(8,r=m.$$scope)},[o,u,d,n,a,l,h,c,r,s]}class Vr extends ke{constructor(t){super(),Ge(this,t,Gr,kr,Ue,{element:3,once:4,intersecting:0,root:5,rootMargin:6,threshold:7,entry:1,observer:2})}}let ht=null,kt=null;const qr=985230;async function Wr(){return ht&&ht.countryData&&ht.migrationData||(ht={},kt||(kt=jr("https://static01.nytimes.com/newsgraphics/2024-03-08-fb-migration/7e67bd46-2294-4a6d-aaae-b28d9c40a225/_assets/world/data/country-data.json").then(await Xr("https://static01.nytimes.com/newsgraphics/2024-03-08-fb-migration/7e67bd46-2294-4a6d-aaae-b28d9c40a225/_assets/world/data/data-years.bin"))),await kt),ht}async function jr(i){try{const t=await fetch(i);if(!t.ok)throw new Error(`HTTP error! status: ${t.status}`);const e=await t.json();ht.countryData=e}catch(t){console.error("Error loading json file:",t)}}async function Xr(i){try{const t=await fetch(i);if(!t.ok)throw new Error(`HTTP error! status: ${t.status}`);const e=await t.arrayBuffer(),s=new Uint8Array(e),r=[];for(let n=0;n<s.length;n+=5){const a=s[n],o=s[n+1],l=s[n+2],h=s[n+3]<<8|s[n+4];r.push([a,o,Yr(l),Hr(h)])}ht.migrationData=r}catch(t){console.error("Error loading binary file:",t)}}function Yr(i,t=2019){return`${t+i}`}function Hr(i,t=65535,e=qr){const n=(i-0)*(e-1)/(t-0)+1;return Math.round(n)}class Zr{constructor(t,e,s){const r=this;let n,a=null;o(),l(),bt.add(d,70);function o(){s.push({dpr:2}),r.renderer=new Zi({dpr:s.data.dpr,canvas:e}),r.gl=n=r.renderer.gl,n.clearColor(.07,.07,.07,1),n.clear(n.COLOR_BUFFER_BIT),r.camera=new Fs(n,{near:.01,far:35}),r.scene=new it,r.postComposite=new fr(n),r.uTime={value:0,ignore:!0},r.uScreen={value:new tt,ignore:!0},r.uResolution={value:new tt,ignore:!0},r.uDPR={value:r.renderer.dpr,ignore:!0},r.uAspect={value:1,ignore:!0},r.plane=new Rt(n),r.triangle=new $e(n),r.resizeCallbacks=[],r.beforeRenderCallbacks=[],r.beforePostCallbacks=[],r.afterRenderCallbacks=[]}function l(){new ResizeObserver(p=>c(p[0].contentRect)).observe(t),s.link("dpr",h)}function h(){const{dpr:f}=s.data;r.uDPR.value=f,r.renderer.dpr=f,c(t.getBoundingClientRect())}function c({width:f,height:p}){a={width:f,height:p}}function u({width:f,height:p}){const g=f/p,x=r.renderer.dpr;r.renderer.setSize(f,p),r.camera.perspective({aspect:g}),r.uScreen.value.set(f,p),r.uResolution.value.set(f*x,p*x),r.uDPR.value=x,r.uAspect.value=g,r.postComposite.resize(),r.resizeCallbacks.forEach(m=>m&&m()),a=null}function d(f,p){r.isPaused||(a&&u(a),r.uTime.value+=f*.001,r.uTime.value>1e4&&(r.uTime.value-=1e4),r.beforeRenderCallbacks.forEach(g=>g&&g(f,p,r.camera)),r.postComposite.render({scene:r.scene,camera:r.camera,beforePostCallbacks:r.beforePostCallbacks}),r.afterRenderCallbacks.forEach(g=>g&&g(f,p)))}this.onBeforeRender=f=>{this.beforeRenderCallbacks.push(f)},this.offBeforeRender=f=>{It.remove(this.beforeRenderCallbacks,f)},this.onBeforePost=f=>{this.beforePostCallbacks.push(f)},this.offBeforePost=f=>{It.remove(this.beforePostCallbacks,f)},this.onAfterRender=f=>{this.afterRenderCallbacks.push(f)},this.offAfterRender=f=>{It.remove(this.afterRenderCallbacks,f)},this.onResize=f=>{this.resizeCallbacks.push(f)},this.offResize=f=>{It.remove(this.resizeCallbacks,f)}}}class Qr{constructor(t,e,s,r){let n;a(),bt.add(h,70);async function a(){r=r.map(c=>new c(t,s))}function o(c){n=c,n.scene.forEach(u=>{u.setParent(e.scene),u.traverse(d=>{d instanceof ii&&(d.frustumCulled=!1);for(let f=0;f<r.length;f++){const p=r[f];if(!p.match)continue;const[g,x]=l(p,d);if(g&&(p.hasMatch=!0),x)return!0;if(g)return!1}})}),r.forEach(u=>{!u.hasMatch&&u.fallback&&u.fallback()})}function l(c,u){const{objectName:d,groupName:f,meshName:p,materialName:g}=c.match;return d&&u.name&&u.name===d?(c.add(u,n),[!0,!1]):f&&u.name&&u.name===f?(c.add(u,n),[!0,!0]):u.program?p&&u.name&&(u.name===p||p==="*")?(c.add(u,n),[!0,!1]):u.program.gltfMaterial?g&&u.program.gltfMaterial.name.includes(g)?(c.add(u,n),[!0,!1]):[!1,!1]:[!1,!1]:[!1,!1]}function h(c){n&&n.animations&&n.animations.length&&n.animations.forEach(({animation:u})=>{u.dontAutoplay||(u.elapsed+=c/1e3,u.update())})}this.parse=o,this.destroy=()=>{bt.remove(h),r.forEach(c=>{c.destroy&&c.destroy()})}}}class Kr{constructor(t,e){e.data,this.match={meshName:"*"},this.add=s=>{const r=new ei(t);s.program=r},this.fallback=()=>{},this.destroy=()=>{}}}class Jr{constructor(t,e){const{world:s}=e.data,{uTime:r}=s;this.match={meshName:"GEO_ICOSPHERE"},this.add=n=>{const a=new ot(t,{vertex:`
                    attribute vec2 uv;
                    attribute vec3 position;
                    attribute vec3 normal;

                    uniform mat4 modelViewMatrix;
                    uniform mat4 projectionMatrix;
                    
                    uniform float uTime;

                    varying vec2 vUv;

                    void rotate2d(inout vec2 v, float a){
						mat2 m = mat2(cos(a), -sin(a), sin(a),  cos(a));
						v = m * v;
					}

                    void main() {
                        vUv = uv;
                        vec3 pos = position;
                        
                        // rotate2d(pos.xz, uTime * -0.13);
                        
                        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
                    }
                `,fragment:`
                    precision highp float;

                    // uniform sampler2D tMap;

                    varying vec2 vUv;

                    void main() {
                        vec3 color = vec3(1);
                        float alpha = 1.0;

                        // color += texture2D(tMap, vUv).rgb;

						alpha *= 0.03;

                        gl_FragColor.rgb = color;
                        gl_FragColor.a = alpha;
                    }
                `,uniforms:{uTime:r},transparent:!0});n.mode=t.LINE_LOOP,n.program=a,n.frustumCulled=!1},this.fallback=()=>{},this.destroy=()=>{}}}class $r{constructor(t,e){const{world:s}=e.data,{uTime:r}=s;this.match={meshName:"GEO_FLAT"},this.add=n=>{const{baseColorTexture:a,emissiveTexture:o}=n.program.gltfMaterial,l={value:a.texture},h={value:o.texture},c={value:yt.load(t,{src:"https://static01.nytimes.com/newsgraphics/2024-03-08-fb-migration/7e67bd46-2294-4a6d-aaae-b28d9c40a225/_assets/world/images/matcap-reflection.jpg"})},u={value:yt.load(t,{src:"https://static01.nytimes.com/newsgraphics/2024-03-08-fb-migration/7e67bd46-2294-4a6d-aaae-b28d9c40a225/_assets/world/images/matcap-cream.jpg"})},d={value:yt.load(t,{src:"https://static01.nytimes.com/newsgraphics/2024-03-08-fb-migration/7e67bd46-2294-4a6d-aaae-b28d9c40a225/_assets/world/images/matcap-toplight.jpg"})},f=new ot(t,{vertex:`
                    attribute vec2 uv;
                    attribute vec3 position;
                    attribute vec3 normal;

                    uniform mat3 normalMatrix;
                    uniform mat4 modelViewMatrix;
                    uniform mat4 projectionMatrix;
					
					uniform float uTime;

                    varying vec2 vUv;
                    varying vec3 vNormal;
                    varying vec4 vMVPos;

					void rotate2d(inout vec2 v, float a){
						mat2 m = mat2(cos(a), -sin(a), sin(a),  cos(a));
						v = m * v;
					}

                    void main() {
                        vUv = uv;
						vec3 pos = position;

						// float t = sin(uTime) * 0.5 + 0.5;
						float t = 1.0;
						float isSphere = t;
						float isFlat = 1.0 - isSphere;
						
						// Shift to radius
						pos.z += 1.0;
						// Need to rotate from same point
						pos.x *= mix(1.0, 0.0, isSphere);
						pos.y *= mix(1.0, 0.0, isSphere);
						// Rotate to sphere
						rotate2d(pos.yz, (vUv.y - 0.5) * 2.0 * -1.5708 * isSphere);
						rotate2d(pos.xz, (vUv.x - 0.5) * 2.0 * 3.1416 * isSphere);

						vNormal = normalize(normalMatrix * normalize(pos));

						// Tilt rotation
						// rotate2d(pos.yz, sin(uTime * 0.5) * 1.57 * isSphere);

						// Shift back to 0 for flat
						pos.z -= mix(0.0, 1.0, isFlat);

						// Stretch mercator
						pos.y *= mix(1.0, 1.2, isFlat);

						vMVPos = modelViewMatrix * vec4(pos, 1.0);

                        gl_Position = projectionMatrix * vMVPos;
                    }
                `,fragment:`
                    precision highp float;

                    uniform sampler2D tMap;
                    uniform sampler2D tOutlines;
                    uniform sampler2D tMatcapReflection;
                    uniform sampler2D tMatcapCream;
                    uniform sampler2D tMatcapToplight;
                    
					uniform float uTime;

                    varying vec2 vUv;
					varying vec3 vNormal;
					varying vec4 vMVPos;

					vec2 matcap(vec3 eye, vec3 normal) {
						vec3 reflected = reflect(eye, normal);
						float m = 2.8284271247461903 * sqrt(reflected.z + 1.0) * 0.98;
						return reflected.xy / m + 0.5;
					}

                    void main() {
                        vec3 color = vec3(0);
                        float alpha = 1.0;

						// float t = sin(uTime) * 0.5 + 0.5;
						float t = 1.0;
						float isSphere = t;
						float isFlat = 1.0 - isSphere;

						vec2 uv = vUv;

						// Rotate
						uv.x += -0.033;
						// uv.x += uTime * 0.02;

						vec2 uvMap = uv;
						vec2 uvMercator = uv;

						uvMap.y -= 0.5;
						uvMap.y *= mix(1.0, mix(1.5, 1.0, pow(abs(uvMap.y) * 2.0, 0.91)), isFlat);
						uvMap.y += 0.5;

						uvMercator.y -= 0.5;
						uvMercator.y /= mix(1.0, mix(1.6, 1.0, pow(abs(uvMercator.y) * 2.0, 0.95)), isSphere);
						uvMercator.y += 0.5;

                        // color.g = texture2D(tMap, uvMap).g;
						// color.r = 1.0 - texture2D(tMercator, uvMercator).r;
						float outlines = texture2D(tOutlines, uvMap).g;
						outlines *= dot(vNormal, vec3(0, 0, 1));
						outlines *= 0.3;
                        
						color = texture2D(tMap, uvMap).rgb * 0.9 + 0.05;
						// color = vec3(1);

						vec3 cream = texture2D(tMatcapCream, matcap(normalize(vMVPos.xyz), vNormal)).rgb;
						color *= mix(1.0, pow(cream.r * 1.2, 1.5) * 1.0, 0.3);

						float topLight = texture2D(tMatcapToplight, matcap(normalize(vMVPos.xyz), vNormal)).g;
						color *= mix(1.0, pow(topLight * 1.6, 1.2) * 1.0, 0.4);

						float reflection = texture2D(tMatcapReflection, matcap(normalize(vMVPos.xyz), vNormal)).g;
						reflection = pow(reflection, 1.0);
						color += reflection * 0.25;

						// Add contrast
						color *= 1.2;

						color *= mix(1.0, dot(vNormal, vec3(0, 0, 1)), 0.3);

						color += outlines;

						color = (1.0 - color) * 0.25;

                        gl_FragColor.rgb = color;
                        gl_FragColor.a = alpha;
                    }
                `,uniforms:{uTime:r,tMap:l,tOutlines:h,tMatcapReflection:c,tMatcapCream:u,tMatcapToplight:d}});n.program=f,n.frustumCulled=!1},this.fallback=()=>{},this.destroy=()=>{}}}function gn(i){return i===null||i===""?!1:(i=i.toString(),i.replace(/\w\S*/g,function(t){return t.charAt(0).toUpperCase()+t.substr(1).toLowerCase()}))}let xn=We(0),yn=We();function Se(i,t,e){return Math.max(Math.min(i,e),t)}function vn(i,t,e){let s=i-t;s=Se(s,0,e-t);let r=s/(e-t);return r=Se(r,0,1),r}const St=500,Be=50;let Mn=i=>i<Be?`< ${Be}`:i?Mi(",")(Math.round(i/100)*100):"no data";function wn(i){return i.trim().split(/\n+/g)}const En={opening:"#9fb7c4",to:"#6B65FF",from:"#CFFC63"};let bn="none",An=!1,_n=!0,Rn=!0,Tn=.66,Cn=.66,Ln=3.5,In=!1,Pn=!0,Dn=0,Fn=3,Sn=5,Bn=.5,On=["2022"];function zn(i){const t={};for(const e of i){const[s,r,n,a]=e;t[s]||(t[s]={}),t[s][r]||(t[s][r]={}),t[s][r][n]=a}return t}function Un(i,t,e,s){let r=0,n=0;for(const a of t)for(const o of e)for(const l of s)r+=i[a]?.[o]?.[l]||0,n+=i[o]?.[a]?.[l]||0;return{inflow_cumulative:r,outflow_cumulative:n}}function Nn(i,t,e,s){let r=s.constructor==Array?s:[s],n=0;for(const a of t)for(const o of e)for(const l of r)(i[a]?.[o]?.[l]>=St||i[o]?.[a]?.[l]>=St)&&n++;return n===0}const kn=["0","2","5","9","12","17","30","34","37","38","39","42","43","47","49","58","63","64","70","75","82","83","90","92","102","103","105","109","111","114","115","118","132","133","134","136","143","150","151","152","155","156","160","161","168","174","175","177","181","182","195","196","206","209","210","211","216","219","220","227","231","232","234","235","238","240","241","246","247","248"],Gn=["0","1","2","4","5","9","10","12","13","14","15","16","17","18","19","20","21","22","24","25","27","28","30","32","33","34","35","36","37","38","39","41","42","43","47","48","49","50","52","53","56","57","58","59","60","62","63","64","65","66","67","68","69","70","73","74","75","79","80","81","82","83","85","87","90","92","93","94","95","98","99","100","101","102","103","105","106","108","109","110","111","113","114","115","116","118","120","121","122","123","124","125","126","127","129","130","131","132","133","134","135","136","137","140","141","143","144","145","147","148","150","151","152","155","156","158","159","160","161","164","166","167","168","171","172","173","174","175","177","178","180","181","182","183","188","191","192","194","195","196","197","199","200","202","203","204","206","208","209","210","211","212","214","215","216","217","218","219","220","221","222","224","225","226","228","227","231","232","233","234","235","237","238","239","240","241","246","247","248"],tn=`
    precision highp float;

    attribute vec3 position;
    attribute vec3 next;
    attribute vec3 prev;
    attribute vec2 uv;
    attribute float side;
    attribute float dist;
    attribute float curveIndex;
    attribute vec3 migrationData;

    uniform mat4 modelViewMatrix;
    uniform mat4 projectionMatrix;
    uniform vec2 uResolution;
    uniform float uDPR;
    uniform float uThickness;
    uniform float uSpeed;
    uniform float uMiter;

	uniform float uBulge;

    varying vec2 vUv;
    varying float vDist;
    varying float vCurveIndex;
    varying vec3 vMigrationData;
    varying float vSegmentDist;

    vec4 getPosition() {
        mat4 mvp = projectionMatrix * modelViewMatrix;
        vec4 current = mvp * vec4(position, 1);
        vec4 nextPos = mvp * vec4(next, 1);
        vec4 prevPos = mvp * vec4(prev, 1);

        vec2 aspect = vec2(uResolution.x / uResolution.y, 1);
        vec2 currentScreen = current.xy / current.w * aspect;
        vec2 nextScreen = nextPos.xy / nextPos.w * aspect;
        vec2 prevScreen = prevPos.xy / prevPos.w * aspect;

        vec2 dir1 = normalize(currentScreen - prevScreen);
        vec2 dir2 = normalize(nextScreen - currentScreen);
        vec2 dir = normalize(dir1 + dir2);

		vSegmentDist = length(nextScreen.xy - currentScreen.xy) + length(prevScreen.xy - currentScreen.xy);

        vec2 normal = vec2(-dir.y, dir.x);
        normal /= mix(1.0, max(0.3, dot(normal, vec2(-dir1.y, dir1.x))), uMiter);
        normal /= aspect;

        float pixelWidthRatio = 1.0 / (uResolution.y / uDPR);
        float pixelWidth = current.w * pixelWidthRatio;

        float thickness = uThickness;
		// Account for zoom
		float zDist = current.z * 0.5 + 0.5;
        thickness /= (zDist / 10.0);
		// Account for screen size
		thickness *= (uResolution.y / uDPR / 500.0);
		// Account for aspect
		thickness *= min(1.0, max(0.3, aspect.x));
		// Lanes
		thickness *= 7.0 * 0.65;

        normal *= pixelWidth * thickness;
        current.xy -= normal * side;

        return current;
    }

    void main() {
        vUv = uv;
		vDist = dist;
		vCurveIndex = curveIndex;
		vMigrationData = migrationData;
        gl_Position = getPosition();
    }
`,en=`
    precision highp float;

	uniform vec2 uResolution;
	uniform float uDPR;
    uniform vec3 uLineColor;
    uniform vec3 uToColor;
    uniform vec3 uFromColor;
    uniform float uTime;
    uniform float uThickness;
    uniform float uSpeed;
    uniform float uFlat;
    uniform float uAnimate;
    uniform sampler2D tMap;
    uniform float uLookups;
    uniform float uChannels;
    uniform float uLanes;
    uniform float uMigrationBias;
	uniform vec2 uAlpha;
	uniform float uFade;


    varying vec2 vUv;
	varying float vDist;
	varying float vCurveIndex;
	varying vec3 vMigrationData;
	varying float vSegmentDist;

	float range(float oldValue, float oldMin, float oldMax, float newMin, float newMax) {
		float oldRange = oldMax - oldMin;
		float newRange = newMax - newMin;
		return (((oldValue - oldMin) * newRange) / oldRange) + newMin;
	}

	float crange(float oldValue, float oldMin, float oldMax, float newMin, float newMax) {
		return clamp(range(oldValue, oldMin, oldMax, newMin, newMax), min(newMax, newMin), max(newMin, newMax));
	}

	vec3 remapMigrationCountToParticles(float migrationCount) {
    // Channels 1 - 3
    float emChannels = floor(crange(migrationCount, 200.0, 2000.0, 1.0, 3.99));
		// Lookups 1 - 6
    float emLookups = floor(crange(migrationCount, 2000.0, 50000.0, 1.0, 6.99));
		// Lanes 1 - 7
		float emLanes = floor(crange(migrationCount, 50000.0, 1000000.0, 1.0, 7.99));

		return vec3(emLookups, emChannels, emLanes);
	}


    void main() {
        vec3 color = vec3(0);
        float alpha = 1.0;

		float aspect = uResolution.x / uResolution.y;

		// For width of texture (7 lanes)
		float thMult = 7.0;
		float th = uThickness;

		// Emigration
		// float emSpeed = crange(vMigrationData.x, 100.0, 1000000.0 * uMigrationBias, 0.2, 2.0);
		float emSpeed = 0.5;
		vec3 emRemapping = remapMigrationCountToParticles(vMigrationData.x);
		float emLookups = emRemapping.x;
		float emChannels = emRemapping.y;
		float emLanes = emRemapping.z;
		// float emLookups = floor(crange(vMigrationData.x, 100.0, 100000.0 * uMigrationBias, 1.0, 4.9));
		// float emChannels = floor(crange(vMigrationData.x, 1000.0, 150000.0 * uMigrationBias, 1.0, 3.9));
		// float emLanes = floor(crange(vMigrationData.x, 100.0, 200000.0 * uMigrationBias, 1.0, 7.9));

		// Override from tool
		if (uLookups > 0.5) {
			emLookups = uLookups;
			emChannels = uChannels;
			emLanes = uLanes;
		}
		// offset lanes if 2, 4 and 6
		float emLanesOffset = 0.0;
		if ((emLanes > 5.5 && emLanes < 6.5) || (emLanes > 3.5 && emLanes < 4.5) || (emLanes > 1.5 && emLanes < 2.5)) {
			emLanesOffset = 1.0 / thMult * 0.5;
		}
		float emLanesLast = max(1.0, emLanes - 1.0);
		float emLanesLastOffset = 0.0;
		if ((emLanesLast > 5.5 && emLanesLast < 6.5) || (emLanesLast > 3.5 && emLanesLast < 4.5) || (emLanesLast > 1.5 && emLanesLast < 2.5)) {
			emLanesLastOffset = 1.0 / thMult * 0.5;
		}

		// float imSpeed = crange(vMigrationData.y, 100.0, 2000000.0 * uMigrationBias, 0.2, 2.0);
		float imSpeed = 0.5;
		vec3 imRemapping = remapMigrationCountToParticles(vMigrationData.y);
		float imLookups = imRemapping.x;
		float imChannels = imRemapping.y;
		float imLanes = imRemapping.z;
		// float imLookups = floor(crange(vMigrationData.y, 100.0, 100000.0 * uMigrationBias, 1.0, 4.9));
		// float imChannels = floor(crange(vMigrationData.y, 1000.0, 150000.0 * uMigrationBias, 1.0, 3.9));
		// float imLanes = floor(crange(vMigrationData.y, 100.0, 200000.0 * uMigrationBias, 1.0, 7.9));

		// Override from tool
		if (uLookups > 0.5) {
			imLookups = uLookups;
			imChannels = uChannels;
			imLanes = uLanes;
		}
		// offset lanes if 2, 4 and 6
		float imLanesOffset = 0.0;
		if ((imLanes > 5.5 && imLanes < 6.5) || (imLanes > 3.5 && imLanes < 4.5) || (imLanes > 1.5 && imLanes < 2.5)) {
			imLanesOffset = 1.0 / thMult * 0.5;
		}
		float imLanesLast = max(1.0, imLanes - 1.0);
		float imLanesLastOffset = 0.0;
		if ((imLanesLast > 5.5 && imLanesLast < 6.5) || (imLanesLast > 3.5 && imLanesLast < 4.5) || (imLanesLast > 1.5 && imLanesLast < 2.5)) {
			imLanesLastOffset = 1.0 / thMult * 0.5;
		}

		// Cull to lanes early to save a lot of overdraw
		float maxLanes = max(emLanes, imLanes);
		if (smoothstep(maxLanes + 0.01, maxLanes, abs(vUv.x - 0.5) * thMult * 2.0) < 0.1) discard;


		// 4 lookups
		vec3 particlesEm1RGB = texture2D(tMap, vec2(vUv.x + emLanesOffset, 1.0 * vDist * (15.0 / th) + uTime * uAnimate * -uSpeed * emSpeed * 0.2 * 0.61 * (10.0 / th) + 0.00 + vCurveIndex * 0.2342)).rgb;
		vec3 particlesEm2RGB = vec3(0);
		vec3 particlesEm3RGB = vec3(0);
		vec3 particlesEm4RGB = vec3(0);
		vec3 particlesEm5RGB = vec3(0);
		vec3 particlesEm6RGB = vec3(0);
		if (emLookups > 1.5) {
			particlesEm2RGB = texture2D(tMap, vec2(vUv.x + emLanesOffset, 1.1 * vDist * (15.0 / th) + uTime * uAnimate * -uSpeed * emSpeed * 0.2 * 0.73 * (10.0 / th) + 0.30 + vCurveIndex * 0.7234)).rgb;
			if (emLookups > 2.5) {
				particlesEm3RGB = texture2D(tMap, vec2(vUv.x + emLanesLastOffset, 1.2 * vDist * (15.0 / th) + uTime * uAnimate * -uSpeed * emSpeed * 0.2 * 0.87 * (10.0 / th) + 0.72 + vCurveIndex * 0.4836)).rgb;
				if (emLookups > 3.5) {
					particlesEm4RGB = texture2D(tMap, vec2(vUv.x + emLanesLastOffset, 1.3 * vDist * (15.0 / th) + uTime * uAnimate * -uSpeed * emSpeed * 0.2 * 1.0 * (10.0 / th) + 0.94 + vCurveIndex * 0.9429)).rgb;
					if (emLookups > 4.5) {
						particlesEm5RGB = texture2D(tMap, vec2(vUv.x + emLanesOffset, 1.2 * vDist * (15.0 / th) + uTime * uAnimate * -uSpeed * emSpeed * 0.2 * 0.78 * (10.0 / th) + 0.58 + vCurveIndex * 0.2542)).rgb;
						if (emLookups > 5.5) {
							particlesEm6RGB = texture2D(tMap, vec2(vUv.x + emLanesOffset, 1.3 * vDist * (15.0 / th) + uTime * uAnimate * -uSpeed * emSpeed * 0.2 * 0.94 * (10.0 / th) + 0.12 + vCurveIndex * 0.11543)).rgb;
						}
					}
				}
			}
		}
		// Channels
		float particlesEm1 = particlesEm1RGB.r;
		float particlesEm2 = particlesEm2RGB.g;
		float particlesEm3 = particlesEm3RGB.b;
		float particlesEm4 = particlesEm4RGB.r;
		float particlesEm5 = particlesEm5RGB.g;
		float particlesEm6 = particlesEm6RGB.b;
		if (emChannels > 1.5) {
			particlesEm1 = max(particlesEm1, particlesEm1RGB.g);
			particlesEm2 = max(particlesEm1, particlesEm2RGB.b);
			particlesEm3 = max(particlesEm2, particlesEm3RGB.r);
			particlesEm4 = max(particlesEm4, particlesEm4RGB.g);
			particlesEm5 = max(particlesEm5, particlesEm5RGB.b);
			particlesEm6 = max(particlesEm6, particlesEm6RGB.r);
		}
		if (emChannels > 2.5) {
			particlesEm1 = max(particlesEm1, particlesEm1RGB.b);
			particlesEm2 = max(particlesEm1, particlesEm2RGB.r);
			particlesEm3 = max(particlesEm2, particlesEm3RGB.g);
			particlesEm4 = max(particlesEm4, particlesEm4RGB.b);
			particlesEm5 = max(particlesEm5, particlesEm5RGB.r);
			particlesEm6 = max(particlesEm6, particlesEm6RGB.g);
		}
		// Lanes
		particlesEm1 *= smoothstep(emLanes + 0.01, emLanes, abs(vUv.x - 0.5) * thMult * 2.0) * 1.0;
		particlesEm2 *= smoothstep(emLanes + 0.01, emLanes, abs(vUv.x - 0.5) * thMult * 2.0) * 0.9;
		particlesEm3 *= smoothstep(emLanesLast + 0.01, emLanesLast, abs(vUv.x - 0.5) * thMult * 2.0) * 0.8;
		particlesEm4 *= smoothstep(emLanesLast + 0.01, emLanesLast, abs(vUv.x - 0.5) * thMult * 2.0) * 0.7;
		particlesEm5 *= smoothstep(emLanes + 0.01, emLanes, abs(vUv.x - 0.5) * thMult * 2.0) * 0.8;
		particlesEm6 *= smoothstep(emLanes + 0.01, emLanes, abs(vUv.x - 0.5) * thMult * 2.0) * 0.7;
		// Merge lookups
		float particlesEm = particlesEm1;
		if (emLookups > 1.5) {
			particlesEm = max(particlesEm, particlesEm2);
		}
		if (emLookups > 2.5) {
			particlesEm = max(particlesEm, particlesEm3);
		}
		if (emLookups > 3.5) {
			particlesEm = max(particlesEm, particlesEm4);
		}
		if (emLookups > 4.5) {
			particlesEm = max(particlesEm, particlesEm5);
		}
		if (emLookups > 5.5) {
			particlesEm = max(particlesEm, particlesEm6);
		}
		// Hide if 0
		if (vMigrationData.x < 0.5) {
			particlesEm = 0.0;
		}
		// Fade
		particlesEm *= uAlpha.x;
		// particlesEm *= 0.0;




		// Immigration

		// 4 lookups
		float at = 0.0;
		// + sin(uTime * -0.6 + vUv.y * vDist * 20.0 + 0.00) * 0.05
		vec3 particlesIm1RGB = texture2D(tMap, vec2(vUv.x + imLanesOffset, vDist * (15.0 / th) + uTime * uAnimate * uSpeed * imSpeed * 0.2 * 0.61 * (10.0 / th) + 0.00 + vCurveIndex * 0.2342)).rgb;
		vec3 particlesIm2RGB = vec3(0);
		vec3 particlesIm3RGB = vec3(0);
		vec3 particlesIm4RGB = vec3(0);
		vec3 particlesIm5RGB = vec3(0);
		vec3 particlesIm6RGB = vec3(0);
		if (imLookups > 1.5) {
			particlesIm2RGB = texture2D(tMap, vec2(vUv.x + imLanesOffset, vDist * (15.0 / th) + uTime * uAnimate * uSpeed * imSpeed * 0.2 * 0.65 * (10.0 / th) + 0.30 + vCurveIndex * 0.7234)).rgb;
			if (imLookups > 2.5) {
				particlesIm3RGB = texture2D(tMap, vec2(vUv.x + imLanesLastOffset, vDist * (15.0 / th) + uTime * uAnimate * uSpeed * imSpeed * 0.2 * 0.89 * (10.0 / th) + 0.72 + vCurveIndex * 0.4836)).rgb;
				if (imLookups > 3.5) {
					particlesIm4RGB = texture2D(tMap, vec2(vUv.x + imLanesLastOffset, vDist * (15.0 / th) + uTime * uAnimate * uSpeed * imSpeed * 0.2 * 0.94 * (10.0 / th) + 0.94 + vCurveIndex * 0.9429)).rgb;
					if (imLookups > 4.5) {
						particlesIm5RGB = texture2D(tMap, vec2(vUv.x + imLanesOffset, vDist * (15.0 / th) + uTime * uAnimate * uSpeed * imSpeed * 0.2 * 0.77 * (10.0 / th) + 0.46 + vCurveIndex * 0.2184)).rgb;
						if (imLookups > 5.5) {
							particlesIm6RGB = texture2D(tMap, vec2(vUv.x + imLanesOffset, vDist * (15.0 / th) + uTime * uAnimate * uSpeed * imSpeed * 0.2 * 0.81 * (10.0 / th) + 0.12 + vCurveIndex * 0.1143)).rgb;
						}
					}
				}
			}
		}

		// Channels
		float particlesIm1 = particlesIm1RGB.r;
		float particlesIm2 = particlesIm2RGB.g;
		float particlesIm3 = particlesIm3RGB.b;
		float particlesIm4 = particlesIm4RGB.r;
		float particlesIm5 = particlesIm5RGB.g;
		float particlesIm6 = particlesIm6RGB.b;
		if (imChannels > 1.5) {
			particlesIm1 = max(particlesIm1, particlesIm1RGB.g);
			particlesIm2 = max(particlesIm1, particlesIm2RGB.b);
			particlesIm3 = max(particlesIm2, particlesIm3RGB.r);
			particlesIm4 = max(particlesIm4, particlesIm4RGB.g);
			particlesIm5 = max(particlesIm5, particlesIm5RGB.b);
			particlesIm6 = max(particlesIm6, particlesIm6RGB.r);
		}
		if (imChannels > 2.5) {
			particlesIm1 = max(particlesIm1, particlesIm1RGB.b);
			particlesIm2 = max(particlesIm1, particlesIm2RGB.r);
			particlesIm3 = max(particlesIm2, particlesIm3RGB.g);
			particlesIm4 = max(particlesIm4, particlesIm4RGB.b);
			particlesIm5 = max(particlesIm5, particlesIm5RGB.r);
			particlesIm6 = max(particlesIm6, particlesIm6RGB.g);
		}
		// Lanes
		particlesIm1 *= smoothstep(imLanes + 0.01, imLanes, abs(vUv.x - 0.5) * thMult * 2.0) * 1.0;
		particlesIm2 *= smoothstep(imLanes + 0.01, imLanes, abs(vUv.x - 0.5) * thMult * 2.0) * 0.9;
		particlesIm3 *= smoothstep(imLanesLast + 0.01, imLanesLast, abs(vUv.x - 0.5) * thMult * 2.0) * 0.8;
		particlesIm4 *= smoothstep(imLanesLast + 0.01, imLanesLast, abs(vUv.x - 0.5) * thMult * 2.0) * 0.7;
		particlesIm5 *= smoothstep(imLanes + 0.01, imLanes, abs(vUv.x - 0.5) * thMult * 2.0) * 0.8;
		particlesIm6 *= smoothstep(imLanes + 0.01, imLanes, abs(vUv.x - 0.5) * thMult * 2.0) * 0.7;
		// Merge lookups
		float particlesIm = particlesIm1;
		if (imLookups > 1.5) {
			particlesIm = max(particlesIm, particlesIm2);
		}
		if (imLookups > 2.5) {
			particlesIm = max(particlesIm, particlesIm3);
		}
		if (imLookups > 3.5) {
			particlesIm = max(particlesIm, particlesIm4);
		}
		if (imLookups > 4.5) {
			particlesIm = max(particlesIm, particlesIm5);
		}
		if (imLookups > 5.5) {
			particlesIm = max(particlesIm, particlesIm6);
		}
		// Hide if 0
		if (vMigrationData.y < 0.5) {
			particlesIm = 0.0;
		}
		// Fade
		particlesIm *= uAlpha.y;
		// particlesIm *= 0.0;


		float particles = max(particlesEm, particlesIm);

		alpha *= particles;

		float lineThickness = 0.04 / thMult;
		float centerLine = smoothstep(lineThickness + 0.001, lineThickness, abs(vUv.x - 0.5));
		centerLine *= 0.5;
		alpha += centerLine;

		// Color certain parts
		color = mix(color, uLineColor, centerLine);
		color = mix(color, uFromColor, particlesIm);
		color = mix(color, uToColor, particlesEm);

		// Focus fade
		// alpha *= mix(0.1, 1.0, vMigrationData.z);
		color *= mix(0.2, 1.0, vMigrationData.z);
		// alpha = vMigrationData.z;

		// Fade start and end
		color *= smoothstep(1.0, 1.0 - 0.05 / vDist, vUv.y + pow(abs(vUv.x - 0.5) * 2.0, 3.0) * 0.03 / vDist);

		color = mix(color, vec3(vUv, 1.0), uFlat);
		alpha = mix(alpha, 1.0, uFlat);

		color *= smoothstep(0.005, 0.01, vSegmentDist);
		alpha *= smoothstep(0.005, 0.01, vSegmentDist);

		color *= uFade;
		alpha *= uFade;

		if (alpha < 0.01) discard;

        gl_FragColor.rgb = color;
        gl_FragColor.a = alpha;
    }
`,Oe=65535;class sn{constructor(t,e){const{world:s}=e.data,{uTime:r,scene:n}=s,a={value:yt.load(t,{src:"https://static01.nytimes.com/newsgraphics/2024-03-08-fb-migration/7e67bd46-2294-4a6d-aaae-b28d9c40a225/_assets/world/images/particles-7-rgb.png",wrapT:t.REPEAT,generateMipmaps:!1})},o=[],l={value:3},h={value:3},c={value:3};e.link("lookups",({lookups:I})=>l.value=I),e.link("channels",({channels:I})=>h.value=I),e.link("lanes",({lanes:I})=>c.value=I);const u={value:1},d={value:new Dt("#ff5400")},f={value:new Dt("#ff5400")},p={value:new Dt("#ff5400")},g={value:10},x={value:1},m={value:0},E={value:1},y={value:0},b={value:new tt(1)},w={value:0};e.link("migrationBias",({migrationBias:I})=>u.value=I),e.link("lineColor",({lineColor:I})=>d.value.set(I)),e.link("toColor",({toColor:I})=>f.value.set(I)),e.link("fromColor",({fromColor:I})=>p.value.set(I)),e.link("thickness",({thickness:I})=>g.value=I),e.link("speed",({speed:I})=>x.value=I),e.link("flat",({flat:I})=>m.value=Number(I)),e.link("animate",({animate:I})=>E.value=Number(I)),e.link("bulge",({bulge:I})=>y.value=I),e.link("showPoints",({showPoints:I})=>Number(I)),e.link("toAlpha",({toAlpha:I})=>b.value[0]=I),e.link("fromAlpha",({fromAlpha:I})=>b.value[1]=I);const v=new it,_=new it,R=(I,G,z=0)=>{const B=v,U=_;U.position.z=1,U.setParent(B);const V=-I*Math.PI/180+(Math.random()-.5)*z,W=G*Math.PI/180+(Math.random()-.5)*z;return B.rotation.x=V,B.rotation.y=W,B.updateMatrixWorld(),new S().fromArray(U.worldMatrix,12)},A=(I,G,z=.5)=>I.clone().lerp(G,z).normalize(),P=I=>I*(Math.PI/180),D=(I,G,z=1)=>{const[B,U]=I,[V,W]=G,N=P(V-B),q=P(W-U),M=Math.sin(N/2)**2+Math.cos(P(B))*Math.cos(P(V))*Math.sin(q/2)**2,H=2*Math.atan2(Math.sqrt(M),Math.sqrt(1-M));return z*H},F=(I,G,z=1.2,B,U,V)=>{const W=R(I[0],I[1]),N=R(G[0],G[1]),q=D(I,G),M=1+q*.3,H=1+q*.4;z*=.8,z*=H;const K=Math.ceil(30*M),T=A(W,N,.5-.15/M).multiply(z),O=A(W,N,.5+.15/M).multiply(z),X=new xt({points:[W,T,O,N],type:xt.CUBICBEZIER}).getPoints(K),Tt=new Ce(t,{points:X,onlyData:!0,emigration:B,immigration:U,isFocused:Number(V)});return Tt.height=z,Tt};function L(I){let G=0,z=0;if(I.forEach(X=>{G+=X.index.length,z+=X.position.length/3}),G>Oe){console.warn(`Too many indices: ${G}`);return}const B=new Float32Array(z*3),U=new Float32Array(z*3),V=new Float32Array(z*3),W=new Float32Array(z*1),N=new Float32Array(z*1),q=new Float32Array(z*1),M=new Float32Array(z*3),H=new Float32Array(z*2),K=new Uint16Array(G);let T=0,O=0;return I.forEach(X=>{B.set(X.position,O*3),U.set(X.prev,O*3),V.set(X.next,O*3),W.set(X.side,O*1),N.set(X.dist,O*1),q.set(X.curveIndex,O*1),M.set(X.migrationData,O*3),H.set(X.uv,O*2),K.set(X.index.map(Tt=>Tt+O),T),T+=X.index.length,O+=X.position.length/3}),new vt(t,{position:{size:3,data:B},prev:{size:3,data:U},next:{size:3,data:V},side:{size:1,data:W},dist:{size:1,data:N},curveIndex:{size:1,data:q},migrationData:{size:3,data:M},uv:{size:2,data:H},index:{size:1,data:K}})}function C(I){const G=[],z=[];let B=0;I.forEach(U=>{B+U.index.length>Oe&&(G.push(L(z)),z.length=0,B=0),B+=U.index.length,z.push(U)}),G.push(L(z)),G.forEach(U=>{const V=new Ce(t,{geometry:U,vertex:tn,fragment:en,uniforms:{uLineColor:d,uToColor:f,uFromColor:p,uMigrationBias:u,uThickness:g,uSpeed:x,uTime:r,uFlat:m,uAnimate:E,uBulge:y,tMap:a,uLookups:l,uChannels:h,uLanes:c,uAlpha:b,uFade:w}});V.mesh.setParent(n),V.mesh.program.setBlendFunc(t.ONE,t.ONE),V.mesh.program.depthWrite=!1,s.onResize(()=>V?.resize?.()),o.push(V)})}function k(){if(!e.data.data||!e.data.fromCountries||!e.data.toCountries||!e.data.focusToCountries||!e.data.years)return;o.forEach(B=>{B.mesh.setParent(null),B.resize=null,B.geometry.remove(),B.program.remove(),B.mesh=null}),o.length=0;const I=[],G=new Map;e.data?.data?.migrationData?.forEach(([B,U,V,W])=>{if(!e.data.years?.includes(V))return;const N=e.data.showInflow&&e.data.fromCountries.includes(B.toString())&&e.data.toCountries.includes(U.toString()),q=e.data.showOutflow&&e.data.fromCountries.includes(U.toString())&&e.data.toCountries.includes(B.toString());if(!N&&!q)return;const M=[B,U].sort().join("-");let H=G.get(M);const K=B,T=U;if(e.data.fromCountries.includes(B.toString())||(B=T,U=K),!H){const O=e.data.data.countryData[B],j=e.data.data.countryData[U],X=!e.data.focusToCountries.length||e.data.focusToCountries.includes(U.toString())||e.data.focusToCountries.includes(B.toString());H={latLongA:[O[2],O[3]],latLongB:[j[2],j[3]],from:O[1],to:j[1],fromIndex:B,toIndex:U,emigration:0,immigration:0,isFocused:X},G.set(M,H)}H.fromIndex===K&&(H.emigration+=W),H.toIndex===K&&(H.immigration+=W)});const z=[];G.forEach(({latLongA:B,latLongB:U,from:V,to:W,emigration:N,immigration:q,isFocused:M})=>{if(N<St&&q<St)return;e.data.netMigration&&(N>q?(N-=q,q=0):(q-=N,N=0));const H=F(B,U,1.2,N,q,M);I.push(H.data);const K=R(B[0],B[1]),T=R(U[0],U[1]),O=ct.mix(H.height,1.2,.5),j=A(K,T,.5).multiply(O);z.push({midPoint:j,from:V,to:W,emigration:N,immigration:q})}),C(I),e.push({dataLabels:z}),w.value=0,new At(w,1e3,{value:1})}const Y=[];let Q=null;function $({data:I,trackPoints:G,onTrackPointsUpdate:z}){!I||!I.countryData||(z&&(Q=z),Y.length=0,G.forEach(({countryIndex:B,migrationIndices:U,distMult:V=1})=>{if(B){const W=I.countryData[B],N=[W[2],W[3]],q=R(N[0],N[1]);q.multiply(V),Y.push(q);return}if(U){const W=I.countryData[U[0]],N=I.countryData[U[1]],q=[W[2],W[3]],M=[N[2],N[3]],H=R(q[0],q[1]),K=R(M[0],M[1]),O=1+D(q,M)*.4;let j=1.2;j*=.8,j*=O,j*=V;const X=A(H,K,.5).multiply(j);Y.push(X);return}}))}const Z=new S;function st(I){Z.copy(n.position),I.project(Z);const G=ze(Z.z,I.near,I.far),z=Y.map(B=>{Z.copy(B),Z.applyMatrix4(n.worldMatrix),I.project(Z);const U=G-ze(Z.z,I.near,I.far),V=Z.x*.5+.5,W=-Z.y*.5+.5,N=s.gl.canvas.getBoundingClientRect(),q=N.x+V*N.width,M=N.y+W*N.height;return[q,M,U]});Q&&Q(z)}function dt(I,G,z){st(z)}e.link(["data","fromCountries","toCountries","focusToCountries","years","netMigration","showInflow","showOutflow"],()=>k()),e.link(["data","onTrackPointsUpdate","trackPoints"],$),s.onBeforeRender(dt),this.match={objectName:"//"},this.add=()=>{},this.fallback=()=>{},this.destroy=()=>{}}}function ze(i,t,e){const s=2*i-1;return 2*t*e/(e+t-s*(e-t))}class rn{constructor(t,e){const{world:s}=e.data,{camera:r,scene:n}=s,a=new it;r.setParent(a);{let m=function(y,b,w=c.target,v){v=v||a.position.len();const _=h(y,b).multiply(v);e.push({camera:{position:[..._],target:[...w]}})},E=function(){p.lerp(_i.tilt,.04),g.lerp(p,.06),x.lerp(g,.06),n.rotation.y=x.x*.05;const y=t.canvas.clientWidth/t.canvas.clientHeight,b=ct.map(y,.5,1,11,6,!0);r.fov!==b&&r.perspective({fov:b}),c.rotateSpeed=.05*(c.offset.len()/20)*(r.fov/6),c.update(),a.updateMatrixWorld(),c.enabled&&e.push({"camera-position":a.position,"camera-target":c.target})};r.perspective({fov:11}),a.position.z=20;const c=new cr(a,{enabled:!1,element:t.canvas,zoomSpeed:.3,rotateSpeed:.05,panSpeed:.014,inertia:.85,minDistance:5.2,maxDistance:30,enableZoom:!1,enablePan:!1});let u=!0;const d=new S,f=new S,p=new tt,g=new tt,x=new tt;e.link("camera",({camera:y})=>{const{position:b,target:w}=y;if(u)a.position.copy(b),c.target.copy(w),c.forcePosition();else{const v=y.duration||2e3,_=y.ease||"inOutQuint";d.copy(a.position),f.copy(c.target),new At(f,v,{ease:_,x:w[0],y:w[1],z:w[2]}),new At(d,v,{ease:_,x:b[0],y:b[1],z:b[2],update:()=>{a.position.copy(d),c.target.copy(f),c.forcePosition()}})}u=!1}),e.link("interactive",({interactive:y})=>{c.enabled=!!y}),e.link("enablePan",({enablePan:y})=>{c.enablePan=y}),e.link("enableZoom",({enableZoom:y})=>{c.enableZoom=y}),e.link("autoRotate",({autoRotate:y})=>{c.autoRotate=y}),e.link("autoRotateSpeed",({autoRotateSpeed:y})=>{c.autoRotateSpeed=y}),e.push({lookAtLatLong:m}),s.onBeforeRender(E)}const o=new it,l=new it;function h(c,u,d=0){const f=o,p=l;p.position.z=1,p.setParent(f);const g=-c*Math.PI/180+(Math.random()-.5)*d,x=u*Math.PI/180+(Math.random()-.5)*d;return f.rotation.x=g,f.rotation.y=x,f.updateMatrixWorld(),new S().fromArray(p.worldMatrix,12)}this.match={objectName:"///"},this.add=()=>{},this.fallback=()=>{},this.destroy=()=>{}}}class nn{constructor(t,e){const{world:s}=e.data,{uTime:r}=s;{const n=new Rt(t,{width:4,height:4}),a=new ot(t,{vertex:`
                    attribute vec2 uv;
                    attribute vec3 position;
                    attribute vec3 normal;

                    uniform mat4 modelViewMatrix;
                    uniform mat4 projectionMatrix;
                    uniform float uTime;

                    varying vec2 vUv;

					mat4 billboardMatrix(mat4 inMat4) {
						mat4 outMat4 = inMat4;
						outMat4[0][0] = 1.0;
						outMat4[0][1] = 0.0;
						outMat4[0][2] = 0.0;
						// If spherical
						outMat4[1][0] = 0.0;
						outMat4[1][1] = 1.0;
						outMat4[1][2] = 0.0;
						// end if spherical
						outMat4[2][0] = 0.0;
						outMat4[2][1] = 0.0;
						outMat4[2][2] = 1.0;
						return outMat4;
					}

                    void main() {
                        vUv = uv;
                        vec3 pos = position;
                        
                        gl_Position = projectionMatrix * billboardMatrix(modelViewMatrix) * vec4(pos, 1.0);
                    }
                `,fragment:`
                    precision highp float;

					#define PI 3.141592653589793

                    varying vec2 vUv;

					highp float rand(const in vec2 uv) {
						const highp float a = 12.9898, b = 78.233, c = 43758.5453;
						highp float dt = dot(uv.xy, vec2(a, b)), sn = mod(dt, PI);
						return fract(sin(sn) * c);
					}

					float range(float oldValue, float oldMin, float oldMax, float newMin, float newMax) {
						float oldRange = oldMax - oldMin;
						float newRange = newMax - newMin;
						return (((oldValue - oldMin) * newRange) / oldRange) + newMin;
					}

					float crange(float oldValue, float oldMin, float oldMax, float newMin, float newMax) {
						return clamp(range(oldValue, oldMin, oldMax, newMin, newMax), min(newMax, newMin), max(newMin, newMax));
					}

                    void main() {
                        vec3 color = vec3(1.0);
                        float alpha = 1.0;
						
						color -= 0.75 * pow(crange(length(vUv - 0.5) + rand(vUv * 13.02) * 0.03, 0.2, 0.5, 1.0, 0.0), 3.0);

						color += pow(crange(length(vUv - vec2(0.55, 0.7)), 0.2, 0.6, 1.0, 0.0), 3.0) * 0.5;

						color = 1.0 - color;
						color = max(color, vec3(0));
						color *= 0.2;
						color += vec3(0.07);

                        gl_FragColor.rgb = color;
                        gl_FragColor.a = alpha;
                    }
                `,uniforms:{uTime:r},depthWrite:!1});new ft(t,{geometry:n,program:a}).setParent(s.scene)}this.match={meshName:"///"},this.add=()=>{},this.fallback=()=>{},this.destroy=()=>{}}}class an{constructor(t,e){const{world:s}=e.data,{uTime:r,scene:n,uResolution:a}=s,o={value:1};e.link("textSize",({textSize:A})=>o.value=A);const l=`#version 300 es
                #define attribute in
                #define varying out

                attribute vec2 uv;
                attribute vec3 position;

                uniform mat4 modelMatrix;
                uniform mat4 modelViewMatrix;
                uniform mat4 projectionMatrix;
                uniform vec3 cameraPosition;

				uniform float uTime;
				uniform vec2 uResolution;
				uniform float uTextSize;

                varying vec2 vUv;
                varying float vGlobeFront;

                mat4 billboardMatrix(mat4 inMat4) {
                    mat4 outMat4 = inMat4;
                    outMat4[0][0] = 1.0;
                    outMat4[0][1] = 0.0;
                    outMat4[0][2] = 0.0;
                    outMat4[1][0] = 0.0;
                    outMat4[1][1] = 1.0;
                    outMat4[1][2] = 0.0;
                    outMat4[2][0] = 0.0;
                    outMat4[2][1] = 0.0;
                    outMat4[2][2] = 1.0;
                    return outMat4;
                }

                void main() {
                    vUv = uv;

					vec3 pos = position;

					vec4 mvPos = billboardMatrix(modelViewMatrix) * vec4(pos, 1.0);
					float dist = length(mvPos.xyz);

					// Keep same size regardless of distance
					pos *= dist / 10.0;
					// Keep same size regardless of canvas resolution
					pos *= 1000.0 / uResolution.y;
					// Size from GUI
					pos *= uTextSize;


					// Compute if text is on the front or back of the globe
					vec3 cameraDir = normalize(cameraPosition);
					vec3 labelDir = normalize(modelMatrix[3].xyz);
					vGlobeFront = dot(cameraDir, labelDir);

                    gl_Position = projectionMatrix * billboardMatrix(modelViewMatrix) * vec4(pos, 1.0);
                }
            `,h=`#version 300 es
                precision highp float;
                #define varying in
                #define texture2D texture
                #define gl_FragColor FragColor
                out vec4 FragColor;

                uniform sampler2D tMap;

                varying vec2 vUv;
				varying float vGlobeFront;

                void main() {
                    vec3 tex = texture2D(tMap, vUv).rgb;
                    float signedDist = max(min(tex.r, tex.g), min(max(tex.r, tex.g), tex.b)) - 0.5;
                    float d = fwidth(signedDist);
                    float alpha = smoothstep(-d, d, signedDist);

					alpha *= smoothstep(-0.1, 0.2, vGlobeFront);

                    if (alpha < 0.01) discard;

                    gl_FragColor.rgb = vec3(1);
                    gl_FragColor.a = alpha;
                }
            `,c={value:yt.load(t,{src:"https://static01.nytimes.com/newsgraphics/2024-03-08-fb-migration/7e67bd46-2294-4a6d-aaae-b28d9c40a225/_assets/world/fonts/NYTFranklinBold.png",generateMipmaps:!1})},u={value:yt.load(t,{src:"https://static01.nytimes.com/newsgraphics/2024-03-08-fb-migration/7e67bd46-2294-4a6d-aaae-b28d9c40a225/_assets/world/fonts/NYTFranklinSemibold.png",generateMipmaps:!1})},d=fetch("https://static01.nytimes.com/newsgraphics/2024-03-08-fb-migration/7e67bd46-2294-4a6d-aaae-b28d9c40a225/_assets/world/fonts/NYTFranklinBold.json").then(A=>A.json()),f=fetch("https://static01.nytimes.com/newsgraphics/2024-03-08-fb-migration/7e67bd46-2294-4a6d-aaae-b28d9c40a225/_assets/world/fonts/NYTFranklinSemibold.json").then(A=>A.json()),p=new ot(t,{vertex:l,fragment:h,uniforms:{tMap:c,uTime:r,uTextSize:o,uResolution:a},transparent:!0,depthWrite:!1,depthTest:!1}),g=new ot(t,{vertex:l,fragment:h,uniforms:{tMap:u,uTime:r,uTextSize:o,uResolution:a},transparent:!0,depthWrite:!1,depthTest:!1}),x=(A,P,D=0,F=0)=>{const L=new it,C=new it;C.position.z=1+F,C.setParent(L);const k=-A*Math.PI/180+(Math.random()-.5)*D,Y=P*Math.PI/180+(Math.random()-.5)*D;return L.rotation.x=k,L.rotation.y=Y,L.updateMatrixWorld(),new S().fromArray(C.worldMatrix,12)},m=(A,P,{align:D="center",lineHeight:F=1.1,program:L=p}={})=>{const C=new mr({font:A,text:P.toUpperCase(),align:D,letterSpacing:.02,size:.02,lineHeight:F}),k=new vt(t,{position:{size:3,data:C.buffers.position},uv:{size:2,data:C.buffers.uv},id:{size:1,data:C.buffers.id},index:{data:C.buffers.index}}),Y=new ft(t,{geometry:k,program:L});return Y.setParent(n),Y},E=[];let y=0;const b=async()=>{E.forEach(D=>{D.setParent(null),D.geometry.remove()}),E.length=0;const A=++y,P=await d;A===y&&e.data.data.countryData.forEach(async([D,F,L,C],k)=>{if(!e.data.labelCountries.includes(k.toString()))return;const Y=m(P,F);Y.position.copy(x(L,C,0,.05)),E.push(Y)})},w=[];let v=0;const _=async({dataLabels:A,showMigrationLabels:P})=>{if(!A||(w.forEach(L=>{L.setParent(null),L.geometry.remove()}),w.length=0,!P))return;const D=++v,F=await f;D===v&&A.forEach(async({midPoint:L,emigration:C,immigration:k,from:Y,to:Q},$)=>{if(!C&&!k)return;const Z=m(F,`${C?`Out: ${$t.delimit(C.toString())}`:""}${k?`
 In: ${$t.delimit(k.toString())}`:""}`,{align:"center",lineHeight:1.4,program:g});Z.position.copy(L),w.push(Z)})};e.link(["labelCountries"],()=>b()),e.link(["dataLabels","showMigrationLabels"],A=>_(A)),bt.add(R);function R(A,P){E.forEach(D=>{D.scale.set(D.scale.x+A*.001)})}this.match={objectName:"//"},this.add=()=>{},this.fallback=()=>{},this.destroy=()=>{}}}class on{constructor(t,e){const{world:s}=e.data;{const r={value:1};e.link("worldLoaded",({worldLoaded:l})=>{l&&new At(r,1e3,{value:0,ease:"inOutCubic"})});const n=new Rt(t,{width:4,height:4}),a=new ot(t,{vertex:`
                    attribute vec2 uv;
                    attribute vec2 position;

                    varying vec2 vUv;

                    void main() {
                        vUv = uv;
                        gl_Position = vec4(position, 0, 1);
                    }
                `,fragment:`
                    precision highp float;

                    varying vec2 vUv;

                    uniform float uAlpha;

                    void main() {
                        vec3 color = vec3(0.07);
                        float alpha = 1.0;
						
						alpha *= uAlpha;

                        gl_FragColor.rgb = color;
                        gl_FragColor.a = alpha;
                    }
                `,uniforms:{uAlpha:r},transparent:!0,depthTest:!1,depthWrite:!1});new ft(t,{geometry:n,program:a}).setParent(s.scene)}this.match={meshName:"///"},this.add=()=>{},this.fallback=()=>{},this.destroy=()=>{}}}function ln(i){let t,e,s,r,n,a;function o(h){i[38](h)}let l={element:i[2]};return i[0]!==void 0&&(l.intersecting=i[0]),t=new Vr({props:l}),Gt.push(()=>mi(t,"intersecting",o)),{c(){gi(t.$$.fragment),s=ci(),r=Xt("div"),n=Xt("canvas"),this.h()},l(h){xi(t.$$.fragment,h),s=ui(h),r=Yt(h,"DIV",{class:!0});var c=Ht(r);n=Yt(c,"CANVAS",{}),Ht(n).forEach(Ct),c.forEach(Ct),this.h()},h(){fi(r,"class","container svelte-wbgsrb"),Zt(r,"opacity",i[0]?1:0)},m(h,c){yi(t,h,c),Qt(h,s,c),Qt(h,r,c),di(r,n),i[39](n),i[40](r),a=!0},p(h,c){const u={};c[0]&4&&(u.element=h[2]),!e&&c[0]&1&&(e=!0,u.intersecting=h[0],pi(()=>e=!1)),t.$set(u),c[0]&1&&Zt(r,"opacity",h[0]?1:0)},i(h){a||(Ve(t.$$.fragment,h),a=!0)},o(h){qe(t.$$.fragment,h),a=!1},d(h){h&&(Ct(s),Ct(r)),vi(t,h),i[39](null),i[40](null)}}}function hn(i,t,e){let s,r,n,a;const o=new Ri;let{interactive:l=!1}=t,{enablePan:h=!0}=t,{enableZoom:c=!0}=t,{netMigration:u=!1}=t,{migrationBias:d=1}=t,{lineColor:f="#e29873"}=t,{toColor:p="#419ce1"}=t,{fromColor:g="#cb1a79"}=t,{toAlpha:x=1}=t,{fromAlpha:m=1}=t,{thickness:E=8}=t,{speed:y=1}=t,{textSize:b=1}=t,{flat:w=!1}=t,{animate:v=!0}=t,{showMigrationLabels:_=!1}=t,{showOutflow:R=!0}=t,{showInflow:A=!0}=t,{fromCountries:P=[]}=t,{toCountries:D=[]}=t,{labelCountries:F=[]}=t,{focusToCountries:L=[]}=t,{years:C=[]}=t,{camera:k={position:[-5.304838138109859,1.1530388912812946,.26604722125659],target:[.18667824312624157,.3455974672907879,-.2693426234950617]}}=t,{autoRotate:Y=!1}=t,{autoRotateSpeed:Q=.2}=t,{lookups:$=0}=t,{channels:Z=3}=t,{lanes:st=5}=t,{internalData:dt=null}=t;const I=o;let{onTrackPointsUpdate:G=()=>{}}=t,{trackPoints:z=[]}=t;function B(M,H,K,T){o.data.lookAtLatLong?.(M,H,K,T)}Ne(()=>(U(),()=>{}));async function U(){const M=await Wr();e(3,dt=M),o.push({data:M}),V()}async function V(){e(37,a=new Zr(r,s,o)),o.push({world:a});const{gl:M}=a,H=new Qr(M,a,o,[rn,nn,Jr,$r,sn,an,on,Kr]),K=await Ur.load(M,"https://static01.nytimes.com/newsgraphics/2024-03-08-fb-migration/7e67bd46-2294-4a6d-aaae-b28d9c40a225/_assets/world/gltf/earth.glb");H.parse(K),o.push({worldLoaded:!0})}function W(M){n=M,e(0,n)}function N(M){Gt[M?"unshift":"push"](()=>{s=M,e(1,s)})}function q(M){Gt[M?"unshift":"push"](()=>{r=M,e(2,r)})}return i.$$set=M=>{"interactive"in M&&e(4,l=M.interactive),"enablePan"in M&&e(5,h=M.enablePan),"enableZoom"in M&&e(6,c=M.enableZoom),"netMigration"in M&&e(7,u=M.netMigration),"migrationBias"in M&&e(8,d=M.migrationBias),"lineColor"in M&&e(9,f=M.lineColor),"toColor"in M&&e(10,p=M.toColor),"fromColor"in M&&e(11,g=M.fromColor),"toAlpha"in M&&e(12,x=M.toAlpha),"fromAlpha"in M&&e(13,m=M.fromAlpha),"thickness"in M&&e(14,E=M.thickness),"speed"in M&&e(15,y=M.speed),"textSize"in M&&e(16,b=M.textSize),"flat"in M&&e(17,w=M.flat),"animate"in M&&e(18,v=M.animate),"showMigrationLabels"in M&&e(19,_=M.showMigrationLabels),"showOutflow"in M&&e(20,R=M.showOutflow),"showInflow"in M&&e(21,A=M.showInflow),"fromCountries"in M&&e(22,P=M.fromCountries),"toCountries"in M&&e(23,D=M.toCountries),"labelCountries"in M&&e(24,F=M.labelCountries),"focusToCountries"in M&&e(25,L=M.focusToCountries),"years"in M&&e(26,C=M.years),"camera"in M&&e(27,k=M.camera),"autoRotate"in M&&e(28,Y=M.autoRotate),"autoRotateSpeed"in M&&e(29,Q=M.autoRotateSpeed),"lookups"in M&&e(30,$=M.lookups),"channels"in M&&e(31,Z=M.channels),"lanes"in M&&e(32,st=M.lanes),"internalData"in M&&e(3,dt=M.internalData),"onTrackPointsUpdate"in M&&e(34,G=M.onTrackPointsUpdate),"trackPoints"in M&&e(35,z=M.trackPoints)},i.$$.update=()=>{i.$$.dirty[0]&1|i.$$.dirty[1]&64&&a&&e(37,a.isPaused=!n,a),i.$$.dirty[0]&16&&o.push({interactive:l}),i.$$.dirty[0]&32&&o.push({enablePan:h}),i.$$.dirty[0]&64&&o.push({enableZoom:c}),i.$$.dirty[0]&128&&o.push({netMigration:u}),i.$$.dirty[0]&256&&o.push({migrationBias:d}),i.$$.dirty[0]&512&&o.push({lineColor:f}),i.$$.dirty[0]&1024&&o.push({toColor:p}),i.$$.dirty[0]&2048&&o.push({fromColor:g}),i.$$.dirty[0]&4096&&o.push({toAlpha:x}),i.$$.dirty[0]&8192&&o.push({fromAlpha:m}),i.$$.dirty[0]&16384&&o.push({thickness:E}),i.$$.dirty[0]&32768&&o.push({speed:y}),i.$$.dirty[0]&65536&&o.push({textSize:b}),i.$$.dirty[0]&131072&&o.push({flat:w}),i.$$.dirty[0]&262144&&o.push({animate:v}),i.$$.dirty[0]&524288&&o.push({showMigrationLabels:_}),i.$$.dirty[0]&1048576&&o.push({showOutflow:R}),i.$$.dirty[0]&2097152&&o.push({showInflow:A}),i.$$.dirty[0]&4194304&&o.push({fromCountries:P}),i.$$.dirty[0]&8388608&&o.push({toCountries:D}),i.$$.dirty[0]&16777216&&o.push({labelCountries:F}),i.$$.dirty[0]&33554432&&o.push({focusToCountries:L}),i.$$.dirty[0]&67108864&&o.push({years:C}),i.$$.dirty[0]&134217728&&o.push({camera:k}),i.$$.dirty[0]&268435456&&o.push({autoRotate:Y}),i.$$.dirty[0]&536870912&&o.push({autoRotateSpeed:Q}),i.$$.dirty[0]&1073741824&&o.push({lookups:$}),i.$$.dirty[1]&1&&o.push({channels:Z}),i.$$.dirty[1]&2&&o.push({lanes:st}),i.$$.dirty[1]&8&&o.push({onTrackPointsUpdate:G}),i.$$.dirty[1]&16&&o.push({trackPoints:z})},[n,s,r,dt,l,h,c,u,d,f,p,g,x,m,E,y,b,w,v,_,R,A,P,D,F,L,C,k,Y,Q,$,Z,st,I,G,z,B,a,W,N,q]}class Vn extends ke{constructor(t){super(),Ge(this,t,hn,ln,Ue,{interactive:4,enablePan:5,enableZoom:6,netMigration:7,migrationBias:8,lineColor:9,toColor:10,fromColor:11,toAlpha:12,fromAlpha:13,thickness:14,speed:15,textSize:16,flat:17,animate:18,showMigrationLabels:19,showOutflow:20,showInflow:21,fromCountries:22,toCountries:23,labelCountries:24,focusToCountries:25,years:26,camera:27,autoRotate:28,autoRotateSpeed:29,lookups:30,channels:31,lanes:32,internalData:3,internalState:33,onTrackPointsUpdate:34,trackPoints:35,lookAtLatLong:36},null,[-1,-1])}get internalState(){return this.$$.ctx[33]}get lookAtLatLong(){return this.$$.ctx[36]}}export{En as C,St as M,Vn as W,An as a,_n as b,Rn as c,Tn as d,Cn as e,Ln as f,vn as g,In as h,bn as i,Pn as j,Dn as k,yn as l,Fn as m,Sn as n,Bn as o,On as p,zn as q,kn as r,Gn as s,wn as t,Un as u,Mn as v,gn as w,Nn as x,xn as y};
