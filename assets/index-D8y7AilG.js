(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function r(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=r(n);fetch(n.href,s)}})();function Lo(e){const t=Object.create(null);for(const r of e.split(","))t[r]=1;return r=>r in t}const Xe={},Si=[],gr=()=>{},xh=()=>!1,Ss=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Wo=e=>e.startsWith("onUpdate:"),Ct=Object.assign,qo=(e,t)=>{const r=e.indexOf(t);r>-1&&e.splice(r,1)},hw=Object.prototype.hasOwnProperty,He=(e,t)=>hw.call(e,t),Te=Array.isArray,Ti=e=>Sn(e)==="[object Map]",Sh=e=>Sn(e)==="[object Set]",od=e=>Sn(e)==="[object Date]",Oe=e=>typeof e=="function",ut=e=>typeof e=="string",yr=e=>typeof e=="symbol",Ke=e=>e!==null&&typeof e=="object",Th=e=>(Ke(e)||Oe(e))&&Oe(e.then)&&Oe(e.catch),kh=Object.prototype.toString,Sn=e=>kh.call(e),mw=e=>Sn(e).slice(8,-1),Ih=e=>Sn(e)==="[object Object]",Vo=e=>ut(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,on=Lo(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Ts=e=>{const t=Object.create(null);return(r=>t[r]||(t[r]=e(r)))},gw=/-\w/g,tr=Ts(e=>e.replace(gw,t=>t.slice(1).toUpperCase())),yw=/\B([A-Z])/g,fi=Ts(e=>e.replace(yw,"-$1").toLowerCase()),Eh=Ts(e=>e.charAt(0).toUpperCase()+e.slice(1)),ta=Ts(e=>e?`on${Eh(e)}`:""),mr=(e,t)=>!Object.is(e,t),ts=(e,...t)=>{for(let r=0;r<e.length;r++)e[r](...t)},Ch=(e,t,r,i=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:i,value:r})},Ho=e=>{const t=parseFloat(e);return isNaN(t)?e:t};let ud;const ks=()=>ud||(ud=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Fo(e){if(Te(e)){const t={};for(let r=0;r<e.length;r++){const i=e[r],n=ut(i)?vw(i):Fo(i);if(n)for(const s in n)t[s]=n[s]}return t}else if(ut(e)||Ke(e))return e}const _w=/;(?![^(]*\))/g,bw=/:([^]+)/,ww=/\/\*[^]*?\*\//g;function vw(e){const t={};return e.replace(ww,"").split(_w).forEach(r=>{if(r){const i=r.split(bw);i.length>1&&(t[i[0].trim()]=i[1].trim())}}),t}function gn(e){let t="";if(ut(e))t=e;else if(Te(e))for(let r=0;r<e.length;r++){const i=gn(e[r]);i&&(t+=i+" ")}else if(Ke(e))for(const r in e)e[r]&&(t+=r+" ");return t.trim()}const $w="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",xw=Lo($w);function zh(e){return!!e||e===""}function Sw(e,t){if(e.length!==t.length)return!1;let r=!0;for(let i=0;r&&i<e.length;i++)r=Go(e[i],t[i]);return r}function Go(e,t){if(e===t)return!0;let r=od(e),i=od(t);if(r||i)return r&&i?e.getTime()===t.getTime():!1;if(r=yr(e),i=yr(t),r||i)return e===t;if(r=Te(e),i=Te(t),r||i)return r&&i?Sw(e,t):!1;if(r=Ke(e),i=Ke(t),r||i){if(!r||!i)return!1;const n=Object.keys(e).length,s=Object.keys(t).length;if(n!==s)return!1;for(const a in e){const o=e.hasOwnProperty(a),u=t.hasOwnProperty(a);if(o&&!u||!o&&u||!Go(e[a],t[a]))return!1}}return String(e)===String(t)}const Ah=e=>!!(e&&e.__v_isRef===!0),qt=e=>ut(e)?e:e==null?"":Te(e)||Ke(e)&&(e.toString===kh||!Oe(e.toString))?Ah(e)?qt(e.value):JSON.stringify(e,Oh,2):String(e),Oh=(e,t)=>Ah(t)?Oh(e,t.value):Ti(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((r,[i,n],s)=>(r[ra(i,s)+" =>"]=n,r),{})}:Sh(t)?{[`Set(${t.size})`]:[...t.values()].map(r=>ra(r))}:yr(t)?ra(t):Ke(t)&&!Te(t)&&!Ih(t)?String(t):t,ra=(e,t="")=>{var r;return yr(e)?`Symbol(${(r=e.description)!=null?r:t})`:e};let Bt;class Tw{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.__v_skip=!0,this.parent=Bt,!t&&Bt&&(this.index=(Bt.scopes||(Bt.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,r;if(this.scopes)for(t=0,r=this.scopes.length;t<r;t++)this.scopes[t].pause();for(t=0,r=this.effects.length;t<r;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,r;if(this.scopes)for(t=0,r=this.scopes.length;t<r;t++)this.scopes[t].resume();for(t=0,r=this.effects.length;t<r;t++)this.effects[t].resume()}}run(t){if(this._active){const r=Bt;try{return Bt=this,t()}finally{Bt=r}}}on(){++this._on===1&&(this.prevScope=Bt,Bt=this)}off(){this._on>0&&--this._on===0&&(Bt=this.prevScope,this.prevScope=void 0)}stop(t){if(this._active){this._active=!1;let r,i;for(r=0,i=this.effects.length;r<i;r++)this.effects[r].stop();for(this.effects.length=0,r=0,i=this.cleanups.length;r<i;r++)this.cleanups[r]();if(this.cleanups.length=0,this.scopes){for(r=0,i=this.scopes.length;r<i;r++)this.scopes[r].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const n=this.parent.scopes.pop();n&&n!==this&&(this.parent.scopes[this.index]=n,n.index=this.index)}this.parent=void 0}}}function kw(){return Bt}let Je;const ia=new WeakSet;class Rh{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Bt&&Bt.active&&Bt.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,ia.has(this)&&(ia.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Bh(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,ld(this),Nh(this);const t=Je,r=rr;Je=this,rr=!0;try{return this.fn()}finally{Dh(this),Je=t,rr=r,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)Yo(t);this.deps=this.depsTail=void 0,ld(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?ia.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){lo(this)&&this.run()}get dirty(){return lo(this)}}let Mh=0,un,ln;function Bh(e,t=!1){if(e.flags|=8,t){e.next=ln,ln=e;return}e.next=un,un=e}function jo(){Mh++}function Ko(){if(--Mh>0)return;if(ln){let t=ln;for(ln=void 0;t;){const r=t.next;t.next=void 0,t.flags&=-9,t=r}}let e;for(;un;){let t=un;for(un=void 0;t;){const r=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(i){e||(e=i)}t=r}}if(e)throw e}function Nh(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Dh(e){let t,r=e.depsTail,i=r;for(;i;){const n=i.prevDep;i.version===-1?(i===r&&(r=n),Yo(i),Iw(i)):t=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=n}e.deps=t,e.depsTail=r}function lo(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Ph(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Ph(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===yn)||(e.globalVersion=yn,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!lo(e))))return;e.flags|=2;const t=e.dep,r=Je,i=rr;Je=e,rr=!0;try{Nh(e);const n=e.fn(e._value);(t.version===0||mr(n,e._value))&&(e.flags|=128,e._value=n,t.version++)}catch(n){throw t.version++,n}finally{Je=r,rr=i,Dh(e),e.flags&=-3}}function Yo(e,t=!1){const{dep:r,prevSub:i,nextSub:n}=e;if(i&&(i.nextSub=n,e.prevSub=void 0),n&&(n.prevSub=i,e.nextSub=void 0),r.subs===e&&(r.subs=i,!i&&r.computed)){r.computed.flags&=-5;for(let s=r.computed.deps;s;s=s.nextDep)Yo(s,!0)}!t&&!--r.sc&&r.map&&r.map.delete(r.key)}function Iw(e){const{prevDep:t,nextDep:r}=e;t&&(t.nextDep=r,e.prevDep=void 0),r&&(r.prevDep=t,e.nextDep=void 0)}let rr=!0;const Uh=[];function Ar(){Uh.push(rr),rr=!1}function Or(){const e=Uh.pop();rr=e===void 0?!0:e}function ld(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const r=Je;Je=void 0;try{t()}finally{Je=r}}}let yn=0;class Ew{constructor(t,r){this.sub=t,this.dep=r,this.version=r.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Qo{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!Je||!rr||Je===this.computed)return;let r=this.activeLink;if(r===void 0||r.sub!==Je)r=this.activeLink=new Ew(Je,this),Je.deps?(r.prevDep=Je.depsTail,Je.depsTail.nextDep=r,Je.depsTail=r):Je.deps=Je.depsTail=r,Lh(r);else if(r.version===-1&&(r.version=this.version,r.nextDep)){const i=r.nextDep;i.prevDep=r.prevDep,r.prevDep&&(r.prevDep.nextDep=i),r.prevDep=Je.depsTail,r.nextDep=void 0,Je.depsTail.nextDep=r,Je.depsTail=r,Je.deps===r&&(Je.deps=i)}return r}trigger(t){this.version++,yn++,this.notify(t)}notify(t){jo();try{for(let r=this.subs;r;r=r.prevSub)r.sub.notify()&&r.sub.dep.notify()}finally{Ko()}}}function Lh(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let i=t.deps;i;i=i.nextDep)Lh(i)}const r=e.dep.subs;r!==e&&(e.prevSub=r,r&&(r.nextSub=e)),e.dep.subs=e}}const co=new WeakMap,ai=Symbol(""),po=Symbol(""),_n=Symbol("");function It(e,t,r){if(rr&&Je){let i=co.get(e);i||co.set(e,i=new Map);let n=i.get(r);n||(i.set(r,n=new Qo),n.map=i,n.key=r),n.track()}}function Ir(e,t,r,i,n,s){const a=co.get(e);if(!a){yn++;return}const o=u=>{u&&u.trigger()};if(jo(),t==="clear")a.forEach(o);else{const u=Te(e),d=u&&Vo(r);if(u&&r==="length"){const p=Number(i);a.forEach((f,m)=>{(m==="length"||m===_n||!yr(m)&&m>=p)&&o(f)})}else switch((r!==void 0||a.has(void 0))&&o(a.get(r)),d&&o(a.get(_n)),t){case"add":u?d&&o(a.get("length")):(o(a.get(ai)),Ti(e)&&o(a.get(po)));break;case"delete":u||(o(a.get(ai)),Ti(e)&&o(a.get(po)));break;case"set":Ti(e)&&o(a.get(ai));break}}Ko()}function _i(e){const t=Ve(e);return t===e?t:(It(t,"iterate",_n),Ht(e)?t:t.map(nr))}function Is(e){return It(e=Ve(e),"iterate",_n),e}function fr(e,t){return Rr(e)?Ei(oi(e)?nr(t):t):nr(t)}const Cw={__proto__:null,[Symbol.iterator](){return na(this,Symbol.iterator,e=>fr(this,e))},concat(...e){return _i(this).concat(...e.map(t=>Te(t)?_i(t):t))},entries(){return na(this,"entries",e=>(e[1]=fr(this,e[1]),e))},every(e,t){return xr(this,"every",e,t,void 0,arguments)},filter(e,t){return xr(this,"filter",e,t,r=>r.map(i=>fr(this,i)),arguments)},find(e,t){return xr(this,"find",e,t,r=>fr(this,r),arguments)},findIndex(e,t){return xr(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return xr(this,"findLast",e,t,r=>fr(this,r),arguments)},findLastIndex(e,t){return xr(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return xr(this,"forEach",e,t,void 0,arguments)},includes(...e){return sa(this,"includes",e)},indexOf(...e){return sa(this,"indexOf",e)},join(e){return _i(this).join(e)},lastIndexOf(...e){return sa(this,"lastIndexOf",e)},map(e,t){return xr(this,"map",e,t,void 0,arguments)},pop(){return Li(this,"pop")},push(...e){return Li(this,"push",e)},reduce(e,...t){return dd(this,"reduce",e,t)},reduceRight(e,...t){return dd(this,"reduceRight",e,t)},shift(){return Li(this,"shift")},some(e,t){return xr(this,"some",e,t,void 0,arguments)},splice(...e){return Li(this,"splice",e)},toReversed(){return _i(this).toReversed()},toSorted(e){return _i(this).toSorted(e)},toSpliced(...e){return _i(this).toSpliced(...e)},unshift(...e){return Li(this,"unshift",e)},values(){return na(this,"values",e=>fr(this,e))}};function na(e,t,r){const i=Is(e),n=i[t]();return i!==e&&!Ht(e)&&(n._next=n.next,n.next=()=>{const s=n._next();return s.done||(s.value=r(s.value)),s}),n}const zw=Array.prototype;function xr(e,t,r,i,n,s){const a=Is(e),o=a!==e&&!Ht(e),u=a[t];if(u!==zw[t]){const f=u.apply(e,s);return o?nr(f):f}let d=r;a!==e&&(o?d=function(f,m){return r.call(this,fr(e,f),m,e)}:r.length>2&&(d=function(f,m){return r.call(this,f,m,e)}));const p=u.call(a,d,i);return o&&n?n(p):p}function dd(e,t,r,i){const n=Is(e),s=n!==e&&!Ht(e);let a=r,o=!1;n!==e&&(s?(o=i.length===0,a=function(d,p,f){return o&&(o=!1,d=fr(e,d)),r.call(this,d,fr(e,p),f,e)}):r.length>3&&(a=function(d,p,f){return r.call(this,d,p,f,e)}));const u=n[t](a,...i);return o?fr(e,u):u}function sa(e,t,r){const i=Ve(e);It(i,"iterate",_n);const n=i[t](...r);return(n===-1||n===!1)&&eu(r[0])?(r[0]=Ve(r[0]),i[t](...r)):n}function Li(e,t,r=[]){Ar(),jo();const i=Ve(e)[t].apply(e,r);return Ko(),Or(),i}const Aw=Lo("__proto__,__v_isRef,__isVue"),Wh=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(yr));function Ow(e){yr(e)||(e=String(e));const t=Ve(this);return It(t,"has",e),t.hasOwnProperty(e)}class qh{constructor(t=!1,r=!1){this._isReadonly=t,this._isShallow=r}get(t,r,i){if(r==="__v_skip")return t.__v_skip;const n=this._isReadonly,s=this._isShallow;if(r==="__v_isReactive")return!n;if(r==="__v_isReadonly")return n;if(r==="__v_isShallow")return s;if(r==="__v_raw")return i===(n?s?qw:Gh:s?Fh:Hh).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(i)?t:void 0;const a=Te(t);if(!n){let u;if(a&&(u=Cw[r]))return u;if(r==="hasOwnProperty")return Ow}const o=Reflect.get(t,r,Et(t)?t:i);if((yr(r)?Wh.has(r):Aw(r))||(n||It(t,"get",r),s))return o;if(Et(o)){const u=a&&Vo(r)?o:o.value;return n&&Ke(u)?ho(u):u}return Ke(o)?n?ho(o):Xo(o):o}}class Vh extends qh{constructor(t=!1){super(!1,t)}set(t,r,i,n){let s=t[r];const a=Te(t)&&Vo(r);if(!this._isShallow){const d=Rr(s);if(!Ht(i)&&!Rr(i)&&(s=Ve(s),i=Ve(i)),!a&&Et(s)&&!Et(i))return d||(s.value=i),!0}const o=a?Number(r)<t.length:He(t,r),u=Reflect.set(t,r,i,Et(t)?t:n);return t===Ve(n)&&(o?mr(i,s)&&Ir(t,"set",r,i):Ir(t,"add",r,i)),u}deleteProperty(t,r){const i=He(t,r);t[r];const n=Reflect.deleteProperty(t,r);return n&&i&&Ir(t,"delete",r,void 0),n}has(t,r){const i=Reflect.has(t,r);return(!yr(r)||!Wh.has(r))&&It(t,"has",r),i}ownKeys(t){return It(t,"iterate",Te(t)?"length":ai),Reflect.ownKeys(t)}}class Rw extends qh{constructor(t=!1){super(!0,t)}set(t,r){return!0}deleteProperty(t,r){return!0}}const Mw=new Vh,Bw=new Rw,Nw=new Vh(!0);const fo=e=>e,Pn=e=>Reflect.getPrototypeOf(e);function Dw(e,t,r){return function(...i){const n=this.__v_raw,s=Ve(n),a=Ti(s),o=e==="entries"||e===Symbol.iterator&&a,u=e==="keys"&&a,d=n[e](...i),p=r?fo:t?Ei:nr;return!t&&It(s,"iterate",u?po:ai),Ct(Object.create(d),{next(){const{value:f,done:m}=d.next();return m?{value:f,done:m}:{value:o?[p(f[0]),p(f[1])]:p(f),done:m}}})}}function Un(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function Pw(e,t){const r={get(n){const s=this.__v_raw,a=Ve(s),o=Ve(n);e||(mr(n,o)&&It(a,"get",n),It(a,"get",o));const{has:u}=Pn(a),d=t?fo:e?Ei:nr;if(u.call(a,n))return d(s.get(n));if(u.call(a,o))return d(s.get(o));s!==a&&s.get(n)},get size(){const n=this.__v_raw;return!e&&It(Ve(n),"iterate",ai),n.size},has(n){const s=this.__v_raw,a=Ve(s),o=Ve(n);return e||(mr(n,o)&&It(a,"has",n),It(a,"has",o)),n===o?s.has(n):s.has(n)||s.has(o)},forEach(n,s){const a=this,o=a.__v_raw,u=Ve(o),d=t?fo:e?Ei:nr;return!e&&It(u,"iterate",ai),o.forEach((p,f)=>n.call(s,d(p),d(f),a))}};return Ct(r,e?{add:Un("add"),set:Un("set"),delete:Un("delete"),clear:Un("clear")}:{add(n){const s=Ve(this),a=Pn(s),o=Ve(n),u=!t&&!Ht(n)&&!Rr(n)?o:n;return a.has.call(s,u)||mr(n,u)&&a.has.call(s,n)||mr(o,u)&&a.has.call(s,o)||(s.add(u),Ir(s,"add",u,u)),this},set(n,s){!t&&!Ht(s)&&!Rr(s)&&(s=Ve(s));const a=Ve(this),{has:o,get:u}=Pn(a);let d=o.call(a,n);d||(n=Ve(n),d=o.call(a,n));const p=u.call(a,n);return a.set(n,s),d?mr(s,p)&&Ir(a,"set",n,s):Ir(a,"add",n,s),this},delete(n){const s=Ve(this),{has:a,get:o}=Pn(s);let u=a.call(s,n);u||(n=Ve(n),u=a.call(s,n)),o&&o.call(s,n);const d=s.delete(n);return u&&Ir(s,"delete",n,void 0),d},clear(){const n=Ve(this),s=n.size!==0,a=n.clear();return s&&Ir(n,"clear",void 0,void 0),a}}),["keys","values","entries",Symbol.iterator].forEach(n=>{r[n]=Dw(n,e,t)}),r}function Zo(e,t){const r=Pw(e,t);return(i,n,s)=>n==="__v_isReactive"?!e:n==="__v_isReadonly"?e:n==="__v_raw"?i:Reflect.get(He(r,n)&&n in i?r:i,n,s)}const Uw={get:Zo(!1,!1)},Lw={get:Zo(!1,!0)},Ww={get:Zo(!0,!1)};const Hh=new WeakMap,Fh=new WeakMap,Gh=new WeakMap,qw=new WeakMap;function Vw(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Hw(e){return e.__v_skip||!Object.isExtensible(e)?0:Vw(mw(e))}function Xo(e){return Rr(e)?e:Jo(e,!1,Mw,Uw,Hh)}function Fw(e){return Jo(e,!1,Nw,Lw,Fh)}function ho(e){return Jo(e,!0,Bw,Ww,Gh)}function Jo(e,t,r,i,n){if(!Ke(e)||e.__v_raw&&!(t&&e.__v_isReactive))return e;const s=Hw(e);if(s===0)return e;const a=n.get(e);if(a)return a;const o=new Proxy(e,s===2?i:r);return n.set(e,o),o}function oi(e){return Rr(e)?oi(e.__v_raw):!!(e&&e.__v_isReactive)}function Rr(e){return!!(e&&e.__v_isReadonly)}function Ht(e){return!!(e&&e.__v_isShallow)}function eu(e){return e?!!e.__v_raw:!1}function Ve(e){const t=e&&e.__v_raw;return t?Ve(t):e}function Gw(e){return!He(e,"__v_skip")&&Object.isExtensible(e)&&Ch(e,"__v_skip",!0),e}const nr=e=>Ke(e)?Xo(e):e,Ei=e=>Ke(e)?ho(e):e;function Et(e){return e?e.__v_isRef===!0:!1}function et(e){return jw(e,!1)}function jw(e,t){return Et(e)?e:new Kw(e,t)}class Kw{constructor(t,r){this.dep=new Qo,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=r?t:Ve(t),this._value=r?t:nr(t),this.__v_isShallow=r}get value(){return this.dep.track(),this._value}set value(t){const r=this._rawValue,i=this.__v_isShallow||Ht(t)||Rr(t);t=i?t:Ve(t),mr(t,r)&&(this._rawValue=t,this._value=i?t:nr(t),this.dep.trigger())}}function Yw(e){return Et(e)?e.value:e}const Qw={get:(e,t,r)=>t==="__v_raw"?e:Yw(Reflect.get(e,t,r)),set:(e,t,r,i)=>{const n=e[t];return Et(n)&&!Et(r)?(n.value=r,!0):Reflect.set(e,t,r,i)}};function jh(e){return oi(e)?e:new Proxy(e,Qw)}class Zw{constructor(t,r,i){this.fn=t,this.setter=r,this._value=void 0,this.dep=new Qo(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=yn-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!r,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&Je!==this)return Bh(this,!0),!0}get value(){const t=this.dep.track();return Ph(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function Xw(e,t,r=!1){let i,n;return Oe(e)?i=e:(i=e.get,n=e.set),new Zw(i,n,r)}const Ln={},ls=new WeakMap;let ri;function Jw(e,t=!1,r=ri){if(r){let i=ls.get(r);i||ls.set(r,i=[]),i.push(e)}}function ev(e,t,r=Xe){const{immediate:i,deep:n,once:s,scheduler:a,augmentJob:o,call:u}=r,d=S=>n?S:Ht(S)||n===!1||n===0?Er(S,1):Er(S);let p,f,m,y,_=!1,w=!1;if(Et(e)?(f=()=>e.value,_=Ht(e)):oi(e)?(f=()=>d(e),_=!0):Te(e)?(w=!0,_=e.some(S=>oi(S)||Ht(S)),f=()=>e.map(S=>{if(Et(S))return S.value;if(oi(S))return d(S);if(Oe(S))return u?u(S,2):S()})):Oe(e)?t?f=u?()=>u(e,2):e:f=()=>{if(m){Ar();try{m()}finally{Or()}}const S=ri;ri=p;try{return u?u(e,3,[y]):e(y)}finally{ri=S}}:f=gr,t&&n){const S=f,I=n===!0?1/0:n;f=()=>Er(S(),I)}const T=kw(),v=()=>{p.stop(),T&&T.active&&qo(T.effects,p)};if(s&&t){const S=t;t=(...I)=>{S(...I),v()}}let b=w?new Array(e.length).fill(Ln):Ln;const k=S=>{if(!(!(p.flags&1)||!p.dirty&&!S))if(t){const I=p.run();if(n||_||(w?I.some((z,O)=>mr(z,b[O])):mr(I,b))){m&&m();const z=ri;ri=p;try{const O=[I,b===Ln?void 0:w&&b[0]===Ln?[]:b,y];b=I,u?u(t,3,O):t(...O)}finally{ri=z}}}else p.run()};return o&&o(k),p=new Rh(f),p.scheduler=a?()=>a(k,!1):k,y=S=>Jw(S,!1,p),m=p.onStop=()=>{const S=ls.get(p);if(S){if(u)u(S,4);else for(const I of S)I();ls.delete(p)}},t?i?k(!0):b=p.run():a?a(k.bind(null,!0),!0):p.run(),v.pause=p.pause.bind(p),v.resume=p.resume.bind(p),v.stop=v,v}function Er(e,t=1/0,r){if(t<=0||!Ke(e)||e.__v_skip||(r=r||new Map,(r.get(e)||0)>=t))return e;if(r.set(e,t),t--,Et(e))Er(e.value,t,r);else if(Te(e))for(let i=0;i<e.length;i++)Er(e[i],t,r);else if(Sh(e)||Ti(e))e.forEach(i=>{Er(i,t,r)});else if(Ih(e)){for(const i in e)Er(e[i],t,r);for(const i of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,i)&&Er(e[i],t,r)}return e}function Tn(e,t,r,i){try{return i?e(...i):e()}catch(n){Es(n,t,r)}}function _r(e,t,r,i){if(Oe(e)){const n=Tn(e,t,r,i);return n&&Th(n)&&n.catch(s=>{Es(s,t,r)}),n}if(Te(e)){const n=[];for(let s=0;s<e.length;s++)n.push(_r(e[s],t,r,i));return n}}function Es(e,t,r,i=!0){const n=t?t.vnode:null,{errorHandler:s,throwUnhandledErrorInProduction:a}=t&&t.appContext.config||Xe;if(t){let o=t.parent;const u=t.proxy,d=`https://vuejs.org/error-reference/#runtime-${r}`;for(;o;){const p=o.ec;if(p){for(let f=0;f<p.length;f++)if(p[f](e,u,d)===!1)return}o=o.parent}if(s){Ar(),Tn(s,null,10,[e,u,d]),Or();return}}tv(e,r,n,i,a)}function tv(e,t,r,i=!0,n=!1){if(n)throw e;console.error(e)}const Rt=[];let pr=-1;const ki=[];let Vr=null,wi=0;const Kh=Promise.resolve();let ds=null;function en(e){const t=ds||Kh;return e?t.then(this?e.bind(this):e):t}function rv(e){let t=pr+1,r=Rt.length;for(;t<r;){const i=t+r>>>1,n=Rt[i],s=bn(n);s<e||s===e&&n.flags&2?t=i+1:r=i}return t}function tu(e){if(!(e.flags&1)){const t=bn(e),r=Rt[Rt.length-1];!r||!(e.flags&2)&&t>=bn(r)?Rt.push(e):Rt.splice(rv(t),0,e),e.flags|=1,Yh()}}function Yh(){ds||(ds=Kh.then(Zh))}function iv(e){Te(e)?ki.push(...e):Vr&&e.id===-1?Vr.splice(wi+1,0,e):e.flags&1||(ki.push(e),e.flags|=1),Yh()}function cd(e,t,r=pr+1){for(;r<Rt.length;r++){const i=Rt[r];if(i&&i.flags&2){if(e&&i.id!==e.uid)continue;Rt.splice(r,1),r--,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function Qh(e){if(ki.length){const t=[...new Set(ki)].sort((r,i)=>bn(r)-bn(i));if(ki.length=0,Vr){Vr.push(...t);return}for(Vr=t,wi=0;wi<Vr.length;wi++){const r=Vr[wi];r.flags&4&&(r.flags&=-2),r.flags&8||r(),r.flags&=-2}Vr=null,wi=0}}const bn=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Zh(e){try{for(pr=0;pr<Rt.length;pr++){const t=Rt[pr];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),Tn(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;pr<Rt.length;pr++){const t=Rt[pr];t&&(t.flags&=-2)}pr=-1,Rt.length=0,Qh(),ds=null,(Rt.length||ki.length)&&Zh()}}let Vt=null,Xh=null;function cs(e){const t=Vt;return Vt=e,Xh=e&&e.type.__scopeId||null,t}function nv(e,t=Vt,r){if(!t||e._n)return e;const i=(...n)=>{i._d&&kd(-1);const s=cs(t);let a;try{a=e(...n)}finally{cs(s),i._d&&kd(1)}return a};return i._n=!0,i._c=!0,i._d=!0,i}function pd(e,t){if(Vt===null)return e;const r=Os(Vt),i=e.dirs||(e.dirs=[]);for(let n=0;n<t.length;n++){let[s,a,o,u=Xe]=t[n];s&&(Oe(s)&&(s={mounted:s,updated:s}),s.deep&&Er(a),i.push({dir:s,instance:r,value:a,oldValue:void 0,arg:o,modifiers:u}))}return e}function Qr(e,t,r,i){const n=e.dirs,s=t&&t.dirs;for(let a=0;a<n.length;a++){const o=n[a];s&&(o.oldValue=s[a].value);let u=o.dir[i];u&&(Ar(),_r(u,r,8,[e.el,o,e,t]),Or())}}function sv(e,t){if(Mt){let r=Mt.provides;const i=Mt.parent&&Mt.parent.provides;i===r&&(r=Mt.provides=Object.create(i)),r[e]=t}}function rs(e,t,r=!1){const i=n$();if(i||Ii){let n=Ii?Ii._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(n&&e in n)return n[e];if(arguments.length>1)return r&&Oe(t)?t.call(i&&i.proxy):t}}const av=Symbol.for("v-scx"),ov=()=>rs(av);function aa(e,t,r){return Jh(e,t,r)}function Jh(e,t,r=Xe){const{immediate:i,deep:n,flush:s,once:a}=r,o=Ct({},r),u=t&&i||!t&&s!=="post";let d;if(vn){if(s==="sync"){const y=ov();d=y.__watcherHandles||(y.__watcherHandles=[])}else if(!u){const y=()=>{};return y.stop=gr,y.resume=gr,y.pause=gr,y}}const p=Mt;o.call=(y,_,w)=>_r(y,p,_,w);let f=!1;s==="post"?o.scheduler=y=>{Tt(y,p&&p.suspense)}:s!=="sync"&&(f=!0,o.scheduler=(y,_)=>{_?y():tu(y)}),o.augmentJob=y=>{t&&(y.flags|=4),f&&(y.flags|=2,p&&(y.id=p.uid,y.i=p))};const m=ev(e,t,o);return vn&&(d?d.push(m):u&&m()),m}function uv(e,t,r){const i=this.proxy,n=ut(e)?e.includes(".")?em(i,e):()=>i[e]:e.bind(i,i);let s;Oe(t)?s=t:(s=t.handler,r=t);const a=kn(this),o=Jh(n,s.bind(i),r);return a(),o}function em(e,t){const r=t.split(".");return()=>{let i=e;for(let n=0;n<r.length&&i;n++)i=i[r[n]];return i}}const tm=Symbol("_vte"),lv=e=>e.__isTeleport,dn=e=>e&&(e.disabled||e.disabled===""),fd=e=>e&&(e.defer||e.defer===""),hd=e=>typeof SVGElement<"u"&&e instanceof SVGElement,md=e=>typeof MathMLElement=="function"&&e instanceof MathMLElement,mo=(e,t)=>{const r=e&&e.to;return ut(r)?t?t(r):null:r},rm={name:"Teleport",__isTeleport:!0,process(e,t,r,i,n,s,a,o,u,d){const{mc:p,pc:f,pbc:m,o:{insert:y,querySelector:_,createText:w,createComment:T}}=d,v=dn(t.props);let{shapeFlag:b,children:k,dynamicChildren:S}=t;if(e==null){const I=t.el=w(""),z=t.anchor=w("");y(I,r,i),y(z,r,i);const O=(L,V)=>{b&16&&p(k,L,V,n,s,a,o,u)},$=()=>{const L=t.target=mo(t.props,_),V=go(L,t,w,y);L&&(a!=="svg"&&hd(L)?a="svg":a!=="mathml"&&md(L)&&(a="mathml"),n&&n.isCE&&(n.ce._teleportTargets||(n.ce._teleportTargets=new Set)).add(L),v||(O(L,V),is(t,!1)))};v&&(O(r,z),is(t,!0)),fd(t.props)?(t.el.__isMounted=!1,Tt(()=>{$(),delete t.el.__isMounted},s)):$()}else{if(fd(t.props)&&e.el.__isMounted===!1){Tt(()=>{rm.process(e,t,r,i,n,s,a,o,u,d)},s);return}t.el=e.el,t.targetStart=e.targetStart;const I=t.anchor=e.anchor,z=t.target=e.target,O=t.targetAnchor=e.targetAnchor,$=dn(e.props),L=$?r:z,V=$?I:O;if(a==="svg"||hd(z)?a="svg":(a==="mathml"||md(z))&&(a="mathml"),S?(m(e.dynamicChildren,S,L,n,s,a,o),su(e,t,!0)):u||f(e,t,L,V,n,s,a,o,!1),v)$?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):Wn(t,r,I,d,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){const le=t.target=mo(t.props,_);le&&Wn(t,le,null,d,0)}else $&&Wn(t,z,O,d,1);is(t,v)}},remove(e,t,r,{um:i,o:{remove:n}},s){const{shapeFlag:a,children:o,anchor:u,targetStart:d,targetAnchor:p,target:f,props:m}=e;if(f&&(n(d),n(p)),s&&n(u),a&16){const y=s||!dn(m);for(let _=0;_<o.length;_++){const w=o[_];i(w,t,r,y,!!w.dynamicChildren)}}},move:Wn,hydrate:dv};function Wn(e,t,r,{o:{insert:i},m:n},s=2){s===0&&i(e.targetAnchor,t,r);const{el:a,anchor:o,shapeFlag:u,children:d,props:p}=e,f=s===2;if(f&&i(a,t,r),(!f||dn(p))&&u&16)for(let m=0;m<d.length;m++)n(d[m],t,r,2);f&&i(o,t,r)}function dv(e,t,r,i,n,s,{o:{nextSibling:a,parentNode:o,querySelector:u,insert:d,createText:p}},f){function m(T,v){let b=v;for(;b;){if(b&&b.nodeType===8){if(b.data==="teleport start anchor")t.targetStart=b;else if(b.data==="teleport anchor"){t.targetAnchor=b,T._lpa=t.targetAnchor&&a(t.targetAnchor);break}}b=a(b)}}function y(T,v){v.anchor=f(a(T),v,o(T),r,i,n,s)}const _=t.target=mo(t.props,u),w=dn(t.props);if(_){const T=_._lpa||_.firstChild;t.shapeFlag&16&&(w?(y(e,t),m(_,T),t.targetAnchor||go(_,t,p,d,o(e)===_?e:null)):(t.anchor=a(e),m(_,T),t.targetAnchor||go(_,t,p,d),f(T&&a(T),t,_,r,i,n,s))),is(t,w)}else w&&t.shapeFlag&16&&(y(e,t),t.targetStart=e,t.targetAnchor=a(e));return t.anchor&&a(t.anchor)}const cv=rm;function is(e,t){const r=e.ctx;if(r&&r.ut){let i,n;for(t?(i=e.el,n=e.anchor):(i=e.targetStart,n=e.targetAnchor);i&&i!==n;)i.nodeType===1&&i.setAttribute("data-v-owner",r.uid),i=i.nextSibling;r.ut()}}function go(e,t,r,i,n=null){const s=t.targetStart=r(""),a=t.targetAnchor=r("");return s[tm]=a,e&&(i(s,e,n),i(a,e,n)),a}const pv=Symbol("_leaveCb");function ru(e,t){e.shapeFlag&6&&e.component?(e.transition=t,ru(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}function im(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function gd(e,t){let r;return!!((r=Object.getOwnPropertyDescriptor(e,t))&&!r.configurable)}const ps=new WeakMap;function cn(e,t,r,i,n=!1){if(Te(e)){e.forEach((w,T)=>cn(w,t&&(Te(t)?t[T]:t),r,i,n));return}if(pn(i)&&!n){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&cn(e,t,r,i.component.subTree);return}const s=i.shapeFlag&4?Os(i.component):i.el,a=n?null:s,{i:o,r:u}=e,d=t&&t.r,p=o.refs===Xe?o.refs={}:o.refs,f=o.setupState,m=Ve(f),y=f===Xe?xh:w=>gd(p,w)?!1:He(m,w),_=(w,T)=>!(T&&gd(p,T));if(d!=null&&d!==u){if(yd(t),ut(d))p[d]=null,y(d)&&(f[d]=null);else if(Et(d)){const w=t;_(d,w.k)&&(d.value=null),w.k&&(p[w.k]=null)}}if(Oe(u))Tn(u,o,12,[a,p]);else{const w=ut(u),T=Et(u);if(w||T){const v=()=>{if(e.f){const b=w?y(u)?f[u]:p[u]:_()||!e.k?u.value:p[e.k];if(n)Te(b)&&qo(b,s);else if(Te(b))b.includes(s)||b.push(s);else if(w)p[u]=[s],y(u)&&(f[u]=p[u]);else{const k=[s];_(u,e.k)&&(u.value=k),e.k&&(p[e.k]=k)}}else w?(p[u]=a,y(u)&&(f[u]=a)):T&&(_(u,e.k)&&(u.value=a),e.k&&(p[e.k]=a))};if(a){const b=()=>{v(),ps.delete(e)};b.id=-1,ps.set(e,b),Tt(b,r)}else yd(e),v()}}}function yd(e){const t=ps.get(e);t&&(t.flags|=8,ps.delete(e))}ks().requestIdleCallback;ks().cancelIdleCallback;const pn=e=>!!e.type.__asyncLoader,nm=e=>e.type.__isKeepAlive;function fv(e,t){sm(e,"a",t)}function hv(e,t){sm(e,"da",t)}function sm(e,t,r=Mt){const i=e.__wdc||(e.__wdc=()=>{let n=r;for(;n;){if(n.isDeactivated)return;n=n.parent}return e()});if(Cs(t,i,r),r){let n=r.parent;for(;n&&n.parent;)nm(n.parent.vnode)&&mv(i,t,r,n),n=n.parent}}function mv(e,t,r,i){const n=Cs(t,e,i,!0);um(()=>{qo(i[t],n)},r)}function Cs(e,t,r=Mt,i=!1){if(r){const n=r[e]||(r[e]=[]),s=t.__weh||(t.__weh=(...a)=>{Ar();const o=kn(r),u=_r(t,r,e,a);return o(),Or(),u});return i?n.unshift(s):n.push(s),s}}const Mr=e=>(t,r=Mt)=>{(!vn||e==="sp")&&Cs(e,(...i)=>t(...i),r)},gv=Mr("bm"),am=Mr("m"),yv=Mr("bu"),_v=Mr("u"),om=Mr("bum"),um=Mr("um"),bv=Mr("sp"),wv=Mr("rtg"),vv=Mr("rtc");function $v(e,t=Mt){Cs("ec",e,t)}const xv=Symbol.for("v-ndc");function Sv(e,t,r,i){let n;const s=r,a=Te(e);if(a||ut(e)){const o=a&&oi(e);let u=!1,d=!1;o&&(u=!Ht(e),d=Rr(e),e=Is(e)),n=new Array(e.length);for(let p=0,f=e.length;p<f;p++)n[p]=t(u?d?Ei(nr(e[p])):nr(e[p]):e[p],p,void 0,s)}else if(typeof e=="number"){n=new Array(e);for(let o=0;o<e;o++)n[o]=t(o+1,o,void 0,s)}else if(Ke(e))if(e[Symbol.iterator])n=Array.from(e,(o,u)=>t(o,u,void 0,s));else{const o=Object.keys(e);n=new Array(o.length);for(let u=0,d=o.length;u<d;u++){const p=o[u];n[u]=t(e[p],p,u,s)}}else n=[];return n}const yo=e=>e?Cm(e)?Os(e):yo(e.parent):null,fn=Ct(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>yo(e.parent),$root:e=>yo(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>dm(e),$forceUpdate:e=>e.f||(e.f=()=>{tu(e.update)}),$nextTick:e=>e.n||(e.n=en.bind(e.proxy)),$watch:e=>uv.bind(e)}),oa=(e,t)=>e!==Xe&&!e.__isScriptSetup&&He(e,t),Tv={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:r,setupState:i,data:n,props:s,accessCache:a,type:o,appContext:u}=e;if(t[0]!=="$"){const m=a[t];if(m!==void 0)switch(m){case 1:return i[t];case 2:return n[t];case 4:return r[t];case 3:return s[t]}else{if(oa(i,t))return a[t]=1,i[t];if(n!==Xe&&He(n,t))return a[t]=2,n[t];if(He(s,t))return a[t]=3,s[t];if(r!==Xe&&He(r,t))return a[t]=4,r[t];_o&&(a[t]=0)}}const d=fn[t];let p,f;if(d)return t==="$attrs"&&It(e.attrs,"get",""),d(e);if((p=o.__cssModules)&&(p=p[t]))return p;if(r!==Xe&&He(r,t))return a[t]=4,r[t];if(f=u.config.globalProperties,He(f,t))return f[t]},set({_:e},t,r){const{data:i,setupState:n,ctx:s}=e;return oa(n,t)?(n[t]=r,!0):i!==Xe&&He(i,t)?(i[t]=r,!0):He(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(s[t]=r,!0)},has({_:{data:e,setupState:t,accessCache:r,ctx:i,appContext:n,props:s,type:a}},o){let u;return!!(r[o]||e!==Xe&&o[0]!=="$"&&He(e,o)||oa(t,o)||He(s,o)||He(i,o)||He(fn,o)||He(n.config.globalProperties,o)||(u=a.__cssModules)&&u[o])},defineProperty(e,t,r){return r.get!=null?e._.accessCache[t]=0:He(r,"value")&&this.set(e,t,r.value,null),Reflect.defineProperty(e,t,r)}};function _d(e){return Te(e)?e.reduce((t,r)=>(t[r]=null,t),{}):e}let _o=!0;function kv(e){const t=dm(e),r=e.proxy,i=e.ctx;_o=!1,t.beforeCreate&&bd(t.beforeCreate,e,"bc");const{data:n,computed:s,methods:a,watch:o,provide:u,inject:d,created:p,beforeMount:f,mounted:m,beforeUpdate:y,updated:_,activated:w,deactivated:T,beforeDestroy:v,beforeUnmount:b,destroyed:k,unmounted:S,render:I,renderTracked:z,renderTriggered:O,errorCaptured:$,serverPrefetch:L,expose:V,inheritAttrs:le,components:ne,directives:ue,filters:B}=t;if(d&&Iv(d,i,null),a)for(const te in a){const X=a[te];Oe(X)&&(i[te]=X.bind(r))}if(n){const te=n.call(r,r);Ke(te)&&(e.data=Xo(te))}if(_o=!0,s)for(const te in s){const X=s[te],de=Oe(X)?X.bind(r,r):Oe(X.get)?X.get.bind(r,r):gr,Ie=!Oe(X)&&Oe(X.set)?X.set.bind(r):gr,P=$o({get:de,set:Ie});Object.defineProperty(i,te,{enumerable:!0,configurable:!0,get:()=>P.value,set:Z=>P.value=Z})}if(o)for(const te in o)lm(o[te],i,r,te);if(u){const te=Oe(u)?u.call(r):u;Reflect.ownKeys(te).forEach(X=>{sv(X,te[X])})}p&&bd(p,e,"c");function Q(te,X){Te(X)?X.forEach(de=>te(de.bind(r))):X&&te(X.bind(r))}if(Q(gv,f),Q(am,m),Q(yv,y),Q(_v,_),Q(fv,w),Q(hv,T),Q($v,$),Q(vv,z),Q(wv,O),Q(om,b),Q(um,S),Q(bv,L),Te(V))if(V.length){const te=e.exposed||(e.exposed={});V.forEach(X=>{Object.defineProperty(te,X,{get:()=>r[X],set:de=>r[X]=de,enumerable:!0})})}else e.exposed||(e.exposed={});I&&e.render===gr&&(e.render=I),le!=null&&(e.inheritAttrs=le),ne&&(e.components=ne),ue&&(e.directives=ue),L&&im(e)}function Iv(e,t,r=gr){Te(e)&&(e=bo(e));for(const i in e){const n=e[i];let s;Ke(n)?"default"in n?s=rs(n.from||i,n.default,!0):s=rs(n.from||i):s=rs(n),Et(s)?Object.defineProperty(t,i,{enumerable:!0,configurable:!0,get:()=>s.value,set:a=>s.value=a}):t[i]=s}}function bd(e,t,r){_r(Te(e)?e.map(i=>i.bind(t.proxy)):e.bind(t.proxy),t,r)}function lm(e,t,r,i){let n=i.includes(".")?em(r,i):()=>r[i];if(ut(e)){const s=t[e];Oe(s)&&aa(n,s)}else if(Oe(e))aa(n,e.bind(r));else if(Ke(e))if(Te(e))e.forEach(s=>lm(s,t,r,i));else{const s=Oe(e.handler)?e.handler.bind(r):t[e.handler];Oe(s)&&aa(n,s,e)}}function dm(e){const t=e.type,{mixins:r,extends:i}=t,{mixins:n,optionsCache:s,config:{optionMergeStrategies:a}}=e.appContext,o=s.get(t);let u;return o?u=o:!n.length&&!r&&!i?u=t:(u={},n.length&&n.forEach(d=>fs(u,d,a,!0)),fs(u,t,a)),Ke(t)&&s.set(t,u),u}function fs(e,t,r,i=!1){const{mixins:n,extends:s}=t;s&&fs(e,s,r,!0),n&&n.forEach(a=>fs(e,a,r,!0));for(const a in t)if(!(i&&a==="expose")){const o=Ev[a]||r&&r[a];e[a]=o?o(e[a],t[a]):t[a]}return e}const Ev={data:wd,props:vd,emits:vd,methods:tn,computed:tn,beforeCreate:Ot,created:Ot,beforeMount:Ot,mounted:Ot,beforeUpdate:Ot,updated:Ot,beforeDestroy:Ot,beforeUnmount:Ot,destroyed:Ot,unmounted:Ot,activated:Ot,deactivated:Ot,errorCaptured:Ot,serverPrefetch:Ot,components:tn,directives:tn,watch:zv,provide:wd,inject:Cv};function wd(e,t){return t?e?function(){return Ct(Oe(e)?e.call(this,this):e,Oe(t)?t.call(this,this):t)}:t:e}function Cv(e,t){return tn(bo(e),bo(t))}function bo(e){if(Te(e)){const t={};for(let r=0;r<e.length;r++)t[e[r]]=e[r];return t}return e}function Ot(e,t){return e?[...new Set([].concat(e,t))]:t}function tn(e,t){return e?Ct(Object.create(null),e,t):t}function vd(e,t){return e?Te(e)&&Te(t)?[...new Set([...e,...t])]:Ct(Object.create(null),_d(e),_d(t??{})):t}function zv(e,t){if(!e)return t;if(!t)return e;const r=Ct(Object.create(null),e);for(const i in t)r[i]=Ot(e[i],t[i]);return r}function cm(){return{app:null,config:{isNativeTag:xh,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Av=0;function Ov(e,t){return function(i,n=null){Oe(i)||(i=Ct({},i)),n!=null&&!Ke(n)&&(n=null);const s=cm(),a=new WeakSet,o=[];let u=!1;const d=s.app={_uid:Av++,_component:i,_props:n,_container:null,_context:s,_instance:null,version:d$,get config(){return s.config},set config(p){},use(p,...f){return a.has(p)||(p&&Oe(p.install)?(a.add(p),p.install(d,...f)):Oe(p)&&(a.add(p),p(d,...f))),d},mixin(p){return s.mixins.includes(p)||s.mixins.push(p),d},component(p,f){return f?(s.components[p]=f,d):s.components[p]},directive(p,f){return f?(s.directives[p]=f,d):s.directives[p]},mount(p,f,m){if(!u){const y=d._ceVNode||zr(i,n);return y.appContext=s,m===!0?m="svg":m===!1&&(m=void 0),e(y,p,m),u=!0,d._container=p,p.__vue_app__=d,Os(y.component)}},onUnmount(p){o.push(p)},unmount(){u&&(_r(o,d._instance,16),e(null,d._container),delete d._container.__vue_app__)},provide(p,f){return s.provides[p]=f,d},runWithContext(p){const f=Ii;Ii=d;try{return p()}finally{Ii=f}}};return d}}let Ii=null;const Rv=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${tr(t)}Modifiers`]||e[`${fi(t)}Modifiers`];function Mv(e,t,...r){if(e.isUnmounted)return;const i=e.vnode.props||Xe;let n=r;const s=t.startsWith("update:"),a=s&&Rv(i,t.slice(7));a&&(a.trim&&(n=r.map(p=>ut(p)?p.trim():p)),a.number&&(n=r.map(Ho)));let o,u=i[o=ta(t)]||i[o=ta(tr(t))];!u&&s&&(u=i[o=ta(fi(t))]),u&&_r(u,e,6,n);const d=i[o+"Once"];if(d){if(!e.emitted)e.emitted={};else if(e.emitted[o])return;e.emitted[o]=!0,_r(d,e,6,n)}}const Bv=new WeakMap;function pm(e,t,r=!1){const i=r?Bv:t.emitsCache,n=i.get(e);if(n!==void 0)return n;const s=e.emits;let a={},o=!1;if(!Oe(e)){const u=d=>{const p=pm(d,t,!0);p&&(o=!0,Ct(a,p))};!r&&t.mixins.length&&t.mixins.forEach(u),e.extends&&u(e.extends),e.mixins&&e.mixins.forEach(u)}return!s&&!o?(Ke(e)&&i.set(e,null),null):(Te(s)?s.forEach(u=>a[u]=null):Ct(a,s),Ke(e)&&i.set(e,a),a)}function zs(e,t){return!e||!Ss(t)?!1:(t=t.slice(2).replace(/Once$/,""),He(e,t[0].toLowerCase()+t.slice(1))||He(e,fi(t))||He(e,t))}function $d(e){const{type:t,vnode:r,proxy:i,withProxy:n,propsOptions:[s],slots:a,attrs:o,emit:u,render:d,renderCache:p,props:f,data:m,setupState:y,ctx:_,inheritAttrs:w}=e,T=cs(e);let v,b;try{if(r.shapeFlag&4){const S=n||i,I=S;v=hr(d.call(I,S,p,f,y,m,_)),b=o}else{const S=t;v=hr(S.length>1?S(f,{attrs:o,slots:a,emit:u}):S(f,null)),b=t.props?o:Nv(o)}}catch(S){hn.length=0,Es(S,e,1),v=zr(Hr)}let k=v;if(b&&w!==!1){const S=Object.keys(b),{shapeFlag:I}=k;S.length&&I&7&&(s&&S.some(Wo)&&(b=Dv(b,s)),k=Ci(k,b,!1,!0))}return r.dirs&&(k=Ci(k,null,!1,!0),k.dirs=k.dirs?k.dirs.concat(r.dirs):r.dirs),r.transition&&ru(k,r.transition),v=k,cs(T),v}const Nv=e=>{let t;for(const r in e)(r==="class"||r==="style"||Ss(r))&&((t||(t={}))[r]=e[r]);return t},Dv=(e,t)=>{const r={};for(const i in e)(!Wo(i)||!(i.slice(9)in t))&&(r[i]=e[i]);return r};function Pv(e,t,r){const{props:i,children:n,component:s}=e,{props:a,children:o,patchFlag:u}=t,d=s.emitsOptions;if(t.dirs||t.transition)return!0;if(r&&u>=0){if(u&1024)return!0;if(u&16)return i?xd(i,a,d):!!a;if(u&8){const p=t.dynamicProps;for(let f=0;f<p.length;f++){const m=p[f];if(fm(a,i,m)&&!zs(d,m))return!0}}}else return(n||o)&&(!o||!o.$stable)?!0:i===a?!1:i?a?xd(i,a,d):!0:!!a;return!1}function xd(e,t,r){const i=Object.keys(t);if(i.length!==Object.keys(e).length)return!0;for(let n=0;n<i.length;n++){const s=i[n];if(fm(t,e,s)&&!zs(r,s))return!0}return!1}function fm(e,t,r){const i=e[r],n=t[r];return r==="style"&&Ke(i)&&Ke(n)?!Go(i,n):i!==n}function Uv({vnode:e,parent:t},r){for(;t;){const i=t.subTree;if(i.suspense&&i.suspense.activeBranch===e&&(i.el=e.el),i===e)(e=t.vnode).el=r,t=t.parent;else break}}const hm={},mm=()=>Object.create(hm),gm=e=>Object.getPrototypeOf(e)===hm;function Lv(e,t,r,i=!1){const n={},s=mm();e.propsDefaults=Object.create(null),ym(e,t,n,s);for(const a in e.propsOptions[0])a in n||(n[a]=void 0);r?e.props=i?n:Fw(n):e.type.props?e.props=n:e.props=s,e.attrs=s}function Wv(e,t,r,i){const{props:n,attrs:s,vnode:{patchFlag:a}}=e,o=Ve(n),[u]=e.propsOptions;let d=!1;if((i||a>0)&&!(a&16)){if(a&8){const p=e.vnode.dynamicProps;for(let f=0;f<p.length;f++){let m=p[f];if(zs(e.emitsOptions,m))continue;const y=t[m];if(u)if(He(s,m))y!==s[m]&&(s[m]=y,d=!0);else{const _=tr(m);n[_]=wo(u,o,_,y,e,!1)}else y!==s[m]&&(s[m]=y,d=!0)}}}else{ym(e,t,n,s)&&(d=!0);let p;for(const f in o)(!t||!He(t,f)&&((p=fi(f))===f||!He(t,p)))&&(u?r&&(r[f]!==void 0||r[p]!==void 0)&&(n[f]=wo(u,o,f,void 0,e,!0)):delete n[f]);if(s!==o)for(const f in s)(!t||!He(t,f))&&(delete s[f],d=!0)}d&&Ir(e.attrs,"set","")}function ym(e,t,r,i){const[n,s]=e.propsOptions;let a=!1,o;if(t)for(let u in t){if(on(u))continue;const d=t[u];let p;n&&He(n,p=tr(u))?!s||!s.includes(p)?r[p]=d:(o||(o={}))[p]=d:zs(e.emitsOptions,u)||(!(u in i)||d!==i[u])&&(i[u]=d,a=!0)}if(s){const u=Ve(r),d=o||Xe;for(let p=0;p<s.length;p++){const f=s[p];r[f]=wo(n,u,f,d[f],e,!He(d,f))}}return a}function wo(e,t,r,i,n,s){const a=e[r];if(a!=null){const o=He(a,"default");if(o&&i===void 0){const u=a.default;if(a.type!==Function&&!a.skipFactory&&Oe(u)){const{propsDefaults:d}=n;if(r in d)i=d[r];else{const p=kn(n);i=d[r]=u.call(null,t),p()}}else i=u;n.ce&&n.ce._setProp(r,i)}a[0]&&(s&&!o?i=!1:a[1]&&(i===""||i===fi(r))&&(i=!0))}return i}const qv=new WeakMap;function _m(e,t,r=!1){const i=r?qv:t.propsCache,n=i.get(e);if(n)return n;const s=e.props,a={},o=[];let u=!1;if(!Oe(e)){const p=f=>{u=!0;const[m,y]=_m(f,t,!0);Ct(a,m),y&&o.push(...y)};!r&&t.mixins.length&&t.mixins.forEach(p),e.extends&&p(e.extends),e.mixins&&e.mixins.forEach(p)}if(!s&&!u)return Ke(e)&&i.set(e,Si),Si;if(Te(s))for(let p=0;p<s.length;p++){const f=tr(s[p]);Sd(f)&&(a[f]=Xe)}else if(s)for(const p in s){const f=tr(p);if(Sd(f)){const m=s[p],y=a[f]=Te(m)||Oe(m)?{type:m}:Ct({},m),_=y.type;let w=!1,T=!0;if(Te(_))for(let v=0;v<_.length;++v){const b=_[v],k=Oe(b)&&b.name;if(k==="Boolean"){w=!0;break}else k==="String"&&(T=!1)}else w=Oe(_)&&_.name==="Boolean";y[0]=w,y[1]=T,(w||He(y,"default"))&&o.push(f)}}const d=[a,o];return Ke(e)&&i.set(e,d),d}function Sd(e){return e[0]!=="$"&&!on(e)}const iu=e=>e==="_"||e==="_ctx"||e==="$stable",nu=e=>Te(e)?e.map(hr):[hr(e)],Vv=(e,t,r)=>{if(t._n)return t;const i=nv((...n)=>nu(t(...n)),r);return i._c=!1,i},bm=(e,t,r)=>{const i=e._ctx;for(const n in e){if(iu(n))continue;const s=e[n];if(Oe(s))t[n]=Vv(n,s,i);else if(s!=null){const a=nu(s);t[n]=()=>a}}},wm=(e,t)=>{const r=nu(t);e.slots.default=()=>r},vm=(e,t,r)=>{for(const i in t)(r||!iu(i))&&(e[i]=t[i])},Hv=(e,t,r)=>{const i=e.slots=mm();if(e.vnode.shapeFlag&32){const n=t._;n?(vm(i,t,r),r&&Ch(i,"_",n,!0)):bm(t,i)}else t&&wm(e,t)},Fv=(e,t,r)=>{const{vnode:i,slots:n}=e;let s=!0,a=Xe;if(i.shapeFlag&32){const o=t._;o?r&&o===1?s=!1:vm(n,t,r):(s=!t.$stable,bm(t,n)),a=t}else t&&(wm(e,t),a={default:1});if(s)for(const o in n)!iu(o)&&a[o]==null&&delete n[o]},Tt=Qv;function Gv(e){return jv(e)}function jv(e,t){const r=ks();r.__VUE__=!0;const{insert:i,remove:n,patchProp:s,createElement:a,createText:o,createComment:u,setText:d,setElementText:p,parentNode:f,nextSibling:m,setScopeId:y=gr,insertStaticContent:_}=e,w=(C,A,M,j=null,H=null,G=null,ie=void 0,re=null,J=!!A.dynamicChildren)=>{if(C===A)return;C&&!Wi(C,A)&&(j=ct(C),Z(C,H,G,!0),C=null),A.patchFlag===-2&&(J=!1,A.dynamicChildren=null);const{type:F,ref:_e,shapeFlag:ae}=A;switch(F){case As:T(C,A,M,j);break;case Hr:v(C,A,M,j);break;case la:C==null&&b(A,M,j,ie);break;case Xt:ne(C,A,M,j,H,G,ie,re,J);break;default:ae&1?I(C,A,M,j,H,G,ie,re,J):ae&6?ue(C,A,M,j,H,G,ie,re,J):(ae&64||ae&128)&&F.process(C,A,M,j,H,G,ie,re,J,Pe)}_e!=null&&H?cn(_e,C&&C.ref,G,A||C,!A):_e==null&&C&&C.ref!=null&&cn(C.ref,null,G,C,!0)},T=(C,A,M,j)=>{if(C==null)i(A.el=o(A.children),M,j);else{const H=A.el=C.el;A.children!==C.children&&d(H,A.children)}},v=(C,A,M,j)=>{C==null?i(A.el=u(A.children||""),M,j):A.el=C.el},b=(C,A,M,j)=>{[C.el,C.anchor]=_(C.children,A,M,j,C.el,C.anchor)},k=({el:C,anchor:A},M,j)=>{let H;for(;C&&C!==A;)H=m(C),i(C,M,j),C=H;i(A,M,j)},S=({el:C,anchor:A})=>{let M;for(;C&&C!==A;)M=m(C),n(C),C=M;n(A)},I=(C,A,M,j,H,G,ie,re,J)=>{if(A.type==="svg"?ie="svg":A.type==="math"&&(ie="mathml"),C==null)z(A,M,j,H,G,ie,re,J);else{const F=C.el&&C.el._isVueCE?C.el:null;try{F&&F._beginPatch(),L(C,A,H,G,ie,re,J)}finally{F&&F._endPatch()}}},z=(C,A,M,j,H,G,ie,re)=>{let J,F;const{props:_e,shapeFlag:ae,transition:ge,dirs:we}=C;if(J=C.el=a(C.type,G,_e&&_e.is,_e),ae&8?p(J,C.children):ae&16&&$(C.children,J,null,j,H,ua(C,G),ie,re),we&&Qr(C,null,j,"created"),O(J,C,C.scopeId,ie,j),_e){for(const qe in _e)qe!=="value"&&!on(qe)&&s(J,qe,null,_e[qe],G,j);"value"in _e&&s(J,"value",null,_e.value,G),(F=_e.onVnodeBeforeMount)&&dr(F,j,C)}we&&Qr(C,null,j,"beforeMount");const Se=Kv(H,ge);Se&&ge.beforeEnter(J),i(J,A,M),((F=_e&&_e.onVnodeMounted)||Se||we)&&Tt(()=>{F&&dr(F,j,C),Se&&ge.enter(J),we&&Qr(C,null,j,"mounted")},H)},O=(C,A,M,j,H)=>{if(M&&y(C,M),j)for(let G=0;G<j.length;G++)y(C,j[G]);if(H){let G=H.subTree;if(A===G||Sm(G.type)&&(G.ssContent===A||G.ssFallback===A)){const ie=H.vnode;O(C,ie,ie.scopeId,ie.slotScopeIds,H.parent)}}},$=(C,A,M,j,H,G,ie,re,J=0)=>{for(let F=J;F<C.length;F++){const _e=C[F]=re?kr(C[F]):hr(C[F]);w(null,_e,A,M,j,H,G,ie,re)}},L=(C,A,M,j,H,G,ie)=>{const re=A.el=C.el;let{patchFlag:J,dynamicChildren:F,dirs:_e}=A;J|=C.patchFlag&16;const ae=C.props||Xe,ge=A.props||Xe;let we;if(M&&Zr(M,!1),(we=ge.onVnodeBeforeUpdate)&&dr(we,M,A,C),_e&&Qr(A,C,M,"beforeUpdate"),M&&Zr(M,!0),(ae.innerHTML&&ge.innerHTML==null||ae.textContent&&ge.textContent==null)&&p(re,""),F?V(C.dynamicChildren,F,re,M,j,ua(A,H),G):ie||X(C,A,re,null,M,j,ua(A,H),G,!1),J>0){if(J&16)le(re,ae,ge,M,H);else if(J&2&&ae.class!==ge.class&&s(re,"class",null,ge.class,H),J&4&&s(re,"style",ae.style,ge.style,H),J&8){const Se=A.dynamicProps;for(let qe=0;qe<Se.length;qe++){const Be=Se[qe],tt=ae[Be],dt=ge[Be];(dt!==tt||Be==="value")&&s(re,Be,tt,dt,H,M)}}J&1&&C.children!==A.children&&p(re,A.children)}else!ie&&F==null&&le(re,ae,ge,M,H);((we=ge.onVnodeUpdated)||_e)&&Tt(()=>{we&&dr(we,M,A,C),_e&&Qr(A,C,M,"updated")},j)},V=(C,A,M,j,H,G,ie)=>{for(let re=0;re<A.length;re++){const J=C[re],F=A[re],_e=J.el&&(J.type===Xt||!Wi(J,F)||J.shapeFlag&198)?f(J.el):M;w(J,F,_e,null,j,H,G,ie,!0)}},le=(C,A,M,j,H)=>{if(A!==M){if(A!==Xe)for(const G in A)!on(G)&&!(G in M)&&s(C,G,A[G],null,H,j);for(const G in M){if(on(G))continue;const ie=M[G],re=A[G];ie!==re&&G!=="value"&&s(C,G,re,ie,H,j)}"value"in M&&s(C,"value",A.value,M.value,H)}},ne=(C,A,M,j,H,G,ie,re,J)=>{const F=A.el=C?C.el:o(""),_e=A.anchor=C?C.anchor:o("");let{patchFlag:ae,dynamicChildren:ge,slotScopeIds:we}=A;we&&(re=re?re.concat(we):we),C==null?(i(F,M,j),i(_e,M,j),$(A.children||[],M,_e,H,G,ie,re,J)):ae>0&&ae&64&&ge&&C.dynamicChildren&&C.dynamicChildren.length===ge.length?(V(C.dynamicChildren,ge,M,H,G,ie,re),(A.key!=null||H&&A===H.subTree)&&su(C,A,!0)):X(C,A,M,_e,H,G,ie,re,J)},ue=(C,A,M,j,H,G,ie,re,J)=>{A.slotScopeIds=re,C==null?A.shapeFlag&512?H.ctx.activate(A,M,j,ie,J):B(A,M,j,H,G,ie,J):q(C,A,J)},B=(C,A,M,j,H,G,ie)=>{const re=C.component=i$(C,j,H);if(nm(C)&&(re.ctx.renderer=Pe),s$(re,!1,ie),re.asyncDep){if(H&&H.registerDep(re,Q,ie),!C.el){const J=re.subTree=zr(Hr);v(null,J,A,M),C.placeholder=J.el}}else Q(re,C,A,M,H,G,ie)},q=(C,A,M)=>{const j=A.component=C.component;if(Pv(C,A,M))if(j.asyncDep&&!j.asyncResolved){te(j,A,M);return}else j.next=A,j.update();else A.el=C.el,j.vnode=A},Q=(C,A,M,j,H,G,ie)=>{const re=()=>{if(C.isMounted){let{next:ae,bu:ge,u:we,parent:Se,vnode:qe}=C;{const _t=$m(C);if(_t){ae&&(ae.el=qe.el,te(C,ae,ie)),_t.asyncDep.then(()=>{Tt(()=>{C.isUnmounted||F()},H)});return}}let Be=ae,tt;Zr(C,!1),ae?(ae.el=qe.el,te(C,ae,ie)):ae=qe,ge&&ts(ge),(tt=ae.props&&ae.props.onVnodeBeforeUpdate)&&dr(tt,Se,ae,qe),Zr(C,!0);const dt=$d(C),ft=C.subTree;C.subTree=dt,w(ft,dt,f(ft.el),ct(ft),C,H,G),ae.el=dt.el,Be===null&&Uv(C,dt.el),we&&Tt(we,H),(tt=ae.props&&ae.props.onVnodeUpdated)&&Tt(()=>dr(tt,Se,ae,qe),H)}else{let ae;const{el:ge,props:we}=A,{bm:Se,m:qe,parent:Be,root:tt,type:dt}=C,ft=pn(A);Zr(C,!1),Se&&ts(Se),!ft&&(ae=we&&we.onVnodeBeforeMount)&&dr(ae,Be,A),Zr(C,!0);{tt.ce&&tt.ce._hasShadowRoot()&&tt.ce._injectChildStyle(dt,C.parent?C.parent.type:void 0);const _t=C.subTree=$d(C);w(null,_t,M,j,C,H,G),A.el=_t.el}if(qe&&Tt(qe,H),!ft&&(ae=we&&we.onVnodeMounted)){const _t=A;Tt(()=>dr(ae,Be,_t),H)}(A.shapeFlag&256||Be&&pn(Be.vnode)&&Be.vnode.shapeFlag&256)&&C.a&&Tt(C.a,H),C.isMounted=!0,A=M=j=null}};C.scope.on();const J=C.effect=new Rh(re);C.scope.off();const F=C.update=J.run.bind(J),_e=C.job=J.runIfDirty.bind(J);_e.i=C,_e.id=C.uid,J.scheduler=()=>tu(_e),Zr(C,!0),F()},te=(C,A,M)=>{A.component=C;const j=C.vnode.props;C.vnode=A,C.next=null,Wv(C,A.props,j,M),Fv(C,A.children,M),Ar(),cd(C),Or()},X=(C,A,M,j,H,G,ie,re,J=!1)=>{const F=C&&C.children,_e=C?C.shapeFlag:0,ae=A.children,{patchFlag:ge,shapeFlag:we}=A;if(ge>0){if(ge&128){Ie(F,ae,M,j,H,G,ie,re,J);return}else if(ge&256){de(F,ae,M,j,H,G,ie,re,J);return}}we&8?(_e&16&&st(F,H,G),ae!==F&&p(M,ae)):_e&16?we&16?Ie(F,ae,M,j,H,G,ie,re,J):st(F,H,G,!0):(_e&8&&p(M,""),we&16&&$(ae,M,j,H,G,ie,re,J))},de=(C,A,M,j,H,G,ie,re,J)=>{C=C||Si,A=A||Si;const F=C.length,_e=A.length,ae=Math.min(F,_e);let ge;for(ge=0;ge<ae;ge++){const we=A[ge]=J?kr(A[ge]):hr(A[ge]);w(C[ge],we,M,null,H,G,ie,re,J)}F>_e?st(C,H,G,!0,!1,ae):$(A,M,j,H,G,ie,re,J,ae)},Ie=(C,A,M,j,H,G,ie,re,J)=>{let F=0;const _e=A.length;let ae=C.length-1,ge=_e-1;for(;F<=ae&&F<=ge;){const we=C[F],Se=A[F]=J?kr(A[F]):hr(A[F]);if(Wi(we,Se))w(we,Se,M,null,H,G,ie,re,J);else break;F++}for(;F<=ae&&F<=ge;){const we=C[ae],Se=A[ge]=J?kr(A[ge]):hr(A[ge]);if(Wi(we,Se))w(we,Se,M,null,H,G,ie,re,J);else break;ae--,ge--}if(F>ae){if(F<=ge){const we=ge+1,Se=we<_e?A[we].el:j;for(;F<=ge;)w(null,A[F]=J?kr(A[F]):hr(A[F]),M,Se,H,G,ie,re,J),F++}}else if(F>ge)for(;F<=ae;)Z(C[F],H,G,!0),F++;else{const we=F,Se=F,qe=new Map;for(F=Se;F<=ge;F++){const D=A[F]=J?kr(A[F]):hr(A[F]);D.key!=null&&qe.set(D.key,F)}let Be,tt=0;const dt=ge-Se+1;let ft=!1,_t=0;const sr=new Array(dt);for(F=0;F<dt;F++)sr[F]=0;for(F=we;F<=ae;F++){const D=C[F];if(tt>=dt){Z(D,H,G,!0);continue}let pe;if(D.key!=null)pe=qe.get(D.key);else for(Be=Se;Be<=ge;Be++)if(sr[Be-Se]===0&&Wi(D,A[Be])){pe=Be;break}pe===void 0?Z(D,H,G,!0):(sr[pe-Se]=F+1,pe>=_t?_t=pe:ft=!0,w(D,A[pe],M,null,H,G,ie,re,J),tt++)}const Y=ft?Yv(sr):Si;for(Be=Y.length-1,F=dt-1;F>=0;F--){const D=Se+F,pe=A[D],Ee=A[D+1],me=D+1<_e?Ee.el||xm(Ee):j;sr[F]===0?w(null,pe,M,me,H,G,ie,re,J):ft&&(Be<0||F!==Y[Be]?P(pe,M,me,2):Be--)}}},P=(C,A,M,j,H=null)=>{const{el:G,type:ie,transition:re,children:J,shapeFlag:F}=C;if(F&6){P(C.component.subTree,A,M,j);return}if(F&128){C.suspense.move(A,M,j);return}if(F&64){ie.move(C,A,M,Pe);return}if(ie===Xt){i(G,A,M);for(let ae=0;ae<J.length;ae++)P(J[ae],A,M,j);i(C.anchor,A,M);return}if(ie===la){k(C,A,M);return}if(j!==2&&F&1&&re)if(j===0)re.beforeEnter(G),i(G,A,M),Tt(()=>re.enter(G),H);else{const{leave:ae,delayLeave:ge,afterLeave:we}=re,Se=()=>{C.ctx.isUnmounted?n(G):i(G,A,M)},qe=()=>{G._isLeaving&&G[pv](!0),ae(G,()=>{Se(),we&&we()})};ge?ge(G,Se,qe):qe()}else i(G,A,M)},Z=(C,A,M,j=!1,H=!1)=>{const{type:G,props:ie,ref:re,children:J,dynamicChildren:F,shapeFlag:_e,patchFlag:ae,dirs:ge,cacheIndex:we}=C;if(ae===-2&&(H=!1),re!=null&&(Ar(),cn(re,null,M,C,!0),Or()),we!=null&&(A.renderCache[we]=void 0),_e&256){A.ctx.deactivate(C);return}const Se=_e&1&&ge,qe=!pn(C);let Be;if(qe&&(Be=ie&&ie.onVnodeBeforeUnmount)&&dr(Be,A,C),_e&6)lt(C.component,M,j);else{if(_e&128){C.suspense.unmount(M,j);return}Se&&Qr(C,null,A,"beforeUnmount"),_e&64?C.type.remove(C,A,M,Pe,j):F&&!F.hasOnce&&(G!==Xt||ae>0&&ae&64)?st(F,A,M,!1,!0):(G===Xt&&ae&384||!H&&_e&16)&&st(J,A,M),j&&ye(C)}(qe&&(Be=ie&&ie.onVnodeUnmounted)||Se)&&Tt(()=>{Be&&dr(Be,A,C),Se&&Qr(C,null,A,"unmounted")},M)},ye=C=>{const{type:A,el:M,anchor:j,transition:H}=C;if(A===Xt){xe(M,j);return}if(A===la){S(C);return}const G=()=>{n(M),H&&!H.persisted&&H.afterLeave&&H.afterLeave()};if(C.shapeFlag&1&&H&&!H.persisted){const{leave:ie,delayLeave:re}=H,J=()=>ie(M,G);re?re(C.el,G,J):J()}else G()},xe=(C,A)=>{let M;for(;C!==A;)M=m(C),n(C),C=M;n(A)},lt=(C,A,M)=>{const{bum:j,scope:H,job:G,subTree:ie,um:re,m:J,a:F}=C;Td(J),Td(F),j&&ts(j),H.stop(),G&&(G.flags|=8,Z(ie,C,A,M)),re&&Tt(re,A),Tt(()=>{C.isUnmounted=!0},A)},st=(C,A,M,j=!1,H=!1,G=0)=>{for(let ie=G;ie<C.length;ie++)Z(C[ie],A,M,j,H)},ct=C=>{if(C.shapeFlag&6)return ct(C.component.subTree);if(C.shapeFlag&128)return C.suspense.next();const A=m(C.anchor||C.el),M=A&&A[tm];return M?m(M):A};let bt=!1;const Ye=(C,A,M)=>{let j;C==null?A._vnode&&(Z(A._vnode,null,null,!0),j=A._vnode.component):w(A._vnode||null,C,A,null,null,null,M),A._vnode=C,bt||(bt=!0,cd(j),Qh(),bt=!1)},Pe={p:w,um:Z,m:P,r:ye,mt:B,mc:$,pc:X,pbc:V,n:ct,o:e};return{render:Ye,hydrate:void 0,createApp:Ov(Ye)}}function ua({type:e,props:t},r){return r==="svg"&&e==="foreignObject"||r==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:r}function Zr({effect:e,job:t},r){r?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function Kv(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function su(e,t,r=!1){const i=e.children,n=t.children;if(Te(i)&&Te(n))for(let s=0;s<i.length;s++){const a=i[s];let o=n[s];o.shapeFlag&1&&!o.dynamicChildren&&((o.patchFlag<=0||o.patchFlag===32)&&(o=n[s]=kr(n[s]),o.el=a.el),!r&&o.patchFlag!==-2&&su(a,o)),o.type===As&&(o.patchFlag===-1&&(o=n[s]=kr(o)),o.el=a.el),o.type===Hr&&!o.el&&(o.el=a.el)}}function Yv(e){const t=e.slice(),r=[0];let i,n,s,a,o;const u=e.length;for(i=0;i<u;i++){const d=e[i];if(d!==0){if(n=r[r.length-1],e[n]<d){t[i]=n,r.push(i);continue}for(s=0,a=r.length-1;s<a;)o=s+a>>1,e[r[o]]<d?s=o+1:a=o;d<e[r[s]]&&(s>0&&(t[i]=r[s-1]),r[s]=i)}}for(s=r.length,a=r[s-1];s-- >0;)r[s]=a,a=t[a];return r}function $m(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:$m(t)}function Td(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function xm(e){if(e.placeholder)return e.placeholder;const t=e.component;return t?xm(t.subTree):null}const Sm=e=>e.__isSuspense;function Qv(e,t){t&&t.pendingBranch?Te(e)?t.effects.push(...e):t.effects.push(e):iv(e)}const Xt=Symbol.for("v-fgt"),As=Symbol.for("v-txt"),Hr=Symbol.for("v-cmt"),la=Symbol.for("v-stc"),hn=[];let Pt=null;function mt(e=!1){hn.push(Pt=e?null:[])}function Zv(){hn.pop(),Pt=hn[hn.length-1]||null}let wn=1;function kd(e,t=!1){wn+=e,e<0&&Pt&&t&&(Pt.hasOnce=!0)}function Tm(e){return e.dynamicChildren=wn>0?Pt||Si:null,Zv(),wn>0&&Pt&&Pt.push(e),e}function xt(e,t,r,i,n,s){return Tm(se(e,t,r,i,n,s,!0))}function km(e,t,r,i,n){return Tm(zr(e,t,r,i,n,!0))}function Im(e){return e?e.__v_isVNode===!0:!1}function Wi(e,t){return e.type===t.type&&e.key===t.key}const Em=({key:e})=>e??null,ns=({ref:e,ref_key:t,ref_for:r})=>(typeof e=="number"&&(e=""+e),e!=null?ut(e)||Et(e)||Oe(e)?{i:Vt,r:e,k:t,f:!!r}:e:null);function se(e,t=null,r=null,i=0,n=null,s=e===Xt?0:1,a=!1,o=!1){const u={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Em(t),ref:t&&ns(t),scopeId:Xh,slotScopeIds:null,children:r,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:i,dynamicProps:n,dynamicChildren:null,appContext:null,ctx:Vt};return o?(au(u,r),s&128&&e.normalize(u)):r&&(u.shapeFlag|=ut(r)?8:16),wn>0&&!a&&Pt&&(u.patchFlag>0||s&6)&&u.patchFlag!==32&&Pt.push(u),u}const zr=Xv;function Xv(e,t=null,r=null,i=0,n=null,s=!1){if((!e||e===xv)&&(e=Hr),Im(e)){const o=Ci(e,t,!0);return r&&au(o,r),wn>0&&!s&&Pt&&(o.shapeFlag&6?Pt[Pt.indexOf(e)]=o:Pt.push(o)),o.patchFlag=-2,o}if(l$(e)&&(e=e.__vccOpts),t){t=Jv(t);let{class:o,style:u}=t;o&&!ut(o)&&(t.class=gn(o)),Ke(u)&&(eu(u)&&!Te(u)&&(u=Ct({},u)),t.style=Fo(u))}const a=ut(e)?1:Sm(e)?128:lv(e)?64:Ke(e)?4:Oe(e)?2:0;return se(e,t,r,i,n,a,s,!0)}function Jv(e){return e?eu(e)||gm(e)?Ct({},e):e:null}function Ci(e,t,r=!1,i=!1){const{props:n,ref:s,patchFlag:a,children:o,transition:u}=e,d=t?e$(n||{},t):n,p={__v_isVNode:!0,__v_skip:!0,type:e.type,props:d,key:d&&Em(d),ref:t&&t.ref?r&&s?Te(s)?s.concat(ns(t)):[s,ns(t)]:ns(t):s,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:o,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==Xt?a===-1?16:a|16:a,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:u,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&Ci(e.ssContent),ssFallback:e.ssFallback&&Ci(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return u&&i&&ru(p,u.clone(p)),p}function ss(e=" ",t=0){return zr(As,null,e,t)}function lr(e="",t=!1){return t?(mt(),km(Hr,null,e)):zr(Hr,null,e)}function hr(e){return e==null||typeof e=="boolean"?zr(Hr):Te(e)?zr(Xt,null,e.slice()):Im(e)?kr(e):zr(As,null,String(e))}function kr(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:Ci(e)}function au(e,t){let r=0;const{shapeFlag:i}=e;if(t==null)t=null;else if(Te(t))r=16;else if(typeof t=="object")if(i&65){const n=t.default;n&&(n._c&&(n._d=!1),au(e,n()),n._c&&(n._d=!0));return}else{r=32;const n=t._;!n&&!gm(t)?t._ctx=Vt:n===3&&Vt&&(Vt.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else Oe(t)?(t={default:t,_ctx:Vt},r=32):(t=String(t),i&64?(r=16,t=[ss(t)]):r=8);e.children=t,e.shapeFlag|=r}function e$(...e){const t={};for(let r=0;r<e.length;r++){const i=e[r];for(const n in i)if(n==="class")t.class!==i.class&&(t.class=gn([t.class,i.class]));else if(n==="style")t.style=Fo([t.style,i.style]);else if(Ss(n)){const s=t[n],a=i[n];a&&s!==a&&!(Te(s)&&s.includes(a))&&(t[n]=s?[].concat(s,a):a)}else n!==""&&(t[n]=i[n])}return t}function dr(e,t,r,i=null){_r(e,t,7,[r,i])}const t$=cm();let r$=0;function i$(e,t,r){const i=e.type,n=(t?t.appContext:e.appContext)||t$,s={uid:r$++,vnode:e,type:i,parent:t,appContext:n,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Tw(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(n.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:_m(i,n),emitsOptions:pm(i,n),emit:null,emitted:null,propsDefaults:Xe,inheritAttrs:i.inheritAttrs,ctx:Xe,data:Xe,props:Xe,attrs:Xe,slots:Xe,refs:Xe,setupState:Xe,setupContext:null,suspense:r,suspenseId:r?r.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return s.ctx={_:s},s.root=t?t.root:s,s.emit=Mv.bind(null,s),e.ce&&e.ce(s),s}let Mt=null;const n$=()=>Mt||Vt;let hs,vo;{const e=ks(),t=(r,i)=>{let n;return(n=e[r])||(n=e[r]=[]),n.push(i),s=>{n.length>1?n.forEach(a=>a(s)):n[0](s)}};hs=t("__VUE_INSTANCE_SETTERS__",r=>Mt=r),vo=t("__VUE_SSR_SETTERS__",r=>vn=r)}const kn=e=>{const t=Mt;return hs(e),e.scope.on(),()=>{e.scope.off(),hs(t)}},Id=()=>{Mt&&Mt.scope.off(),hs(null)};function Cm(e){return e.vnode.shapeFlag&4}let vn=!1;function s$(e,t=!1,r=!1){t&&vo(t);const{props:i,children:n}=e.vnode,s=Cm(e);Lv(e,i,s,t),Hv(e,n,r||t);const a=s?a$(e,t):void 0;return t&&vo(!1),a}function a$(e,t){const r=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Tv);const{setup:i}=r;if(i){Ar();const n=e.setupContext=i.length>1?u$(e):null,s=kn(e),a=Tn(i,e,0,[e.props,n]),o=Th(a);if(Or(),s(),(o||e.sp)&&!pn(e)&&im(e),o){if(a.then(Id,Id),t)return a.then(u=>{Ed(e,u)}).catch(u=>{Es(u,e,0)});e.asyncDep=a}else Ed(e,a)}else zm(e)}function Ed(e,t,r){Oe(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:Ke(t)&&(e.setupState=jh(t)),zm(e)}function zm(e,t,r){const i=e.type;e.render||(e.render=i.render||gr);{const n=kn(e);Ar();try{kv(e)}finally{Or(),n()}}}const o$={get(e,t){return It(e,"get",""),e[t]}};function u$(e){const t=r=>{e.exposed=r||{}};return{attrs:new Proxy(e.attrs,o$),slots:e.slots,emit:e.emit,expose:t}}function Os(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(jh(Gw(e.exposed)),{get(t,r){if(r in t)return t[r];if(r in fn)return fn[r](e)},has(t,r){return r in t||r in fn}})):e.proxy}function l$(e){return Oe(e)&&"__vccOpts"in e}const $o=(e,t)=>Xw(e,t,vn),d$="3.5.30";let xo;const Cd=typeof window<"u"&&window.trustedTypes;if(Cd)try{xo=Cd.createPolicy("vue",{createHTML:e=>e})}catch{}const Am=xo?e=>xo.createHTML(e):e=>e,c$="http://www.w3.org/2000/svg",p$="http://www.w3.org/1998/Math/MathML",Tr=typeof document<"u"?document:null,zd=Tr&&Tr.createElement("template"),f$={insert:(e,t,r)=>{t.insertBefore(e,r||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,r,i)=>{const n=t==="svg"?Tr.createElementNS(c$,e):t==="mathml"?Tr.createElementNS(p$,e):r?Tr.createElement(e,{is:r}):Tr.createElement(e);return e==="select"&&i&&i.multiple!=null&&n.setAttribute("multiple",i.multiple),n},createText:e=>Tr.createTextNode(e),createComment:e=>Tr.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Tr.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,r,i,n,s){const a=r?r.previousSibling:t.lastChild;if(n&&(n===s||n.nextSibling))for(;t.insertBefore(n.cloneNode(!0),r),!(n===s||!(n=n.nextSibling)););else{zd.innerHTML=Am(i==="svg"?`<svg>${e}</svg>`:i==="mathml"?`<math>${e}</math>`:e);const o=zd.content;if(i==="svg"||i==="mathml"){const u=o.firstChild;for(;u.firstChild;)o.appendChild(u.firstChild);o.removeChild(u)}t.insertBefore(o,r)}return[a?a.nextSibling:t.firstChild,r?r.previousSibling:t.lastChild]}},h$=Symbol("_vtc");function m$(e,t,r){const i=e[h$];i&&(t=(t?[t,...i]:[...i]).join(" ")),t==null?e.removeAttribute("class"):r?e.setAttribute("class",t):e.className=t}const ms=Symbol("_vod"),Om=Symbol("_vsh"),g$={name:"show",beforeMount(e,{value:t},{transition:r}){e[ms]=e.style.display==="none"?"":e.style.display,r&&t?r.beforeEnter(e):qi(e,t)},mounted(e,{value:t},{transition:r}){r&&t&&r.enter(e)},updated(e,{value:t,oldValue:r},{transition:i}){!t!=!r&&(i?t?(i.beforeEnter(e),qi(e,!0),i.enter(e)):i.leave(e,()=>{qi(e,!1)}):qi(e,t))},beforeUnmount(e,{value:t}){qi(e,t)}};function qi(e,t){e.style.display=t?e[ms]:"none",e[Om]=!t}const y$=Symbol(""),_$=/(?:^|;)\s*display\s*:/;function b$(e,t,r){const i=e.style,n=ut(r);let s=!1;if(r&&!n){if(t)if(ut(t))for(const a of t.split(";")){const o=a.slice(0,a.indexOf(":")).trim();r[o]==null&&as(i,o,"")}else for(const a in t)r[a]==null&&as(i,a,"");for(const a in r)a==="display"&&(s=!0),as(i,a,r[a])}else if(n){if(t!==r){const a=i[y$];a&&(r+=";"+a),i.cssText=r,s=_$.test(r)}}else t&&e.removeAttribute("style");ms in e&&(e[ms]=s?i.display:"",e[Om]&&(i.display="none"))}const Ad=/\s*!important$/;function as(e,t,r){if(Te(r))r.forEach(i=>as(e,t,i));else if(r==null&&(r=""),t.startsWith("--"))e.setProperty(t,r);else{const i=w$(e,t);Ad.test(r)?e.setProperty(fi(i),r.replace(Ad,""),"important"):e[i]=r}}const Od=["Webkit","Moz","ms"],da={};function w$(e,t){const r=da[t];if(r)return r;let i=tr(t);if(i!=="filter"&&i in e)return da[t]=i;i=Eh(i);for(let n=0;n<Od.length;n++){const s=Od[n]+i;if(s in e)return da[t]=s}return t}const Rd="http://www.w3.org/1999/xlink";function Md(e,t,r,i,n,s=xw(t)){i&&t.startsWith("xlink:")?r==null?e.removeAttributeNS(Rd,t.slice(6,t.length)):e.setAttributeNS(Rd,t,r):r==null||s&&!zh(r)?e.removeAttribute(t):e.setAttribute(t,s?"":yr(r)?String(r):r)}function Bd(e,t,r,i,n){if(t==="innerHTML"||t==="textContent"){r!=null&&(e[t]=t==="innerHTML"?Am(r):r);return}const s=e.tagName;if(t==="value"&&s!=="PROGRESS"&&!s.includes("-")){const o=s==="OPTION"?e.getAttribute("value")||"":e.value,u=r==null?e.type==="checkbox"?"on":"":String(r);(o!==u||!("_value"in e))&&(e.value=u),r==null&&e.removeAttribute(t),e._value=r;return}let a=!1;if(r===""||r==null){const o=typeof e[t];o==="boolean"?r=zh(r):r==null&&o==="string"?(r="",a=!0):o==="number"&&(r=0,a=!0)}try{e[t]=r}catch{}a&&e.removeAttribute(n||t)}function vi(e,t,r,i){e.addEventListener(t,r,i)}function v$(e,t,r,i){e.removeEventListener(t,r,i)}const Nd=Symbol("_vei");function $$(e,t,r,i,n=null){const s=e[Nd]||(e[Nd]={}),a=s[t];if(i&&a)a.value=i;else{const[o,u]=x$(t);if(i){const d=s[t]=k$(i,n);vi(e,o,d,u)}else a&&(v$(e,o,a,u),s[t]=void 0)}}const Dd=/(?:Once|Passive|Capture)$/;function x$(e){let t;if(Dd.test(e)){t={};let i;for(;i=e.match(Dd);)e=e.slice(0,e.length-i[0].length),t[i[0].toLowerCase()]=!0}return[e[2]===":"?e.slice(3):fi(e.slice(2)),t]}let ca=0;const S$=Promise.resolve(),T$=()=>ca||(S$.then(()=>ca=0),ca=Date.now());function k$(e,t){const r=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=r.attached)return;_r(I$(i,r.value),t,5,[i])};return r.value=e,r.attached=T$(),r}function I$(e,t){if(Te(t)){const r=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{r.call(e),e._stopped=!0},t.map(i=>n=>!n._stopped&&i&&i(n))}else return t}const Pd=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,E$=(e,t,r,i,n,s)=>{const a=n==="svg";t==="class"?m$(e,i,a):t==="style"?b$(e,r,i):Ss(t)?Wo(t)||$$(e,t,r,i,s):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):C$(e,t,i,a))?(Bd(e,t,i),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&Md(e,t,i,a,s,t!=="value")):e._isVueCE&&(z$(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!ut(i)))?Bd(e,tr(t),i,s,t):(t==="true-value"?e._trueValue=i:t==="false-value"&&(e._falseValue=i),Md(e,t,i,a))};function C$(e,t,r,i){if(i)return!!(t==="innerHTML"||t==="textContent"||t in e&&Pd(t)&&Oe(r));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const n=e.tagName;if(n==="IMG"||n==="VIDEO"||n==="CANVAS"||n==="SOURCE")return!1}return Pd(t)&&ut(r)?!1:t in e}function z$(e,t){const r=e._def.props;if(!r)return!1;const i=tr(t);return Array.isArray(r)?r.some(n=>tr(n)===i):Object.keys(r).some(n=>tr(n)===i)}const Ud=e=>{const t=e.props["onUpdate:modelValue"]||!1;return Te(t)?r=>ts(t,r):t};function A$(e){e.target.composing=!0}function Ld(e){const t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const pa=Symbol("_assign");function Wd(e,t,r){return t&&(e=e.trim()),r&&(e=Ho(e)),e}const O$={created(e,{modifiers:{lazy:t,trim:r,number:i}},n){e[pa]=Ud(n);const s=i||n.props&&n.props.type==="number";vi(e,t?"change":"input",a=>{a.target.composing||e[pa](Wd(e.value,r,s))}),(r||s)&&vi(e,"change",()=>{e.value=Wd(e.value,r,s)}),t||(vi(e,"compositionstart",A$),vi(e,"compositionend",Ld),vi(e,"change",Ld))},mounted(e,{value:t}){e.value=t??""},beforeUpdate(e,{value:t,oldValue:r,modifiers:{lazy:i,trim:n,number:s}},a){if(e[pa]=Ud(a),e.composing)return;const o=(s||e.type==="number")&&!/^0\d/.test(e.value)?Ho(e.value):e.value,u=t??"";o!==u&&(document.activeElement===e&&e.type!=="range"&&(i&&t===r||n&&e.value.trim()===u)||(e.value=u))}},R$=["ctrl","shift","alt","meta"],M$={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>R$.some(r=>e[`${r}Key`]&&!t.includes(r))},B$=(e,t)=>{if(!e)return e;const r=e._withMods||(e._withMods={}),i=t.join(".");return r[i]||(r[i]=((n,...s)=>{for(let a=0;a<t.length;a++){const o=M$[t[a]];if(o&&o(n,t))return}return e(n,...s)}))},N$=Ct({patchProp:E$},f$);let qd;function D$(){return qd||(qd=Gv(N$))}const P$=((...e)=>{const t=D$().createApp(...e),{mount:r}=t;return t.mount=i=>{const n=L$(i);if(!n)return;const s=t._component;!Oe(s)&&!s.render&&!s.template&&(s.template=n.innerHTML),n.nodeType===1&&(n.textContent="");const a=r(n,!1,U$(n));return n instanceof Element&&(n.removeAttribute("v-cloak"),n.setAttribute("data-v-app","")),a},t});function U$(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function L$(e){return ut(e)?document.querySelector(e):e}var ou=Object.defineProperty,W$=Object.getOwnPropertyDescriptor,q$=Object.getOwnPropertyNames,V$=Object.prototype.hasOwnProperty,H$=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),K=(e,t)=>()=>(e&&(t=e(e=0)),t),Oi=(e,t)=>{for(var r in t)ou(e,r,{get:t[r],enumerable:!0})},F$=(e,t,r,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of q$(t))!V$.call(e,n)&&n!==r&&ou(e,n,{get:()=>t[n],enumerable:!(i=W$(t,n))||i.enumerable});return e},$n=e=>F$(ou({},"__esModule",{value:!0}),e),Vi,Lr,$i,Vd,Rm,Mm=K(()=>{Vi=new Map,Lr=[],$i=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let i=Vi.get(e);if(i===void 0)Vi.set(e,{backend:t,priority:r});else{if(i.priority>r)return;if(i.priority===r&&i.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let n=Lr.indexOf(e);n!==-1&&Lr.splice(n,1);for(let s=0;s<Lr.length;s++)if(Vi.get(Lr[s]).priority<=r){Lr.splice(s,0,e);return}Lr.push(e)}return}throw new TypeError("not a valid backend")},Vd=async e=>{let t=Vi.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{return r||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(i){return r||(t.error=`${i}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},Rm=async e=>{let t=e.executionProviders||[],r=t.map(u=>typeof u=="string"?u:u.name),i=r.length===0?Lr:r,n,s=[],a=new Set;for(let u of i){let d=await Vd(u);typeof d=="string"?s.push({name:u,err:d}):(n||(n=d),n===d&&a.add(u))}if(!n)throw new Error(`no available backend found. ERR: ${s.map(u=>`[${u.name}] ${u.err}`).join(", ")}`);for(let{name:u,err:d}of s)r.includes(u)&&console.warn(`removing requested execution provider "${u}" from session options because it is not available: ${d}`);let o=t.filter(u=>a.has(typeof u=="string"?u:u.name));return[n,new Proxy(e,{get:(u,d)=>d==="executionProviders"?o:Reflect.get(u,d)})]}}),G$=K(()=>{Mm()}),Bm,j$=K(()=>{Bm="1.24.3"}),fa,gt,Nm=K(()=>{j$(),fa="warning",gt={wasm:{},webgl:{},webgpu:{},versions:{common:Bm},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);fa=e}},get logLevel(){return fa}},Object.defineProperty(gt,"logLevel",{enumerable:!0})}),Ge,K$=K(()=>{Nm(),Ge=gt}),Dm,Pm,Y$=K(()=>{Dm=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let i=r.getContext("2d");if(i!=null){let n,s;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(n=e.dims[2],s=e.dims[3]):(n=e.dims[3],s=e.dims[2]);let a=t?.format!==void 0?t.format:"RGB",o=t?.norm,u,d;o===void 0||o.mean===void 0?u=[255,255,255,255]:typeof o.mean=="number"?u=[o.mean,o.mean,o.mean,o.mean]:(u=[o.mean[0],o.mean[1],o.mean[2],0],o.mean[3]!==void 0&&(u[3]=o.mean[3])),o===void 0||o.bias===void 0?d=[0,0,0,0]:typeof o.bias=="number"?d=[o.bias,o.bias,o.bias,o.bias]:(d=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(d[3]=o.bias[3]));let p=s*n,f=0,m=p,y=p*2,_=-1;a==="RGBA"?(f=0,m=p,y=p*2,_=p*3):a==="RGB"?(f=0,m=p,y=p*2):a==="RBG"&&(f=0,y=p,m=p*2);for(let w=0;w<s;w++)for(let T=0;T<n;T++){let v=(e.data[f++]-d[0])*u[0],b=(e.data[m++]-d[1])*u[1],k=(e.data[y++]-d[2])*u[2],S=_===-1?255:(e.data[_++]-d[3])*u[3];i.fillStyle="rgba("+v+","+b+","+k+","+S+")",i.fillRect(T,w,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},Pm=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),i;if(r!=null){let n,s,a;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(n=e.dims[2],s=e.dims[1],a=e.dims[3]):(n=e.dims[3],s=e.dims[2],a=e.dims[1]);let o=t!==void 0&&t.format!==void 0?t.format:"RGB",u=t?.norm,d,p;u===void 0||u.mean===void 0?d=[255,255,255,255]:typeof u.mean=="number"?d=[u.mean,u.mean,u.mean,u.mean]:(d=[u.mean[0],u.mean[1],u.mean[2],255],u.mean[3]!==void 0&&(d[3]=u.mean[3])),u===void 0||u.bias===void 0?p=[0,0,0,0]:typeof u.bias=="number"?p=[u.bias,u.bias,u.bias,u.bias]:(p=[u.bias[0],u.bias[1],u.bias[2],0],u.bias[3]!==void 0&&(p[3]=u.bias[3]));let f=s*n;if(t!==void 0&&(t.format!==void 0&&a===4&&t.format!=="RGBA"||a===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let m=4,y=0,_=1,w=2,T=3,v=0,b=f,k=f*2,S=-1;o==="RGBA"?(v=0,b=f,k=f*2,S=f*3):o==="RGB"?(v=0,b=f,k=f*2):o==="RBG"&&(v=0,k=f,b=f*2),i=r.createImageData(n,s);for(let I=0;I<s*n;y+=m,_+=m,w+=m,T+=m,I++)i.data[y]=(e.data[v++]-p[0])*d[0],i.data[_]=(e.data[b++]-p[1])*d[1],i.data[w]=(e.data[k++]-p[2])*d[2],i.data[T]=S===-1?255:(e.data[S++]-p[3])*d[3]}else throw new Error("Can not access image data");return i}}),qn,Um,Lm,Wm,qm,Vm,Q$=K(()=>{uu(),qn=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:i}=t,n=t.norm??{mean:255,bias:0},s,a;typeof n.mean=="number"?s=[n.mean,n.mean,n.mean,n.mean]:s=[n.mean[0],n.mean[1],n.mean[2],n.mean[3]??255],typeof n.bias=="number"?a=[n.bias,n.bias,n.bias,n.bias]:a=[n.bias[0],n.bias[1],n.bias[2],n.bias[3]??0];let o=t.format!==void 0?t.format:"RGBA",u=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",d=r*i,p=u==="RGBA"?new Float32Array(d*4):new Float32Array(d*3),f=4,m=0,y=1,_=2,w=3,T=0,v=d,b=d*2,k=-1;o==="RGB"&&(f=3,m=0,y=1,_=2,w=-1),u==="RGBA"?k=d*3:u==="RBG"?(T=0,b=d,v=d*2):u==="BGR"&&(b=0,v=d,T=d*2);for(let S=0;S<d;S++,m+=f,_+=f,y+=f,w+=f)p[T++]=(e[m]+a[0])/s[0],p[v++]=(e[y]+a[1])/s[1],p[b++]=(e[_]+a[2])/s[2],k!==-1&&w!==-1&&(p[k++]=(e[w]+a[3])/s[3]);return u==="RGBA"?new Dt("float32",p,[1,4,r,i]):new Dt("float32",p,[1,3,r,i])},Um=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,i=typeof ImageData<"u"&&e instanceof ImageData,n=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,s=typeof e=="string",a,o=t??{},u=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},d=p=>typeof HTMLCanvasElement<"u"&&p instanceof HTMLCanvasElement||p instanceof OffscreenCanvas?p.getContext("2d"):null;if(r){let p=u();p.width=e.width,p.height=e.height;let f=d(p);if(f!=null){let m=e.height,y=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(m=t.resizedHeight,y=t.resizedWidth),t!==void 0){if(o=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");o.tensorFormat="RGBA",o.height=m,o.width=y}else o.tensorFormat="RGBA",o.height=m,o.width=y;f.drawImage(e,0,0),a=f.getImageData(0,0,y,m).data}else throw new Error("Can not access image data")}else if(i){let p,f;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(p=t.resizedHeight,f=t.resizedWidth):(p=e.height,f=e.width),t!==void 0&&(o=t),o.format="RGBA",o.height=p,o.width=f,t!==void 0){let m=u();m.width=f,m.height=p;let y=d(m);if(y!=null)y.putImageData(e,0,0),a=y.getImageData(0,0,f,p).data;else throw new Error("Can not access image data")}else a=e.data}else if(n){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let p=u();p.width=e.width,p.height=e.height;let f=d(p);if(f!=null){let m=e.height,y=e.width;return f.drawImage(e,0,0,y,m),a=f.getImageData(0,0,y,m).data,o.height=m,o.width=y,qn(a,o)}else throw new Error("Can not access image data")}else{if(s)return new Promise((p,f)=>{let m=u(),y=d(m);if(!e||!y)return f();let _=new Image;_.crossOrigin="Anonymous",_.src=e,_.onload=()=>{m.width=_.width,m.height=_.height,y.drawImage(_,0,0,m.width,m.height);let w=y.getImageData(0,0,m.width,m.height);o.height=m.height,o.width=m.width,p(qn(w.data,o))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(a!==void 0)return qn(a,o);throw new Error("Input data provided is not supported - aborted tensor creation")},Lm=(e,t)=>{let{width:r,height:i,download:n,dispose:s}=t,a=[1,i,r,4];return new Dt({location:"texture",type:"float32",texture:e,dims:a,download:n,dispose:s})},Wm=(e,t)=>{let{dataType:r,dims:i,download:n,dispose:s}=t;return new Dt({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:i,download:n,dispose:s})},qm=(e,t)=>{let{dataType:r,dims:i,download:n,dispose:s}=t;return new Dt({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:i,download:n,dispose:s})},Vm=(e,t,r)=>new Dt({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),ii,rn,ha,Hm,Z$=K(()=>{ii=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),rn=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),ha=!1,Hm=()=>{if(!ha){ha=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,i=typeof r<"u"&&r.from;e&&(ii.set("int64",BigInt64Array),rn.set(BigInt64Array,"int64")),t&&(ii.set("uint64",BigUint64Array),rn.set(BigUint64Array,"uint64")),i?(ii.set("float16",r),rn.set(r,"float16")):ii.set("float16",Uint16Array)}}}),Fm,Gm,X$=K(()=>{uu(),Fm=e=>{let t=1;for(let r=0;r<e.length;r++){let i=e[r];if(typeof i!="number"||!Number.isSafeInteger(i))throw new TypeError(`dims[${r}] must be an integer, got: ${i}`);if(i<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${i}`);t*=i}return t},Gm=(e,t)=>{switch(e.location){case"cpu":return new Dt(e.type,e.data,t);case"cpu-pinned":return new Dt({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new Dt({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new Dt({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new Dt({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),Dt,uu=K(()=>{Y$(),Q$(),Z$(),X$(),Dt=class{constructor(e,t,r){Hm();let i,n;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,i=e.type,n=e.dims,e.location){case"cpu-pinned":{let a=ii.get(i);if(!a)throw new TypeError(`unsupported type "${i}" to create tensor from pinned buffer`);if(!(e.data instanceof a))throw new TypeError(`buffer should be of type ${a.name}`);this.cpuData=e.data;break}case"texture":{if(i!=="float32")throw new TypeError(`unsupported type "${i}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint64"&&i!=="int8"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let a,o;if(typeof e=="string")if(i=e,o=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");a=t}else{let u=ii.get(e);if(u===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&u===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${u.name} as data.`);e==="uint64"||e==="int64"?a=u.from(t,BigInt):a=u.from(t)}else if(t instanceof u)a=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")a=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&u!==Uint16Array)a=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${i} tensor's data must be type of ${u}`)}else if(o=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let u=typeof e[0];if(u==="string")i="string",a=e;else if(u==="boolean")i="bool",a=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${u}.`)}else if(e instanceof Uint8ClampedArray)i="uint8",a=Uint8Array.from(e);else{let u=rn.get(e.constructor);if(u===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);i=u,a=e}if(o===void 0)o=[a.length];else if(!Array.isArray(o))throw new TypeError("A tensor's dims must be a number array");n=o,this.cpuData=a,this.dataLocation="cpu"}let s=Fm(n);if(this.cpuData&&s!==this.cpuData.length&&!((i==="uint4"||i==="int4")&&Math.ceil(s/2)===this.cpuData.length))throw new Error(`Tensor's size(${s}) does not match data length(${this.cpuData.length}).`);this.type=i,this.dims=n,this.size=s}static async fromImage(e,t){return Um(e,t)}static fromTexture(e,t){return Lm(e,t)}static fromGpuBuffer(e,t){return Wm(e,t)}static fromMLTensor(e,t){return qm(e,t)}static fromPinnedBuffer(e,t,r){return Vm(e,t,r)}toDataURL(e){return Dm(this,e)}toImageData(e){return Pm(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return Gm(this,e)}}}),er,jm=K(()=>{uu(),er=Dt}),gs,ma,br,ir,ui,li,Km=K(()=>{Nm(),gs=(e,t)=>{(typeof gt.trace>"u"?!gt.wasm.trace:!gt.trace)||console.timeStamp(`${e}::ORT::${t}`)},ma=(e,t)=>{let r=new Error().stack?.split(/\r\n|\r|\n/g)||[],i=!1;for(let n=0;n<r.length;n++){if(i&&!r[n].includes("TRACE_FUNC")){let s=`FUNC_${e}::${r[n].trim().split(" ")[1]}`;t&&(s+=`::${t}`),gs("CPU",s);return}r[n].includes("TRACE_FUNC")&&(i=!0)}},br=e=>{(typeof gt.trace>"u"?!gt.wasm.trace:!gt.trace)||ma("BEGIN",e)},ir=e=>{(typeof gt.trace>"u"?!gt.wasm.trace:!gt.trace)||ma("END",e)},ui=e=>{(typeof gt.trace>"u"?!gt.wasm.trace:!gt.trace)||console.time(`ORT::${e}`)},li=e=>{(typeof gt.trace>"u"?!gt.wasm.trace:!gt.trace)||console.timeEnd(`ORT::${e}`)}}),Ym,J$=K(()=>{Mm(),jm(),Km(),Ym=class Qm{constructor(t){this.handler=t}async run(t,r,i){br(),ui("InferenceSession.run");let n={},s={};if(typeof t!="object"||t===null||t instanceof er||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let a=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof er)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");a=!1;for(let d of r){if(typeof d!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(d)===-1)throw new RangeError(`'fetches' contains invalid output name: ${d}.`);n[d]=null}if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else{let d=!1,p=Object.getOwnPropertyNames(r);for(let f of this.outputNames)if(p.indexOf(f)!==-1){let m=r[f];(m===null||m instanceof er)&&(d=!0,a=!1,n[f]=m)}if(d){if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else s=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let d of this.inputNames)if(typeof t[d]>"u")throw new Error(`input '${d}' is missing in 'feeds'.`);if(a)for(let d of this.outputNames)n[d]=null;let o=await this.handler.run(t,n,s),u={};for(let d in o)if(Object.hasOwnProperty.call(o,d)){let p=o[d];p instanceof er?u[d]=p:u[d]=new er(p.type,p.data,p.dims)}return li("InferenceSession.run"),ir(),u}async release(){return this.handler.dispose()}static async create(t,r,i,n){br(),ui("InferenceSession.create");let s,a={};if(typeof t=="string"){if(s=t,typeof r=="object"&&r!==null)a=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(s=t,typeof r=="object"&&r!==null)a=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let p=t,f=0,m=t.byteLength;if(typeof r=="object"&&r!==null)a=r;else if(typeof r=="number"){if(f=r,!Number.isSafeInteger(f))throw new RangeError("'byteOffset' must be an integer.");if(f<0||f>=p.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${p.byteLength}).`);if(m=t.byteLength-f,typeof i=="number"){if(m=i,!Number.isSafeInteger(m))throw new RangeError("'byteLength' must be an integer.");if(m<=0||f+m>p.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${p.byteLength-f}].`);if(typeof n=="object"&&n!==null)a=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(typeof i<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");s=new Uint8Array(p,f,m)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[o,u]=await Rm(a),d=await o.createInferenceSessionHandler(s,u);return li("InferenceSession.create"),ir(),new Qm(d)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),lu,e1=K(()=>{J$(),lu=Ym}),t1=K(()=>{}),r1=K(()=>{}),i1=K(()=>{}),n1=K(()=>{}),s1={};Oi(s1,{InferenceSession:()=>lu,TRACE:()=>gs,TRACE_EVENT_BEGIN:()=>ui,TRACE_EVENT_END:()=>li,TRACE_FUNC_BEGIN:()=>br,TRACE_FUNC_END:()=>ir,Tensor:()=>er,env:()=>Ge,registerBackend:()=>$i});var Ft=K(()=>{G$(),K$(),e1(),jm(),t1(),r1(),Km(),i1(),n1()}),du=K(()=>{}),Zm={};Oi(Zm,{default:()=>Xm});var ga,ya,Xm,a1=K(()=>{i_(),hi(),cu(),ga="ort-wasm-proxy-worker",ya=globalThis.self?.name===ga,ya&&(self.onmessage=e=>{let{type:t,in:r}=e.data;try{switch(t){case"init-wasm":pu(r.wasm).then(()=>{Cu(r).then(()=>{postMessage({type:t})},i=>{postMessage({type:t,err:i})})},i=>{postMessage({type:t,err:i})});break;case"init-ep":{let{epName:i,env:n}=r;zu(n,i).then(()=>{postMessage({type:t})},s=>{postMessage({type:t,err:s})});break}case"copy-from":{let{buffer:i}=r,n=xs(i);postMessage({type:t,out:n});break}case"create":{let{model:i,options:n}=r;Au(i,n).then(s=>{postMessage({type:t,out:s})},s=>{postMessage({type:t,err:s})});break}case"release":Ou(r),postMessage({type:t});break;case"run":{let{sessionId:i,inputIndices:n,inputs:s,outputIndices:a,options:o}=r;Ru(i,n,s,a,new Array(a.length).fill(null),o).then(u=>{u.some(d=>d[3]!=="cpu")?postMessage({type:t,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:t,out:u},Bu([...s,...u]))},u=>{postMessage({type:t,err:u})});break}case"end-profiling":Mu(r),postMessage({type:t});break;default:}}catch(i){postMessage({type:t,err:i})}}),Xm=ya?null:e=>new Worker(e??Nt,{type:"module",name:ga})}),Jm={};Oi(Jm,{default:()=>eg});async function Hd(e={}){var t=e,r=!!globalThis.window,i=!!globalThis.WorkerGlobalScope,n=i&&self.name?.startsWith("em-pthread");t.mountExternalData=(l,c)=>{l.startsWith("./")&&(l=l.substring(2)),(t.Zc||(t.Zc=new Map)).set(l,c)},t.unmountExternalData=()=>{delete t.Zc},globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,ae:!0}).buffer.constructor;let s=l=>async(...c)=>{try{if(t.$c)throw Error("Session already started");let g=t.$c={Nd:c[0],errors:[]},h=await l(...c);if(t.$c!==g)throw Error("Session mismatch");t.gd?.flush();let x=g.errors;if(0<x.length){let E=await Promise.all(x);if(E=E.filter(R=>R),0<E.length)throw Error(E.join(`
`))}return h}finally{t.$c=null}};t.jsepInit=(l,c)=>{if(l==="webgpu"){[t.gd,t.Dd,t.Hd,t.jd,t.Gd,t.ac,t.Id,t.Kd,t.Ed,t.Fd,t.Jd]=c;let g=t.gd;t.jsepRegisterBuffer=(h,x,E,R)=>g.registerBuffer(h,x,E,R),t.jsepGetBuffer=h=>g.getBuffer(h),t.jsepCreateDownloader=(h,x,E)=>g.createDownloader(h,x,E),t.jsepOnCreateSession=h=>{g.onCreateSession(h)},t.jsepOnReleaseSession=h=>{g.onReleaseSession(h)},t.jsepOnRunStart=h=>g.onRunStart(h),t.Ld=(h,x)=>{g.upload(h,x)}}else if(l==="webnn"){let g=c[0];[t.Zd,t.vd,t.webnnEnsureTensor,t.xd,t.webnnDownloadTensor,t.Yd,t.webnnEnableTraceEvent]=c.slice(1),t.webnnReleaseTensorId=t.vd,t.webnnUploadTensor=t.xd,t.webnnRegisterMLContext=t.Yd,t.webnnOnRunStart=h=>g.onRunStart(h),t.webnnOnRunEnd=g.onRunEnd.bind(g),t.webnnOnReleaseSession=h=>{g.onReleaseSession(h)},t.webnnCreateMLTensorDownloader=(h,x)=>g.createMLTensorDownloader(h,x),t.webnnRegisterMLTensor=(h,x,E,R)=>g.registerMLTensor(h,x,E,R),t.webnnCreateMLContext=h=>g.createMLContext(h),t.webnnRegisterMLConstant=(h,x,E,R,U,ee)=>g.registerMLConstant(h,x,E,R,U,t.Zc,ee),t.webnnRegisterGraphInput=g.registerGraphInput.bind(g),t.webnnIsGraphInput=g.isGraphInput.bind(g),t.webnnRegisterGraphOutput=g.registerGraphOutput.bind(g),t.webnnIsGraphOutput=g.isGraphOutput.bind(g),t.webnnCreateTemporaryTensor=g.createTemporaryTensor.bind(g),t.webnnIsGraphInputOutputTypeSupported=g.isGraphInputOutputTypeSupported.bind(g)}};let a=()=>{let l=c=>(...g)=>{let h=or;return g=c(...g),or!=h?new Promise((x,E)=>{qs={resolve:x,reject:E}}):g};(()=>{for(let c of["_OrtAppendExecutionProvider","_OrtCreateSession","_OrtRun","_OrtRunWithBinding","_OrtBindInput"])t[c]=l(t[c])})(),s!==void 0&&(t._OrtRun=s(t._OrtRun),t._OrtRunWithBinding=s(t._OrtRunWithBinding)),a=void 0};t.asyncInit=()=>{a?.()};var o,u,d=(l,c)=>{throw c},p=import.meta.url,f="";if(r||i){try{f=new URL(".",p).href}catch{}i&&(u=l=>{var c=new XMLHttpRequest;return c.open("GET",l,!1),c.responseType="arraybuffer",c.send(null),new Uint8Array(c.response)}),o=async l=>{if(O(l))return new Promise((g,h)=>{var x=new XMLHttpRequest;x.open("GET",l,!0),x.responseType="arraybuffer",x.onload=()=>{x.status==200||x.status==0&&x.response?g(x.response):h(x.status)},x.onerror=h,x.send(null)});var c=await fetch(l,{credentials:"same-origin"});if(c.ok)return c.arrayBuffer();throw Error(c.status+" : "+c.url)}}var m,y,_,w,T,v,b=console.log.bind(console),k=console.error.bind(console),S=b,I=k,z=!1,O=l=>l.startsWith("file://");function $(){Se.buffer!=V.buffer&&Z()}if(n){let l=function(c){try{var g=c.data,h=g.Uc;if(h==="load"){let x=[];self.onmessage=E=>x.push(E),v=()=>{postMessage({Uc:"loaded"});for(let E of x)l(E);self.onmessage=l};for(let E of g.Ad)t[E]&&!t[E].proxy||(t[E]=(...R)=>{postMessage({Uc:"callHandler",zd:E,args:R})},E=="print"&&(S=t[E]),E=="printErr"&&(I=t[E]));Se=g.Vd,Z(),y=g.Wd,st(),Dn()}else if(h==="run"){(function(x){var E=($(),q)[x+52>>>2>>>0];x=($(),q)[x+56>>>2>>>0],gl(E,E-x),Ce(E)})(g.Tc),js(g.Tc,0,0,1,0,0),ae(),Us(g.Tc),L||(dl(),L=!0);try{qe(g.Pd,g.dd)}catch(x){if(x!="unwind")throw x}}else g.target!=="setimmediate"&&(h==="checkMailbox"?L&&zn():h&&(I(`worker: received unknown command ${h}`),I(g)))}catch(x){throw cl(),x}};var L=!1;self.onunhandledrejection=c=>{throw c.reason||c},self.onmessage=l}var V,le,ne,ue,B,q,Q,te,X,de,Ie,P=!1;function Z(){var l=Se.buffer;t.HEAP8=V=new Int8Array(l),ne=new Int16Array(l),t.HEAPU8=le=new Uint8Array(l),ue=new Uint16Array(l),t.HEAP32=B=new Int32Array(l),t.HEAPU32=q=new Uint32Array(l),Q=new Float32Array(l),te=new Float64Array(l),X=new BigInt64Array(l),de=new BigUint64Array(l)}function ye(){P=!0,n?v():$r.tb()}function xe(l){throw I(l="Aborted("+l+")"),z=!0,l=new WebAssembly.RuntimeError(l+". Build with -sASSERTIONS for more info."),T?.(l),l}function lt(){return{a:{ma:Eb,hb:Ib,g:dt,J:_t,f:Ee,o:me,h:Me,ha:ze,b:rt,T:at,Ia:wt,n:vt,_:Nr,Ya:gi,Ea:Ri,Ga:Mi,Za:Ms,Wa:In,Pa:jr,Va:Bi,ka:Ni,Fa:Nu,Ca:Du,Xa:Pu,Da:Uu,cb:m_,ea:g_,xa:y_,va:b_,da:v_,O:$_,H:x_,wa:S_,Z:A_,ya:O_,Sa:R_,Aa:B_,Ja:N_,ta:D_,fa:P_,Ra:Us,$a:U_,R:V_,s:K_,c:Ds,ib:Y_,y:Q_,M:Z_,D:X_,m:J_,t:ju,jb:eb,I:tb,S:rb,j:ib,v:nb,r:sb,l:ab,Ma:ob,Na:ub,Oa:lb,Ka:Zu,La:Xu,ua:Ju,eb:cb,bb:fb,u:hb,aa:mb,ga:gb,ab:pb,V:yb,_a:_b,Ba:bb,F:db,U:wb,la:Bn,za:$b,gb:vb,fb:xb,Ta:il,Ua:nl,Ha:G,$:sl,ja:al,Qa:ol,ia:ul,lb:cw,na:nw,mb:dw,oa:iw,G:Kb,d:Ob,q:zb,w:Cb,B:qb,pb:ew,K:Fb,x:Mb,pa:tw,X:sw,ba:Jb,nb:lw,ob:uw,ra:Yb,qa:Xb,qb:Qb,N:Gb,Y:rw,e:Rb,A:Bb,k:Ab,kb:pw,p:Db,z:Pb,C:Nb,E:Ub,L:Vb,rb:jb,Q:aw,ca:Hb,W:ow,sb:Wb,sa:Lb,P:Zb,i:Tb,a:Se,db:j}}}async function st(){function l(h,x){var E=$r=h.exports;h={};for(let[R,U]of Object.entries(E))typeof U=="function"?(E=L_(U),h[R]=E):h[R]=U;return $r=h,$r=(function(){var R=$r,U=oe=>ke=>oe(ke)>>>0,ee=oe=>()=>oe()>>>0;return(R=Object.assign({},R)).ub=U(R.ub),R.Yb=ee(R.Yb),R._b=U(R._b),R.mc=U(R.mc),R.nc=ee(R.nc),R.rc=U(R.rc),R})(),J.push($r.$b),ll=(h=$r).ub,dl=h.vb,t._OrtInit=h.wb,t._OrtGetLastError=h.xb,t._OrtCreateSessionOptions=h.yb,t._OrtAppendExecutionProvider=h.zb,t._OrtAddFreeDimensionOverride=h.Ab,t._OrtAddSessionConfigEntry=h.Bb,t._OrtReleaseSessionOptions=h.Cb,t._OrtCreateSession=h.Db,t._OrtReleaseSession=h.Eb,t._OrtGetInputOutputCount=h.Fb,t._OrtGetInputOutputMetadata=h.Gb,t._OrtFree=h.Hb,t._OrtCreateTensor=h.Ib,t._OrtGetTensorData=h.Jb,t._OrtReleaseTensor=h.Kb,t._OrtCreateRunOptions=h.Lb,t._OrtAddRunConfigEntry=h.Mb,t._OrtReleaseRunOptions=h.Nb,t._OrtCreateBinding=h.Ob,t._OrtBindInput=h.Pb,t._OrtBindOutput=h.Qb,t._OrtClearBoundOutputs=h.Rb,t._OrtReleaseBinding=h.Sb,t._OrtRunWithBinding=h.Tb,t._OrtRun=h.Ub,t._OrtEndProfiling=h.Vb,t._JsepOutput=h.Wb,t._JsepGetNodeName=h.Xb,Nn=h.Yb,ur=t._free=h.Zb,Pi=t._malloc=h._b,js=h.bc,cl=h.cc,pl=h.dc,fl=h.ec,Ks=h.fc,hl=h.gc,ml=h.hc,Re=h.ic,Ui=h.jc,gl=h.kc,Ce=h.lc,Ys=h.mc,Ae=h.nc,yl=h.oc,Qs=h.pc,_l=h.qc,bl=h.rc,wl=h.sc,Zs=h.tc,vl=h.uc,$l=h.vc,xl=h.wc,Sl=h.xc,Tl=h.yc,kl=h.zc,Il=h.Ac,El=h.Bc,Cl=h.Cc,zl=h.Dc,Al=h.Ec,Ol=h.Fc,Rl=h.Gc,Ml=h.Hc,Bl=h.Ic,Nl=h.Jc,Dl=h.Kc,Pl=h.Lc,Ul=h.Mc,Ll=h.Nc,Wl=h.Oc,ql=h.Pc,Vl=h.Rc,Hl=h.Sc,Fl=h.bd,Gl=h.cd,jl=h.hd,Kl=h.kd,Yl=h.ld,Ql=h.md,Zl=h.nd,Xl=h.od,Jl=h.pd,ed=h.qd,td=h.rd,rd=h.wd,id=h.Rd,nd=h.Sd,sd=h.Td,ad=h.Ud,y=x,$r}var c,g=lt();return t.instantiateWasm?new Promise(h=>{t.instantiateWasm(g,(x,E)=>{h(l(x,E))})}):n?l(new WebAssembly.Instance(y,lt()),y):(Ie??=t.locateFile?t.locateFile?t.locateFile("ort-wasm-simd-threaded.jsep.wasm",f):f+"ort-wasm-simd-threaded.jsep.wasm":new URL("/Object-detection-YOLO-web-version1/assets/ort-wasm-simd-threaded.jsep-C887KxcQ.wasm",import.meta.url).href,c=await(async function(h){var x=Ie;if(!m&&!O(x))try{var E=fetch(x,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(E,h)}catch(R){I(`wasm streaming compile failed: ${R}`),I("falling back to ArrayBuffer instantiation")}return(async function(R,U){try{var ee=await(async function(oe){if(!m)try{var ke=await o(oe);return new Uint8Array(ke)}catch{}if(oe==Ie&&m)oe=new Uint8Array(m);else{if(!u)throw"both async and sync fetching of the wasm failed";oe=u(oe)}return oe})(R);return await WebAssembly.instantiate(ee,U)}catch(oe){I(`failed to asynchronously prepare wasm: ${oe}`),xe(oe)}})(x,h)})(g),l(c.instance,c.module))}class ct{name="ExitStatus";constructor(c){this.message=`Program terminated with exit(${c})`,this.status=c}}var bt=l=>{l.terminate(),l.onmessage=()=>{}},Ye=[],Pe=0,pt=null,C=l=>{ie.length==0&&(we(),ge(ie[0]));var c=ie.pop();if(!c)return 6;re.push(c),F[l.Tc]=c,c.Tc=l.Tc;var g={Uc:"run",Pd:l.Od,dd:l.dd,Tc:l.Tc};return c.postMessage(g,l.ud),0},A=0,M=(l,c,...g)=>{var h,x=16*g.length,E=Ae(),R=Ys(x),U=R>>>3;for(h of g)typeof h=="bigint"?(($(),X)[U++>>>0]=1n,($(),X)[U++>>>0]=h):(($(),X)[U++>>>0]=0n,($(),te)[U++>>>0]=h);return l=pl(l,0,x,R,c),Ce(E),l};function j(l){if(n)return M(0,1,l);if(_=l,!(0<A)){for(var c of re)bt(c);for(c of ie)bt(c);ie=[],re=[],F={},z=!0}d(0,new ct(l))}function H(l){if(n)return M(1,0,l);G(l)}var G=l=>{if(_=l,n)throw H(l),"unwind";j(l)},ie=[],re=[],J=[],F={},_e=l=>{var c=l.Tc;delete F[c],ie.push(l),re.splice(re.indexOf(l),1),l.Tc=0,fl(c)};function ae(){J.forEach(l=>l())}var ge=l=>new Promise(c=>{l.onmessage=x=>{var E=x.data;if(x=E.Uc,E.ad&&E.ad!=Nn()){var R=F[E.ad];R?R.postMessage(E,E.ud):I(`Internal error! Worker sent a message "${x}" to target pthread ${E.ad}, but that thread no longer exists!`)}else x==="checkMailbox"?zn():x==="spawnThread"?C(E):x==="cleanupThread"?Cn(()=>{_e(F[E.Qd])}):x==="loaded"?(l.loaded=!0,c(l)):E.target==="setimmediate"?l.postMessage(E):x==="uncaughtException"?l.onerror(E.error):x==="callHandler"?t[E.zd](...E.args):x&&I(`worker sent an unknown command ${x}`)},l.onerror=x=>{throw I(`worker sent an error! ${x.filename}:${x.lineno}: ${x.message}`),x};var g,h=[];for(g of[])t.propertyIsEnumerable(g)&&h.push(g);l.postMessage({Uc:"load",Ad:h,Vd:Se,Wd:y})});function we(){var l=new Worker((()=>{let c=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new c("ort.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});ie.push(l)}var Se,qe=(l,c)=>{A=0,l=Zs(l,c),0<A?_=l:Ks(l)},Be=[],tt=0;function dt(l){var c=new D(l>>>=0);return($(),V)[c.Vc+12>>>0]==0&&(sr(c,!0),tt--),Y(c,!1),Be.push(c),bl(l)}var ft=0,_t=()=>{Re(0,0);var l=Be.pop();yl(l.ed),ft=0};function sr(l,c){c=c?1:0,($(),V)[l.Vc+12>>>0]=c}function Y(l,c){c=c?1:0,($(),V)[l.Vc+13>>>0]=c}class D{constructor(c){this.ed=c,this.Vc=c-24}}var pe=l=>{var c=ft;if(!c)return Ui(0),0;var g=new D(c);($(),q)[g.Vc+16>>>2>>>0]=c;var h=($(),q)[g.Vc+4>>>2>>>0];if(!h)return Ui(0),c;for(var x of l){if(x===0||x===h)break;if(_l(x,h,g.Vc+16))return Ui(x),c}return Ui(h),c};function Ee(){return pe([])}function me(l){return pe([l>>>0])}function Me(l,c,g,h){return pe([l>>>0,c>>>0,g>>>0,h>>>0])}var ze=()=>{var l=Be.pop();l||xe("no exception to throw");var c=l.ed;throw($(),V)[l.Vc+13>>>0]==0&&(Be.push(l),Y(l,!0),sr(l,!1),tt++),Qs(c),ft=c};function rt(l,c,g){var h=new D(l>>>=0);throw c>>>=0,g>>>=0,($(),q)[h.Vc+16>>>2>>>0]=0,($(),q)[h.Vc+4>>>2>>>0]=c,($(),q)[h.Vc+8>>>2>>>0]=g,Qs(l),tt++,ft=l}var at=()=>tt;function zt(l,c,g,h){return n?M(2,1,l,c,g,h):wt(l,c,g,h)}function wt(l,c,g,h){if(l>>>=0,c>>>=0,g>>>=0,h>>>=0,!globalThis.SharedArrayBuffer)return 6;var x=[];return n&&x.length===0?zt(l,c,g,h):(l={Od:g,Tc:l,dd:h,ud:x},n?(l.Uc="spawnThread",postMessage(l,x),0):C(l))}function vt(l){throw ft||=l>>>0,ft}var ot=globalThis.TextDecoder&&new TextDecoder,$t=(l,c,g,h)=>{if(g=c+g,h)return g;for(;l[c]&&!(c>=g);)++c;return c},wr=(l,c=0,g,h)=>{if(16<(g=$t(l,c>>>=0,g,h))-c&&l.buffer&&ot)return ot.decode(l.buffer instanceof ArrayBuffer?l.subarray(c,g):l.slice(c,g));for(h="";c<g;){var x=l[c++];if(128&x){var E=63&l[c++];if((224&x)==192)h+=String.fromCharCode((31&x)<<6|E);else{var R=63&l[c++];65536>(x=(240&x)==224?(15&x)<<12|E<<6|R:(7&x)<<18|E<<12|R<<6|63&l[c++])?h+=String.fromCharCode(x):(x-=65536,h+=String.fromCharCode(55296|x>>10,56320|1023&x))}}else h+=String.fromCharCode(x)}return h},Qe=(l,c,g)=>(l>>>=0)?wr(($(),le),l,c,g):"";function Nr(l,c,g){return n?M(3,1,l,c,g):0}function gi(l,c){if(n)return M(4,1,l,c)}function Ri(l,c){if(n)return M(5,1,l,c)}function Mi(l,c,g){if(n)return M(6,1,l,c,g)}function Ms(l,c,g){return n?M(7,1,l,c,g):0}function In(l,c){if(n)return M(8,1,l,c)}function jr(l,c,g){if(n)return M(9,1,l,c,g)}function Bi(l,c,g,h){if(n)return M(10,1,l,c,g,h)}function Ni(l,c,g,h){if(n)return M(11,1,l,c,g,h)}function Nu(l,c,g,h){if(n)return M(12,1,l,c,g,h)}function Du(l){if(n)return M(13,1,l)}function Pu(l,c){if(n)return M(14,1,l,c)}function Uu(l,c,g){if(n)return M(15,1,l,c,g)}var m_=()=>xe(""),ar=l=>{l>>>=0;for(var c="";;){var g=($(),le)[l++>>>0];if(!g)return c;c+=String.fromCharCode(g)}},Bs={},Ns={},yi=class extends Error{constructor(l){super(l),this.name="BindingError"}};function vr(l,c,g={}){return(function(h,x,E={}){var R=x.name;if(!h)throw new yi(`type "${R}" must have a positive integer typeid pointer`);if(Ns.hasOwnProperty(h)){if(E.Bd)return;throw new yi(`Cannot register type '${R}' twice`)}Ns[h]=x,Bs.hasOwnProperty(h)&&(x=Bs[h],delete Bs[h],x.forEach(U=>U()))})(l,c,g)}var Lu=(l,c,g)=>{switch(c){case 1:return g?h=>($(),V)[h>>>0]:h=>($(),le)[h>>>0];case 2:return g?h=>($(),ne)[h>>>1>>>0]:h=>($(),ue)[h>>>1>>>0];case 4:return g?h=>($(),B)[h>>>2>>>0]:h=>($(),q)[h>>>2>>>0];case 8:return g?h=>($(),X)[h>>>3>>>0]:h=>($(),de)[h>>>3>>>0];default:throw new TypeError(`invalid integer width (${c}): ${l}`)}};function g_(l,c,g,h,x){l>>>=0,g>>>=0,c=ar(c>>>0);let E=R=>R;if(h=h===0n){let R=8*g;E=U=>BigInt.asUintN(R,U),x=E(x)}vr(l,{name:c,Qc:E,Xc:(R,U)=>(typeof U=="number"&&(U=BigInt(U)),U),Wc:Lu(c,g,!h),Yc:null})}function y_(l,c,g,h){vr(l>>>=0,{name:c=ar(c>>>0),Qc:function(x){return!!x},Xc:function(x,E){return E?g:h},Wc:function(x){return this.Qc(($(),le)[x>>>0])},Yc:null})}var Wu=[],Kr=[0,1,,1,null,1,!0,1,!1,1];function Ds(l){9<(l>>>=0)&&--Kr[l+1]==0&&(Kr[l]=void 0,Wu.push(l))}var Lt=l=>{if(!l)throw new yi(`Cannot use deleted val. handle = ${l}`);return Kr[l]},Gt=l=>{switch(l){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let c=Wu.pop()||Kr.length;return Kr[c]=l,Kr[c+1]=1,c}};function Ps(l){return this.Qc(($(),q)[l>>>2>>>0])}var __={name:"emscripten::val",Qc:l=>{var c=Lt(l);return Ds(l),c},Xc:(l,c)=>Gt(c),Wc:Ps,Yc:null};function b_(l){return vr(l>>>0,__)}var w_=(l,c)=>{switch(c){case 4:return function(g){return this.Qc(($(),Q)[g>>>2>>>0])};case 8:return function(g){return this.Qc(($(),te)[g>>>3>>>0])};default:throw new TypeError(`invalid float width (${c}): ${l}`)}};function v_(l,c,g){g>>>=0,vr(l>>>=0,{name:c=ar(c>>>0),Qc:h=>h,Xc:(h,x)=>x,Wc:w_(c,g),Yc:null})}function $_(l,c,g,h,x){l>>>=0,g>>>=0,c=ar(c>>>0);let E=U=>U;if(h===0){var R=32-8*g;E=U=>U<<R>>>R,x=E(x)}vr(l,{name:c,Qc:E,Xc:(U,ee)=>ee,Wc:Lu(c,g,h!==0),Yc:null})}function x_(l,c,g){function h(E){var R=($(),q)[E>>>2>>>0];return E=($(),q)[E+4>>>2>>>0],new x(($(),V).buffer,E,R)}var x=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][c];vr(l>>>=0,{name:g=ar(g>>>0),Qc:h,Wc:h},{Bd:!0})}var Dr=(l,c,g)=>{var h=($(),le);if(c>>>=0,0<g){var x=c;g=c+g-1;for(var E=0;E<l.length;++E){var R=l.codePointAt(E);if(127>=R){if(c>=g)break;h[c++>>>0]=R}else if(2047>=R){if(c+1>=g)break;h[c++>>>0]=192|R>>6,h[c++>>>0]=128|63&R}else if(65535>=R){if(c+2>=g)break;h[c++>>>0]=224|R>>12,h[c++>>>0]=128|R>>6&63,h[c++>>>0]=128|63&R}else{if(c+3>=g)break;h[c++>>>0]=240|R>>18,h[c++>>>0]=128|R>>12&63,h[c++>>>0]=128|R>>6&63,h[c++>>>0]=128|63&R,E++}}h[c>>>0]=0,l=c-x}else l=0;return l},En=l=>{for(var c=0,g=0;g<l.length;++g){var h=l.charCodeAt(g);127>=h?c++:2047>=h?c+=2:55296<=h&&57343>=h?(c+=4,++g):c+=3}return c};function S_(l,c){vr(l>>>=0,{name:c=ar(c>>>0),Qc(g){var h=($(),q)[g>>>2>>>0];return h=Qe(g+4,h,!0),ur(g),h},Xc(g,h){h instanceof ArrayBuffer&&(h=new Uint8Array(h));var x=typeof h=="string";if(!(x||ArrayBuffer.isView(h)&&h.BYTES_PER_ELEMENT==1))throw new yi("Cannot pass non-string to std::string");var E=x?En(h):h.length,R=Pi(4+E+1),U=R+4;return($(),q)[R>>>2>>>0]=E,x?Dr(h,U,E+1):($(),le).set(h,U>>>0),g!==null&&g.push(ur,R),R},Wc:Ps,Yc(g){ur(g)}})}var qu=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,T_=(l,c,g)=>{if(l>>>=1,16<(c=$t(($(),ue),l,c/2,g))-l&&qu)return qu.decode(($(),ue).slice(l,c));for(g="";l<c;++l){var h=($(),ue)[l>>>0];g+=String.fromCharCode(h)}return g},k_=(l,c,g)=>{if(g??=2147483647,2>g)return 0;var h=c;g=(g-=2)<2*l.length?g/2:l.length;for(var x=0;x<g;++x){var E=l.charCodeAt(x);($(),ne)[c>>>1>>>0]=E,c+=2}return($(),ne)[c>>>1>>>0]=0,c-h},I_=l=>2*l.length,E_=(l,c,g)=>{var h="";l>>>=2;for(var x=0;!(x>=c/4);x++){var E=($(),q)[l+x>>>0];if(!E&&!g)break;h+=String.fromCodePoint(E)}return h},C_=(l,c,g)=>{if(c>>>=0,g??=2147483647,4>g)return 0;var h=c;g=h+g-4;for(var x=0;x<l.length;++x){var E=l.codePointAt(x);if(65535<E&&x++,($(),B)[c>>>2>>>0]=E,(c+=4)+4>g)break}return($(),B)[c>>>2>>>0]=0,c-h},z_=l=>{for(var c=0,g=0;g<l.length;++g)65535<l.codePointAt(g)&&g++,c+=4;return c};function A_(l,c,g){if(l>>>=0,c>>>=0,g=ar(g>>>=0),c===2)var h=T_,x=k_,E=I_;else h=E_,x=C_,E=z_;vr(l,{name:g,Qc:R=>{var U=($(),q)[R>>>2>>>0];return U=h(R+4,U*c,!0),ur(R),U},Xc:(R,U)=>{if(typeof U!="string")throw new yi(`Cannot pass non-string to C++ string type ${g}`);var ee=E(U),oe=Pi(4+ee+c);return($(),q)[oe>>>2>>>0]=ee/c,x(U,oe+4,ee+c),R!==null&&R.push(ur,oe),oe},Wc:Ps,Yc(R){ur(R)}})}function O_(l,c){vr(l>>>=0,{Cd:!0,name:c=ar(c>>>0),Qc:()=>{},Xc:()=>{}})}function R_(l){js(l>>>0,!i,1,!r,131072,!1),ae()}var Cn=l=>{if(!z)try{if(l(),!(0<A))try{n?Nn()&&Ks(_):G(_)}catch(c){c instanceof ct||c=="unwind"||d(0,c)}}catch(c){c instanceof ct||c=="unwind"||d(0,c)}},M_=!Atomics.waitAsync||globalThis.navigator?.userAgent&&91>Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./)||[])[2]);function Us(l){l>>>=0,M_||(Atomics.waitAsync(($(),B),l>>>2,l).value.then(zn),l+=128,Atomics.store(($(),B),l>>>2,1))}var zn=()=>Cn(()=>{var l=Nn();l&&(Us(l),ml())});function B_(l,c){(l>>>=0)==c>>>0?setTimeout(zn):n?postMessage({ad:l,Uc:"checkMailbox"}):(l=F[l])&&l.postMessage({Uc:"checkMailbox"})}var Ls=[];function N_(l,c,g,h,x){for(c>>>=0,x>>>=0,Ls.length=0,g=x>>>3,h=x+h>>>3;g<h;){var E;E=($(),X)[g++>>>0]?($(),X)[g++>>>0]:($(),te)[g++>>>0],Ls.push(E)}return(c?Xs[c]:kb[l])(...Ls)}var D_=()=>{A=0};function P_(l){l>>>=0,n?postMessage({Uc:"cleanupThread",Qd:l}):_e(F[l])}function U_(l){}var An=l=>{try{l()}catch(c){xe(c)}};function L_(l){var c=(...g)=>{On.push(l);try{return l(...g)}finally{z||(On.pop(),or&&Pr===1&&On.length===0&&(Pr=0,A+=1,An(nd),typeof Fibers<"u"&&Fibers.ce()))}};return Fu.set(l,c),c}var Pr=0,or=null,Vu=0,On=[],Ws=new Map,Hu=new Map,Fu=new Map,W_=0,qs=null,q_=[],Gu=l=>(function(c){if(!z){if(Pr===0){var g=!1,h=!1;c((x=0)=>{if(!z&&(Vu=x,g=!0,h)){Pr=2,An(()=>sd(or)),typeof MainLoop<"u"&&MainLoop.yd&&MainLoop.resume(),x=!1;try{var E=(function(){var ee=($(),B)[or+8>>>2>>>0];return ee=Hu.get(ee),ee=Fu.get(ee),--A,ee()})()}catch(ee){E=ee,x=!0}var R=!1;if(!or){var U=qs;U&&(qs=null,(x?U.reject:U.resolve)(E),R=!0)}if(x&&!R)throw E}}),h=!0,g||(Pr=1,or=(function(){var x=Pi(65548),E=x+12;if(($(),q)[x>>>2>>>0]=E,($(),q)[x+4>>>2>>>0]=E+65536,E=On[0],!Ws.has(E)){var R=W_++;Ws.set(E,R),Hu.set(R,E)}return E=Ws.get(E),($(),B)[x+8>>>2>>>0]=E,x})(),typeof MainLoop<"u"&&MainLoop.yd&&MainLoop.pause(),An(()=>id(or)))}else Pr===2?(Pr=0,An(ad),ur(or),or=null,q_.forEach(Cn)):xe(`invalid state: ${Pr}`);return Vu}})(c=>{l().then(c)});function V_(l){return l>>>=0,Gu(async()=>{var c=await Lt(l);return Gt(c)})}var Vs=[],H_=l=>{var c=Vs.length;return Vs.push(l),c},F_=(l,c)=>{for(var g=Array(l),h=0;h<l;++h){var x=h,E=($(),q)[c+4*h>>>2>>>0],R=Ns[E];if(R===void 0)throw l=`parameter ${h}`,E=ll(E),c=ar(E),ur(E),new yi(`${l} has unknown type ${c}`);g[x]=R}return g},G_=(l,c,g)=>{var h=[];return l=l(h,g),h.length&&(($(),q)[c>>>2>>>0]=Gt(h)),l},j_={},Rn=l=>{var c=j_[l];return c===void 0?ar(l):c};function K_(l,c,g){var[h,...x]=F_(l,c>>>0);c=h.Xc.bind(h);var E=x.map(ee=>ee.Wc.bind(ee));l--;var R={toValue:Lt};switch(l=E.map((ee,oe)=>{var ke=`argFromPtr${oe}`;return R[ke]=ee,`${ke}(args${oe?"+"+8*oe:""})`}),g){case 0:var U="toValue(handle)";break;case 2:U="new (toValue(handle))";break;case 3:U="";break;case 1:R.getStringOrSymbol=Rn,U="toValue(handle)[getStringOrSymbol(methodName)]"}return U+=`(${l})`,h.Cd||(R.toReturnWire=c,R.emval_returnValue=G_,U=`return emval_returnValue(toReturnWire, destructorsRef, ${U})`),U=`return function (handle, methodName, destructorsRef, args) {
  ${U}
  }`,g=new Function(Object.keys(R),U)(...Object.values(R)),U=`methodCaller<(${x.map(ee=>ee.name)}) => ${h.name}>`,H_(Object.defineProperty(g,"name",{value:U}))}function Y_(l,c){return c>>>=0,(l=Lt(l>>>0))==Lt(c)}function Q_(l){return(l>>>=0)?(l=Rn(l),Gt(globalThis[l])):Gt(globalThis)}function Z_(l){return l=Rn(l>>>0),Gt(t[l])}function X_(l,c){return c>>>=0,l=Lt(l>>>0),c=Lt(c),Gt(l[c])}function J_(l){9<(l>>>=0)&&(Kr[l+1]+=1)}function ju(l,c,g,h,x){return Vs[l>>>0](c>>>0,g>>>0,h>>>0,x>>>0)}function eb(l,c,g,h,x){return ju(l>>>0,c>>>0,g>>>0,h>>>0,x>>>0)}function tb(){return Gt([])}function rb(l){l=Lt(l>>>0);for(var c=Array(l.length),g=0;g<l.length;g++)c[g]=l[g];return Gt(c)}function ib(l){return Gt(Rn(l>>>0))}function nb(){return Gt({})}function sb(l){for(var c=Lt(l>>>=0);c.length;){var g=c.pop();c.pop()(g)}Ds(l)}function ab(l,c,g){c>>>=0,g>>>=0,l=Lt(l>>>0),c=Lt(c),g=Lt(g),l[c]=g}function ob(l,c){l=-9007199254740992>l||9007199254740992<l?NaN:Number(l),c>>>=0,l=new Date(1e3*l),($(),B)[c>>>2>>>0]=l.getUTCSeconds(),($(),B)[c+4>>>2>>>0]=l.getUTCMinutes(),($(),B)[c+8>>>2>>>0]=l.getUTCHours(),($(),B)[c+12>>>2>>>0]=l.getUTCDate(),($(),B)[c+16>>>2>>>0]=l.getUTCMonth(),($(),B)[c+20>>>2>>>0]=l.getUTCFullYear()-1900,($(),B)[c+24>>>2>>>0]=l.getUTCDay(),l=(l.getTime()-Date.UTC(l.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,($(),B)[c+28>>>2>>>0]=l}var Ku=l=>l%4==0&&(l%100!=0||l%400==0),Yu=[0,31,60,91,121,152,182,213,244,274,305,335],Qu=[0,31,59,90,120,151,181,212,243,273,304,334];function ub(l,c){l=-9007199254740992>l||9007199254740992<l?NaN:Number(l),c>>>=0,l=new Date(1e3*l),($(),B)[c>>>2>>>0]=l.getSeconds(),($(),B)[c+4>>>2>>>0]=l.getMinutes(),($(),B)[c+8>>>2>>>0]=l.getHours(),($(),B)[c+12>>>2>>>0]=l.getDate(),($(),B)[c+16>>>2>>>0]=l.getMonth(),($(),B)[c+20>>>2>>>0]=l.getFullYear()-1900,($(),B)[c+24>>>2>>>0]=l.getDay();var g=(Ku(l.getFullYear())?Yu:Qu)[l.getMonth()]+l.getDate()-1|0;($(),B)[c+28>>>2>>>0]=g,($(),B)[c+36>>>2>>>0]=-60*l.getTimezoneOffset(),g=new Date(l.getFullYear(),6,1).getTimezoneOffset();var h=new Date(l.getFullYear(),0,1).getTimezoneOffset();l=0|(g!=h&&l.getTimezoneOffset()==Math.min(h,g)),($(),B)[c+32>>>2>>>0]=l}function lb(l){l>>>=0;var c=new Date(($(),B)[l+20>>>2>>>0]+1900,($(),B)[l+16>>>2>>>0],($(),B)[l+12>>>2>>>0],($(),B)[l+8>>>2>>>0],($(),B)[l+4>>>2>>>0],($(),B)[l>>>2>>>0],0),g=($(),B)[l+32>>>2>>>0],h=c.getTimezoneOffset(),x=new Date(c.getFullYear(),6,1).getTimezoneOffset(),E=new Date(c.getFullYear(),0,1).getTimezoneOffset(),R=Math.min(E,x);return 0>g?($(),B)[l+32>>>2>>>0]=+(x!=E&&R==h):0<g!=(R==h)&&(x=Math.max(E,x),c.setTime(c.getTime()+6e4*((0<g?R:x)-h))),($(),B)[l+24>>>2>>>0]=c.getDay(),g=(Ku(c.getFullYear())?Yu:Qu)[c.getMonth()]+c.getDate()-1|0,($(),B)[l+28>>>2>>>0]=g,($(),B)[l>>>2>>>0]=c.getSeconds(),($(),B)[l+4>>>2>>>0]=c.getMinutes(),($(),B)[l+8>>>2>>>0]=c.getHours(),($(),B)[l+12>>>2>>>0]=c.getDate(),($(),B)[l+16>>>2>>>0]=c.getMonth(),($(),B)[l+20>>>2>>>0]=c.getYear(),l=c.getTime(),BigInt(isNaN(l)?-1:l/1e3)}function Zu(l,c,g,h,x,E,R){return n?M(16,1,l,c,g,h,x,E,R):-52}function Xu(l,c,g,h,x,E){if(n)return M(17,1,l,c,g,h,x,E)}var Di={},db=()=>performance.timeOrigin+performance.now();function Ju(l,c){if(n)return M(18,1,l,c);if(Di[l]&&(clearTimeout(Di[l].id),delete Di[l]),!c)return 0;var g=setTimeout(()=>{delete Di[l],Cn(()=>hl(l,performance.timeOrigin+performance.now()))},c);return Di[l]={id:g,be:c},0}function cb(l,c,g,h){l>>>=0,c>>>=0,g>>>=0,h>>>=0;var x=new Date().getFullYear(),E=new Date(x,0,1).getTimezoneOffset();x=new Date(x,6,1).getTimezoneOffset();var R=Math.max(E,x);($(),q)[l>>>2>>>0]=60*R,($(),B)[c>>>2>>>0]=+(E!=x),l=(c=U=>{var ee=Math.abs(U);return`UTC${0<=U?"-":"+"}${String(Math.floor(ee/60)).padStart(2,"0")}${String(ee%60).padStart(2,"0")}`})(E),c=c(x),x<E?(Dr(l,g,17),Dr(c,h,17)):(Dr(l,h,17),Dr(c,g,17))}var pb=()=>Date.now();function fb(l,c,g){return g>>>=0,0<=l&&3>=l?(l===0?l=Date.now():l=performance.timeOrigin+performance.now(),l=Math.round(1e6*l),($(),X)[g>>>3>>>0]=BigInt(l),0):28}var Hs=[],el=(l,c)=>{Hs.length=0;for(var g;g=($(),le)[l++>>>0];){var h=g!=105;c+=(h&=g!=112)&&c%8?4:0,Hs.push(g==112?($(),q)[c>>>2>>>0]:g==106?($(),X)[c>>>3>>>0]:g==105?($(),B)[c>>>2>>>0]:($(),te)[c>>>3>>>0]),c+=h?8:4}return Hs};function hb(l,c,g){return l>>>=0,c=el(c>>>0,g>>>0),Xs[l](...c)}function mb(l,c,g){return l>>>=0,c=el(c>>>0,g>>>0),Xs[l](...c)}var gb=()=>{};function yb(l,c){return I(Qe(l>>>0,c>>>0))}var _b=()=>{throw A+=1,"unwind"};function bb(){return 4294901760}var wb=()=>navigator.hardwareConcurrency,Yr={},Mn=l=>{var c;return(c=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(l))?+c[1]:(c=/:(\d+):\d+(?:\)|$)/.exec(l))?2147483648|+c[1]:0},tl=l=>{for(var c of l)(l=Mn(c))&&(Yr[l]=c)};function vb(){var l=Error().stack.toString().split(`
`);return l[0]=="Error"&&l.shift(),tl(l),Yr.sd=Mn(l[3]),Yr.Md=l,Yr.sd}function Bn(l){if(!(l=Yr[l>>>0]))return 0;var c;if(c=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(l))l=c[1];else if(c=/^\s+at (.*) \(.*\)$/.exec(l))l=c[1];else{if(!(c=/^(.+?)@/.exec(l)))return 0;l=c[1]}ur(Bn.td??0),c=En(l)+1;var g=Pi(c);return g&&Dr(l,g,c),Bn.td=g,Bn.td}function $b(l){l>>>=0;var c=($(),le).length;if(l<=c||4294901760<l)return!1;for(var g=1;4>=g;g*=2){var h=c*(1+.2/g);h=Math.min(h,l+100663296);e:{h=(Math.min(4294901760,65536*Math.ceil(Math.max(l,h)/65536))-Se.buffer.byteLength+65535)/65536|0;try{Se.grow(h),Z();var x=1;break e}catch{}x=void 0}if(x)return!0}return!1}function xb(l,c,g){if(l>>>=0,c>>>=0,Yr.sd==l)var h=Yr.Md;else(h=Error().stack.toString().split(`
`))[0]=="Error"&&h.shift(),tl(h);for(var x=3;h[x]&&Mn(h[x])!=l;)++x;for(l=0;l<g&&h[l+x];++l)($(),B)[c+4*l>>>2>>>0]=Mn(h[l+x]);return l}var Fs,Gs={},rl=()=>{if(!Fs){var l,c={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(globalThis.navigator?.language??"C").replace("-","_")+".UTF-8",_:"./this.program"};for(l in Gs)Gs[l]===void 0?delete c[l]:c[l]=Gs[l];var g=[];for(l in c)g.push(`${l}=${c[l]}`);Fs=g}return Fs};function il(l,c){if(n)return M(19,1,l,c);l>>>=0,c>>>=0;var g,h=0,x=0;for(g of rl()){var E=c+h;($(),q)[l+x>>>2>>>0]=E,h+=Dr(g,E,1/0)+1,x+=4}return 0}function nl(l,c){if(n)return M(20,1,l,c);l>>>=0,c>>>=0;var g=rl();for(var h of(($(),q)[l>>>2>>>0]=g.length,l=0,g))l+=En(h)+1;return($(),q)[c>>>2>>>0]=l,0}function sl(l){return n?M(21,1,l):52}function al(l,c,g,h){return n?M(22,1,l,c,g,h):52}function ol(l,c,g,h){return n?M(23,1,l,c,g,h):70}var Sb=[null,[],[]];function ul(l,c,g,h){if(n)return M(24,1,l,c,g,h);c>>>=0,g>>>=0,h>>>=0;for(var x=0,E=0;E<g;E++){var R=($(),q)[c>>>2>>>0],U=($(),q)[c+4>>>2>>>0];c+=8;for(var ee=0;ee<U;ee++){var oe=l,ke=($(),le)[R+ee>>>0],De=Sb[oe];ke===0||ke===10?((oe===1?S:I)(wr(De)),De.length=0):De.push(ke)}x+=U}return($(),q)[h>>>2>>>0]=x,0}function Tb(l){return l>>>0}n||(function(){for(var l=t.numThreads-1;l--;)we();Ye.push(async()=>{var c=(async function(){if(!n)return Promise.all(ie.map(ge))})();Pe++,await c,--Pe==0&&pt&&(c=pt,pt=null,c())})})(),n||(Se=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),Z()),t.wasmBinary&&(m=t.wasmBinary),t.stackSave=()=>Ae(),t.stackRestore=l=>Ce(l),t.stackAlloc=l=>Ys(l),t.setValue=function(l,c,g="i8"){switch(g.endsWith("*")&&(g="*"),g){case"i1":case"i8":($(),V)[l>>>0]=c;break;case"i16":($(),ne)[l>>>1>>>0]=c;break;case"i32":($(),B)[l>>>2>>>0]=c;break;case"i64":($(),X)[l>>>3>>>0]=BigInt(c);break;case"float":($(),Q)[l>>>2>>>0]=c;break;case"double":($(),te)[l>>>3>>>0]=c;break;case"*":($(),q)[l>>>2>>>0]=c;break;default:xe(`invalid type for setValue: ${g}`)}},t.getValue=function(l,c="i8"){switch(c.endsWith("*")&&(c="*"),c){case"i1":case"i8":return($(),V)[l>>>0];case"i16":return($(),ne)[l>>>1>>>0];case"i32":return($(),B)[l>>>2>>>0];case"i64":return($(),X)[l>>>3>>>0];case"float":return($(),Q)[l>>>2>>>0];case"double":return($(),te)[l>>>3>>>0];case"*":return($(),q)[l>>>2>>>0];default:xe(`invalid type for getValue: ${c}`)}},t.UTF8ToString=Qe,t.stringToUTF8=Dr,t.lengthBytesUTF8=En;var ll,dl,Nn,ur,Pi,js,cl,pl,fl,Ks,hl,ml,Re,Ui,gl,Ce,Ys,Ae,yl,Qs,_l,bl,wl,Zs,vl,$l,xl,Sl,Tl,kl,Il,El,Cl,zl,Al,Ol,Rl,Ml,Bl,Nl,Dl,Pl,Ul,Ll,Wl,ql,Vl,Hl,Fl,Gl,jl,Kl,Yl,Ql,Zl,Xl,Jl,ed,td,rd,id,nd,sd,ad,$r,kb=[j,H,zt,Nr,gi,Ri,Mi,Ms,In,jr,Bi,Ni,Nu,Du,Pu,Uu,Zu,Xu,Ju,il,nl,sl,al,ol,ul],Xs={929356:(l,c,g,h,x)=>{if(t===void 0||!t.Zc)return 1;if((l=Qe(Number(l>>>0))).startsWith("./")&&(l=l.substring(2)),!(l=t.Zc.get(l)))return 2;if(c=Number(c>>>0),g=Number(g>>>0),h=Number(h>>>0),c+g>l.byteLength)return 3;try{let E=l.subarray(c,c+g);switch(x){case 0:($(),le).set(E,h>>>0);break;case 1:t.Xd?t.Xd(h,E):t.Ld(h,E);break;default:return 4}return 0}catch{return 4}},930180:(l,c,g)=>{t.xd(l,($(),le).subarray(c>>>0,c+g>>>0))},930244:()=>t.Zd(),930286:l=>{t.vd(l)},930323:()=>{t.Ed()},930354:()=>{t.Fd()},930383:()=>{t.Jd()},930408:l=>t.Dd(l),930441:l=>t.Hd(l),930473:(l,c,g)=>{t.jd(Number(l),Number(c),Number(g),!0)},930536:(l,c,g)=>{t.jd(Number(l),Number(c),Number(g))},930593:()=>typeof wasmOffsetConverter<"u",930650:l=>{t.ac("Abs",l,void 0)},930701:l=>{t.ac("Neg",l,void 0)},930752:l=>{t.ac("Floor",l,void 0)},930805:l=>{t.ac("Ceil",l,void 0)},930857:l=>{t.ac("Reciprocal",l,void 0)},930915:l=>{t.ac("Sqrt",l,void 0)},930967:l=>{t.ac("Exp",l,void 0)},931018:l=>{t.ac("Erf",l,void 0)},931069:l=>{t.ac("Sigmoid",l,void 0)},931124:(l,c,g)=>{t.ac("HardSigmoid",l,{alpha:c,beta:g})},931203:l=>{t.ac("Log",l,void 0)},931254:l=>{t.ac("Sin",l,void 0)},931305:l=>{t.ac("Cos",l,void 0)},931356:l=>{t.ac("Tan",l,void 0)},931407:l=>{t.ac("Asin",l,void 0)},931459:l=>{t.ac("Acos",l,void 0)},931511:l=>{t.ac("Atan",l,void 0)},931563:l=>{t.ac("Sinh",l,void 0)},931615:l=>{t.ac("Cosh",l,void 0)},931667:l=>{t.ac("Asinh",l,void 0)},931720:l=>{t.ac("Acosh",l,void 0)},931773:l=>{t.ac("Atanh",l,void 0)},931826:l=>{t.ac("Tanh",l,void 0)},931878:l=>{t.ac("Not",l,void 0)},931929:(l,c,g)=>{t.ac("Clip",l,{min:c,max:g})},931998:l=>{t.ac("Clip",l,void 0)},932050:(l,c)=>{t.ac("Elu",l,{alpha:c})},932108:l=>{t.ac("Gelu",l,void 0)},932160:l=>{t.ac("Relu",l,void 0)},932212:(l,c)=>{t.ac("LeakyRelu",l,{alpha:c})},932276:(l,c)=>{t.ac("ThresholdedRelu",l,{alpha:c})},932346:(l,c)=>{t.ac("Cast",l,{to:c})},932404:l=>{t.ac("Add",l,void 0)},932455:l=>{t.ac("Sub",l,void 0)},932506:l=>{t.ac("Mul",l,void 0)},932557:l=>{t.ac("Div",l,void 0)},932608:l=>{t.ac("Pow",l,void 0)},932659:l=>{t.ac("Equal",l,void 0)},932712:l=>{t.ac("Greater",l,void 0)},932767:l=>{t.ac("GreaterOrEqual",l,void 0)},932829:l=>{t.ac("Less",l,void 0)},932881:l=>{t.ac("LessOrEqual",l,void 0)},932940:(l,c,g,h,x)=>{t.ac("ReduceMean",l,{keepDims:!!c,noopWithEmptyAxes:!!g,axes:h?Array.from(($(),B).subarray(Number(h)>>>0,Number(x)>>>0)):[]})},933115:(l,c,g,h,x)=>{t.ac("ReduceMax",l,{keepDims:!!c,noopWithEmptyAxes:!!g,axes:h?Array.from(($(),B).subarray(Number(h)>>>0,Number(x)>>>0)):[]})},933289:(l,c,g,h,x)=>{t.ac("ReduceMin",l,{keepDims:!!c,noopWithEmptyAxes:!!g,axes:h?Array.from(($(),B).subarray(Number(h)>>>0,Number(x)>>>0)):[]})},933463:(l,c,g,h,x)=>{t.ac("ReduceProd",l,{keepDims:!!c,noopWithEmptyAxes:!!g,axes:h?Array.from(($(),B).subarray(Number(h)>>>0,Number(x)>>>0)):[]})},933638:(l,c,g,h,x)=>{t.ac("ReduceSum",l,{keepDims:!!c,noopWithEmptyAxes:!!g,axes:h?Array.from(($(),B).subarray(Number(h)>>>0,Number(x)>>>0)):[]})},933812:(l,c,g,h,x)=>{t.ac("ReduceL1",l,{keepDims:!!c,noopWithEmptyAxes:!!g,axes:h?Array.from(($(),B).subarray(Number(h)>>>0,Number(x)>>>0)):[]})},933985:(l,c,g,h,x)=>{t.ac("ReduceL2",l,{keepDims:!!c,noopWithEmptyAxes:!!g,axes:h?Array.from(($(),B).subarray(Number(h)>>>0,Number(x)>>>0)):[]})},934158:(l,c,g,h,x)=>{t.ac("ReduceLogSum",l,{keepDims:!!c,noopWithEmptyAxes:!!g,axes:h?Array.from(($(),B).subarray(Number(h)>>>0,Number(x)>>>0)):[]})},934335:(l,c,g,h,x)=>{t.ac("ReduceSumSquare",l,{keepDims:!!c,noopWithEmptyAxes:!!g,axes:h?Array.from(($(),B).subarray(Number(h)>>>0,Number(x)>>>0)):[]})},934515:(l,c,g,h,x)=>{t.ac("ReduceLogSumExp",l,{keepDims:!!c,noopWithEmptyAxes:!!g,axes:h?Array.from(($(),B).subarray(Number(h)>>>0,Number(x)>>>0)):[]})},934695:l=>{t.ac("Where",l,void 0)},934748:(l,c,g)=>{t.ac("Transpose",l,{perm:c?Array.from(($(),B).subarray(Number(c)>>>0,Number(g)>>>0)):[]})},934872:(l,c,g,h)=>{t.ac("DepthToSpace",l,{blocksize:c,mode:Qe(g),format:h?"NHWC":"NCHW"})},935005:(l,c,g,h)=>{t.ac("DepthToSpace",l,{blocksize:c,mode:Qe(g),format:h?"NHWC":"NCHW"})},935138:(l,c,g,h,x,E,R,U,ee,oe,ke,De,Fe,Ze,Ur)=>{t.ac("ConvTranspose",l,{format:ee?"NHWC":"NCHW",autoPad:c,dilations:[g],group:h,kernelShape:[x],pads:[E,R],strides:[U],wIsConst:()=>!!($(),V)[oe>>>0],outputPadding:ke?Array.from(($(),B).subarray(Number(ke)>>>0,Number(De)>>>0)):[],outputShape:Fe?Array.from(($(),B).subarray(Number(Fe)>>>0,Number(Ze)>>>0)):[],activation:Qe(Ur)})},935571:(l,c,g,h,x,E,R,U,ee,oe,ke,De,Fe,Ze)=>{t.ac("ConvTranspose",l,{format:U?"NHWC":"NCHW",autoPad:c,dilations:Array.from(($(),B).subarray(Number(g)>>>0,2+(Number(g)>>>0)>>>0)),group:h,kernelShape:Array.from(($(),B).subarray(Number(x)>>>0,2+(Number(x)>>>0)>>>0)),pads:Array.from(($(),B).subarray(Number(E)>>>0,4+(Number(E)>>>0)>>>0)),strides:Array.from(($(),B).subarray(Number(R)>>>0,2+(Number(R)>>>0)>>>0)),wIsConst:()=>!!($(),V)[ee>>>0],outputPadding:oe?Array.from(($(),B).subarray(Number(oe)>>>0,Number(ke)>>>0)):[],outputShape:De?Array.from(($(),B).subarray(Number(De)>>>0,Number(Fe)>>>0)):[],activation:Qe(Ze)})},936232:(l,c,g,h,x,E,R,U,ee,oe,ke,De,Fe,Ze,Ur)=>{t.ac("ConvTranspose",l,{format:ee?"NHWC":"NCHW",autoPad:c,dilations:[g],group:h,kernelShape:[x],pads:[E,R],strides:[U],wIsConst:()=>!!($(),V)[oe>>>0],outputPadding:ke?Array.from(($(),B).subarray(Number(ke)>>>0,Number(De)>>>0)):[],outputShape:Fe?Array.from(($(),B).subarray(Number(Fe)>>>0,Number(Ze)>>>0)):[],activation:Qe(Ur)})},936665:(l,c,g,h,x,E,R,U,ee,oe,ke,De,Fe,Ze)=>{t.ac("ConvTranspose",l,{format:U?"NHWC":"NCHW",autoPad:c,dilations:Array.from(($(),B).subarray(Number(g)>>>0,2+(Number(g)>>>0)>>>0)),group:h,kernelShape:Array.from(($(),B).subarray(Number(x)>>>0,2+(Number(x)>>>0)>>>0)),pads:Array.from(($(),B).subarray(Number(E)>>>0,4+(Number(E)>>>0)>>>0)),strides:Array.from(($(),B).subarray(Number(R)>>>0,2+(Number(R)>>>0)>>>0)),wIsConst:()=>!!($(),V)[ee>>>0],outputPadding:oe?Array.from(($(),B).subarray(Number(oe)>>>0,Number(ke)>>>0)):[],outputShape:De?Array.from(($(),B).subarray(Number(De)>>>0,Number(Fe)>>>0)):[],activation:Qe(Ze)})},937326:(l,c)=>{t.ac("GlobalAveragePool",l,{format:c?"NHWC":"NCHW"})},937417:(l,c,g,h,x,E,R,U,ee,oe,ke,De,Fe,Ze)=>{t.ac("AveragePool",l,{format:Ze?"NHWC":"NCHW",auto_pad:c,ceil_mode:g,count_include_pad:h,storage_order:x,dilations:E?Array.from(($(),B).subarray(Number(E)>>>0,Number(R)>>>0)):[],kernel_shape:U?Array.from(($(),B).subarray(Number(U)>>>0,Number(ee)>>>0)):[],pads:oe?Array.from(($(),B).subarray(Number(oe)>>>0,Number(ke)>>>0)):[],strides:De?Array.from(($(),B).subarray(Number(De)>>>0,Number(Fe)>>>0)):[]})},937896:(l,c)=>{t.ac("GlobalAveragePool",l,{format:c?"NHWC":"NCHW"})},937987:(l,c,g,h,x,E,R,U,ee,oe,ke,De,Fe,Ze)=>{t.ac("AveragePool",l,{format:Ze?"NHWC":"NCHW",auto_pad:c,ceil_mode:g,count_include_pad:h,storage_order:x,dilations:E?Array.from(($(),B).subarray(Number(E)>>>0,Number(R)>>>0)):[],kernel_shape:U?Array.from(($(),B).subarray(Number(U)>>>0,Number(ee)>>>0)):[],pads:oe?Array.from(($(),B).subarray(Number(oe)>>>0,Number(ke)>>>0)):[],strides:De?Array.from(($(),B).subarray(Number(De)>>>0,Number(Fe)>>>0)):[]})},938466:(l,c)=>{t.ac("GlobalMaxPool",l,{format:c?"NHWC":"NCHW"})},938553:(l,c,g,h,x,E,R,U,ee,oe,ke,De,Fe,Ze)=>{t.ac("MaxPool",l,{format:Ze?"NHWC":"NCHW",auto_pad:c,ceil_mode:g,count_include_pad:h,storage_order:x,dilations:E?Array.from(($(),B).subarray(Number(E)>>>0,Number(R)>>>0)):[],kernel_shape:U?Array.from(($(),B).subarray(Number(U)>>>0,Number(ee)>>>0)):[],pads:oe?Array.from(($(),B).subarray(Number(oe)>>>0,Number(ke)>>>0)):[],strides:De?Array.from(($(),B).subarray(Number(De)>>>0,Number(Fe)>>>0)):[]})},939028:(l,c)=>{t.ac("GlobalMaxPool",l,{format:c?"NHWC":"NCHW"})},939115:(l,c,g,h,x,E,R,U,ee,oe,ke,De,Fe,Ze)=>{t.ac("MaxPool",l,{format:Ze?"NHWC":"NCHW",auto_pad:c,ceil_mode:g,count_include_pad:h,storage_order:x,dilations:E?Array.from(($(),B).subarray(Number(E)>>>0,Number(R)>>>0)):[],kernel_shape:U?Array.from(($(),B).subarray(Number(U)>>>0,Number(ee)>>>0)):[],pads:oe?Array.from(($(),B).subarray(Number(oe)>>>0,Number(ke)>>>0)):[],strides:De?Array.from(($(),B).subarray(Number(De)>>>0,Number(Fe)>>>0)):[]})},939590:(l,c,g,h,x)=>{t.ac("Gemm",l,{alpha:c,beta:g,transA:h,transB:x})},939694:l=>{t.ac("MatMul",l,void 0)},939748:(l,c,g,h)=>{t.ac("ArgMax",l,{keepDims:!!c,selectLastIndex:!!g,axis:h})},939856:(l,c,g,h)=>{t.ac("ArgMin",l,{keepDims:!!c,selectLastIndex:!!g,axis:h})},939964:(l,c)=>{t.ac("Softmax",l,{axis:c})},940027:(l,c)=>{t.ac("Concat",l,{axis:c})},940087:(l,c,g,h,x)=>{t.ac("Split",l,{axis:c,numOutputs:g,splitSizes:h?Array.from(($(),B).subarray(Number(h)>>>0,Number(x)>>>0)):[]})},940243:l=>{t.ac("Expand",l,void 0)},940297:(l,c)=>{t.ac("Gather",l,{axis:Number(c)})},940368:(l,c)=>{t.ac("GatherElements",l,{axis:Number(c)})},940447:(l,c)=>{t.ac("GatherND",l,{batch_dims:Number(c)})},940526:(l,c,g,h,x,E,R,U,ee,oe,ke)=>{t.ac("Resize",l,{antialias:c,axes:g?Array.from(($(),B).subarray(Number(g)>>>0,Number(h)>>>0)):[],coordinateTransformMode:Qe(x),cubicCoeffA:E,excludeOutside:R,extrapolationValue:U,keepAspectRatioPolicy:Qe(ee),mode:Qe(oe),nearestMode:Qe(ke)})},940888:(l,c,g,h,x,E,R)=>{t.ac("Slice",l,{starts:c?Array.from(($(),B).subarray(Number(c)>>>0,Number(g)>>>0)):[],ends:h?Array.from(($(),B).subarray(Number(h)>>>0,Number(x)>>>0)):[],axes:E?Array.from(($(),B).subarray(Number(E)>>>0,Number(R)>>>0)):[]})},941152:l=>{t.ac("Tile",l,void 0)},941204:(l,c,g)=>{t.ac("InstanceNormalization",l,{epsilon:c,format:g?"NHWC":"NCHW"})},941318:(l,c,g)=>{t.ac("InstanceNormalization",l,{epsilon:c,format:g?"NHWC":"NCHW"})},941432:l=>{t.ac("Range",l,void 0)},941485:(l,c)=>{t.ac("Einsum",l,{equation:Qe(c)})},941566:(l,c,g,h,x)=>{t.ac("Pad",l,{mode:c,value:g,pads:h?Array.from(($(),B).subarray(Number(h)>>>0,Number(x)>>>0)):[]})},941709:(l,c,g,h,x,E)=>{t.ac("BatchNormalization",l,{epsilon:c,momentum:g,spatial:!!x,trainingMode:!!h,format:E?"NHWC":"NCHW"})},941878:(l,c,g,h,x,E)=>{t.ac("BatchNormalization",l,{epsilon:c,momentum:g,spatial:!!x,trainingMode:!!h,format:E?"NHWC":"NCHW"})},942047:(l,c,g)=>{t.ac("CumSum",l,{exclusive:Number(c),reverse:Number(g)})},942144:(l,c,g)=>{t.ac("DequantizeLinear",l,{axis:c,blockSize:g})},942234:(l,c,g,h,x)=>{t.ac("GridSample",l,{align_corners:c,mode:Qe(g),padding_mode:Qe(h),format:x?"NHWC":"NCHW"})},942404:(l,c,g,h,x)=>{t.ac("GridSample",l,{align_corners:c,mode:Qe(g),padding_mode:Qe(h),format:x?"NHWC":"NCHW"})},942574:(l,c)=>{t.ac("ScatterND",l,{reduction:Qe(c)})},942659:(l,c,g,h,x,E,R,U,ee)=>{t.ac("Attention",l,{numHeads:c,isUnidirectional:g,maskFilterValue:h,scale:x,doRotary:E,qkvHiddenSizes:R?Array.from(($(),B).subarray(Number(U)>>>0,Number(U)+R>>>0)):[],pastPresentShareBuffer:!!ee})},942931:l=>{t.ac("BiasAdd",l,void 0)},942986:l=>{t.ac("BiasSplitGelu",l,void 0)},943047:l=>{t.ac("FastGelu",l,void 0)},943103:(l,c,g,h,x,E,R,U,ee,oe,ke,De,Fe,Ze,Ur,Js)=>{t.ac("Conv",l,{format:De?"NHWC":"NCHW",auto_pad:c,dilations:g?Array.from(($(),B).subarray(Number(g)>>>0,Number(h)>>>0)):[],group:x,kernel_shape:E?Array.from(($(),B).subarray(Number(E)>>>0,Number(R)>>>0)):[],pads:U?Array.from(($(),B).subarray(Number(U)>>>0,Number(ee)>>>0)):[],strides:oe?Array.from(($(),B).subarray(Number(oe)>>>0,Number(ke)>>>0)):[],w_is_const:()=>!!($(),V)[Number(Fe)>>>0],activation:Qe(Ze),activation_params:Ur?Array.from(($(),Q).subarray(Number(Ur)>>>0,Number(Js)>>>0)):[]})},943687:l=>{t.ac("Gelu",l,void 0)},943739:(l,c,g,h,x,E,R,U,ee)=>{t.ac("GroupQueryAttention",l,{numHeads:c,kvNumHeads:g,scale:h,softcap:x,doRotary:E,rotaryInterleaved:R,smoothSoftmax:U,localWindowSize:ee})},943956:(l,c,g,h)=>{t.ac("LayerNormalization",l,{axis:c,epsilon:g,simplified:!!h})},944067:(l,c,g,h)=>{t.ac("LayerNormalization",l,{axis:c,epsilon:g,simplified:!!h})},944178:(l,c,g,h,x,E)=>{t.ac("MatMulNBits",l,{k:c,n:g,accuracyLevel:h,bits:x,blockSize:E})},944305:(l,c,g,h,x,E)=>{t.ac("MultiHeadAttention",l,{numHeads:c,isUnidirectional:g,maskFilterValue:h,scale:x,doRotary:E})},944464:(l,c)=>{t.ac("QuickGelu",l,{alpha:c})},944528:(l,c,g,h,x)=>{t.ac("RotaryEmbedding",l,{interleaved:!!c,numHeads:g,rotaryEmbeddingDim:h,scale:x})},944667:(l,c,g)=>{t.ac("SkipLayerNormalization",l,{epsilon:c,simplified:!!g})},944769:(l,c,g)=>{t.ac("SkipLayerNormalization",l,{epsilon:c,simplified:!!g})},944871:(l,c,g,h)=>{t.ac("GatherBlockQuantized",l,{gatherAxis:c,quantizeAxis:g,blockSize:h})},944992:l=>{t.Id(l)},945026:(l,c)=>t.Kd(Number(l),Number(c),t.$c.Nd,t.$c.errors)};function Ib(l,c,g){return Gu(async()=>{await t.Gd(Number(l),Number(c),Number(g))})}function Eb(){return typeof wasmOffsetConverter<"u"}function Cb(l,c,g,h){var x=Ae();try{return El(l,c,g,h)}catch(E){if(Ce(x),E!==E+0)throw E;Re(1,0)}}function zb(l,c,g){var h=Ae();try{return Sl(l,c,g)}catch(x){if(Ce(h),x!==x+0)throw x;Re(1,0)}}function Ab(l,c,g){var h=Ae();try{wl(l,c,g)}catch(x){if(Ce(h),x!==x+0)throw x;Re(1,0)}}function Ob(l,c){var g=Ae();try{return Zs(l,c)}catch(h){if(Ce(g),h!==h+0)throw h;Re(1,0)}}function Rb(l){var c=Ae();try{vl(l)}catch(g){if(Ce(c),g!==g+0)throw g;Re(1,0)}}function Mb(l,c,g,h,x,E,R){var U=Ae();try{return kl(l,c,g,h,x,E,R)}catch(ee){if(Ce(U),ee!==ee+0)throw ee;Re(1,0)}}function Bb(l,c){var g=Ae();try{Cl(l,c)}catch(h){if(Ce(g),h!==h+0)throw h;Re(1,0)}}function Nb(l,c,g,h,x,E){var R=Ae();try{$l(l,c,g,h,x,E)}catch(U){if(Ce(R),U!==U+0)throw U;Re(1,0)}}function Db(l,c,g,h){var x=Ae();try{Il(l,c,g,h)}catch(E){if(Ce(x),E!==E+0)throw E;Re(1,0)}}function Pb(l,c,g,h,x){var E=Ae();try{xl(l,c,g,h,x)}catch(R){if(Ce(E),R!==R+0)throw R;Re(1,0)}}function Ub(l,c,g,h,x,E,R){var U=Ae();try{Al(l,c,g,h,x,E,R)}catch(ee){if(Ce(U),ee!==ee+0)throw ee;Re(1,0)}}function Lb(l,c,g,h,x,E,R){var U=Ae();try{Ol(l,c,g,h,x,E,R)}catch(ee){if(Ce(U),ee!==ee+0)throw ee;Re(1,0)}}function Wb(l,c,g,h,x,E,R,U){var ee=Ae();try{Nl(l,c,g,h,x,E,R,U)}catch(oe){if(Ce(ee),oe!==oe+0)throw oe;Re(1,0)}}function qb(l,c,g,h,x){var E=Ae();try{return zl(l,c,g,h,x)}catch(R){if(Ce(E),R!==R+0)throw R;Re(1,0)}}function Vb(l,c,g,h,x,E,R,U){var ee=Ae();try{Dl(l,c,g,h,x,E,R,U)}catch(oe){if(Ce(ee),oe!==oe+0)throw oe;Re(1,0)}}function Hb(l,c,g,h,x,E,R,U,ee,oe,ke,De){var Fe=Ae();try{Rl(l,c,g,h,x,E,R,U,ee,oe,ke,De)}catch(Ze){if(Ce(Fe),Ze!==Ze+0)throw Ze;Re(1,0)}}function Fb(l,c,g,h,x,E){var R=Ae();try{return Ml(l,c,g,h,x,E)}catch(U){if(Ce(R),U!==U+0)throw U;Re(1,0)}}function Gb(l,c,g){var h=Ae();try{return Pl(l,c,g)}catch(x){if(Ce(h),x!==x+0)throw x;return Re(1,0),0n}}function jb(l,c,g,h,x,E,R,U,ee){var oe=Ae();try{Tl(l,c,g,h,x,E,R,U,ee)}catch(ke){if(Ce(oe),ke!==ke+0)throw ke;Re(1,0)}}function Kb(l){var c=Ae();try{return Ul(l)}catch(g){if(Ce(c),g!==g+0)throw g;Re(1,0)}}function Yb(l,c,g){var h=Ae();try{return Ll(l,c,g)}catch(x){if(Ce(h),x!==x+0)throw x;Re(1,0)}}function Qb(l,c){var g=Ae();try{return rd(l,c)}catch(h){if(Ce(g),h!==h+0)throw h;return Re(1,0),0n}}function Zb(l,c,g,h,x){var E=Ae();try{Wl(l,c,g,h,x)}catch(R){if(Ce(E),R!==R+0)throw R;Re(1,0)}}function Xb(l){var c=Ae();try{return ql(l)}catch(g){if(Ce(c),g!==g+0)throw g;return Re(1,0),0n}}function Jb(l,c,g,h,x,E){var R=Ae();try{return Kl(l,c,g,h,x,E)}catch(U){if(Ce(R),U!==U+0)throw U;Re(1,0)}}function ew(l,c,g,h,x,E){var R=Ae();try{return Yl(l,c,g,h,x,E)}catch(U){if(Ce(R),U!==U+0)throw U;Re(1,0)}}function tw(l,c,g,h,x,E,R,U){var ee=Ae();try{return Bl(l,c,g,h,x,E,R,U)}catch(oe){if(Ce(ee),oe!==oe+0)throw oe;Re(1,0)}}function rw(l,c,g,h,x){var E=Ae();try{return Ql(l,c,g,h,x)}catch(R){if(Ce(E),R!==R+0)throw R;return Re(1,0),0n}}function iw(l,c,g,h){var x=Ae();try{return Zl(l,c,g,h)}catch(E){if(Ce(x),E!==E+0)throw E;Re(1,0)}}function nw(l,c,g,h){var x=Ae();try{return Xl(l,c,g,h)}catch(E){if(Ce(x),E!==E+0)throw E;Re(1,0)}}function sw(l,c,g,h,x,E,R,U,ee,oe,ke,De){var Fe=Ae();try{return Jl(l,c,g,h,x,E,R,U,ee,oe,ke,De)}catch(Ze){if(Ce(Fe),Ze!==Ze+0)throw Ze;Re(1,0)}}function aw(l,c,g,h,x,E,R,U,ee,oe,ke){var De=Ae();try{Gl(l,c,g,h,x,E,R,U,ee,oe,ke)}catch(Fe){if(Ce(De),Fe!==Fe+0)throw Fe;Re(1,0)}}function ow(l,c,g,h,x,E,R,U,ee,oe,ke,De,Fe,Ze,Ur,Js){var fw=Ae();try{jl(l,c,g,h,x,E,R,U,ee,oe,ke,De,Fe,Ze,Ur,Js)}catch(ea){if(Ce(fw),ea!==ea+0)throw ea;Re(1,0)}}function uw(l,c,g,h){var x=Ae();try{return ed(l,c,g,h)}catch(E){if(Ce(x),E!==E+0)throw E;Re(1,0)}}function lw(l,c,g,h,x){var E=Ae();try{return td(l,c,g,h,x)}catch(R){if(Ce(E),R!==R+0)throw R;Re(1,0)}}function dw(l,c,g){var h=Ae();try{return Vl(l,c,g)}catch(x){if(Ce(h),x!==x+0)throw x;Re(1,0)}}function cw(l,c,g){var h=Ae();try{return Hl(l,c,g)}catch(x){if(Ce(h),x!==x+0)throw x;Re(1,0)}}function pw(l,c,g,h){var x=Ae();try{Fl(l,c,g,h)}catch(E){if(Ce(x),E!==E+0)throw E;Re(1,0)}}function Dn(){if(0<Pe)pt=Dn;else if(n)w?.(t),ye();else{for(var l=Ye;0<l.length;)l.shift()(t);0<Pe?pt=Dn:(t.calledRun=!0,z||(ye(),w?.(t)))}}return n||($r=await st(),Dn()),t.PTR_SIZE=4,P?t:new Promise((l,c)=>{w=l,T=c})}var eg,Fd,o1=K(()=>{eg=Hd,Fd=globalThis.self?.name?.startsWith("em-pthread"),Fd&&Hd()}),_a,So,Gd,Nt,tg,Vn,jd,Kd,ba,Yd,wa,rg,va,ig,cu=K(()=>{du(),_a=typeof location>"u"?void 0:location.origin,So=import.meta.url>"file:"&&import.meta.url<"file;",Gd=()=>{{if(So){let e=URL;return new URL(new e("ort.bundle.min.mjs",import.meta.url).href,_a).href}return import.meta.url}},Nt=Gd(),tg=()=>{if(Nt&&!Nt.startsWith("blob:"))return Nt.substring(0,Nt.lastIndexOf("/")+1)},Vn=(e,t)=>{try{let r=t??Nt;return(r?new URL(e,r):new URL(e)).origin===_a}catch{return!1}},jd=(e,t)=>{let r=t??Nt;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},Kd=(e,t)=>`${t??"./"}${e}`,ba=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},Yd=async e=>(await import(e)).default,wa=(a1(),$n(Zm)).default,rg=async()=>{if(!Nt)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(Vn(Nt))return[void 0,wa()];let e=await ba(Nt);return[e,wa(e)]},va=(o1(),$n(Jm)).default,ig=async(e,t,r,i)=>{let n=va&&!(e||t);if(n)if(Nt)n=Vn(Nt)||i&&!r;else if(i&&!r)n=!0;else throw new Error("cannot determine the script source URL.");if(n)return[void 0,va];{let s="ort-wasm-simd-threaded.jsep.mjs",a=e??jd(s,t),o=r&&a&&!Vn(a,t),u=o?await ba(a):a??Kd(s,t);return[o?u:void 0,await Yd(u)]}}}),$a,Hn,Hi,xa,Qd,Zd,Xd,pu,je,hi=K(()=>{cu(),Hn=!1,Hi=!1,xa=!1,Qd=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},Zd=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},Xd=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},pu=async e=>{if(Hn)return Promise.resolve();if(Hi)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(xa)throw new Error("previous call to 'initializeWebAssembly()' failed.");Hi=!0;let t=e.initTimeout,r=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!Xd())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!Zd())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let i=Qd();r>1&&!i&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let n=e.wasmPaths,s=typeof n=="string"?n:void 0,a=n?.mjs,o=a?.href??a,u=n?.wasm,d=u?.href??u,p=e.wasmBinary,[f,m]=await ig(o,s,r>1,!!p||!!d),y=!1,_=[];if(t>0&&_.push(new Promise(w=>{setTimeout(()=>{y=!0,w()},t)})),_.push(new Promise((w,T)=>{let v={numThreads:r};if(p)v.wasmBinary=p,v.locateFile=b=>b;else if(d||s)v.locateFile=b=>d??s+b;else if(o&&o.indexOf("blob:")!==0)v.locateFile=b=>new URL(b,o).href;else if(f){let b=tg();b&&(v.locateFile=k=>b+k)}m(v).then(b=>{Hi=!1,Hn=!0,$a=b,w(),f&&URL.revokeObjectURL(f)},b=>{Hi=!1,xa=!0,T(b)})})),await Promise.race(_),y)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},je=()=>{if(Hn&&$a)return $a;throw new Error("WebAssembly is not initialized yet.")}}),Jt,ys,We,fu=K(()=>{hi(),Jt=(e,t)=>{let r=je(),i=r.lengthBytesUTF8(e)+1,n=r._malloc(i);return r.stringToUTF8(e,n,i),t.push(n),n},ys=(e,t,r,i)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([n,s])=>{let a=t?t+n:n;if(typeof s=="object")ys(s,a+".",r,i);else if(typeof s=="string"||typeof s=="number")i(a,s.toString());else if(typeof s=="boolean")i(a,s?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof s}`)})},We=e=>{let t=je(),r=t.stackSave();try{let i=t.PTR_SIZE,n=t.stackAlloc(2*i);t._OrtGetLastError(n,n+i);let s=Number(t.getValue(n,i===4?"i32":"i64")),a=t.getValue(n+i,"*"),o=a?t.UTF8ToString(a):"";throw new Error(`${e} ERROR_CODE: ${s}, ERROR_MESSAGE: ${o}`)}finally{t.stackRestore(r)}}}),ng,u1=K(()=>{hi(),fu(),ng=e=>{let t=je(),r=0,i=[],n=e||{};try{if(e?.logSeverityLevel===void 0)n.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)n.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(n.terminate=!1);let s=0;return e?.tag!==void 0&&(s=Jt(e.tag,i)),r=t._OrtCreateRunOptions(n.logSeverityLevel,n.logVerbosityLevel,!!n.terminate,s),r===0&&We("Can't create run options."),e?.extra!==void 0&&ys(e.extra,"",new WeakSet,(a,o)=>{let u=Jt(a,i),d=Jt(o,i);t._OrtAddRunConfigEntry(r,u,d)!==0&&We(`Can't set a run config entry: ${a} - ${o}.`)}),[r,i]}catch(s){throw r!==0&&t._OrtReleaseRunOptions(r),i.forEach(a=>t._free(a)),s}}}),Jd,ec,tc,Fi,rc,sg,l1=K(()=>{hi(),fu(),Jd=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},ec=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},tc=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},Fi=(e,t,r,i)=>{let n=Jt(t,i),s=Jt(r,i);je()._OrtAddSessionConfigEntry(e,n,s)!==0&&We(`Can't set a session config entry: ${t} - ${r}.`)},rc=async(e,t,r)=>{let i=t.executionProviders;for(let n of i){let s=typeof n=="string"?n:n.name,a=[];switch(s){case"webnn":if(s="WEBNN",typeof n!="string"){let f=n?.deviceType;f&&Fi(e,"deviceType",f,r)}break;case"webgpu":if(s="JS",typeof n!="string"){let f=n;if(f?.preferredLayout){if(f.preferredLayout!=="NCHW"&&f.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${f.preferredLayout}`);Fi(e,"preferredLayout",f.preferredLayout,r)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${s}`)}let o=Jt(s,r),u=a.length,d=0,p=0;if(u>0){d=je()._malloc(u*je().PTR_SIZE),r.push(d),p=je()._malloc(u*je().PTR_SIZE),r.push(p);for(let f=0;f<u;f++)je().setValue(d+f*je().PTR_SIZE,a[f][0],"*"),je().setValue(p+f*je().PTR_SIZE,a[f][1],"*")}await je()._OrtAppendExecutionProvider(e,o,d,p,u)!==0&&We(`Can't append execution provider: ${s}.`)}},sg=async e=>{let t=je(),r=0,i=[],n=e||{};tc(n);try{let s=Jd(n.graphOptimizationLevel??"all"),a=ec(n.executionMode??"sequential"),o=typeof n.logId=="string"?Jt(n.logId,i):0,u=n.logSeverityLevel??2;if(!Number.isInteger(u)||u<0||u>4)throw new Error(`log severity level is not valid: ${u}`);let d=n.logVerbosityLevel??0;if(!Number.isInteger(d)||d<0||d>4)throw new Error(`log verbosity level is not valid: ${d}`);let p=typeof n.optimizedModelFilePath=="string"?Jt(n.optimizedModelFilePath,i):0;if(r=t._OrtCreateSessionOptions(s,!!n.enableCpuMemArena,!!n.enableMemPattern,a,!!n.enableProfiling,0,o,u,d,p),r===0&&We("Can't create session options."),n.executionProviders&&await rc(r,n,i),n.enableGraphCapture!==void 0){if(typeof n.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${n.enableGraphCapture}`);Fi(r,"enableGraphCapture",n.enableGraphCapture.toString(),i)}if(n.freeDimensionOverrides)for(let[f,m]of Object.entries(n.freeDimensionOverrides)){if(typeof f!="string")throw new Error(`free dimension override name must be a string: ${f}`);if(typeof m!="number"||!Number.isInteger(m)||m<0)throw new Error(`free dimension override value must be a non-negative integer: ${m}`);let y=Jt(f,i);t._OrtAddFreeDimensionOverride(r,y,m)!==0&&We(`Can't set a free dimension override: ${f} - ${m}.`)}return n.extra!==void 0&&ys(n.extra,"",new WeakSet,(f,m)=>{Fi(r,f,m,i)}),[r,i]}catch(s){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&We("Can't release session options."),i.forEach(a=>t._free(a)),s}}}),ni,Cr,si,Rs,_s,hu,mu,To,be=K(()=>{ni=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},Cr=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},si=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],i=typeof t=="number"?t:t.reduce((n,s)=>n*s,1);return r>0?Math.ceil(i*r):void 0},Rs=e=>{switch(e){case"float16":return typeof Float16Array<"u"&&Float16Array.from?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},_s=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},hu=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",mu=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",To=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),gu,ag=K(()=>{du(),gu=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),i=r?parseInt(r,10):0;if(i<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let n=t.body.getReader(),s;try{s=new ArrayBuffer(i)}catch(o){if(o instanceof RangeError){let u=Math.ceil(i/65536);s=new WebAssembly.Memory({initial:u,maximum:u}).buffer}else throw o}let a=0;for(;;){let{done:o,value:u}=await n.read();if(o)break;let d=u.byteLength;new Uint8Array(s,a,d).set(u),a+=d}return new Uint8Array(s,0,i)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),ic,nc,sc,ac,yu,oc,Ne,Br=K(()=>{be(),ic=["V","I","W","E","F"],nc=(e,t)=>{console.log(`[${ic[e]},${new Date().toISOString()}]${t}`)},yu=(e,t)=>{sc=e,ac=t},oc=(e,t)=>{let r=_s(e),i=_s(sc);r>=i&&nc(r,typeof t=="function"?t():t)},Ne=(...e)=>{ac&&oc(...e)}}),uc,zi,N,bs,og,ug,lg,ve=K(()=>{uc=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},zi=class{static calcShape(e,t,r=!1){let i=e.length,n=t.length;if(i===0)return t;if(n===0)return e;let s=Math.max(e.length,t.length),a=new Array(s);if(r){if(i<2||n<2)return;let o=uc.calcMatMulShape([e[i-2],e[i-1]],[t[n-2],t[n-1]]);if(o===void 0)return;[a[s-2],a[s-1]]=o}for(let o=r?3:1;o<=s;o++){let u=i-o<0?1:e[i-o],d=n-o<0?1:t[n-o];if(u!==d&&u>1&&d>1)return;let p=Math.max(u,d);if(u&&d)a[s-o]=Math.max(u,d);else{if(p>1)return;a[s-o]=0}}return a}static isValidBroadcast(e,t){let r=e.length,i=t.length;if(r>i)return!1;for(let n=1;n<=r;n++)if(e[r-n]!==1&&e[r-n]!==t[i-n])return!1;return!0}},N=class os{static size(t){return os.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,r=4){let i=t.length;if(i===0)return[];let n=new Array(i),s=i-1;for(;s>=0;){if(t[s]%r===0){n[s]=t[s]/r;break}if(r%t[s]!==0)throw new Error("cannot convert shape");n[s]=1,r/=t[s],s--}for(s--;s>=0;s--)n[s]=t[s];return n}static sizeFromDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return os.getSizeFromDimensionRange(t,r,t.length)}static sizeToDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeToDimension as Tensor has ${t.length} dimensions.`);return os.getSizeFromDimensionRange(t,0,r)}static getSizeFromDimensionRange(t,r,i){let n=1;for(let s=r;s<i;s++){if(t[s]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");n*=Number(t[s])}return n}static computeStrides(t){let r=t.length;if(r===0)return[];if(r===1)return[1];let i=new Array(r);i[r-1]=1,i[r-2]=t[r-1];for(let n=r-3;n>=0;--n)i[n]=i[n+1]*t[n+1];return i}static normalizeAxis(t,r){if(t<-r&&t>=r)throw new Error("unsupported axis for this operation.");return t<0?t+r:t}static normalizeAxes(t,r){return t.map(i=>this.normalizeAxis(i,r??t.length))}static sortBasedOnPerm(t,r){return r?r.map(i=>t[i]):t.slice().reverse()}static padShape(t,r){let i=t.length;return t.map((n,s)=>n+r[s]+r[s+i])}static areEqual(t,r){return t.length!==r.length?!1:t.every((i,n)=>i===r[n])}},bs=class nn{static adjustPoolAttributes(t,r,i,n,s,a){if(!t&&i.length!==r.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let o=0;o<r.length-2;o++)o>=i.length?i.push(r[o+2]):i[o]=r[o+2];for(let o=0;o<i.length;o++)if(o<n.length){if(n[o]<0)throw new Error("strides should be greater than or equal to 1")}else n.push(1);for(let o=0;o<i.length;o++)if(o<s.length){if(s[o]<0)throw new Error("dilations should be greater than or equal to 1")}else s.push(1);for(let o=0;o<i.length*2;o++)if(o<a.length){if(a[o]<0)throw new Error("pad should be greater than or equal to 1")}else a.push(0);for(let o=0;o<i.length;o++){if(i[o]<=0)throw new Error("kernel shapes need to be greater than 0");if(a[o]>=i[o]||a[o+i.length]>=i[o])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,r,i,n,s,a,o){if(o){if(s.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(r.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(n.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let u=0;u<t.length-2;u++)nn.adjustPadAndReturnShape(t[u+(a?1:2)],r[u],i[u],n[u],s,u,u+t.length-2,o)}}static computePoolOutputShape(t,r,i,n,s,a,o){if(r.length<=0)throw new Error("input shape must be of size greater than 0");let u=[r[0],r[1]];return nn.computeShapeHelper(t,r,u,i,n,s,a,o),u}static computeConvOutputShape(t,r,i,n,s,a,o){if(t.length<=0||r.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let u=[t[0],r[0]];return nn.computeShapeHelper(!1,t,u,i,n,s,a,o),u}static computeShapeHelper(t,r,i,n,s,a,o,u){if(t)for(let d=0;d<r.length-2;d++)i.push(1);else for(let d=0;d<r.length-2;d++)i.push(nn.adjustPadAndReturnShape(r[d+2],n[d],s[d],a[d],o,d,d+r.length-2,u))}static adjustPadAndReturnShape(t,r,i,n,s,a,o,u){let d=i*(n-1)+1;if(u&&u!=="NOTSET")switch(u){case"VALID":return s[a]=0,s[o]=0,Math.floor((t-d)/r+1);case"SAME_LOWER":case"SAME_UPPER":if(i!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let p=((t+r-1)/r-1)*r+n-t;return s[a]=Math.floor(u==="SAME_LOWER"?(p+1)/2:p/2),s[o]=p-s[a],Math.floor((t+p-n)/r+1)}default:throw new Error("Unsupported AutoPad type")}else return Math.floor((t+s[a]+s[o]-d)/r+1)}},og=class{static getShapeOfGemmResult(e,t,r,i,n){if(e.length!==2||r.length!==2)throw new Error("shape need to be of size 2");let s,a,o;t?(s=e[1],a=e[0]):(s=e[0],a=e[1]);let u=-1;if(i?(o=r[0],u=1):(o=r[1],u=0),r[u]!==a)throw new Error("dimension mismatch");if(s<=0||o<=0||a<=0)throw new Error("invalid shape specified");if(n&&!zi.isValidBroadcast(n,[s,o]))throw new Error("gemm: invalid bias shape for broadcast");return[s,o,a]}},ug=-34028234663852886e22,lg=34028234663852886e22}),_u,dg=K(()=>{be(),_u=(e,t)=>new(Rs(t))(e)}),Sa,ko,Ta,lc,ka,dc,Ia,Ea,Ca,cc,cg,d1=K(()=>{be(),Br(),Sa=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),ko=(e,t)=>{if(t==="int32")return e;let r=Sa.get(t);if(!r)throw new Error(`WebNN backend does not support data type: ${t}`);let i=r/8;if(e.byteLength%i!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${i}.`);let n=e.byteLength/i,s=new(Rs(t))(e.buffer,e.byteOffset,n);switch(t){case"int64":case"uint64":{let a=new Int32Array(n);for(let o=0;o<n;o++){let u=s[o];if(u>2147483647n||u<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");a[o]=Number(u)}return new Uint8Array(a.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&s.some(o=>o>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let a=Int32Array.from(s,Number);return new Uint8Array(a.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},Ta=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let r=e.byteLength/4,i=new Int32Array(e.buffer,e.byteOffset,r);switch(t){case"int64":{let n=BigInt64Array.from(i,BigInt);return new Uint8Array(n.buffer)}case"uint64":{if(i.some(s=>s<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let n=BigUint64Array.from(i,BigInt);return new Uint8Array(n.buffer)}case"int8":{if(i.some(s=>s<-128||s>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let n=Int8Array.from(i,Number);return new Uint8Array(n.buffer)}case"uint8":{if(i.some(n=>n<0||n>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(i,Number)}case"uint32":{if(i.some(s=>s<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let n=Uint32Array.from(i,Number);return new Uint8Array(n.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},lc=1,ka=()=>lc++,dc=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),Ia=(e,t)=>{let r=Sa.get(e);if(!r)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((i,n)=>i*n)*r/8):0},Ea=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:r,tensor:i,dataType:n,shape:s,fallbackDataType:a}=e;this.sessionId=t,this.mlContext=r,this.mlTensor=i,this.dataType=n,this.tensorShape=s,this.fallbackDataType=a}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return Ia(this.dataType,this.tensorShape)}destroy(){Ne("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),r=Ta(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(r);return}else return r.buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,r){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===r.length&&this.tensorShape.every((i,n)=>i===r[n])}setIsDataConverted(e){this.isDataConverted=e}},Ca=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,r,i){let n=this.tensorManager.getMLContext(e),s=this.tensorManager.getMLOpSupportLimits(e),a;if(!s?.input.dataTypes.includes(t)){if(a=dc.get(t),!a||s?.input.dataTypes.includes(a))throw new Error(`WebNN backend does not support data type: ${t}`);Ne("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${a}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(n,t,r))return this.wrapper.tensor;if(i){if(this.wrapper.byteLength!==Ia(t,r))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let o=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,r,o,!0,!0,a),i&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=ko(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else Ne("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){if(this.activeUpload){let t=this.wrapper?.isDataConverted?Ta(this.activeUpload,this.wrapper?.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(t):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(t);return}else return t.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},cc=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=ka();return this.tensorTrackersById.set(e,new Ca(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,r,i,n){Ne("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${i}, copyOld: ${n}}`);let s=this.tensorTrackersById.get(t);if(!s)throw new Error("Tensor not found.");return s.ensureTensor(e,r,i,n)}upload(e,t){let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");r.upload(t)}async download(e,t){Ne("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");return r.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,r,i){let n=this.getMLContext(e),s=ka(),a=new Ea({sessionId:e,context:n,tensor:t,dataType:r,shape:i});return this.tensorTrackersById.set(s,new Ca(this,a)),this.externalTensors.add(a),s}async getCachedTensor(e,t,r,i,n,s,a){let o=this.getMLContext(e);for(let[d,p]of this.freeTensors.entries())if(p.canReuseTensor(o,t,r)){Ne("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${a?`fallbackDataType: ${a},`:""} shape: ${r}`);let f=this.freeTensors.splice(d,1)[0];return f.sessionId=e,f}Ne("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${a?`fallbackDataType: ${a},`:""} shape: ${r}}`);let u=await o.createTensor({dataType:a??t,shape:r,dimensions:r,usage:i,writable:n,readable:s});return new Ea({sessionId:e,context:o,tensor:u,dataType:t,shape:r,fallbackDataType:a})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},cg=(...e)=>new cc(...e)}),Gi,pc,pg,c1=K(()=>{be(),hi(),dg(),d1(),Br(),Gi=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),pc=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let r=Object.keys(e).sort(),i=Object.keys(t).sort();return r.length===i.length&&r.every((n,s)=>n===i[s]&&e[n]===t[n])},pg=class{constructor(e){this.tensorManager=cg(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,yu(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){Ne("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){Ne("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let r of t)Ne("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`),this.tensorManager.releaseTensorId(r);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let r=this.mlContextCache.findIndex(i=>i.gpuDevice===e);if(r!==-1)return this.mlContextCache[r].mlContext;{let i=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:i}),i}}else if(e===void 0){let r=this.mlContextCache.findIndex(i=>i.options===void 0&&i.gpuDevice===void 0);if(r!==-1)return this.mlContextCache[r].mlContext;{let i=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:i}),i}}let t=this.mlContextCache.findIndex(r=>pc(r.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:r}),r}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);if(r.delete(e),r.size===0){this.sessionIdsByMLContext.delete(t);let i=this.mlContextCache.findIndex(n=>n.mlContext===t);i!==-1&&this.mlContextCache.splice(i,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){Ne("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,i,n){let s=Gi.get(r);if(!s)throw new Error(`Unsupported ONNX data type: ${r}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,s,i,n)}async createTemporaryTensor(e,t,r){Ne("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);let i=Gi.get(t);if(!i)throw new Error(`Unsupported ONNX data type: ${t}`);let n=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,n,i,r,!1);let s=this.temporarySessionTensorIds.get(e);return s?s.push(n):this.temporarySessionTensorIds.set(e,[n]),n}uploadTensor(e,t){if(!je().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");Ne("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return _u(r,t)}}registerMLTensor(e,t,r,i){let n=Gi.get(r);if(!n)throw new Error(`Unsupported ONNX data type: ${r}`);let s=this.tensorManager.registerTensor(e,t,n,i);return Ne("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${n}, dimensions: ${i}} -> {tensorId: ${s}}`),s}registerMLConstant(e,t,r,i,n,s,a=!1){if(!s)throw new Error("External mounted files are not available.");let o=e;e.startsWith("./")&&(o=e.substring(2));let u=s.get(o);if(!u)throw new Error(`File with name ${o} not found in preloaded files.`);if(t+r>u.byteLength)throw new Error("Out of bounds: data offset and length exceed the external file data size.");let d=u.slice(t,t+r).buffer,p;switch(n.dataType){case"float32":p=new Float32Array(d);break;case"float16":p=typeof Float16Array<"u"&&Float16Array.from?new Float16Array(d):new Uint16Array(d);break;case"int32":p=new Int32Array(d);break;case"uint32":p=new Uint32Array(d);break;case"int64":if(a){let f=ko(new Uint8Array(d),"int64");p=new Int32Array(f.buffer),n.dataType="int32"}else p=new BigInt64Array(d);break;case"uint64":p=new BigUint64Array(d);break;case"int8":p=new Int8Array(d);break;case"int4":case"uint4":case"uint8":p=new Uint8Array(d);break;default:throw new Error(`Unsupported data type: ${n.dataType} in creating WebNN Constant from external data.`)}return Ne("verbose",()=>`[WebNN] registerMLConstant {dataType: ${n.dataType}, shape: ${n.shape}}} ${a?"(Note: it was int64 data type and registered to int32 as workaround)":""}`),i.constant(n,p)}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let r=this.sessionGraphInputs.get(e);return r?r.includes(t):!1}isGraphOutput(e,t){let r=this.sessionGraphOutputs.get(e);return r?r.includes(t):!1}isGraphInputOutputTypeSupported(e,t,r=!0){let i=Gi.get(ni(t)),n=this.mlOpSupportLimitsBySessionId.get(e);return typeof i>"u"?!1:r?!!n?.input.dataTypes.includes(i):!!n?.output.dataTypes.includes(i)}flush(){}}}),bu=K(()=>{}),za,Fn,Gn,fc,hc,Aa,Io,mc,fg,p1=K(()=>{Br(),bu(),za=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),Fn=[],Gn=e=>Math.ceil(Number(e)/16)*16,fc=e=>{for(let t=0;t<Fn.length;t++){let r=Fn[t];if(e<=r)return r}return Math.ceil(e/16)*16},hc=1,Aa=()=>hc++,Io=async(e,t,r,i)=>{let n=Gn(r),s=e.device.createBuffer({size:n,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let a=e.getCommandEncoder();e.endComputePass(),a.copyBufferToBuffer(t,0,s,0,n),e.flush(),await s.mapAsync(GPUMapMode.READ);let o=s.getMappedRange();if(i){let u=i();return u.set(new Uint8Array(o,0,r)),u}else return new Uint8Array(o.slice(0,r))}finally{s.destroy()}},mc=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of za)Fn.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let r=t.buffer,i=t.byteOffset,n=t.byteLength,s=Gn(n),a=this.storageCache.get(e);if(!a)throw new Error("gpu data for uploading does not exist");if(Number(a.originalSize)!==n)throw new Error(`inconsistent data size. gpu data size=${a.originalSize}, data size=${n}`);let o=this.backend.device.createBuffer({mappedAtCreation:!0,size:s,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC}),u=o.getMappedRange();new Uint8Array(u).set(new Uint8Array(r,i,n)),o.unmap();let d=this.backend.device.createCommandEncoder();d.copyBufferToBuffer(o,0,a.gpuData.buffer,0,s),this.backend.device.queue.submit([d.finish()]),o.destroy(),Ne("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let r=this.storageCache.get(e);if(!r)throw new Error("source gpu data for memcpy does not exist");let i=this.storageCache.get(t);if(!i)throw new Error("destination gpu data for memcpy does not exist");if(r.originalSize!==i.originalSize)throw new Error("inconsistent source and destination gpu data size");let n=Gn(r.originalSize),s=this.backend.getCommandEncoder();this.backend.endComputePass(),s.copyBufferToBuffer(r.gpuData.buffer,0,i.gpuData.buffer,0,n)}registerExternalBuffer(e,t,r){let i;if(r){if(i=r[0],e===r[1])return Ne("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, buffer is the same, skip.`),i;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else i=Aa();return this.storageCache.set(i,{gpuData:{id:i,type:0,buffer:e},originalSize:t}),Ne("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, registered.`),i}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),Ne("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let r=fc(e),i,n=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,s=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(n||s){let o=(n?this.freeBuffers:this.freeUniformBuffers).get(r);o?o.length>0?i=o.pop():i=this.backend.device.createBuffer({size:r,usage:t}):i=this.backend.device.createBuffer({size:r,usage:t})}else i=this.backend.device.createBuffer({size:r,usage:t});let a={id:Aa(),type:0,buffer:i};return this.storageCache.set(a.id,{gpuData:a,originalSize:Number(e)}),Ne("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${a.id}`),a}get(e){return this.storageCache.get(e)?.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,r=this.storageCache.get(t);if(!r){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return Ne("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${r.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(r.gpuData.buffer),r.originalSize}async download(e,t){let r=this.storageCache.get(Number(e));if(!r)throw new Error("data does not exist");await Io(this.backend,r.gpuData.buffer,r.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=za.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let r=this.freeBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let r=this.freeUniformBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(r=>{r.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(Ne("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(r=>{r.gpuData.buffer.destroy()}),this.storageCache=new Map)}},fg=(...e)=>new mc(...e)}),gc,Le,nt=K(()=>{gc=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},Le=e=>new gc(e)}),Ai,jn,ht,kt,he,it,Eo,xi,Fr,fe,ji,W,ce,hg,wu,yc,mg,$e=K(()=>{be(),ve(),Ai=64,jn=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},ht=(e,t=1)=>{let r=jn(e,t);return typeof r=="string"?r:r[0]},kt=(e,t=1)=>{let r=jn(e,t);return typeof r=="string"?r:r[1]},he=(...e)=>{let t=[];return e.forEach(r=>{r.length!==0&&t.push({type:12,data:r},{type:12,data:N.computeStrides(r)})}),t},it=e=>e%4===0?4:e%2===0?2:1,Eo=(e="f32",t,r="0")=>!t||t===1?`${e}(${r})`:`vec${t}<${e}>(${r})`,xi=(e,t,r)=>e==="f32"?r:t===1?`f32(${r})`:`vec${t}<f32>(${r})`,Fr=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,fe=(e,t,r,i)=>e.startsWith("uniforms.")&&r>4?typeof t=="string"?i==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:i==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:r>1?`${e}[${t}]`:e,ji=(e,t,r,i,n)=>{let s=typeof r=="number",a=s?r:r.length,o=[...new Array(a).keys()],u=a<2?"u32":a<=4?`vec${a}<u32>`:`array<u32, ${a}>`,d=jn(t,n),p=typeof d=="string"?d:d[1],f=typeof d=="string"?d:d[0],m={indices:u,value:p,storage:f,tensor:t},y=P=>typeof P=="string"?P:`${P}u`,_={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},w=s?"uniforms.":"",T=`${w}${e}_shape`,v=`${w}${e}_strides`,b="";for(let P=0;P<a-1;P++)b+=`
    let dim${P} = current / ${fe(v,P,a)};
    let rest${P} = current % ${fe(v,P,a)};
    indices[${P}] = dim${P};
    current = rest${P};
    `;b+=`indices[${a-1}] = current;`;let k=a<2?"":`
  fn o2i_${e}(offset: u32) -> ${m.indices} {
    var indices: ${m.indices};
    var current = offset;
    ${b}
    return indices;
  }`,S=P=>(_.offsetToIndices=!0,a<2?P:`o2i_${e}(${P})`),I=[];if(a>=2)for(let P=a-1;P>=0;P--)I.push(`${fe(v,P,a)} * (indices[${P}])`);let z=a<2?"":`
  fn i2o_${e}(indices: ${m.indices}) -> u32 {
    return ${I.join("+")};
  }`,O=P=>(_.indicesToOffset=!0,a<2?P:`i2o_${e}(${P})`),$=(...P)=>a===0?"0u":`${m.indices}(${P.map(y).join(",")})`,L=(P,Z)=>a<2?`${P}`:`${fe(P,Z,a)}`,V=(P,Z,ye)=>a<2?`${P}=${ye};`:`${fe(P,Z,a)}=${ye};`,le={},ne=(P,Z)=>{_.broadcastedIndicesToOffset=!0;let ye=`${Z.name}broadcastedIndicesTo${e}Offset`;if(ye in le)return`${ye}(${P})`;let xe=[];for(let lt=a-1;lt>=0;lt--){let st=Z.indicesGet("outputIndices",lt+Z.rank-a);xe.push(`${L(v,lt)} * (${st} % ${L(T,lt)})`)}return le[ye]=`fn ${ye}(outputIndices: ${Z.type.indices}) -> u32 {
             return ${xe.length>0?xe.join("+"):"0u"};
           }`,`${ye}(${P})`},ue=(P,Z)=>(()=>{if(m.storage===m.value)return`${e}[${P}]=${Z};`;if(m.storage==="vec2<u32>"&&m.value==="i32")return`${e}[${P}]=vec2<u32>(u32(${Z}), select(0u, 0xFFFFFFFFu, ${Z} < 0));`;if(m.storage==="vec2<u32>"&&m.value==="u32")return`${e}[${P}]=vec2<u32>(u32(${Z}), 0u);`;if(m.storage==="u32"&&m.value==="vec4<bool>")return`${e}[${P}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${Z}));`;throw new Error(`not supported combination of storage type ${m.storage} and value type ${m.value} yet`)})(),B=P=>(()=>{if(m.storage===m.value)return`${e}[${P}]`;if(m.storage==="vec2<u32>"&&m.value==="i32")return`i32(${e}[${P}].x)`;if(m.storage==="vec2<u32>"&&m.value==="u32")return`u32(${e}[${P}].x)`;if(m.storage==="u32"&&m.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${P}] & 0xFFu), bool(${e}[${P}] & 0xFF00u), bool(${e}[${P}] & 0xFF0000u), bool(${e}[${P}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${m.storage} and value type ${m.value} yet`)})(),q=a<2?"":`
  fn get_${e}ByIndices(indices: ${m.indices}) -> ${p} {
    return ${B(`i2o_${e}(indices)`)};
  }`,Q=a<2?"":(()=>{let P=o.map(ye=>`d${ye}: u32`).join(", "),Z=o.map(ye=>`d${ye}`).join(", ");return`
  fn get_${e}(${P}) -> ${p} {
    return get_${e}ByIndices(${$(Z)});
  }`})(),te=(...P)=>{if(P.length!==a)throw new Error(`indices length must be ${a}`);let Z=P.map(y).join(",");return a===0?B("0u"):a===1?B(Z[0]):(_.get=!0,_.getByIndices=!0,_.indicesToOffset=!0,`get_${e}(${Z})`)},X=P=>a<2?B(P):(_.getByIndices=!0,_.indicesToOffset=!0,`get_${e}ByIndices(${P})`),de=a<2?"":`
  fn set_${e}ByIndices(indices: ${m.indices}, value: ${p}) {
    ${ue(`i2o_${e}(indices)`,"value")}
  }`,Ie=a<2?"":(()=>{let P=o.map(ye=>`d${ye}: u32`).join(", "),Z=o.map(ye=>`d${ye}`).join(", ");return`
  fn set_${e}(${P}, value: ${p}) {
    set_${e}ByIndices(${$(Z)}, value);
  }`})();return{impl:()=>{let P=[],Z=!1;return _.offsetToIndices&&(P.push(k),Z=!0),_.indicesToOffset&&(P.push(z),Z=!0),_.broadcastedIndicesToOffset&&(Object.values(le).forEach(ye=>P.push(ye)),Z=!0),_.set&&(P.push(Ie),Z=!0),_.setByIndices&&(P.push(de),Z=!0),_.get&&(P.push(Q),Z=!0),_.getByIndices&&(P.push(q),Z=!0),!s&&Z&&P.unshift(`const ${T} = ${m.indices}(${r.join(",")});`,`const ${v} = ${m.indices}(${N.computeStrides(r).join(",")});`),P.join(`
`)},type:m,offsetToIndices:S,indicesToOffset:O,broadcastedIndicesToOffset:ne,indices:$,indicesGet:L,indicesSet:V,set:(...P)=>{if(P.length!==a+1)throw new Error(`indices length must be ${a}`);let Z=P[a];if(typeof Z!="string")throw new Error("value must be string");let ye=P.slice(0,a).map(y).join(",");return a===0?ue("0u",Z):a===1?ue(ye[0],Z):(_.set=!0,_.setByIndices=!0,_.indicesToOffset=!0,`set_${e}(${ye}, ${Z})`)},setByOffset:ue,setByIndices:(P,Z)=>a<2?ue(P,Z):(_.setByIndices=!0,_.indicesToOffset=!0,`set_${e}ByIndices(${P}, ${Z});`),get:te,getByOffset:B,getByIndices:X,usage:i,name:e,strides:v,shape:T,rank:a}},W=(e,t,r,i=1)=>ji(e,t,r,"input",i),ce=(e,t,r,i=1)=>ji(e,t,r,"output",i),hg=(e,t,r)=>ji(e,t,r,"atomicOutput",1),wu=(e,t,r,i=1)=>ji(e,t,r,"internal",i),yc=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=Ai){let t=typeof e=="number"?e:e[0],r=typeof e=="number"?1:e[1],i=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||r>this.limits.maxComputeWorkgroupSizeY||i>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${r}, ${i}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*r*i>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${r}, ${i}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let n=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,s=n?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,a=n?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*r*i}u + local_idx;`;return`@compute @workgroup_size(${t}, ${r}, ${i})
  fn main(${s}) {
    ${a}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let r=e.usage==="input"?"read":"read_write",i=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${r}> ${e.name}: array<${i}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,r=1){return this.uniforms.push({name:e,type:t,length:r}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:r,length:i}of this.uniforms)if(i&&i>4)r==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${r}>, ${Math.ceil(i/8)}>`):e.push(`${t}:array<vec4<${r}>, ${Math.ceil(i/4)}>`);else{let n=i==null||i===1?r:`vec${i}<${r}>`;e.push(`${t}:${n}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},mg=(e,t)=>new yc(e,t)}),_c,Oa,bc,wc,vc,$c,Ut,gg,yg,Gr=K(()=>{be(),ve(),nt(),$e(),_c=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},Oa=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),bc=(e,t)=>N.sortBasedOnPerm(e,Oa(e.length,t)),wc=(e,t,r,i)=>{let n=`fn perm(i: ${i.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`;for(let s=0;s<t;++s)n+=`a[${e[s]}]=i[${s}];`;return n+="return a;}"},vc=(e,t)=>{let r=[],i=[];for(let n=0;n<e.length;++n)e[n]!==1&&r.push(e[n]),e[t[n]]!==1&&i.push(t[n]);return{newShape:r,newPerm:i}},$c=(e,t)=>{let r=0;for(let i=0;i<e.length;++i)if(t[e[i]]!==1){if(e[i]<r)return!1;r=e[i]}return!0},Ut=(e,t)=>{let r=e.dataType,i=e.dims.length,n=Oa(i,t),s=bc(e.dims,n),a=e.dims,o=s,u=i<2||$c(n,e.dims),d;if(u)return d=_=>{let w=W("input",r,a,4),T=ce("output",r,o,4);return`
  ${_.registerUniform("output_size","u32").declareVariables(w,T)}
  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let _=N.size(s);return{outputs:[{dims:s,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(_/64/4)},programUniforms:[{type:12,data:Math.ceil(_/4)}]}},getShaderSource:d};let{newShape:p,newPerm:f}=vc(e.dims,n),m=N.areEqual(f,[2,3,1]),y=N.areEqual(f,[3,1,2]);if(p.length===2||m||y){a=m?[p[0],p[1]*p[2]]:y?[p[0]*p[1],p[2]]:p,o=[a[1],a[0]];let _=16;return d=w=>{let T=W("a",r,a.length),v=ce("output",r,o.length);return`
  ${w.registerUniform("output_size","u32").declareVariables(T,v)}
  var<workgroup> tile : array<array<${v.type.value}, ${_+1}>, ${_}>;
  ${w.mainStart([_,_,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${_} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${_}u + local_id.x;
    let input_row = workgroup_id_x * ${_}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${T.getByIndices(`${T.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${_}u + local_id.x;
    let output_row = workgroup_id_y * ${_}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${v.setByIndices(`${v.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let w=N.size(s);return{outputs:[{dims:s,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(o[1]/_),y:Math.ceil(o[0]/_)},programUniforms:[{type:12,data:w},...he(a,o)]}},getShaderSource:d}}return d=_=>{let w=W("a",r,a.length),T=ce("output",r,o.length);return`
  ${_.registerUniform("output_size","u32").declareVariables(w,T)}

  ${wc(n,i,w,T)}

  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${T.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${T.setByOffset("global_idx",w.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let _=N.size(s);return{outputs:[{dims:s,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:[{type:12,data:_},...he(a,o)]}},getShaderSource:d}},gg=(e,t)=>{_c(e.inputs,t.perm),e.compute(Ut(e.inputs[0],t.perm))},yg=e=>Le({perm:e.perm})}),xc,Sc,Tc,kc,Ic,Ec,Cc,zc,Ac,Oc,jt,_g,bg,wg,vg,$g,xg,Sg,Tg,kg,Ig,f1=K(()=>{be(),ve(),$e(),vu(),Gr(),xc={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},Sc={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},Tc={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},kc={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},Ic=(e,t)=>{let r=[];for(let i=t-e;i<t;++i)r.push(i);return r},Ec=(e,t)=>{let r=[],i=e.length;for(let s=0;s<i;s++)t.indexOf(s)===-1&&r.push(e[s]);let n=t.map(s=>e[s]);return[r,n]},Cc=(e,t)=>{let r=e.length+t.length,i=[],n=0;for(let s=0;s<r;s++)t.indexOf(s)===-1?i.push(e[n++]):i.push(1);return i},zc=(e,t)=>{for(let r=0;r<e.length;++r)if(e[e.length-r-1]!==t-1-r)return!1;return!0},Ac=(e,t)=>{let r=[];if(!zc(e,t)){for(let i=0;i<t;++i)e.indexOf(i)===-1&&r.push(i);e.forEach(i=>r.push(i))}return r},Oc=(e,t,r,i,n,s,a)=>{let o=r[0].dims,u=N.size(s),d=N.size(a),p=W("_A",r[0].dataType,o),f=ce("output",n,s),m=64;u===1&&(m=256);let y=`
          var<workgroup> aBestValues : array<f32, ${m}>;
       `,_=w=>`
        ${w.registerUniform("reduceSize","u32").declareVariables(p,f)}
        ${y}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${w.mainStart(m)}

          let outputIndex = global_idx / ${m};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${Tc[i]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${m}) {
           let candidate = f32(${p.getByOffset("offset + k")});
           bestValue = ${xc[i]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${m}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${Sc[i]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${f.setByOffset("outputIndex",`${i==="mean"?`${f.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${f.type.storage}(${kc[i]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${m}`,inputDependencies:["type"]},getShaderSource:_,getRunData:()=>({outputs:[{dims:s,dataType:n}],dispatchGroup:{x:u},programUniforms:[{type:12,data:d}]})}},jt=(e,t,r,i)=>{let n=e.inputs.length===1?r:Co(e.inputs,r),s=n.axes;s.length===0&&!n.noopWithEmptyAxes&&(s=e.inputs[0].dims.map((y,_)=>_));let a=N.normalizeAxes(s,e.inputs[0].dims.length),o=a,u=e.inputs[0],d=Ac(o,e.inputs[0].dims.length);d.length>0&&(u=e.compute(Ut(e.inputs[0],d),{inputs:[0],outputs:[-1]})[0],o=Ic(o.length,u.dims.length));let[p,f]=Ec(u.dims,o),m=p;n.keepDims&&(m=Cc(p,a)),e.compute(Oc(t,n.cacheKey,[u],i,e.inputs[0].dataType,m,f),{inputs:[u]})},_g=(e,t)=>{jt(e,"ReduceMeanShared",t,"mean")},bg=(e,t)=>{jt(e,"ReduceL1Shared",t,"l1")},wg=(e,t)=>{jt(e,"ReduceL2Shared",t,"l2")},vg=(e,t)=>{jt(e,"ReduceLogSumExpShared",t,"logSumExp")},$g=(e,t)=>{jt(e,"ReduceMaxShared",t,"max")},xg=(e,t)=>{jt(e,"ReduceMinShared",t,"min")},Sg=(e,t)=>{jt(e,"ReduceProdShared",t,"prod")},Tg=(e,t)=>{jt(e,"ReduceSumShared",t,"sum")},kg=(e,t)=>{jt(e,"ReduceSumSquareShared",t,"sumSquare")},Ig=(e,t)=>{jt(e,"ReduceLogSumShared",t,"logSum")}}),Kt,Rc,ws,Co,Yt,Mc,Bc,Nc,Dc,Pc,Uc,Lc,Wc,qc,Vc,Qt,Eg,Cg,zg,Ag,Og,Rg,Mg,Bg,Ng,Dg,vu=K(()=>{be(),ve(),nt(),$e(),f1(),Kt=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},Rc=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],ws=(e,t,r,i,n,s,a=!1,o=!1)=>{let u=[],d=r[0].dims,p=d.length,f=N.normalizeAxes(n,p),m=!o&&f.length===0;d.forEach((w,T)=>{m||f.indexOf(T)>=0?a&&u.push(1):u.push(w)});let y=u.length,_=N.size(u);return{name:e,shaderCache:t,getShaderSource:w=>{let T=[],v=W("_A",r[0].dataType,p),b=ce("output",s,y),k=i(v,b,f),S=k[2];for(let I=0,z=0;I<p;I++)m||f.indexOf(I)>=0?(a&&z++,S=`for(var j${I}: u32 = 0; j${I} < ${d[I]}; j${I}++) {
                  ${k[2].includes("last_index")?`let last_index = j${I};`:""}
                  ${v.indicesSet("input_indices",I,`j${I}`)}
                  ${S}
                }`):(T.push(`${v.indicesSet("input_indices",I,b.indicesGet("output_indices",z))};`),z++);return`

        ${w.registerUniform("output_size","u32").declareVariables(v,b)}

        ${w.mainStart()}
          ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${v.type.indices};
          let output_indices = ${b.offsetToIndices("global_idx")};

          ${T.join(`
`)}
          ${k[0]}       // init ops for reduce max/min
          ${k[1]}
          ${S}
          ${k[3]}
          ${k.length===4?b.setByOffset("global_idx","value"):k.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:u,dataType:s}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:[{type:12,data:_},...he(d,u)]})}},Co=(e,t)=>{let r=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(i=>r.push(Number(i))),Le({axes:r,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},Yt=(e,t,r,i)=>{let n=e.inputs,s=n.length===1?r:Co(n,r);e.compute(ws(t,{hint:s.cacheKey,inputDependencies:["rank"]},[n[0]],s.noopWithEmptyAxes&&s.axes.length===0?Rc:i,s.axes,n[0].dataType,s.keepDims,s.noopWithEmptyAxes),{inputs:[0]})},Mc=(e,t)=>{Kt(e.inputs),Yt(e,"ReduceLogSum",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,"value = log(value);"])},Bc=(e,t)=>{Kt(e.inputs),Yt(e,"ReduceL1",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += abs(${r.getByIndices("input_indices")});`,""])},Nc=(e,t)=>{Kt(e.inputs),Yt(e,"ReduceL2",t,(r,i)=>[`var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},Dc=(e,t)=>{Kt(e.inputs),Yt(e,"ReduceLogSumExp",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += exp(${r.getByIndices("input_indices")});`,"value = log(value);"])},Pc=(e,t)=>{Kt(e.inputs),Yt(e,"ReduceMax",t,(r,i,n)=>{let s=[];for(let a=0;a<r.rank;a++)(n.indexOf(a)>=0||n.length===0)&&s.push(r.indicesSet("input_indices",a,0));return[`${s.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = max(value, ${r.getByIndices("input_indices")});`,""]})},Uc=(e,t)=>{Kt(e.inputs),Yt(e,"ReduceMean",t,(r,i,n)=>{let s=1;for(let a=0;a<r.rank;a++)(n.indexOf(a)>=0||n.length===0)&&(s*=e.inputs[0].dims[a]);return["var sum = f32(0);","",`sum += f32(${r.getByIndices("input_indices")});`,`let value = ${i.type.value}(sum / ${s});`]})},Lc=(e,t)=>{Kt(e.inputs),Yt(e,"ReduceMin",t,(r,i,n)=>{let s=[];for(let a=0;a<r.rank;a++)(n.indexOf(a)>=0||n.length===0)&&s.push(`input_indices[${a}] = 0;`);return[`${s.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = min(value, ${r.getByIndices("input_indices")});`,""]})},Wc=(e,t)=>{Kt(e.inputs),Yt(e,"ReduceProd",t,(r,i)=>[`var value = ${i.type.storage}(1);`,"",`value *= ${r.getByIndices("input_indices")};`,""])},qc=(e,t)=>{Kt(e.inputs),Yt(e,"ReduceSum",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,""])},Vc=(e,t)=>{Kt(e.inputs),Yt(e,"ReduceSumSquare",t,(r,i)=>[`var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += t * t;`,""])},Qt=(e,t,r)=>{if(t.length===0)return r;let i=1,n=1;for(let s=0;s<t.length;s++)t.indexOf(s)===-1?i*=e[s]:n*=e[s];return n<32&&i>1024},Eg=(e,t)=>{Qt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Uc(e,t):_g(e,t)},Cg=(e,t)=>{Qt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Bc(e,t):bg(e,t)},zg=(e,t)=>{Qt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Nc(e,t):wg(e,t)},Ag=(e,t)=>{Qt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Dc(e,t):vg(e,t)},Og=(e,t)=>{Qt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Pc(e,t):$g(e,t)},Rg=(e,t)=>{Qt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Lc(e,t):xg(e,t)},Mg=(e,t)=>{Qt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Wc(e,t):Sg(e,t)},Bg=(e,t)=>{Qt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?qc(e,t):Tg(e,t)},Ng=(e,t)=>{Qt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Vc(e,t):kg(e,t)},Dg=(e,t)=>{Qt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Mc(e,t):Ig(e,t)}}),Ra,Pg,Ug,zo,h1=K(()=>{be(),nt(),vu(),Ra=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},Pg=(e,t)=>{Ra(e.inputs);let r=(i,n,s)=>{let a=[];for(let o=0;o<i.rank;o++)(s.indexOf(o)>=0||s.length===0)&&a.push(`input_indices[${o}] = 0;`);return[`${a.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${i.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",n.setByOffset("global_idx","best_index")]};e.compute(ws("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},Ug=(e,t)=>{Ra(e.inputs);let r=(i,n,s)=>{let a=[];for(let o=0;o<i.rank;o++)(s.indexOf(o)>=0||s.length===0)&&a.push(`input_indices[${o}] = 0;`);return[`${a.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${i.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",n.setByOffset("global_idx","best_index")]};e.compute(ws("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},zo=e=>Le(e)}),Hc,Kn,Fc,Gc,jc,xn,Kc,Lg,$u=K(()=>{be(),ve(),bu(),$e(),Hc=(e,t)=>{let r=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5];if(a&&o)throw new Error("Attention cannot have both past and attention_bias");if(r.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let u=r.dims[0],d=r.dims[1],p=r.dims[2];if(n.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(i.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(i.dims[0]!==p)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(n.dims[0]!==i.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let f=n.dims[0]/3,m=f,y=m;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let k of t.qkvHiddenSizes)if(k%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");f=t.qkvHiddenSizes[0],m=t.qkvHiddenSizes[1],y=t.qkvHiddenSizes[2]}let _=d;if(f!==m)throw new Error("qkv_hidden_sizes first element should be same as the second");if(n.dims[0]!==f+m+y)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let w=0;if(a){if(m!==y)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(a.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(a.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(a.dims[1]!==u)throw new Error('Input "past" second dimension must be batch_size');if(a.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(a.dims[4]!==m/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(w=a.dims[3])}let T=_+w,v=-1,b=0;if(s)throw new Error("Mask not supported");if(a)throw new Error("past is not supported");if(o){if(o.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(o.dims[0]!==u||o.dims[1]!==t.numHeads||o.dims[2]!==d||o.dims[3]!==T)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:u,sequenceLength:d,pastSequenceLength:w,kvSequenceLength:_,totalSequenceLength:T,maxSequenceLength:v,inputHiddenSize:p,hiddenSize:f,vHiddenSize:y,headSize:Math.floor(f/t.numHeads),vHeadSize:Math.floor(y/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:b,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},Kn=(e,t,r)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e?.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${r?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,Fc=(e,t,r,i,n,s,a,o)=>{let u=it(a?1:s),d=64,p=s/u;p<d&&(d=32);let f=Math.ceil(s/u/d),m=[{type:12,data:t},{type:12,data:r},{type:12,data:i},{type:12,data:n},{type:12,data:p},{type:12,data:f}],y=ht(e.dataType,u),_=kt(1,u),w=["type"];a&&w.push("type"),o&&w.push("type");let T=v=>{let b=ce("x",e.dataType,e.dims,u),k=[b],S=a?W("seq_lens",a.dataType,a.dims):void 0;S&&k.push(S);let I=o?W("total_sequence_length_input",o.dataType,o.dims):void 0;I&&k.push(I);let z=kt(e.dataType),O=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${d}>;
  var<workgroup> thread_sum: array<f32, ${d}>;
  ${v.registerUniforms(O).declareVariables(...k)}
  ${v.mainStart([d,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${Kn(S,I,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${d}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${a?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${_}(-3.4028234663852886e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${_}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(u){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${u}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.4028234663852886e+38f);
    for (var i = 0u; i < ${d}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${_}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${_}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(u){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${u}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${d}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${b.type.value}(${z}(1.0) / ${z}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${_}(x[offset + i]);
        x[offset + i] = ${b.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${a?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${b.type.value}(${z}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${d};${y};${u}`,inputDependencies:w},getShaderSource:T,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:n,z:t*r},programUniforms:m})}},Gc=(e,t,r,i,n,s,a,o,u)=>{let d=a+s.kvSequenceLength,p=[s.batchSize,s.numHeads,s.sequenceLength,d],f=e>1&&i,m=s.kvNumHeads?s.kvNumHeads:s.numHeads,y=f?[s.batchSize,m,d,s.headSize]:void 0,_=s.nReps?s.nReps:1,w=s.scale===0?1/Math.sqrt(s.headSize):s.scale,T=it(s.headSize),v=s.headSize/T,b=12,k={x:Math.ceil(d/b),y:Math.ceil(s.sequenceLength/b),z:s.batchSize*s.numHeads},S=[{type:12,data:s.sequenceLength},{type:12,data:v},{type:12,data:d},{type:12,data:s.numHeads},{type:12,data:s.headSize},{type:1,data:w},{type:12,data:a},{type:12,data:s.kvSequenceLength},{type:12,data:_}],I=f&&i&&N.size(i.dims)>0,z=["type","type"];I&&z.push("type"),n&&z.push("type"),o&&z.push("type"),u&&z.push("type");let O=[{dims:p,dataType:t.dataType,gpuDataType:0}];f&&O.push({dims:y,dataType:t.dataType,gpuDataType:0});let $=L=>{let V=W("q",t.dataType,t.dims,T),le=W("key",r.dataType,r.dims,T),ne=[V,le];if(I){let de=W("past_key",i.dataType,i.dims,T);ne.push(de)}n&&ne.push(W("attention_bias",n.dataType,n.dims));let ue=o?W("seq_lens",o.dataType,o.dims):void 0;ue&&ne.push(ue);let B=u?W("total_sequence_length_input",u.dataType,u.dims):void 0;B&&ne.push(B);let q=ce("output",t.dataType,p),Q=[q];f&&Q.push(ce("present_key",t.dataType,y,T));let te=kt(1,T),X=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${b}u;

  var<workgroup> tileQ: array<${V.type.storage}, ${b*b}>;
  var<workgroup> tileK: array<${V.type.storage}, ${b*b}>;
  ${L.registerUniforms(X).declareVariables(...ne,...Q)}
  ${L.mainStart([b,b,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${_===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${_===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${Kn(ue,B,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${I&&f?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${f?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${te}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${I&&f?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${f?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${te}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(T){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${T}`)}})()};
        output[outputIdx] = ${q.type.value} (sum * uniforms.alpha) + ${n?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${T};${n!==void 0};${i!==void 0};${e}`,inputDependencies:z},getRunData:()=>({outputs:O,dispatchGroup:k,programUniforms:S}),getShaderSource:$}},jc=(e,t,r,i,n,s,a=void 0,o=void 0)=>{let u=s+n.kvSequenceLength,d=n.nReps?n.nReps:1,p=n.vHiddenSize*d,f=e>1&&i,m=n.kvNumHeads?n.kvNumHeads:n.numHeads,y=f?[n.batchSize,m,u,n.headSize]:void 0,_=[n.batchSize,n.sequenceLength,p],w=12,T={x:Math.ceil(n.vHeadSize/w),y:Math.ceil(n.sequenceLength/w),z:n.batchSize*n.numHeads},v=[{type:12,data:n.sequenceLength},{type:12,data:u},{type:12,data:n.vHeadSize},{type:12,data:n.numHeads},{type:12,data:n.headSize},{type:12,data:p},{type:12,data:s},{type:12,data:n.kvSequenceLength},{type:12,data:d}],b=f&&i&&N.size(i.dims)>0,k=["type","type"];b&&k.push("type"),a&&k.push("type"),o&&k.push("type");let S=[{dims:_,dataType:t.dataType,gpuDataType:0}];f&&S.push({dims:y,dataType:t.dataType,gpuDataType:0});let I=z=>{let O=W("probs",t.dataType,t.dims),$=W("v",r.dataType,r.dims),L=[O,$];b&&L.push(W("past_value",i.dataType,i.dims));let V=a?W("seq_lens",a.dataType,a.dims):void 0;a&&L.push(V);let le=o?W("total_sequence_length_input",o.dataType,o.dims):void 0;o&&L.push(le);let ne=[ce("output",t.dataType,_)];f&&ne.push(ce("present_value",t.dataType,y));let ue=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${w}u;
  var<workgroup> tileQ: array<${O.type.value}, ${w*w}>;
  var<workgroup> tileV: array<${O.type.value}, ${w*w}>;
  ${z.registerUniforms(ue).declareVariables(...L,...ne)}
  ${z.mainStart([w,w,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${d===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${d===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${Kn(V,le,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${b&&f?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${f?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${O.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${b&&f?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${f?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${i!==void 0};${e}`,inputDependencies:k},getRunData:()=>({outputs:S,dispatchGroup:T,programUniforms:v}),getShaderSource:I}},xn=(e,t,r,i,n,s,a,o,u,d,p=void 0,f=void 0)=>{let m=Math.min(e.outputCount,1+(a?1:0)+(o?1:0)),y=m>1?d.pastSequenceLength:0,_=y+d.kvSequenceLength,w=u&&N.size(u.dims)>0?u:void 0,T=[t,r];m>1&&a&&N.size(a.dims)>0&&T.push(a),w&&T.push(w),p&&T.push(p),f&&T.push(f);let v=e.compute(Gc(m,t,r,a,w,d,y,p,f),{inputs:T,outputs:m>1?[-1,1]:[-1]})[0];e.compute(Fc(v,d.batchSize,d.numHeads,y,d.sequenceLength,_,p,f),{inputs:p&&f?[v,p,f]:[v],outputs:[]});let b=[v,i];m>1&&o&&N.size(o.dims)>0&&b.push(o),p&&b.push(p),f&&b.push(f),e.compute(jc(m,v,i,o,d,y,p,f),{inputs:b,outputs:m>1?[0,2]:[0]})},Kc=(e,t)=>{let r=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],i=t.sequenceLength,n=t.inputHiddenSize,s=t.headSize,a=12,o={x:Math.ceil(t.headSize/a),y:Math.ceil(t.sequenceLength/a),z:t.batchSize*t.numHeads},u=[e.inputs[0],e.inputs[1],e.inputs[2]],d=[{type:12,data:i},{type:12,data:n},{type:12,data:s},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],p=f=>{let m=ce("output_q",u[0].dataType,r),y=ce("output_k",u[0].dataType,r),_=ce("output_v",u[0].dataType,r),w=W("input",u[0].dataType,u[0].dims),T=W("weight",u[1].dataType,u[1].dims),v=W("bias",u[2].dataType,u[2].dims),b=w.type.storage,k=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${a}u;
  var<workgroup> tileInput: array<${b}, ${a*a}>;
  var<workgroup> tileWeightQ: array<${b}, ${a*a}>;
  var<workgroup> tileWeightK: array<${b}, ${a*a}>;
  var<workgroup> tileWeightV: array<${b}, ${a*a}>;
  ${f.registerUniforms(k).declareVariables(w,T,v,m,y,_)}
  ${f.mainStart([a,a,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${b}(0);
    var valueK = ${b}(0);
    var valueV = ${b}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:o,programUniforms:d}),getShaderSource:p},{inputs:u,outputs:[-1,-1,-1]})},Lg=(e,t)=>{let r=Hc(e.inputs,t),[i,n,s]=Kc(e,r);return xn(e,i,n,s,e.inputs[4],void 0,void 0,void 0,e.inputs[5],r)}}),Yc,Qc,Zc,Wg,m1=K(()=>{Ft(),be(),ve(),nt(),$e(),Yc=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let r=(i,n,s)=>{let a=n.length;if(a!==i.length)throw new Error(`${s}: num dimensions != ${a}`);n.forEach((o,u)=>{if(o!==i[u])throw new Error(`${s}: dim[${u}] do not match`)})};if(e[0].dims.length>1){let i=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);r(e[1].dims,i,"Invalid input scale"),r(e[2].dims,i,"Invalid input B"),r(e[3].dims,i,"Invalid input mean"),r(e[4].dims,i,"Invalid input var")}else r(e[1].dims,[1],"Invalid input scale"),r(e[2].dims,[1],"Invalid input B"),r(e[3].dims,[1],"Invalid input mean"),r(e[4].dims,[1],"Invalid input var")},Qc=(e,t)=>{let{epsilon:r,spatial:i,format:n}=t,s=e[0].dims,a=i?it(s[s.length-1]):1,o=n==="NHWC"&&s.length>1?a:1,u=N.size(s)/a,d=i,p=d?s.length:s,f=W("x",e[0].dataType,e[0].dims,a),m=W("scale",e[1].dataType,e[1].dims,o),y=W("bias",e[2].dataType,e[2].dims,o),_=W("inputMean",e[3].dataType,e[3].dims,o),w=W("inputVar",e[4].dataType,e[4].dims,o),T=ce("y",e[0].dataType,p,a),v=()=>{let k="";if(i)k=`let cOffset = ${s.length===1?"0u":n==="NHWC"?`outputIndices[${s.length-1}] / ${a}`:"outputIndices[1]"};`;else if(n==="NCHW")k=`
            ${T.indicesSet("outputIndices","0","0")}
            let cOffset = ${T.indicesToOffset("outputIndices")};`;else{k=`var cIndices = ${m.type.indices}(0);
                       cIndices[0] = outputIndices[${s.length-1}];`;for(let S=1;S<m.rank;S++)k+=`cIndices[${S}] = outputIndices[${S}];`;k+=`let cOffset = ${m.indicesToOffset("cIndices")};`}return k},b=k=>`
  const epsilon = ${r};
  ${k.registerUniform("outputSize","u32").declareVariables(f,m,y,_,w,T)}
  ${k.mainStart()}
  ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${T.offsetToIndices(`global_idx * ${a}`)};
    ${v()}
    let scale = ${m.getByOffset("cOffset")};
    let bias = ${y.getByOffset("cOffset")};
    let inputMean = ${_.getByOffset("cOffset")};
    let inputVar = ${w.getByOffset("cOffset")};
    let x = ${f.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${T.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${i}_${a}`,inputDependencies:d?["rank","type","type","type","type"]:void 0},getShaderSource:b,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:d?[{type:12,data:u},...he(s)]:[{type:12,data:u}]})}},Zc=e=>Le(e),Wg=(e,t)=>{let{inputs:r,outputCount:i}=e,n=Zc({...t,outputCount:i});if(Ge.webgpu.validateInputContent&&Yc(r,n),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(Qc(r,n))}}),Xc,Jc,qg,g1=K(()=>{ve(),$e(),Xc=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Jc=e=>{let t=e[0].dims,r=e[0].dims[2],i=N.size(t)/4,n=e[0].dataType,s=W("input",n,t,4),a=W("bias",n,[r],4),o=W("residual",n,t,4),u=ce("output",n,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)}}),getShaderSource:d=>`
  const channels = ${r}u / 4;
  ${d.declareVariables(s,a,o,u)}

  ${d.mainStart()}
    ${d.guardAgainstOutOfBoundsWorkgroupSizes(i)}
    let value = ${s.getByOffset("global_idx")}
      + ${a.getByOffset("global_idx % channels")} + ${o.getByOffset("global_idx")};
    ${u.setByOffset("global_idx","value")}
  }`}},qg=e=>{Xc(e.inputs),e.compute(Jc(e.inputs))}}),ep,Ue,Vg,Hg,Fg,Gg,jg,Kg,Yg,Qg,Zg,tp,Xg,Jg,ey,ty,sn,ry,us,iy,ny,sy,ay,oy,uy,ly,dy,cy,py,fy,hy,my,gy,yy,_y,Ma,by,Ao,Oo,wy,vy,$y,rp,ip,xy,xu=K(()=>{be(),ve(),nt(),$e(),ep=(e,t,r,i,n,s,a)=>{let o=Math.ceil(t/4),u="";typeof n=="string"?u=`${n}(a)`:u=n("a");let d=W("inputData",r,[o],4),p=ce("outputData",i,[o],4),f=[{name:"vec_size",type:"u32"}];return a&&f.push(...a),`
      ${e.registerUniforms(f).declareVariables(d,p)}

  ${s??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${d.getByOffset("global_idx")};
    ${p.setByOffset("global_idx",u)}
  }`},Ue=(e,t,r,i,n,s=e.dataType,a,o)=>{let u=[{type:12,data:Math.ceil(N.size(e.dims)/4)}];return a&&u.push(...a),{name:t,shaderCache:{hint:n,inputDependencies:["type"]},getShaderSource:d=>ep(d,N.size(e.dims),e.dataType,s,r,i,o),getRunData:d=>({outputs:[{dims:e.dims,dataType:s}],dispatchGroup:{x:Math.ceil(N.size(d[0].dims)/64/4)},programUniforms:u})}},Vg=e=>{e.compute(Ue(e.inputs[0],"Abs","abs"))},Hg=e=>{e.compute(Ue(e.inputs[0],"Acos","acos"))},Fg=e=>{e.compute(Ue(e.inputs[0],"Acosh","acosh"))},Gg=e=>{e.compute(Ue(e.inputs[0],"Asin","asin"))},jg=e=>{e.compute(Ue(e.inputs[0],"Asinh","asinh"))},Kg=e=>{e.compute(Ue(e.inputs[0],"Atan","atan"))},Yg=e=>{e.compute(Ue(e.inputs[0],"Atanh","atanh"))},Qg=e=>Le(e),Zg=(e,t)=>{let r;switch(t.to){case 10:r="vec4<f16>";break;case 1:r="vec4<f32>";break;case 12:r="vec4<u32>";break;case 6:r="vec4<i32>";break;case 9:r="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(Ue(e.inputs[0],"Cast",r,void 0,t.cacheKey,t.to))},tp=e=>{let t,r,i=e.length>=2&&e[1].data!==0,n=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=i?e[1].getFloat32Array()[0]:-34028234663852886e22,r=n?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=i?e[1].getUint16Array()[0]:64511,r=n?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return Le({min:t,max:r})},Xg=(e,t)=>{let r=t||tp(e.inputs),i=kt(e.inputs[0].dataType);e.compute(Ue(e.inputs[0],"Clip",n=>`clamp(${n}, vec4<${i}>(uniforms.min), vec4<${i}>(uniforms.max))`,void 0,r.cacheKey,void 0,[{type:e.inputs[0].dataType,data:r.min},{type:e.inputs[0].dataType,data:r.max}],[{name:"min",type:i},{name:"max",type:i}]),{inputs:[0]})},Jg=e=>{e.compute(Ue(e.inputs[0],"Ceil","ceil"))},ey=e=>{e.compute(Ue(e.inputs[0],"Cos","cos"))},ty=e=>{e.compute(Ue(e.inputs[0],"Cosh","cosh"))},sn=e=>Le(e),ry=(e,t)=>{let r=kt(e.inputs[0].dataType);e.compute(Ue(e.inputs[0],"Elu",i=>`elu_vf32(${i})`,`
  const elu_alpha_ = ${r}(${t.alpha});

  fn elu_f32(a: ${r}) -> ${r} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${r}>) -> vec4<${r}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},us=(e="f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,iy=e=>{let t=kt(e.inputs[0].dataType);e.compute(Ue(e.inputs[0],"Erf",r=>`erf_vf32(${r})`,us(t)))},ny=e=>{e.compute(Ue(e.inputs[0],"Exp","exp"))},sy=e=>{e.compute(Ue(e.inputs[0],"Floor","floor"))},ay=e=>{let t=kt(e.inputs[0].dataType);e.compute(Ue(e.inputs[0],"Gelu",r=>`0.5 * ${r} * (1.0 + erf_vf32(${r} * 0.7071067811865475))`,us(t)))},oy=(e,t)=>{let r=kt(e.inputs[0].dataType);e.compute(Ue(e.inputs[0],"LeakyRelu",i=>`select(leaky_relu_alpha_ * ${i}, ${i}, ${i} >= vec4<${r}>(0.0))`,`const leaky_relu_alpha_ = ${r}(${t.alpha});`,t.cacheKey))},uy=e=>{e.compute(Ue(e.inputs[0],"Not",t=>`!${t}`))},ly=e=>{e.compute(Ue(e.inputs[0],"Neg",t=>`-${t}`))},dy=e=>{e.compute(Ue(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},cy=e=>{let t=kt(e.inputs[0].dataType);e.compute(Ue(e.inputs[0],"Relu",r=>`select(vec4<${t}>(0.0), ${r}, ${r} > vec4<${t}>(0.0))`))},py=e=>{e.compute(Ue(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},fy=e=>Le(e),hy=(e,t)=>{let r=kt(e.inputs[0].dataType);e.compute(Ue(e.inputs[0],"HardSigmoid",i=>`max(vec4<${r}>(0.0), min(vec4<${r}>(1.0), ${t.alpha} * ${i} + vec4<${r}>(${t.beta})))`,void 0,t.cacheKey))},my=e=>{e.compute(Ue(e.inputs[0],"Sin","sin"))},gy=e=>{e.compute(Ue(e.inputs[0],"Sinh","sinh"))},yy=e=>{e.compute(Ue(e.inputs[0],"Sqrt","sqrt"))},_y=e=>{e.compute(Ue(e.inputs[0],"Tan","tan"))},Ma=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,by=e=>{e.compute(Ue(e.inputs[0],"Tanh",Ma))},Ao=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${Ma("v")};
}
`,Oo=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,wy=e=>{let t=kt(e.inputs[0].dataType);e.compute(Ue(e.inputs[0],"FastGelu",Oo,Ao(t),void 0,e.inputs[0].dataType))},vy=(e,t)=>{let r=kt(e.inputs[0].dataType);return e.compute(Ue(e.inputs[0],"ThresholdedRelu",i=>`select(vec4<${r}>(0.0), ${i}, ${i} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${r}>(${t.alpha});`,t.cacheKey)),0},$y=e=>{e.compute(Ue(e.inputs[0],"Log","log"))},rp=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,ip=e=>`quick_gelu_impl(${e})`,xy=(e,t)=>{let r=kt(e.inputs[0].dataType);e.compute(Ue(e.inputs[0],"QuickGelu",ip,rp(r,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),np,sp,Sy,y1=K(()=>{ve(),$e(),xu(),np=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},sp=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let r=W("input",e[0].dataType,e[0].dims,4),i=W("bias",e[0].dataType,[e[0].dims[2]],4),n=ce("output",e[0].dataType,t,4),s=N.size(t)/4,a=ht(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)}}),getShaderSource:o=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${o.declareVariables(r,i,n)}

  ${us(a)}

  ${o.mainStart()}
    ${o.guardAgainstOutOfBoundsWorkgroupSizes(s)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${n.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},Sy=e=>{np(e.inputs),e.compute(sp(e.inputs))}}),ap,op,Zt,Ty,ky,Iy,Ey,Cy,zy,Ay,Oy,Ry,My,_1=K(()=>{be(),ve(),$e(),ap=(e,t,r,i,n,s,a,o,u,d,p,f)=>{let m,y;typeof o=="string"?m=y=(b,k)=>`${o}((${b}),(${k}))`:typeof o=="function"?m=y=o:(m=o.scalar,y=o.vector);let _=ce("outputData",p,i.length,4),w=W("aData",u,t.length,4),T=W("bData",d,r.length,4),v;if(n)if(s){let b=N.size(t)===1,k=N.size(r)===1,S=t.length>0&&t[t.length-1]%4===0,I=r.length>0&&r[r.length-1]%4===0;b||k?v=_.setByOffset("global_idx",y(b?`${w.type.value}(${w.getByOffset("0")}.x)`:w.getByOffset("global_idx"),k?`${T.type.value}(${T.getByOffset("0")}.x)`:T.getByOffset("global_idx"))):v=`
            let outputIndices = ${_.offsetToIndices("global_idx * 4u")};
            let offsetA = ${w.broadcastedIndicesToOffset("outputIndices",_)};
            let offsetB = ${T.broadcastedIndicesToOffset("outputIndices",_)};
            ${_.setByOffset("global_idx",y(a||S?w.getByOffset("offsetA / 4u"):`${w.type.value}(${w.getByOffset("offsetA / 4u")}[offsetA % 4u])`,a||I?T.getByOffset("offsetB / 4u"):`${T.type.value}(${T.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else v=_.setByOffset("global_idx",y(w.getByOffset("global_idx"),T.getByOffset("global_idx")));else{if(!s)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let b=(k,S,I="")=>{let z=`aData[indexA${S}][componentA${S}]`,O=`bData[indexB${S}][componentB${S}]`;return`
            let outputIndices${S} = ${_.offsetToIndices(`global_idx * 4u + ${S}u`)};
            let offsetA${S} = ${w.broadcastedIndicesToOffset(`outputIndices${S}`,_)};
            let offsetB${S} = ${T.broadcastedIndicesToOffset(`outputIndices${S}`,_)};
            let indexA${S} = offsetA${S} / 4u;
            let indexB${S} = offsetB${S} / 4u;
            let componentA${S} = offsetA${S} % 4u;
            let componentB${S} = offsetB${S} % 4u;
            ${k}[${S}] = ${I}(${m(z,O)});
          `};p===9?v=`
            var data = vec4<u32>(0);
            ${b("data",0,"u32")}
            ${b("data",1,"u32")}
            ${b("data",2,"u32")}
            ${b("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:v=`
            ${b("outputData[global_idx]",0)}
            ${b("outputData[global_idx]",1)}
            ${b("outputData[global_idx]",2)}
            ${b("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(w,T,_)}

        ${f??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${v}
      }`},op=(e,t,r,i,n,s,a=r.dataType)=>{let o=r.dims.map(Number),u=i.dims.map(Number),d=!N.areEqual(o,u),p=o,f=N.size(o),m=!1,y=!1,_=[d];if(d){let w=zi.calcShape(o,u,!1);if(!w)throw new Error("Can't perform binary op on the given tensors");p=w.slice(),f=N.size(p);let T=N.size(o)===1,v=N.size(u)===1,b=o.length>0&&o[o.length-1]%4===0,k=u.length>0&&u[u.length-1]%4===0;_.push(T),_.push(v),_.push(b),_.push(k);let S=1;for(let I=1;I<p.length;I++){let z=o[o.length-I],O=u[u.length-I];if(z===O)S*=z;else break}S%4===0?(y=!0,m=!0):(T||v||b||k)&&(m=!0)}else m=!0;return _.push(m),{name:e,shaderCache:{hint:t+_.map(w=>w.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:w=>ap(w,o,u,p,m,d,y,n,r.dataType,i.dataType,a,s),getRunData:()=>({outputs:[{dims:p,dataType:a}],dispatchGroup:{x:Math.ceil(f/64/4)},programUniforms:[{type:12,data:Math.ceil(N.size(p)/4)},...he(o,u,p)]})}},Zt=(e,t,r,i,n,s)=>{e.compute(op(t,n??"",e.inputs[0],e.inputs[1],r,i,s))},Ty=e=>{Zt(e,"Add",(t,r)=>`${t}+${r}`)},ky=e=>{Zt(e,"Div",(t,r)=>`${t}/${r}`)},Iy=e=>{Zt(e,"Equal",{scalar:(t,r)=>`u32(${t}==${r})`,vector:(t,r)=>`vec4<u32>(${t}==${r})`},void 0,void 0,9)},Ey=e=>{Zt(e,"Mul",(t,r)=>`${t}*${r}`)},Cy=e=>{let t=W("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;Zt(e,"Pow",{scalar:(r,i)=>`pow_custom(${r},${i})`,vector:(r,i)=>`pow_vector_custom(${r},${i})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},zy=e=>{Zt(e,"Sub",(t,r)=>`${t}-${r}`)},Ay=e=>{Zt(e,"Greater",{scalar:(t,r)=>`u32(${t}>${r})`,vector:(t,r)=>`vec4<u32>(${t}>${r})`},void 0,void 0,9)},Oy=e=>{Zt(e,"Less",{scalar:(t,r)=>`u32(${t}<${r})`,vector:(t,r)=>`vec4<u32>(${t}<${r})`},void 0,void 0,9)},Ry=e=>{Zt(e,"GreaterOrEqual",{scalar:(t,r)=>`u32(${t}>=${r})`,vector:(t,r)=>`vec4<u32>(${t}>=${r})`},void 0,void 0,9)},My=e=>{Zt(e,"LessOrEqual",{scalar:(t,r)=>`u32(${t}<=${r})`,vector:(t,r)=>`vec4<u32>(${t}<=${r})`},void 0,void 0,9)}}),up,lp,dp,cp,By,Ny,b1=K(()=>{be(),ve(),nt(),$e(),up=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let r=0,i=e[r],n=i.dataType,s=i.dims.length;e.forEach((a,o)=>{if(o!==r){if(a.dataType!==n)throw new Error("input tensors should be one type");if(a.dims.length!==s)throw new Error("input tensors should have the same shape");a.dims.forEach((u,d)=>{if(d!==t&&u!==i.dims[d])throw new Error("non concat dimensions must match")})}})},lp=(e,t)=>`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${e}u>(${t});
    for (var i: u32 = 0u; i < ${e}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${e}u;
  }`,dp=(e,t)=>{let r=e.length,i=[];for(let n=0;n<r;++n){let s=t.setByOffset("global_idx",e[n].getByIndices("indices"));r===1?i.push(s):n===0?i.push(`if (inputIndex == ${n}u) { ${s} }`):n===r-1?i.push(`else { ${s} }`):i.push(`else if (inputIndex == ${n}) { ${s} }`)}return i.join(`
`)},cp=(e,t,r,i)=>{let n=N.size(r),s=new Array(e.length),a=new Array(e.length),o=0,u=[],d=[],p=[{type:12,data:n}];for(let w=0;w<e.length;++w)o+=e[w].dims[t],s[w]=o,d.push(e[w].dims.length),a[w]=W(`input${w}`,i,d[w]),u.push("rank"),p.push({type:12,data:s[w]});for(let w=0;w<e.length;++w)p.push(...he(e[w].dims));p.push(...he(r));let f=ce("output",i,r.length),m=f.indicesGet("indices",t),y=Array.from(Array(s.length).keys()).map(w=>`uniforms.sizeInConcatAxis${w}`).join(","),_=w=>`

  ${(()=>{w.registerUniform("outputSize","u32");for(let T=0;T<e.length;T++)w.registerUniform(`sizeInConcatAxis${T}`,"u32");return w.declareVariables(...a,f)})()}

  ${lp(s.length,y)}

  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${f.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${m});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${s.length}u>(${y});
      ${m} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${dp(a,f)}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:u},getRunData:()=>({outputs:[{dims:r,dataType:i}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:p}),getShaderSource:_}},By=(e,t)=>{let r=e.inputs,i=r[0].dims,n=N.normalizeAxis(t.axis,i.length);up(r,n);let s=i.slice();s[n]=r.reduce((o,u)=>o+(u.dims.length>n?u.dims[n]:0),0);let a=r.filter(o=>N.size(o.dims)>0);e.compute(cp(a,n,s,r[0].dataType),{inputs:a})},Ny=e=>Le({axis:e.axis})}),di,ci,pi,Su,mi=K(()=>{be(),ve(),di=(e,t,r="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${r}(uniforms.clip_min)), ${t}(${r}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${r}(uniforms.alpha) * value + ${r}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${r}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},ci=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},pi=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},Su=e=>{let t=e?.activation||"";if(t==="HardSigmoid"){let[r,i]=e?.activation_params||[.2,.5];return{activation:t,alpha:r,beta:i}}else if(t==="Clip"){let[r,i]=e?.activation_params||[ug,lg];return{activation:t,clipMax:i,clipMin:r}}else if(t==="LeakyRelu"){let[r]=e?.activation_params||[.01];return{activation:t,alpha:r}}return{activation:t}}}),yt,Dy,Tu=K(()=>{yt=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},Dy=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),Py,w1=K(()=>{Py=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),mn,ku,Iu=K(()=>{be(),ve(),$e(),mi(),mn=(e,t,r,i,n)=>{let s=i-r;return`
      ${Array.from({length:r}).map((a,o)=>`
      if (${fe(t.shape,o,t.rank)} != 1) {
        ${t.indicesSet(e,o,fe(n,o+s,i))}
      } else {
        ${t.indicesSet(e,o,0)}
      }`).join("")}
`},ku=(e,t,r,i,n=!1,s)=>{let a=e[0].dims,o=e[1].dims,u=a[a.length-2],d=o[o.length-1],p=a[a.length-1],f=it(d),m=it(p),y=it(u),_=N.size(r)/f/y,w=e.length>2,T=i?i.slice(0,-2):r.slice(0,-2),v=[N.size(T),u,d],b=[{type:12,data:_},{type:12,data:u},{type:12,data:d},{type:12,data:p}];ci(t,b),b.push(...he(T,a,o)),w&&b.push(...he(e[2].dims)),b.push(...he(v));let k=S=>{let I=wu("batch_dims",e[0].dataType,T.length),z=W("a",e[0].dataType,a.length,m),O=W("b",e[1].dataType,o.length,f),$=ce("output",e[0].dataType,v.length,f),L=ht($.type.tensor),V=di(t,$.type.value,L),le=[z,O],ne="";if(w){let q=n?f:1;le.push(W("bias",e[2].dataType,e[2].dims.length,q)),ne=`${n?`value += bias[col / ${q}];`:`value += ${$.type.value}(bias[row + i]);`}`}let ue=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];pi(t,ue);let B=()=>{let q=`var a_data: ${z.type.value};`;for(let Q=0;Q<m;Q++)q+=`
              let b_data${Q} = b[(b_offset + (k + ${Q}) * uniforms.N + col) / ${f}];`;for(let Q=0;Q<y;Q++){q+=`a_data = a[(a_offset + (row + ${Q}) * uniforms.K + k) / ${m}];`;for(let te=0;te<m;te++)q+=`
            values[${Q}] = fma(${O.type.value}(a_data${m===1?"":`[${te}]`}), b_data${te}, values[${Q}]);
`}return q};return`
  ${S.registerUniforms(ue).registerInternalVariables(I).declareVariables(...le,$)}
  ${S.mainStart()}
    ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${f})) * ${f};
    var index1 = global_idx / (uniforms.N / ${f});
    let stride1 = uniforms.M / ${y};
    let row = (index1 % stride1) * ${y};
    let batch = index1 / stride1;

    ${r.length===2?"":`let batch_indices = ${I.offsetToIndices("batch")};`}

    var a_indices: ${z.type.indices};
    ${mn("a_indices",z,z.rank-2,I.rank,"batch_indices")}
    ${z.indicesSet("a_indices",z.rank-2,0)}
    ${z.indicesSet("a_indices",z.rank-1,0)}
    let a_offset = ${z.indicesToOffset("a_indices")};

    var b_indices: ${O.type.indices};
    ${mn("b_indices",O,O.rank-2,I.rank,"batch_indices")}
    ${O.indicesSet("b_indices",O.rank-2,0)}
    ${O.indicesSet("b_indices",O.rank-1,0)}
    let b_offset = ${O.indicesToOffset("b_indices")};
    var values: array<${$.type.value}, ${y}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${m}) {
      ${B()}
    }
    for (var i = 0u; i < ${y}u; i++) {
      var value = values[i];
      ${ne}
      ${V}
      let cur_indices = ${$.type.indices}(batch, row + i, col);
      let offset = ${$.indicesToOffset("cur_indices")};
      ${$.setByOffset(`offset / ${f}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${f};${m};${y};${n}`,inputDependencies:w?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:s?s(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:b}),getShaderSource:k}}}),pp,fp,Ro,Ba,hp,Mo,mp,vs,Eu=K(()=>{be(),ve(),$e(),mi(),Iu(),Tu(),pp=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,fp=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,Ro=(e,t,r="f32",i,n=!1,s=32,a=!1,o=32)=>{let u=t[1]*e[1],d=t[0]*e[0],p=n?u:s,f=n?s:u,m=p/t[0],y=s/t[1];if(!((n&&m===4&&e[1]===4||!n&&(m===3||m===4))&&p%t[0]===0&&s%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${n} is true, innerElementSize ${m} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${m} must be 3 or 4.
  tileAWidth ${p} must be divisible by workgroupSize[0]${t[0]}. tileInner ${s} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${m}<${r}>, ${p/m}>, ${f}>;
var<workgroup> mm_Bsub: array<array<vec4<${r}>, ${d/e[0]}>, ${s}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${m};
const tileInner = ${s};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${a?"0":"i32(globalId.z)"};
  ${i?`let batchIndices = ${i.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${u};

  let num_tiles = ${a?`${Math.ceil(o/s)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${a?`i32(globalId.z) * ${o}`:"0"};

  var acc: array<vec4<${r}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${y};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${pp(n,i)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${y}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${i?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${m===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${fp(n,m)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},Ba=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,hp=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",Mo=(e,t,r="f32",i,n=!1,s=32,a=!1,o=32,u=!1)=>{let d=e[1]*t[1],p=e[0]*t[0],f=n?d:s,m=n?s:d;if(!(m%t[1]===0&&f%t[0]===0&&s%t[1]===0))throw new Error(`tileAHight ${m} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${f} must be divisible by workgroupSize[0]${t[0]}, tileInner ${s} must be divisible by workgroupSize[1]${t[1]}`);let y=m/t[1],_=f/t[0],w=s/t[1],T=u?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${d};
    let globalColStart = i32(workgroupId.x) * ${p};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${m}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${f}; inputCol = inputCol + ${t[0]}) {
          ${Ba(n,i)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${s}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${p}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${i?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${r}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${n?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${d};

let tileRowA = i32(localId.y) * ${y};
let tileColA = i32(localId.x) * ${_};
let tileRowB = i32(localId.y) * ${w};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${y}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${_}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${Ba(n,i)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${w}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${i?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${r}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${hp(n)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${r}, ${f}>, ${m}>;
  var<workgroup> mm_Bsub : array<array<${r}, ${p}>, ${s}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${s};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${a?"0":"i32(globalId.z)"};
    ${i?`let batchIndices = ${i.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${a?`${Math.ceil(o/s)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${a?`i32(globalId.z) * ${o}`:"0"};

    var acc : array<array<${r}, colPerThread>, rowPerThread>;
    ${T}
  }
`},mp=(e,t,r,i,n=!1)=>{let[s,a,o,u]=i,d=ht(i[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${s.type.indices}) -> ${yt(e,d)} {
      var value = ${yt(e,d)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${a.type.indices};
        ${mn("aIndices",a,a.rank-2,s.rank,"batchIndices")}
        ${a.indicesSet("aIndices",a.rank-2,"u32(row)")}
        ${a.indicesSet("aIndices",a.rank-1,"u32(colIn)")}
        value = ${a.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${s.type.indices}) -> ${yt(e,d)} {
      var value = ${yt(e,d)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${o.type.indices};
        ${mn("bIndices",o,o.rank-2,s.rank,"batchIndices")}
        ${o.indicesSet("bIndices",o.rank-2,"u32(row)")}
        ${o.indicesSet("bIndices",o.rank-1,"u32(colIn)")}
        value = ${o.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${yt(e,d)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${n?"bias[colIn]":`${yt(e,d)}(bias[row])`};`:""}
        ${r}
        ${u.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},vs=(e,t,r,i,n=!1,s)=>{let a=e[0].dims,o=e[1].dims,u=a.slice(0,-2),d=o.slice(0,-2),p=i?i.slice(0,-2):r.slice(0,-2),f=N.size(p),m=a[a.length-2],y=a[a.length-1],_=o[o.length-1],w=y%4===0&&_%4===0,T=m<=8?[4,1,1]:[4,4,1],v=[8,8,1],b=[Math.ceil(_/v[0]/T[0]),Math.ceil(m/v[1]/T[1]),Math.ceil(f/v[2]/T[2])],k=w?4:1,S=[...u,m,y/k],I=S.length,z=[...d,y,_/k],O=z.length,$=[f,m,_/k],L=[{type:6,data:m},{type:6,data:_},{type:6,data:y}];ci(t,L),L.push(...he(p,S,z));let V=["rank","rank"],le=e.length>2;le&&(L.push(...he(e[2].dims)),V.push("rank")),L.push(...he($));let ne=ue=>{let B=p.length,q=wu("batchDims",e[0].dataType,B,1),Q=ht(e[0].dataType),te=W("a",e[0].dataType,I,k),X=W("b",e[1].dataType,O,k),de=ce("result",e[0].dataType,$.length,k),Ie=[te,X];if(le){let lt=n?k:1;Ie.push(W("bias",e[2].dataType,e[2].dims.length,lt))}let P=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];pi(t,P);let Z=ht(de.type.tensor),ye=di(t,de.type.value,Z),xe=mp(k,le,ye,[q,te,X,de],n);return`
  ${ue.registerUniforms(P).registerInternalVariables(q).declareVariables(...Ie,de)}
  ${xe}
  ${w?Ro(T,v,Q,q):Mo(T,v,Q,q)}
                   `};return{name:"MatMul",shaderCache:{hint:`${T};${t.activation};${w};${n}`,inputDependencies:V},getRunData:()=>({outputs:[{dims:s?s(r):r,dataType:e[0].dataType}],dispatchGroup:{x:b[0],y:b[1],z:b[2]},programUniforms:L}),getShaderSource:ne}}}),gp,Uy,v1=K(()=>{be(),Br(),$e(),mi(),Tu(),w1(),Eu(),gp=(e,t,r,i,n=!1,s,a=4,o=4,u=4,d="f32")=>{let p=L=>{switch(L){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${d}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${L} is not supported.`)}},f=L=>{switch(L){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${L} is not supported.`)}},m=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,y=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,_=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",w=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",T=e?"row":"col",v=e?"col":"row",b=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${T} / outWidth;
    let outCol = ${T} % outWidth;

    let WRow = ${v} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${v} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${v} % inChannels;
    var resData = ${yt(a,d)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${_} && xCol >= 0 && xCol < ${w}) {
      ${m}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${p(a)}
    }
    return resData;`,k=e?t&&i?`
    let col = colIn * ${a};
    ${b}`:`
    let col = colIn * ${a};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${b}
    }
    return ${yt(a,d)}(0.0);`:i&&r?`
    let col = colIn * ${a};
    ${b}`:`
    let col = colIn * ${a};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${b}
    }
    return ${yt(a,d)}(0.0);`,S=e?i&&r?f(o):`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${f(o)}
    }
    return ${yt(o,d)}(0.0);`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${f(o)}
    }
    return ${yt(o,d)}(0.0);`,I=yt(u,d),z=yt(e?a:o,d),O=yt(e?o:a,d),$=di(s,I,d);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${z} {
      ${e?k:S}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${O} {
      ${e?S:k}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${I}) {
      let col = colIn * ${u};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${y}
      ${Dy(n)}
      ${$}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},Uy=(e,t,r,i,n,s,a,o,u)=>{let d=t.format==="NHWC",p=d?e[0].dims[3]:e[0].dims[1],f=r[0],m=d?r[2]:r[3],y=d?r[1]:r[2],_=d?r[3]:r[1],w=d&&(p%4===0||p%3===0)&&_%4===0,T=d?_:m*y,v=d?m*y:_,b=[8,8,1],k=i<=8?[4,1,1]:[4,4,1],S=[Math.ceil(T/b[0]/k[0]),Math.ceil(v/b[1]/k[1]),Math.ceil(f/b[2]/k[2])];Ne("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${S}`);let I=w?d&&p%4!==0?3:4:1,z=b[1]*k[1],O=b[0]*k[0],$=Math.max(b[0]*I,b[1]),L=i%z===0,V=n%O===0,le=s%$===0,ne=w?[I,4,4]:[1,1,1],ue=[{type:6,data:i},{type:6,data:n},{type:6,data:s},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];ci(t,ue),ue.push(...he(e[0].dims,e[1].dims));let B=["rank","rank"];a&&(ue.push(...he(e[2].dims)),B.push("rank")),ue.push(...he(r));let q=Q=>{let te=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];pi(t,te);let X=w?4:1,de=ht(e[0].dataType),Ie=`
      fn setOutputAtIndex(flatIndex : i32, value : ${w?`vec4<${de}>`:de}) {
        result[flatIndex] = ${w?`vec4<${de}>`:de}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${w?`vec4<${de}>`:de}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${w?"/ 4":""}, value);
      }`,P=W("x",e[0].dataType,e[0].dims.length,I===3?1:I),Z=W("w",e[1].dataType,e[1].dims.length,X),ye=[P,Z],xe=ce("result",e[0].dataType,r.length,X);if(a){let lt=W("bias",e[2].dataType,e[2].dims.length,X);ye.push(lt),Ie+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${w?`vec4<${de}>`:de} {
          return bias[coords.${d?"w":"y"}${w?"/ 4":""}];
        }`}return`
        ${Py("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${Q.registerUniforms(te).declareVariables(...ye,xe)}
        ${Ie}
        ${gp(d,L,V,le,a,t,ne[0],ne[1],ne[2],de)}
        ${w?Ro(k,b,de,void 0,!d,$):Mo(k,b,de,void 0,!d,$,!1,void 0,o)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${I};${w};${L};${V};${le};${z};${O};${$}`,inputDependencies:B},getRunData:()=>({outputs:[{dims:u?u(r):r,dataType:e[0].dataType}],dispatchGroup:{x:S[0],y:S[1],z:S[2]},programUniforms:ue}),getShaderSource:q}}}),yp,Na,Ki,_p,Da,bp,Ly,Wy,$1=K(()=>{be(),Br(),ve(),$e(),mi(),Tu(),yp=e=>{let t=1;for(let r=0;r<e.length;r++)t*=e[r];return t},Na=e=>typeof e=="number"?[e,e,e]:e,Ki=(e,t)=>t<=1?e:e+(e-1)*(t-1),_p=(e,t,r,i=1)=>{let n=Ki(t,i);return Math.floor((e[0]*(r-1)-r+n)/2)},Da=(e,t,r,i,n)=>{n==null&&(n=_p(e,t[0],i[0]));let s=[0,0,0,r];for(let a=0;a<3;a++)e[a]+2*n>=t[a]&&(s[a]=Math.trunc((e[a]-t[a]+2*n)/i[a]+1));return s},bp=(e,t,r,i,n,s,a,o,u,d)=>{let p,f,m,y;if(e==="VALID"&&(e=0),typeof e=="number"){p={top:e,bottom:e,left:e,right:e,front:e,back:e};let _=Da([t,r,i,1],[o,u,d],1,[n,s,a],e);f=_[0],m=_[1],y=_[2]}else if(Array.isArray(e)){if(!e.every((w,T,v)=>w===v[0]))throw Error(`Unsupported padding parameter: ${e}`);p={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let _=Da([t,r,i,1],[o,u,d],1,[n,s,a],e[0]);f=_[0],m=_[1],y=_[2]}else if(e==="SAME_UPPER"){f=Math.ceil(t/n),m=Math.ceil(r/s),y=Math.ceil(i/a);let _=(f-1)*n+o-t,w=(m-1)*s+u-r,T=(y-1)*a+d-i,v=Math.floor(_/2),b=_-v,k=Math.floor(w/2),S=w-k,I=Math.floor(T/2),z=T-I;p={top:k,bottom:S,left:I,right:z,front:v,back:b}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:p,outDepth:f,outHeight:m,outWidth:y}},Ly=(e,t,r,i,n,s=!1,a="channelsLast")=>{let o,u,d,p,f;if(a==="channelsLast")[o,u,d,p,f]=e;else if(a==="channelsFirst")[o,f,u,d,p]=e;else throw new Error(`Unknown dataFormat ${a}`);let[m,,y,_,w]=t,[T,v,b]=Na(r),[k,S,I]=Na(i),z=Ki(y,k),O=Ki(_,S),$=Ki(w,I),{padInfo:L,outDepth:V,outHeight:le,outWidth:ne}=bp(n,u,d,p,T,v,b,z,O,$),ue=s?m*f:m,B=[0,0,0,0,0];return a==="channelsFirst"?B=[o,ue,V,le,ne]:a==="channelsLast"&&(B=[o,V,le,ne,ue]),{batchSize:o,dataFormat:a,inDepth:u,inHeight:d,inWidth:p,inChannels:f,outDepth:V,outHeight:le,outWidth:ne,outChannels:ue,padInfo:L,strideDepth:T,strideHeight:v,strideWidth:b,filterDepth:y,filterHeight:_,filterWidth:w,effectiveFilterDepth:z,effectiveFilterHeight:O,effectiveFilterWidth:$,dilationDepth:k,dilationHeight:S,dilationWidth:I,inShape:e,outShape:B,filterShape:t}},Wy=(e,t,r,i,n,s)=>{let a=s==="channelsLast";a?e[0].dims[3]:e[0].dims[1];let o=[64,1,1],u={x:r.map((T,v)=>v)},d=[Math.ceil(yp(u.x.map(T=>r[T]))/o[0]),1,1];Ne("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${d}`);let p=1,f=N.size(r),m=[{type:12,data:f},{type:12,data:i},{type:12,data:n},{type:12,data:t.strides},{type:12,data:t.dilations}];ci(t,m),m.push(...he(e[0].dims,e[1].dims));let y=["rank","rank"],_=e.length===3;_&&(m.push(...he(e[2].dims)),y.push("rank")),m.push(...he(r));let w=T=>{let v=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:i.length},{name:"pads",type:"u32",length:n.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];pi(t,v);let b=1,k=ht(e[0].dataType),S=W("x",e[0].dataType,e[0].dims.length,p),I=W("W",e[1].dataType,e[1].dims.length,b),z=[S,I],O=ce("result",e[0].dataType,r.length,b),$="";if(_){let le=W("bias",e[2].dataType,e[2].dims.length,b);z.push(le),$+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${k} {
          return bias[${a?fe("coords",4,5):fe("coords",1,5)}];
        }`}let L=yt(p,k),V=di(t,L,k);return`
            ${$}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${S.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${I.getByIndices("aIndices")};
            }
          ${T.registerUniforms(v).declareVariables(...z,O)}
          ${T.mainStart()}
          ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${O.offsetToIndices("global_idx")};
              let batch = ${fe("coords",0,S.rank)};
              let d2 = ${a?fe("coords",S.rank-1,S.rank):fe("coords",1,S.rank)};
              let xFRCCorner = vec3<u32>(${a?fe("coords",1,S.rank):fe("coords",2,S.rank)},
              ${a?fe("coords",2,S.rank):fe("coords",3,S.rank)},
              ${a?fe("coords",3,S.rank):fe("coords",4,S.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${a?fe("uniforms.x_shape",1,S.rank):fe("uniforms.x_shape",2,S.rank)};
              let xShapeZ = ${a?fe("uniforms.x_shape",2,S.rank):fe("uniforms.x_shape",3,S.rank)};
              let xShapeW = ${a?fe("uniforms.x_shape",3,S.rank):fe("uniforms.x_shape",4,S.rank)};
              let xShapeU = ${a?fe("uniforms.x_shape",4,S.rank):fe("uniforms.x_shape",1,S.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = 0.0;
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${a?`let xValues = vec4<f32>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<f32>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<f32>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${a?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${a?`let xValues = vec2<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${a?`let xValues = vec3<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${_?"value = value + getBiasByOutputCoords(coords)":""};
              ${V}
              result[global_idx] = f32(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${a};${p};${_}`,inputDependencies:y},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:d[0],y:d[1],z:d[2]},programUniforms:m}),getShaderSource:w}}}),qy,Vy,x1=K(()=>{be(),ve(),$e(),mi(),qy=(e,t,r,i)=>{let n=e.length>2,s=n?"value += b[output_channel];":"",a=e[0].dims,o=e[1].dims,u=t.format==="NHWC",d=u?r[3]:r[1],p=d/t.group,f=u&&p>=4?it(d):1,m=N.size(r)/f,y=[{type:12,data:m},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:p}];ci(t,y),y.push(...he(a,[o[0],o[1],o[2],o[3]/f]));let _=n?["rank","rank","rank"]:["rank","rank"];y.push(...he([r[0],r[1],r[2],r[3]/f]));let w=T=>{let v=ce("output",e[0].dataType,r.length,f),b=ht(v.type.tensor),k=di(t,v.type.value,b),S=W("x",e[0].dataType,a.length),I=W("w",e[1].dataType,o.length,f),z=[S,I];n&&z.push(W("b",e[2].dataType,e[2].dims,f));let O=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];pi(t,O);let $=u?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${S.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${I.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${S.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${I.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${T.registerUniforms(O).declareVariables(...z,v)}

  ${T.mainStart()}
    ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${v.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${u?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${u?1:2}], outputIndices[${u?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${f} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${u?2:1}];

    var value: ${v.type.value} = ${v.type.value}(0);
    ${$}
    ${s}
    ${k}
    ${v.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${f}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:y}),getShaderSource:w}},Vy=(e,t,r,i)=>{let n=e.length>2,s=it(r[3]),a=it(r[2]),o=N.size(r)/s/a,u=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/s],d=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/s],p=[r[0],r[1],r[2],r[3]/s],f=[{type:12,data:o},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];ci(t,f),f.push(...he(u,d,p));let m=(a-1)*t.strides[1]+d[1],y=_=>{let w=ce("output",e[0].dataType,p.length,s),T=ht(w.type.tensor),v=di(t,w.type.value,T),b=W("x",e[0].dataType,u.length,s),k=W("w",e[1].dataType,d.length,s),S=[b,k];n&&S.push(W("b",e[2].dataType,e[2].dims,s));let I=n?"value += b[output_channel];":"",z=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return pi(t,z),`
  ${_.registerUniforms(z).declareVariables(...S,w)}
  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${a}u;
    let col = (index1 % width1) * ${a}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${b.type.value}, ${m}>;
    var values: array<${w.type.value}, ${a}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${d[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${m}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${b.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${b.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${d[1]}; w_width++) {
          let w_val = ${k.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${a}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${a}u; i++) {
      var value = values[i];
      ${I}
      ${v}
      ${w.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${s};${a};${m};${d[0]};${d[1]}`,inputDependencies:n?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:f}),getShaderSource:y}}}),wp,Yn,vp,Qn,Bo,Pa,$p,xp,No,S1=K(()=>{ve(),v1(),$1(),Eu(),x1(),mi(),Iu(),Gr(),wp=(e,t,r,i,n,s)=>{let a=e[0],o=e.slice(s?1:2,s?3:4),u=o.length,d=t[0],p=t.slice(2).map((m,y)=>m+(m-1)*(r[y]-1)),f=o.map((m,y)=>m+i[y]+i[y+u]).map((m,y)=>Math.floor((m-p[y]+n[y])/n[y]));return f.splice(0,0,a),f.splice(s?3:1,0,d),f},Yn=[2,3,1,0],vp=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],i=e[1].dims[1]*t.group;if(r!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let n=e[0].dims.length-2;if(t.dilations.length!==n)throw new Error(`dilations should be ${n}D`);if(t.strides.length!==n)throw new Error(`strides should be ${n}D`);if(t.pads.length!==n*2)throw new Error(`pads should be ${n*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},Qn=(e,t)=>{let r=e.kernelShape.slice();r.length<t[1].dims.length-2&&r.push(...Array(t[1].dims.length-2-r.length).fill(0));for(let s=2;s<t[1].dims.length;++s)r[s-2]===0&&(r[s-2]=t[1].dims[s]);let i=e.pads.slice();bs.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,r,i,e.format==="NHWC",e.autoPad);let n=Object.assign({},e);return Object.assign(n,{kernelShape:r,pads:i}),n},Bo=e=>{let t=Su(e),r=e.format,i=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],n=e.dilations,s=e.group,a=e.kernel_shape,o=e.pads,u=e.strides,d=e.w_is_const();return{autoPad:i,format:r,dilations:n,group:s,kernelShape:a,pads:o,strides:u,wIsConst:d,...t,cacheKey:`${e.format};${t.activation};`}},Pa=(e,t,r,i)=>{let n=r.format==="NHWC",s=wp(t[0].dims,t[1].dims,r.dilations,r.pads,r.strides,n);if(r.group!==1){let z=[t[0]];if(n){let O=e.kernelCustomData.wT??e.compute(Ut(t[1],Yn),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=O),z.push(O)}else z.push(t[1]);t.length===3&&z.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&n&&t[1].dims[0]===r.group&&t[1].dims[1]===1&&r.dilations[0]===1&&r.dilations[1]===1?e.compute(Vy(z,r,s,i),{inputs:z}):e.compute(qy(z,r,s,i),{inputs:z});return}let a=t.length===3,o=t[0].dims[n?1:2],u=t[0].dims[n?2:3],d=t[0].dims[n?3:1],p=t[1].dims[2],f=t[1].dims[3],m=s[n?1:2],y=s[n?2:3],_=s[n?3:1],w=n&&p===o&&f===u&&r.pads[0]===0&&r.pads[1]===0;if(w||p===1&&f===1&&r.dilations[0]===1&&r.dilations[1]===1&&r.strides[0]===1&&r.strides[1]===1&&r.pads[0]===0&&r.pads[1]===0){let z=s[0],O,$,L,V=[];if(n){let ue=e.kernelCustomData.wT??e.compute(Ut(t[1],Yn),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];if(r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=ue),w){let B=o*u*d;O=t[0].reshape([1,z,B]),$=ue.reshape([1,B,_]),L=[1,z,_]}else O=t[0].reshape([z,o*u,d]),$=ue.reshape([1,d,_]),L=[z,m*y,_];V.push(O),V.push($)}else O=t[0].reshape([z,d,o*u]),$=t[1].reshape([1,_,d]),L=[z,_,m*y],V.push($),V.push(O);a&&V.push(t[2]);let le=L[2],ne=V[0].dims[V[0].dims.length-1];le<8&&ne<8?e.compute(ku(V,r,s,L,n,i),{inputs:V}):e.compute(vs(V,r,s,L,n,i),{inputs:V});return}let T=!0,v=e.kernelCustomData.wT??e.compute(Ut(t[1],Yn),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=v);let b=[t[0],v];a&&b.push(t[2]);let k=n?m*y:_,S=n?_:m*y,I=p*f*d;e.compute(Uy(b,r,s,k,S,I,a,T,i),{inputs:b})},$p=(e,t)=>{let r=t.format==="NHWC",i=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&i.push(e.inputs[2]);let n=[0,t.pads[0],0,t.pads[1]],s=[1].concat(t.strides),a=[1].concat(t.dilations),o=[1].concat(t.kernelShape),u=Qn({...t,pads:n,strides:s,dilations:a,kernelShape:o},i);Pa(e,i,u,d=>r?[d[0],d[2],d[3]]:[d[0],d[1],d[3]])},xp=(e,t,r)=>{let i=r.format==="NHWC"?"channelsLast":"channelsFirst",n=Qn(r,t),s=r.autoPad==="NOTSET"?r.pads:r.autoPad,a=Ly(t[0].dims,t[1].dims,r.strides,r.dilations,s,!1,i);e.compute(Wy(t,n,a.outShape,[a.filterDepth,a.filterHeight,a.filterWidth],[a.padInfo.front,a.padInfo.top,a.padInfo.left],i))},No=(e,t)=>{if(vp(e.inputs,t),e.inputs[0].dims.length===3)$p(e,t);else if(e.inputs[0].dims.length===5)xp(e,e.inputs,t);else{let r=Qn(t,e.inputs);Pa(e,e.inputs,r)}}}),Hy,T1=K(()=>{be(),Br(),ve(),$e(),Hy=(e,t,r)=>{let i=e.length>2,n=t.outputShape,s=t.format==="NHWC",a=t.group,o=e[1].dims,u=o[2]/a,d=o[3],p=s?it(u):1,f=s&&d===1&&u>=4,m=f?Math.floor(u/4)*4:Math.floor(u/p)*p,y=u-m,_=s?it(d):1,w=s?d===1?p:_:1,T=N.size(n)/_,v=[Math.ceil(T/64),1,1];Ne("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${v}`);let b=["rank","rank"],k=[t.strides[0],t.strides[1]],S=[t.kernelShape[s?1:2],t.kernelShape[s?2:3]],I=[t.dilations[0],t.dilations[1]],z=[S[0]+(t.dilations[0]<=1?0:(t.kernelShape[s?1:2]-1)*(t.dilations[0]-1)),S[1]+(t.dilations[1]<=1?0:(t.kernelShape[s?2:3]-1)*(t.dilations[1]-1))],O=[z[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),z[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],$=[{type:12,data:T},{type:12,data:k},{type:12,data:S},{type:12,data:I},{type:12,data:z},{type:6,data:O},{type:12,data:m},{type:12,data:u},{type:12,data:d},...he(e[0].dims,e[1].dims)];i&&($.push(...he(e[2].dims)),b.push("rank")),$.push(...he(n));let L=V=>{let le=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:k.length},{name:"filter_dims",type:"u32",length:S.length},{name:"dilations",type:"u32",length:S.length},{name:"effective_filter_dims",type:"u32",length:z.length},{name:"pads",type:"i32",length:O.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],ne=ht(e[0].dataType),ue=s?1:2,B=s?2:3,q=s?3:1,Q=W("W",e[1].dataType,e[1].dims.length,w),te=W("Dy",e[0].dataType,e[0].dims.length,p),X=[te,Q];i&&X.push(W("bias",e[2].dataType,[n[q]].length,_));let de=ce("result",e[0].dataType,n.length,_),Ie=()=>{let ye="";if(f)p===4?ye+=`
        let xValue = ${te.getByOffset("x_offset")};
        let wValue = ${Q.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:p===2?ye+=`
          dotProd = dotProd + dot(vec4<${ne}>(${te.getByOffset("x_offset")}, ${te.getByOffset("x_offset + 1u")}), vec4<${ne}>(${Q.getByOffset("w_offset")}, ${Q.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:p===1&&(ye+=`
          dotProd = dotProd + dot(vec4<${ne}>(${te.getByOffset("x_offset")}, ${te.getByOffset("x_offset + 1u")}, ${te.getByOffset("x_offset + 2u")}, ${te.getByOffset("x_offset + 3u")}), vec4<${ne}>(${Q.getByOffset("w_offset")}, ${Q.getByOffset("w_offset + 1u")}, ${Q.getByOffset("w_offset + 2u")}, ${Q.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(ye+=`
                  let xValue = ${s?te.getByOffset(`${te.indicesToOffset(`${te.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${p}`):te.get("batch","inputChannel","idyR","idyC")};
        `,p===1)ye+=`
          let w_offset = ${Q.indicesToOffset(`${Q.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${Q.getByOffset(`w_offset / ${w}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let xe=0;xe<p;xe++)ye+=`
            let wValue${xe} = ${Q.getByOffset(`${Q.indicesToOffset(`${Q.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${xe}, wOutChannel)`)} / ${w}`)};
            dotProd = dotProd + xValue[${xe}] * wValue${xe};`;return ye},P=()=>{if(y===0)return"";if(!f)throw new Error(`packInputAs4 ${f} is not true.`);let ye="";if(p===1){ye+="dotProd = dotProd";for(let xe=0;xe<y;xe++)ye+=`
            + ${te.getByOffset(`x_offset + ${xe}`)} * ${Q.getByOffset(`w_offset + ${xe}`)}`;ye+=";"}else if(p===2){if(y!==2)throw new Error(`Invalid inputChannelsRemainder ${y}.`);ye+=`
          let xValue = ${te.getByOffset("x_offset")};
          let wValue = ${Q.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return ye},Z=`
            let outputIndices = ${de.offsetToIndices(`global_idx * ${_}`)};
            let batch = ${de.indicesGet("outputIndices",0)};
            let d1 = ${de.indicesGet("outputIndices",q)};
            let r = ${de.indicesGet("outputIndices",ue)};
            let c = ${de.indicesGet("outputIndices",B)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${de.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${ne}(dyRCorner) + ${ne}(wR)) / ${ne}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${ne}(uniforms.Dy_shape[${ue}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${ne}(dyCCorner) + ${ne}(wC)) / ${ne}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${ne}(uniforms.Dy_shape[${B}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${f?`
                var x_offset = ${te.indicesToOffset(`${te.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${p};
                var w_offset = ${Q.indicesToOffset(`${Q.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${w};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${f?4:p}) {
                  ${Ie()}
                  inputChannel = inputChannel + ${f?4:p};
                }
                ${P()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${i?` + bias[d1 / ${_}]`:""};
            ${de.setByOffset("global_idx","value")};
          `;return`
    ${V.registerUniforms(le).declareVariables(...X,de)}
      ${V.mainStart()}
      ${V.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${Z}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${p}${w}${_}${f}${y}`,inputDependencies:b},getRunData:()=>({dispatchGroup:{x:v[0],y:v[1],z:v[2]},outputs:[{dims:r?r(n):n,dataType:e[0].dataType}],programUniforms:$}),getShaderSource:L}}}),Sp,Tp,kp,Ua,Fy,Ip,La,Ep,Gy,k1=K(()=>{T1(),mi(),Gr(),Sp=(e,t,r,i,n,s)=>(e-1)*t+r+(i-1)*n+1-s,Tp=(e,t,r,i,n)=>{let s=Math.floor(e/2);t==="SAME_UPPER"?(r[i]=s,r[n]=e-s):t==="SAME_LOWER"&&(r[i]=e-s,r[n]=s)},kp=(e,t,r,i,n,s,a,o,u,d)=>{let p=e.length-2,f=d.length===0;u.length<p&&u.push(...Array(p-u.length).fill(0));let m=e[0],y=t[o?3:1]*n;for(let _=0,w=e.length-p-(o?1:0);_<p;++_,++w){let T=e[w],v=f?T*a[_]:d[_],b=Sp(T,a[_],s[_],t[w],r[_],v);Tp(b,i,s,_,_+p),f&&d.push(a[_]*(T-1)+u[_]+(t[w]-1)*r[_]+1-s[_]-s[_+p])}d.splice(0,0,m),d.splice(o?3:1,0,y)},Ua=(e,t)=>{let r=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((f,m)=>f*m,1)===0){r.length=0;for(let f=2;f<t[1].dims.length;++f)r.push(t[1].dims[f])}let i=e.format==="NHWC";r.splice(0,0,t[1].dims[0]),r.splice(i?3:1,0,t[1].dims[1]);let n=e.pads.slice(),s=e.outputShape.slice(),a=e.outputPadding.slice(),o=t[0].dims,u=e.dilations.slice();if(u.reduce((f,m)=>f+m,0)===0){let f=t[0].dims.length-2;u=new Array(f).fill(1)}let d=e.strides.slice();if(d.reduce((f,m)=>f+m,0)===0){let f=t[0].dims.length-2;d=new Array(f).fill(1)}kp(o,r,u,e.autoPad,e.group,n,d,i,a,s);let p=Object.assign({},e);return Object.assign(p,{kernelShape:r,pads:n,outputPadding:a,outputShape:s,dilations:u,strides:d}),p},Fy=e=>{let t=Su(e),r=e.format,i=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],n=e.dilations,s=e.group??1,a=e.kernelShape,o=e.pads,u=e.strides,d=e.wIsConst(),p=e.outputPadding,f=e.outputShape;return{autoPad:i,format:r,dilations:n,group:s,kernelShape:a,outputPadding:p,outputShape:f,pads:o,strides:u,wIsConst:d,...t,cacheKey:`${e.format};${t.activation};`}},Ip=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],i=e[1].dims[0];if(r!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let n=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==n))throw new Error("invalid bias");let s=e[0].dims.length-2;if(t.dilations.reduce((a,o)=>a+o,0)>0&&t.dilations.length!==s)throw new Error(`dilations should be ${s}D`);if(t.strides.reduce((a,o)=>a+o,0)>0&&t.strides.length!==s)throw new Error(`strides should be ${s}D`);if(t.pads.reduce((a,o)=>a+o,0)>0&&t.pads.length!==s*2)throw new Error(`pads should be ${s*2}D`);if(t.outputPadding.length!==s&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${s}D`);if(t.kernelShape.reduce((a,o)=>a+o,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},La=(e,t,r,i)=>{let n=e.kernelCustomData.wT??e.compute(Ut(t[1],[2,3,0,1]),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=n);let s=[t[0],n];t.length===3&&s.push(t[2]),e.compute(Hy(s,r,i),{inputs:s})},Ep=(e,t)=>{let r=t.format==="NHWC",i=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&i.push(e.inputs[2]);let n=t.kernelShape;(n.length===0||n[0]===0)&&(n=[e.inputs[1].dims[2]]);let s=t.dilations;(s.length===0||s[0]===0)&&(s=[1]);let a=t.strides;(a.length===0||a[0]===0)&&(a=[1]);let o=t.pads;o.length===0&&(o=[0,0]),o=[0,o[0],0,o[1]],a=[1].concat(a),s=[1].concat(s),n=[1].concat(n);let u=t.outputPadding;u=[0].concat(u);let d=Ua({...t,pads:o,strides:a,dilations:s,kernelShape:n,outputPadding:u},i);La(e,i,d,p=>r?[p[0],p[2],p[3]]:[p[0],p[1],p[3]])},Gy=(e,t)=>{if(Ip(e.inputs,t),e.inputs[0].dims.length===3)Ep(e,t);else{let r=Ua(t,e.inputs);La(e,e.inputs,r)}}}),Cp,jy,Ky,I1=K(()=>{be(),ve(),nt(),$e(),Cp=(e,t,r,i)=>{let n=N.size(t),s=t.length,a=W("input",e,s),o=ce("output",e,s),u=r.dataType===6?r.getInt32Array()[0]:Number(r.getBigInt64Array()[0]),d=N.normalizeAxis(u,s),p=f=>{let m=` i32(${a.indicesGet("inputIndices","uniforms.axis")}) `,y=fe("uniforms.input_shape","uniforms.axis",s),_=i.reverse?m+(i.exclusive?" + 1":""):"0",w=i.reverse?y:m+(i.exclusive?"":" + 1");return`
                ${f.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(a,o)}
                ${f.mainStart()}
                  ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${o.offsetToIndices("global_idx")};
                  var sum = ${o.type.value}(0);
                  let first : i32 = ${_};
                  let last : i32 = ${w};
                  for (var i : i32 = first; i < last; i++) {
                    ${a.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${a.getByIndices("inputIndices")};
                  }
                  ${o.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:i.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:[{type:12,data:n},{type:12,data:d},...he(t,t)]}),getShaderSource:p}},jy=(e,t)=>{let r=e.inputs[0].dims,i=e.inputs[0].dataType,n=e.inputs[1];e.compute(Cp(i,r,n,t),{inputs:[0]})},Ky=e=>{let t=e.exclusive===1,r=e.reverse===1;return Le({exclusive:t,reverse:r})}}),zp,Ap,Op,Yy,Qy,E1=K(()=>{be(),ve(),nt(),$e(),zp=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},Ap=(e,t,r,i)=>{let n=[];n.push(`fn perm(i: ${i.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`);for(let s=0;s<t;++s)n.push(r.indicesSet("a",e[s],`i[${s}]`));return n.push("return a;}"),n.join(`
`)},Op=(e,t)=>{let r,i,n,s,a,o,u=t.format==="NHWC",d=t.blocksize,p=t.mode==="DCR";u?([r,i,n,s]=e.dims,a=p?[r,i,n,d,d,s/d**2]:[r,i,n,s/d**2,d,d],o=p?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([r,i,n,s]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],a=p?[r,d,d,s/d**2,i,n]:[r,s/d**2,d,d,i,n],o=p?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let f=e.reshape(a),m=f.dims.length,y=e.dataType,_=W("a",y,m),w=ce("output",y,m),T=v=>`
  ${v.registerUniform("output_size","u32").declareVariables(_,w)}

  ${Ap(o,m,_,w)}

  ${v.mainStart()}
    ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${w.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${w.setByOffset("global_idx",_.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:v=>{let b=u?[r,i*d,n*d,s/d**2]:[r,s/d**2,i*d,n*d],k=N.size(b),S=f.dims,I=N.sortBasedOnPerm(S,o);return{outputs:[{dims:b,dataType:v[0].dataType}],dispatchGroup:{x:Math.ceil(k/64)},programUniforms:[{type:12,data:k},...he(S,I)]}},getShaderSource:T}},Yy=(e,t)=>{zp(e.inputs),e.compute(Op(e.inputs[0],t))},Qy=e=>Le({blocksize:e.blocksize,mode:e.mode,format:e.format})}),Zn,Yi,Wa,Rp,Mp,Bp,Np,qa,Dp,Zy,Xy,C1=K(()=>{be(),ve(),nt(),$e(),Zn="[a-zA-Z]|\\.\\.\\.",Yi="("+Zn+")+",Wa="^"+Yi+"$",Rp="("+Yi+",)*"+Yi,Mp="^"+Rp+"$",Bp=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let r=this.symbolToIndices.get(e);r===void 0?r=[t]:r.push(t),this.symbolToIndices.set(e,r)}},Np=class{constructor(e,t){this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[r,i]=t.includes("->")?t.split("->",2):[t,""];if(!r.match(RegExp(Mp)))throw new Error("Invalid LHS term");if(r.split(",").forEach((n,s)=>{let a=e[s].dims.slice();if(!n.match(RegExp(Wa)))throw new Error("Invalid LHS term");let o=this.processTerm(n,!0,a,s);this.lhs.push(o)}),i==="")i+=[...this.symbolToInfo.entries()].filter(([n,s])=>s.count===1||n==="...").map(([n])=>n).join("");else if(!i.match(RegExp(Yi)))throw new Error("Invalid RHS");i.match(RegExp(Zn,"g"))?.forEach(n=>{if(n==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let s=this.symbolToInfo.get(n);if(s===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(s.dimValue)}}),this.rhs=this.processTerm(i,!1,this.outputDims)}addSymbol(e,t,r){let i=this.symbolToInfo.get(e);if(i!==void 0){if(i.dimValue!==t&&i.count!==1)throw new Error("Dimension mismatch");i.count++,i.inputIndices.push(r)}else i={count:1,dimValue:t,inputIndices:[r]};this.symbolToInfo.set(e,i)}processTerm(e,t,r,i=-1){let n=r.length,s=!1,a=[],o=0;if(!e.match(RegExp(Wa))&&!t&&e!=="")throw new Error("Invalid LHS term");let u=e.match(RegExp(Zn,"g")),d=new Bp(i);return u?.forEach((p,f)=>{if(p==="..."){if(s)throw new Error("Only one ellipsis is allowed per input term");s=!0;let m=n-u.length+1;if(m<0)throw new Error("Ellipsis out of bounds");if(a=r.slice(o,o+m),this.hasEllipsis){if(this.ellipsisDims.length!==a.length||this.ellipsisDims.toString()!==a.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=a;else throw new Error("Ellipsis must be specified in the LHS");for(let y=0;y<a.length;y++){let _=String.fromCharCode(48+y);d.addSymbol(_,f+y),this.addSymbol(_,r[o++],i)}}else d.addSymbol(p,f+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(p,r[o++],i)}),d}},qa=e=>e+"_max",Dp=(e,t,r,i)=>{let n=e.map(d=>d.length).map((d,p)=>W(`input${p}`,t,d)),s=N.size(i),a=ce("output",t,i.length),o=[...r.symbolToInfo.keys()].filter(d=>!r.rhs.symbolToIndices.has(d)),u=d=>{let p=[],f="var prod = 1.0;",m="var sum = 0.0;",y="sum += prod;",_=[],w=[],T=[],v=[],b=r.symbolToInfo.size===r.rhs.symbolToIndices.size;r.symbolToInfo.forEach((S,I)=>{if(r.rhs.symbolToIndices.has(I)){let z=r.rhs.symbolToIndices.get(I)?.[0];z!==void 0&&r.lhs.forEach((O,$)=>{if(S.inputIndices.includes($)){let L=O.symbolToIndices.get(I);if(L===void 0)throw new Error("Invalid symbol error");L.forEach(V=>{p.push(`${n[$].indicesSet(`input${$}Indices`,V,a.indicesGet("outputIndices",z))}`)})}})}else r.lhs.forEach((z,O)=>{if(S.inputIndices.includes(O)){let $=z.symbolToIndices.get(I);if($===void 0)throw new Error("Invalid symbol error");$.forEach(L=>{_.push(`${n[O].indicesSet(`input${O}Indices`,L,`${I}`)}`)}),v.push(`prod *= ${n[O].getByIndices(`input${O}Indices`)};`)}}),w.push(`for(var ${I}: u32 = 0; ${I} < uniforms.${qa(I)}; ${I}++) {`),T.push("}")});let k=b?[...p,`let sum = ${n.map((S,I)=>S.getByIndices(`input${I}Indices`)).join(" * ")};`]:[...p,m,...w,..._,f,...v,y,...T];return`
            ${d.registerUniforms(o.map(S=>({name:`${qa(S)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...n,a)}

            ${d.mainStart()}
            ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${a.offsetToIndices("global_idx")};
            ${n.map((S,I)=>`var input${I}Indices: ${n[I].type.indices};`).join(`
`)}
            ${k.join(`
`)};
            ${a.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:r.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let d=o.filter(f=>r.symbolToInfo.has(f)).map(f=>({type:12,data:r.symbolToInfo.get(f)?.dimValue||0}));d.push({type:12,data:s});let p=e.map((f,m)=>[...he(f)]).reduce((f,m)=>f.concat(m),d);return p.push(...he(i)),{outputs:[{dims:i,dataType:t}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:p}},getShaderSource:u}},Zy=(e,t)=>{let r=new Np(e.inputs,t.equation),i=r.outputDims,n=e.inputs.map((s,a)=>s.dims);e.compute(Dp(n,e.inputs[0].dataType,r,i))},Xy=e=>{let t=e.equation.replace(/\s+/g,"");return Le({equation:t})}}),Pp,Va,Up,Lp,Jy,z1=K(()=>{be(),ve(),$e(),Pp=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),i=r.length<t.length?0:r.length-t.length,n=t.length<r.length?0:t.length-r.length;for(;i<r.length&&n<t.length;++i,++n)if(r[i]!==t[n]&&r[i]!==1&&t[n]!==1)throw new Error("Expand requires shape to be broadcastable to input")},Va=(e,t)=>{let r=e.length-t.length,i=[];for(let n=0;n<r;++n)i.push(e[n]);for(let n=0;n<t.length;++n)i.push(t[n]===1?e[n+r]:t[n]);return i},Up=(e,t)=>e.length>t.length?Va(e,t):Va(t,e),Lp=e=>{let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),i=Up(t,r),n=e[0].dataType,s=n===9||N.size(t)===1,a=n===9||t.length>0&&t[t.length-1]%4===0?4:1,o=s||i.length>0&&i[i.length-1]%4===0?4:1,u=Math.ceil(N.size(i)/o),d=f=>{let m=W("input",n,t.length,a),y=ce("output",n,i.length,o),_;if(n===9){let w=(T,v,b="")=>`
          let outputIndices${v} = ${y.offsetToIndices(`outputOffset + ${v}u`)};
          let offset${v} = ${m.broadcastedIndicesToOffset(`outputIndices${v}`,y)};
          let index${v} = offset${v} / 4u;
          let component${v} = offset${v} % 4u;
          ${T}[${v}] = ${b}(${m.getByOffset(`index${v}`)}[component${v}]);
        `;_=`
        let outputOffset = global_idx * ${o};
        var data = vec4<u32>(0);
        ${w("data",0,"u32")}
        ${w("data",1,"u32")}
        ${w("data",2,"u32")}
        ${w("data",3,"u32")}
        ${y.setByOffset("global_idx","data")}
      }`}else _=`
        let outputIndices = ${y.offsetToIndices(`global_idx * ${o}`)};
        let inputOffset = ${m.broadcastedIndicesToOffset("outputIndices",y)};
        let data = ${y.type.value}(${m.getByOffset(`inputOffset / ${a}`)});
        ${y.setByOffset("global_idx","data")}
      }`;return`
    ${f.registerUniform("vec_size","u32").declareVariables(m,y)}
    ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${_}`},p=[{type:12,data:u},...he(t,i)];return{name:"Expand",shaderCache:{hint:`${i.length};${a}${o}`,inputDependencies:["rank"]},getShaderSource:d,getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:p})}},Jy=e=>{Pp(e.inputs),e.compute(Lp(e.inputs),{inputs:[0]})}}),Wp,e0,A1=K(()=>{be(),ve(),$e(),xu(),Wp=e=>{let t=e[0].dataType,r=N.size(e[0].dims),i=N.size(e[1].dims),n=i%4===0,s=a=>{let o=W("x",t,[1],4),u=W("bias",t,[1],4),d=ce("y",t,[1],4),p=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],f=y=>`
      let bias${y}_offset: u32 = (global_idx * 4 + ${y}) % uniforms.bias_size;
      let bias${y} = ${u.getByOffset(`bias${y}_offset / 4`)}[bias${y}_offset % 4];`,m=n?`
      let bias = ${u.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${f(0)}${f(1)}${f(2)}${f(3)}
      let bias = ${o.type.value}(bias0, bias1, bias2, bias3);`;return`${a.registerUniforms(p).declareVariables(o,u,d)}

    ${Ao(kt(t))}

    ${a.mainStart(Ai)}
      ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${o.getByOffset("global_idx")};
      ${m}
      let x_in = x + bias;
      ${d.setByOffset("global_idx",Oo("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${n}`,inputDependencies:["type","type"]},getShaderSource:s,getRunData:a=>({outputs:[{dims:a[0].dims,dataType:a[0].dataType}],programUniforms:[{type:12,data:Math.ceil(r/4)},{type:12,data:i}],dispatchGroup:{x:Math.ceil(r/Ai/4)}})}},e0=e=>{e.inputs.length<2||N.size(e.inputs[1].dims)===0?wy(e):e.compute(Wp(e.inputs))}}),qp,Vp,t0,r0,O1=K(()=>{be(),ve(),nt(),$e(),qp=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},Vp=(e,t)=>{let r=e[0].dims,i=e[1].dims,n=r.length,s=N.normalizeAxis(t.axis,n),a=r.slice(0);a.splice(s,1,...i);let o=r[s],u=e[0].dataType===9?4:1,d=Math.ceil(N.size(a)/u),p=[{type:12,data:d},{type:6,data:o},{type:12,data:s},...he(e[0].dims,e[1].dims,a)],f=m=>{let y=W("data",e[0].dataType,e[0].dims.length,u),_=W("inputIndices",e[1].dataType,e[1].dims.length),w=ce("output",e[0].dataType,a.length,u),T=b=>{let k=i.length,S=`var indicesIndices${b}  = ${_.type.indices}(0);`;for(let I=0;I<k;I++)S+=`${k>1?`indicesIndices${b}[${I}]`:`indicesIndices${b}`} = ${a.length>1?`outputIndices${b}[uniforms.axis + ${I}]`:`outputIndices${b}`};`;S+=`
          var idx${b} = ${_.getByIndices(`indicesIndices${b}`)};
          if (idx${b} < 0) {
            idx${b} = idx${b} + uniforms.axisDimLimit;
          }
          var dataIndices${b} : ${y.type.indices};
        `;for(let I=0,z=0;I<n;I++)I===s?(S+=`${n>1?`dataIndices${b}[${I}]`:`dataIndices${b}`} = u32(idx${b});`,z+=k):(S+=`${n>1?`dataIndices${b}[${I}]`:`dataIndices${b}`} = ${a.length>1?`outputIndices${b}[${z}]`:`outputIndices${b}`};`,z++);return S},v;if(e[0].dataType===9){let b=(k,S,I="")=>`
          let outputIndices${S} = ${w.offsetToIndices(`outputOffset + ${S}u`)};
          ${T(S)};
          let offset${S} = ${y.indicesToOffset(`dataIndices${S}`)};
          let index${S} = offset${S} / 4u;
          let component${S} = offset${S} % 4u;
          ${k}[${S}] = ${I}(${y.getByOffset(`index${S}`)}[component${S}]);
        `;v=`
        let outputOffset = global_idx * ${u};
        var value = vec4<u32>(0);
        ${b("value",0,"u32")}
        ${b("value",1,"u32")}
        ${b("value",2,"u32")}
        ${b("value",3,"u32")}
        ${w.setByOffset("global_idx","value")}
      `}else v=`
      let outputIndices = ${w.offsetToIndices("global_idx")};
      ${T("")};
      let value = ${y.getByIndices("dataIndices")};
      ${w.setByOffset("global_idx","value")};
      `;return`
      ${m.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(y,_,w)}
      ${m.mainStart()}
        ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${v}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:a,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p}),getShaderSource:f}},t0=e=>Le({axis:e.axis}),r0=(e,t)=>{let r=e.inputs;qp(r),e.compute(Vp(e.inputs,t))}}),Hp,i0,n0,R1=K(()=>{be(),ve(),$e(),Hp=(e,t,r,i,n,s,a,o,u)=>{let d=[{type:12,data:s},{type:12,data:i},{type:12,data:n},{type:12,data:r},{type:12,data:a},{type:12,data:o},{type:12,data:u}],p=[s];d.push(...he(t.dims,p));let f=m=>{let y=W("indices_data",t.dataType,t.dims.length),_=ce("input_slice_offsets_data",12,1,1),w=[y,_],T=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:n.length},{name:"sizes_from_slice_dims_data",type:"u32",length:r.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${m.registerUniforms(T).declareVariables(...w)}
  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${n.length===1?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${r.length===1?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${n.length}_${r.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:p,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:d}),getShaderSource:f},{inputs:[t],outputs:[-1]})[0]},i0=(e,t)=>{let r=e.inputs,i=r[0].dims,n=r[0].dataType,s=r[1].dims,a=s[s.length-1],o=N.sizeToDimension(s,s.length-1),u=N.sizeFromDimension(i,t.batchDims+a),d=N.sizeToDimension(i,t.batchDims),p=N.sizeFromDimension(i,t.batchDims),f=o/d,m=new Array(a),y=u;for(let S=0;S<a;++S)m[a-1-S]=y,y*=i[t.batchDims+a-1-S];let _=Hp(e,r[1],m,t.batchDims,i,o,f,p,a),w=t.batchDims+a;if(w>i.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let T=s.slice(0,-1).concat(i.slice(w)),v=N.size(T),b=[{type:12,data:v},{type:12,data:u},...he(r[0].dims,_.dims,T)],k=S=>{let I=W("data",r[0].dataType,r[0].dims.length),z=W("slice_offsets",12,_.dims.length),O=ce("output",r[0].dataType,T.length);return`
          ${S.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(I,z,O)}
            ${S.mainStart()}
            ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:T,dataType:n}],dispatchGroup:{x:Math.ceil(v/64)},programUniforms:b}),getShaderSource:k},{inputs:[r[0],_]})},n0=e=>({batchDims:e.batch_dims,cacheKey:""})}),Fp,Gp,s0,a0,M1=K(()=>{be(),ve(),nt(),$e(),Fp=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let r=N.normalizeAxis(t.quantizeAxis,e[0].dims.length),i=t.blockSize,n=e[0],s=e[2],a=e.length===4?e[3]:void 0;if(s.dims.length!==n.dims.length||!n.dims.map((o,u)=>u===r?Math.ceil(o/i)===s.dims[u]:o===s.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(a){if(a.dataType!==n.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(a.dims.length!==s.dims.length||!a.dims.map((o,u)=>o===s.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},Gp=(e,t)=>{let r=e[0].dims,i=e[1].dims,n=r.length,s=N.normalizeAxis(t.gatherAxis,n),a=N.normalizeAxis(t.quantizeAxis,n),o=r.slice(0);o.splice(s,1,...i);let u=N.size(o),d=e[2].dataType,p=e[0].dataType===22,f=[{type:12,data:u},{type:12,data:a},{type:12,data:s},{type:12,data:t.blockSize},...he(...e.map((y,_)=>y.dims),o)],m=y=>{let _=W("data",e[0].dataType,e[0].dims.length),w=W("inputIndices",e[1].dataType,e[1].dims.length),T=W("scales",e[2].dataType,e[2].dims.length),v=e.length>3?W("zeroPoint",e[3].dataType,e[3].dims.length):void 0,b=ce("output",d,o.length),k=[_,w,T];v&&k.push(v);let S=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${y.registerUniforms(S).declareVariables(...k,b)}
        ${y.mainStart()}
        let output_indices = ${b.offsetToIndices("global_idx")};
        var indices_indices = ${w.type.indices}(0);
        ${i.length>1?`
          for (var i: u32 = 0; i < ${i.length}; i++) {
            let index = ${b.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${w.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${b.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${_.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${b.indicesGet("output_indices","i")};
          ${_.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${w.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${r[s]};
        }
        ${_.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${o.length}; i++) {
          let index = ${b.indicesGet("output_indices",`i + ${i.length} - 1`)};
          ${_.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${_.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${_.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${p?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${T.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${T.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${T.getByIndices("scale_indices")};
        ${v?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${v.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${v.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${p?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${kt(d)}(quantized_data - zero_point) * scale;
        ${b.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((y,_)=>_!==1).map(y=>y.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(y,_)=>"rank")},getRunData:()=>({outputs:[{dims:o,dataType:d}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:f}),getShaderSource:m}},s0=(e,t)=>{let r=e.inputs;Fp(r,t),e.compute(Gp(e.inputs,t))},a0=e=>Le({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),jp,Kp,o0,u0,B1=K(()=>{be(),ve(),nt(),$e(),jp=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},Kp=(e,t)=>{let r=e[0].dims,i=e[0].dataType,n=r.length,s=e[1].dims,a=e[1].dataType,o=N.normalizeAxis(t.axis,n),u=r[o],d=s.slice(0),p=N.size(d),f=W("input",i,n),m=W("indicesInput",a,s.length),y=ce("output",i,d.length),_=[{type:12,data:p},{type:6,data:u},{type:12,data:o}];return _.push(...he(r,s,d)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:d,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:_}),getShaderSource:w=>`
      ${w.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(f,m,y)}
      ${w.mainStart()}
      ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${y.offsetToIndices("global_idx")};

      var idx = ${m.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${f.type.indices}(outputIndices);
      ${f.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${f.getByIndices("inputIndices")};

      ${y.setByOffset("global_idx","value")};
  }`}},o0=e=>Le({axis:e.axis}),u0=(e,t)=>{let r=e.inputs;jp(r),e.compute(Kp(e.inputs,t))}}),Yp,Qp,l0,d0,N1=K(()=>{be(),ve(),$e(),Yp=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},Qp=(e,t)=>{let r=e[0].dims.slice(),i=e[1].dims.slice(),[n,s,a]=og.getShapeOfGemmResult(r,t.transA,i,t.transB,e.length===3?e[2].dims:void 0),o=[n,s];if(!o)throw new Error("Can't use gemm on the given tensors");let u=16,d=Math.ceil(s/u),p=Math.ceil(n/u),f=!0,m=N.size(o),y=[{type:12,data:f?d:m},{type:12,data:n},{type:12,data:s},{type:12,data:a},{type:1,data:t.alpha},{type:1,data:t.beta}],_=["type","type"];e.length===3&&(y.push(...he(e[2].dims)),_.push("rank")),y.push(...he(o));let w=v=>{let b="";t.transA&&t.transB?b="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?b="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?b="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(b="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let k=t.alpha===1?"":"value *= uniforms.alpha;",S=W("a",e[0].dataType,e[0].dims),I=W("b",e[1].dataType,e[1].dims),z=S.type.value,O=null,$=[S,I];e.length===3&&(O=W("c",e[2].dataType,e[2].dims.length),$.push(O));let L=ce("output",e[0].dataType,o.length);$.push(L);let V=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${v.registerUniforms(V).declareVariables(...$)}

  ${v.mainStart()}
    ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${z}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${b}
    }

    ${k}
    ${O!=null?`let cOffset = ${O.broadcastedIndicesToOffset("vec2(m, n)",L)}; value += ${z}(uniforms.beta) * ${O.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},T=v=>{let b=W("a",e[0].dataType,e[0].dims),k=W("b",e[1].dataType,e[1].dims),S=null,I=[b,k];e.length===3&&(S=W("c",e[2].dataType,e[2].dims.length),I.push(S));let z=ce("output",e[0].dataType,o.length);I.push(z);let O=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],$="",L="";t.transA&&t.transB?(L=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${b.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${k.type.value}(0);
      }
      `,$="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(L=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${b.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${k.type.value}(0);
      }
      `,$="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(L=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${b.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${k.type.value}(0);
      }
      `,$="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(L=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${b.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${k.type.value}(0);
      }
      `,$="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let V=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${v.registerUniforms(O).declareVariables(...I)}
  var<workgroup> tile_a: array<array<${b.type.storage}, ${u}>, ${u}>;
  var<workgroup> tile_b: array<array<${k.type.storage}, ${u}>, ${u}>;
  ${v.mainStart([u,u,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${u};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${u};
    let num_tiles = (uniforms.K - 1) / ${u} + 1;
    var k_start = 0u;
    var value = ${z.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${L}
      k_start = k_start + ${u};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${u}; k++) {
        ${$}
      }
      workgroupBarrier();
    }

    ${V}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${S!=null?`let cOffset = ${S.broadcastedIndicesToOffset("vec2(m, n)",z)}; value += ${z.type.value}(uniforms.beta) * ${S.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return f?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:d*p},programUniforms:y}),getShaderSource:T}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:y}),getShaderSource:w}},l0=e=>{let t=e.transA,r=e.transB,i=e.alpha,n=e.beta;return{transA:t,transB:r,alpha:i,beta:n,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},d0=(e,t)=>{Yp(e.inputs),e.compute(Qp(e.inputs,t))}}),cr,Sr,Xr,Jr,Zp,Xp,Jp,ef,tf,rf,nf,sf,c0,p0,D1=K(()=>{be(),ve(),nt(),$e(),[cr,Sr,Xr,Jr]=[0,1,2,3],Zp=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},Xp=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,Jp=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,ef=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,tf=e=>`
  ${e.paddingMode==="reflection"?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`,rf=(e,t,r)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${cr}] = batch;
     indices[${Sr}] = channel;`+(()=>{switch(r.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${Xr}] = u32(r);
            indices[${Jr}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${Xr}] = u32(clamp(r, 0, H - 1));
          indices[${Jr}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${Xr}] = gs_reflect(r, border[1], border[3]);
          indices[${Jr}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${r.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,nf=(e,t,r)=>(()=>{switch(r.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${cr}], indices[${Sr}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${cr}], indices[${Sr}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${cr}], indices[${Sr}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${cr}], indices[${Sr}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${cr}], indices[${Sr}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${cr}], indices[${Sr}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${r.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,sf=(e,t)=>{let r=W("x",e[0].dataType,e[0].dims.length),i=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],n=W("grid",e[1].dataType,i.length,2),s=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(s=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[cr,Sr,Xr,Jr]=[0,3,1,2]);let a=ce("output",e[0].dataType,s.length),o=r.type.value,u=N.size(s),d=[{type:12,data:u},...he(e[0].dims,i,s)],p=f=>`
  ${f.registerUniform("output_size","u32").declareVariables(r,n,a)}
  ${Xp}
  ${Jp(o)}
  ${ef(t)}
  ${tf(t)}
  ${rf(r,o,t)}

  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${Xr}]);
      let W_in = i32(uniforms.x_shape[${Jr}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${a.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${cr}], indices[${Xr}], indices[${Jr}]);
      let nxy = ${n.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${nf(a,o,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:f=>{let m=N.size(s);return{outputs:[{dims:s,dataType:f[0].dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:d}},getShaderSource:p}},c0=(e,t)=>{Zp(e.inputs),e.compute(sf(e.inputs,t))},p0=e=>Le({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),At,af,f0,Ha,of,an,h0,m0=K(()=>{be(),ve(),nt(),bu(),$u(),$e(),Gr(),At=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,af=(e,t)=>{let r=e[0],i=At(e,1),n=At(e,2),s=At(e,3),a=At(e,4),o=At(e,5),u=At(e,6),d=At(e,7);if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let p=r.dims[0],f=r.dims[1],m=r.dims.length===3?r.dims[2]:t.numHeads*r.dims[4],y=f,_=0,w=0,T=Math.floor(m/t.numHeads);if(u&&d&&N.size(u.dims)&&N.size(d.dims)){if(u.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(u.dims[0]!==p||u.dims[1]!==t.numHeads||u.dims[3]!==T)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(d.dims[0]!==p||d.dims[1]!==t.numHeads||d.dims[3]!==T)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(u.dims[2]!==d.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(d.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');_=u.dims[2],w=u.dims[2]}else if(u&&N.size(u.dims)||d&&N.size(d.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let v;if(i&&N.size(i.dims)>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(i.dims.length<3||i.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(i.dims.length===3){if(i.dims[2]!==r.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');v=2,y=i.dims[1]}else if(i.dims.length===5){if(i.dims[2]!==t.numHeads||i.dims[3]!==2||i.dims[4]!==T)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(n)throw new Error('Expect "value" be none when "key" has packed kv format.');v=5,y=i.dims[1]}else{if(i.dims[1]!==t.numHeads||i.dims[3]!==T)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');v=0,y=i.dims[2]}}else{if(r.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(r.dims[2]!==t.numHeads||r.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');v=3}if(s&&N.size(s.dims)>0){if(s.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(i&&i.dims.length===5&&i.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let b=_+y,k=0;if(a&&N.size(a.dims)>0){k=8;let O=a.dims;throw O.length===1?O[0]===p?k=1:O[0]===3*p+2&&(k=3):O.length===2&&O[0]===p&&O[1]===b&&(k=5),k===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let S=!1,I=m;if(n&&N.size(n.dims)>0){if(n.dims.length!==3&&n.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(n.dims.length===3){if(y!==n.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');I=n.dims[2]}else{if(y!==n.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');I=n.dims[1]*n.dims[3],S=!0}}let z=!1;if(a&&N.size(a.dims)>0)throw new Error("Key padding mask is not supported");if(o&&N.size(o.dims)>0){if(o.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(o.dims[0]!==p||o.dims[1]!==t.numHeads||o.dims[2]!==f||o.dims[3]!==b)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:p,sequenceLength:f,pastSequenceLength:_,kvSequenceLength:y,totalSequenceLength:b,maxSequenceLength:w,inputHiddenSize:0,hiddenSize:m,vHiddenSize:I,headSize:T,vHeadSize:Math.floor(I/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:k,scale:t.scale,broadcastResPosBias:z,passPastInKv:S,qkvFormat:v}},f0=e=>Le({...e}),Ha=Le({perm:[0,2,1,3]}),of=(e,t,r,i,n,s,a)=>{let o=[i,n,s],u=N.size(o),d=[{type:12,data:u},{type:12,data:a},{type:12,data:s}],p=f=>{let m=ce("qkv_with_bias",t.dataType,o),y=W("qkv",t.dataType,o),_=W("bias",r.dataType,o),w=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${f.registerUniforms(w).declareVariables(y,_,m)}
  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:o,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:d}),getShaderSource:p},{inputs:[t,r],outputs:[-1]})[0]},an=(e,t,r,i,n,s,a,o)=>{let u=s;if(a&&N.size(a.dims)>0){if(i===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return u=of(e,s,a,t,i,r*n,o),u=u.reshape([t,i,r,n]),r===1||i===1?u:e.compute(Ut(u,Ha.perm),{inputs:[u],outputs:[-1]})[0]}else return s.dims.length===3&&(u=s.reshape([t,i,r,n])),r===1||i===1?u:e.compute(Ut(u,Ha.perm),{inputs:[u],outputs:[-1]})[0]},h0=(e,t)=>{let r=af(e.inputs,t),i=e.inputs[0],n=At(e.inputs,1),s=At(e.inputs,2),a=At(e.inputs,3),o=At(e.inputs,4),u=At(e.inputs,5),d=At(e.inputs,6),p=At(e.inputs,7);if(i.dims.length===5)throw new Error("Packed QKV is not implemented");if(n?.dims.length===5)throw new Error("Packed KV is not implemented");let f=n&&s&&n.dims.length===4&&s.dims.length===4,m=an(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,i,a,0);if(f)return xn(e,m,n,s,o,void 0,d,p,u,r);if(!n||!s)throw new Error("key and value must be provided");let y=an(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.headSize,n,a,r.hiddenSize),_=an(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.vHeadSize,s,a,2*r.hiddenSize);xn(e,m,y,_,o,void 0,d,p,u,r)}}),uf,lf,df,cf,Do,g0,y0,_0=K(()=>{be(),ve(),nt(),$e(),uf=e=>{if(!e||e.length<1)throw new Error("too few inputs")},lf=(e,t)=>{let r=[],i=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(n=>r.push(Number(n))),i=r.length),Le({numOutputs:i,axis:t.axis,splitSizes:r})},df=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${fe("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,cf=e=>{let t=e.length,r=[];for(let i=0;i<t;++i){let n=e[i].setByIndices("indices","input[global_idx]");t===1?r.push(n):i===0?r.push(`if (output_number == ${i}u) { ${n} }`):i===t-1?r.push(`else { ${n} }`):r.push(`else if (output_number == ${i}) { ${n} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${r.join(`
`)}
      }`},Do=(e,t)=>{let r=e[0].dims,i=N.size(r),n=e[0].dataType,s=N.normalizeAxis(t.axis,r.length),a=new Array(t.numOutputs),o=W("input",n,r.length),u=new Array(t.numOutputs),d=[],p=[],f=0,m=[{type:12,data:i}];for(let _=0;_<t.numOutputs;_++){f+=t.splitSizes[_],u[_]=f;let w=r.slice();w[s]=t.splitSizes[_],p.push(w),a[_]=ce(`output${_}`,n,w.length),d.push({dims:p[_],dataType:e[0].dataType})}m.push({type:12,data:u},...he(r,...p));let y=_=>`
  ${_.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",u.length).declareVariables(o,...a)}
  ${df(u.length)}
  ${cf(a)}

  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${o.offsetToIndices("global_idx")};
    var index = ${o.indicesGet("indices",s)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${fe("uniforms.size_in_split_axis","output_number - 1u",u.length)};
      ${o.indicesSet("indices",s,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:y,getRunData:()=>({outputs:d,dispatchGroup:{x:Math.ceil(i/64)},programUniforms:m})}},g0=(e,t)=>{uf(e.inputs);let r=e.inputs.length===1?t:lf(e.inputs,t);e.compute(Do(e.inputs,r),{inputs:[0]})},y0=e=>{let t=e.axis,r=e.splitSizes,i=e.numOutputs<0?r.length:e.numOutputs;if(i!==r.length)throw new Error("numOutputs and splitSizes length must be equal");return Le({axis:t,numOutputs:i,splitSizes:r})}}),pf,$s,b0,w0=K(()=>{be(),ve(),nt(),$e(),pf=(e,t)=>{let[r,i,n,s]=e,{numHeads:a,rotaryEmbeddingDim:o}=t;if(r.dims.length!==3&&r.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${r.dims.length}`);if(!N.areEqual(i.dims,[])&&!N.areEqual(i.dims,[1])&&i.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${i.dims.length}`);if(n.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${n.dims.length}`);if(s.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${s.dims.length}`);if(!N.areEqual(n.dims,s.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(o>0&&a===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let u=r.dims[0],d=r.dims[r.dims.length-2],p=n.dims[0],f=N.sizeFromDimension(r.dims,1)/d,m=o===0?n.dims[1]*2:f/a;if(o>m)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(i.dims.length===2){if(u!==i.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${i.dims[0]}`);if(d!==i.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${i.dims[1]}`)}if(m/2!==n.dims[1]&&o/2!==n.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${n.dims[1]}`);if(d>p)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported")},$s=(e,t)=>{let{interleaved:r,numHeads:i,rotaryEmbeddingDim:n,scale:s}=t,a=e[0].dims[0],o=N.sizeFromDimension(e[0].dims,1),u=e[0].dims[e[0].dims.length-2],d=o/u,p=e[2].dims[1],f=n===0?p*2:d/i,m=new Array(a,u,d/f,f-p),y=N.computeStrides(m),_=[{type:1,data:s},{type:12,data:m},{type:12,data:y},...e[0].dims.length===3?new Array({type:12,data:[o,d,f,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[o,f,u*f,1]}):[],...he(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],w=T=>{let v=W("input",e[0].dataType,e[0].dims.length),b=W("position_ids",e[1].dataType,e[1].dims.length),k=W("cos_cache",e[2].dataType,e[2].dims.length),S=W("sin_cache",e[3].dataType,e[3].dims.length),I=ce("output",e[0].dataType,e[0].dims.length);return T.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:m.length},{name:"global_strides",type:"u32",length:y.length},{name:"input_output_strides",type:"u32",length:y.length}]),`
        ${T.declareVariables(v,b,k,S,I)}

        ${T.mainStart(Ai)}
          let half_rotary_emb_dim = uniforms.${k.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${T.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${b.broadcastedIndicesToOffset("bsnh.xy",ce("",b.type.tensor,2))};
            let position_id =
                u32(${b.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${r});
            let j = i + select(half_rotary_emb_dim, 1, ${r});
            let re = ${v.getByOffset("i")} * ${k.get("position_id","bsnh[3]")} -
                ${v.getByOffset("j")} * ${S.get("position_id","bsnh[3]")};
            ${I.setByOffset("i","re")}
            let im = ${v.getByOffset("i")} * ${S.get("position_id","bsnh[3]")} +
                ${v.getByOffset("j")} * ${k.get("position_id","bsnh[3]")};
            ${I.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${I.setByOffset("k",v.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:Le({interleaved:r}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:w,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(N.size(m)/Ai)},programUniforms:_})}},b0=(e,t)=>{pf(e.inputs,t),e.compute($s(e.inputs,t))}}),ff,hf,Fa,mf,v0,P1=K(()=>{nt(),be(),$u(),m0(),_0(),Gr(),w0(),$e(),ff=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let r=e[0],i=e[1],n=e[2],s=e[3],a=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let o=!1,u=r.dims[0],d=r.dims[1],p=r.dims.length===3?o?r.dims[2]/3:r.dims[2]:t.numHeads*r.dims[4],f=d,m=0,y=!i||i.dims.length===0,_=Math.floor(y?p/(t.numHeads+2*t.kvNumHeads):p/t.numHeads);y&&(p=_*t.numHeads);let w=s&&s.dims.length!==0,T=a&&a.dims.length!==0;if(w&&s.dims.length===4&&s.dims[0]===u&&s.dims[1]!==t.kvNumHeads&&s.dims[2]===t.kvNumHeads&&s.dims[3]===_)throw new Error("BSNH pastKey/pastValue is not supported");if(w&&T){if(s.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(a.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');m=s.dims[2]}else if(w||T)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let v=1;if(i&&i.dims.length>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(i.dims.length<3||i.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(i.dims.length===3){if(r.dims[2]%i.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');f=i.dims[1]}else if(i.dims.length===5){if(i.dims[2]!==t.numHeads||i.dims[3]!==2||i.dims[4]!==_)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(n)throw new Error('Expect "value" be none when "key" has packed kv format.');f=i.dims[1]}else{if(i.dims[1]!==t.numHeads||i.dims[3]!==_)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');f=i.dims[2]}}else{if(r.dims.length!==3&&r.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(r.dims.length===5&&(r.dims[2]!==t.numHeads||r.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');v=3}let b=0,k=!1,S=t.kvNumHeads?_*t.kvNumHeads:p;if(n&&n.dims.length>0){if(n.dims.length!==3&&n.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(n.dims.length===3){if(f!==n.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');S=n.dims[2]}else{if(f!==n.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');S=n.dims[1]*n.dims[3],k=!0}}let I=e.length>4?e[5]:void 0;if(I&&I.dims.length!==1&&I.dims[0]!==u)throw new Error('Input "seqlens" is expected to have 1 dimension and the same dim 0 as batch_size');return{batchSize:u,sequenceLength:d,pastSequenceLength:m,kvSequenceLength:f,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:p,vHiddenSize:S,headSize:_,vHeadSize:Math.floor(S/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:b,scale:t.scale,broadcastResPosBias:!1,passPastInKv:k,qkvFormat:v}},hf=Le({perm:[0,2,1,3]}),Fa=(e,t,r)=>{let i=t,n=r.kvNumHeads;return t.dims.length===3&&r.kvSequenceLength!==0&&(i=t.reshape([r.batchSize,r.kvSequenceLength,n,r.headSize]),i=e.compute(Ut(i,hf.perm),{inputs:[i],outputs:[-1]})[0]),i},mf=(e,t,r,i)=>{let n=7,s=["type","type"],a=[e*t],o=e*t,u=[{type:12,data:o},{type:12,data:t},{type:12,data:e}],d=p=>{let f=W("seq_lens",r.dataType,r.dims),m=W("total_seq_lens",i.dataType,i.dims),y=ce("pos_ids",n,a),_=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
  ${p.registerUniforms(_).declareVariables(f,m,y)}
  ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let total_sequence_length = u32(${m.getByOffset("0")});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${f.getByOffset("batch_idx")};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${y.setByOffset("global_idx","pos_id")}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${y.setByOffset("global_idx","pos_id")}
    } else if (global_idx < uniforms.batch_size) {
      ${y.setByOffset("global_idx","seqlen")}
    };
  }
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:s},getRunData:()=>({outputs:[{dims:a,dataType:n}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:u}),getShaderSource:d}},v0=(e,t)=>{let r=ff(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(e.inputs[1]?.dims.length===5)throw new Error("Packed KV is not implemented");let i=e.inputs[0],n=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,s=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,a=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,o=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,u=e.inputs.length>4?e.inputs[5]:void 0,d=e.inputs.length>5?e.inputs[6]:void 0,p=r.kvNumHeads?r.kvNumHeads:r.numHeads,f=Le({axis:2,numOutputs:3,splitSizes:[r.numHeads*r.headSize,p*r.headSize,p*r.headSize]}),[m,y,_]=!n&&!s?e.compute(Do([i],f),{inputs:[i],outputs:[-1,-1,-1]}):[i,n,s],w,T;if(t.doRotary){let S=e.compute(mf(r.batchSize,r.sequenceLength,u,d),{inputs:[u,d],outputs:[-1]})[0],I=e.inputs[7],z=e.inputs[8],O=Le({interleaved:t.rotaryInterleaved!==0,numHeads:r.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),$=[m,S,I,z],L=[-1];w=e.compute($s($,O),{inputs:$,outputs:L})[0],$.splice(0,1,y);let V=Le({interleaved:t.rotaryInterleaved!==0,numHeads:r.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});T=e.compute($s($,V),{inputs:$,outputs:L})[0]}let v=an(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,t.doRotary?w:m,void 0,0),b=Fa(e,t.doRotary?T:y,r),k=Fa(e,_,r);xn(e,v,b,k,void 0,void 0,a,o,void 0,r,u,d)}}),Ga,gf,yf,$0,U1=K(()=>{be(),ve(),Gr(),$e(),Ga=(e,t,r,i,n,s,a,o)=>{let u=it(s),d=u===1?"f32":`vec${u}f`,p=u===1?"vec2f":`mat2x${u}f`,f=n*a,m=64;f===1&&(m=256);let y=[n,a,s/u],_=[n,a,2],w=["rank","type","type"],T=[];T.push(...he(y,_));let v=b=>{let k=W("x",t.dataType,3,u),S=W("scale",r.dataType,r.dims),I=W("bias",i.dataType,i.dims),z=ce("output",1,3,2),O=[k,S,I,z];return`
  var<workgroup> workgroup_shared : array<${p}, ${m}>;
  const workgroup_size = ${m}u;
  ${b.declareVariables(...O)}
  ${b.mainStart(m)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${d}(0);
    var squared_sum = ${d}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${d}(${k.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${p}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${Fr("workgroup_shared[0][0]",u)} / f32(hight * ${u});
      let squared_sum_final = ${Fr("workgroup_shared[0][1]",u)} / f32(hight * ${u});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${o}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${u};${o};${m}`,inputDependencies:w},getRunData:()=>({outputs:[{dims:_,dataType:1}],dispatchGroup:{x:f},programUniforms:T}),getShaderSource:v},{inputs:[t,r,i],outputs:[-1]})[0]},gf=(e,t,r)=>{let i=t[0].dims,n=i,s=2,a=i[0],o=i[1],u=N.sizeFromDimension(i,s),d=it(u),p=N.size(n)/d,f=Ga(e,t[0],t[1],t[2],a,u,o,r.epsilon),m=[a,o,u/d],y=[a,o],_=["type","none"],w=T=>{let v=W("x",t[0].dataType,m.length,d),b=W("scale_shift",1,y.length,2),k=ce("output",t[0].dataType,m.length,d),S=[v,b,k];return`
  ${T.registerUniform("output_size","u32").declareVariables(...S)}
  ${T.mainStart()}
  ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${k.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${b.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${v.getByOffset("global_idx")} * ${k.type.value}(scale_shift.x) + ${k.type.value}(scale_shift.y);
      ${k.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${d}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:n,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:[{type:12,data:p},...he(m,y,m)]}),getShaderSource:w},{inputs:[t[0],f]})},yf=(e,t,r)=>{let i=t[0].dims,n=i,s=i[0],a=i[i.length-1],o=N.sizeFromDimension(i,1)/a,u=it(a),d=N.size(n)/u,p=[{type:12,data:o},{type:12,data:Math.floor(a/u)}],f=["type","type"],m=!1,y=[0,i.length-1];for(let v=0;v<i.length-2;v++)m=m||i[v+1]!==1,y.push(v+1);m=m&&i[i.length-1]!==1;let _=m?e.compute(Ut(e.inputs[0],y),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:i.length},(v,b)=>i[y[b]])),w=Ga(e,_,t[1],t[2],s,o,a,r.epsilon),T=v=>{let b=ht(t[0].dataType),k=u===1?"vec2f":`mat${u}x2f`,S=O=>{let $=O===0?"x":"y",L=u===1?"f32":`vec${u}f`;switch(u){case 1:return`${b}(${L}(scale.${$}))`;case 2:return`vec2<${b}>(${L}(scale[0].${$}, scale[1].${$}))`;case 4:return`vec4<${b}>(${L}(scale[0].${$}, scale[1].${$}, scale[2].${$}, scale[3].${$}))`;default:throw new Error(`Not supported compoents ${u}`)}},I=W("input",t[0].dataType,t[0].dims,u),z=ce("output",t[0].dataType,n,u);return`
  @group(0) @binding(0) var<storage, read> input : array<${I.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${k}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${z.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${v.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${S(0)}, ${S(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${u}`,inputDependencies:f},getRunData:()=>({outputs:[{dims:n,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p}),getShaderSource:T},{inputs:[t[0],w]})},$0=(e,t)=>{t.format==="NHWC"?yf(e,e.inputs,t):gf(e,e.inputs,t)}}),_f,bf,x0,L1=K(()=>{be(),ve(),$e(),_f=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},bf=(e,t,r)=>{let i=t.simplified,n=e[0].dims,s=e[1],a=!i&&e[2],o=n,u=N.normalizeAxis(t.axis,n.length),d=N.sizeToDimension(n,u),p=N.sizeFromDimension(n,u),f=N.size(s.dims),m=a?N.size(a.dims):0;if(f!==p||a&&m!==p)throw new Error(`Size of X.shape()[axis:] == ${p}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${f} and bias size of ${m}`);let y=[];for(let I=0;I<n.length;++I)I<u?y.push(n[I]):y.push(1);let _=it(p),w=["type","type"],T=[{type:12,data:d},{type:1,data:p},{type:12,data:Math.floor(p/_)},{type:1,data:t.epsilon}];a&&w.push("type");let v=r>1,b=r>2,k=I=>{let z=ht(e[0].dataType),O=[W("x",e[0].dataType,e[0].dims,_),W("scale",s.dataType,s.dims,_)];a&&O.push(W("bias",a.dataType,a.dims,_)),O.push(ce("output",e[0].dataType,o,_)),v&&O.push(ce("mean_data_output",1,y)),b&&O.push(ce("inv_std_output",1,y));let $=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${I.registerUniforms($).declareVariables(...O)}
  ${I.mainStart()}
    ${I.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${Eo("f32",_)};
    var mean_square_vector = ${Eo("f32",_)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${xi(z,_,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${Fr("mean_vector",_)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${Fr("mean_square_vector",_)} / uniforms.norm_size ${i?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${xi(z,_,"x[j + offset]")};
      let f32scale = ${xi(z,_,"scale[j]")};
      output[j + offset] = ${O[0].type.value}((f32input ${i?"":"- mean"}) * inv_std_dev * f32scale
        ${a?`+ ${xi(z,_,"bias[j]")}`:""}
      );
    }

    ${v?"mean_data_output[global_idx] = mean":""};
    ${b?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},S=[{dims:o,dataType:e[0].dataType}];return v&&S.push({dims:y,dataType:1}),b&&S.push({dims:y,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${_};${r};${i}`,inputDependencies:w},getRunData:()=>({outputs:S,dispatchGroup:{x:Math.ceil(d/64)},programUniforms:T}),getShaderSource:k}},x0=(e,t)=>{_f(e.inputs),e.compute(bf(e.inputs,t,e.outputCount))}}),wf,S0,W1=K(()=>{ve(),Iu(),Eu(),wf=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},S0=e=>{wf(e.inputs);let t=zi.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let r=t[t.length-1],i=e.inputs[0].dims[e.inputs[0].dims.length-1];if(r<8&&i<8)e.compute(ku(e.inputs,{activation:""},t));else{let n=t[t.length-2],s=N.size(e.inputs[0].dims.slice(0,-2)),a=N.size(e.inputs[1].dims.slice(0,-2));if(s!==1&&n===1&&a===1){let o=e.inputs[0].reshape([1,s,i]),u=e.inputs[1].reshape([1,i,r]),d=[1,s,r],p=[o,u];e.compute(vs(p,{activation:""},t,d),{inputs:p})}else e.compute(vs(e.inputs,{activation:""},t))}}}),vf,$f,xf,T0,k0,q1=K(()=>{be(),ve(),nt(),$e(),vf=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let r=e[0],i=r.dims.length;if(r.dims[i-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let n=Math.floor((t.k+t.blockSize-1)/t.blockSize),s=t.blockSize/8*t.bits,a=e[1];if(!N.areEqual(a.dims,[t.n,n,s]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let o=e[2].dims;if(N.size(o)!==t.n*n)throw new Error("scales input size error.");if(e.length===4){let u=e[3].dims,d=t.n*(t.bits===8?n:Math.floor((n*t.bits+7)/8));if(N.size(u)!==d)throw new Error("zeroPoints input size error.")}},$f=(e,t)=>{let r=e[0].dims,i=r.length,n=r[i-2],s=t.k,a=t.n,o=r.slice(0,i-2),u=N.size(o),d=e[1].dims[2]/4,p=e[0].dataType,f=it(t.k),m=it(d),y=it(a),_=o.concat([n,a]),w=n>1&&a/y%2===0?2:1,T=N.size(_)/y/w,v=64,b=[],k=[u,n,s/f],S=N.convertShape(e[1].dims).slice();S.splice(-1,1,d/m),b.push(...he(k)),b.push(...he(S)),b.push(...he(e[2].dims)),e.length===4&&b.push(...he(N.convertShape(e[3].dims)));let I=[u,n,a/y];b.push(...he(I));let z=O=>{let $=k.length,L=W("a",e[0].dataType,$,f),V=W("b",12,S.length,m),le=W("scales",e[2].dataType,e[2].dims.length),ne=[L,V,le],ue=e.length===4?W("zero_points",12,e[3].dims.length):void 0;ue&&ne.push(ue);let B=I.length,q=ce("output",e[0].dataType,B,y),Q=ht(e[0].dataType),te=(()=>{switch(f){case 1:return`array<${Q}, 8>`;case 2:return`mat4x2<${Q}>`;case 4:return`mat2x4<${Q}>`;default:throw new Error(`${f}-component is not supported.`)}})(),X=()=>{let P=`
          // reuse a data
            var input_offset = ${L.indicesToOffset(`${L.type.indices}(batch, row, word_offset)`)};
            var a_data: ${te};
            for (var j: u32 = 0; j < ${8/f}; j++) {
              a_data[j] = ${L.getByOffset("input_offset")};
              input_offset++;
            }
          `;for(let Z=0;Z<y*w;Z++)P+=`
            b_value = ${m===1?`b${Z}_data`:`b${Z}_data[i]`};
            b_value_lower = unpack4xU8(b_value & b_mask);
            b_value_upper = unpack4xU8((b_value >> 4) & b_mask);
            b_quantized_values = ${te}(${Array.from({length:4},(ye,xe)=>`${Q}(b_value_lower[${xe}]), ${Q}(b_value_upper[${xe}])`).join(", ")});
            b_dequantized_values = ${f===1?`${te}(${Array.from({length:8},(ye,xe)=>`(b_quantized_values[${xe}] - ${ue?`zero_point${Z}`:"zero_point"}) * scale${Z}`).join(", ")});`:`(b_quantized_values - ${te}(${Array(8).fill(`${ue?`zero_point${Z}`:"zero_point"}`).join(",")})) * scale${Z};`};
            workgroup_shared[local_id.x * ${w} + ${Math.floor(Z/y)}]${y>1?`[${Z%y}]`:""} += ${Array.from({length:8/f},(ye,xe)=>`${f===1?`a_data[${xe}] * b_dequantized_values[${xe}]`:`dot(a_data[${xe}], b_dequantized_values[${xe}])`}`).join(" + ")};
          `;return P},de=()=>{let P=`
            var col_index = col * ${y};
            ${ue?`
            let zero_point_bytes_per_col = (nBlocksPerCol + 1) / 2;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${Q}(8);`}
            `;for(let Z=0;Z<y*w;Z++)P+=`
            let scale${Z} = ${le.getByOffset("col_index * nBlocksPerCol + block")};
            ${ue?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block >> 0x1u);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            zero_point_word = ${ue.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${Z} = ${Q}((zero_point_word) & 0xFu);`:""}
            col_index += 1;`;return P},Ie=()=>{let P=`col_index = col * ${y};`;for(let Z=0;Z<y*w;Z++)P+=`
            let b${Z}_data = ${V.getByIndices(`${V.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return P+=`
            var b_value: u32;
            let b_mask: u32 = 0x0F0F0F0Fu;
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${te};
            var b_dequantized_values: ${te};`,P};return`
        var<workgroup> workgroup_shared: array<${q.type.value}, ${w*v}>;
        ${O.declareVariables(...ne,q)}
        ${O.mainStart([v,1,1])}
          let output_indices = ${q.offsetToIndices(`(global_idx / ${v}) * ${w}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${v}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/f};
            ${de()}
            for (var word: u32 = 0; word < ${d}; word += ${m}) {
              ${Ie()}
              for (var i: u32 = 0; i < ${m}; i++) {
                ${X()}
                word_offset += ${8/f};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${w}) {
            var output_value: ${q.type.value} = ${q.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${v}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${w};
            }
            ${q.setByIndices(`${q.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${f};${m};${y};${w};${v}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:_,dataType:p}],dispatchGroup:{x:T},programUniforms:b}),getShaderSource:z}},xf=(e,t)=>{let r=e[0].dims,i=r.length,n=r[i-2],s=t.k,a=t.n,o=r.slice(0,i-2),u=N.size(o),d=e[1].dims[2]/4,p=e[0].dataType,f=it(t.k),m=it(d),y=o.concat([n,a]),_=128,w=a%8===0?8:a%4===0?4:1,T=_/w,v=T*m*8,b=v/f,k=v/t.blockSize,S=N.size(y)/w,I=[],z=[u,n,s/f],O=N.convertShape(e[1].dims).slice();O.splice(-1,1,d/m),I.push(...he(z)),I.push(...he(O)),I.push(...he(e[2].dims)),e.length===4&&I.push(...he(N.convertShape(e[3].dims)));let $=[u,n,a];I.push(...he($));let L=V=>{let le=z.length,ne=W("a",e[0].dataType,le,f),ue=W("b",12,O.length,m),B=W("scales",e[2].dataType,e[2].dims.length),q=[ne,ue,B],Q=e.length===4?W("zero_points",12,e[3].dims.length):void 0;Q&&q.push(Q);let te=$.length,X=ce("output",e[0].dataType,te),de=ht(e[0].dataType),Ie=()=>{switch(f){case 1:return`
          let a_data0 = vec4<${de}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${de}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${de}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${de}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${f}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${ne.type.value}, ${b}>;
        var<workgroup> inter_results: array<array<${X.type.value}, ${T}>, ${w}>;
        ${V.declareVariables(...q,X)}
        ${V.mainStart([T,w,1])}
          let output_indices = ${X.offsetToIndices(`workgroup_index * ${w}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${k} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${b};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${b}; a_offset += ${_})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${ne.getByIndices(`${ne.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${ne.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${k} + local_id.x;
            ${Q?`
            let zero_point_bytes_per_col = (n_blocks_per_col + 1) / 2;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block >> 0x1u);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            let zero_point_word = ${Q.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${de}((zero_point_word) & 0xFu);`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${de}(8);`}
            let scale = ${B.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${ue.getByIndices(`${ue.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/f};
            for (var i: u32 = 0; i < ${m}; i++) {
              ${Ie()}
              let b_value = ${m===1?"b_data":"b_data[i]"};
              let b_value_lower = unpack4xU8(b_value & 0x0F0F0F0Fu);
              let b_value_upper = unpack4xU8((b_value >> 4) & 0x0F0F0F0Fu);
              let b_quantized_values = mat2x4<${de}>(${Array.from({length:4},(P,Z)=>`${de}(b_value_lower[${Z}]), ${de}(b_value_upper[${Z}])`).join(", ")});
              let b_dequantized_values = (b_quantized_values - mat2x4<${de}>(${Array(8).fill("zero_point").join(",")})) * scale;
              inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(P,Z)=>`${`dot(a_data${Z}, b_dequantized_values[${Z}])`}`).join(" + ")};
              word_offset += ${8/f};
            }
            workgroupBarrier();
          }

          if (local_idx < ${w}) {
            var output_value: ${X.type.value} = ${X.type.value}(0);
            for (var b = 0u; b < ${T}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${X.setByIndices(`${X.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${f};${m};${T};${w}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:y,dataType:p}],dispatchGroup:{x:S},programUniforms:I}),getShaderSource:L}},T0=(e,t)=>{vf(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(xf(e.inputs,t)):e.compute($f(e.inputs,t))},k0=e=>Le(e)}),Sf,Tf,kf,If,Ef,Cf,zf,Af,I0,V1=K(()=>{be(),ve(),$e(),Sf=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},Tf=(e,t,r)=>{let i="";for(let n=t-1;n>=0;--n)i+=`
            k = i32(${e.indicesGet("indices",n)}) - ${fe("uniforms.pads",n,r)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${fe("uniforms.x_shape",n,t)})) {
              break;
            }
            offset += k * i32(${fe("uniforms.x_strides",n,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${i}
            value = x[offset];
          }
      `},kf=(e,t,r)=>{let i="";for(let n=t-1;n>=0;--n)i+=`
                k = i32(${e.indicesGet("indices",n)}) - ${fe("uniforms.pads",n,r)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${fe("uniforms.x_shape",n,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${fe("uniforms.x_shape",n,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${fe("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},If=(e,t,r)=>{let i="";for(let n=t-1;n>=0;--n)i+=`
                k = i32(${e.indicesGet("indices",n)}) - ${fe("uniforms.pads",n,r)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${fe("uniforms.x_shape",n,t)})) {
                  k = i32(${fe("uniforms.x_shape",n,t)}) - 1;
                }
                offset += k * i32(${fe("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},Ef=(e,t,r)=>{let i="";for(let n=t-1;n>=0;--n)i+=`
                k = i32(${e.indicesGet("indices",n)}) - ${fe("uniforms.pads",n,r)};
                if (k < 0)  {
                  k += i32(${fe("uniforms.x_shape",n,t)}]);
                }
                if (k >= i32(${fe("uniforms.x_shape",n,t)})) {
                  k -= i32(${fe("uniforms.x_shape",n,t)});
                }
                offset += k * i32(${fe("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},Cf=(e,t,r)=>{switch(r.mode){case 0:return Tf(e,t,r.pads.length);case 1:return kf(e,t,r.pads.length);case 2:return If(e,t,r.pads.length);case 3:return Ef(e,t,r.pads.length);default:throw new Error("Invalid mode")}},zf=(e,t)=>{let r=N.padShape(e[0].dims.slice(),t.pads),i=e[0].dims,n=N.size(r),s=[{type:12,data:n},{type:6,data:t.pads}],a=e.length>=3&&e[2].data;t.mode===0&&s.push({type:a?e[2].dataType:1,data:t.value}),s.push(...he(e[0].dims,r));let o=["rank"],u=d=>{let p=ce("output",e[0].dataType,r.length),f=W("x",e[0].dataType,i.length),m=f.type.value,y=Cf(p,i.length,t),_=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&_.push({name:"constant_value",type:a?m:"f32"}),`
            ${d.registerUniforms(_).declareVariables(f,p)}
            ${d.mainStart()}
            ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${p.offsetToIndices("global_idx")};

            var value = ${m}(0);
            ${y}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${a}`,inputDependencies:o},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(N.size(r)/64)},programUniforms:s}),getShaderSource:u}},Af=(e,t)=>{if(e.length>1){let r=e[1].getBigInt64Array(),i=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,n=e[0].dims.length,s=new Int32Array(2*n).fill(0);if(e.length>=4){let o=e[3].getBigInt64Array();for(let u=0;u<o.length;u++)s[Number(o[u])]=Number(r[u]),s[Number(o[u])+n]=Number(r[u+o.length])}else r.forEach((o,u)=>s[Number(u)]=Number(o));let a=[];return s.forEach(o=>a.push(o)),{mode:t.mode,value:i,pads:a}}else return t},I0=(e,t)=>{Sf(e.inputs);let r=Af(e.inputs,t);e.compute(zf(e.inputs,r),{inputs:[0]})}}),Qi,ja,Ka,Ya,Qa,Of,Rf,Za,Xa,E0,C0,Ja,z0,A0,eo,O0,R0,M0,B0,H1=K(()=>{Ft(),be(),ve(),$e(),Qi=e=>{if(Ge.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},ja=(e,t,r)=>{let i=t.format==="NHWC",n=e.dims.slice();i&&n.splice(1,0,n.pop());let s=Object.hasOwnProperty.call(t,"dilations"),a=t.kernelShape.slice(),o=t.strides.slice(),u=s?t.dilations.slice():[],d=t.pads.slice();bs.adjustPoolAttributes(r,n,a,o,u,d);let p=bs.computePoolOutputShape(r,n,o,u,a,d,t.autoPad),f=Object.assign({},t);s?Object.assign(f,{kernelShape:a,strides:o,pads:d,dilations:u,cacheKey:t.cacheKey}):Object.assign(f,{kernelShape:a,strides:o,pads:d,cacheKey:t.cacheKey});let m=p.slice();return m.push(m.splice(1,1)[0]),[f,i?m:p]},Ka=(e,t)=>{let r=t.format==="NHWC",i=N.size(e),n=N.size(t.kernelShape),s=[{type:12,data:i},{type:12,data:n}],a=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let o=t.kernelShape[t.kernelShape.length-1],u=t.strides[t.strides.length-1],d=t.pads[t.pads.length/2-1],p=t.pads[t.pads.length-1],f=!!(d+p);s.push({type:12,data:o},{type:12,data:u},{type:12,data:d},{type:12,data:p}),a.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let m=!1;if(t.kernelShape.length===2){let y=t.kernelShape[t.kernelShape.length-2],_=t.strides[t.strides.length-2],w=t.pads[t.pads.length/2-2],T=t.pads[t.pads.length-2];m=!!(w+T),s.push({type:12,data:y},{type:12,data:_},{type:12,data:w},{type:12,data:T}),a.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[s,a,!0,f,m]}else{if(r)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let o=N.computeStrides(t.kernelShape);s.push({type:12,data:o},{type:12,data:t.pads},{type:12,data:t.strides}),a.push({name:"kernelStrides",type:"u32",length:o.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let u=t.pads.reduce((d,p)=>d+p);return[s,a,!!u,!1,!1]}},Ya=(e,t,r,i,n,s,a,o,u,d,p,f)=>{let m=n.format==="NHWC",y=t.type.value,_=ce("output",t.type.tensor,i);if(n.kernelShape.length<=2){let w="",T="",v="",b=r-(m?2:1);if(p?w=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${b}] = indices[${b}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${b}] < 0 || xIndices[${b}]
                      >= uniforms.x_shape[${b}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${s}
                }`:w=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${b}] = indices[${b}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${s}
                }`,n.kernelShape.length===2){let k=r-(m?3:2);f?T=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${k}] = indices[${k}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${k}] < 0 || xIndices[${k}] >= uniforms.x_shape[${k}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:T=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${k}] = indices[${k}] * uniforms.sh - uniforms.phStart + j;
                `,v=`
              }
            `}return`
            ${e.registerUniforms(u).declareVariables(t,_)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${_.offsetToIndices("global_idx")};
              var xIndices = ${_.offsetToIndices("global_idx")};

              var value = ${y}(${o});
              var pad = 0;
              ${T}
              ${w}
              ${v}
              ${a}

              output[global_idx] = value;
            }`}else{if(m)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let w=n.kernelShape.length,T=n.pads.length,v="";return d?v=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${s}
              }`:v=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${s}
            `,`
            ${e.registerUniforms(u).declareVariables(t,_)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${_.offsetToIndices("global_idx")};
              var xIndices = ${_.offsetToIndices("global_idx")};

              var offsets: array<u32, ${w}>;

              var value = ${y}(${o});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${w-1}u; j++) {
                  offsets[j] = offset / ${fe("uniforms.kernelStrides","j",w)};
                  offset -= offsets[j] * ${fe("uniforms.kernelStrides","j",w)};
                }
                offsets[${w-1}] = offset;

                isPad = false;
                for (var j = ${r-w}u; j < ${r}u; j++) {
                  xIndices[j] = indices[j] * ${fe("uniforms.strides",`j - ${r-w}u`,w)}
                    + offsets[j - ${r-w}u] - ${fe("uniforms.pads","j - 2u",T)};
                  ${v}
              }
              ${a}

              output[global_idx] = value;
            }`}},Qa=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,Of=e=>`${Qa(e)};${e.countIncludePad}`,Rf=e=>`${Qa(e)};${e.storageOrder};${e.dilations}`,Za=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),Xa=(e,t,r,i)=>{let[n,s]=ja(t,i,r),a=W("x",t.dataType,t.dims.length),o=a.type.value,u="value += x_val;",d="";n.countIncludePad?d+=`value /= ${o}(uniforms.kernelSize);`:d+=`value /= ${o}(i32(uniforms.kernelSize) - pad);`;let[p,f,m,y,_]=Ka(s,n);p.push(...he(t.dims,s));let w=["rank"];return{name:e,shaderCache:{hint:`${i.cacheKey};${m};${y};${_}`,inputDependencies:w},getRunData:()=>({outputs:[{dims:s,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(N.size(s)/64)},programUniforms:p}),getShaderSource:T=>Ya(T,a,t.dims.length,s.length,n,u,d,0,f,m,y,_)}},E0=e=>{let t=e.count_include_pad!==0,r=Za(e);if(r.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for AveragePool");let i={countIncludePad:t,...r,cacheKey:""};return{...i,cacheKey:Of(i)}},C0=(e,t)=>{Qi(e.inputs),e.compute(Xa("AveragePool",e.inputs[0],!1,t))},Ja={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},z0=e=>{let t=e.format;return{format:t,...Ja,cacheKey:t}},A0=(e,t)=>{Qi(e.inputs),e.compute(Xa("GlobalAveragePool",e.inputs[0],!0,t))},eo=(e,t,r,i)=>{let[n,s]=ja(t,i,r),a=`
      value = max(x_val, value);
    `,o="",u=W("x",t.dataType,t.dims.length),d=["rank"],[p,f,m,y,_]=Ka(s,n);return p.push(...he(t.dims,s)),{name:e,shaderCache:{hint:`${i.cacheKey};${m};${y};${_}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:s,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(N.size(s)/64)},programUniforms:p}),getShaderSource:w=>Ya(w,u,t.dims.length,s.length,n,a,o,t.dataType===10?-65504:-1e5,f,m,y,_)}},O0=(e,t)=>{Qi(e.inputs),e.compute(eo("MaxPool",e.inputs[0],!1,t))},R0=e=>{let t=e.storage_order,r=e.dilations,i=Za(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(i.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for MaxPool");let n={storageOrder:t,dilations:r,...i,cacheKey:""};return{...n,cacheKey:Rf(n)}},M0=e=>{let t=e.format;return{format:t,...Ja,cacheKey:t}},B0=(e,t)=>{Qi(e.inputs),e.compute(eo("GlobalMaxPool",e.inputs[0],!0,t))}}),Mf,Bf,N0,D0,F1=K(()=>{be(),ve(),nt(),$e(),Mf=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[0].dataType===6&&e.length>2)throw new Error("In the case of dequantizing int32 there is no zero point.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((r,i)=>r===e[2].dims[i]).reduce((r,i)=>r&&i,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((n,s)=>s===t.axis||n===e[0].dims[s]).reduce((n,s)=>n&&s,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let r=e[0].dims[t.axis],i=e[1].dims[t.axis];if(t.blockSize<Math.ceil(r/i)||t.blockSize>Math.ceil(r/(i-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},Bf=(e,t)=>{let r=N.normalizeAxis(t.axis,e[0].dims.length),i=e[0].dataType,n=i===3,s=e[0].dims,a=e[1].dataType,o=N.size(s),u=i===3||i===2,d=u?[Math.ceil(N.size(e[0].dims)/4)]:e[0].dims,p=e[1].dims,f=e.length>2?e[2]:void 0,m=f?u?[Math.ceil(N.size(f.dims)/4)]:f.dims:void 0,y=p.length===0||p.length===1&&p[0]===1,_=y===!1&&p.length===1,w=it(o),T=y&&(!u||w===4),v=T?w:1,b=T&&!u?w:1,k=W("input",u?12:i,d.length,b),S=W("scale",a,p.length),I=f?W("zero_point",u?12:i,m.length):void 0,z=ce("output",a,s.length,v),O=[k,S];I&&O.push(I);let $=[d,p];f&&$.push(m);let L=[{type:12,data:o/v},{type:12,data:r},{type:12,data:t.blockSize},...he(...$,s)],V=le=>{let ne=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${le.registerUniforms(ne).declareVariables(...O,z)}
      ${le.mainStart()}
          ${le.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${z.offsetToIndices("global_idx")};

          // Set input x
          ${u?`
            let input = ${k.getByOffset("global_idx / 4")};
            let x_vec = ${n?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${v===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${k.getByOffset("global_idx")};`};

          // Set scale input
          ${y?`let scale_value= ${S.getByOffset("0")}`:_?`
            let scale_index = ${z.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${S.getByOffset("scale_index")};`:`
            var scale_indices: ${S.type.indices} = output_indices;
            let index = ${S.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${S.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${S.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${I?y?u?`
                let zero_point_input = ${I.getByOffset("0")};
                let zero_point_vec =  ${n?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${I.getByOffset("0")}`:_?u?`
                let zero_point_index = ${z.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${I.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${n?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${z.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${I.getByOffset("zero_point_index")};`:u?`
                let zero_point_offset = ${S.indicesToOffset("scale_indices")};
                let zero_point_input = ${I.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${n?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${I.getByIndices("scale_indices")};`:`let zero_point_value = ${u?n?"i32":"u32":k.type.value}(0);`};
      // Compute and write output
      ${z.setByOffset("global_idx",`${z.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:I?["rank","rank","rank"]:["rank","rank"]},getShaderSource:V,getRunData:()=>({outputs:[{dims:s,dataType:a}],dispatchGroup:{x:Math.ceil(o/v/64),y:1,z:1},programUniforms:L})}},N0=(e,t)=>{Mf(e.inputs,t),e.compute(Bf(e.inputs,t))},D0=e=>Le({axis:e.axis,blockSize:e.blockSize})}),Nf,Df,P0,G1=K(()=>{Ft(),be(),$e(),Nf=(e,t,r)=>{let i=e===t,n=e<t&&r<0,s=e>t&&r>0;if(i||n||s)throw new Error("Range these inputs' contents are invalid.")},Df=(e,t,r,i)=>{let n=Math.abs(Math.ceil((t-e)/r)),s=[n],a=n,o=[{type:12,data:a},{type:i,data:e},{type:i,data:r},...he(s)],u=d=>{let p=ce("output",i,s.length),f=p.type.value,m=[{name:"outputSize",type:"u32"},{name:"start",type:f},{name:"delta",type:f}];return`
        ${d.registerUniforms(m).declareVariables(p)}
        ${d.mainStart()}
        ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${f}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${i}`},getShaderSource:u,getRunData:()=>({outputs:[{dims:s,dataType:i}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:o})}},P0=e=>{let t=0,r=0,i=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],r=e.inputs[1].getInt32Array()[0],i=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],r=e.inputs[1].getFloat32Array()[0],i=e.inputs[2].getFloat32Array()[0]),Ge.webgpu.validateInputContent&&Nf(t,r,i),e.compute(Df(t,r,i,e.inputs[0].dataType),{inputs:[]})}}),Pf,Uf,U0,L0,j1=K(()=>{be(),ve(),nt(),$e(),Pf=(e,t,r,i)=>{if(e!=="none"&&i!=="i32"&&i!=="u32"&&i!=="f32")throw new Error(`Input ${i} is not supported with reduction ${e}.`);let n=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,s=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case"none":return`${t}=${r};`;case"add":return i==="i32"||i==="u32"?`atomicAdd(&${t}, bitcast<${i}>(${r}));`:`
              ${n}bitcast<${i}>(oldValue) + (${r})${s}`;case"max":return i==="i32"||i==="u32"?`atomicMax(&${t}, bitcast<${i}>(${r}));`:`
                ${n}max(bitcast<f32>(oldValue), (${r}))${s}`;case"min":return i==="i32"||i==="u32"?`atomicMin(&${t}, bitcast<${i}>(${r}));`:`${n}min(bitcast<${i}>(oldValue), (${r}))${s}`;case"mul":return`${n}(bitcast<${i}>(oldValue) * (${r}))${s}`;default:throw new Error(`Reduction ${e} is not supported.`)}},Uf=(e,t)=>{let r=e[0].dims,i=e[1].dims,n=r,s=1,a=Math.ceil(N.sizeToDimension(i,i.length-1)/s),o=i[i.length-1],u=N.sizeFromDimension(r,o),d=[{type:12,data:a},{type:12,data:o},{type:12,data:u},...he(e[1].dims,e[2].dims,n)],p=f=>{let m=W("indices",e[1].dataType,e[1].dims.length),y=W("updates",e[2].dataType,e[2].dims.length,s),_=t.reduction!=="none"&&t.reduction!==""?hg("output",e[0].dataType,n.length):ce("output",e[0].dataType,n.length,s);return`
      ${f.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(m,y,_)}
      ${f.mainStart()}
        ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var data_offset = 0u;
  let indices_start = uniforms.last_index_dimension * global_idx;
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${e[0].dims.length===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${Pf(t.reduction,"output[data_offset + i]","value",_.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:d}),getShaderSource:p}},U0=e=>Le({reduction:e.reduction}),L0=(e,t)=>{e.compute(Uf(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),Lf,Wf,qf,to,Vf,Hf,Ff,Gf,jf,Kf,Yf,Qf,ro,Zf,Xf,Jf,eh,th,W0,q0,K1=K(()=>{be(),ve(),nt(),$e(),Lf=(e,t)=>{if(e.every(r=>r>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},Wf=(e,t,r)=>{t.every(n=>n>=0&&n<r||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let i=new Array(r).fill(1);return t.forEach((n,s)=>i[n]=e[s]),i},qf=(e,t,r,i,n,s)=>{let[a,o,u]=r>10?[1,2,3]:[-1,e.length>1?1:-1,-1],d=e[0].dims.length;if(a>0&&e.length>a&&e[a].dims.length>0)e[a].getFloat32Array().forEach(p=>s.push(p));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(o>0&&e.length>o&&e[o].dims.length===1&&e[o].dims[0]>0){if(e[o].getFloat32Array().forEach(p=>i.push(p)),i.length!==0&&i.length!==d&&r>=18&&i.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");Lf(i,t),t.axes.length>0&&Wf(i,t.axes,d).forEach((p,f)=>i[f]=p)}if(u>0&&e.length>u&&e[u].dims.length===1&&e[u].dims[0]>0&&(e[u].getBigInt64Array().forEach(p=>n.push(Number(p))),n.length!==0&&n.length!==d&&r>=18&&n.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(i.length!==0&&i.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(n.length!==0&&n.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof i<"u"&&typeof n<"u"&&i.length>0&&n.length>d)throw new Error("Resize requires only of scales or sizes to be specified")},to=(e,t,r,i)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${i}(big / (${r}));
  let fract = ${i}(big % (${r})) / ${i}(${r});
  return whole + fract;
`,Vf=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${to("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${to("xResized","lengthOriginal - 1","lengthResized - 1",t)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",Hf=(e,t,r)=>`fn getNearestPixelFromOriginal(xOriginal: ${r}, isDownSample: bool) -> ${r} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",Ff=(e,t,r)=>{let i=new Array(r).fill(0).concat(new Array(r).fill(1)),n=e.length===0?i:e.slice();return t.length>0?(t.forEach((s,a)=>{i[s]=n[a],i[a+r]=n[t.length+a]}),i):n},Gf=(e,t,r,i)=>{let n=[];if(r.length>0)if(i.length>0){if(e.forEach(s=>n.push(s)),Math.max(...i)>e.length)throw new Error("axes is out of bound");i.forEach((s,a)=>n[s]=r[a])}else r.forEach(s=>n.push(s));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");n=e.map((s,a)=>Math.round(s*t[a]))}return n},jf=(e,t,r)=>{let i=(()=>{switch(r.keepAspectRatioPolicy){case"not_larger":return r.axes.length>0?Math.min(...r.axes.map(s=>t[s]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return r.axes.length>0?Math.max(...r.axes.map(s=>t[s]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${r.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let n=e.slice();return r.axes.length>0?(r.axes.forEach(s=>t[s]=i),r.axes.forEach(s=>n[s]=Math.round(e[s]*t[s]))):(t.fill(i,0,t.length),n.forEach((s,a)=>n[a]=Math.round(s*t[a]))),n},Kf=(e,t,r,i,n)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${r.length}> {
      var original_indices: array<${e.type.value}, ${r.length}>;
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${fe("uniforms.scales","i",i)};
        var roi_low = ${fe("uniforms.roi","i",n)};
        var roi_hi = ${fe("uniforms.roi",`i + ${t.length}`,n)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${fe("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${fe("uniforms.output_shape","i",r.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,Yf=(e,t,r,i,n,s,a)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${i.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${fe("uniforms.scales","i",n)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${fe("uniforms.roi","i",s)};
          var roi_hi = ${fe("uniforms.roi",`i + ${r.length}`,s)};
          var input_shape_i = ${fe("uniforms.input_shape","i",r.length)};
          var output_shape_i = ${fe("uniforms.output_shape","i",i.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${a} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`,Qf=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${fe("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,ro=(e,t,r,i)=>e.rank>i?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",r,"batch")};
`:"",Zf=(e,t,r,i,n)=>{let[s,a,o,u]=r.length===2?[-1,0,1,-1]:[0,2,3,1],d=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${d} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",a,`max(0, min(row, ${r[a]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(col, ${r[o]} - 1))`)};
      ${ro(e,u,s,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${d} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${d} = originalIndices[${a}];
      var col:${d} = originalIndices[${o}];
      ${i?`if (row < 0 || row > (${r[a]} - 1) || col < 0 || col > (${r[o]} - 1)) {
        return ${n};
      }`:""};
      row = max(0, min(row, ${r[a]} - 1));
      col = max(0, min(col, ${r[o]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${r.length>2?`u32(originalIndices[${u}])`:"0"};
      var batch: u32 =  ${r.length>2?`u32(originalIndices[${s}])`:"0"};
      var x11: ${d} = getInputValue(batch, channel, row1, col1);
      var x12: ${d} = getInputValue(batch, channel, row1, col2);
      var x21: ${d} = getInputValue(batch, channel, row2, col1);
      var x22: ${d} = getInputValue(batch, channel, row2, col2);
      var dx1: ${d} = abs(row - ${d}(row1));
      var dx2: ${d} = abs(${d}(row2) - row);
      var dy1: ${d} = abs(col - ${d}(col1));
      var dy2: ${d} = abs(${d}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},Xf=(e,t,r,i,n,s,a,o,u,d)=>{let p=r.length===2,[f,m]=p?[0,1]:[2,3],y=e.type.value,_=w=>{let T=w===f?"row":"col";return`
      fn ${T}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${y} {
        var output_index = ${t.indicesGet("output_indices",w)};
        var originalIdx: ${y} = getOriginalCoordinateFromResizedCoordinate(output_index, ${n[w]},
        ${i[w]}, ${r[w]}, ${s[w]}, ${s[w]} + ${r.length});
        var fractOriginalIdx: ${y} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${o} && (originalIdx < 0 || originalIdx > (${r[w]} - 1))) {
          return ${u};
        }
        var data: array<${y}, 4> = array<${y}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${T}: ${y} = originalIdx + ${y}(i);
          if (${T} < 0 || ${T} >= ${r[w]}) {
            ${d?`coefs[i + 1] = 0.0;
                        continue;`:o?`return ${u};`:`${T} = max(0, min(${T}, ${r[w]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",w,`u32(${T})`)};
          data[i + 1] = ${w===f?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${_(f)};
    ${_(m)};
  fn getCubicInterpolationCoefs(s: ${y}) -> array<${y}, 4> {
    var absS = abs(s);
    var coeffs: array<${y}, 4> = array<${y}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${y} = 1.0 - absS;
    var twoMinusAbsS: ${y} = 2.0 - absS;
    var onePlusAbsS: ${y} = 1.0 + absS;
    coeffs[0] = ((${a} * onePlusAbsS - 5 * ${a}) * onePlusAbsS + 8 * ${a}) * onePlusAbsS - 4 * ${a};
    coeffs[1] = ((${a} + 2) * absS - (${a} + 3)) * absS * absS + 1;
    coeffs[2] = ((${a} + 2) * oneMinusAbsS - (${a} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${a} * twoMinusAbsS - 5 * ${a}) * twoMinusAbsS + 8 * ${a}) * twoMinusAbsS - 4 * ${a};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${y}, 4>, coefs: array<${y}, 4>) -> ${y} {
    var coefsSum: ${y} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${y} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},Jf=(e,t,r,i,n)=>{let[s,a,o,u,d]=r.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],p=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${p} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",a,`max(0, min(depth, ${r[a]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(height, ${r[o]} - 1))`)};
      ${e.indicesSet("input_indices",u,`max(0, min(width, ${r[u]} - 1))`)};
      ${ro(e,d,s,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${p} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${p} = originalIndices[${a}];
      var height:${p} = originalIndices[${o}];
      var width:${p} = originalIndices[${u}];
      ${i?`if (depth < 0 || depth > (${r[a]} - 1) || height < 0 || height > (${r[o]} - 1) || width < 0 || (width > ${r[u]} - 1)) {
      return ${n};
        }`:""};

    depth = max(0, min(depth, ${r[a]} - 1));
      height = max(0, min(height, ${r[o]} - 1));
      width = max(0, min(width, ${r[u]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${r.length>3?`u32(originalIndices[${d}])`:"0"};
      var batch: u32 =  ${r.length>3?`u32(originalIndices[${s}])`:"0"};

      var x111: ${p} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${p} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${p} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${p} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${p} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${p} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${p} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${p} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${p} = abs(depth - ${p}(depth1));
      var dx2: ${p} = abs(${p}(depth2) - depth);
      var dy1: ${p} = abs(height - ${p}(height1));
      var dy2: ${p} = abs(${p}(height2) - height);
      var dz1: ${p} = abs(width - ${p}(width1));
      var dz2: ${p} = abs(${p}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},eh=(e,t,r,i,n,s)=>{let a=e.dims,o=Ff(s,t.axes,a.length),u=Gf(a,i,n,t.axes),d=i.slice();i.length===0&&(d=a.map((b,k)=>b===0?1:u[k]/b),t.keepAspectRatioPolicy!=="stretch"&&(u=jf(a,d,t)));let p=ce("output",e.dataType,u.length),f=W("input",e.dataType,a.length),m=N.size(u),y=a.length===u.length&&a.every((b,k)=>b===u[k]),_=t.coordinateTransformMode==="tf_crop_and_resize",w=t.extrapolationValue,T=f.type.value,v=b=>`
      ${y?"":`
      ${Vf(t.coordinateTransformMode,T)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${Qf(f,a)};
              ${Hf(t.nearestMode,r,T)};
              ${Yf(f,p,a,u,d.length,o.length,_)};
              `;case"linear":return`
              ${Kf(p,a,u,d.length,o.length)};
              ${(()=>{if(a.length===2||a.length===4)return`${Zf(f,p,a,_,w)}`;if(a.length===3||a.length===5)return`${Jf(f,p,a,_,w)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(a.length===2||a.length===4)return`${Xf(f,p,a,u,d,o,t.cubicCoeffA,_,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${b.registerUniform("output_size","u32").registerUniform("scales","f32",d.length).registerUniform("roi","f32",o.length).declareVariables(f,p)}
      ${b.mainStart()}
        ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${y?"output[global_idx] = input[global_idx];":`
        let output_indices = ${p.offsetToIndices("global_idx")};
        var input_indices: ${f.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${f.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${a.length===2||a.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${r}|${d.length>0?t.mode==="cubic"?d:d.length:""}|${n.length>0?n:""}|${o.length>0?o:""}|${y}|${t.mode==="nearest"?a.length:a}`,inputDependencies:["rank"]},getShaderSource:v,getRunData:()=>({outputs:[{dims:u,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:[{type:12,data:m},{type:1,data:d},{type:1,data:o},...he(a,u)]})}},th=e=>{let t=e.customDataBuffer;return new Uint32Array(t,t.byteOffset,1)[0]},W0=(e,t)=>{let r=[],i=[],n=[],s=th(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");qf(e.inputs,t,s,r,i,n),e.compute(eh(e.inputs[0],t,s,r,i,n),{inputs:[0]})},q0=e=>{let t=e.antialias,r=e.axes,i=e.coordinateTransformMode,n=e.cubicCoeffA,s=e.excludeOutside!==0,a=e.extrapolationValue,o=e.keepAspectRatioPolicy,u=e.mode,d=e.nearestMode===""?"simple":e.nearestMode;return Le({antialias:t,axes:r,coordinateTransformMode:i,cubicCoeffA:n,excludeOutside:s,extrapolationValue:a,keepAspectRatioPolicy:o,mode:u,nearestMode:d})}}),rh,ih,V0,Y1=K(()=>{be(),ve(),$e(),rh=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],r=e[1],i=e[2];if(t.dataType!==r.dataType||t.dataType!==i.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(r.dims.length!==3&&r.dims.length!==2)throw new Error("Skip must be 2D or 3D");let n=t.dims[t.dims.length-1],s=t.dims[t.dims.length-2];if(r.dims[r.dims.length-1]!==n)throw new Error("Skip must have the same hidden size as input");if(r.dims[r.dims.length-2]!==s)throw new Error("Skip must have the same sequence length as input");if(i.dims.length!==1)throw new Error("Gamma must be 1D");if(i.dims[i.dims.length-1]!==n)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let a=e[3];if(a.dims.length!==1)throw new Error("Beta must be 1D");if(a.dims[a.dims.length-1]!==n)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let a=e[4];if(a.dims.length!==1)throw new Error("Bias must be 1D");if(a.dims[a.dims.length-1]!==n)throw new Error("Bias must have the same hidden size as input")}},ih=(e,t,r,i)=>{let n=t.simplified,s=e[0].dims,a=N.size(s),o=s,u=a,d=s.slice(-1)[0],p=i?s.slice(0,-1).concat(1):[],f=!n&&e.length>3,m=e.length>4,y=i&&r>1,_=i&&r>2,w=r>3,T=64,v=it(d),b=[{type:12,data:u},{type:12,data:v},{type:12,data:d},{type:1,data:t.epsilon}],k=I=>{let z=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],O=[W("x",e[0].dataType,e[0].dims,v),W("skip",e[1].dataType,e[1].dims,v),W("gamma",e[2].dataType,e[2].dims,v)];f&&O.push(W("beta",e[3].dataType,e[3].dims,v)),m&&O.push(W("bias",e[4].dataType,e[4].dims,v)),O.push(ce("output",e[0].dataType,o,v)),y&&O.push(ce("mean_output",1,p)),_&&O.push(ce("inv_std_output",1,p)),w&&O.push(ce("input_skip_bias_sum",e[0].dataType,o,v));let $=ht(e[0].dataType),L=ht(1,v);return`

      ${I.registerUniforms(z).declareVariables(...O)}
      var<workgroup> sum_shared : array<${L}, ${T}>;
      var<workgroup> sum_squared_shared : array<${L}, ${T}>;

      ${I.mainStart([T,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${T};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${T};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${T-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${m?"bias[offset1d + i]":$+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${w?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${xi($,v,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${T};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${Fr("sum",v)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${Fr("square_sum",v)} / f32(uniforms.hidden_size) ${n?"":"- mean * mean"} + uniforms.epsilon);
        ${y?"mean_output[global_idx] = mean;":""}
        ${_?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${n?"":`- ${$}(mean)`}) *
            ${$}(inv_std_dev) * gamma[offset1d + i]
            ${f?"+ beta[offset1d + i]":""};
        }
      }`},S=[{dims:o,dataType:e[0].dataType}];return r>1&&S.push({dims:p,dataType:1}),r>2&&S.push({dims:p,dataType:1}),r>3&&S.push({dims:s,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${v};${y};${_};${w}`,inputDependencies:e.map((I,z)=>"type")},getShaderSource:k,getRunData:()=>({outputs:S,dispatchGroup:{x:Math.ceil(u/d)},programUniforms:b})}},V0=(e,t)=>{rh(e.inputs);let r=[0];e.outputCount>1&&r.push(-3),e.outputCount>2&&r.push(-3),e.outputCount>3&&r.push(3),e.compute(ih(e.inputs,t,e.outputCount,!1),{outputs:r})}}),nh,Zi,sh,io,ah,oh,H0,F0,Q1=K(()=>{be(),ve(),nt(),$e(),nh=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((r,i)=>{if(e[i+1].dataType!==6&&e[i+1].dataType!==7)throw new Error(`Input ${i} must be an array of int32 or int64`)})},Zi=(e,t)=>{let r=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(i=>r.push(Number(i)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(i=>r.push(Number(i)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return r},sh=(e,t)=>{if(e.length>1){let r=Zi(e,1),i=Zi(e,2),n=Zi(e,3);return n.length===0&&(n=[...Array(e[0].dims.length).keys()]),Le({starts:r,ends:i,axes:n})}else return t},io=(e,t,r,i,n)=>{let s=e;return e<0&&(s+=r[i[t]]),n[t]<0?Math.max(0,Math.min(s,r[i[t]]-1)):Math.max(0,Math.min(s,r[i[t]]))},ah=(e,t,r)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${r.length-1}; i >= 0; i--) {
            let input_shape_i = ${fe("uniforms.input_shape","i",r.length)};
            let steps_i = ${fe("uniforms.steps","i",r.length)};
            let signs_i = ${fe("uniforms.signs","i",r.length)};
            let starts_i = ${fe("uniforms.starts","i",r.length)};
            var output_index = ${t.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,oh=(e,t)=>{let r=e[0].dims,i=N.size(r),n=t.axes.length>0?N.normalizeAxes(t.axes,r.length):[...Array(r.length).keys()],s=Zi(e,4);s.forEach(v=>v!==0||(()=>{throw new Error("step cannot be 0")})),s.length===0&&(s=Array(n.length).fill(1));let a=t.starts.map((v,b)=>io(v,b,r,n,s)),o=t.ends.map((v,b)=>io(v,b,r,n,s));if(n.length!==a.length||n.length!==o.length)throw new Error("start, ends and axes should have the same number of elements");if(n.length!==r.length)for(let v=0;v<r.length;++v)n.includes(v)||(a.splice(v,0,0),o.splice(v,0,r[v]),s.splice(v,0,1));let u=s.map(v=>Math.sign(v));s.forEach((v,b,k)=>{if(v<0){let S=(o[b]-a[b])/v,I=a[b],z=I+S*s[b];a[b]=z,o[b]=I,k[b]=-v}});let d=r.slice(0);n.forEach((v,b)=>{d[v]=Math.ceil((o[v]-a[v])/s[v])});let p={dims:d,dataType:e[0].dataType},f=ce("output",e[0].dataType,d.length),m=W("input",e[0].dataType,e[0].dims.length),y=N.size(d),_=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:a.length},{name:"signs",type:"i32",length:u.length},{name:"steps",type:"u32",length:s.length}],w=[{type:12,data:y},{type:12,data:a},{type:6,data:u},{type:12,data:s},...he(e[0].dims,d)],T=v=>`
      ${v.registerUniforms(_).declareVariables(m,f)}
        ${ah(m,f,r)}
        ${v.mainStart()}
          ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${f.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${f.setByOffset("global_idx",m.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${u.length}_${a.length}_${s.length}`,inputDependencies:["rank"]},getShaderSource:T,getRunData:()=>({outputs:[p],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:w})}},H0=(e,t)=>{nh(e.inputs,t);let r=sh(e.inputs,t);e.compute(oh(e.inputs,r),{inputs:[0]})},F0=e=>{let t=e.starts,r=e.ends,i=e.axes;return Le({starts:t,ends:r,axes:i})}}),uh,lh,G0,j0,Z1=K(()=>{be(),ve(),nt(),Gr(),$e(),uh=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},lh=(e,t)=>{let r=e.inputs[0],i=r.dims,n=N.size(i),s=i.length,a=N.normalizeAxis(t.axis,s),o=a<i.length-1,u,d=[];o?(d=Array.from({length:s},(O,$)=>$),d[a]=s-1,d[s-1]=a,u=e.compute(Ut(r,d),{inputs:[r],outputs:[-1]})[0]):u=r;let p=u.dims,f=p[s-1],m=n/f,y=it(f),_=f/y,w=64;m===1&&(w=256);let T=(O,$)=>$===4?`max(max(${O}.x, ${O}.y), max(${O}.z, ${O}.w))`:$===2?`max(${O}.x, ${O}.y)`:$===3?`max(max(${O}.x, ${O}.y), ${O}.z)`:O,v=W("x",u.dataType,u.dims,y),b=ce("result",u.dataType,u.dims,y),k=v.type.value,S=ht(u.dataType)==="f32"?`var threadMax = ${k}(-3.4028234663852886e+38f);`:`var threadMax = ${k}(-65504.0h);`,I=O=>`
      var<workgroup> rowMaxShared : ${k};
      var<workgroup> rowSumShared : ${k};
      var<workgroup> threadShared : array<${k}, ${w}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${k} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${k}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${O.registerUniform("packedCols","i32").declareVariables(v,b)}
      ${O.mainStart(w)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${w};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${S}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${k}(${T("threadShared[0]",y)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${k}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${k}(${Fr("threadShared[0]",y)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${k}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`,z=e.compute({name:"Softmax",shaderCache:{hint:`${y};${w}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:p,dataType:u.dataType}],dispatchGroup:{x:m},programUniforms:[{type:6,data:_}]}),getShaderSource:I},{inputs:[u],outputs:[o?-1:0]})[0];o&&e.compute(Ut(z,d),{inputs:[z]})},G0=(e,t)=>{uh(e.inputs),lh(e,t)},j0=e=>Le({axis:e.axis})}),no,dh,ch,ph,K0,X1=K(()=>{be(),ve(),$e(),no=e=>Array.from(e.getBigInt64Array(),Number),dh=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(no(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},ch=(e,t)=>{let r=[];for(let i=0;i<e.length;++i)r.push(e[i]*t[i]);return r},ph=(e,t)=>{let r=e[0].dims,i=t??no(e[1]),n=ch(r,i),s=N.size(n),a=e[0].dataType,o=W("input",a,r.length),u=ce("output",a,n.length),d=p=>`
      const inputShape = ${o.indices(...r)};
      ${p.registerUniform("output_size","u32").declareVariables(o,u)}
      ${p.mainStart()}
      ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${u.offsetToIndices("global_idx")};
      var input_indices: ${o.type.indices};
      for (var i = 0; i < ${r.length}; i++) {
        let input_dim_i = ${o.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${u.indicesGet("output_indices","i")}  % input_dim_i;

        ${o.indicesSet("input_indices","i","input_dim_value")}
      }
      ${u.setByOffset("global_idx",o.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${i}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:[{type:12,data:s},...he(e[0].dims,n)]}),getShaderSource:d}},K0=e=>{dh(e.inputs),e.compute(ph(e.inputs),{inputs:[0]})}}),fh,hh,Y0,J1=K(()=>{be(),ve(),$e(),fh=(e,t,r,i,n)=>{let s=ce("output_data",n,r.length,4),a=W("a_data",t[1].dataType,t[1].dims.length,4),o=W("b_data",t[2].dataType,t[2].dims.length,4),u=W("c_data",t[0].dataType,t[0].dims.length,4),d,p=(f,m,y)=>`select(${m}, ${f}, ${y})`;if(!i)d=s.setByOffset("global_idx",p(a.getByOffset("global_idx"),o.getByOffset("global_idx"),u.getByOffset("global_idx")));else{let f=(m,y,_="")=>{let w=`a_data[index_a${y}][component_a${y}]`,T=`b_data[index_b${y}][component_b${y}]`,v=`bool(c_data[index_c${y}] & (0xffu << (component_c${y} * 8)))`;return`
            let output_indices${y} = ${s.offsetToIndices(`global_idx * 4u + ${y}u`)};
            let offset_a${y} = ${a.broadcastedIndicesToOffset(`output_indices${y}`,s)};
            let offset_b${y} = ${o.broadcastedIndicesToOffset(`output_indices${y}`,s)};
            let offset_c${y} = ${u.broadcastedIndicesToOffset(`output_indices${y}`,s)};
            let index_a${y} = offset_a${y} / 4u;
            let index_b${y} = offset_b${y} / 4u;
            let index_c${y} = offset_c${y} / 4u;
            let component_a${y} = offset_a${y} % 4u;
            let component_b${y} = offset_b${y} % 4u;
            let component_c${y} = offset_c${y} % 4u;
            ${m}[${y}] = ${_}(${p(w,T,v)});
          `};n===9?d=`
            var data = vec4<u32>(0);
            ${f("data",0,"u32")}
            ${f("data",1,"u32")}
            ${f("data",2,"u32")}
            ${f("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:d=`
            ${f("output_data[global_idx]",0)}
            ${f("output_data[global_idx]",1)}
            ${f("output_data[global_idx]",2)}
            ${f("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(u,a,o,s)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${d}
      }`},hh=e=>{let t=e[1].dims,r=e[2].dims,i=e[0].dims,n=e[1].dataType,s=!(N.areEqual(t,r)&&N.areEqual(r,i)),a=t,o=N.size(t);if(s){let d=zi.calcShape(zi.calcShape(t,r,!1),i,!1);if(!d)throw new Error("Can't perform where op on the given tensors");a=d,o=N.size(a)}let u=Math.ceil(o/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:d=>fh(d,e,a,s,n),getRunData:()=>({outputs:[{dims:a,dataType:n}],dispatchGroup:{x:Math.ceil(o/64/4)},programUniforms:[{type:12,data:u},...he(i,t,r,a)]})}},Y0=e=>{e.compute(hh(e.inputs))}}),Q0,e2=K(()=>{h1(),$u(),m1(),g1(),y1(),_1(),b1(),S1(),k1(),I1(),E1(),C1(),z1(),A1(),O1(),R1(),M1(),B1(),N1(),D1(),P1(),U1(),L1(),W1(),q1(),m0(),V1(),H1(),F1(),G1(),j1(),vu(),K1(),w0(),Y1(),Q1(),Z1(),_0(),X1(),Gr(),xu(),J1(),Q0=new Map([["Abs",[Vg]],["Acos",[Hg]],["Acosh",[Fg]],["Add",[Ty]],["ArgMax",[Ug,zo]],["ArgMin",[Pg,zo]],["Asin",[Gg]],["Asinh",[jg]],["Atan",[Kg]],["Atanh",[Yg]],["Attention",[Lg]],["AveragePool",[C0,E0]],["BatchNormalization",[Wg]],["BiasAdd",[qg]],["BiasSplitGelu",[Sy]],["Cast",[Zg,Qg]],["Ceil",[Jg]],["Clip",[Xg]],["Concat",[By,Ny]],["Conv",[No,Bo]],["ConvTranspose",[Gy,Fy]],["Cos",[ey]],["Cosh",[ty]],["CumSum",[jy,Ky]],["DepthToSpace",[Yy,Qy]],["DequantizeLinear",[N0,D0]],["Div",[ky]],["Einsum",[Zy,Xy]],["Elu",[ry,sn]],["Equal",[Iy]],["Erf",[iy]],["Exp",[ny]],["Expand",[Jy]],["FastGelu",[e0]],["Floor",[sy]],["FusedConv",[No,Bo]],["Gather",[r0,t0]],["GatherElements",[u0,o0]],["GatherBlockQuantized",[s0,a0]],["GatherND",[i0,n0]],["Gelu",[ay]],["Gemm",[d0,l0]],["GlobalAveragePool",[A0,z0]],["GlobalMaxPool",[B0,M0]],["Greater",[Ay]],["GreaterOrEqual",[Ry]],["GridSample",[c0,p0]],["GroupQueryAttention",[v0]],["HardSigmoid",[hy,fy]],["InstanceNormalization",[$0]],["LayerNormalization",[x0]],["LeakyRelu",[oy,sn]],["Less",[Oy]],["LessOrEqual",[My]],["Log",[$y]],["MatMul",[S0]],["MatMulNBits",[T0,k0]],["MaxPool",[O0,R0]],["Mul",[Ey]],["MultiHeadAttention",[h0,f0]],["Neg",[ly]],["Not",[uy]],["Pad",[I0]],["Pow",[Cy]],["QuickGelu",[xy,sn]],["Range",[P0]],["Reciprocal",[dy]],["ReduceMin",[Rg]],["ReduceMean",[Eg]],["ReduceMax",[Og]],["ReduceSum",[Bg]],["ReduceProd",[Mg]],["ReduceL1",[Cg]],["ReduceL2",[zg]],["ReduceLogSum",[Dg]],["ReduceLogSumExp",[Ag]],["ReduceSumSquare",[Ng]],["Relu",[cy]],["Resize",[W0,q0]],["RotaryEmbedding",[b0]],["ScatterND",[L0,U0]],["Sigmoid",[py]],["Sin",[my]],["Sinh",[gy]],["Slice",[H0,F0]],["SkipLayerNormalization",[V0]],["Split",[g0,y0]],["Sqrt",[yy]],["Softmax",[G0,j0]],["Sub",[zy]],["Tan",[_y]],["Tanh",[by]],["ThresholdedRelu",[vy,sn]],["Tile",[K0]],["Transpose",[gg,yg]],["Where",[Y0]]])}),Z0,t2=K(()=>{Ft(),Br(),$e(),Z0=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,r,i,n){br(e.programInfo.name);let s=this.backend.device,a=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let o=[];for(let d of t)o.push({binding:o.length,resource:{buffer:d.buffer}});for(let d of r)o.push({binding:o.length,resource:{buffer:d.buffer}});n&&o.push({binding:o.length,resource:n});let u=s.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:o,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let d={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:u,dispatchGroup:i};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(d)}a.setPipeline(e.computePipeline),a.setBindGroup(0,u),a.dispatchWorkgroups(...i),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),ir(e.programInfo.name)}dispose(){}build(e,t){br(e.name);let r=this.backend.device,i=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(d=>{r.features.has(d.feature)&&i.push(`enable ${d.extension};`)});let n=mg(t,this.backend.device.limits),s=e.getShaderSource(n),a=`${i.join(`
`)}
${n.additionalImplementations}
${s}`,o=r.createShaderModule({code:a,label:e.name});Ne("verbose",()=>`[WebGPU] ${e.name} shader code: ${a}`);let u=r.createComputePipeline({compute:{module:o,entryPoint:"main"},layout:"auto",label:e.name});return ir(e.name),{programInfo:e,computePipeline:u,uniformVariablesInfo:n.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,r=typeof e=="number"?1:e.y||1,i=typeof e=="number"?1:e.z||1,n=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=n&&r<=n&&i<=n)return[t,r,i];let s=t*r*i,a=Math.ceil(Math.sqrt(s));if(a>n){if(a=Math.ceil(Math.cbrt(s)),a>n)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[a,a,a]}else return[a,a,1]}}}),X0={};Oi(X0,{WebGpuBackend:()=>J0});var mh,gh,yh,J0,r2=K(()=>{Ft(),be(),Br(),dg(),p1(),e2(),t2(),mh=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let r=[];for(let i=0;i<e.length;++i){let n=e[i].dataType;switch(t[i]){case"none":{r.push("");break}case"type":{r.push(`${n}`);break}case"rank":{let s=e[i].dims.length;r.push(`${n};${s}`);break}case"dims":{let s=e[i].dims.join(",");r.push(`${n};${s}`);break}default:throw new Error(`unsupported input dependency: ${t[i]}`)}}return r.join("|")},gh=(e,t,r)=>{let i=e.name;return e.shaderCache?.hint&&(i+="["+e.shaderCache.hint+"]"),i+=":"+r+`:${mh(t,e.shaderCache?.inputDependencies??new Array(t.length).fill("dims"))}`,i},yh=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},J0=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let r=[],i={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:r},n=s=>t.features.has(s)&&r.push(s)&&!0;n("chromium-experimental-timestamp-query-inside-passes")||n("timestamp-query"),n("shader-f16"),n("subgroups"),this.device=await t.requestDevice(i),this.adapterInfo=new yh(t.info||await t.requestAdapterInfo()),this.gpuDataManager=fg(this),this.programManager=new Z0(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,yu(e.logLevel,!!e.debug),this.device.onuncapturederror=s=>{s.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${s.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!1}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose()}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;br(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigUint64Array(e.getMappedRange()),r=this.pendingQueries.get(e);for(let i=0;i<t.length/2;i++){let n=r[i],s=n.kernelId,a=this.kernels.get(s),o=a.kernelType,u=a.kernelName,d=n.programName,p=n.inputTensorViews,f=n.outputTensorViews,m=t[i*2],y=t[i*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=m);let _=Number(m-this.queryTimeBase),w=Number(y-this.queryTimeBase);if(!Number.isSafeInteger(_)||!Number.isSafeInteger(w))throw new RangeError("incorrect timestamp range");if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:p.map(T=>({dims:T.dims,dataType:Cr(T.dataType)})),outputsMetadata:f.map(T=>({dims:T.dims,dataType:Cr(T.dataType)})),kernelId:s,kernelType:o,kernelName:u,programName:d,startTime:_,endTime:w});else{let T="";p.forEach((b,k)=>{T+=`input[${k}]: [${b.dims}] | ${Cr(b.dataType)}, `});let v="";f.forEach((b,k)=>{v+=`output[${k}]: [${b.dims}] | ${Cr(b.dataType)}, `}),console.log(`[profiling] kernel "${s}|${o}|${u}|${d}" ${T}${v}start time: ${_} ns, execution time: ${w-_} ns`)}gs("GPU",`${d}::${m}::${y}`)}e.unmap(),this.pendingQueries.delete(e)}),ir()}run(e,t,r,i,n,s){br(e.name);let a=[];for(let b=0;b<t.length;++b){let k=t[b].data;if(k===0)continue;let S=this.gpuDataManager.get(k);if(!S)throw new Error(`no GPU data for input: ${k}`);a.push(S)}let{outputs:o,dispatchGroup:u,programUniforms:d}=e.getRunData(t),p=r.length===0?o.map((b,k)=>k):r;if(p.length!==o.length)throw new Error(`Output size ${p.length} must be equal to ${o.length}.`);let f=[],m=[];for(let b=0;b<o.length;++b){if(!Number.isInteger(p[b])||p[b]<-3||p[b]>=s)throw new Error(`Invalid output index: ${p[b]}`);if(p[b]===-3)continue;let k=p[b]===-1,S=p[b]===-2,I=k||S?n(o[b].dataType,o[b].dims):i(p[b],o[b].dataType,o[b].dims);if(f.push(I),I.data===0)continue;let z=this.gpuDataManager.get(I.data);if(!z)throw new Error(`no GPU data for output: ${I.data}`);if(k&&this.temporaryData.push(z),S){let O=this.kernelPersistentData.get(this.currentKernelId);O||(O=[],this.kernelPersistentData.set(this.currentKernelId,O)),O.push(z)}m.push(z)}if(a.length!==t.length||m.length!==f.length){if(m.length===0)return ir(e.name),f;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let y;if(d){let b=0,k=[];d.forEach(O=>{let $=typeof O.data=="number"?[O.data]:O.data;if($.length===0)return;let L=O.type===10?2:4,V,le;O.type===10?(le=$.length>4?16:$.length>2?8:$.length*L,V=$.length>4?16:L*$.length):(le=$.length<=2?$.length*L:16,V=16),b=Math.ceil(b/le)*le,k.push(b);let ne=O.type===10?8:4;b+=$.length>4?Math.ceil($.length/ne)*V:$.length*L});let S=16;b=Math.ceil(b/S)*S;let I=new ArrayBuffer(b);d.forEach((O,$)=>{let L=k[$],V=typeof O.data=="number"?[O.data]:O.data;if(O.type===6)new Int32Array(I,L,V.length).set(V);else if(O.type===12)new Uint32Array(I,L,V.length).set(V);else if(O.type===10)new Uint16Array(I,L,V.length).set(V);else if(O.type===1)new Float32Array(I,L,V.length).set(V);else throw new Error(`Unsupported uniform type: ${Cr(O.type)}`)});let z=this.gpuDataManager.create(b,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(z.buffer,0,I,0,b),this.gpuDataManager.release(z.id),y={offset:0,size:b,buffer:z.buffer}}let _=this.programManager.normalizeDispatchGroupSize(u),w=_[1]===1&&_[2]===1,T=gh(e,t,w),v=this.programManager.getArtifact(T);if(v||(v=this.programManager.build(e,_),this.programManager.setArtifact(T,v),Ne("info",()=>`[artifact] key: ${T}, programName: ${e.name}`)),d&&v.uniformVariablesInfo){if(d.length!==v.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${v.uniformVariablesInfo.length}, got ${d.length} in program "${v.programInfo.name}".`);for(let b=0;b<d.length;b++){let k=d[b],S=k.type,I=typeof k.data=="number"?1:k.data.length,[z,O]=v.uniformVariablesInfo[b];if(S!==z||I!==O)throw new Error(`Uniform variable ${b} mismatch: expect type ${z} with size ${O}, got type ${S} with size ${I} in program "${v.programInfo.name}".`)}}if(Ne("info",()=>`[ProgramManager] run "${e.name}" (key=${T}) with ${_[0]}x${_[1]}x${_[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let b={kernelId:this.currentKernelId,programName:v.programInfo.name,inputTensorViews:t,outputTensorViews:f};this.pendingKernels.push(b),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(b)}return this.programManager.run(v,a,m,_,y),ir(e.name),f}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,r,i){let n=Q0.get(e);if(!n)throw new Error(`kernel not implemented: ${e}`);let s={kernelType:e,kernelName:i,kernelEntry:n[0],attributes:[n[1],r]};this.kernels.set(t,s)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let r of t)this.gpuDataManager.release(r.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,r){let i=this.kernels.get(e);if(!i)throw new Error(`kernel not created: ${e}`);let n=i.kernelType,s=i.kernelName,a=i.kernelEntry,o=i.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${n}] ${s}" is not allowed to be called recursively`);this.currentKernelId=e,o[0]&&(o[1]=o[0](o[1]),o[0]=void 0),Ne("info",()=>`[WebGPU] Start to run kernel "[${n}] ${s}"...`);let u=this.env.debug;this.temporaryData=[];try{return u&&this.device.pushErrorScope("validation"),a(t,o[1]),0}catch(d){return r.push(Promise.resolve(`[WebGPU] Kernel "[${n}] ${s}" failed. ${d}`)),1}finally{u&&r.push(this.device.popErrorScope().then(d=>d?`GPU validation error for kernel "[${n}] ${s}": ${d.message}`:null));for(let d of this.temporaryData)this.gpuDataManager.release(d.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,r,i){let n=this.sessionExternalDataMapping.get(e);n||(n=new Map,this.sessionExternalDataMapping.set(e,n));let s=n.get(t),a=this.gpuDataManager.registerExternalBuffer(r,i,s);return n.set(t,[a,r]),a}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(r=>this.gpuDataManager.unregisterExternalBuffer(r[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,r){return async()=>{let i=await Io(this,e,t);return _u(i.buffer,r)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){this.queryType="none",(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){Ne("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){Ne("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){Ne("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),r=e.length;this.pendingKernels=[];for(let i=0;i<r;i++){let n=this.getComputePassEncoder(),s=e[i];this.writeTimestamp(this.pendingDispatchNumber*2),n.setPipeline(s.computePipeline),n.setBindGroup(0,s.bindGroup),n.dispatchWorkgroups(...s.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[i]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),e_={};Oi(e_,{init:()=>t_});var Xn,_h,t_,i2=K(()=>{be(),Br(),ve(),c1(),Xn=class r_{constructor(t,r,i,n){this.module=t,this.dataType=r,this.data=i,this.dims=n}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=N.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=N.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=N.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=N.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(N.size(t)!==N.size(this.dims))throw new Error("Invalid new shape");return new r_(this.module,this.dataType,this.data,t)}},_h=class{constructor(e,t,r){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo;let i=e.PTR_SIZE,n=r/e.PTR_SIZE,s=i===4?"i32":"i64";this.opKernelContext=Number(e.getValue(i*n++,s));let a=Number(e.getValue(i*n++,s));this.outputCount=Number(e.getValue(i*n++,s)),this.customDataOffset=Number(e.getValue(i*n++,"*")),this.customDataSize=Number(e.getValue(i*n++,s));let o=[];for(let u=0;u<a;u++){let d=Number(e.getValue(i*n++,s)),p=Number(e.getValue(i*n++,"*")),f=Number(e.getValue(i*n++,s)),m=[];for(let y=0;y<f;y++)m.push(Number(e.getValue(i*n++,s)));o.push(new Xn(e,d,p,m))}this.inputs=o}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){let r=t?.inputs?.map(a=>typeof a=="number"?this.inputs[a]:a)??this.inputs,i=t?.outputs??[],n=(a,o,u)=>new Xn(this.module,o,this.output(a,u),u),s=(a,o)=>{let u=si(a,o);if(!u)throw new Error(`Unsupported data type: ${a}`);let d=u>0?this.backend.gpuDataManager.create(u).id:0;return new Xn(this.module,a,d,o)};return this.backend.run(e,r,i,n,s,this.outputCount)}output(e,t){let r=this.module.stackSave();try{let i=this.module.PTR_SIZE,n=i===4?"i32":"i64",s=this.module.stackAlloc((1+t.length)*i);this.module.setValue(s,t.length,n);for(let a=0;a<t.length;a++)this.module.setValue(s+i*(a+1),t[a],n);return this.module._JsepOutput(this.opKernelContext,e,s)}catch(i){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${i}`)}finally{this.module.stackRestore(r)}}},t_=async(e,t,r,i)=>{let n=t.jsepInit;if(!n)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let s=(r2(),$n(X0)).WebGpuBackend,a=new s;await a.initialize(r,i),n("webgpu",[a,o=>a.alloc(Number(o)),o=>a.free(o),(o,u,d,p=!1)=>{if(p)Ne("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(o)}, dst=${Number(u)}, size=${Number(d)}`),a.memcpy(Number(o),Number(u));else{Ne("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(o)}, gpuDataId=${Number(u)}, size=${Number(d)}`);let f=t.HEAPU8.subarray(Number(o>>>0),Number(o>>>0)+Number(d));a.upload(Number(u),f)}},async(o,u,d)=>{Ne("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${o}, dataOffset=${u}, size=${d}`),await a.download(Number(o),()=>t.HEAPU8.subarray(Number(u)>>>0,Number(u+d)>>>0))},(o,u,d)=>a.createKernel(o,Number(u),d,t.UTF8ToString(t._JsepGetNodeName(Number(u)))),o=>a.releaseKernel(o),(o,u,d,p)=>{Ne("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${d}, kernel=${o}, contextDataOffset=${u}`);let f=new _h(t,a,Number(u));return a.computeKernel(Number(o),f,p)},()=>a.captureBegin(),()=>a.captureEnd(),()=>a.replay()])}else{let s=new pg(r);n("webnn",[s,()=>s.reserveTensorId(),a=>s.releaseTensorId(a),async(a,o,u,d,p)=>s.ensureTensor(a,o,u,d,p),(a,o)=>{s.uploadTensor(a,o)},async(a,o)=>s.downloadTensor(a,o),(a,o)=>s.registerMLContext(a,o),!!r.trace])}}}),bh,Cu,zu,Wr,wh,so,xs,Au,Ou,ao,Ru,Mu,Bu,i_=K(()=>{Ft(),u1(),l1(),be(),hi(),fu(),ag(),bh=(e,t)=>{je()._OrtInit(e,t)!==0&&We("Can't initialize onnxruntime.")},Cu=async e=>{bh(e.wasm.numThreads,_s(e.logLevel))},zu=async(e,t)=>{je().asyncInit?.();let r=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(r){if(typeof r.limits!="object"||typeof r.features!="object"||typeof r.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let i=e.webgpu.powerPreference;if(i!==void 0&&i!=="low-power"&&i!=="high-performance")throw new Error(`Invalid powerPreference setting: "${i}"`);let n=e.webgpu.forceFallbackAdapter;if(n!==void 0&&typeof n!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${n}"`);if(r=await navigator.gpu.requestAdapter({powerPreference:i,forceFallbackAdapter:n}),!r)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");{let i=(i2(),$n(e_)).init;t==="webgpu"&&await i("webgpu",je(),e,r),t==="webnn"&&await i("webnn",je(),e)}},Wr=new Map,wh=e=>{let t=je(),r=t.stackSave();try{let i=t.PTR_SIZE,n=t.stackAlloc(2*i);t._OrtGetInputOutputCount(e,n,n+i)!==0&&We("Can't get session input/output count.");let s=i===4?"i32":"i64";return[Number(t.getValue(n,s)),Number(t.getValue(n+i,s))]}finally{t.stackRestore(r)}},so=(e,t)=>{let r=je(),i=r.stackSave(),n=0;try{let s=r.PTR_SIZE,a=r.stackAlloc(2*s);r._OrtGetInputOutputMetadata(e,t,a,a+s)!==0&&We("Can't get session input/output metadata.");let o=Number(r.getValue(a,"*"));n=Number(r.getValue(a+s,"*"));let u=r.HEAP32[n/4];if(u===0)return[o,0];let d=r.HEAPU32[n/4+1],p=[];for(let f=0;f<d;f++){let m=Number(r.getValue(n+8+f*s,"*"));p.push(m!==0?r.UTF8ToString(m):Number(r.getValue(n+8+(f+d)*s,"*")))}return[o,u,p]}finally{r.stackRestore(i),n!==0&&r._OrtFree(n)}},xs=e=>{let t=je(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},Au=async(e,t)=>{let r,i,n=je();Array.isArray(e)?[r,i]=e:e.buffer===n.HEAPU8.buffer?[r,i]=[e.byteOffset,e.byteLength]:[r,i]=xs(e);let s=0,a=0,o=0,u=[],d=[],p=[];try{if([a,u]=await sg(t),t?.externalData&&n.mountExternalData){let S=[];for(let I of t.externalData){let z=typeof I=="string"?I:I.path;S.push(gu(typeof I=="string"?I:I.data).then(O=>{n.mountExternalData(z,O)}))}await Promise.all(S)}for(let S of t?.executionProviders??[])if((typeof S=="string"?S:S.name)==="webnn"){if(n.shouldTransferToMLTensor=!1,typeof S!="string"){let I=S,z=I?.context,O=I?.gpuDevice,$=I?.deviceType,L=I?.powerPreference;z?n.currentContext=z:O?n.currentContext=await n.webnnCreateMLContext(O):n.currentContext=await n.webnnCreateMLContext({deviceType:$,powerPreference:L})}else n.currentContext=await n.webnnCreateMLContext();break}s=await n._OrtCreateSession(r,i,a),n.webgpuOnCreateSession?.(s),s===0&&We("Can't create a session."),n.jsepOnCreateSession?.(),n.currentContext&&(n.webnnRegisterMLContext(s,n.currentContext),n.currentContext=void 0,n.shouldTransferToMLTensor=!0);let[f,m]=wh(s),y=!!t?.enableGraphCapture,_=[],w=[],T=[],v=[],b=[];for(let S=0;S<f;S++){let[I,z,O]=so(s,S);I===0&&We("Can't get an input name."),d.push(I);let $=n.UTF8ToString(I);_.push($),T.push(z===0?{name:$,isTensor:!1}:{name:$,isTensor:!0,type:Cr(z),shape:O})}for(let S=0;S<m;S++){let[I,z,O]=so(s,S+f);I===0&&We("Can't get an output name."),p.push(I);let $=n.UTF8ToString(I);w.push($),v.push(z===0?{name:$,isTensor:!1}:{name:$,isTensor:!0,type:Cr(z),shape:O});{if(y&&t?.preferredOutputLocation===void 0){b.push("gpu-buffer");continue}let L=typeof t?.preferredOutputLocation=="string"?t.preferredOutputLocation:t?.preferredOutputLocation?.[$]??"cpu",V=n.webnnIsGraphOutput;if(L==="cpu"&&V&&V(s,$)){b.push("ml-tensor-cpu-output");continue}if(L!=="cpu"&&L!=="cpu-pinned"&&L!=="gpu-buffer"&&L!=="ml-tensor")throw new Error(`Not supported preferred output location: ${L}.`);if(y&&L!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${L}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);b.push(L)}}let k=null;return b.some(S=>S==="gpu-buffer"||S==="ml-tensor"||S==="ml-tensor-cpu-output")&&(o=n._OrtCreateBinding(s),o===0&&We("Can't create IO binding."),k={handle:o,outputPreferredLocations:b,outputPreferredLocationsEncoded:b.map(S=>S==="ml-tensor-cpu-output"?"ml-tensor":S).map(S=>To(S))}),Wr.set(s,[s,d,p,k,y,!1]),[s,_,w,T,v]}catch(f){throw d.forEach(m=>n._OrtFree(m)),p.forEach(m=>n._OrtFree(m)),o!==0&&n._OrtReleaseBinding(o)!==0&&We("Can't release IO binding."),s!==0&&n._OrtReleaseSession(s)!==0&&We("Can't release session."),f}finally{n._free(r),a!==0&&n._OrtReleaseSessionOptions(a)!==0&&We("Can't release session options."),u.forEach(f=>n._free(f)),n.unmountExternalData?.()}},Ou=e=>{let t=je(),r=Wr.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[i,n,s,a,o]=r;a&&(o&&t._OrtClearBoundOutputs(a.handle)!==0&&We("Can't clear bound outputs."),t._OrtReleaseBinding(a.handle)!==0&&We("Can't release IO binding.")),t.jsepOnReleaseSession?.(e),t.webnnOnReleaseSession?.(e),t.webgpuOnReleaseSession?.(e),n.forEach(u=>t._OrtFree(u)),s.forEach(u=>t._OrtFree(u)),t._OrtReleaseSession(i)!==0&&We("Can't release session."),Wr.delete(e)},ao=async(e,t,r,i,n,s,a=!1)=>{if(!e){t.push(0);return}let o=je(),u=o.PTR_SIZE,d=e[0],p=e[1],f=e[3],m=f,y,_;if(d==="string"&&(f==="gpu-buffer"||f==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(a&&f!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${s} when enableGraphCapture is true.`);if(f==="gpu-buffer"){let v=e[2].gpuBuffer;_=si(ni(d),p);{let b=o.jsepRegisterBuffer;if(!b)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');y=b(i,s,v,_)}}else if(f==="ml-tensor"){let v=e[2].mlTensor;_=si(ni(d),p);let b=o.webnnRegisterMLTensor;if(!b)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');y=b(i,v,ni(d),p)}else{let v=e[2];if(Array.isArray(v)){_=u*v.length,y=o._malloc(_),r.push(y);for(let b=0;b<v.length;b++){if(typeof v[b]!="string")throw new TypeError(`tensor data at index ${b} is not a string`);o.setValue(y+b*u,Jt(v[b],r),"*")}}else{let b=o.webnnIsGraphInput,k=o.webnnIsGraphOutput;if(d!=="string"&&b&&k){let S=o.UTF8ToString(n);if(b(i,S)||k(i,S)){let I=ni(d);_=si(I,p),m="ml-tensor";let z=o.webnnCreateTemporaryTensor,O=o.webnnUploadTensor;if(!z||!O)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let $=await z(i,I,p);O($,new Uint8Array(v.buffer,v.byteOffset,v.byteLength)),y=$}else _=v.byteLength,y=o._malloc(_),r.push(y),o.HEAPU8.set(new Uint8Array(v.buffer,v.byteOffset,_),y)}else _=v.byteLength,y=o._malloc(_),r.push(y),o.HEAPU8.set(new Uint8Array(v.buffer,v.byteOffset,_),y)}}let w=o.stackSave(),T=o.stackAlloc(4*p.length);try{p.forEach((b,k)=>o.setValue(T+k*u,b,u===4?"i32":"i64"));let v=o._OrtCreateTensor(ni(d),y,_,T,p.length,To(m));v===0&&We(`Can't create tensor for input/output. session=${i}, index=${s}.`),t.push(v)}finally{o.stackRestore(w)}},Ru=async(e,t,r,i,n,s)=>{let a=je(),o=a.PTR_SIZE,u=Wr.get(e);if(!u)throw new Error(`cannot run inference. invalid session id: ${e}`);let d=u[0],p=u[1],f=u[2],m=u[3],y=u[4],_=u[5],w=t.length,T=i.length,v=0,b=[],k=[],S=[],I=[],z=[],O=a.stackSave(),$=a.stackAlloc(w*o),L=a.stackAlloc(w*o),V=a.stackAlloc(T*o),le=a.stackAlloc(T*o);try{[v,b]=ng(s),ui("wasm prepareInputOutputTensor");for(let q=0;q<w;q++)await ao(r[q],k,I,e,p[t[q]],t[q],y);for(let q=0;q<T;q++)await ao(n[q],S,I,e,f[i[q]],w+i[q],y);li("wasm prepareInputOutputTensor");for(let q=0;q<w;q++)a.setValue($+q*o,k[q],"*"),a.setValue(L+q*o,p[t[q]],"*");for(let q=0;q<T;q++)a.setValue(V+q*o,S[q],"*"),a.setValue(le+q*o,f[i[q]],"*");if(m&&!_){let{handle:q,outputPreferredLocations:Q,outputPreferredLocationsEncoded:te}=m;if(p.length!==w)throw new Error(`input count from feeds (${w}) is expected to be always equal to model's input count (${p.length}).`);ui("wasm bindInputsOutputs");for(let X=0;X<w;X++){let de=t[X];await a._OrtBindInput(q,p[de],k[X])!==0&&We(`Can't bind input[${X}] for session=${e}.`)}for(let X=0;X<T;X++){let de=i[X];n[X]?.[3]?(z.push(S[X]),a._OrtBindOutput(q,f[de],S[X],0)!==0&&We(`Can't bind pre-allocated output[${X}] for session=${e}.`)):a._OrtBindOutput(q,f[de],0,te[de])!==0&&We(`Can't bind output[${X}] to ${Q[X]} for session=${e}.`)}li("wasm bindInputsOutputs"),Wr.set(e,[d,p,f,m,y,!0])}a.jsepOnRunStart?.(d),a.webnnOnRunStart?.(d);let ne;m?ne=await a._OrtRunWithBinding(d,m.handle,T,V,v):ne=await a._OrtRun(d,L,$,w,le,T,V,v),ne!==0&&We("failed to call OrtRun().");let ue=[],B=[];ui("wasm ProcessOutputTensor");for(let q=0;q<T;q++){let Q=Number(a.getValue(V+q*o,"*"));if(Q===S[q]||z.includes(S[q])){ue.push(n[q]),Q!==S[q]&&a._OrtReleaseTensor(Q)!==0&&We("Can't release tensor.");continue}let te=a.stackSave(),X=a.stackAlloc(4*o),de=!1,Ie,P=0;try{a._OrtGetTensorData(Q,X,X+o,X+2*o,X+3*o)!==0&&We(`Can't access output tensor data on index ${q}.`);let Z=o===4?"i32":"i64",ye=Number(a.getValue(X,Z));P=a.getValue(X+o,"*");let xe=a.getValue(X+o*2,"*"),lt=Number(a.getValue(X+o*3,Z)),st=[];for(let Ye=0;Ye<lt;Ye++)st.push(Number(a.getValue(xe+Ye*o,Z)));a._OrtFree(xe)!==0&&We("Can't free memory for tensor dims.");let ct=st.reduce((Ye,Pe)=>Ye*Pe,1);Ie=Cr(ye);let bt=m?.outputPreferredLocations[i[q]];if(Ie==="string"){if(bt==="gpu-buffer"||bt==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let Ye=[];for(let Pe=0;Pe<ct;Pe++){let pt=a.getValue(P+Pe*o,"*"),C=a.getValue(P+(Pe+1)*o,"*"),A=Pe===ct-1?void 0:C-pt;Ye.push(a.UTF8ToString(pt,A))}ue.push([Ie,st,Ye,"cpu"])}else if(bt==="gpu-buffer"&&ct>0){let Ye=a.jsepGetBuffer;if(!Ye)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let Pe=Ye(P),pt=si(ye,ct);if(pt===void 0||!hu(Ie))throw new Error(`Unsupported data type: ${Ie}`);de=!0,ue.push([Ie,st,{gpuBuffer:Pe,download:a.jsepCreateDownloader(Pe,pt,Ie),dispose:()=>{a._OrtReleaseTensor(Q)!==0&&We("Can't release tensor.")}},"gpu-buffer"])}else if(bt==="ml-tensor"&&ct>0){let Ye=a.webnnEnsureTensor,Pe=a.webnnIsGraphInputOutputTypeSupported;if(!Ye||!Pe)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(si(ye,ct)===void 0||!mu(Ie))throw new Error(`Unsupported data type: ${Ie}`);if(!Pe(e,Ie,!1))throw new Error(`preferredLocation "ml-tensor" for ${Ie} output is not supported by current WebNN Context.`);let pt=await Ye(e,P,ye,st,!1);de=!0,ue.push([Ie,st,{mlTensor:pt,download:a.webnnCreateMLTensorDownloader(P,Ie),dispose:()=>{a.webnnReleaseTensorId(P),a._OrtReleaseTensor(Q)}},"ml-tensor"])}else if(bt==="ml-tensor-cpu-output"&&ct>0){let Ye=a.webnnCreateMLTensorDownloader(P,Ie)(),Pe=ue.length;de=!0,B.push((async()=>{let pt=[Pe,await Ye];return a.webnnReleaseTensorId(P),a._OrtReleaseTensor(Q),pt})()),ue.push([Ie,st,[],"cpu"])}else{let Ye=Rs(Ie),Pe=new Ye(ct);new Uint8Array(Pe.buffer,Pe.byteOffset,Pe.byteLength).set(a.HEAPU8.subarray(P,P+Pe.byteLength)),ue.push([Ie,st,Pe,"cpu"])}}finally{a.stackRestore(te),Ie==="string"&&P&&a._free(P),de||a._OrtReleaseTensor(Q)}}m&&!y&&(a._OrtClearBoundOutputs(m.handle)!==0&&We("Can't clear bound outputs."),Wr.set(e,[d,p,f,m,y,!1]));for(let[q,Q]of await Promise.all(B))ue[q][2]=Q;return li("wasm ProcessOutputTensor"),ue}finally{a.webnnOnRunEnd?.(d),a.stackRestore(O),k.forEach(ne=>a._OrtReleaseTensor(ne)),S.forEach(ne=>a._OrtReleaseTensor(ne)),I.forEach(ne=>a._free(ne)),v!==0&&a._OrtReleaseRunOptions(v),b.forEach(ne=>a._free(ne))}},Mu=e=>{let t=je(),r=Wr.get(e);if(!r)throw new Error("invalid session id");let i=r[0],n=t._OrtEndProfiling(i);n===0&&We("Can't get an profile file name."),t._OrtFree(n)},Bu=e=>{let t=[];for(let r of e){let i=r[2];!Array.isArray(i)&&"buffer"in i&&t.push(i.buffer)}return t}}),qr,Wt,bi,Xi,Ji,Jn,oo,es,ei,ti,vh,n_,s_,a_,o_,u_,l_,d_,c_=K(()=>{Ft(),i_(),hi(),cu(),qr=()=>!!Ge.wasm.proxy&&typeof document<"u",bi=!1,Xi=!1,Ji=!1,es=new Map,ei=(e,t)=>{let r=es.get(e);r?r.push(t):es.set(e,[t])},ti=()=>{if(bi||!Xi||Ji||!Wt)throw new Error("worker not ready")},vh=e=>{switch(e.data.type){case"init-wasm":bi=!1,e.data.err?(Ji=!0,oo[1](e.data.err)):(Xi=!0,oo[0]()),Jn&&(URL.revokeObjectURL(Jn),Jn=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=es.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}}},n_=async()=>{if(!Xi){if(bi)throw new Error("multiple calls to 'initWasm()' detected.");if(Ji)throw new Error("previous call to 'initWasm()' failed.");if(bi=!0,qr())return new Promise((e,t)=>{Wt?.terminate(),rg().then(([r,i])=>{try{Wt=i,Wt.onerror=s=>t(s),Wt.onmessage=vh,oo=[e,t];let n={type:"init-wasm",in:Ge};!n.in.wasm.wasmPaths&&(r||So)&&(n.in.wasm.wasmPaths={wasm:new URL("/Object-detection-YOLO-web-version1/assets/ort-wasm-simd-threaded.jsep-C887KxcQ.wasm",import.meta.url).href}),Wt.postMessage(n),Jn=r}catch(n){t(n)}},t)});try{await pu(Ge.wasm),await Cu(Ge),Xi=!0}catch(e){throw Ji=!0,e}finally{bi=!1}}},s_=async e=>{if(qr())return ti(),new Promise((t,r)=>{ei("init-ep",[t,r]);let i={type:"init-ep",in:{epName:e,env:Ge}};Wt.postMessage(i)});await zu(Ge,e)},a_=async e=>qr()?(ti(),new Promise((t,r)=>{ei("copy-from",[t,r]);let i={type:"copy-from",in:{buffer:e}};Wt.postMessage(i,[e.buffer])})):xs(e),o_=async(e,t)=>{if(qr()){if(t?.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return ti(),new Promise((r,i)=>{ei("create",[r,i]);let n={type:"create",in:{model:e,options:{...t}}},s=[];e instanceof Uint8Array&&s.push(e.buffer),Wt.postMessage(n,s)})}else return Au(e,t)},u_=async e=>{if(qr())return ti(),new Promise((t,r)=>{ei("release",[t,r]);let i={type:"release",in:e};Wt.postMessage(i)});Ou(e)},l_=async(e,t,r,i,n,s)=>{if(qr()){if(r.some(a=>a[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(n.some(a=>a))throw new Error("pre-allocated output tensor is not supported for proxy.");return ti(),new Promise((a,o)=>{ei("run",[a,o]);let u=r,d={type:"run",in:{sessionId:e,inputIndices:t,inputs:u,outputIndices:i,options:s}};Wt.postMessage(d,Bu(u))})}else return Ru(e,t,r,i,n,s)},d_=async e=>{if(qr())return ti(),new Promise((t,r)=>{ei("end-profiling",[t,r]);let i={type:"end-profiling",in:e};Wt.postMessage(i)});Mu(e)}}),uo,$h,p_,n2=K(()=>{Ft(),c_(),be(),du(),ag(),uo=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},$h=e=>{switch(e[3]){case"cpu":return new er(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!hu(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:i,dispose:n}=e[2];return er.fromGpuBuffer(r,{dataType:t,dims:e[1],download:i,dispose:n})}case"ml-tensor":{let t=e[0];if(!mu(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:i,dispose:n}=e[2];return er.fromMLTensor(r,{dataType:t,dims:e[1],download:i,dispose:n})}default:throw new Error(`invalid data location: ${e[3]}`)}},p_=class{async fetchModelAndCopyToWasmMemory(e){return a_(await gu(e))}async loadModel(e,t){br();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await o_(r,t),ir()}async dispose(){return u_(this.sessionId)}async run(e,t,r){br();let i=[],n=[];Object.entries(e).forEach(f=>{let m=f[0],y=f[1],_=this.inputNames.indexOf(m);if(_===-1)throw new Error(`invalid input '${m}'`);i.push(y),n.push(_)});let s=[],a=[];Object.entries(t).forEach(f=>{let m=f[0],y=f[1],_=this.outputNames.indexOf(m);if(_===-1)throw new Error(`invalid output '${m}'`);s.push(y),a.push(_)});let o=i.map((f,m)=>uo(f,()=>`input "${this.inputNames[n[m]]}"`)),u=s.map((f,m)=>f?uo(f,()=>`output "${this.outputNames[a[m]]}"`):null),d=await l_(this.sessionId,n,o,a,u,r),p={};for(let f=0;f<d.length;f++)p[this.outputNames[a[f]]]=s[f]??$h(d[f]);return ir(),p}startProfiling(){}endProfiling(){d_(this.sessionId)}}}),f_={};Oi(f_,{OnnxruntimeWebAssemblyBackend:()=>Uo,initializeFlags:()=>Po,wasmBackend:()=>h_});var Po,Uo,h_,s2=K(()=>{Ft(),c_(),n2(),Po=()=>{(typeof Ge.wasm.initTimeout!="number"||Ge.wasm.initTimeout<0)&&(Ge.wasm.initTimeout=0);let e=Ge.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),Ge.wasm.simd=!1),typeof Ge.wasm.proxy!="boolean"&&(Ge.wasm.proxy=!1),typeof Ge.wasm.trace!="boolean"&&(Ge.wasm.trace=!1),typeof Ge.wasm.numThreads!="number"||!Number.isInteger(Ge.wasm.numThreads)||Ge.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)Ge.wasm.numThreads=1;else{let t=typeof navigator>"u"?H$("node:os").cpus().length:navigator.hardwareConcurrency;Ge.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},Uo=class{async init(e){Po(),await n_(),await s_(e)}async createInferenceSessionHandler(e,t){let r=new p_;return await r.loadModel(e,t),r}},h_=new Uo});Ft();Ft();Ft();var a2="1.24.3";{let e=(s2(),$n(f_)).wasmBackend;$i("webgpu",e,5),$i("webnn",e,5),$i("cpu",e,10),$i("wasm",e,10)}Object.defineProperty(Ge.versions,"web",{value:a2,enumerable:!0});const o2=(e,t)=>{const r=e.__vccOpts||e;for(const[i,n]of t)r[i]=n;return r},u2={class:"status-bar"},l2={class:"sb-chips"},d2={key:0,class:"sb-chip"},c2={key:1,class:"sb-chip sb-count"},p2={key:2,class:"sb-chip"},f2={class:"sb-conf"},h2={class:"preview"},m2={class:"stage"},g2={key:0,class:"scan-line","aria-hidden":"true"},y2=["src"],_2={key:2,class:"stage-idle"},b2={class:"control-bar"},w2={class:"tb-scroll"},v2={key:0,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},$2={key:1,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},x2=["disabled"],S2={key:0,class:"dot-spin"},T2={key:1,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},k2=["disabled"],I2=["disabled"],E2=["value","selected"],C2={class:"tb-conf"},z2={class:"capture-modal"},A2={class:"capture-stage"},O2={key:0,class:"capture-loading"},R2={key:1,class:"capture-error"},M2={class:"capture-actions"},B2=["disabled"],N2=["disabled"],St=640,D2=20,P2={__name:"App",setup(e){const t=[{label:"YOLOv8",url:"/Object-detection-YOLO-web-version1/yolov8n.onnx"},{label:"YOLO26n",url:"/Object-detection-YOLO-web-version1/yolo26n.onnx"}],r=et(0),i=$o(()=>t[r.value].url),n=["person","bicycle","car","motorcycle","airplane","bus","train","truck","boat","traffic light","fire hydrant","stop sign","parking meter","bench","bird","cat","dog","horse","sheep","cow","elephant","bear","zebra","giraffe","backpack","umbrella","handbag","tie","suitcase","frisbee","skis","snowboard","sports ball","kite","baseball bat","baseball glove","skateboard","surfboard","tennis racket","bottle","wine glass","cup","fork","knife","spoon","bowl","banana","apple","sandwich","orange","broccoli","carrot","hot dog","pizza","donut","cake","chair","couch","potted plant","bed","dining table","toilet","tv","laptop","mouse","remote","keyboard","cell phone","microwave","oven","toaster","sink","refrigerator","book","clock","vase","scissors","teddy bear","hair drier","toothbrush"],s=["人","自行车","汽车","摩托车","飞机","公交车","火车","卡车","船","交通信号灯","消防栓","停车标志","停车计时器","长椅","鸟","猫","狗","马","羊","牛","大象","熊","斑马","长颈鹿","背包","雨伞","手提包","领带","行李箱","飞盘","滑雪板","单板滑雪板","运动球","风筝","棒球棒","棒球手套","滑板","冲浪板","网球拍","瓶子","酒杯","杯子","叉子","刀","勺子","碗","香蕉","苹果","三明治","橙子","西兰花","胡萝卜","热狗","披萨","甜甜圈","蛋糕","椅子","沙发","盆栽","床","餐桌","马桶","电视","笔记本电脑","鼠标","遥控器","键盘","手机","微波炉","烤箱","烤面包机","水槽","冰箱","书","时钟","花瓶","剪刀","泰迪熊","吹风机","牙刷"],a=et(null),o=et(null),u=et(null),d=et(null),p=et(null),f=et(null),m=et(!1),y=et(!1),_=et(""),w=et("environment");let T=null;const v=et(""),b=et("模型加载中"),k=et("正在初始化 YOLOv8 ONNX 模型..."),S=et("normal"),I=et(!1),z=et(!1),O=et("environment"),$=et(0),L=et([]),V=et(.35),le=et(.45),ne=et("未选择画面"),ue=et(0);let B=null,q=null,Q=0;const te=et(!1),X=$o(()=>!!v.value&&!z.value);am(()=>{de()}),om(()=>{cancelAnimationFrame(Q),G(),lt(),v.value?.startsWith("blob:")&&URL.revokeObjectURL(v.value),B?.release&&B.release(),B=null,te.value=!1});async function de(){try{Ge.wasm.wasmPaths="/Object-detection-YOLO-web-version1/",Ge.wasm.numThreads=Math.min(navigator.hardwareConcurrency??4,4),B=await lu.create(i.value,{executionProviders:["wasm"],graphOptimizationLevel:"all"}),te.value=!0,b.value="模型已加载",P(`${t[r.value].label} 已就绪，可以开始检测。`,"success")}catch(Y){console.error(Y),b.value="模型加载失败",P("模型加载失败，请确认已安装 onnxruntime-web 依赖。","error")}}async function Ie(Y){Y===r.value&&te.value||(z.value&&H(),B?.release?.(),B=null,te.value=!1,L.value=[],$.value=0,r.value=Y,b.value="模型加载中",P(`正在切换至 ${t[Y].label}…`,"normal"),await de())}function P(Y,D="normal"){k.value=Y,S.value=D}function Z(){a.value?.click()}function ye(){w.value="environment",m.value=!0,en(()=>xe())}async function xe(){if(y.value=!0,_.value="",lt(),!navigator.mediaDevices?.getUserMedia){_.value="当前浏览器不支持摄像头访问",y.value=!1;return}try{T=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:w.value},width:{ideal:1280},height:{ideal:720}},audio:!1});const Y=f.value;if(!Y)return;Y.srcObject=T,Y.muted=!0,await Y.play().catch(()=>{}),await new Promise(D=>{if(Y.readyState>=2){D();return}Y.addEventListener("loadeddata",D,{once:!0}),setTimeout(D,3e3)})}catch(Y){console.error(Y),_.value="摄像头打开失败，请检查浏览器权限设置"}finally{y.value=!1}}function lt(){f.value&&(f.value.pause(),f.value.srcObject=null),T&&(T.getTracks().forEach(Y=>Y.stop()),T=null)}async function st(){w.value=w.value==="environment"?"user":"environment",await xe()}function ct(){const Y=f.value;if(!Y||Y.readyState<2)return;const D=document.createElement("canvas");D.width=Y.videoWidth||640,D.height=Y.videoHeight||480,D.getContext("2d").drawImage(Y,0,0,D.width,D.height),D.toBlob(pe=>{pe&&(bt(),H(),v.value?.startsWith("blob:")&&URL.revokeObjectURL(v.value),v.value=URL.createObjectURL(pe),ne.value=`拍照 · ${D.width}×${D.height}`,L.value=[],$.value=0,P("拍照完成，等待开始检测。","normal"))},"image/jpeg",.92)}function bt(){lt(),m.value=!1,_.value="",y.value=!1}async function Ye(Y){const[D]=Y.target.files||[];Y.target.value="",D&&(H(),v.value?.startsWith("blob:")&&URL.revokeObjectURL(v.value),v.value=URL.createObjectURL(D),ne.value=`${D.name} · ${Math.round(D.size/1024)} KB`,L.value=[],$.value=0,P("图片已载入，等待开始检测。","normal"))}async function Pe(){tt(u.value),await pt()}async function pt(){if(!u.value){P("当前没有可检测的图片。","warning");return}await J(u.value,u.value.naturalWidth,u.value.naturalHeight)}async function C(){if(z.value){H(),P("已关闭实时摄像头。","normal");return}await A()}async function A(){if(!navigator.mediaDevices?.getUserMedia){P("当前浏览器不支持摄像头访问。","error");return}if(!te.value){P("模型尚未加载完成，请稍后重试。","warning");return}await M()}async function M(){try{q=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:O.value},width:{ideal:640},height:{ideal:480}},audio:!1}),z.value=!0,ne.value=O.value==="user"?"前置摄像头":"后置摄像头",v.value="",L.value=[],$.value=0,await en(),await re(q),P("摄像头已开启，正在执行实时检测。","success"),ie()}catch(Y){console.error(Y),z.value=!1,P("摄像头打开失败，请检查浏览器权限设置。","error")}}async function j(){O.value=O.value==="environment"?"user":"environment",z.value&&(cancelAnimationFrame(Q),G(),ue.value=0,dt(),await en(),await M())}function H(){cancelAnimationFrame(Q),G(),z.value=!1,ue.value=0,dt(),u.value&&v.value&&(tt(u.value),Be(u.value.clientWidth,u.value.clientHeight,L.value))}function G(){d.value&&(d.value.pause(),d.value.srcObject=null),q&&(q.getTracks().forEach(Y=>Y.stop()),q=null)}function ie(){ue.value=0;let Y=0,D=0;const pe=async Ee=>{if(!z.value||(Q=requestAnimationFrame(pe),I.value))return;const me=d.value;if(!(!me||me.readyState<2))if(tt(me),await J(me,me.videoWidth,me.videoHeight,{silentEmpty:!0}),Y+=1,D===0)D=Ee;else{const Me=Ee-D;Me>=1e3&&(ue.value=Math.round(Y*1e3/Me),Y=0,D=Ee)}};Q=requestAnimationFrame(pe)}async function re(Y){const D=d.value;D&&(D.srcObject=Y,D.muted=!0,await D.play().catch(()=>{}),await new Promise(pe=>{if(D.readyState>=2){pe();return}D.addEventListener("loadeddata",pe,{once:!0}),setTimeout(pe,3e3)}),await en(),tt(D))}async function J(Y,D,pe,Ee={}){if(!B){P("模型尚未准备完成。","warning");return}I.value=!0;try{const{tensor:me,ratio:Me,padX:ze,padY:rt}=F(Y,D,pe),at=performance.now(),zt={[B.inputNames[0]]:me},vt=(await B.run(zt))[B.outputNames[0]],ot=_e(vt,{sourceWidth:D,sourceHeight:pe,ratio:Me,padX:ze,padY:rt,confidence:Number(V.value),nms:Number(le.value)});$.value=Math.round(performance.now()-at),L.value=ot,Be(Y.clientWidth||D,Y.clientHeight||pe,ot),ot.length?P(`检测完成，共识别到 ${ot.length} 个目标。`,"success"):Ee.silentEmpty||P("检测完成，但当前画面没有超过阈值的目标。","warning")}catch(me){console.error(me),P("识别失败，请确认模型输出格式与 yolov8n.onnx 一致。","error")}finally{I.value=!1}}function F(Y,D,pe){const Ee=Math.min(St/D,St/pe),me=Math.round(D*Ee),Me=Math.round(pe*Ee),ze=(St-me)/2,rt=(St-Me)/2,at=document.createElement("canvas");at.width=St,at.height=St;const zt=at.getContext("2d",{willReadFrequently:!0});zt.fillStyle="#111827",zt.fillRect(0,0,St,St),zt.drawImage(Y,0,0,D,pe,ze,rt,me,Me);const wt=zt.getImageData(0,0,St,St).data,vt=new Float32Array(3*St*St),ot=St*St;for(let $t=0;$t<ot;$t+=1)vt[$t]=wt[$t*4]/255,vt[ot+$t]=wt[$t*4+1]/255,vt[ot*2+$t]=wt[$t*4+2]/255;return{tensor:new er("float32",vt,[1,3,St,St]),ratio:Ee,padX:ze,padY:rt}}function _e(Y,D){const[pe,Ee,me]=Y.dims;if(pe!==1)throw new Error("Unexpected batch size");const Me=[];if(Ee===84)for(let ze=0;ze<me;ze+=1){const rt=ae(Y.data,ze,me,D);rt&&Me.push(rt)}else if(me===84)for(let ze=0;ze<Ee;ze+=1){const rt=ze*84,at=ge(Y.data,rt,D);at&&Me.push(at)}else throw new Error("Unexpected YOLO output shape");return Se(Me,D.nms).slice(0,D2).map((ze,rt)=>({...ze,id:`${ze.classId}-${rt}-${Math.round(ze.score*1e3)}`}))}function ae(Y,D,pe,Ee){let me=0,Me=-1;for(let wt=0;wt<n.length;wt+=1){const vt=Y[(wt+4)*pe+D];vt>me&&(me=vt,Me=wt)}if(me<Ee.confidence)return null;const ze=Y[D],rt=Y[pe+D],at=Y[pe*2+D],zt=Y[pe*3+D];return we(ze,rt,at,zt,Me,me,Ee)}function ge(Y,D,pe){let Ee=0,me=-1;for(let Me=0;Me<n.length;Me+=1){const ze=Y[D+Me+4];ze>Ee&&(Ee=ze,me=Me)}return Ee<pe.confidence?null:we(Y[D],Y[D+1],Y[D+2],Y[D+3],me,Ee,pe)}function we(Y,D,pe,Ee,me,Me,ze){const rt=(Y-pe/2-ze.padX)/ze.ratio,at=(D-Ee/2-ze.padY)/ze.ratio,zt=pe/ze.ratio,wt=Ee/ze.ratio,vt=_t(rt,0,ze.sourceWidth),ot=_t(at,0,ze.sourceHeight),$t=_t(zt,0,ze.sourceWidth-vt),wr=_t(wt,0,ze.sourceHeight-ot);return $t<8||wr<8?null:{classId:me,label:s[me]||n[me]||`类-${me}`,score:Me,box:{x:vt,y:ot,width:$t,height:wr}}}function Se(Y,D){const pe=[...Y].sort((me,Me)=>Me.score-me.score),Ee=[];for(;pe.length;){const me=pe.shift();Ee.push(me);for(let Me=pe.length-1;Me>=0;Me-=1)me.classId===pe[Me].classId&&qe(me.box,pe[Me].box)>D&&pe.splice(Me,1)}return Ee}function qe(Y,D){const pe=Math.max(Y.x,D.x),Ee=Math.max(Y.y,D.y),me=Math.min(Y.x+Y.width,D.x+D.width),Me=Math.min(Y.y+Y.height,D.y+D.height),ze=Math.max(0,me-pe)*Math.max(0,Me-Ee),rt=Y.width*Y.height+D.width*D.height-ze;return rt<=0?0:ze/rt}function Be(Y,D,pe){const Ee=p.value;if(!Ee)return;Ee.width=Y,Ee.height=D;const me=Ee.getContext("2d");if(me.clearRect(0,0,Ee.width,Ee.height),!pe.length)return;const Me=z.value?d.value:u.value,ze=z.value?Me?.videoWidth:Me?.naturalWidth,rt=z.value?Me?.videoHeight:Me?.naturalHeight;if(!ze||!rt)return;const at=Math.max(Y/ze,D/rt),zt=(Y-ze*at)/2,wt=(D-rt*at)/2,vt=z.value;me.font='700 15px "PingFang SC","Noto Sans SC","Microsoft YaHei","Hiragino Sans GB",sans-serif',me.lineWidth=2.5,me.textBaseline="middle",pe.forEach((ot,$t)=>{const wr=sr($t);let Qe=ot.box.x*at+zt;const Nr=ot.box.y*at+wt,gi=ot.box.width*at,Ri=ot.box.height*at;vt&&(Qe=Y-Qe-gi);const Mi=`${ot.label} ${Math.round(ot.score*100)}%`;me.strokeStyle=wr,me.fillStyle=`${wr}1a`,me.strokeRect(Qe,Nr,gi,Ri),me.fillRect(Qe,Nr,gi,Ri),me.font='700 15px "PingFang SC","Noto Sans SC","Microsoft YaHei","Hiragino Sans GB",sans-serif';const In=me.measureText(Mi).width+20,jr=28,Bi=Qe,Ni=Nr>jr+4?Nr-jr-4:Nr+4;me.fillStyle=wr,me.beginPath(),me.roundRect(Bi,Ni,In,jr,8),me.fill(),me.fillStyle="#080f1c",me.fillText(Mi,Bi+10,Ni+jr/2)})}function tt(Y){if(!Y||!p.value)return;const D=Y.getBoundingClientRect();p.value.width=Math.round(D.width),p.value.height=Math.round(D.height)}function dt(){const Y=p.value;if(!Y)return;Y.getContext("2d").clearRect(0,0,Y.width,Y.height)}function ft(){H(),v.value?.startsWith("blob:")&&URL.revokeObjectURL(v.value),v.value="",L.value=[],$.value=0,ne.value="未选择画面",P("画面已清空。","normal"),dt()}function _t(Y,D,pe){return Math.min(Math.max(Y,D),pe)}function sr(Y){const D=["#ffd166","#59d5e0","#ff7b72","#5ee6a4","#87a8ff","#ff9f6e"];return D[Y%D.length]}return(Y,D)=>(mt(),xt(Xt,null,[se("header",u2,[D[3]||(D[3]=se("strong",{class:"sb-brand"},"目标检测",-1)),se("div",l2,[se("span",{class:gn(["sb-chip",te.value?"chip-ok":"chip-warn"])},[D[2]||(D[2]=se("span",{class:"sb-dot"},null,-1)),ss(qt(te.value?"就绪":b.value),1)],2),$.value?(mt(),xt("span",d2,"⚡"+qt($.value)+"ms",1)):lr("",!0),L.value.length?(mt(),xt("span",c2,qt(L.value.length)+"目标",1)):lr("",!0),ue.value>0&&z.value?(mt(),xt("span",p2,qt(ue.value)+"fps",1)):lr("",!0),se("span",f2,"置信"+qt(V.value.toFixed(2)),1)])]),se("main",h2,[se("div",m2,[D[5]||(D[5]=se("span",{class:"brk brk-tl","aria-hidden":"true"},null,-1)),D[6]||(D[6]=se("span",{class:"brk brk-tr","aria-hidden":"true"},null,-1)),D[7]||(D[7]=se("span",{class:"brk brk-bl","aria-hidden":"true"},null,-1)),D[8]||(D[8]=se("span",{class:"brk brk-br","aria-hidden":"true"},null,-1)),I.value?(mt(),xt("div",g2)):lr("",!0),v.value&&!z.value?(mt(),xt("img",{key:1,ref_key:"previewImageRef",ref:u,src:v.value,class:"stage-media",alt:"待检测图片",onLoad:Pe},null,40,y2)):lr("",!0),pd(se("video",{ref_key:"videoRef",ref:d,class:"stage-media",style:{},playsinline:"",muted:"",autoplay:""},null,512),[[g$,z.value]]),se("canvas",{ref_key:"overlayCanvasRef",ref:p,class:"stage-canvas",style:{}},null,512),!v.value&&!z.value?(mt(),xt("div",_2,[...D[4]||(D[4]=[se("svg",{class:"idle-icon",viewBox:"0 0 48 48",fill:"none",stroke:"currentColor","stroke-width":"1.2","aria-hidden":"true"},[se("circle",{cx:"24",cy:"24",r:"20",opacity:"0.15"}),se("circle",{cx:"24",cy:"24",r:"8"}),se("circle",{cx:"24",cy:"24",r:"3",fill:"currentColor",stroke:"none",opacity:"0.4"})],-1),se("p",null,"点击下方按钮开始检测",-1)])])):lr("",!0)])]),se("footer",b2,[se("div",w2,[se("button",{class:"tb-btn",type:"button",onClick:Z},[...D[9]||(D[9]=[se("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},[se("polyline",{points:"16 16 12 12 8 16"}),se("line",{x1:"12",y1:"12",x2:"12",y2:"21"}),se("path",{d:"M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3"})],-1),se("span",null,"上传",-1)])]),se("button",{class:"tb-btn",type:"button",onClick:ye},[...D[10]||(D[10]=[se("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},[se("path",{d:"M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"}),se("circle",{cx:"12",cy:"13",r:"4"})],-1),se("span",null,"拍照",-1)])]),se("button",{class:gn(["tb-btn",{"tb-active":z.value}]),type:"button",onClick:C},[z.value?(mt(),xt("svg",$2,[...D[12]||(D[12]=[se("rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",ry:"2"},null,-1)])])):(mt(),xt("svg",v2,[...D[11]||(D[11]=[se("polygon",{points:"23 7 16 12 23 17 23 7"},null,-1),se("rect",{x:"1",y:"5",width:"15",height:"14",rx:"2",ry:"2"},null,-1)])])),se("span",null,qt(z.value?"停止":"实时"),1)],2),z.value?(mt(),xt("button",{key:0,class:"tb-btn",type:"button",onClick:j},[...D[13]||(D[13]=[se("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},[se("path",{d:"M1 4v6h6M23 20v-6h-6"}),se("path",{d:"M20.49 9A9 9 0 005.64 5.64L1 10M23 14l-4.64 4.36A9 9 0 013.51 15"})],-1),se("span",null,"翻转",-1)])])):lr("",!0),se("button",{class:"tb-btn",type:"button",disabled:!X.value||I.value,onClick:pt},[I.value?(mt(),xt("span",S2)):(mt(),xt("svg",T2,[...D[14]||(D[14]=[se("circle",{cx:"11",cy:"11",r:"8"},null,-1),se("line",{x1:"21",y1:"21",x2:"16.65",y2:"16.65"},null,-1)])])),se("span",null,qt(I.value?"识别中":"检测"),1)],8,x2),se("button",{class:"tb-btn",type:"button",disabled:!v.value&&!z.value,onClick:ft},[...D[15]||(D[15]=[se("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},[se("polyline",{points:"3 6 5 6 21 6"}),se("path",{d:"M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"})],-1),se("span",null,"清空",-1)])],8,k2),D[16]||(D[16]=se("span",{class:"tb-sep"},null,-1)),se("select",{class:"tb-model",disabled:I.value,onChange:D[0]||(D[0]=pe=>Ie(+pe.target.value))},[(mt(),xt(Xt,null,Sv(t,(pe,Ee)=>se("option",{key:pe.url,value:Ee,selected:Ee===r.value},qt(pe.label),9,E2)),64))],40,I2),se("div",C2,[se("span",null,qt(V.value.toFixed(2)),1),pd(se("input",{type:"range","onUpdate:modelValue":D[1]||(D[1]=pe=>V.value=pe),min:"0.1",max:"0.9",step:"0.05"},null,512),[[O$,V.value,void 0,{number:!0}]])])])]),se("input",{ref_key:"uploadInputRef",ref:a,style:{display:"none"},type:"file",accept:"image/*",onChange:Ye},null,544),se("input",{ref_key:"captureInputRef",ref:o,style:{display:"none"},type:"file",accept:"image/*",capture:"environment",onChange:Ye},null,544),(mt(),km(cv,{to:"body"},[m.value?(mt(),xt("div",{key:0,class:"capture-overlay",onClick:B$(bt,["self"])},[se("div",z2,[se("div",{class:"capture-modal-hdr"},[D[17]||(D[17]=se("span",{class:"capture-title"},"拍照识别",-1)),se("button",{class:"capture-close",type:"button",onClick:bt,"aria-label":"关闭"},"✕")]),se("div",A2,[se("video",{ref_key:"captureVideoRef",ref:f,class:"capture-video",playsinline:"",muted:"",autoplay:""},null,512),y.value?(mt(),xt("div",O2,[...D[18]||(D[18]=[se("span",{class:"dot-spin"},null,-1),se("span",null,"正在开启摄像头…",-1)])])):lr("",!0),_.value?(mt(),xt("div",R2,qt(_.value),1)):lr("",!0)]),se("div",M2,[se("button",{class:"capture-flip-btn",type:"button",onClick:st,disabled:y.value||!!_.value},[D[19]||(D[19]=se("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",width:"16",height:"16"},[se("path",{d:"M1 4v6h6M23 20v-6h-6"}),se("path",{d:"M20.49 9A9 9 0 005.64 5.64L1 10M23 14l-4.64 4.36A9 9 0 013.51 15"})],-1)),ss(" "+qt(w.value==="user"?"切后置":"切前置"),1)],8,B2),se("button",{class:"capture-shoot-btn",type:"button",onClick:ct,disabled:y.value||!!_.value},[...D[20]||(D[20]=[se("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",width:"20",height:"20"},[se("path",{d:"M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"}),se("circle",{cx:"12",cy:"13",r:"4"})],-1),ss(" 拍照 ",-1)])],8,N2)])])])):lr("",!0)]))],64))}},U2=o2(P2,[["__scopeId","data-v-59e70eed"]]);P$(U2).mount("#app");
