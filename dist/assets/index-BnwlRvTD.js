(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var Eg={exports:{}},Qu={},wg={exports:{}},Qe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wa=Symbol.for("react.element"),Dx=Symbol.for("react.portal"),Nx=Symbol.for("react.fragment"),Ux=Symbol.for("react.strict_mode"),Fx=Symbol.for("react.profiler"),Ox=Symbol.for("react.provider"),kx=Symbol.for("react.context"),Bx=Symbol.for("react.forward_ref"),zx=Symbol.for("react.suspense"),Hx=Symbol.for("react.memo"),Gx=Symbol.for("react.lazy"),Qp=Symbol.iterator;function Vx(n){return n===null||typeof n!="object"?null:(n=Qp&&n[Qp]||n["@@iterator"],typeof n=="function"?n:null)}var Tg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ag=Object.assign,Rg={};function yo(n,e,t){this.props=n,this.context=e,this.refs=Rg,this.updater=t||Tg}yo.prototype.isReactComponent={};yo.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};yo.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function bg(){}bg.prototype=yo.prototype;function _d(n,e,t){this.props=n,this.context=e,this.refs=Rg,this.updater=t||Tg}var xd=_d.prototype=new bg;xd.constructor=_d;Ag(xd,yo.prototype);xd.isPureReactComponent=!0;var Jp=Array.isArray,Cg=Object.prototype.hasOwnProperty,Sd={current:null},Pg={key:!0,ref:!0,__self:!0,__source:!0};function Lg(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Cg.call(e,i)&&!Pg.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Wa,type:n,key:s,ref:o,props:r,_owner:Sd.current}}function Wx(n,e){return{$$typeof:Wa,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Md(n){return typeof n=="object"&&n!==null&&n.$$typeof===Wa}function Xx(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var jp=/\/+/g;function Ec(n,e){return typeof n=="object"&&n!==null&&n.key!=null?Xx(""+n.key):e.toString(36)}function Kl(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case Wa:case Dx:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Ec(o,0):i,Jp(r)?(t="",n!=null&&(t=n.replace(jp,"$&/")+"/"),Kl(r,e,t,"",function(u){return u})):r!=null&&(Md(r)&&(r=Wx(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(jp,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Jp(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Ec(s,a);o+=Kl(s,e,t,l,r)}else if(l=Vx(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Ec(s,a++),o+=Kl(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function ja(n,e,t){if(n==null)return n;var i=[],r=0;return Kl(n,i,"","",function(s){return e.call(t,s,r++)}),i}function qx(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Dn={current:null},Zl={transition:null},Yx={ReactCurrentDispatcher:Dn,ReactCurrentBatchConfig:Zl,ReactCurrentOwner:Sd};function Ig(){throw Error("act(...) is not supported in production builds of React.")}Qe.Children={map:ja,forEach:function(n,e,t){ja(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return ja(n,function(){e++}),e},toArray:function(n){return ja(n,function(e){return e})||[]},only:function(n){if(!Md(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};Qe.Component=yo;Qe.Fragment=Nx;Qe.Profiler=Fx;Qe.PureComponent=_d;Qe.StrictMode=Ux;Qe.Suspense=zx;Qe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Yx;Qe.act=Ig;Qe.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Ag({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Sd.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)Cg.call(e,l)&&!Pg.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:Wa,type:n.type,key:r,ref:s,props:i,_owner:o}};Qe.createContext=function(n){return n={$$typeof:kx,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:Ox,_context:n},n.Consumer=n};Qe.createElement=Lg;Qe.createFactory=function(n){var e=Lg.bind(null,n);return e.type=n,e};Qe.createRef=function(){return{current:null}};Qe.forwardRef=function(n){return{$$typeof:Bx,render:n}};Qe.isValidElement=Md;Qe.lazy=function(n){return{$$typeof:Gx,_payload:{_status:-1,_result:n},_init:qx}};Qe.memo=function(n,e){return{$$typeof:Hx,type:n,compare:e===void 0?null:e}};Qe.startTransition=function(n){var e=Zl.transition;Zl.transition={};try{n()}finally{Zl.transition=e}};Qe.unstable_act=Ig;Qe.useCallback=function(n,e){return Dn.current.useCallback(n,e)};Qe.useContext=function(n){return Dn.current.useContext(n)};Qe.useDebugValue=function(){};Qe.useDeferredValue=function(n){return Dn.current.useDeferredValue(n)};Qe.useEffect=function(n,e){return Dn.current.useEffect(n,e)};Qe.useId=function(){return Dn.current.useId()};Qe.useImperativeHandle=function(n,e,t){return Dn.current.useImperativeHandle(n,e,t)};Qe.useInsertionEffect=function(n,e){return Dn.current.useInsertionEffect(n,e)};Qe.useLayoutEffect=function(n,e){return Dn.current.useLayoutEffect(n,e)};Qe.useMemo=function(n,e){return Dn.current.useMemo(n,e)};Qe.useReducer=function(n,e,t){return Dn.current.useReducer(n,e,t)};Qe.useRef=function(n){return Dn.current.useRef(n)};Qe.useState=function(n){return Dn.current.useState(n)};Qe.useSyncExternalStore=function(n,e,t){return Dn.current.useSyncExternalStore(n,e,t)};Qe.useTransition=function(){return Dn.current.useTransition()};Qe.version="18.3.1";wg.exports=Qe;var sa=wg.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $x=sa,Kx=Symbol.for("react.element"),Zx=Symbol.for("react.fragment"),Qx=Object.prototype.hasOwnProperty,Jx=$x.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,jx={key:!0,ref:!0,__self:!0,__source:!0};function Dg(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Qx.call(e,i)&&!jx.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Kx,type:n,key:s,ref:o,props:r,_owner:Jx.current}}Qu.Fragment=Zx;Qu.jsx=Dg;Qu.jsxs=Dg;Eg.exports=Qu;var Ng=Eg.exports;const Ql={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},eS="arcade-sdk",tS="arcade-host",Ug=2,If=/^[a-z][a-z0-9-]{1,23}$/,Fg=4096;let Jl={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Ql,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},em=!1,Df=new Set,Nf="",Uf=null,oa=!1,Ff=null,Ko=!1,jl="",Zo=null;function es(n){window.parent!==window&&window.parent.postMessage({ns:eS,v:Ug,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==tS||e.v!==Ug||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Df=new Set(e.owned.filter(t=>typeof t=="string"&&If.test(t))),typeof e.saved=="string"&&e.saved.length<=Fg&&(Nf=e.saved),Ko=e.store===!0,jl=typeof e.coin=="string"&&If.test(e.coin)?e.coin:"",Zo==null||Zo(),Zo=null):e.type==="continue"&&oa&&Uf?(oa=!1,Uf()):e.type==="pause"&&Ff&&Ff())});function nS(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);Zo=()=>{window.clearTimeout(t),e()},es({type:"hello"})})}const dn={ready(){em||(em=!0,es({type:"ready"}))},gameplayStart(){oa=!1,es({type:"gameplayStart"})},gameOver(n,e){oa=!e,es({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Jl=n},owns(n){return Df.has(n)},setOwnedForPreview(n){Df=new Set(n.filter(e=>If.test(e)))},onContinue(n){Uf=n},onPause(n){Ff=n},hasStore(){return Ko},hasContinue(){return Ko&&jl!==""},openStore(){Ko&&es({type:"store"})},offerContinue(){Ko&&jl&&oa&&es({type:"store",item:jl})},loadSaved(){return Nf},save(n){n.length>Fg||(Nf=n,es({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Jl,stats:{...Jl.stats},camera:[...Jl.camera]}),writable:!1,configurable:!1});var Og={exports:{}},ei={},kg={exports:{}},Bg={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(k,F){var V=k.length;k.push(F);e:for(;0<V;){var Y=V-1>>>1,fe=k[Y];if(0<r(fe,F))k[Y]=F,k[V]=fe,V=Y;else break e}}function t(k){return k.length===0?null:k[0]}function i(k){if(k.length===0)return null;var F=k[0],V=k.pop();if(V!==F){k[0]=V;e:for(var Y=0,fe=k.length,Ue=fe>>>1;Y<Ue;){var J=2*(Y+1)-1,ae=k[J],ge=J+1,Se=k[ge];if(0>r(ae,V))ge<fe&&0>r(Se,ae)?(k[Y]=Se,k[ge]=V,Y=ge):(k[Y]=ae,k[J]=V,Y=J);else if(ge<fe&&0>r(Se,V))k[Y]=Se,k[ge]=V,Y=ge;else break e}}return F}function r(k,F){var V=k.sortIndex-F.sortIndex;return V!==0?V:k.id-F.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,d=null,f=3,p=!1,v=!1,y=!1,_=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function M(k){for(var F=t(u);F!==null;){if(F.callback===null)i(u);else if(F.startTime<=k)i(u),F.sortIndex=F.expirationTime,e(l,F);else break;F=t(u)}}function S(k){if(y=!1,M(k),!v)if(t(l)!==null)v=!0,z(E);else{var F=t(u);F!==null&&I(S,F.startTime-k)}}function E(k,F){v=!1,y&&(y=!1,h(x),x=-1),p=!0;var V=f;try{for(M(F),d=t(l);d!==null&&(!(d.expirationTime>F)||k&&!b());){var Y=d.callback;if(typeof Y=="function"){d.callback=null,f=d.priorityLevel;var fe=Y(d.expirationTime<=F);F=n.unstable_now(),typeof fe=="function"?d.callback=fe:d===t(l)&&i(l),M(F)}else i(l);d=t(l)}if(d!==null)var Ue=!0;else{var J=t(u);J!==null&&I(S,J.startTime-F),Ue=!1}return Ue}finally{d=null,f=V,p=!1}}var w=!1,g=null,x=-1,C=5,R=-1;function b(){return!(n.unstable_now()-R<C)}function L(){if(g!==null){var k=n.unstable_now();R=k;var F=!0;try{F=g(!0,k)}finally{F?N():(w=!1,g=null)}}else w=!1}var N;if(typeof m=="function")N=function(){m(L)};else if(typeof MessageChannel<"u"){var D=new MessageChannel,H=D.port2;D.port1.onmessage=L,N=function(){H.postMessage(null)}}else N=function(){_(L,0)};function z(k){g=k,w||(w=!0,N())}function I(k,F){x=_(function(){k(n.unstable_now())},F)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(k){k.callback=null},n.unstable_continueExecution=function(){v||p||(v=!0,z(E))},n.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<k?Math.floor(1e3/k):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(k){switch(f){case 1:case 2:case 3:var F=3;break;default:F=f}var V=f;f=F;try{return k()}finally{f=V}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(k,F){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var V=f;f=k;try{return F()}finally{f=V}},n.unstable_scheduleCallback=function(k,F,V){var Y=n.unstable_now();switch(typeof V=="object"&&V!==null?(V=V.delay,V=typeof V=="number"&&0<V?Y+V:Y):V=Y,k){case 1:var fe=-1;break;case 2:fe=250;break;case 5:fe=1073741823;break;case 4:fe=1e4;break;default:fe=5e3}return fe=V+fe,k={id:c++,callback:F,priorityLevel:k,startTime:V,expirationTime:fe,sortIndex:-1},V>Y?(k.sortIndex=V,e(u,k),t(l)===null&&k===t(u)&&(y?(h(x),x=-1):y=!0,I(S,V-Y))):(k.sortIndex=fe,e(l,k),v||p||(v=!0,z(E))),k},n.unstable_shouldYield=b,n.unstable_wrapCallback=function(k){var F=f;return function(){var V=f;f=F;try{return k.apply(this,arguments)}finally{f=V}}}})(Bg);kg.exports=Bg;var iS=kg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rS=sa,jn=iS;function he(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var zg=new Set,xa={};function _s(n,e){lo(n,e),lo(n+"Capture",e)}function lo(n,e){for(xa[n]=e,n=0;n<e.length;n++)zg.add(e[n])}var lr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Of=Object.prototype.hasOwnProperty,sS=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,tm={},nm={};function oS(n){return Of.call(nm,n)?!0:Of.call(tm,n)?!1:sS.test(n)?nm[n]=!0:(tm[n]=!0,!1)}function aS(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function lS(n,e,t,i){if(e===null||typeof e>"u"||aS(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Nn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var cn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){cn[n]=new Nn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];cn[e]=new Nn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){cn[n]=new Nn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){cn[n]=new Nn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){cn[n]=new Nn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){cn[n]=new Nn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){cn[n]=new Nn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){cn[n]=new Nn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){cn[n]=new Nn(n,5,!1,n.toLowerCase(),null,!1,!1)});var yd=/[\-:]([a-z])/g;function Ed(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(yd,Ed);cn[e]=new Nn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(yd,Ed);cn[e]=new Nn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(yd,Ed);cn[e]=new Nn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){cn[n]=new Nn(n,1,!1,n.toLowerCase(),null,!1,!1)});cn.xlinkHref=new Nn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){cn[n]=new Nn(n,1,!1,n.toLowerCase(),null,!0,!0)});function wd(n,e,t,i){var r=cn.hasOwnProperty(e)?cn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(lS(e,t,r,i)&&(t=null),i||r===null?oS(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var hr=rS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,el=Symbol.for("react.element"),zs=Symbol.for("react.portal"),Hs=Symbol.for("react.fragment"),Td=Symbol.for("react.strict_mode"),kf=Symbol.for("react.profiler"),Hg=Symbol.for("react.provider"),Gg=Symbol.for("react.context"),Ad=Symbol.for("react.forward_ref"),Bf=Symbol.for("react.suspense"),zf=Symbol.for("react.suspense_list"),Rd=Symbol.for("react.memo"),yr=Symbol.for("react.lazy"),Vg=Symbol.for("react.offscreen"),im=Symbol.iterator;function Lo(n){return n===null||typeof n!="object"?null:(n=im&&n[im]||n["@@iterator"],typeof n=="function"?n:null)}var Ot=Object.assign,wc;function Qo(n){if(wc===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);wc=e&&e[1]||""}return`
`+wc+n}var Tc=!1;function Ac(n,e){if(!n||Tc)return"";Tc=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Tc=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Qo(n):""}function uS(n){switch(n.tag){case 5:return Qo(n.type);case 16:return Qo("Lazy");case 13:return Qo("Suspense");case 19:return Qo("SuspenseList");case 0:case 2:case 15:return n=Ac(n.type,!1),n;case 11:return n=Ac(n.type.render,!1),n;case 1:return n=Ac(n.type,!0),n;default:return""}}function Hf(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Hs:return"Fragment";case zs:return"Portal";case kf:return"Profiler";case Td:return"StrictMode";case Bf:return"Suspense";case zf:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case Gg:return(n.displayName||"Context")+".Consumer";case Hg:return(n._context.displayName||"Context")+".Provider";case Ad:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Rd:return e=n.displayName||null,e!==null?e:Hf(n.type)||"Memo";case yr:e=n._payload,n=n._init;try{return Hf(n(e))}catch{}}return null}function cS(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Hf(e);case 8:return e===Td?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function zr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Wg(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function fS(n){var e=Wg(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function tl(n){n._valueTracker||(n._valueTracker=fS(n))}function Xg(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Wg(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function _u(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Gf(n,e){var t=e.checked;return Ot({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function rm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=zr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function qg(n,e){e=e.checked,e!=null&&wd(n,"checked",e,!1)}function Vf(n,e){qg(n,e);var t=zr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Wf(n,e.type,t):e.hasOwnProperty("defaultValue")&&Wf(n,e.type,zr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function sm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Wf(n,e,t){(e!=="number"||_u(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Jo=Array.isArray;function js(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+zr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Xf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(he(91));return Ot({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function om(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(he(92));if(Jo(t)){if(1<t.length)throw Error(he(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:zr(t)}}function Yg(n,e){var t=zr(e.value),i=zr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function am(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function $g(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function qf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?$g(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var nl,Kg=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(nl=nl||document.createElement("div"),nl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=nl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Sa(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var aa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},hS=["Webkit","ms","Moz","O"];Object.keys(aa).forEach(function(n){hS.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),aa[e]=aa[n]})});function Zg(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||aa.hasOwnProperty(n)&&aa[n]?(""+e).trim():e+"px"}function Qg(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=Zg(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var dS=Ot({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Yf(n,e){if(e){if(dS[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(he(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(he(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(he(61))}if(e.style!=null&&typeof e.style!="object")throw Error(he(62))}}function $f(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Kf=null;function bd(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Zf=null,eo=null,to=null;function lm(n){if(n=Ya(n)){if(typeof Zf!="function")throw Error(he(280));var e=n.stateNode;e&&(e=nc(e),Zf(n.stateNode,n.type,e))}}function Jg(n){eo?to?to.push(n):to=[n]:eo=n}function jg(){if(eo){var n=eo,e=to;if(to=eo=null,lm(n),e)for(n=0;n<e.length;n++)lm(e[n])}}function ev(n,e){return n(e)}function tv(){}var Rc=!1;function nv(n,e,t){if(Rc)return n(e,t);Rc=!0;try{return ev(n,e,t)}finally{Rc=!1,(eo!==null||to!==null)&&(tv(),jg())}}function Ma(n,e){var t=n.stateNode;if(t===null)return null;var i=nc(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(he(231,e,typeof t));return t}var Qf=!1;if(lr)try{var Io={};Object.defineProperty(Io,"passive",{get:function(){Qf=!0}}),window.addEventListener("test",Io,Io),window.removeEventListener("test",Io,Io)}catch{Qf=!1}function pS(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var la=!1,xu=null,Su=!1,Jf=null,mS={onError:function(n){la=!0,xu=n}};function gS(n,e,t,i,r,s,o,a,l){la=!1,xu=null,pS.apply(mS,arguments)}function vS(n,e,t,i,r,s,o,a,l){if(gS.apply(this,arguments),la){if(la){var u=xu;la=!1,xu=null}else throw Error(he(198));Su||(Su=!0,Jf=u)}}function xs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function iv(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function um(n){if(xs(n)!==n)throw Error(he(188))}function _S(n){var e=n.alternate;if(!e){if(e=xs(n),e===null)throw Error(he(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return um(r),n;if(s===i)return um(r),e;s=s.sibling}throw Error(he(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(he(189))}}if(t.alternate!==i)throw Error(he(190))}if(t.tag!==3)throw Error(he(188));return t.stateNode.current===t?n:e}function rv(n){return n=_S(n),n!==null?sv(n):null}function sv(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=sv(n);if(e!==null)return e;n=n.sibling}return null}var ov=jn.unstable_scheduleCallback,cm=jn.unstable_cancelCallback,xS=jn.unstable_shouldYield,SS=jn.unstable_requestPaint,Bt=jn.unstable_now,MS=jn.unstable_getCurrentPriorityLevel,Cd=jn.unstable_ImmediatePriority,av=jn.unstable_UserBlockingPriority,Mu=jn.unstable_NormalPriority,yS=jn.unstable_LowPriority,lv=jn.unstable_IdlePriority,Ju=null,Vi=null;function ES(n){if(Vi&&typeof Vi.onCommitFiberRoot=="function")try{Vi.onCommitFiberRoot(Ju,n,void 0,(n.current.flags&128)===128)}catch{}}var Ci=Math.clz32?Math.clz32:AS,wS=Math.log,TS=Math.LN2;function AS(n){return n>>>=0,n===0?32:31-(wS(n)/TS|0)|0}var il=64,rl=4194304;function jo(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function yu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=jo(a):(s&=o,s!==0&&(i=jo(s)))}else o=t&~r,o!==0?i=jo(o):s!==0&&(i=jo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Ci(e),r=1<<t,i|=n[t],e&=~r;return i}function RS(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bS(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Ci(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=RS(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function jf(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function uv(){var n=il;return il<<=1,!(il&4194240)&&(il=64),n}function bc(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Xa(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Ci(e),n[e]=t}function CS(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Ci(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Pd(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Ci(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var ht=0;function cv(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var fv,Ld,hv,dv,pv,eh=!1,sl=[],Ir=null,Dr=null,Nr=null,ya=new Map,Ea=new Map,Tr=[],PS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function fm(n,e){switch(n){case"focusin":case"focusout":Ir=null;break;case"dragenter":case"dragleave":Dr=null;break;case"mouseover":case"mouseout":Nr=null;break;case"pointerover":case"pointerout":ya.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ea.delete(e.pointerId)}}function Do(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Ya(e),e!==null&&Ld(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function LS(n,e,t,i,r){switch(e){case"focusin":return Ir=Do(Ir,n,e,t,i,r),!0;case"dragenter":return Dr=Do(Dr,n,e,t,i,r),!0;case"mouseover":return Nr=Do(Nr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return ya.set(s,Do(ya.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ea.set(s,Do(Ea.get(s)||null,n,e,t,i,r)),!0}return!1}function mv(n){var e=ss(n.target);if(e!==null){var t=xs(e);if(t!==null){if(e=t.tag,e===13){if(e=iv(t),e!==null){n.blockedOn=e,pv(n.priority,function(){hv(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function eu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=th(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Kf=i,t.target.dispatchEvent(i),Kf=null}else return e=Ya(t),e!==null&&Ld(e),n.blockedOn=t,!1;e.shift()}return!0}function hm(n,e,t){eu(n)&&t.delete(e)}function IS(){eh=!1,Ir!==null&&eu(Ir)&&(Ir=null),Dr!==null&&eu(Dr)&&(Dr=null),Nr!==null&&eu(Nr)&&(Nr=null),ya.forEach(hm),Ea.forEach(hm)}function No(n,e){n.blockedOn===e&&(n.blockedOn=null,eh||(eh=!0,jn.unstable_scheduleCallback(jn.unstable_NormalPriority,IS)))}function wa(n){function e(r){return No(r,n)}if(0<sl.length){No(sl[0],n);for(var t=1;t<sl.length;t++){var i=sl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Ir!==null&&No(Ir,n),Dr!==null&&No(Dr,n),Nr!==null&&No(Nr,n),ya.forEach(e),Ea.forEach(e),t=0;t<Tr.length;t++)i=Tr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Tr.length&&(t=Tr[0],t.blockedOn===null);)mv(t),t.blockedOn===null&&Tr.shift()}var no=hr.ReactCurrentBatchConfig,Eu=!0;function DS(n,e,t,i){var r=ht,s=no.transition;no.transition=null;try{ht=1,Id(n,e,t,i)}finally{ht=r,no.transition=s}}function NS(n,e,t,i){var r=ht,s=no.transition;no.transition=null;try{ht=4,Id(n,e,t,i)}finally{ht=r,no.transition=s}}function Id(n,e,t,i){if(Eu){var r=th(n,e,t,i);if(r===null)kc(n,e,i,wu,t),fm(n,i);else if(LS(r,n,e,t,i))i.stopPropagation();else if(fm(n,i),e&4&&-1<PS.indexOf(n)){for(;r!==null;){var s=Ya(r);if(s!==null&&fv(s),s=th(n,e,t,i),s===null&&kc(n,e,i,wu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else kc(n,e,i,null,t)}}var wu=null;function th(n,e,t,i){if(wu=null,n=bd(i),n=ss(n),n!==null)if(e=xs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=iv(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return wu=n,null}function gv(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(MS()){case Cd:return 1;case av:return 4;case Mu:case yS:return 16;case lv:return 536870912;default:return 16}default:return 16}}var br=null,Dd=null,tu=null;function vv(){if(tu)return tu;var n,e=Dd,t=e.length,i,r="value"in br?br.value:br.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return tu=r.slice(n,1<i?1-i:void 0)}function nu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function ol(){return!0}function dm(){return!1}function ti(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?ol:dm,this.isPropagationStopped=dm,this}return Ot(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=ol)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=ol)},persist:function(){},isPersistent:ol}),e}var Eo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Nd=ti(Eo),qa=Ot({},Eo,{view:0,detail:0}),US=ti(qa),Cc,Pc,Uo,ju=Ot({},qa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ud,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Uo&&(Uo&&n.type==="mousemove"?(Cc=n.screenX-Uo.screenX,Pc=n.screenY-Uo.screenY):Pc=Cc=0,Uo=n),Cc)},movementY:function(n){return"movementY"in n?n.movementY:Pc}}),pm=ti(ju),FS=Ot({},ju,{dataTransfer:0}),OS=ti(FS),kS=Ot({},qa,{relatedTarget:0}),Lc=ti(kS),BS=Ot({},Eo,{animationName:0,elapsedTime:0,pseudoElement:0}),zS=ti(BS),HS=Ot({},Eo,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),GS=ti(HS),VS=Ot({},Eo,{data:0}),mm=ti(VS),WS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},XS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},qS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function YS(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=qS[n])?!!e[n]:!1}function Ud(){return YS}var $S=Ot({},qa,{key:function(n){if(n.key){var e=WS[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=nu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?XS[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ud,charCode:function(n){return n.type==="keypress"?nu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?nu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),KS=ti($S),ZS=Ot({},ju,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gm=ti(ZS),QS=Ot({},qa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ud}),JS=ti(QS),jS=Ot({},Eo,{propertyName:0,elapsedTime:0,pseudoElement:0}),eM=ti(jS),tM=Ot({},ju,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),nM=ti(tM),iM=[9,13,27,32],Fd=lr&&"CompositionEvent"in window,ua=null;lr&&"documentMode"in document&&(ua=document.documentMode);var rM=lr&&"TextEvent"in window&&!ua,_v=lr&&(!Fd||ua&&8<ua&&11>=ua),vm=" ",_m=!1;function xv(n,e){switch(n){case"keyup":return iM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Sv(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Gs=!1;function sM(n,e){switch(n){case"compositionend":return Sv(e);case"keypress":return e.which!==32?null:(_m=!0,vm);case"textInput":return n=e.data,n===vm&&_m?null:n;default:return null}}function oM(n,e){if(Gs)return n==="compositionend"||!Fd&&xv(n,e)?(n=vv(),tu=Dd=br=null,Gs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return _v&&e.locale!=="ko"?null:e.data;default:return null}}var aM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function xm(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!aM[n.type]:e==="textarea"}function Mv(n,e,t,i){Jg(i),e=Tu(e,"onChange"),0<e.length&&(t=new Nd("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var ca=null,Ta=null;function lM(n){Iv(n,0)}function ec(n){var e=Xs(n);if(Xg(e))return n}function uM(n,e){if(n==="change")return e}var yv=!1;if(lr){var Ic;if(lr){var Dc="oninput"in document;if(!Dc){var Sm=document.createElement("div");Sm.setAttribute("oninput","return;"),Dc=typeof Sm.oninput=="function"}Ic=Dc}else Ic=!1;yv=Ic&&(!document.documentMode||9<document.documentMode)}function Mm(){ca&&(ca.detachEvent("onpropertychange",Ev),Ta=ca=null)}function Ev(n){if(n.propertyName==="value"&&ec(Ta)){var e=[];Mv(e,Ta,n,bd(n)),nv(lM,e)}}function cM(n,e,t){n==="focusin"?(Mm(),ca=e,Ta=t,ca.attachEvent("onpropertychange",Ev)):n==="focusout"&&Mm()}function fM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return ec(Ta)}function hM(n,e){if(n==="click")return ec(e)}function dM(n,e){if(n==="input"||n==="change")return ec(e)}function pM(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Ii=typeof Object.is=="function"?Object.is:pM;function Aa(n,e){if(Ii(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Of.call(e,r)||!Ii(n[r],e[r]))return!1}return!0}function ym(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Em(n,e){var t=ym(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=ym(t)}}function wv(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?wv(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Tv(){for(var n=window,e=_u();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=_u(n.document)}return e}function Od(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function mM(n){var e=Tv(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&wv(t.ownerDocument.documentElement,t)){if(i!==null&&Od(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=Em(t,s);var o=Em(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var gM=lr&&"documentMode"in document&&11>=document.documentMode,Vs=null,nh=null,fa=null,ih=!1;function wm(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;ih||Vs==null||Vs!==_u(i)||(i=Vs,"selectionStart"in i&&Od(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),fa&&Aa(fa,i)||(fa=i,i=Tu(nh,"onSelect"),0<i.length&&(e=new Nd("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Vs)))}function al(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Ws={animationend:al("Animation","AnimationEnd"),animationiteration:al("Animation","AnimationIteration"),animationstart:al("Animation","AnimationStart"),transitionend:al("Transition","TransitionEnd")},Nc={},Av={};lr&&(Av=document.createElement("div").style,"AnimationEvent"in window||(delete Ws.animationend.animation,delete Ws.animationiteration.animation,delete Ws.animationstart.animation),"TransitionEvent"in window||delete Ws.transitionend.transition);function tc(n){if(Nc[n])return Nc[n];if(!Ws[n])return n;var e=Ws[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Av)return Nc[n]=e[t];return n}var Rv=tc("animationend"),bv=tc("animationiteration"),Cv=tc("animationstart"),Pv=tc("transitionend"),Lv=new Map,Tm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Wr(n,e){Lv.set(n,e),_s(e,[n])}for(var Uc=0;Uc<Tm.length;Uc++){var Fc=Tm[Uc],vM=Fc.toLowerCase(),_M=Fc[0].toUpperCase()+Fc.slice(1);Wr(vM,"on"+_M)}Wr(Rv,"onAnimationEnd");Wr(bv,"onAnimationIteration");Wr(Cv,"onAnimationStart");Wr("dblclick","onDoubleClick");Wr("focusin","onFocus");Wr("focusout","onBlur");Wr(Pv,"onTransitionEnd");lo("onMouseEnter",["mouseout","mouseover"]);lo("onMouseLeave",["mouseout","mouseover"]);lo("onPointerEnter",["pointerout","pointerover"]);lo("onPointerLeave",["pointerout","pointerover"]);_s("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));_s("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));_s("onBeforeInput",["compositionend","keypress","textInput","paste"]);_s("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));_s("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));_s("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ea="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),xM=new Set("cancel close invalid load scroll toggle".split(" ").concat(ea));function Am(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,vS(i,e,void 0,n),n.currentTarget=null}function Iv(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Am(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Am(r,a,u),s=l}}}if(Su)throw n=Jf,Su=!1,Jf=null,n}function At(n,e){var t=e[lh];t===void 0&&(t=e[lh]=new Set);var i=n+"__bubble";t.has(i)||(Dv(e,n,2,!1),t.add(i))}function Oc(n,e,t){var i=0;e&&(i|=4),Dv(t,n,i,e)}var ll="_reactListening"+Math.random().toString(36).slice(2);function Ra(n){if(!n[ll]){n[ll]=!0,zg.forEach(function(t){t!=="selectionchange"&&(xM.has(t)||Oc(t,!1,n),Oc(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[ll]||(e[ll]=!0,Oc("selectionchange",!1,e))}}function Dv(n,e,t,i){switch(gv(e)){case 1:var r=DS;break;case 4:r=NS;break;default:r=Id}t=r.bind(null,e,t,n),r=void 0,!Qf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function kc(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=ss(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}nv(function(){var u=s,c=bd(t),d=[];e:{var f=Lv.get(n);if(f!==void 0){var p=Nd,v=n;switch(n){case"keypress":if(nu(t)===0)break e;case"keydown":case"keyup":p=KS;break;case"focusin":v="focus",p=Lc;break;case"focusout":v="blur",p=Lc;break;case"beforeblur":case"afterblur":p=Lc;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=pm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=OS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=JS;break;case Rv:case bv:case Cv:p=zS;break;case Pv:p=eM;break;case"scroll":p=US;break;case"wheel":p=nM;break;case"copy":case"cut":case"paste":p=GS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=gm}var y=(e&4)!==0,_=!y&&n==="scroll",h=y?f!==null?f+"Capture":null:f;y=[];for(var m=u,M;m!==null;){M=m;var S=M.stateNode;if(M.tag===5&&S!==null&&(M=S,h!==null&&(S=Ma(m,h),S!=null&&y.push(ba(m,S,M)))),_)break;m=m.return}0<y.length&&(f=new p(f,v,null,t,c),d.push({event:f,listeners:y}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",f&&t!==Kf&&(v=t.relatedTarget||t.fromElement)&&(ss(v)||v[ur]))break e;if((p||f)&&(f=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,p?(v=t.relatedTarget||t.toElement,p=u,v=v?ss(v):null,v!==null&&(_=xs(v),v!==_||v.tag!==5&&v.tag!==6)&&(v=null)):(p=null,v=u),p!==v)){if(y=pm,S="onMouseLeave",h="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(y=gm,S="onPointerLeave",h="onPointerEnter",m="pointer"),_=p==null?f:Xs(p),M=v==null?f:Xs(v),f=new y(S,m+"leave",p,t,c),f.target=_,f.relatedTarget=M,S=null,ss(c)===u&&(y=new y(h,m+"enter",v,t,c),y.target=M,y.relatedTarget=_,S=y),_=S,p&&v)t:{for(y=p,h=v,m=0,M=y;M;M=ys(M))m++;for(M=0,S=h;S;S=ys(S))M++;for(;0<m-M;)y=ys(y),m--;for(;0<M-m;)h=ys(h),M--;for(;m--;){if(y===h||h!==null&&y===h.alternate)break t;y=ys(y),h=ys(h)}y=null}else y=null;p!==null&&Rm(d,f,p,y,!1),v!==null&&_!==null&&Rm(d,_,v,y,!0)}}e:{if(f=u?Xs(u):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var E=uM;else if(xm(f))if(yv)E=dM;else{E=fM;var w=cM}else(p=f.nodeName)&&p.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(E=hM);if(E&&(E=E(n,u))){Mv(d,E,t,c);break e}w&&w(n,f,u),n==="focusout"&&(w=f._wrapperState)&&w.controlled&&f.type==="number"&&Wf(f,"number",f.value)}switch(w=u?Xs(u):window,n){case"focusin":(xm(w)||w.contentEditable==="true")&&(Vs=w,nh=u,fa=null);break;case"focusout":fa=nh=Vs=null;break;case"mousedown":ih=!0;break;case"contextmenu":case"mouseup":case"dragend":ih=!1,wm(d,t,c);break;case"selectionchange":if(gM)break;case"keydown":case"keyup":wm(d,t,c)}var g;if(Fd)e:{switch(n){case"compositionstart":var x="onCompositionStart";break e;case"compositionend":x="onCompositionEnd";break e;case"compositionupdate":x="onCompositionUpdate";break e}x=void 0}else Gs?xv(n,t)&&(x="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(x="onCompositionStart");x&&(_v&&t.locale!=="ko"&&(Gs||x!=="onCompositionStart"?x==="onCompositionEnd"&&Gs&&(g=vv()):(br=c,Dd="value"in br?br.value:br.textContent,Gs=!0)),w=Tu(u,x),0<w.length&&(x=new mm(x,n,null,t,c),d.push({event:x,listeners:w}),g?x.data=g:(g=Sv(t),g!==null&&(x.data=g)))),(g=rM?sM(n,t):oM(n,t))&&(u=Tu(u,"onBeforeInput"),0<u.length&&(c=new mm("onBeforeInput","beforeinput",null,t,c),d.push({event:c,listeners:u}),c.data=g))}Iv(d,e)})}function ba(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Tu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Ma(n,t),s!=null&&i.unshift(ba(n,s,r)),s=Ma(n,e),s!=null&&i.push(ba(n,s,r))),n=n.return}return i}function ys(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Rm(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=Ma(t,s),l!=null&&o.unshift(ba(t,l,a))):r||(l=Ma(t,s),l!=null&&o.push(ba(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var SM=/\r\n?/g,MM=/\u0000|\uFFFD/g;function bm(n){return(typeof n=="string"?n:""+n).replace(SM,`
`).replace(MM,"")}function ul(n,e,t){if(e=bm(e),bm(n)!==e&&t)throw Error(he(425))}function Au(){}var rh=null,sh=null;function oh(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var ah=typeof setTimeout=="function"?setTimeout:void 0,yM=typeof clearTimeout=="function"?clearTimeout:void 0,Cm=typeof Promise=="function"?Promise:void 0,EM=typeof queueMicrotask=="function"?queueMicrotask:typeof Cm<"u"?function(n){return Cm.resolve(null).then(n).catch(wM)}:ah;function wM(n){setTimeout(function(){throw n})}function Bc(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),wa(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);wa(e)}function Ur(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function Pm(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var wo=Math.random().toString(36).slice(2),zi="__reactFiber$"+wo,Ca="__reactProps$"+wo,ur="__reactContainer$"+wo,lh="__reactEvents$"+wo,TM="__reactListeners$"+wo,AM="__reactHandles$"+wo;function ss(n){var e=n[zi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[ur]||t[zi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=Pm(n);n!==null;){if(t=n[zi])return t;n=Pm(n)}return e}n=t,t=n.parentNode}return null}function Ya(n){return n=n[zi]||n[ur],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Xs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(he(33))}function nc(n){return n[Ca]||null}var uh=[],qs=-1;function Xr(n){return{current:n}}function Rt(n){0>qs||(n.current=uh[qs],uh[qs]=null,qs--)}function yt(n,e){qs++,uh[qs]=n.current,n.current=e}var Hr={},Sn=Xr(Hr),zn=Xr(!1),fs=Hr;function uo(n,e){var t=n.type.contextTypes;if(!t)return Hr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Hn(n){return n=n.childContextTypes,n!=null}function Ru(){Rt(zn),Rt(Sn)}function Lm(n,e,t){if(Sn.current!==Hr)throw Error(he(168));yt(Sn,e),yt(zn,t)}function Nv(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(he(108,cS(n)||"Unknown",r));return Ot({},t,i)}function bu(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Hr,fs=Sn.current,yt(Sn,n),yt(zn,zn.current),!0}function Im(n,e,t){var i=n.stateNode;if(!i)throw Error(he(169));t?(n=Nv(n,e,fs),i.__reactInternalMemoizedMergedChildContext=n,Rt(zn),Rt(Sn),yt(Sn,n)):Rt(zn),yt(zn,t)}var tr=null,ic=!1,zc=!1;function Uv(n){tr===null?tr=[n]:tr.push(n)}function RM(n){ic=!0,Uv(n)}function qr(){if(!zc&&tr!==null){zc=!0;var n=0,e=ht;try{var t=tr;for(ht=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}tr=null,ic=!1}catch(r){throw tr!==null&&(tr=tr.slice(n+1)),ov(Cd,qr),r}finally{ht=e,zc=!1}}return null}var Ys=[],$s=0,Cu=null,Pu=0,oi=[],ai=0,hs=null,nr=1,ir="";function ts(n,e){Ys[$s++]=Pu,Ys[$s++]=Cu,Cu=n,Pu=e}function Fv(n,e,t){oi[ai++]=nr,oi[ai++]=ir,oi[ai++]=hs,hs=n;var i=nr;n=ir;var r=32-Ci(i)-1;i&=~(1<<r),t+=1;var s=32-Ci(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,nr=1<<32-Ci(e)+r|t<<r|i,ir=s+n}else nr=1<<s|t<<r|i,ir=n}function kd(n){n.return!==null&&(ts(n,1),Fv(n,1,0))}function Bd(n){for(;n===Cu;)Cu=Ys[--$s],Ys[$s]=null,Pu=Ys[--$s],Ys[$s]=null;for(;n===hs;)hs=oi[--ai],oi[ai]=null,ir=oi[--ai],oi[ai]=null,nr=oi[--ai],oi[ai]=null}var Jn=null,Qn=null,Lt=!1,Ei=null;function Ov(n,e){var t=ui(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function Dm(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,Jn=n,Qn=Ur(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,Jn=n,Qn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=hs!==null?{id:nr,overflow:ir}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=ui(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,Jn=n,Qn=null,!0):!1;default:return!1}}function ch(n){return(n.mode&1)!==0&&(n.flags&128)===0}function fh(n){if(Lt){var e=Qn;if(e){var t=e;if(!Dm(n,e)){if(ch(n))throw Error(he(418));e=Ur(t.nextSibling);var i=Jn;e&&Dm(n,e)?Ov(i,t):(n.flags=n.flags&-4097|2,Lt=!1,Jn=n)}}else{if(ch(n))throw Error(he(418));n.flags=n.flags&-4097|2,Lt=!1,Jn=n}}}function Nm(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Jn=n}function cl(n){if(n!==Jn)return!1;if(!Lt)return Nm(n),Lt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!oh(n.type,n.memoizedProps)),e&&(e=Qn)){if(ch(n))throw kv(),Error(he(418));for(;e;)Ov(n,e),e=Ur(e.nextSibling)}if(Nm(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(he(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){Qn=Ur(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}Qn=null}}else Qn=Jn?Ur(n.stateNode.nextSibling):null;return!0}function kv(){for(var n=Qn;n;)n=Ur(n.nextSibling)}function co(){Qn=Jn=null,Lt=!1}function zd(n){Ei===null?Ei=[n]:Ei.push(n)}var bM=hr.ReactCurrentBatchConfig;function Fo(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(he(309));var i=t.stateNode}if(!i)throw Error(he(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(he(284));if(!t._owner)throw Error(he(290,n))}return n}function fl(n,e){throw n=Object.prototype.toString.call(e),Error(he(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function Um(n){var e=n._init;return e(n._payload)}function Bv(n){function e(h,m){if(n){var M=h.deletions;M===null?(h.deletions=[m],h.flags|=16):M.push(m)}}function t(h,m){if(!n)return null;for(;m!==null;)e(h,m),m=m.sibling;return null}function i(h,m){for(h=new Map;m!==null;)m.key!==null?h.set(m.key,m):h.set(m.index,m),m=m.sibling;return h}function r(h,m){return h=Br(h,m),h.index=0,h.sibling=null,h}function s(h,m,M){return h.index=M,n?(M=h.alternate,M!==null?(M=M.index,M<m?(h.flags|=2,m):M):(h.flags|=2,m)):(h.flags|=1048576,m)}function o(h){return n&&h.alternate===null&&(h.flags|=2),h}function a(h,m,M,S){return m===null||m.tag!==6?(m=Yc(M,h.mode,S),m.return=h,m):(m=r(m,M),m.return=h,m)}function l(h,m,M,S){var E=M.type;return E===Hs?c(h,m,M.props.children,S,M.key):m!==null&&(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===yr&&Um(E)===m.type)?(S=r(m,M.props),S.ref=Fo(h,m,M),S.return=h,S):(S=uu(M.type,M.key,M.props,null,h.mode,S),S.ref=Fo(h,m,M),S.return=h,S)}function u(h,m,M,S){return m===null||m.tag!==4||m.stateNode.containerInfo!==M.containerInfo||m.stateNode.implementation!==M.implementation?(m=$c(M,h.mode,S),m.return=h,m):(m=r(m,M.children||[]),m.return=h,m)}function c(h,m,M,S,E){return m===null||m.tag!==7?(m=us(M,h.mode,S,E),m.return=h,m):(m=r(m,M),m.return=h,m)}function d(h,m,M){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Yc(""+m,h.mode,M),m.return=h,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case el:return M=uu(m.type,m.key,m.props,null,h.mode,M),M.ref=Fo(h,null,m),M.return=h,M;case zs:return m=$c(m,h.mode,M),m.return=h,m;case yr:var S=m._init;return d(h,S(m._payload),M)}if(Jo(m)||Lo(m))return m=us(m,h.mode,M,null),m.return=h,m;fl(h,m)}return null}function f(h,m,M,S){var E=m!==null?m.key:null;if(typeof M=="string"&&M!==""||typeof M=="number")return E!==null?null:a(h,m,""+M,S);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case el:return M.key===E?l(h,m,M,S):null;case zs:return M.key===E?u(h,m,M,S):null;case yr:return E=M._init,f(h,m,E(M._payload),S)}if(Jo(M)||Lo(M))return E!==null?null:c(h,m,M,S,null);fl(h,M)}return null}function p(h,m,M,S,E){if(typeof S=="string"&&S!==""||typeof S=="number")return h=h.get(M)||null,a(m,h,""+S,E);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case el:return h=h.get(S.key===null?M:S.key)||null,l(m,h,S,E);case zs:return h=h.get(S.key===null?M:S.key)||null,u(m,h,S,E);case yr:var w=S._init;return p(h,m,M,w(S._payload),E)}if(Jo(S)||Lo(S))return h=h.get(M)||null,c(m,h,S,E,null);fl(m,S)}return null}function v(h,m,M,S){for(var E=null,w=null,g=m,x=m=0,C=null;g!==null&&x<M.length;x++){g.index>x?(C=g,g=null):C=g.sibling;var R=f(h,g,M[x],S);if(R===null){g===null&&(g=C);break}n&&g&&R.alternate===null&&e(h,g),m=s(R,m,x),w===null?E=R:w.sibling=R,w=R,g=C}if(x===M.length)return t(h,g),Lt&&ts(h,x),E;if(g===null){for(;x<M.length;x++)g=d(h,M[x],S),g!==null&&(m=s(g,m,x),w===null?E=g:w.sibling=g,w=g);return Lt&&ts(h,x),E}for(g=i(h,g);x<M.length;x++)C=p(g,h,x,M[x],S),C!==null&&(n&&C.alternate!==null&&g.delete(C.key===null?x:C.key),m=s(C,m,x),w===null?E=C:w.sibling=C,w=C);return n&&g.forEach(function(b){return e(h,b)}),Lt&&ts(h,x),E}function y(h,m,M,S){var E=Lo(M);if(typeof E!="function")throw Error(he(150));if(M=E.call(M),M==null)throw Error(he(151));for(var w=E=null,g=m,x=m=0,C=null,R=M.next();g!==null&&!R.done;x++,R=M.next()){g.index>x?(C=g,g=null):C=g.sibling;var b=f(h,g,R.value,S);if(b===null){g===null&&(g=C);break}n&&g&&b.alternate===null&&e(h,g),m=s(b,m,x),w===null?E=b:w.sibling=b,w=b,g=C}if(R.done)return t(h,g),Lt&&ts(h,x),E;if(g===null){for(;!R.done;x++,R=M.next())R=d(h,R.value,S),R!==null&&(m=s(R,m,x),w===null?E=R:w.sibling=R,w=R);return Lt&&ts(h,x),E}for(g=i(h,g);!R.done;x++,R=M.next())R=p(g,h,x,R.value,S),R!==null&&(n&&R.alternate!==null&&g.delete(R.key===null?x:R.key),m=s(R,m,x),w===null?E=R:w.sibling=R,w=R);return n&&g.forEach(function(L){return e(h,L)}),Lt&&ts(h,x),E}function _(h,m,M,S){if(typeof M=="object"&&M!==null&&M.type===Hs&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case el:e:{for(var E=M.key,w=m;w!==null;){if(w.key===E){if(E=M.type,E===Hs){if(w.tag===7){t(h,w.sibling),m=r(w,M.props.children),m.return=h,h=m;break e}}else if(w.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===yr&&Um(E)===w.type){t(h,w.sibling),m=r(w,M.props),m.ref=Fo(h,w,M),m.return=h,h=m;break e}t(h,w);break}else e(h,w);w=w.sibling}M.type===Hs?(m=us(M.props.children,h.mode,S,M.key),m.return=h,h=m):(S=uu(M.type,M.key,M.props,null,h.mode,S),S.ref=Fo(h,m,M),S.return=h,h=S)}return o(h);case zs:e:{for(w=M.key;m!==null;){if(m.key===w)if(m.tag===4&&m.stateNode.containerInfo===M.containerInfo&&m.stateNode.implementation===M.implementation){t(h,m.sibling),m=r(m,M.children||[]),m.return=h,h=m;break e}else{t(h,m);break}else e(h,m);m=m.sibling}m=$c(M,h.mode,S),m.return=h,h=m}return o(h);case yr:return w=M._init,_(h,m,w(M._payload),S)}if(Jo(M))return v(h,m,M,S);if(Lo(M))return y(h,m,M,S);fl(h,M)}return typeof M=="string"&&M!==""||typeof M=="number"?(M=""+M,m!==null&&m.tag===6?(t(h,m.sibling),m=r(m,M),m.return=h,h=m):(t(h,m),m=Yc(M,h.mode,S),m.return=h,h=m),o(h)):t(h,m)}return _}var fo=Bv(!0),zv=Bv(!1),Lu=Xr(null),Iu=null,Ks=null,Hd=null;function Gd(){Hd=Ks=Iu=null}function Vd(n){var e=Lu.current;Rt(Lu),n._currentValue=e}function hh(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function io(n,e){Iu=n,Hd=Ks=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(On=!0),n.firstContext=null)}function hi(n){var e=n._currentValue;if(Hd!==n)if(n={context:n,memoizedValue:e,next:null},Ks===null){if(Iu===null)throw Error(he(308));Ks=n,Iu.dependencies={lanes:0,firstContext:n}}else Ks=Ks.next=n;return e}var os=null;function Wd(n){os===null?os=[n]:os.push(n)}function Hv(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Wd(e)):(t.next=r.next,r.next=t),e.interleaved=t,cr(n,i)}function cr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Er=!1;function Xd(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Gv(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function sr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Fr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,st&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,cr(n,t)}return r=i.interleaved,r===null?(e.next=e,Wd(i)):(e.next=r.next,r.next=e),i.interleaved=e,cr(n,t)}function iu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Pd(n,t)}}function Fm(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Du(n,e,t,i){var r=n.updateQueue;Er=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;o=0,c=u=l=null,a=s;do{var f=a.lane,p=a.eventTime;if((i&f)===f){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var v=n,y=a;switch(f=e,p=t,y.tag){case 1:if(v=y.payload,typeof v=="function"){d=v.call(p,d,f);break e}d=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=y.payload,f=typeof v=="function"?v.call(p,d,f):v,f==null)break e;d=Ot({},d,f);break e;case 2:Er=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else p={eventTime:p,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=d):c=c.next=p,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(c===null&&(l=d),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ps|=o,n.lanes=o,n.memoizedState=d}}function Om(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(he(191,r));r.call(i)}}}var $a={},Wi=Xr($a),Pa=Xr($a),La=Xr($a);function as(n){if(n===$a)throw Error(he(174));return n}function qd(n,e){switch(yt(La,e),yt(Pa,n),yt(Wi,$a),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:qf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=qf(e,n)}Rt(Wi),yt(Wi,e)}function ho(){Rt(Wi),Rt(Pa),Rt(La)}function Vv(n){as(La.current);var e=as(Wi.current),t=qf(e,n.type);e!==t&&(yt(Pa,n),yt(Wi,t))}function Yd(n){Pa.current===n&&(Rt(Wi),Rt(Pa))}var Nt=Xr(0);function Nu(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Hc=[];function $d(){for(var n=0;n<Hc.length;n++)Hc[n]._workInProgressVersionPrimary=null;Hc.length=0}var ru=hr.ReactCurrentDispatcher,Gc=hr.ReactCurrentBatchConfig,ds=0,Ft=null,$t=null,rn=null,Uu=!1,ha=!1,Ia=0,CM=0;function pn(){throw Error(he(321))}function Kd(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Ii(n[t],e[t]))return!1;return!0}function Zd(n,e,t,i,r,s){if(ds=s,Ft=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,ru.current=n===null||n.memoizedState===null?DM:NM,n=t(i,r),ha){s=0;do{if(ha=!1,Ia=0,25<=s)throw Error(he(301));s+=1,rn=$t=null,e.updateQueue=null,ru.current=UM,n=t(i,r)}while(ha)}if(ru.current=Fu,e=$t!==null&&$t.next!==null,ds=0,rn=$t=Ft=null,Uu=!1,e)throw Error(he(300));return n}function Qd(){var n=Ia!==0;return Ia=0,n}function ki(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?Ft.memoizedState=rn=n:rn=rn.next=n,rn}function di(){if($t===null){var n=Ft.alternate;n=n!==null?n.memoizedState:null}else n=$t.next;var e=rn===null?Ft.memoizedState:rn.next;if(e!==null)rn=e,$t=n;else{if(n===null)throw Error(he(310));$t=n,n={memoizedState:$t.memoizedState,baseState:$t.baseState,baseQueue:$t.baseQueue,queue:$t.queue,next:null},rn===null?Ft.memoizedState=rn=n:rn=rn.next=n}return rn}function Da(n,e){return typeof e=="function"?e(n):e}function Vc(n){var e=di(),t=e.queue;if(t===null)throw Error(he(311));t.lastRenderedReducer=n;var i=$t,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((ds&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var d={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=d,o=i):l=l.next=d,Ft.lanes|=c,ps|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Ii(i,e.memoizedState)||(On=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Ft.lanes|=s,ps|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Wc(n){var e=di(),t=e.queue;if(t===null)throw Error(he(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Ii(s,e.memoizedState)||(On=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function Wv(){}function Xv(n,e){var t=Ft,i=di(),r=e(),s=!Ii(i.memoizedState,r);if(s&&(i.memoizedState=r,On=!0),i=i.queue,Jd($v.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||rn!==null&&rn.memoizedState.tag&1){if(t.flags|=2048,Na(9,Yv.bind(null,t,i,r,e),void 0,null),sn===null)throw Error(he(349));ds&30||qv(t,e,r)}return r}function qv(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Ft.updateQueue,e===null?(e={lastEffect:null,stores:null},Ft.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Yv(n,e,t,i){e.value=t,e.getSnapshot=i,Kv(e)&&Zv(n)}function $v(n,e,t){return t(function(){Kv(e)&&Zv(n)})}function Kv(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Ii(n,t)}catch{return!0}}function Zv(n){var e=cr(n,1);e!==null&&Pi(e,n,1,-1)}function km(n){var e=ki();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Da,lastRenderedState:n},e.queue=n,n=n.dispatch=IM.bind(null,Ft,n),[e.memoizedState,n]}function Na(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Ft.updateQueue,e===null?(e={lastEffect:null,stores:null},Ft.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function Qv(){return di().memoizedState}function su(n,e,t,i){var r=ki();Ft.flags|=n,r.memoizedState=Na(1|e,t,void 0,i===void 0?null:i)}function rc(n,e,t,i){var r=di();i=i===void 0?null:i;var s=void 0;if($t!==null){var o=$t.memoizedState;if(s=o.destroy,i!==null&&Kd(i,o.deps)){r.memoizedState=Na(e,t,s,i);return}}Ft.flags|=n,r.memoizedState=Na(1|e,t,s,i)}function Bm(n,e){return su(8390656,8,n,e)}function Jd(n,e){return rc(2048,8,n,e)}function Jv(n,e){return rc(4,2,n,e)}function jv(n,e){return rc(4,4,n,e)}function e_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function t_(n,e,t){return t=t!=null?t.concat([n]):null,rc(4,4,e_.bind(null,e,n),t)}function jd(){}function n_(n,e){var t=di();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Kd(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function i_(n,e){var t=di();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Kd(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function r_(n,e,t){return ds&21?(Ii(t,e)||(t=uv(),Ft.lanes|=t,ps|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,On=!0),n.memoizedState=t)}function PM(n,e){var t=ht;ht=t!==0&&4>t?t:4,n(!0);var i=Gc.transition;Gc.transition={};try{n(!1),e()}finally{ht=t,Gc.transition=i}}function s_(){return di().memoizedState}function LM(n,e,t){var i=kr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},o_(n))a_(e,t);else if(t=Hv(n,e,t,i),t!==null){var r=Cn();Pi(t,n,i,r),l_(t,e,i)}}function IM(n,e,t){var i=kr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(o_(n))a_(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Ii(a,o)){var l=e.interleaved;l===null?(r.next=r,Wd(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=Hv(n,e,r,i),t!==null&&(r=Cn(),Pi(t,n,i,r),l_(t,e,i))}}function o_(n){var e=n.alternate;return n===Ft||e!==null&&e===Ft}function a_(n,e){ha=Uu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function l_(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Pd(n,t)}}var Fu={readContext:hi,useCallback:pn,useContext:pn,useEffect:pn,useImperativeHandle:pn,useInsertionEffect:pn,useLayoutEffect:pn,useMemo:pn,useReducer:pn,useRef:pn,useState:pn,useDebugValue:pn,useDeferredValue:pn,useTransition:pn,useMutableSource:pn,useSyncExternalStore:pn,useId:pn,unstable_isNewReconciler:!1},DM={readContext:hi,useCallback:function(n,e){return ki().memoizedState=[n,e===void 0?null:e],n},useContext:hi,useEffect:Bm,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,su(4194308,4,e_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return su(4194308,4,n,e)},useInsertionEffect:function(n,e){return su(4,2,n,e)},useMemo:function(n,e){var t=ki();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=ki();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=LM.bind(null,Ft,n),[i.memoizedState,n]},useRef:function(n){var e=ki();return n={current:n},e.memoizedState=n},useState:km,useDebugValue:jd,useDeferredValue:function(n){return ki().memoizedState=n},useTransition:function(){var n=km(!1),e=n[0];return n=PM.bind(null,n[1]),ki().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Ft,r=ki();if(Lt){if(t===void 0)throw Error(he(407));t=t()}else{if(t=e(),sn===null)throw Error(he(349));ds&30||qv(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,Bm($v.bind(null,i,s,n),[n]),i.flags|=2048,Na(9,Yv.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=ki(),e=sn.identifierPrefix;if(Lt){var t=ir,i=nr;t=(i&~(1<<32-Ci(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Ia++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=CM++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},NM={readContext:hi,useCallback:n_,useContext:hi,useEffect:Jd,useImperativeHandle:t_,useInsertionEffect:Jv,useLayoutEffect:jv,useMemo:i_,useReducer:Vc,useRef:Qv,useState:function(){return Vc(Da)},useDebugValue:jd,useDeferredValue:function(n){var e=di();return r_(e,$t.memoizedState,n)},useTransition:function(){var n=Vc(Da)[0],e=di().memoizedState;return[n,e]},useMutableSource:Wv,useSyncExternalStore:Xv,useId:s_,unstable_isNewReconciler:!1},UM={readContext:hi,useCallback:n_,useContext:hi,useEffect:Jd,useImperativeHandle:t_,useInsertionEffect:Jv,useLayoutEffect:jv,useMemo:i_,useReducer:Wc,useRef:Qv,useState:function(){return Wc(Da)},useDebugValue:jd,useDeferredValue:function(n){var e=di();return $t===null?e.memoizedState=n:r_(e,$t.memoizedState,n)},useTransition:function(){var n=Wc(Da)[0],e=di().memoizedState;return[n,e]},useMutableSource:Wv,useSyncExternalStore:Xv,useId:s_,unstable_isNewReconciler:!1};function Mi(n,e){if(n&&n.defaultProps){e=Ot({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function dh(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Ot({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var sc={isMounted:function(n){return(n=n._reactInternals)?xs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Cn(),r=kr(n),s=sr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Fr(n,s,r),e!==null&&(Pi(e,n,r,i),iu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Cn(),r=kr(n),s=sr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Fr(n,s,r),e!==null&&(Pi(e,n,r,i),iu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Cn(),i=kr(n),r=sr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Fr(n,r,i),e!==null&&(Pi(e,n,i,t),iu(e,n,i))}};function zm(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Aa(t,i)||!Aa(r,s):!0}function u_(n,e,t){var i=!1,r=Hr,s=e.contextType;return typeof s=="object"&&s!==null?s=hi(s):(r=Hn(e)?fs:Sn.current,i=e.contextTypes,s=(i=i!=null)?uo(n,r):Hr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=sc,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function Hm(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&sc.enqueueReplaceState(e,e.state,null)}function ph(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Xd(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=hi(s):(s=Hn(e)?fs:Sn.current,r.context=uo(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(dh(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&sc.enqueueReplaceState(r,r.state,null),Du(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function po(n,e){try{var t="",i=e;do t+=uS(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Xc(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function mh(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var FM=typeof WeakMap=="function"?WeakMap:Map;function c_(n,e,t){t=sr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){ku||(ku=!0,Th=i),mh(n,e)},t}function f_(n,e,t){t=sr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){mh(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){mh(n,e),typeof i!="function"&&(Or===null?Or=new Set([this]):Or.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function Gm(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new FM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=ZM.bind(null,n,e,t),e.then(n,n))}function Vm(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function Wm(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=sr(-1,1),e.tag=2,Fr(t,e,1))),t.lanes|=1),n)}var OM=hr.ReactCurrentOwner,On=!1;function Tn(n,e,t,i){e.child=n===null?zv(e,null,t,i):fo(e,n.child,t,i)}function Xm(n,e,t,i,r){t=t.render;var s=e.ref;return io(e,r),i=Zd(n,e,t,i,s,r),t=Qd(),n!==null&&!On?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,fr(n,e,r)):(Lt&&t&&kd(e),e.flags|=1,Tn(n,e,i,r),e.child)}function qm(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!ap(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,h_(n,e,s,i,r)):(n=uu(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Aa,t(o,i)&&n.ref===e.ref)return fr(n,e,r)}return e.flags|=1,n=Br(s,i),n.ref=e.ref,n.return=e,e.child=n}function h_(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Aa(s,i)&&n.ref===e.ref)if(On=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(On=!0);else return e.lanes=n.lanes,fr(n,e,r)}return gh(n,e,t,i,r)}function d_(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},yt(Qs,$n),$n|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,yt(Qs,$n),$n|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,yt(Qs,$n),$n|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,yt(Qs,$n),$n|=i;return Tn(n,e,r,t),e.child}function p_(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function gh(n,e,t,i,r){var s=Hn(t)?fs:Sn.current;return s=uo(e,s),io(e,r),t=Zd(n,e,t,i,s,r),i=Qd(),n!==null&&!On?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,fr(n,e,r)):(Lt&&i&&kd(e),e.flags|=1,Tn(n,e,t,r),e.child)}function Ym(n,e,t,i,r){if(Hn(t)){var s=!0;bu(e)}else s=!1;if(io(e,r),e.stateNode===null)ou(n,e),u_(e,t,i),ph(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=hi(u):(u=Hn(t)?fs:Sn.current,u=uo(e,u));var c=t.getDerivedStateFromProps,d=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";d||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&Hm(e,o,i,u),Er=!1;var f=e.memoizedState;o.state=f,Du(e,i,o,r),l=e.memoizedState,a!==i||f!==l||zn.current||Er?(typeof c=="function"&&(dh(e,t,c,i),l=e.memoizedState),(a=Er||zm(e,t,a,i,f,l,u))?(d||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Gv(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:Mi(e.type,a),o.props=u,d=e.pendingProps,f=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=hi(l):(l=Hn(t)?fs:Sn.current,l=uo(e,l));var p=t.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==d||f!==l)&&Hm(e,o,i,l),Er=!1,f=e.memoizedState,o.state=f,Du(e,i,o,r);var v=e.memoizedState;a!==d||f!==v||zn.current||Er?(typeof p=="function"&&(dh(e,t,p,i),v=e.memoizedState),(u=Er||zm(e,t,u,i,f,v,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,v,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,v,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),o.props=i,o.state=v,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return vh(n,e,t,i,s,r)}function vh(n,e,t,i,r,s){p_(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Im(e,t,!1),fr(n,e,s);i=e.stateNode,OM.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=fo(e,n.child,null,s),e.child=fo(e,null,a,s)):Tn(n,e,a,s),e.memoizedState=i.state,r&&Im(e,t,!0),e.child}function m_(n){var e=n.stateNode;e.pendingContext?Lm(n,e.pendingContext,e.pendingContext!==e.context):e.context&&Lm(n,e.context,!1),qd(n,e.containerInfo)}function $m(n,e,t,i,r){return co(),zd(r),e.flags|=256,Tn(n,e,t,i),e.child}var _h={dehydrated:null,treeContext:null,retryLane:0};function xh(n){return{baseLanes:n,cachePool:null,transitions:null}}function g_(n,e,t){var i=e.pendingProps,r=Nt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),yt(Nt,r&1),n===null)return fh(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=lc(o,i,0,null),n=us(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=xh(t),e.memoizedState=_h,n):ep(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return kM(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Br(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Br(a,s):(s=us(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?xh(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=_h,i}return s=n.child,n=s.sibling,i=Br(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function ep(n,e){return e=lc({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function hl(n,e,t,i){return i!==null&&zd(i),fo(e,n.child,null,t),n=ep(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function kM(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Xc(Error(he(422))),hl(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=lc({mode:"visible",children:i.children},r,0,null),s=us(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&fo(e,n.child,null,o),e.child.memoizedState=xh(o),e.memoizedState=_h,s);if(!(e.mode&1))return hl(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(he(419)),i=Xc(s,i,void 0),hl(n,e,o,i)}if(a=(o&n.childLanes)!==0,On||a){if(i=sn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,cr(n,r),Pi(i,n,r,-1))}return op(),i=Xc(Error(he(421))),hl(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=QM.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,Qn=Ur(r.nextSibling),Jn=e,Lt=!0,Ei=null,n!==null&&(oi[ai++]=nr,oi[ai++]=ir,oi[ai++]=hs,nr=n.id,ir=n.overflow,hs=e),e=ep(e,i.children),e.flags|=4096,e)}function Km(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),hh(n.return,e,t)}function qc(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function v_(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Tn(n,e,i.children,t),i=Nt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Km(n,t,e);else if(n.tag===19)Km(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(yt(Nt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Nu(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),qc(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Nu(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}qc(e,!0,t,null,s);break;case"together":qc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function ou(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function fr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),ps|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(he(153));if(e.child!==null){for(n=e.child,t=Br(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Br(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function BM(n,e,t){switch(e.tag){case 3:m_(e),co();break;case 5:Vv(e);break;case 1:Hn(e.type)&&bu(e);break;case 4:qd(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;yt(Lu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(yt(Nt,Nt.current&1),e.flags|=128,null):t&e.child.childLanes?g_(n,e,t):(yt(Nt,Nt.current&1),n=fr(n,e,t),n!==null?n.sibling:null);yt(Nt,Nt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return v_(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),yt(Nt,Nt.current),i)break;return null;case 22:case 23:return e.lanes=0,d_(n,e,t)}return fr(n,e,t)}var __,Sh,x_,S_;__=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Sh=function(){};x_=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,as(Wi.current);var s=null;switch(t){case"input":r=Gf(n,r),i=Gf(n,i),s=[];break;case"select":r=Ot({},r,{value:void 0}),i=Ot({},i,{value:void 0}),s=[];break;case"textarea":r=Xf(n,r),i=Xf(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Au)}Yf(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(xa.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(xa.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&At("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};S_=function(n,e,t,i){t!==i&&(e.flags|=4)};function Oo(n,e){if(!Lt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function mn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function zM(n,e,t){var i=e.pendingProps;switch(Bd(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return mn(e),null;case 1:return Hn(e.type)&&Ru(),mn(e),null;case 3:return i=e.stateNode,ho(),Rt(zn),Rt(Sn),$d(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(cl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ei!==null&&(bh(Ei),Ei=null))),Sh(n,e),mn(e),null;case 5:Yd(e);var r=as(La.current);if(t=e.type,n!==null&&e.stateNode!=null)x_(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(he(166));return mn(e),null}if(n=as(Wi.current),cl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[zi]=e,i[Ca]=s,n=(e.mode&1)!==0,t){case"dialog":At("cancel",i),At("close",i);break;case"iframe":case"object":case"embed":At("load",i);break;case"video":case"audio":for(r=0;r<ea.length;r++)At(ea[r],i);break;case"source":At("error",i);break;case"img":case"image":case"link":At("error",i),At("load",i);break;case"details":At("toggle",i);break;case"input":rm(i,s),At("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},At("invalid",i);break;case"textarea":om(i,s),At("invalid",i)}Yf(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&ul(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&ul(i.textContent,a,n),r=["children",""+a]):xa.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&At("scroll",i)}switch(t){case"input":tl(i),sm(i,s,!0);break;case"textarea":tl(i),am(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Au)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=$g(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[zi]=e,n[Ca]=i,__(n,e,!1,!1),e.stateNode=n;e:{switch(o=$f(t,i),t){case"dialog":At("cancel",n),At("close",n),r=i;break;case"iframe":case"object":case"embed":At("load",n),r=i;break;case"video":case"audio":for(r=0;r<ea.length;r++)At(ea[r],n);r=i;break;case"source":At("error",n),r=i;break;case"img":case"image":case"link":At("error",n),At("load",n),r=i;break;case"details":At("toggle",n),r=i;break;case"input":rm(n,i),r=Gf(n,i),At("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Ot({},i,{value:void 0}),At("invalid",n);break;case"textarea":om(n,i),r=Xf(n,i),At("invalid",n);break;default:r=i}Yf(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Qg(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Kg(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Sa(n,l):typeof l=="number"&&Sa(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(xa.hasOwnProperty(s)?l!=null&&s==="onScroll"&&At("scroll",n):l!=null&&wd(n,s,l,o))}switch(t){case"input":tl(n),sm(n,i,!1);break;case"textarea":tl(n),am(n);break;case"option":i.value!=null&&n.setAttribute("value",""+zr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?js(n,!!i.multiple,s,!1):i.defaultValue!=null&&js(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Au)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return mn(e),null;case 6:if(n&&e.stateNode!=null)S_(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(he(166));if(t=as(La.current),as(Wi.current),cl(e)){if(i=e.stateNode,t=e.memoizedProps,i[zi]=e,(s=i.nodeValue!==t)&&(n=Jn,n!==null))switch(n.tag){case 3:ul(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&ul(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[zi]=e,e.stateNode=i}return mn(e),null;case 13:if(Rt(Nt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Lt&&Qn!==null&&e.mode&1&&!(e.flags&128))kv(),co(),e.flags|=98560,s=!1;else if(s=cl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(he(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(he(317));s[zi]=e}else co(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;mn(e),s=!1}else Ei!==null&&(bh(Ei),Ei=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Nt.current&1?Zt===0&&(Zt=3):op())),e.updateQueue!==null&&(e.flags|=4),mn(e),null);case 4:return ho(),Sh(n,e),n===null&&Ra(e.stateNode.containerInfo),mn(e),null;case 10:return Vd(e.type._context),mn(e),null;case 17:return Hn(e.type)&&Ru(),mn(e),null;case 19:if(Rt(Nt),s=e.memoizedState,s===null)return mn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Oo(s,!1);else{if(Zt!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=Nu(n),o!==null){for(e.flags|=128,Oo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return yt(Nt,Nt.current&1|2),e.child}n=n.sibling}s.tail!==null&&Bt()>mo&&(e.flags|=128,i=!0,Oo(s,!1),e.lanes=4194304)}else{if(!i)if(n=Nu(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Oo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Lt)return mn(e),null}else 2*Bt()-s.renderingStartTime>mo&&t!==1073741824&&(e.flags|=128,i=!0,Oo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Bt(),e.sibling=null,t=Nt.current,yt(Nt,i?t&1|2:t&1),e):(mn(e),null);case 22:case 23:return sp(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?$n&1073741824&&(mn(e),e.subtreeFlags&6&&(e.flags|=8192)):mn(e),null;case 24:return null;case 25:return null}throw Error(he(156,e.tag))}function HM(n,e){switch(Bd(e),e.tag){case 1:return Hn(e.type)&&Ru(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return ho(),Rt(zn),Rt(Sn),$d(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Yd(e),null;case 13:if(Rt(Nt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(he(340));co()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Rt(Nt),null;case 4:return ho(),null;case 10:return Vd(e.type._context),null;case 22:case 23:return sp(),null;case 24:return null;default:return null}}var dl=!1,_n=!1,GM=typeof WeakSet=="function"?WeakSet:Set,Pe=null;function Zs(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){kt(n,e,i)}else t.current=null}function Mh(n,e,t){try{t()}catch(i){kt(n,e,i)}}var Zm=!1;function VM(n,e){if(rh=Eu,n=Tv(),Od(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,d=n,f=null;t:for(;;){for(var p;d!==t||r!==0&&d.nodeType!==3||(a=o+r),d!==s||i!==0&&d.nodeType!==3||(l=o+i),d.nodeType===3&&(o+=d.nodeValue.length),(p=d.firstChild)!==null;)f=d,d=p;for(;;){if(d===n)break t;if(f===t&&++u===r&&(a=o),f===s&&++c===i&&(l=o),(p=d.nextSibling)!==null)break;d=f,f=d.parentNode}d=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(sh={focusedElem:n,selectionRange:t},Eu=!1,Pe=e;Pe!==null;)if(e=Pe,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Pe=n;else for(;Pe!==null;){e=Pe;try{var v=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var y=v.memoizedProps,_=v.memoizedState,h=e.stateNode,m=h.getSnapshotBeforeUpdate(e.elementType===e.type?y:Mi(e.type,y),_);h.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var M=e.stateNode.containerInfo;M.nodeType===1?M.textContent="":M.nodeType===9&&M.documentElement&&M.removeChild(M.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(he(163))}}catch(S){kt(e,e.return,S)}if(n=e.sibling,n!==null){n.return=e.return,Pe=n;break}Pe=e.return}return v=Zm,Zm=!1,v}function da(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Mh(e,t,s)}r=r.next}while(r!==i)}}function oc(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function yh(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function M_(n){var e=n.alternate;e!==null&&(n.alternate=null,M_(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[zi],delete e[Ca],delete e[lh],delete e[TM],delete e[AM])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function y_(n){return n.tag===5||n.tag===3||n.tag===4}function Qm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||y_(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Eh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Au));else if(i!==4&&(n=n.child,n!==null))for(Eh(n,e,t),n=n.sibling;n!==null;)Eh(n,e,t),n=n.sibling}function wh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(wh(n,e,t),n=n.sibling;n!==null;)wh(n,e,t),n=n.sibling}var an=null,yi=!1;function mr(n,e,t){for(t=t.child;t!==null;)E_(n,e,t),t=t.sibling}function E_(n,e,t){if(Vi&&typeof Vi.onCommitFiberUnmount=="function")try{Vi.onCommitFiberUnmount(Ju,t)}catch{}switch(t.tag){case 5:_n||Zs(t,e);case 6:var i=an,r=yi;an=null,mr(n,e,t),an=i,yi=r,an!==null&&(yi?(n=an,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):an.removeChild(t.stateNode));break;case 18:an!==null&&(yi?(n=an,t=t.stateNode,n.nodeType===8?Bc(n.parentNode,t):n.nodeType===1&&Bc(n,t),wa(n)):Bc(an,t.stateNode));break;case 4:i=an,r=yi,an=t.stateNode.containerInfo,yi=!0,mr(n,e,t),an=i,yi=r;break;case 0:case 11:case 14:case 15:if(!_n&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Mh(t,e,o),r=r.next}while(r!==i)}mr(n,e,t);break;case 1:if(!_n&&(Zs(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){kt(t,e,a)}mr(n,e,t);break;case 21:mr(n,e,t);break;case 22:t.mode&1?(_n=(i=_n)||t.memoizedState!==null,mr(n,e,t),_n=i):mr(n,e,t);break;default:mr(n,e,t)}}function Jm(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new GM),e.forEach(function(i){var r=JM.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function vi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:an=a.stateNode,yi=!1;break e;case 3:an=a.stateNode.containerInfo,yi=!0;break e;case 4:an=a.stateNode.containerInfo,yi=!0;break e}a=a.return}if(an===null)throw Error(he(160));E_(s,o,r),an=null,yi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){kt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)w_(e,n),e=e.sibling}function w_(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(vi(e,n),Ui(n),i&4){try{da(3,n,n.return),oc(3,n)}catch(y){kt(n,n.return,y)}try{da(5,n,n.return)}catch(y){kt(n,n.return,y)}}break;case 1:vi(e,n),Ui(n),i&512&&t!==null&&Zs(t,t.return);break;case 5:if(vi(e,n),Ui(n),i&512&&t!==null&&Zs(t,t.return),n.flags&32){var r=n.stateNode;try{Sa(r,"")}catch(y){kt(n,n.return,y)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&qg(r,s),$f(a,o);var u=$f(a,s);for(o=0;o<l.length;o+=2){var c=l[o],d=l[o+1];c==="style"?Qg(r,d):c==="dangerouslySetInnerHTML"?Kg(r,d):c==="children"?Sa(r,d):wd(r,c,d,u)}switch(a){case"input":Vf(r,s);break;case"textarea":Yg(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?js(r,!!s.multiple,p,!1):f!==!!s.multiple&&(s.defaultValue!=null?js(r,!!s.multiple,s.defaultValue,!0):js(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ca]=s}catch(y){kt(n,n.return,y)}}break;case 6:if(vi(e,n),Ui(n),i&4){if(n.stateNode===null)throw Error(he(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(y){kt(n,n.return,y)}}break;case 3:if(vi(e,n),Ui(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{wa(e.containerInfo)}catch(y){kt(n,n.return,y)}break;case 4:vi(e,n),Ui(n);break;case 13:vi(e,n),Ui(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(ip=Bt())),i&4&&Jm(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(_n=(u=_n)||c,vi(e,n),_n=u):vi(e,n),Ui(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(Pe=n,c=n.child;c!==null;){for(d=Pe=c;Pe!==null;){switch(f=Pe,p=f.child,f.tag){case 0:case 11:case 14:case 15:da(4,f,f.return);break;case 1:Zs(f,f.return);var v=f.stateNode;if(typeof v.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(y){kt(i,t,y)}}break;case 5:Zs(f,f.return);break;case 22:if(f.memoizedState!==null){e0(d);continue}}p!==null?(p.return=f,Pe=p):e0(d)}c=c.sibling}e:for(c=null,d=n;;){if(d.tag===5){if(c===null){c=d;try{r=d.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=d.stateNode,l=d.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Zg("display",o))}catch(y){kt(n,n.return,y)}}}else if(d.tag===6){if(c===null)try{d.stateNode.nodeValue=u?"":d.memoizedProps}catch(y){kt(n,n.return,y)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===n)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===n)break e;for(;d.sibling===null;){if(d.return===null||d.return===n)break e;c===d&&(c=null),d=d.return}c===d&&(c=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:vi(e,n),Ui(n),i&4&&Jm(n);break;case 21:break;default:vi(e,n),Ui(n)}}function Ui(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(y_(t)){var i=t;break e}t=t.return}throw Error(he(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Sa(r,""),i.flags&=-33);var s=Qm(n);wh(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Qm(n);Eh(n,a,o);break;default:throw Error(he(161))}}catch(l){kt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function WM(n,e,t){Pe=n,T_(n)}function T_(n,e,t){for(var i=(n.mode&1)!==0;Pe!==null;){var r=Pe,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||dl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||_n;a=dl;var u=_n;if(dl=o,(_n=l)&&!u)for(Pe=r;Pe!==null;)o=Pe,l=o.child,o.tag===22&&o.memoizedState!==null?t0(r):l!==null?(l.return=o,Pe=l):t0(r);for(;s!==null;)Pe=s,T_(s),s=s.sibling;Pe=r,dl=a,_n=u}jm(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Pe=s):jm(n)}}function jm(n){for(;Pe!==null;){var e=Pe;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:_n||oc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!_n)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Mi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Om(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Om(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var d=c.dehydrated;d!==null&&wa(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(he(163))}_n||e.flags&512&&yh(e)}catch(f){kt(e,e.return,f)}}if(e===n){Pe=null;break}if(t=e.sibling,t!==null){t.return=e.return,Pe=t;break}Pe=e.return}}function e0(n){for(;Pe!==null;){var e=Pe;if(e===n){Pe=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Pe=t;break}Pe=e.return}}function t0(n){for(;Pe!==null;){var e=Pe;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{oc(4,e)}catch(l){kt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){kt(e,r,l)}}var s=e.return;try{yh(e)}catch(l){kt(e,s,l)}break;case 5:var o=e.return;try{yh(e)}catch(l){kt(e,o,l)}}}catch(l){kt(e,e.return,l)}if(e===n){Pe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Pe=a;break}Pe=e.return}}var XM=Math.ceil,Ou=hr.ReactCurrentDispatcher,tp=hr.ReactCurrentOwner,ci=hr.ReactCurrentBatchConfig,st=0,sn=null,qt=null,un=0,$n=0,Qs=Xr(0),Zt=0,Ua=null,ps=0,ac=0,np=0,pa=null,Un=null,ip=0,mo=1/0,er=null,ku=!1,Th=null,Or=null,pl=!1,Cr=null,Bu=0,ma=0,Ah=null,au=-1,lu=0;function Cn(){return st&6?Bt():au!==-1?au:au=Bt()}function kr(n){return n.mode&1?st&2&&un!==0?un&-un:bM.transition!==null?(lu===0&&(lu=uv()),lu):(n=ht,n!==0||(n=window.event,n=n===void 0?16:gv(n.type)),n):1}function Pi(n,e,t,i){if(50<ma)throw ma=0,Ah=null,Error(he(185));Xa(n,t,i),(!(st&2)||n!==sn)&&(n===sn&&(!(st&2)&&(ac|=t),Zt===4&&Ar(n,un)),Gn(n,i),t===1&&st===0&&!(e.mode&1)&&(mo=Bt()+500,ic&&qr()))}function Gn(n,e){var t=n.callbackNode;bS(n,e);var i=yu(n,n===sn?un:0);if(i===0)t!==null&&cm(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&cm(t),e===1)n.tag===0?RM(n0.bind(null,n)):Uv(n0.bind(null,n)),EM(function(){!(st&6)&&qr()}),t=null;else{switch(cv(i)){case 1:t=Cd;break;case 4:t=av;break;case 16:t=Mu;break;case 536870912:t=lv;break;default:t=Mu}t=D_(t,A_.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function A_(n,e){if(au=-1,lu=0,st&6)throw Error(he(327));var t=n.callbackNode;if(ro()&&n.callbackNode!==t)return null;var i=yu(n,n===sn?un:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=zu(n,i);else{e=i;var r=st;st|=2;var s=b_();(sn!==n||un!==e)&&(er=null,mo=Bt()+500,ls(n,e));do try{$M();break}catch(a){R_(n,a)}while(!0);Gd(),Ou.current=s,st=r,qt!==null?e=0:(sn=null,un=0,e=Zt)}if(e!==0){if(e===2&&(r=jf(n),r!==0&&(i=r,e=Rh(n,r))),e===1)throw t=Ua,ls(n,0),Ar(n,i),Gn(n,Bt()),t;if(e===6)Ar(n,i);else{if(r=n.current.alternate,!(i&30)&&!qM(r)&&(e=zu(n,i),e===2&&(s=jf(n),s!==0&&(i=s,e=Rh(n,s))),e===1))throw t=Ua,ls(n,0),Ar(n,i),Gn(n,Bt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(he(345));case 2:ns(n,Un,er);break;case 3:if(Ar(n,i),(i&130023424)===i&&(e=ip+500-Bt(),10<e)){if(yu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Cn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=ah(ns.bind(null,n,Un,er),e);break}ns(n,Un,er);break;case 4:if(Ar(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Ci(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Bt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*XM(i/1960))-i,10<i){n.timeoutHandle=ah(ns.bind(null,n,Un,er),i);break}ns(n,Un,er);break;case 5:ns(n,Un,er);break;default:throw Error(he(329))}}}return Gn(n,Bt()),n.callbackNode===t?A_.bind(null,n):null}function Rh(n,e){var t=pa;return n.current.memoizedState.isDehydrated&&(ls(n,e).flags|=256),n=zu(n,e),n!==2&&(e=Un,Un=t,e!==null&&bh(e)),n}function bh(n){Un===null?Un=n:Un.push.apply(Un,n)}function qM(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Ii(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ar(n,e){for(e&=~np,e&=~ac,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Ci(e),i=1<<t;n[t]=-1,e&=~i}}function n0(n){if(st&6)throw Error(he(327));ro();var e=yu(n,0);if(!(e&1))return Gn(n,Bt()),null;var t=zu(n,e);if(n.tag!==0&&t===2){var i=jf(n);i!==0&&(e=i,t=Rh(n,i))}if(t===1)throw t=Ua,ls(n,0),Ar(n,e),Gn(n,Bt()),t;if(t===6)throw Error(he(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,ns(n,Un,er),Gn(n,Bt()),null}function rp(n,e){var t=st;st|=1;try{return n(e)}finally{st=t,st===0&&(mo=Bt()+500,ic&&qr())}}function ms(n){Cr!==null&&Cr.tag===0&&!(st&6)&&ro();var e=st;st|=1;var t=ci.transition,i=ht;try{if(ci.transition=null,ht=1,n)return n()}finally{ht=i,ci.transition=t,st=e,!(st&6)&&qr()}}function sp(){$n=Qs.current,Rt(Qs)}function ls(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,yM(t)),qt!==null)for(t=qt.return;t!==null;){var i=t;switch(Bd(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ru();break;case 3:ho(),Rt(zn),Rt(Sn),$d();break;case 5:Yd(i);break;case 4:ho();break;case 13:Rt(Nt);break;case 19:Rt(Nt);break;case 10:Vd(i.type._context);break;case 22:case 23:sp()}t=t.return}if(sn=n,qt=n=Br(n.current,null),un=$n=e,Zt=0,Ua=null,np=ac=ps=0,Un=pa=null,os!==null){for(e=0;e<os.length;e++)if(t=os[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}os=null}return n}function R_(n,e){do{var t=qt;try{if(Gd(),ru.current=Fu,Uu){for(var i=Ft.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Uu=!1}if(ds=0,rn=$t=Ft=null,ha=!1,Ia=0,tp.current=null,t===null||t.return===null){Zt=1,Ua=e,qt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=un,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,d=c.tag;if(!(c.mode&1)&&(d===0||d===11||d===15)){var f=c.alternate;f?(c.updateQueue=f.updateQueue,c.memoizedState=f.memoizedState,c.lanes=f.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=Vm(o);if(p!==null){p.flags&=-257,Wm(p,o,a,s,e),p.mode&1&&Gm(s,u,e),e=p,l=u;var v=e.updateQueue;if(v===null){var y=new Set;y.add(l),e.updateQueue=y}else v.add(l);break e}else{if(!(e&1)){Gm(s,u,e),op();break e}l=Error(he(426))}}else if(Lt&&a.mode&1){var _=Vm(o);if(_!==null){!(_.flags&65536)&&(_.flags|=256),Wm(_,o,a,s,e),zd(po(l,a));break e}}s=l=po(l,a),Zt!==4&&(Zt=2),pa===null?pa=[s]:pa.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var h=c_(s,l,e);Fm(s,h);break e;case 1:a=l;var m=s.type,M=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||M!==null&&typeof M.componentDidCatch=="function"&&(Or===null||!Or.has(M)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=f_(s,a,e);Fm(s,S);break e}}s=s.return}while(s!==null)}P_(t)}catch(E){e=E,qt===t&&t!==null&&(qt=t=t.return);continue}break}while(!0)}function b_(){var n=Ou.current;return Ou.current=Fu,n===null?Fu:n}function op(){(Zt===0||Zt===3||Zt===2)&&(Zt=4),sn===null||!(ps&268435455)&&!(ac&268435455)||Ar(sn,un)}function zu(n,e){var t=st;st|=2;var i=b_();(sn!==n||un!==e)&&(er=null,ls(n,e));do try{YM();break}catch(r){R_(n,r)}while(!0);if(Gd(),st=t,Ou.current=i,qt!==null)throw Error(he(261));return sn=null,un=0,Zt}function YM(){for(;qt!==null;)C_(qt)}function $M(){for(;qt!==null&&!xS();)C_(qt)}function C_(n){var e=I_(n.alternate,n,$n);n.memoizedProps=n.pendingProps,e===null?P_(n):qt=e,tp.current=null}function P_(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=HM(t,e),t!==null){t.flags&=32767,qt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Zt=6,qt=null;return}}else if(t=zM(t,e,$n),t!==null){qt=t;return}if(e=e.sibling,e!==null){qt=e;return}qt=e=n}while(e!==null);Zt===0&&(Zt=5)}function ns(n,e,t){var i=ht,r=ci.transition;try{ci.transition=null,ht=1,KM(n,e,t,i)}finally{ci.transition=r,ht=i}return null}function KM(n,e,t,i){do ro();while(Cr!==null);if(st&6)throw Error(he(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(he(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(CS(n,s),n===sn&&(qt=sn=null,un=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||pl||(pl=!0,D_(Mu,function(){return ro(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=ci.transition,ci.transition=null;var o=ht;ht=1;var a=st;st|=4,tp.current=null,VM(n,t),w_(t,n),mM(sh),Eu=!!rh,sh=rh=null,n.current=t,WM(t),SS(),st=a,ht=o,ci.transition=s}else n.current=t;if(pl&&(pl=!1,Cr=n,Bu=r),s=n.pendingLanes,s===0&&(Or=null),ES(t.stateNode),Gn(n,Bt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(ku)throw ku=!1,n=Th,Th=null,n;return Bu&1&&n.tag!==0&&ro(),s=n.pendingLanes,s&1?n===Ah?ma++:(ma=0,Ah=n):ma=0,qr(),null}function ro(){if(Cr!==null){var n=cv(Bu),e=ci.transition,t=ht;try{if(ci.transition=null,ht=16>n?16:n,Cr===null)var i=!1;else{if(n=Cr,Cr=null,Bu=0,st&6)throw Error(he(331));var r=st;for(st|=4,Pe=n.current;Pe!==null;){var s=Pe,o=s.child;if(Pe.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Pe=u;Pe!==null;){var c=Pe;switch(c.tag){case 0:case 11:case 15:da(8,c,s)}var d=c.child;if(d!==null)d.return=c,Pe=d;else for(;Pe!==null;){c=Pe;var f=c.sibling,p=c.return;if(M_(c),c===u){Pe=null;break}if(f!==null){f.return=p,Pe=f;break}Pe=p}}}var v=s.alternate;if(v!==null){var y=v.child;if(y!==null){v.child=null;do{var _=y.sibling;y.sibling=null,y=_}while(y!==null)}}Pe=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Pe=o;else e:for(;Pe!==null;){if(s=Pe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:da(9,s,s.return)}var h=s.sibling;if(h!==null){h.return=s.return,Pe=h;break e}Pe=s.return}}var m=n.current;for(Pe=m;Pe!==null;){o=Pe;var M=o.child;if(o.subtreeFlags&2064&&M!==null)M.return=o,Pe=M;else e:for(o=m;Pe!==null;){if(a=Pe,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:oc(9,a)}}catch(E){kt(a,a.return,E)}if(a===o){Pe=null;break e}var S=a.sibling;if(S!==null){S.return=a.return,Pe=S;break e}Pe=a.return}}if(st=r,qr(),Vi&&typeof Vi.onPostCommitFiberRoot=="function")try{Vi.onPostCommitFiberRoot(Ju,n)}catch{}i=!0}return i}finally{ht=t,ci.transition=e}}return!1}function i0(n,e,t){e=po(t,e),e=c_(n,e,1),n=Fr(n,e,1),e=Cn(),n!==null&&(Xa(n,1,e),Gn(n,e))}function kt(n,e,t){if(n.tag===3)i0(n,n,t);else for(;e!==null;){if(e.tag===3){i0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Or===null||!Or.has(i))){n=po(t,n),n=f_(e,n,1),e=Fr(e,n,1),n=Cn(),e!==null&&(Xa(e,1,n),Gn(e,n));break}}e=e.return}}function ZM(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Cn(),n.pingedLanes|=n.suspendedLanes&t,sn===n&&(un&t)===t&&(Zt===4||Zt===3&&(un&130023424)===un&&500>Bt()-ip?ls(n,0):np|=t),Gn(n,e)}function L_(n,e){e===0&&(n.mode&1?(e=rl,rl<<=1,!(rl&130023424)&&(rl=4194304)):e=1);var t=Cn();n=cr(n,e),n!==null&&(Xa(n,e,t),Gn(n,t))}function QM(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),L_(n,t)}function JM(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(he(314))}i!==null&&i.delete(e),L_(n,t)}var I_;I_=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||zn.current)On=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return On=!1,BM(n,e,t);On=!!(n.flags&131072)}else On=!1,Lt&&e.flags&1048576&&Fv(e,Pu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;ou(n,e),n=e.pendingProps;var r=uo(e,Sn.current);io(e,t),r=Zd(null,e,i,n,r,t);var s=Qd();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Hn(i)?(s=!0,bu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Xd(e),r.updater=sc,e.stateNode=r,r._reactInternals=e,ph(e,i,n,t),e=vh(null,e,i,!0,s,t)):(e.tag=0,Lt&&s&&kd(e),Tn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(ou(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=ey(i),n=Mi(i,n),r){case 0:e=gh(null,e,i,n,t);break e;case 1:e=Ym(null,e,i,n,t);break e;case 11:e=Xm(null,e,i,n,t);break e;case 14:e=qm(null,e,i,Mi(i.type,n),t);break e}throw Error(he(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Mi(i,r),gh(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Mi(i,r),Ym(n,e,i,r,t);case 3:e:{if(m_(e),n===null)throw Error(he(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Gv(n,e),Du(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=po(Error(he(423)),e),e=$m(n,e,i,t,r);break e}else if(i!==r){r=po(Error(he(424)),e),e=$m(n,e,i,t,r);break e}else for(Qn=Ur(e.stateNode.containerInfo.firstChild),Jn=e,Lt=!0,Ei=null,t=zv(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(co(),i===r){e=fr(n,e,t);break e}Tn(n,e,i,t)}e=e.child}return e;case 5:return Vv(e),n===null&&fh(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,oh(i,r)?o=null:s!==null&&oh(i,s)&&(e.flags|=32),p_(n,e),Tn(n,e,o,t),e.child;case 6:return n===null&&fh(e),null;case 13:return g_(n,e,t);case 4:return qd(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=fo(e,null,i,t):Tn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Mi(i,r),Xm(n,e,i,r,t);case 7:return Tn(n,e,e.pendingProps,t),e.child;case 8:return Tn(n,e,e.pendingProps.children,t),e.child;case 12:return Tn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,yt(Lu,i._currentValue),i._currentValue=o,s!==null)if(Ii(s.value,o)){if(s.children===r.children&&!zn.current){e=fr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=sr(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),hh(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(he(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),hh(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Tn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,io(e,t),r=hi(r),i=i(r),e.flags|=1,Tn(n,e,i,t),e.child;case 14:return i=e.type,r=Mi(i,e.pendingProps),r=Mi(i.type,r),qm(n,e,i,r,t);case 15:return h_(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Mi(i,r),ou(n,e),e.tag=1,Hn(i)?(n=!0,bu(e)):n=!1,io(e,t),u_(e,i,r),ph(e,i,r,t),vh(null,e,i,!0,n,t);case 19:return v_(n,e,t);case 22:return d_(n,e,t)}throw Error(he(156,e.tag))};function D_(n,e){return ov(n,e)}function jM(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ui(n,e,t,i){return new jM(n,e,t,i)}function ap(n){return n=n.prototype,!(!n||!n.isReactComponent)}function ey(n){if(typeof n=="function")return ap(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Ad)return 11;if(n===Rd)return 14}return 2}function Br(n,e){var t=n.alternate;return t===null?(t=ui(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function uu(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")ap(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case Hs:return us(t.children,r,s,e);case Td:o=8,r|=8;break;case kf:return n=ui(12,t,e,r|2),n.elementType=kf,n.lanes=s,n;case Bf:return n=ui(13,t,e,r),n.elementType=Bf,n.lanes=s,n;case zf:return n=ui(19,t,e,r),n.elementType=zf,n.lanes=s,n;case Vg:return lc(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Hg:o=10;break e;case Gg:o=9;break e;case Ad:o=11;break e;case Rd:o=14;break e;case yr:o=16,i=null;break e}throw Error(he(130,n==null?n:typeof n,""))}return e=ui(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function us(n,e,t,i){return n=ui(7,n,i,e),n.lanes=t,n}function lc(n,e,t,i){return n=ui(22,n,i,e),n.elementType=Vg,n.lanes=t,n.stateNode={isHidden:!1},n}function Yc(n,e,t){return n=ui(6,n,null,e),n.lanes=t,n}function $c(n,e,t){return e=ui(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function ty(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=bc(0),this.expirationTimes=bc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function lp(n,e,t,i,r,s,o,a,l){return n=new ty(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=ui(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Xd(s),n}function ny(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:zs,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function N_(n){if(!n)return Hr;n=n._reactInternals;e:{if(xs(n)!==n||n.tag!==1)throw Error(he(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Hn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(he(171))}if(n.tag===1){var t=n.type;if(Hn(t))return Nv(n,t,e)}return e}function U_(n,e,t,i,r,s,o,a,l){return n=lp(t,i,!0,n,r,s,o,a,l),n.context=N_(null),t=n.current,i=Cn(),r=kr(t),s=sr(i,r),s.callback=e??null,Fr(t,s,r),n.current.lanes=r,Xa(n,r,i),Gn(n,i),n}function uc(n,e,t,i){var r=e.current,s=Cn(),o=kr(r);return t=N_(t),e.context===null?e.context=t:e.pendingContext=t,e=sr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Fr(r,e,o),n!==null&&(Pi(n,r,o,s),iu(n,r,o)),o}function Hu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function r0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function up(n,e){r0(n,e),(n=n.alternate)&&r0(n,e)}function iy(){return null}var F_=typeof reportError=="function"?reportError:function(n){console.error(n)};function cp(n){this._internalRoot=n}cc.prototype.render=cp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(he(409));uc(n,e,null,null)};cc.prototype.unmount=cp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;ms(function(){uc(null,n,null,null)}),e[ur]=null}};function cc(n){this._internalRoot=n}cc.prototype.unstable_scheduleHydration=function(n){if(n){var e=dv();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Tr.length&&e!==0&&e<Tr[t].priority;t++);Tr.splice(t,0,n),t===0&&mv(n)}};function fp(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function fc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function s0(){}function ry(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Hu(o);s.call(u)}}var o=U_(e,i,n,0,null,!1,!1,"",s0);return n._reactRootContainer=o,n[ur]=o.current,Ra(n.nodeType===8?n.parentNode:n),ms(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=Hu(l);a.call(u)}}var l=lp(n,0,!1,null,null,!1,!1,"",s0);return n._reactRootContainer=l,n[ur]=l.current,Ra(n.nodeType===8?n.parentNode:n),ms(function(){uc(e,l,t,i)}),l}function hc(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Hu(o);a.call(l)}}uc(e,o,n,r)}else o=ry(t,e,n,r,i);return Hu(o)}fv=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=jo(e.pendingLanes);t!==0&&(Pd(e,t|1),Gn(e,Bt()),!(st&6)&&(mo=Bt()+500,qr()))}break;case 13:ms(function(){var i=cr(n,1);if(i!==null){var r=Cn();Pi(i,n,1,r)}}),up(n,1)}};Ld=function(n){if(n.tag===13){var e=cr(n,134217728);if(e!==null){var t=Cn();Pi(e,n,134217728,t)}up(n,134217728)}};hv=function(n){if(n.tag===13){var e=kr(n),t=cr(n,e);if(t!==null){var i=Cn();Pi(t,n,e,i)}up(n,e)}};dv=function(){return ht};pv=function(n,e){var t=ht;try{return ht=n,e()}finally{ht=t}};Zf=function(n,e,t){switch(e){case"input":if(Vf(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=nc(i);if(!r)throw Error(he(90));Xg(i),Vf(i,r)}}}break;case"textarea":Yg(n,t);break;case"select":e=t.value,e!=null&&js(n,!!t.multiple,e,!1)}};ev=rp;tv=ms;var sy={usingClientEntryPoint:!1,Events:[Ya,Xs,nc,Jg,jg,rp]},ko={findFiberByHostInstance:ss,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},oy={bundleType:ko.bundleType,version:ko.version,rendererPackageName:ko.rendererPackageName,rendererConfig:ko.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:hr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=rv(n),n===null?null:n.stateNode},findFiberByHostInstance:ko.findFiberByHostInstance||iy,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ml=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ml.isDisabled&&ml.supportsFiber)try{Ju=ml.inject(oy),Vi=ml}catch{}}ei.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=sy;ei.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!fp(e))throw Error(he(200));return ny(n,e,null,t)};ei.createRoot=function(n,e){if(!fp(n))throw Error(he(299));var t=!1,i="",r=F_;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=lp(n,1,!1,null,null,t,!1,i,r),n[ur]=e.current,Ra(n.nodeType===8?n.parentNode:n),new cp(e)};ei.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(he(188)):(n=Object.keys(n).join(","),Error(he(268,n)));return n=rv(e),n=n===null?null:n.stateNode,n};ei.flushSync=function(n){return ms(n)};ei.hydrate=function(n,e,t){if(!fc(e))throw Error(he(200));return hc(null,n,e,!0,t)};ei.hydrateRoot=function(n,e,t){if(!fp(n))throw Error(he(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=F_;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=U_(e,null,n,1,t??null,r,!1,s,o),n[ur]=e.current,Ra(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new cc(e)};ei.render=function(n,e,t){if(!fc(e))throw Error(he(200));return hc(null,n,e,!1,t)};ei.unmountComponentAtNode=function(n){if(!fc(n))throw Error(he(40));return n._reactRootContainer?(ms(function(){hc(null,null,n,!1,function(){n._reactRootContainer=null,n[ur]=null})}),!0):!1};ei.unstable_batchedUpdates=rp;ei.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!fc(t))throw Error(he(200));if(n==null||n._reactInternals===void 0)throw Error(he(38));return hc(n,e,t,!1,i)};ei.version="18.3.1-next-f1338f8080-20240426";function O_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(O_)}catch(n){console.error(n)}}O_(),Og.exports=ei;var ay=Og.exports,k_,o0=ay;k_=o0.createRoot,o0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const hp="187",ly=0,a0=1,uy=2,cu=1,B_=2,ta=3,gs=0,Pn=1,Hi=2,cs=0,ga=1,Gr=2,l0=3,u0=4,cy=5,ks=100,fy=101,hy=102,dy=103,py=104,my=200,gy=201,vy=202,_y=203,z_=204,H_=205,xy=206,Sy=207,My=208,yy=209,Ey=210,wy=211,Ty=212,Ay=213,Ry=214,Ch=0,Ph=1,Lh=2,Fa=3,Ih=4,Dh=5,Nh=6,Uh=7,dc=0,by=1,Cy=2,or=0,dp=1,pp=2,mp=3,pc=4,gp=5,vp=6,_p=7,G_=300,go=301,Oa=302,Kc=303,Zc=304,ka=1e3,rr=1001,Fh=1002,ln=1003,Py=1004,gl=1005,kn=1006,Qc=1007,Pr=1008,Zn=1009,V_=1010,W_=1011,Ba=1012,xp=1013,Xi=1014,Ai=1015,Ln=1016,Sp=1017,Mp=1018,vo=1020,X_=35902,q_=35899,Y_=1021,$_=1022,Gi=1023,Vr=1026,Lr=1027,yp=1028,Ep=1029,vs=1030,wp=1031,Tp=1033,fu=33776,hu=33777,du=33778,pu=33779,Oh=35840,kh=35841,Bh=35842,zh=35843,Hh=36196,Gh=37492,Vh=37496,Wh=37488,Xh=37489,Gu=37490,qh=37491,Yh=37808,$h=37809,Kh=37810,Zh=37811,Qh=37812,Jh=37813,jh=37814,ed=37815,td=37816,nd=37817,id=37818,rd=37819,sd=37820,od=37821,ad=36492,ld=36494,ud=36495,cd=36283,fd=36284,Vu=36285,hd=36286,Ly=3200,_o=0,Iy=1,Rr="",Rn="srgb",Wu="srgb-linear",Xu="linear",ct="srgb",Jc=7680,Dy=519,Ny=512,Uy=513,Fy=514,K_=515,Oy=516,ky=517,Z_=518,Q_=519,By=35044,c0="300 es",Ri=2e3,za=2001;function zy(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Hy(){const n=qu("canvas");return n.style.display="block",n}const f0={};function h0(...n){const e="THREE."+n.shift();console.log(e,...n)}function J_(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=J_(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function lt(...n){n=J_(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function mu(...n){const e=n.join(" ");e in f0||(f0[e]=!0,Ge(...n))}function Gy(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Vy={[Ch]:Ch,[Lh]:Nh,[Ih]:Ih,[Fa]:Dh,[Ph]:Ph,[Nh]:Lh,[Uh]:Uh,[Dh]:Fa};class Ss{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jc=Math.PI/180,dd=180/Math.PI;function Ka(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function nt(n,e,t){return Math.max(e,Math.min(t,n))}function Wy(n,e){return(n%e+e)%e}function ef(n,e,t){return(1-t)*n+t*e}function Xy(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ap(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qy(n,e){if(e.constructor===Float32Array)return n;const t=Ap(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Yy(n,e){if(e.constructor===Float32Array)return n;const t=Ap(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Hp=class Hp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hp.prototype.isVector2=!0;let ke=Hp;class To{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],d=i[r+3],f=s[o+0],p=s[o+1],v=s[o+2],y=s[o+3];if(d!==y||l!==f||u!==p||c!==v){let _=l*f+u*p+c*v+d*y;_<0&&(f=-f,p=-p,v=-v,y=-y,_=-_);let h=1-a;if(_<.9995){const m=Math.acos(_),M=Math.sin(m);h=Math.sin(h*m)/M,a=Math.sin(a*m)/M,l=l*h+f*a,u=u*h+p*a,c=c*h+v*a,d=d*h+y*a}else{l=l*h+f*a,u=u*h+p*a,c=c*h+v*a,d=d*h+y*a;const m=1/Math.sqrt(l*l+u*u+c*c+d*d);l*=m,u*=m,c*=m,d*=m}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],d=s[o],f=s[o+1],p=s[o+2],v=s[o+3];return e[t]=a*v+c*d+l*p-u*f,e[t+1]=l*v+c*f+u*d-a*p,e[t+2]=u*v+c*p+a*f-l*d,e[t+3]=c*v-a*d-l*f-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),d=a(s/2),f=l(i/2),p=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=f*c*d+u*p*v,this._y=u*p*d-f*c*v,this._z=u*c*v+f*p*d,this._w=u*c*d-f*p*v;break;case"YXZ":this._x=f*c*d+u*p*v,this._y=u*p*d-f*c*v,this._z=u*c*v-f*p*d,this._w=u*c*d+f*p*v;break;case"ZXY":this._x=f*c*d-u*p*v,this._y=u*p*d+f*c*v,this._z=u*c*v+f*p*d,this._w=u*c*d-f*p*v;break;case"ZYX":this._x=f*c*d-u*p*v,this._y=u*p*d+f*c*v,this._z=u*c*v-f*p*d,this._w=u*c*d+f*p*v;break;case"YZX":this._x=f*c*d+u*p*v,this._y=u*p*d+f*c*v,this._z=u*c*v-f*p*d,this._w=u*c*d-f*p*v;break;case"XZY":this._x=f*c*d-u*p*v,this._y=u*p*d-f*c*v,this._z=u*c*v+f*p*d,this._w=u*c*d+f*p*v;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],d=t[10],f=i+a+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>d){const p=2*Math.sqrt(1+i-a-d);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>d){const p=2*Math.sqrt(1+a-i-d);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+d-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Gp=class Gp{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(d0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(d0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*u+o*d-a*c,this.y=i+l*c+a*u-s*d,this.z=r+l*d+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return tf.copy(this).projectOnVector(e),this.sub(tf)}reflect(e){return this.sub(tf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gp.prototype.isVector3=!0;let W=Gp;const tf=new W,d0=new To,Vp=class Vp{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],d=i[7],f=i[2],p=i[5],v=i[8],y=r[0],_=r[3],h=r[6],m=r[1],M=r[4],S=r[7],E=r[2],w=r[5],g=r[8];return s[0]=o*y+a*m+l*E,s[3]=o*_+a*M+l*w,s[6]=o*h+a*S+l*g,s[1]=u*y+c*m+d*E,s[4]=u*_+c*M+d*w,s[7]=u*h+c*S+d*g,s[2]=f*y+p*m+v*E,s[5]=f*_+p*M+v*w,s[8]=f*h+p*S+v*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],d=c*o-a*u,f=a*l-c*s,p=u*s-o*l,v=t*d+i*f+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/v;return e[0]=d*y,e[1]=(r*u-c*i)*y,e[2]=(a*i-r*o)*y,e[3]=f*y,e[4]=(c*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=p*y,e[7]=(i*l-u*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return mu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nf.makeScale(e,t)),this}rotate(e){return mu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nf.makeRotation(-e)),this}translate(e,t){return mu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Vp.prototype.isMatrix3=!0;let Ve=Vp;const nf=new Ve,p0=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),m0=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $y(){const n={enabled:!0,workingColorSpace:Wu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ct&&(r.r=ar(r.r),r.g=ar(r.g),r.b=ar(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ct&&(r.r=so(r.r),r.g=so(r.g),r.b=so(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Rr?Xu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Wu]:{primaries:e,whitePoint:i,transfer:Xu,toXYZ:p0,fromXYZ:m0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:i,transfer:ct,toXYZ:p0,fromXYZ:m0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),n}const tt=$y();function ar(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function so(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Es;class Ky{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Es===void 0&&(Es=qu("canvas")),Es.width=e.width,Es.height=e.height;const r=Es.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Es}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qu("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ar(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ar(t[i]/255)*255):t[i]=ar(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Zy=0;class Rp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=Ka(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(rf(r[o].image)):s.push(rf(r[o]))}else s=rf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function rf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ky.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}let Qy=0;const sf=new W;class xn extends Ss{constructor(e=xn.DEFAULT_IMAGE,t=xn.DEFAULT_MAPPING,i=rr,r=rr,s=kn,o=Pr,a=Gi,l=Zn,u=xn.DEFAULT_ANISOTROPY,c=Rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=Ka(),this.name="",this.source=new Rp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sf).x}get height(){return this.source.getSize(sf).y}get depth(){return this.source.getSize(sf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==G_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ka:e.x=e.x-Math.floor(e.x);break;case rr:e.x=e.x<0?0:1;break;case Fh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ka:e.y=e.y-Math.floor(e.y);break;case rr:e.y=e.y<0?0:1;break;case Fh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=G_;xn.DEFAULT_ANISOTROPY=1;const Wp=class Wp{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],d=l[8],f=l[1],p=l[5],v=l[9],y=l[2],_=l[6],h=l[10];if(Math.abs(c-f)<.01&&Math.abs(d-y)<.01&&Math.abs(v-_)<.01){if(Math.abs(c+f)<.1&&Math.abs(d+y)<.1&&Math.abs(v+_)<.1&&Math.abs(u+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(u+1)/2,S=(p+1)/2,E=(h+1)/2,w=(c+f)/4,g=(d+y)/4,x=(v+_)/4;return M>S&&M>E?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=w/i,s=g/i):S>E?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=w/r,s=x/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=g/s,r=x/s),this.set(i,r,s,t),this}let m=Math.sqrt((_-v)*(_-v)+(d-y)*(d-y)+(f-c)*(f-c));return Math.abs(m)<.001&&(m=1),this.x=(_-v)/m,this.y=(d-y)/m,this.z=(f-c)/m,this.w=Math.acos((u+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wp.prototype.isVector4=!0;let Ut=Wp;class Jy extends Ss{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new xn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Rp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class In extends Jy{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class j_ extends xn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class jy extends xn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Zu=class Zu{constructor(e,t,i,r,s,o,a,l,u,c,d,f,p,v,y,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,d,f,p,v,y,_)}set(e,t,i,r,s,o,a,l,u,c,d,f,p,v,y,_){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=u,h[6]=c,h[10]=d,h[14]=f,h[3]=p,h[7]=v,h[11]=y,h[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zu().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/ws.setFromMatrixColumn(e,0).length(),s=1/ws.setFromMatrixColumn(e,1).length(),o=1/ws.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=o*c,p=o*d,v=a*c,y=a*d;t[0]=l*c,t[4]=-l*d,t[8]=u,t[1]=p+v*u,t[5]=f-y*u,t[9]=-a*l,t[2]=y-f*u,t[6]=v+p*u,t[10]=o*l}else if(e.order==="YXZ"){const f=l*c,p=l*d,v=u*c,y=u*d;t[0]=f+y*a,t[4]=v*a-p,t[8]=o*u,t[1]=o*d,t[5]=o*c,t[9]=-a,t[2]=p*a-v,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*c,p=l*d,v=u*c,y=u*d;t[0]=f-y*a,t[4]=-o*d,t[8]=v+p*a,t[1]=p+v*a,t[5]=o*c,t[9]=y-f*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*c,p=o*d,v=a*c,y=a*d;t[0]=l*c,t[4]=v*u-p,t[8]=f*u+y,t[1]=l*d,t[5]=y*u+f,t[9]=p*u-v,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*u,v=a*l,y=a*u;t[0]=l*c,t[4]=y-f*d,t[8]=v*d+p,t[1]=d,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=p*d+v,t[10]=f-y*d}else if(e.order==="XZY"){const f=o*l,p=o*u,v=a*l,y=a*u;t[0]=l*c,t[4]=-d,t[8]=u*c,t[1]=f*d+y,t[5]=o*c,t[9]=p*d-v,t[2]=v*d-p,t[6]=a*c,t[10]=y*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(e1,e,t1)}lookAt(e,t,i){const r=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),gr.crossVectors(i,Xn),gr.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),gr.crossVectors(i,Xn)),gr.normalize(),vl.crossVectors(Xn,gr),r[0]=gr.x,r[4]=vl.x,r[8]=Xn.x,r[1]=gr.y,r[5]=vl.y,r[9]=Xn.y,r[2]=gr.z,r[6]=vl.z,r[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],d=i[5],f=i[9],p=i[13],v=i[2],y=i[6],_=i[10],h=i[14],m=i[3],M=i[7],S=i[11],E=i[15],w=r[0],g=r[4],x=r[8],C=r[12],R=r[1],b=r[5],L=r[9],N=r[13],D=r[2],H=r[6],z=r[10],I=r[14],k=r[3],F=r[7],V=r[11],Y=r[15];return s[0]=o*w+a*R+l*D+u*k,s[4]=o*g+a*b+l*H+u*F,s[8]=o*x+a*L+l*z+u*V,s[12]=o*C+a*N+l*I+u*Y,s[1]=c*w+d*R+f*D+p*k,s[5]=c*g+d*b+f*H+p*F,s[9]=c*x+d*L+f*z+p*V,s[13]=c*C+d*N+f*I+p*Y,s[2]=v*w+y*R+_*D+h*k,s[6]=v*g+y*b+_*H+h*F,s[10]=v*x+y*L+_*z+h*V,s[14]=v*C+y*N+_*I+h*Y,s[3]=m*w+M*R+S*D+E*k,s[7]=m*g+M*b+S*H+E*F,s[11]=m*x+M*L+S*z+E*V,s[15]=m*C+M*N+S*I+E*Y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],d=e[6],f=e[10],p=e[14],v=e[3],y=e[7],_=e[11],h=e[15],m=l*p-u*f,M=a*p-u*d,S=a*f-l*d,E=o*p-u*c,w=o*f-l*c,g=o*d-a*c;return t*(y*m-_*M+h*S)-i*(v*m-_*E+h*w)+r*(v*M-y*E+h*g)-s*(v*S-y*w+_*g)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],d=e[9],f=e[10],p=e[11],v=e[12],y=e[13],_=e[14],h=e[15],m=t*a-i*o,M=t*l-r*o,S=t*u-s*o,E=i*l-r*a,w=i*u-s*a,g=r*u-s*l,x=c*y-d*v,C=c*_-f*v,R=c*h-p*v,b=d*_-f*y,L=d*h-p*y,N=f*h-p*_,D=m*N-M*L+S*b+E*R-w*C+g*x;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/D;return e[0]=(a*N-l*L+u*b)*H,e[1]=(r*L-i*N-s*b)*H,e[2]=(y*g-_*w+h*E)*H,e[3]=(f*w-d*g-p*E)*H,e[4]=(l*R-o*N-u*C)*H,e[5]=(t*N-r*R+s*C)*H,e[6]=(_*S-v*g-h*M)*H,e[7]=(c*g-f*S+p*M)*H,e[8]=(o*L-a*R+u*x)*H,e[9]=(i*R-t*L-s*x)*H,e[10]=(v*w-y*S+h*m)*H,e[11]=(d*S-c*w-p*m)*H,e[12]=(a*C-o*b-l*x)*H,e[13]=(t*b-i*C+r*x)*H,e[14]=(y*M-v*E-_*m)*H,e[15]=(c*E-d*M+f*m)*H,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,d=a+a,f=s*u,p=s*c,v=s*d,y=o*c,_=o*d,h=a*d,m=l*u,M=l*c,S=l*d,E=i.x,w=i.y,g=i.z;return r[0]=(1-(y+h))*E,r[1]=(p+S)*E,r[2]=(v-M)*E,r[3]=0,r[4]=(p-S)*w,r[5]=(1-(f+h))*w,r[6]=(_+m)*w,r[7]=0,r[8]=(v+M)*g,r[9]=(_-m)*g,r[10]=(1-(f+y))*g,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=ws.set(r[0],r[1],r[2]).length();const a=ws.set(r[4],r[5],r[6]).length(),l=ws.set(r[8],r[9],r[10]).length();s<0&&(o=-o),_i.copy(this);const u=1/o,c=1/a,d=1/l;return _i.elements[0]*=u,_i.elements[1]*=u,_i.elements[2]*=u,_i.elements[4]*=c,_i.elements[5]*=c,_i.elements[6]*=c,_i.elements[8]*=d,_i.elements[9]*=d,_i.elements[10]*=d,t.setFromRotationMatrix(_i),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Ri,l=!1){const u=this.elements,c=2*s/(t-e),d=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let v,y;if(l)v=s/(o-s),y=o*s/(o-s);else if(a===Ri)v=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===za)v=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=d,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Ri,l=!1){const u=this.elements,c=2/(t-e),d=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r);let v,y;if(l)v=1/(o-s),y=o/(o-s);else if(a===Ri)v=-2/(o-s),y=-(o+s)/(o-s);else if(a===za)v=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=d,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=v,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Zu.prototype.isMatrix4=!0;let _t=Zu;const ws=new W,_i=new _t,e1=new W(0,0,0),t1=new W(1,1,1),gr=new W,vl=new W,Xn=new W,g0=new _t,v0=new To;class qi{constructor(e=0,t=0,i=0,r=qi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],d=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return g0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(g0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return v0.setFromEuler(this),this.setFromQuaternion(v0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qi.DEFAULT_ORDER="XYZ";class ex{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let n1=0;const _0=new W,Ts=new To,Ki=new _t,_l=new W,Bo=new W,i1=new W,r1=new To,x0=new W(1,0,0),S0=new W(0,1,0),M0=new W(0,0,1),y0={type:"added"},s1={type:"removed"},As={type:"childadded",child:null},of={type:"childremoved",child:null};class zt extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=Ka(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zt.DEFAULT_UP.clone();const e=new W,t=new qi,i=new To,r=new W(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _t},normalMatrix:{value:new Ve}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ex,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(x0,e)}rotateY(e){return this.rotateOnAxis(S0,e)}rotateZ(e){return this.rotateOnAxis(M0,e)}translateOnAxis(e,t){return _0.copy(e).applyQuaternion(this.quaternion),this.position.add(_0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(x0,e)}translateY(e){return this.translateOnAxis(S0,e)}translateZ(e){return this.translateOnAxis(M0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?_l.copy(e):_l.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Bo,_l,this.up):Ki.lookAt(_l,Bo,this.up),this.quaternion.setFromRotationMatrix(Ki),r&&(Ki.extractRotation(r.matrixWorld),Ts.setFromRotationMatrix(Ki),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(y0),As.child=e,this.dispatchEvent(As),As.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(s1),of.child=e,this.dispatchEvent(of),of.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(y0),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,e,i1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,r1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const d=l[u];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),d=o(e.shapes),f=o(e.skeletons),p=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}zt.DEFAULT_UP=new W(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class bi extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const o1={type:"move"};class af{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const y of e.hand.values()){const _=t.getJointPose(y,i),h=this._getHandJoint(u,y);_!==null&&(h.matrix.fromArray(_.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=_.radius),h.visible=_!==null}const c=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],f=c.position.distanceTo(d.position),p=.02,v=.005;u.inputState.pinching&&f>p+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=p-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(o1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new bi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const tx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},xl={h:0,s:0,l:0};function lf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class be{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=tt.workingColorSpace){if(e=Wy(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=lf(o,s,e+1/3),this.g=lf(o,s,e),this.b=lf(o,s,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,t=Rn){function i(s){s!==void 0&&parseFloat(s)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){const i=tx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}copyLinearToSRGB(e){return this.r=so(e.r),this.g=so(e.g),this.b=so(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return tt.workingToColorSpace(vn.copy(this),e),Math.round(nt(vn.r*255,0,255))*65536+Math.round(nt(vn.g*255,0,255))*256+Math.round(nt(vn.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(vn.copy(this),t);const i=vn.r,r=vn.g,s=vn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const d=o-a;switch(u=c<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Rn){tt.workingToColorSpace(vn.copy(this),e);const t=vn.r,i=vn.g,r=vn.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(vr),this.setHSL(vr.h+e,vr.s+t,vr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(vr),e.getHSL(xl);const i=ef(vr.h,xl.h,t),r=ef(vr.s,xl.s,t),s=ef(vr.l,xl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vn=new be;be.NAMES=tx;class bp{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new be(e),this.near=t,this.far=i}clone(){return new bp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Cp extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const xi=new W,Zi=new W,uf=new W,Qi=new W,Rs=new W,bs=new W,E0=new W,cf=new W,ff=new W,hf=new W,df=new Ut,pf=new Ut,mf=new Ut;class wi{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),xi.subVectors(e,t),r.cross(xi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){xi.subVectors(r,t),Zi.subVectors(i,t),uf.subVectors(e,t);const o=xi.dot(xi),a=xi.dot(Zi),l=xi.dot(uf),u=Zi.dot(Zi),c=Zi.dot(uf),d=o*u-a*a;if(d===0)return s.set(0,0,0),null;const f=1/d,p=(u*l-a*c)*f,v=(o*c-a*l)*f;return s.set(1-p-v,v,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return df.setScalar(0),pf.setScalar(0),mf.setScalar(0),df.fromBufferAttribute(e,t),pf.fromBufferAttribute(e,i),mf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(df,s.x),o.addScaledVector(pf,s.y),o.addScaledVector(mf,s.z),o}static isFrontFacing(e,t,i,r){return xi.subVectors(i,t),Zi.subVectors(e,t),xi.cross(Zi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),xi.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return wi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return wi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return wi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Rs.subVectors(r,i),bs.subVectors(s,i),cf.subVectors(e,i);const l=Rs.dot(cf),u=bs.dot(cf);if(l<=0&&u<=0)return t.copy(i);ff.subVectors(e,r);const c=Rs.dot(ff),d=bs.dot(ff);if(c>=0&&d<=c)return t.copy(r);const f=l*d-c*u;if(f<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(Rs,o);hf.subVectors(e,s);const p=Rs.dot(hf),v=bs.dot(hf);if(v>=0&&p<=v)return t.copy(s);const y=p*u-l*v;if(y<=0&&u>=0&&v<=0)return a=u/(u-v),t.copy(i).addScaledVector(bs,a);const _=c*v-p*d;if(_<=0&&d-c>=0&&p-v>=0)return E0.subVectors(s,r),a=(d-c)/(d-c+(p-v)),t.copy(r).addScaledVector(E0,a);const h=1/(_+y+f);return o=y*h,a=f*h,t.copy(i).addScaledVector(Rs,o).addScaledVector(bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Yr{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(s,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sl.copy(i.boundingBox)),Sl.applyMatrix4(e.matrixWorld),this.union(Sl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zo),Ml.subVectors(this.max,zo),Cs.subVectors(e.a,zo),Ps.subVectors(e.b,zo),Ls.subVectors(e.c,zo),_r.subVectors(Ps,Cs),xr.subVectors(Ls,Ps),Zr.subVectors(Cs,Ls);let t=[0,-_r.z,_r.y,0,-xr.z,xr.y,0,-Zr.z,Zr.y,_r.z,0,-_r.x,xr.z,0,-xr.x,Zr.z,0,-Zr.x,-_r.y,_r.x,0,-xr.y,xr.x,0,-Zr.y,Zr.x,0];return!gf(t,Cs,Ps,Ls,Ml)||(t=[1,0,0,0,1,0,0,0,1],!gf(t,Cs,Ps,Ls,Ml))?!1:(yl.crossVectors(_r,xr),t=[yl.x,yl.y,yl.z],gf(t,Cs,Ps,Ls,Ml))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ji=[new W,new W,new W,new W,new W,new W,new W,new W],Si=new W,Sl=new Yr,Cs=new W,Ps=new W,Ls=new W,_r=new W,xr=new W,Zr=new W,zo=new W,Ml=new W,yl=new W,Qr=new W;function gf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Qr.fromArray(n,s);const a=r.x*Math.abs(Qr.x)+r.y*Math.abs(Qr.y)+r.z*Math.abs(Qr.z),l=e.dot(Qr),u=t.dot(Qr),c=i.dot(Qr);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const Xt=new W,El=new ke;let a1=0;class Qt extends Ss{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=By,this.updateRanges=[],this.gpuType=Ai,this.version=0,this._normalizationScale=e!==void 0?Ap(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)El.fromBufferAttribute(this,t),El.applyMatrix3(e),this.setXY(t,El.x,El.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qy(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yy(e,this.array)}}class nx extends Qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ix extends Qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class mt extends Qt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const l1=new Yr,Ho=new W,vf=new W;class Ao{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):l1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ho.subVectors(e,this.center);const t=Ho.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ho,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ho.copy(e.center).add(vf)),this.expandByPoint(Ho.copy(e.center).sub(vf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let u1=0;const ii=new _t,_f=new zt,Is=new W,qn=new Yr,Go=new Yr,nn=new W;class en extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=Ka(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zy(e)?ix:nx)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ve().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,i){return ii.makeTranslation(e,t,i),this.applyMatrix4(ii),this}scale(e,t,i){return ii.makeScale(e,t,i),this.applyMatrix4(ii),this}lookAt(e){return _f.lookAt(e),_f.updateMatrix(),this.applyMatrix4(_f.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];qn.setFromBufferAttribute(s),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ao);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const i=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Go.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(qn.min,Go.min),qn.expandByPoint(nn),nn.addVectors(qn.max,Go.max),qn.expandByPoint(nn)):(qn.expandByPoint(Go.min),qn.expandByPoint(Go.max))}qn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)nn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(nn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)nn.fromBufferAttribute(a,u),l&&(Is.fromBufferAttribute(e,u),nn.add(Is)),r=Math.max(r,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Qt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new W,l[C]=new W;const c=new W,d=new W,f=new W,p=new ke,v=new ke,y=new ke,_=new W,h=new W;function m(C,R,b){u[C]=u[R]=u[b]=1,c.fromBufferAttribute(i,C),d.fromBufferAttribute(i,R),f.fromBufferAttribute(i,b),p.fromBufferAttribute(s,C),v.fromBufferAttribute(s,R),y.fromBufferAttribute(s,b),d.sub(c),f.sub(c),v.sub(p),y.sub(p);const L=1/(v.x*y.y-y.x*v.y);isFinite(L)&&(_.copy(d).multiplyScalar(y.y).addScaledVector(f,-v.y).multiplyScalar(L),h.copy(f).multiplyScalar(v.x).addScaledVector(d,-y.x).multiplyScalar(L),a[C].add(_),a[R].add(_),a[b].add(_),l[C].add(h),l[R].add(h),l[b].add(h))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,R=M.length;C<R;++C){const b=M[C],L=b.start,N=b.count;for(let D=L,H=L+N;D<H;D+=3)m(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const S=new W,E=new W,w=new W,g=new W;function x(C){w.fromBufferAttribute(r,C),g.copy(w);const R=a[C];S.copy(R),S.sub(w.multiplyScalar(w.dot(R))).normalize(),E.crossVectors(g,R);const L=E.dot(l[C])<0?-1:1;o.setXYZW(C,S.x,S.y,S.z,L)}for(let C=0,R=i.count;C<R;++C)u[C]&&x(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new W,s=new W,o=new W,a=new W,l=new W,u=new W,c=new W,d=new W;if(e)for(let f=0,p=e.count;f<p;f+=3){const v=e.getX(f+0),y=e.getX(f+1),_=e.getX(f+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,_),c.subVectors(o,s),d.subVectors(r,s),c.cross(d),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,y),u.fromBufferAttribute(i,_),a.add(c),l.add(c),u.add(c),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(_,u.x,u.y,u.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),c.subVectors(o,s),d.subVectors(r,s),c.cross(d),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,d=a.normalized,f=new u.constructor(l.length*c);let p=0,v=0;for(let y=0,_=l.length;y<_;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*c;for(let h=0;h<c;h++)f[v++]=u[p++]}return new Qt(f,c,d)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new en,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,d=u.length;c<d;c++){const f=u[c],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let d=0,f=u.length;d<f;d++){const p=u[d];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],d=s[u];for(let f=0,p=d.length;f<p;f++)c.push(d[f].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const d=o[u];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xf=new W,c1=new W,f1=new Ve;class wr{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=xf.subVectors(i,t).cross(c1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(xf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||f1.getNormalMatrix(e),r=this.coplanarPoint(xf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let h1=0;class dr extends Ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=Ka(),this.name="",this.type="Material",this.blending=ga,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=z_,this.blendDst=H_,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=Fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dy,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jc,this.stencilZFail=Jc,this.stencilZPass=Jc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new wr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ji=new W,Sf=new W,wl=new W,Tl=new W;class rx{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Sf.copy(e).add(t).multiplyScalar(.5),wl.copy(t).sub(e).normalize(),Tl.copy(this.origin).sub(Sf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(wl),a=Tl.dot(this.direction),l=-Tl.dot(wl),u=Tl.lengthSq(),c=Math.abs(1-o*o);let d,f,p,v;if(c>0)if(d=o*l-a,f=o*a-l,v=s*c,d>=0)if(f>=-v)if(f<=v){const y=1/c;d*=y,f*=y,p=d*(d+o*f+2*a)+f*(o*d+f+2*l)+u}else f=s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+u;else f=-s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+u;else f<=-v?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+u):f<=v?(d=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+u):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+u);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Sf).addScaledVector(wl,f),p}intersectSphere(e,t){if(e.radius<0)return null;ji.subVectors(e.center,this.origin);const i=ji.dot(this.direction),r=ji.dot(ji)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),c>=0?(s=(e.min.y-f.y)*c,o=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,o=(e.min.y-f.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,d=e.x-o.x,f=e.y-o.y,p=e.z-o.z,v=t.x-o.x,y=t.y-o.y,_=t.z-o.z,h=i.x-o.x,m=i.y-o.y,M=i.z-o.z,S=Math.abs(l),E=Math.abs(u),w=Math.abs(c);let g,x,C,R,b,L,N,D,H,z,I,k;if(S>=E&&S>=w?(C=l,L=d,H=v,k=h,l>=0?(g=u,x=c,R=f,b=p,N=y,D=_,z=m,I=M):(g=c,x=u,R=p,b=f,N=_,D=y,z=M,I=m)):E>=w?(C=u,L=f,H=y,k=m,u>=0?(g=c,x=l,R=p,b=d,N=_,D=v,z=M,I=h):(g=l,x=c,R=d,b=p,N=v,D=_,z=h,I=M)):(C=c,L=p,H=_,k=M,c>=0?(g=l,x=u,R=d,b=f,N=v,D=y,z=h,I=m):(g=u,x=l,R=f,b=d,N=y,D=v,z=m,I=h)),C===0)return null;const F=g/C,V=x/C,Y=1/C,fe=R-F*L,Ue=b-V*L,J=N-F*H,ae=D-V*H,ge=z-F*k,Se=I-V*k,Me=ge*ae-Se*J,Be=fe*Se-Ue*ge,dt=J*Ue-ae*fe;if(r){if(Me<0||Be<0||dt<0)return null}else if((Me<0||Be<0||dt<0)&&(Me>0||Be>0||dt>0))return null;const ze=Me+Be+dt;if(ze===0)return null;const it=Y*(Me*L+Be*H+dt*k);return(ze>0?it<0:it>0)?null:this.at(it/ze,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Li extends dr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const w0=new _t,Jr=new rx,Al=new Ao,T0=new W,Rl=new W,bl=new W,Cl=new W,Mf=new W,Pl=new W,A0=new W,Ll=new W;class ft extends zt{constructor(e=new en,t=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Pl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],d=s[l];c!==0&&(Mf.fromBufferAttribute(d,e),o?Pl.addScaledVector(Mf,c):Pl.addScaledVector(Mf.sub(t),c))}t.add(Pl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Al.copy(i.boundingSphere),Al.applyMatrix4(s),Jr.copy(e.ray).recast(e.near),!(Al.containsPoint(Jr.origin)===!1&&(Jr.intersectSphere(Al,T0)===null||Jr.origin.distanceToSquared(T0)>(e.far-e.near)**2))&&(w0.copy(s).invert(),Jr.copy(e.ray).applyMatrix4(w0),!(i.boundingBox!==null&&Jr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Jr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,d=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,y=f.length;v<y;v++){const _=f[v],h=o[_.materialIndex],m=Math.max(_.start,p.start),M=Math.min(a.count,Math.min(_.start+_.count,p.start+p.count));for(let S=m,E=M;S<E;S+=3){const w=a.getX(S),g=a.getX(S+1),x=a.getX(S+2);r=Il(this,h,e,i,u,c,d,w,g,x),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const v=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let _=v,h=y;_<h;_+=3){const m=a.getX(_),M=a.getX(_+1),S=a.getX(_+2);r=Il(this,o,e,i,u,c,d,m,M,S),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,y=f.length;v<y;v++){const _=f[v],h=o[_.materialIndex],m=Math.max(_.start,p.start),M=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let S=m,E=M;S<E;S+=3){const w=S,g=S+1,x=S+2;r=Il(this,h,e,i,u,c,d,w,g,x),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const v=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let _=v,h=y;_<h;_+=3){const m=_,M=_+1,S=_+2;r=Il(this,o,e,i,u,c,d,m,M,S),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}}function d1(n,e,t,i,r,s,o,a){let l;if(e.side===Pn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===gs,a),l===null)return null;Ll.copy(a),Ll.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(Ll);return u<t.near||u>t.far?null:{distance:u,point:Ll.clone(),object:n}}function Il(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,Rl),n.getVertexPosition(l,bl),n.getVertexPosition(u,Cl);const c=d1(n,e,t,i,Rl,bl,Cl,A0);if(c){const d=new W;wi.getBarycoord(A0,Rl,bl,Cl,d),r&&(c.uv=wi.getInterpolatedAttribute(r,a,l,u,d,new ke)),s&&(c.uv1=wi.getInterpolatedAttribute(s,a,l,u,d,new ke)),o&&(c.normal=wi.getInterpolatedAttribute(o,a,l,u,d,new W),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const f={a,b:l,c:u,normal:new W,materialIndex:0};wi.getNormal(Rl,bl,Cl,f.normal),c.face=f,c.barycoord=d}return c}class sx extends xn{constructor(e=null,t=1,i=1,r,s,o,a,l,u=ln,c=ln,d,f){super(null,o,a,l,u,c,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class R0 extends Qt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ds=new _t,b0=new _t,Dl=[],C0=new Yr,p1=new _t,Vo=new ft,Wo=new Ao;class oo extends ft{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new R0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,p1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ds),C0.copy(e.boundingBox).applyMatrix4(Ds),this.boundingBox.union(C0)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ao),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ds),Wo.copy(e.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(Wo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Vo.geometry=this.geometry,Vo.material=this.material,Vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(i),e.ray.intersectsSphere(Wo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ds),b0.multiplyMatrices(i,Ds),Vo.matrixWorld=b0,Vo.raycast(e,Dl);for(let o=0,a=Dl.length;o<a;o++){const l=Dl[o];l.instanceId=s,l.object=this,t.push(l)}Dl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new R0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new sx(new Float32Array(r*this.count),r,this.count,yp,Ai));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const jr=new Ao,m1=new ke(.5,.5),Nl=new W;class Ha{constructor(e=new wr,t=new wr,i=new wr,r=new wr,s=new wr,o=new wr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ri,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],d=s[5],f=s[6],p=s[7],v=s[8],y=s[9],_=s[10],h=s[11],m=s[12],M=s[13],S=s[14],E=s[15];if(r[0].setComponents(u-o,p-c,h-v,E-m).normalize(),r[1].setComponents(u+o,p+c,h+v,E+m).normalize(),r[2].setComponents(u+a,p+d,h+y,E+M).normalize(),r[3].setComponents(u-a,p-d,h-y,E-M).normalize(),i)r[4].setComponents(l,f,_,S).normalize(),r[5].setComponents(u-l,p-f,h-_,E-S).normalize();else if(r[4].setComponents(u-l,p-f,h-_,E-S).normalize(),t===Ri)r[5].setComponents(u+l,p+f,h+_,E+S).normalize();else if(t===za)r[5].setComponents(l,f,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(jr)}intersectsSprite(e){jr.center.set(0,0,0);const t=m1.distanceTo(e.center);return jr.radius=.7071067811865476+t,jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(jr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Nl.x=r.normal.x>0?e.max.x:e.min.x,Nl.y=r.normal.y>0?e.max.y:e.min.y,Nl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Nl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const P0=new _t;class Pp{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];P0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ha),i[r].setFromProjectionMatrix(P0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ha),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new Pp().copy(this)}}class Lp extends dr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const L0=new _t,pd=new rx,Ul=new Ao,Fl=new W;class ox extends zt{constructor(e=new en,t=new Lp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ul.copy(i.boundingSphere),Ul.applyMatrix4(r),Ul.radius+=s,e.ray.intersectsSphere(Ul)===!1)return;L0.copy(r).invert(),pd.copy(e.ray).applyMatrix4(L0);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,d=i.attributes.position;if(u!==null){const f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=f,y=p;v<y;v++){const _=u.getX(v);Fl.fromBufferAttribute(d,_),I0(Fl,_,l,r,e,t,this)}}else{const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=f,y=p;v<y;v++)Fl.fromBufferAttribute(d,v),I0(Fl,v,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function I0(n,e,t,i,r,s,o){const a=pd.distanceSqToPoint(n);if(a<t){const l=new W;pd.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class ax extends xn{constructor(e=[],t=go,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class mc extends xn{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xo extends xn{constructor(e,t,i=Xi,r,s,o,a=ln,l=ln,u,c=Vr,d=1){if(c!==Vr&&c!==Lr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class lx extends xo{constructor(e,t=Xi,i=go,r,s,o=ln,a=ln,l,u=Vr){const c={width:e,height:e,depth:1},d=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ux extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ms extends en{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],d=[];let f=0,p=0;v("z","y","x",-1,-1,i,t,e,o,s,0),v("z","y","x",1,-1,i,t,-e,o,s,1),v("x","z","y",1,1,e,i,t,r,o,2),v("x","z","y",1,-1,e,i,-t,r,o,3),v("x","y","z",1,-1,e,t,i,r,s,4),v("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(d,2));function v(y,_,h,m,M,S,E,w,g,x,C){const R=S/g,b=E/x,L=S/2,N=E/2,D=w/2,H=g+1,z=x+1;let I=0,k=0;const F=new W;for(let V=0;V<z;V++){const Y=V*b-N;for(let fe=0;fe<H;fe++){const Ue=fe*R-L;F[y]=Ue*m,F[_]=Y*M,F[h]=D,u.push(F.x,F.y,F.z),F[y]=0,F[_]=0,F[h]=w>0?1:-1,c.push(F.x,F.y,F.z),d.push(fe/g),d.push(1-V/x),I+=1}}for(let V=0;V<x;V++)for(let Y=0;Y<g;Y++){const fe=f+Y+H*V,Ue=f+Y+H*(V+1),J=f+(Y+1)+H*(V+1),ae=f+(Y+1)+H*V;l.push(fe,Ue,ae),l.push(Ue,J,ae),k+=6}a.addGroup(p,k,C),p+=k,f+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class gc extends en{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new W,c=new ke;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const p=i+d/t*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[f]/e+1)/2,c.y=(o[f+1]/e+1)/2,l.push(c.x,c.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class vc extends en{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],d=[],f=[],p=[];let v=0;const y=[],_=i/2;let h=0;m(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(c),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(p,2));function m(){const S=new W,E=new W;let w=0;const g=(t-e)/i;for(let x=0;x<=s;x++){const C=[],R=x/s,b=R*(t-e)+e;for(let L=0;L<=r;L++){const N=L/r,D=N*l+a,H=Math.sin(D),z=Math.cos(D);E.x=b*H,E.y=-R*i+_,E.z=b*z,d.push(E.x,E.y,E.z),S.set(H,g,z).normalize(),f.push(S.x,S.y,S.z),p.push(N,1-R),C.push(v++)}y.push(C)}for(let x=0;x<r;x++)for(let C=0;C<s;C++){const R=y[C][x],b=y[C+1][x],L=y[C+1][x+1],N=y[C][x+1];(e>0||C!==0)&&(c.push(R,b,N),w+=3),(t>0||C!==s-1)&&(c.push(b,L,N),w+=3)}u.addGroup(h,w,0),h+=w}function M(S){const E=v,w=new ke,g=new W;let x=0;const C=S===!0?e:t,R=S===!0?1:-1;for(let L=1;L<=r;L++)d.push(0,_*R,0),f.push(0,R,0),p.push(.5,.5),v++;const b=v;for(let L=0;L<=r;L++){const D=L/r*l+a,H=Math.cos(D),z=Math.sin(D);g.x=C*z,g.y=_*R,g.z=C*H,d.push(g.x,g.y,g.z),f.push(0,R,0),w.x=H*.5+.5,w.y=z*.5*R+.5,p.push(w.x,w.y),v++}for(let L=0;L<r;L++){const N=E+L,D=b+L;S===!0?c.push(D,D+1,N):c.push(D+1,D,N),x+=3}u.addGroup(h,x,S===!0?1:2),h+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ip extends vc{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ip(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _c extends en{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),u(i),c(),this.setAttribute("position",new mt(s,3)),this.setAttribute("normal",new mt(s.slice(),3)),this.setAttribute("uv",new mt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const M=new W,S=new W,E=new W;for(let w=0;w<t.length;w+=3)p(t[w+0],M),p(t[w+1],S),p(t[w+2],E),l(M,S,E,m)}function l(m,M,S,E){const w=E+1,g=[];for(let x=0;x<=w;x++){g[x]=[];const C=m.clone().lerp(S,x/w),R=M.clone().lerp(S,x/w),b=w-x;for(let L=0;L<=b;L++)L===0&&x===w?g[x][L]=C:g[x][L]=C.clone().lerp(R,L/b)}for(let x=0;x<w;x++)for(let C=0;C<2*(w-x)-1;C++){const R=Math.floor(C/2);C%2===0?(f(g[x][R+1]),f(g[x+1][R]),f(g[x][R])):(f(g[x][R+1]),f(g[x+1][R+1]),f(g[x+1][R]))}}function u(m){const M=new W;for(let S=0;S<s.length;S+=3)M.x=s[S+0],M.y=s[S+1],M.z=s[S+2],M.normalize().multiplyScalar(m),s[S+0]=M.x,s[S+1]=M.y,s[S+2]=M.z}function c(){const m=new W;for(let M=0;M<s.length;M+=3){m.x=s[M+0],m.y=s[M+1],m.z=s[M+2];const S=_(m)/2/Math.PI+.5,E=h(m)/Math.PI+.5;o.push(S,1-E)}v(),d()}function d(){for(let m=0;m<o.length;m+=6){const M=o[m+0],S=o[m+2],E=o[m+4],w=Math.max(M,S,E),g=Math.min(M,S,E);w>.9&&g<.1&&(M<.2&&(o[m+0]+=1),S<.2&&(o[m+2]+=1),E<.2&&(o[m+4]+=1))}}function f(m){s.push(m.x,m.y,m.z)}function p(m,M){const S=m*3;M.x=e[S+0],M.y=e[S+1],M.z=e[S+2]}function v(){const m=new W,M=new W,S=new W,E=new W,w=new ke,g=new ke,x=new ke;for(let C=0,R=0;C<s.length;C+=9,R+=6){m.set(s[C+0],s[C+1],s[C+2]),M.set(s[C+3],s[C+4],s[C+5]),S.set(s[C+6],s[C+7],s[C+8]),w.set(o[R+0],o[R+1]),g.set(o[R+2],o[R+3]),x.set(o[R+4],o[R+5]),E.copy(m).add(M).add(S).divideScalar(3);const b=_(E);y(w,R+0,m,b),y(g,R+2,M,b),y(x,R+4,S,b)}}function y(m,M,S,E){E<0&&m.x===1&&(o[M]=m.x-1),S.x===0&&S.z===0&&(o[M]=E/2/Math.PI+.5)}function _(m){return Math.atan2(m.z,-m.x)}function h(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _c(e.vertices,e.indices,e.radius,e.detail)}}class Dp extends _c{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Dp(e.radius,e.detail)}}class Np extends _c{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Np(e.radius,e.detail)}}class Di extends en{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,d=e/a,f=t/l,p=[],v=[],y=[],_=[];for(let h=0;h<c;h++){const m=h*f-o;for(let M=0;M<u;M++){const S=M*d-s;v.push(S,-m,0),y.push(0,0,1),_.push(M/a),_.push(1-h/l)}}for(let h=0;h<l;h++)for(let m=0;m<a;m++){const M=m+u*h,S=m+u*(h+1),E=m+1+u*(h+1),w=m+1+u*h;p.push(M,S,w),p.push(S,E,w)}this.setIndex(p),this.setAttribute("position",new mt(v,3)),this.setAttribute("normal",new mt(y,3)),this.setAttribute("uv",new mt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.width,e.height,e.widthSegments,e.heightSegments)}}class Za extends en{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],d=new W,f=new W,p=[],v=[],y=[],_=[];for(let h=0;h<=i;h++){const m=[],M=h/i,S=o+M*a,E=e*Math.cos(S),w=Math.sqrt(e*e-E*E);let g=0;h===0&&o===0?g=.5/t:h===i&&l===Math.PI&&(g=-.5/t);for(let x=0;x<=t;x++){const C=x/t,R=r+C*s;d.x=-w*Math.cos(R),d.y=E,d.z=w*Math.sin(R),v.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),_.push(C+g,1-M),m.push(u++)}c.push(m)}for(let h=0;h<i;h++)for(let m=0;m<t;m++){const M=c[h][m+1],S=c[h][m],E=c[h+1][m],w=c[h+1][m+1];(h!==0||o>0)&&p.push(M,S,w),(h!==i-1||l<Math.PI)&&p.push(S,E,w)}this.setIndex(p),this.setAttribute("position",new mt(v,3)),this.setAttribute("normal",new mt(y,3)),this.setAttribute("uv",new mt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Za(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function So(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(D0(r))r.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(D0(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function wn(n){const e={};for(let t=0;t<n.length;t++){const i=So(n[t]);for(const r in i)e[r]=i[r]}return e}function D0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function g1(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function cx(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const Ga={clone:So,merge:wn};var v1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bn extends dr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v1,this.fragmentShader=_1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=So(e.uniforms),this.uniformsGroups=g1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new be().setHex(r.value);break;case"v2":this.uniforms[i].value=new ke().fromArray(r.value);break;case"v3":this.uniforms[i].value=new W().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ve().fromArray(r.value);break;case"m4":this.uniforms[i].value=new _t().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class fx extends Bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Fn extends dr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class x1 extends dr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new be(16777215),this.specular=new be(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=dc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class N0 extends dr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new be(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class S1 extends dr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=dc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class M1 extends dr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ly,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class y1 extends dr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class xc extends zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class hx extends xc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const yf=new _t,U0=new W,F0=new W;class dx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ha,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;U0.setFromMatrixPosition(e.matrixWorld),t.position.copy(U0),F0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(F0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){yf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(yf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===za||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(yf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ol=new W,kl=new To,Fi=new W;class px extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ol,kl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ol,kl,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ol,kl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ol,kl,Fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Sr=new W,O0=new ke,k0=new ke;class Kn extends px{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=dd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(jc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dd*2*Math.atan(Math.tan(jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z)}getViewSize(e,t){return this.getViewBounds(e,O0,k0),t.subVectors(k0,O0)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(jc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class E1 extends dx{constructor(){super(new Kn(90,1,.5,500)),this.isPointLightShadow=!0}}class w1 extends xc{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new E1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Up extends px{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class T1 extends dx{constructor(){super(new Up(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yu extends xc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new T1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ns=-90,Us=1;class md extends zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Kn(Ns,Us,e,t);r.layers=this.layers,this.add(r);const s=new Kn(Ns,Us,e,t);s.layers=this.layers,this.add(s);const o=new Kn(Ns,Us,e,t);o.layers=this.layers,this.add(o);const a=new Kn(Ns,Us,e,t);a.layers=this.layers,this.add(a);const l=new Kn(Ns,Us,e,t);l.layers=this.layers,this.add(l);const u=new Kn(Ns,Us,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===za)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(d,f,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class A1 extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class R1{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=b1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function b1(){this._document.hidden===!1&&this.reset()}function B0(n,e,t,i){const r=C1(i);switch(t){case Y_:return n*e;case yp:return n*e/r.components*r.byteLength;case Ep:return n*e/r.components*r.byteLength;case vs:return n*e*2/r.components*r.byteLength;case wp:return n*e*2/r.components*r.byteLength;case $_:return n*e*3/r.components*r.byteLength;case Gi:return n*e*4/r.components*r.byteLength;case Tp:return n*e*4/r.components*r.byteLength;case fu:case hu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case du:case pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kh:case zh:return Math.max(n,16)*Math.max(e,8)/4;case Oh:case Bh:return Math.max(n,8)*Math.max(e,8)/2;case Hh:case Gh:case Wh:case Xh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vh:case Gu:case qh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $h:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Kh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Qh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Jh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case jh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ed:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case td:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case nd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case id:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case rd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case sd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case od:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ad:case ld:case ud:return Math.ceil(n/4)*Math.ceil(e/4)*16;case cd:case fd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Vu:case hd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function C1(n){switch(n){case Zn:case V_:return{byteLength:1,components:1};case Ba:case W_:case Ln:return{byteLength:2,components:1};case Sp:case Mp:return{byteLength:2,components:4};case Xi:case xp:case Ai:return{byteLength:4,components:1};case X_:case q_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hp}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function mx(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function P1(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,d=u.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,u){const c=l.array,d=l.updateRanges;if(n.bindBuffer(u,a),d.length===0)n.bufferSubData(u,0,c);else{d.sort((p,v)=>p.start-v.start);let f=0;for(let p=1;p<d.length;p++){const v=d[f],y=d[p];y.start<=v.start+v.count+1?v.count=Math.max(v.count,y.start+y.count-v.start):(++f,d[f]=y)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){const y=d[p];n.bufferSubData(u,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var L1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I1=`#ifdef USE_ALPHAHASH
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
#endif`,D1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,k1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B1=`#ifdef USE_BATCHING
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
#endif`,z1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,H1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,W1=`#ifdef USE_IRIDESCENCE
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
#endif`,X1=`#ifdef USE_BUMPMAP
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
#endif`,q1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,J1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,j1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,eE=`#define PI 3.141592653589793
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
} // validated`,tE=`vec3 transformedNormal = objectNormal;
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
#endif`,nE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,oE="gl_FragColor = linearToOutputTexel( gl_FragColor );",aE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lE=`#ifdef USE_ENVMAP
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
#endif`,uE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cE=`#ifdef USE_ENVMAP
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
#endif`,fE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hE=`#ifdef USE_ENVMAP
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
#endif`,dE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vE=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_E=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,SE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ME=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,yE=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,EE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,TE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,AE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,RE=`PhysicalMaterial material;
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
#endif`,bE=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,CE=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,PE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,LE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,IE=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,DE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,NE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,OE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,BE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zE=`#if defined( USE_POINTS_UV )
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
#endif`,HE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,GE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,VE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,WE=`#if defined( USE_MORPHCOLORS )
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
#endif`,XE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qE=`#ifdef USE_MORPHTARGETS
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
#endif`,YE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$E=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,KE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ZE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,JE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jE=`#ifdef USE_NORMALMAP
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
#endif`,ew=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ow=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,aw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,dw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mw=`float getShadowMask() {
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
}`,gw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vw=`#ifdef USE_SKINNING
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
#endif`,_w=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xw=`#ifdef USE_SKINNING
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
#endif`,Sw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ew=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ww=`#ifdef USE_TRANSMISSION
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
#endif`,Tw=`#ifdef USE_TRANSMISSION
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
#endif`,Aw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Pw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lw=`uniform sampler2D t2D;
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
}`,Iw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dw=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fw=`#include <common>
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
}`,Ow=`#if DEPTH_PACKING == 3200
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
}`,kw=`#define DISTANCE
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
}`,Bw=`#define DISTANCE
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
}`,zw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gw=`uniform float scale;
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
}`,Vw=`uniform vec3 diffuse;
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
}`,Ww=`#include <common>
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
}`,Xw=`uniform vec3 diffuse;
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
}`,qw=`#define LAMBERT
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
}`,Yw=`#define LAMBERT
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
}`,$w=`#define MATCAP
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
}`,Kw=`#define MATCAP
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
}`,Zw=`#define NORMAL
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
}`,Qw=`#define NORMAL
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
}`,Jw=`#define PHONG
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
}`,jw=`#define PHONG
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
}`,eT=`#define STANDARD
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
}`,tT=`#define STANDARD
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
}`,nT=`#define TOON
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
}`,iT=`#define TOON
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
}`,rT=`uniform float size;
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
}`,sT=`uniform vec3 diffuse;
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
}`,oT=`#include <common>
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
}`,aT=`uniform vec3 color;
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
}`,lT=`uniform float rotation;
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
}`,uT=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:L1,alphahash_pars_fragment:I1,alphamap_fragment:D1,alphamap_pars_fragment:N1,alphatest_fragment:U1,alphatest_pars_fragment:F1,aomap_fragment:O1,aomap_pars_fragment:k1,batching_pars_vertex:B1,batching_vertex:z1,begin_vertex:H1,beginnormal_vertex:G1,bsdfs:V1,iridescence_fragment:W1,bumpmap_pars_fragment:X1,clipping_planes_fragment:q1,clipping_planes_pars_fragment:Y1,clipping_planes_pars_vertex:$1,clipping_planes_vertex:K1,color_fragment:Z1,color_pars_fragment:Q1,color_pars_vertex:J1,color_vertex:j1,common:eE,defaultnormal_vertex:tE,displacementmap_pars_vertex:nE,displacementmap_vertex:iE,emissivemap_fragment:rE,emissivemap_pars_fragment:sE,colorspace_fragment:oE,colorspace_pars_fragment:aE,envmap_fragment:lE,envmap_common_pars_fragment:uE,envmap_pars_fragment:cE,envmap_pars_vertex:fE,envmap_physical_pars_fragment:yE,envmap_vertex:hE,fog_vertex:dE,fog_pars_vertex:pE,fog_fragment:mE,fog_pars_fragment:gE,gradientmap_pars_fragment:vE,lightmap_pars_fragment:_E,lights_lambert_fragment:xE,lights_lambert_pars_fragment:SE,lights_pars_begin:ME,lights_toon_fragment:EE,lights_toon_pars_fragment:wE,lights_phong_fragment:TE,lights_phong_pars_fragment:AE,lights_physical_fragment:RE,lights_physical_pars_fragment:bE,lights_fragment_begin:CE,lights_fragment_maps:PE,lights_fragment_end:LE,lightprobes_pars_fragment:IE,logdepthbuf_fragment:DE,logdepthbuf_pars_fragment:NE,logdepthbuf_pars_vertex:UE,logdepthbuf_vertex:FE,map_fragment:OE,map_pars_fragment:kE,map_particle_fragment:BE,map_particle_pars_fragment:zE,metalnessmap_fragment:HE,metalnessmap_pars_fragment:GE,morphinstance_vertex:VE,morphcolor_vertex:WE,morphnormal_vertex:XE,morphtarget_pars_vertex:qE,morphtarget_vertex:YE,normal_fragment_begin:$E,normal_fragment_maps:KE,normal_pars_fragment:ZE,normal_pars_vertex:QE,normal_vertex:JE,normalmap_pars_fragment:jE,clearcoat_normal_fragment_begin:ew,clearcoat_normal_fragment_maps:tw,clearcoat_pars_fragment:nw,iridescence_pars_fragment:iw,opaque_fragment:rw,packing:sw,premultiplied_alpha_fragment:ow,project_vertex:aw,dithering_fragment:lw,dithering_pars_fragment:uw,roughnessmap_fragment:cw,roughnessmap_pars_fragment:fw,shadowmap_pars_fragment:hw,shadowmap_pars_vertex:dw,shadowmap_vertex:pw,shadowmask_pars_fragment:mw,skinbase_vertex:gw,skinning_pars_vertex:vw,skinning_vertex:_w,skinnormal_vertex:xw,specularmap_fragment:Sw,specularmap_pars_fragment:Mw,tonemapping_fragment:yw,tonemapping_pars_fragment:Ew,transmission_fragment:ww,transmission_pars_fragment:Tw,uv_pars_fragment:Aw,uv_pars_vertex:Rw,uv_vertex:bw,worldpos_vertex:Cw,background_vert:Pw,background_frag:Lw,backgroundCube_vert:Iw,backgroundCube_frag:Dw,cube_vert:Nw,cube_frag:Uw,depth_vert:Fw,depth_frag:Ow,distance_vert:kw,distance_frag:Bw,equirect_vert:zw,equirect_frag:Hw,linedashed_vert:Gw,linedashed_frag:Vw,meshbasic_vert:Ww,meshbasic_frag:Xw,meshlambert_vert:qw,meshlambert_frag:Yw,meshmatcap_vert:$w,meshmatcap_frag:Kw,meshnormal_vert:Zw,meshnormal_frag:Qw,meshphong_vert:Jw,meshphong_frag:jw,meshphysical_vert:eT,meshphysical_frag:tT,meshtoon_vert:nT,meshtoon_frag:iT,points_vert:rT,points_frag:sT,shadow_vert:oT,shadow_frag:aT,sprite_vert:lT,sprite_frag:uT},Re={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Bi={basic:{uniforms:wn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:wn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new be(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:wn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:wn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:wn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new be(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:wn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:wn([Re.points,Re.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:wn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:wn([Re.common,Re.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:wn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:wn([Re.sprite,Re.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:wn([Re.common,Re.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:wn([Re.lights,Re.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Bi.physical={uniforms:wn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const Bl={r:0,b:0,g:0},cT=new _t,gx=new Ve;gx.set(-1,0,0,0,1,0,0,0,1);function fT(n,e,t,i,r,s){const o=new be(0);let a=r===!0?0:1,l,u,c=null,d=0,f=null;function p(m){let M=m.isScene===!0?m.background:null;if(M&&M.isTexture){const S=m.backgroundBlurriness>0;M=e.get(M,S)}return M}function v(m){let M=!1;const S=p(m);S===null?_(o,a):S&&S.isColor&&(_(S,1),M=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(m,M){const S=p(M);S&&S.isCubeTexture?(u===void 0&&(u=new ft(new Ms(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:So(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(cT.makeRotationFromEuler(M.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(gx),u.material.toneMapped=tt.getTransfer(S.colorSpace)!==ct,(c!==S||d!==S.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,c=S,d=S.version,f=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ft(new Di(2,2),new Bn({name:"BackgroundMaterial",uniforms:So(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=tt.getTransfer(S.colorSpace)!==ct,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(c!==S||d!==S.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,c=S,d=S.version,f=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,M){m.getRGB(Bl,cx(n)),t.buffers.color.setClear(Bl.r,Bl.g,Bl.b,M,s)}function h(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,M=1){o.set(m),a=M,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,_(o,a)},render:v,addToRenderList:y,dispose:h}}function hT(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(b,L,N,D,H){let z=!1;const I=d(b,D,N,L);s!==I&&(s=I,u(s.object)),z=p(b,D,N,H),z&&v(b,D,N,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,S(b,L,N,D),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function u(b){return n.bindVertexArray(b)}function c(b){return n.deleteVertexArray(b)}function d(b,L,N,D){const H=D.wireframe===!0;let z=i[L.id];z===void 0&&(z={},i[L.id]=z);const I=b.isInstancedMesh===!0?b.id:0;let k=z[I];k===void 0&&(k={},z[I]=k);let F=k[N.id];F===void 0&&(F={},k[N.id]=F);let V=F[H];return V===void 0&&(V=f(l()),F[H]=V),V}function f(b){const L=[],N=[],D=[];for(let H=0;H<t;H++)L[H]=0,N[H]=0,D[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:D,object:b,attributes:{},index:null}}function p(b,L,N,D){const H=s.attributes,z=L.attributes;let I=0;const k=N.getAttributes();for(const F in k)if(k[F].location>=0){const Y=H[F];let fe=z[F];if(fe===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(fe=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(fe=b.instanceColor)),Y===void 0||Y.attribute!==fe||fe&&Y.data!==fe.data)return!0;I++}return s.attributesNum!==I||s.index!==D}function v(b,L,N,D){const H={},z=L.attributes;let I=0;const k=N.getAttributes();for(const F in k)if(k[F].location>=0){let Y=z[F];Y===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(Y=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(Y=b.instanceColor));const fe={};fe.attribute=Y,Y&&Y.data&&(fe.data=Y.data),H[F]=fe,I++}s.attributes=H,s.attributesNum=I,s.index=D}function y(){const b=s.newAttributes;for(let L=0,N=b.length;L<N;L++)b[L]=0}function _(b){h(b,0)}function h(b,L){const N=s.newAttributes,D=s.enabledAttributes,H=s.attributeDivisors;N[b]=1,D[b]===0&&(n.enableVertexAttribArray(b),D[b]=1),H[b]!==L&&(n.vertexAttribDivisor(b,L),H[b]=L)}function m(){const b=s.newAttributes,L=s.enabledAttributes;for(let N=0,D=L.length;N<D;N++)L[N]!==b[N]&&(n.disableVertexAttribArray(N),L[N]=0)}function M(b,L,N,D,H,z,I){I===!0?n.vertexAttribIPointer(b,L,N,H,z):n.vertexAttribPointer(b,L,N,D,H,z)}function S(b,L,N,D){y();const H=D.attributes,z=N.getAttributes(),I=L.defaultAttributeValues;for(const k in z){const F=z[k];if(F.location>=0){let V=H[k];if(V===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(V=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(V=b.instanceColor)),V!==void 0){const Y=V.normalized,fe=V.itemSize,Ue=e.get(V);if(Ue===void 0)continue;const J=Ue.buffer,ae=Ue.type,ge=Ue.bytesPerElement,Se=ae===n.INT||ae===n.UNSIGNED_INT||V.gpuType===xp;if(V.isInterleavedBufferAttribute){const Me=V.data,Be=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,dt=V.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let ze=0;ze<F.locationSize;ze++)h(F.location+ze,Me.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let ze=0;ze<F.locationSize;ze++)_(F.location+ze);n.bindBuffer(n.ARRAY_BUFFER,J);for(let ze=0;ze<F.locationSize;ze++)M(F.location+ze,fe/F.locationSize,ae,Y,Be*ge,(dt+fe/F.locationSize*ze)*ge,Se)}else{if(V.isInstancedBufferAttribute){for(let Me=0;Me<F.locationSize;Me++)h(F.location+Me,V.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Me=0;Me<F.locationSize;Me++)_(F.location+Me);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Me=0;Me<F.locationSize;Me++)M(F.location+Me,fe/F.locationSize,ae,Y,fe*ge,fe/F.locationSize*Me*ge,Se)}}else if(I!==void 0){const Y=I[k];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(F.location,Y);break;case 3:n.vertexAttrib3fv(F.location,Y);break;case 4:n.vertexAttrib4fv(F.location,Y);break;default:n.vertexAttrib1fv(F.location,Y)}}}}m()}function E(){C();for(const b in i){const L=i[b];for(const N in L){const D=L[N];for(const H in D){const z=D[H];for(const I in z)c(z[I].object),delete z[I];delete D[H]}}delete i[b]}}function w(b){if(i[b.id]===void 0)return;const L=i[b.id];for(const N in L){const D=L[N];for(const H in D){const z=D[H];for(const I in z)c(z[I].object),delete z[I];delete D[H]}}delete i[b.id]}function g(b){for(const L in i){const N=i[L];for(const D in N){const H=N[D];if(H[b.id]===void 0)continue;const z=H[b.id];for(const I in z)c(z[I].object),delete z[I];delete H[b.id]}}}function x(b){for(const L in i){const N=i[L],D=b.isInstancedMesh===!0?b.id:0,H=N[D];if(H!==void 0){for(const z in H){const I=H[z];for(const k in I)c(I[k].object),delete I[k];delete H[z]}delete N[D],Object.keys(N).length===0&&delete i[L]}}}function C(){R(),o=!0,s!==r&&(s=r,u(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:x,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:_,disableUnusedAttributes:m}}function dT(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let f=0;for(let p=0;p<c;p++)f+=u[p];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function pT(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(g){return!(g!==Gi&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){const x=g===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Zn&&g!==Ai&&!x&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(Ge("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:_,maxAttributes:h,maxVertexUniforms:m,maxVaryings:M,maxFragmentUniforms:S,maxSamples:E,samples:w}}function mT(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new wr,a=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||i!==0||r;return r=f,i=d.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=c(d,f,0)},this.setState=function(d,f,p){const v=d.clippingPlanes,y=d.clipIntersection,_=d.clipShadows,h=n.get(d);if(!r||v===null||v.length===0||s&&!_)s?c(null):u();else{const m=s?0:i,M=m*4;let S=h.clippingState||null;l.value=S,S=c(v,f,M,p);for(let E=0;E!==M;++E)S[E]=t[E];h.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(d,f,p,v){const y=d!==null?d.length:0;let _=null;if(y!==0){if(_=l.value,v!==!0||_===null){const h=p+y*4,m=f.matrixWorldInverse;a.getNormalMatrix(m),(_===null||_.length<h)&&(_=new Float32Array(h));for(let M=0,S=p;M!==y;++M,S+=4)o.copy(d[M]).applyMatrix4(m,a),o.normal.toArray(_,S),_[S+3]=o.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,_}}class Fp extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ax(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ms(5,5,5),s=new Bn({name:"CubemapFromEquirect",uniforms:So(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:cs});s.uniforms.tEquirect.value=t;const o=new ft(r,s),a=t.minFilter;return t.minFilter===Pr&&(t.minFilter=kn),new md(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const z0=256,gT=3,vT=20,vx=256,_x=16,_T=3,xT=new W,ST=new be;class Va{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new md(1,10,null),this._boxMesh=new ft(new Ms(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=xT}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,v=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(ST));const _=new md(i,r,c);return _.position.copy(a),_.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=v,e.background=y,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=V0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=G0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(z0,Xy(e))}_fromTexture(e,t){e.mapping===go||e.mapping===Oa?this._setSize(e.image.length===0?z0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=H0(e,!1,!1),i=Math.log2(e)-gT;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=H0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===go||e.mapping===Oa?(this._cubemapMaterial===null&&(this._cubemapMaterial=V0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=G0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=MT(),this._integrationMaterial=yT());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/_x);for(let o=0;o<=i;o++){const a=Va.lodToRoughness(o,i);if(o>i-_T)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(vx*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ET());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function H0(n,e,t){return new Fp(n,{minFilter:Pr,generateMipmaps:e,type:Ln,colorSpace:Wu,depthBuffer:t})}function Qa(n,e,t){return new Bn({name:n,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:Pn,blending:cs,depthTest:!1,depthWrite:!1})}function MT(){return Qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vx}u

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
	`)}function yT(){return Qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_x}},`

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
	`)}function ET(){return Qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vT}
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
	`)}function G0(){return Qa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function V0(){return Qa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function wT(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,p=!1){return f==null?null:p?o(f):s(f)}function s(f){if(f&&f.isTexture){const p=f.mapping;if(p===Kc||p===Zc)if(e.has(f)){const v=e.get(f).texture;return a(v,f.mapping)}else{const v=f.image;if(v&&v.height>0){const y=new Fp(v.height);return y.fromEquirectangularTexture(n,f),e.set(f,y),f.addEventListener("dispose",u),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,v=p===Kc||p===Zc,y=p===go||p===Oa;if(v||y){let _=t.get(f);const h=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==h)return i===null&&(i=new Va(n)),_=v?i.fromEquirectangular(f,_):i.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),_.texture;if(_!==void 0)return _.texture;{const m=f.image;return v&&m&&m.height>0||y&&m&&l(m)?(i===null&&(i=new Va(n)),_=v?i.fromEquirectangular(f):i.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),f.addEventListener("dispose",c),_.texture):null}}}return f}function a(f,p){return p===Kc?f.mapping=go:p===Zc&&(f.mapping=Oa),f}function l(f){let p=0;const v=6;for(let y=0;y<v;y++)f[y]!==void 0&&p++;return p===v}function u(f){const p=f.target;p.removeEventListener("dispose",u);const v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function c(f){const p=f.target;p.removeEventListener("dispose",c);const v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function TT(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&mu("WebGLRenderer: "+i+" extension not supported."),r}}}function AT(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(v=>delete r[v]);function a(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(const _ in v.attributes)e.remove(v.attributes[_]);v.removeEventListener("dispose",a),delete r[v.id],o.unregister(v);const y=s.get(v);y&&(e.remove(y),s.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function u(v,y){return r[y.id]!==void 0||(y.addEventListener("dispose",a),r[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function c(v){const y=v.attributes;for(const _ in y)e.update(y[_],n.ARRAY_BUFFER)}function d(v){const y=v.index,_=v.attributes.position;let h=0;if(_===void 0)return;const m=y!==null?y.array.length:_.array.length/3-1,M=_.count>=65535?ix:nx,S=new M(Math.ceil(m/3)*6,1),E=S.array;if(y!==null){const g=y.array;h=y.version;for(let x=0,C=0;x<m;x+=3){const R=g[x+0],b=g[x+1],L=g[x+2];E[C++]=R,E[C++]=b,E[C++]=b,E[C++]=L,E[C++]=L,E[C++]=R}}else{h=_.version;for(let g=0,x=0;g<m;g+=3){const C=g+0,R=g+1,b=g+2;E[x++]=C,E[x++]=R,E[x++]=R,E[x++]=b,E[x++]=b,E[x++]=C}}S.version=h;const w=s.get(v);w&&e.remove(w),s.set(v,S)}function f(v){const y=s.get(v);if(y){const _=v.index;_!==null&&y.version<_.version&&d(v)}else d(v);return s.get(v)}function p(){for(const v in r){const y=r[v].deref();y!==void 0&&l(y)}}return{get:u,update:c,getWireframeAttribute:f,dispose:p}}function RT(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*o),t.update(f,i,1)}function u(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,d*o,p),t.update(f,i,p))}function c(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,p);let y=0;for(let _=0;_<p;_++)y+=f[_];t.update(y,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function bT(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:lt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function CT(n,e,t){const i=new WeakMap,r=new Ut;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=c!==void 0?c.length:0;let f=i.get(a);if(f===void 0||f.count!==d){let R=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",R)};var p=R;f!==void 0&&f.texture.dispose();const v=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let S=0;v===!0&&(S=1),y===!0&&(S=2),_===!0&&(S=3);let E=a.attributes.position.count*S,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const g=new Float32Array(E*w*4*d),x=new j_(g,E,w,d);x.type=Ai,x.needsUpdate=!0;const C=S*4;for(let b=0;b<d;b++){const L=h[b],N=m[b],D=M[b],H=E*w*4*b;for(let z=0;z<L.count;z++){const I=z*C;v===!0&&(r.fromBufferAttribute(L,z),g[H+I+0]=r.x,g[H+I+1]=r.y,g[H+I+2]=r.z,g[H+I+3]=0),y===!0&&(r.fromBufferAttribute(N,z),g[H+I+4]=r.x,g[H+I+5]=r.y,g[H+I+6]=r.z,g[H+I+7]=0),_===!0&&(r.fromBufferAttribute(D,z),g[H+I+8]=r.x,g[H+I+9]=r.y,g[H+I+10]=r.z,g[H+I+11]=D.itemSize===4?r.w:1)}}f={count:d,texture:x,size:new ke(E,w)},i.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let v=0;for(let _=0;_<u.length;_++)v+=u[_];const y=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function PT(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,d=u.geometry,f=e.get(u,d);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const LT={[dp]:"LINEAR_TONE_MAPPING",[pp]:"REINHARD_TONE_MAPPING",[mp]:"CINEON_TONE_MAPPING",[pc]:"ACES_FILMIC_TONE_MAPPING",[vp]:"AGX_TONE_MAPPING",[_p]:"NEUTRAL_TONE_MAPPING",[gp]:"CUSTOM_TONE_MAPPING"};function IT(n,e,t,i,r,s){const o=new In(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new en;c.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new mt([0,2,0,0,2,0],2));const d=new fx({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ft(c,d),p=new Up(-1,1,1,-1,0,1);let v=null,y=null,_=!1,h,m=null,M=[],S=!1;this.setSize=function(E,w){o.setSize(E,w),a!==null&&a.setSize(E,w),l!==null&&l.setSize(E,w);for(let g=0;g<M.length;g++){const x=M[g];x.setSize&&x.setSize(E,w)}},this.setEffects=function(E){M=E,S=M.length>0&&M[0].isRenderPass===!0;const w=o.width,g=o.height;M.length>0&&a===null&&(a=new In(w,g,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new In(w,g,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));const x=r===!0&&M.some(C=>C.needsDepthTexture===!0);x!==(o.depthTexture!==null)&&(x===!0&&u===null&&(u=new xo(w,g),s===!0&&(u.format=Lr,u.type=vo)),o.dispose(),o.depthTexture=x?u:null,o.resolveDepthBuffer=x,o.storeMultisampledDepthBuffer=x);for(let C=0;C<M.length;C++){const R=M[C];R.setSize&&R.setSize(w,g),x&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(u)}},this.begin=function(E,w){if(_||E.toneMapping===or&&M.length===0)return!1;if(m=w,w!==null){const g=w.width,x=w.height;(o.width!==g||o.height!==x)&&this.setSize(g,x)}return S===!1&&E.setRenderTarget(o),h=E.toneMapping,E.toneMapping=or,!0},this.hasRenderPass=function(){return S},this.end=function(E,w){E.toneMapping=h,_=!0;let g=o,x=a;for(let C=0;C<M.length;C++){const R=M[C];R.enabled!==!1&&(R.render(E,x,g,w),R.needsSwap!==!1&&(g=x,x=x===a?l:a))}if(v!==E.outputColorSpace||y!==E.toneMapping){v=E.outputColorSpace,y=E.toneMapping,d.defines={},tt.getTransfer(v)===ct&&(d.defines.SRGB_TRANSFER="");const C=LT[y];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,E.setRenderTarget(m),E.render(f,p),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}const xx=new xn,Sx=new xo(1,1),Mx=new lx(1),yx=new j_,Ex=new jy,wx=new ax,W0=[],X0=[],q0=new Float32Array(16),Y0=new Float32Array(9),$0=new Float32Array(4);function Ro(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=W0[r];if(s===void 0&&(s=new Float32Array(r),W0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Sc(n,e){let t=X0[e];t===void 0&&(t=new Int32Array(e),X0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function DT(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function NT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function UT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function FT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function OT(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,i))return;$0.set(i),n.uniformMatrix2fv(this.addr,!1,$0),jt(t,i)}}function kT(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,i))return;Y0.set(i),n.uniformMatrix3fv(this.addr,!1,Y0),jt(t,i)}}function BT(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,i))return;q0.set(i),n.uniformMatrix4fv(this.addr,!1,q0),jt(t,i)}}function zT(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function HT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function GT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function VT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function WT(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function XT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function qT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function YT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function Mc(n){return n.version===0&&(n.compareFunction=Q_,n.needsUpdate=!0),n}function $T(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Mc(Sx):s=xx,t.setTexture2D(e||s,r)}function KT(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ex,r)}function ZT(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Mc(Mx):s=wx,t.setTextureCube(e||s,r)}function QT(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||yx,r)}function JT(n){switch(n){case 5126:return DT;case 35664:return NT;case 35665:return UT;case 35666:return FT;case 35674:return OT;case 35675:return kT;case 35676:return BT;case 5124:case 35670:return zT;case 35667:case 35671:return HT;case 35668:case 35672:return GT;case 35669:case 35673:return VT;case 5125:return WT;case 36294:return XT;case 36295:return qT;case 36296:return YT;case 35678:case 36198:case 36298:case 36306:case 35682:return $T;case 35679:case 36299:case 36307:return KT;case 35680:case 36300:case 36308:case 36293:return ZT;case 36289:case 36303:case 36311:case 36292:return QT}}function jT(n,e){n.uniform1fv(this.addr,e)}function eA(n,e){const t=Ro(e,this.size,2);n.uniform2fv(this.addr,t)}function tA(n,e){const t=Ro(e,this.size,3);n.uniform3fv(this.addr,t)}function nA(n,e){const t=Ro(e,this.size,4);n.uniform4fv(this.addr,t)}function iA(n,e){const t=Ro(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function rA(n,e){const t=Ro(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function sA(n,e){const t=Ro(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function oA(n,e){n.uniform1iv(this.addr,e)}function aA(n,e){n.uniform2iv(this.addr,e)}function lA(n,e){n.uniform3iv(this.addr,e)}function uA(n,e){n.uniform4iv(this.addr,e)}function cA(n,e){n.uniform1uiv(this.addr,e)}function fA(n,e){n.uniform2uiv(this.addr,e)}function hA(n,e){n.uniform3uiv(this.addr,e)}function dA(n,e){n.uniform4uiv(this.addr,e)}function pA(n,e,t){const i=this.cache,r=e.length,s=Sc(t,r);Jt(i,s)||(n.uniform1iv(this.addr,s),jt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Mc(Sx):o=xx;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function mA(n,e,t){const i=this.cache,r=e.length,s=Sc(t,r);Jt(i,s)||(n.uniform1iv(this.addr,s),jt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Ex,s[o])}function gA(n,e,t){const i=this.cache,r=e.length,s=Sc(t,r);Jt(i,s)||(n.uniform1iv(this.addr,s),jt(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Mc(Mx):o=wx;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function vA(n,e,t){const i=this.cache,r=e.length,s=Sc(t,r);Jt(i,s)||(n.uniform1iv(this.addr,s),jt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||yx,s[o])}function _A(n){switch(n){case 5126:return jT;case 35664:return eA;case 35665:return tA;case 35666:return nA;case 35674:return iA;case 35675:return rA;case 35676:return sA;case 5124:case 35670:return oA;case 35667:case 35671:return aA;case 35668:case 35672:return lA;case 35669:case 35673:return uA;case 5125:return cA;case 36294:return fA;case 36295:return hA;case 36296:return dA;case 35678:case 36198:case 36298:case 36306:case 35682:return pA;case 35679:case 36299:case 36307:return mA;case 35680:case 36300:case 36308:case 36293:return gA;case 36289:case 36303:case 36311:case 36292:return vA}}class xA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=JT(t.type)}}class SA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_A(t.type)}}class MA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Ef=/(\w+)(\])?(\[|\.)?/g;function K0(n,e){n.seq.push(e),n.map[e.id]=e}function yA(n,e,t){const i=n.name,r=i.length;for(Ef.lastIndex=0;;){const s=Ef.exec(i),o=Ef.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){K0(t,u===void 0?new xA(a,n,e):new SA(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new MA(a),K0(t,d)),t=d}}}class gu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);yA(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Z0(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const EA=37297;let wA=0;function TA(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Q0=new Ve;function AA(n){tt._getMatrix(Q0,tt.workingColorSpace,n);const e=`mat3( ${Q0.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case Xu:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function J0(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+TA(n.getShaderSource(e),a)}else return s}function RA(n,e){const t=AA(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const bA={[dp]:"Linear",[pp]:"Reinhard",[mp]:"Cineon",[pc]:"ACESFilmic",[vp]:"AgX",[_p]:"Neutral",[gp]:"Custom"};function CA(n,e){const t=bA[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const zl=new W;function PA(){tt.getLuminanceCoefficients(zl);const n=zl.x.toFixed(4),e=zl.y.toFixed(4),t=zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function LA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function IA(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function DA(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function na(n){return n!==""}function j0(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function eg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const NA=/^[ \t]*#include +<([\w\d./]+)>/gm;function gd(n){return n.replace(NA,UA)}function UA(n,e){const t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gd(t)}const FA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tg(n){return n.replace(FA,OA)}function OA(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ng(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const kA={[cu]:"SHADOWMAP_TYPE_PCF",[ta]:"SHADOWMAP_TYPE_VSM"};function BA(n){return kA[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const zA={[Oa]:"ENVMAP_MODE_REFRACTION"};function HA(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":zA[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const GA={[dc]:"ENVMAP_BLENDING_MULTIPLY",[by]:"ENVMAP_BLENDING_MIX",[Cy]:"ENVMAP_BLENDING_ADD"};function VA(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":GA[n.combine]||"ENVMAP_BLENDING_NONE"}function WA(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=BA(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=HA(t),d=VA(t),f=LA(t),p=IA(s),v=r.createProgram();let y,_,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(na).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(na).join(`
`),_.length>0&&(_+=`
`)):(y=[ng(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),_=[ng(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==or?"#define TONE_MAPPING":"",t.toneMapping!==or?Ke.tonemapping_pars_fragment:"",t.toneMapping!==or?CA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,RA("linearToOutputTexel",t.outputColorSpace),PA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(na).join(`
`)),o=gd(o),o=j0(o,t),o=eg(o,t),a=gd(a),a=j0(a,t),a=eg(a,t),o=tg(o),a=tg(a),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",t.glslVersion===c0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===c0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const m=h+y+o,M=h+_+a,S=Z0(r,r.VERTEX_SHADER,m),E=Z0(r,r.FRAGMENT_SHADER,M);r.attachShader(v,S),r.attachShader(v,E),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function w(R){if(n.debug.checkShaderErrors){const b=r.getProgramInfoLog(v)||"",L=r.getShaderInfoLog(S)||"",N=r.getShaderInfoLog(E)||"",D=b.trim(),H=L.trim(),z=N.trim();let I=!0,k=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,S,E);else{const F=J0(r,S,"vertex"),V=J0(r,E,"fragment");lt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+F+`
`+V)}else D!==""?Ge("WebGLProgram: Program Info Log:",D):(H===""||z==="")&&(k=!1);k&&(R.diagnostics={runnable:I,programLog:D,vertexShader:{log:H,prefix:y},fragmentShader:{log:z,prefix:_}})}r.deleteShader(S),r.deleteShader(E),g=new gu(r,v),x=DA(r,v)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let x;this.getAttributes=function(){return x===void 0&&w(this),x};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(v,EA)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wA++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=E,this}let XA=0;class qA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new YA(e),t.set(e,i)),i}}class YA{constructor(e){this.id=XA++,this.code=e,this.usedTimes=0}}function $A(n){return n===vs||n===Gu||n===Vu}function KA(n,e,t,i,r,s){const o=new ex,a=new qA,l=new Set,u=[],c=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,x,C,R,b,L){const N=R.fog,D=b.geometry,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,I=e.get(g.envMap||H,z),k=f[g.type];let F=i.precision;g.precision!==null&&(F=i.getMaxPrecision(g.precision),F!==g.precision&&Ge("WebGLProgram.getParameters:",g.precision,"not supported, using",F,"instead."));const V=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Y=V!==void 0?V.length:0;let fe=0;D.morphAttributes.position!==void 0&&(fe=1),D.morphAttributes.normal!==void 0&&(fe=2),D.morphAttributes.color!==void 0&&(fe=3);let Ue,J,ae,ge;if(k){const pe=Bi[k];Ue=pe.vertexShader,J=pe.fragmentShader}else{Ue=g.vertexShader,J=g.fragmentShader;const pe=a.getVertexShaderStage(g),$e=a.getFragmentShaderStage(g);a.update(g,pe,$e),ae=pe.id,ge=$e.id}const Se=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),Be=b.isInstancedMesh===!0,dt=b.isBatchedMesh===!0,ze=!!g.map,it=!!g.matcap,Ye=!!I,We=Ye&&I.isPMREMTexture===!0,wt=!!g.aoMap,Tt=!!g.lightMap,qe=!!g.bumpMap&&g.wireframe===!1,ut=!!g.normalMap,Ht=!!g.displacementMap,xt=!!g.emissiveMap,gt=!!g.metalnessMap,ot=!!g.roughnessMap,Yt=g.anisotropy>0,G=g.clearcoat>0,le=g.diffuseRoughness>0,ue=g.dispersion>0,Ae=g.retroreflectivity>0,re=g.iridescence>0,He=g.sheen>0,ye=g.transmission>0,Fe=Yt&&!!g.anisotropyMap,P=G&&!!g.clearcoatMap,T=G&&!!g.clearcoatNormalMap,q=G&&!!g.clearcoatRoughnessMap,oe=le&&!!g.diffuseRoughnessMap,ie=re&&!!g.iridescenceMap,ve=re&&!!g.iridescenceThicknessMap,_e=He&&!!g.sheenColorMap,ee=He&&!!g.sheenRoughnessMap,ne=!!g.specularMap,de=!!g.specularColorMap,U=!!g.specularIntensityMap,te=ye&&!!g.transmissionMap,j=ye&&!!g.thicknessMap,xe=!!g.gradientMap,me=!!g.alphaMap,O=g.alphaTest>0,Z=!!g.alphaHash,se=!!g.extensions;let X=or;g.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(X=n.toneMapping);const ce=We?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Le={shaderID:k,shaderType:g.type,shaderName:g.name,vertexShader:Ue,fragmentShader:J,defines:g.defines,customVertexShaderID:ae,customFragmentShaderID:ge,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:F,batching:dt,batchingColor:dt&&b._colorsTexture!==null,instancing:Be,instancingColor:Be&&b.instanceColor!==null,instancingMorph:Be&&b.morphTexture!==null,outputColorSpace:Se===null?n.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ze,matcap:it,envMap:Ye,envMapMode:Ye&&I.mapping,envMapPMREM:We,envMapMaxLod:We?ce.length-1:null,envMapSize:We?ce[0].width:null,aoMap:wt,lightMap:Tt,bumpMap:qe,normalMap:ut,displacementMap:Ht,emissiveMap:xt,normalMapObjectSpace:ut&&g.normalMapType===Iy,normalMapTangentSpace:ut&&g.normalMapType===_o,packedNormalMap:ut&&g.normalMapType===_o&&$A(g.normalMap.format),metalnessMap:gt,roughnessMap:ot,anisotropy:Yt,anisotropyMap:Fe,clearcoat:G,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:le,diffuseRoughnessMap:oe,dispersion:ue,retroreflection:Ae,iridescence:re,iridescenceMap:ie,iridescenceThicknessMap:ve,sheen:He,sheenColorMap:_e,sheenRoughnessMap:ee,specularMap:ne,specularColorMap:de,specularIntensityMap:U,transmission:ye,transmissionMap:te,thicknessMap:j,gradientMap:xe,opaque:g.transparent===!1&&g.blending===ga&&g.alphaToCoverage===!1,alphaMap:me,alphaTest:O,alphaHash:Z,combine:g.combine,mapUv:ze&&p(g.map.channel),aoMapUv:wt&&p(g.aoMap.channel),lightMapUv:Tt&&p(g.lightMap.channel),bumpMapUv:qe&&p(g.bumpMap.channel),normalMapUv:ut&&p(g.normalMap.channel),displacementMapUv:Ht&&p(g.displacementMap.channel),emissiveMapUv:xt&&p(g.emissiveMap.channel),metalnessMapUv:gt&&p(g.metalnessMap.channel),roughnessMapUv:ot&&p(g.roughnessMap.channel),anisotropyMapUv:Fe&&p(g.anisotropyMap.channel),clearcoatMapUv:P&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:ee&&p(g.sheenRoughnessMap.channel),specularMapUv:ne&&p(g.specularMap.channel),specularColorMapUv:de&&p(g.specularColorMap.channel),specularIntensityMapUv:U&&p(g.specularIntensityMap.channel),transmissionMapUv:te&&p(g.transmissionMap.channel),thicknessMapUv:j&&p(g.thicknessMap.channel),alphaMapUv:me&&p(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ut||Yt),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!D.attributes.uv&&(ze||me),fog:!!N,useFog:g.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&ut===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:fe,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:L.filter(pe=>pe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:X,decodeVideoTexture:ze&&g.map.isVideoTexture===!0&&tt.getTransfer(g.map.colorSpace)===ct,decodeVideoTextureEmissive:xt&&g.emissiveMap.isVideoTexture===!0&&tt.getTransfer(g.emissiveMap.colorSpace)===ct,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Hi,flipSided:g.side===Pn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:se&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&g.extensions.multiDraw===!0||dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function y(g){const x=[];if(g.shaderID?x.push(g.shaderID):(x.push(g.customVertexShaderID),x.push(g.customFragmentShaderID)),g.defines!==void 0)for(const C in g.defines)x.push(C),x.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(_(x,g),h(x,g),x.push(n.outputColorSpace)),x.push(g.customProgramCacheKey),x.join()}function _(g,x){g.push(x.precision),g.push(x.outputColorSpace),g.push(x.envMapMode),g.push(x.envMapPMREM),g.push(x.envMapMaxLod),g.push(x.envMapSize),g.push(x.mapUv),g.push(x.alphaMapUv),g.push(x.lightMapUv),g.push(x.aoMapUv),g.push(x.bumpMapUv),g.push(x.normalMapUv),g.push(x.displacementMapUv),g.push(x.emissiveMapUv),g.push(x.metalnessMapUv),g.push(x.roughnessMapUv),g.push(x.anisotropyMapUv),g.push(x.clearcoatMapUv),g.push(x.clearcoatNormalMapUv),g.push(x.clearcoatRoughnessMapUv),g.push(x.diffuseRoughnessMapUv),g.push(x.iridescenceMapUv),g.push(x.iridescenceThicknessMapUv),g.push(x.sheenColorMapUv),g.push(x.sheenRoughnessMapUv),g.push(x.specularMapUv),g.push(x.specularColorMapUv),g.push(x.specularIntensityMapUv),g.push(x.transmissionMapUv),g.push(x.thicknessMapUv),g.push(x.combine),g.push(x.fogExp2),g.push(x.sizeAttenuation),g.push(x.morphTargetsCount),g.push(x.numSunLights),g.push(x.numDirLights),g.push(x.numPointLights),g.push(x.numSpotLights),g.push(x.numSpotLightMaps),g.push(x.numHemiLights),g.push(x.numRectAreaLights),g.push(x.numSunLightShadows),g.push(x.numDirLightShadows),g.push(x.numPointLightShadows),g.push(x.numSpotLightShadows),g.push(x.numSpotLightShadowsWithMaps),g.push(x.numLightProbes),g.push(x.numLightProbeGrids),g.push(x.shadowMapType),g.push(x.toneMapping),g.push(x.numClippingPlanes),g.push(x.numClipIntersection),g.push(x.depthPacking)}function h(g,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.retroreflection&&o.enable(24),x.diffuseRoughness&&o.enable(25),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),x.packedNormalMap&&o.enable(22),x.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),x.numLightProbeGrids>0&&o.enable(22),x.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function m(g){const x=f[g.type];let C;if(x){const R=Bi[x];C=Ga.clone(R.uniforms)}else C=g.uniforms;return C}function M(g,x){let C=c.get(x);return C!==void 0?++C.usedTimes:(C=new WA(n,x,g,r),u.push(C),c.set(x,C)),C}function S(g){if(--g.usedTimes===0){const x=u.indexOf(g);u[x]=u[u.length-1],u.pop(),c.delete(g.cacheKey),g.destroy()}}function E(g){a.remove(g)}function w(){a.dispose()}return{getParameters:v,getProgramCacheKey:y,getUniforms:m,acquireProgram:M,releaseProgram:S,releaseShaderCache:E,programs:u,dispose:w}}function ZA(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function QA(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ig(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function rg(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,v,y,_,h){let m=n[e];return m===void 0?(m={id:f.id,object:f,geometry:p,material:v,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:_,group:h},n[e]=m):(m.id=f.id,m.object=f,m.geometry=p,m.material=v,m.materialVariant=o(f),m.groupOrder=y,m.renderOrder=f.renderOrder,m.z=_,m.group=h),e++,m}function l(f,p,v,y,_,h,m){m.reversedDepth===!0&&(_=-_);const M=a(f,p,v,y,_,h);v.transmission>0?i.push(M):v.transparent===!0?r.push(M):t.push(M)}function u(f,p,v,y,_,h){const m=a(f,p,v,y,_,h);v.transmission>0?i.unshift(m):v.transparent===!0?r.unshift(m):t.unshift(m)}function c(f,p){t.length>1&&t.sort(f||QA),i.length>1&&i.sort(p||ig),r.length>1&&r.sort(p||ig)}function d(){for(let f=e,p=n.length;f<p;f++){const v=n[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:d,sort:c}}function JA(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new rg,n.set(i,[o])):r>=s.length?(o=new rg,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function jA(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new be};break;case"SpotLight":t={position:new W,direction:new W,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function e2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let t2=0;function n2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function i2(n){const e=new jA,t=e2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new W);const r=new W,s=new _t,o=new _t;function a(u){let c=0,d=0,f=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let p=0,v=0,y=0,_=0,h=0,m=0,M=0,S=0,E=0,w=0,g=0,x=0,C=0,R=0;u.sort(n2);for(let L=0,N=u.length;L<N;L++){const D=u[L],H=D.color,z=D.intensity,I=D.distance;let k=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===vs?k=D.shadow.map.texture:k=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)c+=H.r*z,d+=H.g*z,f+=H.b*z;else if(D.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(D.sh.coefficients[F],z);R++}else if(D.isSunLight){const F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const V=D.shadow,Y=t.get(D);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[v]=Y,i.sunShadowMap[v]=k;const fe=V.getViewportCount();for(let Ue=0;Ue<fe;Ue++)i.sunShadowMatrix[y+Ue]=V.getMatrix(Ue),i.sunShadowCascade[y+Ue]=V._cascadeData[Ue];y+=fe,v++}i.sun[p]=F,p++}else if(D.isDirectionalLight){const F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const V=D.shadow,Y=t.get(D);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,i.directionalShadow[_]=Y,i.directionalShadowMap[_]=k,i.directionalShadowMatrix[_]=D.shadow.matrix,E++}i.directional[_]=F,_++}else if(D.isSpotLight){const F=e.get(D);F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(H).multiplyScalar(z),F.distance=I,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,i.spot[m]=F;const V=D.shadow;if(D.map&&(i.spotLightMap[x]=D.map,x++,V.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[m]=V.matrix,D.castShadow){const Y=t.get(D);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,i.spotShadow[m]=Y,i.spotShadowMap[m]=k,g++}m++}else if(D.isRectAreaLight){const F=e.get(D);F.color.copy(H).multiplyScalar(z),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),i.rectArea[M]=F,M++}else if(D.isPointLight){const F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){const V=D.shadow,Y=t.get(D);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,Y.shadowCameraNear=V.camera.near,Y.shadowCameraFar=V.camera.far,i.pointShadow[h]=Y,i.pointShadowMap[h]=k,i.pointShadowMatrix[h]=D.shadow.matrix,w++}i.point[h]=F,h++}else if(D.isHemisphereLight){const F=e.get(D);F.skyColor.copy(D.color).multiplyScalar(z),F.groundColor.copy(D.groundColor).multiplyScalar(z),i.hemi[S]=F,S++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=f;const b=i.hash;(b.sunLength!==p||b.directionalLength!==_||b.pointLength!==h||b.spotLength!==m||b.rectAreaLength!==M||b.hemiLength!==S||b.numSunShadows!==v||b.numDirectionalShadows!==E||b.numPointShadows!==w||b.numSpotShadows!==g||b.numSpotMaps!==x||b.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=_,i.spot.length=m,i.rectArea.length=M,i.point.length=h,i.hemi.length=S,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+x-C,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,b.sunLength=p,b.directionalLength=_,b.pointLength=h,b.spotLength=m,b.rectAreaLength=M,b.hemiLength=S,b.numSunShadows=v,b.numDirectionalShadows=E,b.numPointShadows=w,b.numSpotShadows=g,b.numSpotMaps=x,b.numLightProbes=R,i.version=t2++)}function l(u,c){let d=0,f=0,p=0,v=0,y=0,_=0;const h=c.matrixWorldInverse;for(let m=0,M=u.length;m<M;m++){const S=u[m];if(S.isSunLight){const E=i.sun[d];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(h),d++}else if(S.isDirectionalLight){const E=i.directional[f];E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(h),f++}else if(S.isSpotLight){const E=i.spot[v];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(h),E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(h),v++}else if(S.isRectAreaLight){const E=i.rectArea[y];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(h),o.identity(),s.copy(S.matrixWorld),s.premultiply(h),o.extractRotation(s),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(S.isPointLight){const E=i.point[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(h),p++}else if(S.isHemisphereLight){const E=i.hemi[_];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(h),_++}}}return{setup:a,setupView:l,state:i}}function sg(n){const e=new i2(n),t=[],i=[],r=[];function s(d){c.camera=d,t.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function u(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function r2(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new sg(n),e.set(r,[a])):s>=o.length?(a=new sg(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const s2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o2=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,a2=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],l2=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],og=new _t,Xo=new W,wf=new W;function u2(n,e,t){let i=new Ha;const r=new ke,s=new ke,o=new Ut,a=new M1,l=new y1,u={},c=t.maxTextureSize,d={[gs]:Pn,[Pn]:gs,[Hi]:Hi},f=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:s2,fragmentShader:o2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const v=new en;v.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new ft(v,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cu;let h=this.type;this.render=function(w,g,x){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||w.length===0)return;this.type===B_&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cu);const C=n.getRenderTarget(),R=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),L=n.state;L.setBlending(cs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const N=h!==this.type;N&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(H=>H.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,H=w.length;D<H;D++){const z=w[D],I=z.shadow;if(I===void 0){Ge("WebGLShadowMap:",z,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);const k=I.getFrameExtents();r.multiply(k),s.copy(I.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/k.x),r.x=s.x*k.x,I.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/k.y),r.y=s.y*k.y,I.mapSize.y=s.y));const F=n.state.buffers.depth.getReversed();if(I.camera._reversedDepth=F,I.map===null||N===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===ta){if(z.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new In(r.x,r.y,{format:vs,type:Ln,minFilter:kn,magFilter:kn,generateMipmaps:!1}),I.map.texture.name=z.name+".shadowMap",I.map.depthTexture=new xo(r.x,r.y,Ai),I.map.depthTexture.name=z.name+".shadowMapDepth",I.map.depthTexture.format=Vr,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=ln,I.map.depthTexture.magFilter=ln}else z.isPointLight?(I.map=new Fp(r.x),I.map.depthTexture=new lx(r.x,Xi)):(I.map=new In(r.x,r.y),I.map.depthTexture=new xo(r.x,r.y,Xi)),I.map.depthTexture.name=z.name+".shadowMap",I.map.depthTexture.format=Vr,this.type===cu?(I.map.depthTexture.compareFunction=F?Z_:K_,I.map.depthTexture.minFilter=kn,I.map.depthTexture.magFilter=kn):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=ln,I.map.depthTexture.magFilter=ln);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==r.x||I.map.height!==r.y)&&I.map.setSize(r.x,r.y);const V=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();z.isPointLight!==!0&&I.updateMatrices(z,x);const Y=I.camera.layers.mask&4294967294?I.camera.layers:x.layers;for(let fe=0;fe<V;fe++){const Ue=I.getCamera(fe);if(z.isPointLight){const J=I.camera,ae=I.matrix,ge=z.distance||J.far;ge!==J.far&&(J.far=ge,J.updateProjectionMatrix()),Xo.setFromMatrixPosition(z.matrixWorld),J.position.copy(Xo),wf.copy(J.position),wf.add(a2[fe]),J.up.copy(l2[fe]),J.lookAt(wf),J.updateMatrixWorld(),ae.makeTranslation(-Xo.x,-Xo.y,-Xo.z),og.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),I._frustum.setFromProjectionMatrix(og,J.coordinateSystem,J.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)n.setRenderTarget(I.map,fe),n.clear();else{fe===0&&(n.setRenderTarget(I.map),n.clear());const J=I.getViewport(fe);o.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),L.viewport(o)}i=I.getFrustum(fe),S(g,x,Ue,z,Y,this.type)}I.isPointLightShadow!==!0&&this.type===ta&&m(I,x),I.needsUpdate=!1}h=this.type,_.needsUpdate=!1,n.setRenderTarget(C,R,b)};function m(w,g){const x=e.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new In(r.x,r.y,{format:vs,type:Ln}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(g,null,x,f,y,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(g,null,x,p,y,null)}function M(w,g,x,C){let R=null;const b=x.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(b!==void 0)R=b;else if(R=x.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const L=R.uuid,N=g.uuid;let D=u[L];D===void 0&&(D={},u[L]=D);let H=D[N];H===void 0&&(H=R.clone(),D[N]=H,g.addEventListener("dispose",E)),R=H}if(R.visible=g.visible,R.wireframe=g.wireframe,C===ta?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:d[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,x.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const L=n.properties.get(R);L.light=x}return R}function S(w,g,x,C,R,b){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===ta)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,w.matrixWorld);const D=e.update(w),H=w.material;if(Array.isArray(H)){const z=D.groups;for(let I=0,k=z.length;I<k;I++){const F=z[I],V=H[F.materialIndex];if(V&&V.visible){const Y=M(w,V,C,b);w.onBeforeShadow(n,w,g,x,D,Y,F),n.renderBufferDirect(x,null,D,Y,w,F),w.onAfterShadow(n,w,g,x,D,Y,F)}}}else if(H.visible){const z=M(w,H,C,b);w.onBeforeShadow(n,w,g,x,D,z,null),n.renderBufferDirect(x,null,D,z,w,null),w.onAfterShadow(n,w,g,x,D,z,null)}}const N=w.children;for(let D=0,H=N.length;D<H;D++)S(N[D],g,x,C,R,b)}function E(w){w.target.removeEventListener("dispose",E);for(const x in u){const C=u[x],R=w.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function c2(n,e){function t(){let U=!1;const te=new Ut;let j=null;const xe=new Ut(0,0,0,0);return{setMask:function(me){j!==me&&!U&&(n.colorMask(me,me,me,me),j=me)},setLocked:function(me){U=me},setClear:function(me,O,Z,se,X){X===!0&&(me*=se,O*=se,Z*=se),te.set(me,O,Z,se),xe.equals(te)===!1&&(n.clearColor(me,O,Z,se),xe.copy(te))},reset:function(){U=!1,j=null,xe.set(-1,0,0,0)}}}function i(){let U=!1,te=!1,j=null,xe=null,me=null;return{setReversed:function(O){if(te!==O){const Z=e.get("EXT_clip_control");O?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT),te=O;const se=me;me=null,this.setClear(se)}},getReversed:function(){return te},setTest:function(O){O?Me(n.DEPTH_TEST):Be(n.DEPTH_TEST)},setMask:function(O){j!==O&&!U&&(n.depthMask(O),j=O)},setFunc:function(O){if(te&&(O=Vy[O]),xe!==O){switch(O){case Ch:n.depthFunc(n.NEVER);break;case Ph:n.depthFunc(n.ALWAYS);break;case Lh:n.depthFunc(n.LESS);break;case Fa:n.depthFunc(n.LEQUAL);break;case Ih:n.depthFunc(n.EQUAL);break;case Dh:n.depthFunc(n.GEQUAL);break;case Nh:n.depthFunc(n.GREATER);break;case Uh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=O}},setLocked:function(O){U=O},setClear:function(O){me!==O&&(me=O,te&&(O=1-O),n.clearDepth(O))},reset:function(){U=!1,j=null,xe=null,me=null,te=!1}}}function r(){let U=!1,te=null,j=null,xe=null,me=null,O=null,Z=null,se=null,X=null;return{setTest:function(ce){U||(ce?Me(n.STENCIL_TEST):Be(n.STENCIL_TEST))},setMask:function(ce){te!==ce&&!U&&(n.stencilMask(ce),te=ce)},setFunc:function(ce,Le,pe){(j!==ce||xe!==Le||me!==pe)&&(n.stencilFunc(ce,Le,pe),j=ce,xe=Le,me=pe)},setOp:function(ce,Le,pe){(O!==ce||Z!==Le||se!==pe)&&(n.stencilOp(ce,Le,pe),O=ce,Z=Le,se=pe)},setLocked:function(ce){U=ce},setClear:function(ce){X!==ce&&(n.clearStencil(ce),X=ce)},reset:function(){U=!1,te=null,j=null,xe=null,me=null,O=null,Z=null,se=null,X=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},d={},f={},p=new WeakMap,v=[],y=null,_=!1,h=null,m=null,M=null,S=null,E=null,w=null,g=null,x=new be(0,0,0),C=0,R=!1,b=null,L=null,N=null,D=null,H=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,k=0;const F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(F)[1]),I=k>=1):F.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),I=k>=2);let V=null,Y={};const fe=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),J=new Ut().fromArray(fe),ae=new Ut().fromArray(Ue);function ge(U,te,j,xe){const me=new Uint8Array(4),O=n.createTexture();n.bindTexture(U,O),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Z=0;Z<j;Z++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(te+Z,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return O}const Se={};Se[n.TEXTURE_2D]=ge(n.TEXTURE_2D,n.TEXTURE_2D,1),Se[n.TEXTURE_CUBE_MAP]=ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[n.TEXTURE_2D_ARRAY]=ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Se[n.TEXTURE_3D]=ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Me(n.DEPTH_TEST),o.setFunc(Fa),qe(!1),ut(a0),Me(n.CULL_FACE),wt(cs);function Me(U){c[U]!==!0&&(n.enable(U),c[U]=!0)}function Be(U){c[U]!==!1&&(n.disable(U),c[U]=!1)}function dt(U,te){return f[U]!==te?(n.bindFramebuffer(U,te),f[U]=te,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=te),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=te),!0):!1}function ze(U,te){let j=v,xe=!1;if(U){j=p.get(te),j===void 0&&(j=[],p.set(te,j));const me=U.textures;if(j.length!==me.length||j[0]!==n.COLOR_ATTACHMENT0){for(let O=0,Z=me.length;O<Z;O++)j[O]=n.COLOR_ATTACHMENT0+O;j.length=me.length,xe=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,xe=!0);xe&&n.drawBuffers(j)}function it(U){return y!==U?(n.useProgram(U),y=U,!0):!1}const Ye={[ks]:n.FUNC_ADD,[fy]:n.FUNC_SUBTRACT,[hy]:n.FUNC_REVERSE_SUBTRACT};Ye[dy]=n.MIN,Ye[py]=n.MAX;const We={[my]:n.ZERO,[gy]:n.ONE,[vy]:n.SRC_COLOR,[z_]:n.SRC_ALPHA,[Ey]:n.SRC_ALPHA_SATURATE,[My]:n.DST_COLOR,[xy]:n.DST_ALPHA,[_y]:n.ONE_MINUS_SRC_COLOR,[H_]:n.ONE_MINUS_SRC_ALPHA,[yy]:n.ONE_MINUS_DST_COLOR,[Sy]:n.ONE_MINUS_DST_ALPHA,[wy]:n.CONSTANT_COLOR,[Ty]:n.ONE_MINUS_CONSTANT_COLOR,[Ay]:n.CONSTANT_ALPHA,[Ry]:n.ONE_MINUS_CONSTANT_ALPHA};function wt(U,te,j,xe,me,O,Z,se,X,ce){if(U===cs){_===!0&&(Be(n.BLEND),_=!1);return}if(_===!1&&(Me(n.BLEND),_=!0),U!==cy){if(U!==h||ce!==R){if((m!==ks||E!==ks)&&(n.blendEquation(n.FUNC_ADD),m=ks,E=ks),ce)switch(U){case ga:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gr:n.blendFunc(n.ONE,n.ONE);break;case l0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case u0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:lt("WebGLState: Invalid blending: ",U);break}else switch(U){case ga:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case l0:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case u0:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",U);break}M=null,S=null,w=null,g=null,x.set(0,0,0),C=0,h=U,R=ce}return}me=me||te,O=O||j,Z=Z||xe,(te!==m||me!==E)&&(n.blendEquationSeparate(Ye[te],Ye[me]),m=te,E=me),(j!==M||xe!==S||O!==w||Z!==g)&&(n.blendFuncSeparate(We[j],We[xe],We[O],We[Z]),M=j,S=xe,w=O,g=Z),(se.equals(x)===!1||X!==C)&&(n.blendColor(se.r,se.g,se.b,X),x.copy(se),C=X),h=U,R=!1}function Tt(U,te){U.side===Hi?Be(n.CULL_FACE):Me(n.CULL_FACE);let j=U.side===Pn;te&&(j=!j),qe(j),U.blending===ga&&U.transparent===!1?wt(cs):wt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const xe=U.stencilWrite;a.setTest(xe),xe&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),xt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):Be(n.SAMPLE_ALPHA_TO_COVERAGE)}function qe(U){b!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),b=U)}function ut(U){U!==ly?(Me(n.CULL_FACE),U!==L&&(U===a0?n.cullFace(n.BACK):U===uy?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Be(n.CULL_FACE),L=U}function Ht(U){U!==N&&(I&&n.lineWidth(U),N=U)}function xt(U,te,j){U?(Me(n.POLYGON_OFFSET_FILL),(D!==te||H!==j)&&(D=te,H=j,o.getReversed()&&(te=-te,j=-j),n.polygonOffset(te,j))):Be(n.POLYGON_OFFSET_FILL)}function gt(U){U?Me(n.SCISSOR_TEST):Be(n.SCISSOR_TEST)}function ot(U){U===void 0&&(U=n.TEXTURE0+z-1),V!==U&&(n.activeTexture(U),V=U)}function Yt(U,te,j){j===void 0&&(V===null?j=n.TEXTURE0+z-1:j=V);let xe=Y[j];xe===void 0&&(xe={type:void 0,texture:void 0},Y[j]=xe),(xe.type!==U||xe.texture!==te)&&(V!==j&&(n.activeTexture(j),V=j),n.bindTexture(U,te||Se[U]),xe.type=U,xe.texture=te)}function G(){const U=Y[V];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function le(){try{n.compressedTexImage2D(...arguments)}catch(U){lt("WebGLState:",U)}}function ue(){try{n.compressedTexImage3D(...arguments)}catch(U){lt("WebGLState:",U)}}function Ae(){try{n.texSubImage2D(...arguments)}catch(U){lt("WebGLState:",U)}}function re(){try{n.texSubImage3D(...arguments)}catch(U){lt("WebGLState:",U)}}function He(){try{n.compressedTexSubImage2D(...arguments)}catch(U){lt("WebGLState:",U)}}function ye(){try{n.compressedTexSubImage3D(...arguments)}catch(U){lt("WebGLState:",U)}}function Fe(){try{n.texStorage2D(...arguments)}catch(U){lt("WebGLState:",U)}}function P(){try{n.texStorage3D(...arguments)}catch(U){lt("WebGLState:",U)}}function T(){try{n.texImage2D(...arguments)}catch(U){lt("WebGLState:",U)}}function q(){try{n.texImage3D(...arguments)}catch(U){lt("WebGLState:",U)}}function oe(U){return d[U]!==void 0?d[U]:n.getParameter(U)}function ie(U,te){d[U]!==te&&(n.pixelStorei(U,te),d[U]=te)}function ve(U){J.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),J.copy(U))}function _e(U){ae.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),ae.copy(U))}function ee(U,te){let j=u.get(te);j===void 0&&(j=new WeakMap,u.set(te,j));let xe=j.get(U);xe===void 0&&(xe=n.getUniformBlockIndex(te,U.name),n.uniformBlockBinding(te,xe,xe),j.set(U,xe))}function ne(U,te,j){const me=u.get(te).get(U);l[me]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,me,j),l[me]=j)}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},d={},V=null,Y={},f={},l={},p=new WeakMap,v=[],y=null,_=!1,h=null,m=null,M=null,S=null,E=null,w=null,g=null,x=new be(0,0,0),C=0,R=!1,b=null,L=null,N=null,D=null,H=null,J.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Me,disable:Be,bindFramebuffer:dt,drawBuffers:ze,useProgram:it,setBlending:wt,setMaterial:Tt,setFlipSided:qe,setCullFace:ut,setLineWidth:Ht,setPolygonOffset:xt,setScissorTest:gt,activeTexture:ot,bindTexture:Yt,unbindTexture:G,compressedTexImage2D:le,compressedTexImage3D:ue,texImage2D:T,texImage3D:q,pixelStorei:ie,getParameter:oe,updateUBOMapping:ee,uniformBlockBinding:ne,texStorage2D:Fe,texStorage3D:P,texSubImage2D:Ae,texSubImage3D:re,compressedTexSubImage2D:He,compressedTexSubImage3D:ye,scissor:ve,viewport:_e,reset:de}}function f2(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ke,c=new WeakMap,d=new Set;let f;const p=new WeakMap,v=new Set,y=new FinalizationRegistry(P=>v.delete(P));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(P,T){return _?new OffscreenCanvas(P,T):qu("canvas")}function m(P,T,q){let oe=1;const ie=Fe(P);if((ie.width>q||ie.height>q)&&(oe=q/Math.max(ie.width,ie.height)),oe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ve=Math.floor(oe*ie.width),_e=Math.floor(oe*ie.height);f===void 0&&(f=h(ve,_e));const ee=T?h(ve,_e):f;return ee.width=ve,ee.height=_e,ee.getContext("2d").drawImage(P,0,0,ve,_e),Ge("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ve+"x"+_e+")."),ee}else return"data"in P&&Ge("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function M(P){return P.generateMipmaps}function S(P){n.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(P,T,q,oe,ie,ve=!1){if(P!==null){if(n[P]!==void 0)return n[P];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let _e;oe&&(_e=e.get("EXT_texture_norm16"),_e||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=T;if(T===n.RED&&(q===n.FLOAT&&(ee=n.R32F),q===n.HALF_FLOAT&&(ee=n.R16F),q===n.UNSIGNED_BYTE&&(ee=n.R8),q===n.UNSIGNED_SHORT&&_e&&(ee=_e.R16_EXT),q===n.SHORT&&_e&&(ee=_e.R16_SNORM_EXT)),T===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(ee=n.R8UI),q===n.UNSIGNED_SHORT&&(ee=n.R16UI),q===n.UNSIGNED_INT&&(ee=n.R32UI),q===n.BYTE&&(ee=n.R8I),q===n.SHORT&&(ee=n.R16I),q===n.INT&&(ee=n.R32I)),T===n.RG&&(q===n.FLOAT&&(ee=n.RG32F),q===n.HALF_FLOAT&&(ee=n.RG16F),q===n.UNSIGNED_BYTE&&(ee=n.RG8),q===n.UNSIGNED_SHORT&&_e&&(ee=_e.RG16_EXT),q===n.SHORT&&_e&&(ee=_e.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(ee=n.RG8UI),q===n.UNSIGNED_SHORT&&(ee=n.RG16UI),q===n.UNSIGNED_INT&&(ee=n.RG32UI),q===n.BYTE&&(ee=n.RG8I),q===n.SHORT&&(ee=n.RG16I),q===n.INT&&(ee=n.RG32I)),T===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),q===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),q===n.UNSIGNED_INT&&(ee=n.RGB32UI),q===n.BYTE&&(ee=n.RGB8I),q===n.SHORT&&(ee=n.RGB16I),q===n.INT&&(ee=n.RGB32I)),T===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),q===n.UNSIGNED_INT&&(ee=n.RGBA32UI),q===n.BYTE&&(ee=n.RGBA8I),q===n.SHORT&&(ee=n.RGBA16I),q===n.INT&&(ee=n.RGBA32I)),T===n.RGB&&(q===n.UNSIGNED_SHORT&&_e&&(ee=_e.RGB16_EXT),q===n.SHORT&&_e&&(ee=_e.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),T===n.RGBA){const ne=ve?Xu:tt.getTransfer(ie);q===n.FLOAT&&(ee=n.RGBA32F),q===n.HALF_FLOAT&&(ee=n.RGBA16F),q===n.UNSIGNED_BYTE&&(ee=ne===ct?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&_e&&(ee=_e.RGBA16_EXT),q===n.SHORT&&_e&&(ee=_e.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function g(P,T){let q;return P?T===null||T===Xi||T===vo?q=n.DEPTH24_STENCIL8:T===Ai?q=n.DEPTH32F_STENCIL8:T===Ba&&(q=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Xi||T===vo?q=n.DEPTH_COMPONENT24:T===Ai?q=n.DEPTH_COMPONENT32F:T===Ba&&(q=n.DEPTH_COMPONENT16),q}function x(P,T){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==ln&&P.minFilter!==kn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){const T=new WeakRef(P);i.get(P).__ref=T,v.add(T),y.register(P,T,T)}function R(P){const T=i.get(P).__ref;T!==void 0&&(v.delete(T),y.unregister(T))}function b(P){N(P.target)}function L(P){D(P.target)}function N(P){P.removeEventListener("dispose",b),R(P),z(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&d.delete(P)}function D(P){P.removeEventListener("dispose",L),R(P),k(P)}function H(){for(const P of v){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):N(T))}v.clear(),d.clear()}function z(P){const T=i.get(P);if(T.__webglInit===void 0)return;const q=P.source,oe=p.get(q);if(oe){const ie=oe[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&I(P),Object.keys(oe).length===0&&p.delete(q)}i.remove(P)}function I(P){const T=i.get(P);n.deleteTexture(T.__webglTexture);const q=P.source,oe=p.get(q);delete oe[T.__cacheKey],o.memory.textures--}function k(P){const T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const q=P.depthTexture;if(q&&q.renderTarget===P&&N(q),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let ve=0;ve<T.__webglFramebuffer[ie].length;ve++)n.deleteFramebuffer(T.__webglFramebuffer[ie][ve]);else n.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)n.deleteFramebuffer(T.__webglFramebuffer[ie]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const oe=P.textures;for(let ie=0,ve=oe.length;ie<ve;ie++){const _e=i.get(oe[ie]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),o.memory.textures--),i.remove(oe[ie])}i.remove(P)}let F=0;function V(){F=0}function Y(){return F}function fe(P){F=P}function Ue(){const P=F;return P>=r.maxTextures&&Ge("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),F+=1,P}function J(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ae(P,T){const q=i.get(P);if(P.isVideoTexture&&He(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){const oe=P.image;if(oe===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(q,P,T);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+T)}function ge(P,T){const q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Tt(q,P,T);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+T)}function Se(P,T){const q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Tt(q,P,T);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+T)}function Me(P,T){const q=i.get(P);if(P.version>0&&q.__version!==P.version){qe(q,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+T)}const Be={[ka]:n.REPEAT,[rr]:n.CLAMP_TO_EDGE,[Fh]:n.MIRRORED_REPEAT},dt={[ln]:n.NEAREST,[Py]:n.NEAREST_MIPMAP_NEAREST,[gl]:n.NEAREST_MIPMAP_LINEAR,[kn]:n.LINEAR,[Qc]:n.LINEAR_MIPMAP_NEAREST,[Pr]:n.LINEAR_MIPMAP_LINEAR},ze={[Ny]:n.NEVER,[Q_]:n.ALWAYS,[Uy]:n.LESS,[K_]:n.LEQUAL,[Fy]:n.EQUAL,[Z_]:n.GEQUAL,[Oy]:n.GREATER,[ky]:n.NOTEQUAL};function it(P,T){if(T.type===Ai&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===kn||T.magFilter===Qc||T.magFilter===gl||T.magFilter===Pr||T.minFilter===kn||T.minFilter===Qc||T.minFilter===gl||T.minFilter===Pr)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Be[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Be[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Be[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,dt[T.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,dt[T.minFilter]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ze[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ln||T.minFilter!==gl&&T.minFilter!==Pr||T.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ye(P,T){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",b),C(T));const oe=T.source;let ie=p.get(oe);ie===void 0&&(ie={},p.set(oe,ie));const ve=J(T);if(ve!==P.__cacheKey){ie[ve]===void 0&&(ie[ve]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ie[ve].usedTimes++;const _e=ie[P.__cacheKey];_e!==void 0&&(ie[P.__cacheKey].usedTimes--,_e.usedTimes===0&&I(T)),P.__cacheKey=ve,P.__webglTexture=ie[ve].texture}return q}function We(P,T,q){return Math.floor(Math.floor(P/q)/T)}function wt(P,T,q,oe){const ve=P.updateRanges;if(ve.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,q,oe,T.data);else{ve.sort((U,te)=>U.start-te.start);let _e=0;for(let U=1;U<ve.length;U++){const te=ve[_e],j=ve[U],xe=te.start+te.count,me=We(j.start,T.width,4),O=We(te.start,T.width,4);j.start<=xe+1&&me===O&&We(j.start+j.count-1,T.width,4)===me?te.count=Math.max(te.count,j.start+j.count-te.start):(++_e,ve[_e]=j)}ve.length=_e+1;const ee=t.getParameter(n.UNPACK_ROW_LENGTH),ne=t.getParameter(n.UNPACK_SKIP_PIXELS),de=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let U=0,te=ve.length;U<te;U++){const j=ve[U],xe=Math.floor(j.start/4),me=Math.ceil(j.count/4),O=xe%T.width,Z=Math.floor(xe/T.width),se=me,X=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,O),t.pixelStorei(n.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(n.TEXTURE_2D,0,O,Z,se,X,q,oe,T.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,de)}}function Tt(P,T,q){let oe=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(oe=n.TEXTURE_3D);const ie=Ye(P,T),ve=T.source;t.bindTexture(oe,P.__webglTexture,n.TEXTURE0+q);const _e=i.get(ve);if(ve.version!==_e.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const X=tt.getPrimaries(tt.workingColorSpace),ce=T.colorSpace===Rr?null:tt.getPrimaries(T.colorSpace),Le=T.colorSpace===Rr||X===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ne=m(T.image,!1,r.maxTextureSize);ne=ye(T,ne);const de=s.convert(T.format,T.colorSpace),U=s.convert(T.type);let te=w(T.internalFormat,de,U,T.normalized,T.colorSpace,T.isVideoTexture);it(oe,T);let j;const xe=T.mipmaps,me=T.isVideoTexture!==!0,O=_e.__version===void 0||ie===!0,Z=ve.dataReady,se=x(T,ne);if(T.isDepthTexture)te=g(T.format===Lr,T.type),O&&(me?t.texStorage2D(n.TEXTURE_2D,1,te,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,te,ne.width,ne.height,0,de,U,null));else if(T.isDataTexture)if(xe.length>0){me&&O&&t.texStorage2D(n.TEXTURE_2D,se,te,xe[0].width,xe[0].height);for(let X=0,ce=xe.length;X<ce;X++)j=xe[X],me?Z&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,j.width,j.height,de,U,j.data):t.texImage2D(n.TEXTURE_2D,X,te,j.width,j.height,0,de,U,j.data);T.generateMipmaps=!1}else me?(O&&t.texStorage2D(n.TEXTURE_2D,se,te,ne.width,ne.height),Z&&wt(T,ne,de,U)):t.texImage2D(n.TEXTURE_2D,0,te,ne.width,ne.height,0,de,U,ne.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){me&&O&&t.texStorage3D(n.TEXTURE_2D_ARRAY,se,te,xe[0].width,xe[0].height,ne.depth);for(let X=0,ce=xe.length;X<ce;X++)if(j=xe[X],T.format!==Gi)if(de!==null)if(me){if(Z)if(T.layerUpdates.size>0){const Le=B0(j.width,j.height,T.format,T.type);for(const pe of T.layerUpdates){const $e=j.data.subarray(pe*Le/j.data.BYTES_PER_ELEMENT,(pe+1)*Le/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,pe,j.width,j.height,1,de,$e)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,j.width,j.height,ne.depth,de,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,te,j.width,j.height,ne.depth,0,j.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,j.width,j.height,ne.depth,de,U,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,X,te,j.width,j.height,ne.depth,0,de,U,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{me&&O&&t.texStorage2D(n.TEXTURE_2D,se,te,xe[0].width,xe[0].height);for(let X=0,ce=xe.length;X<ce;X++)j=xe[X],T.format!==Gi?de!==null?me?Z&&t.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,j.width,j.height,de,j.data):t.compressedTexImage2D(n.TEXTURE_2D,X,te,j.width,j.height,0,j.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Z&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,j.width,j.height,de,U,j.data):t.texImage2D(n.TEXTURE_2D,X,te,j.width,j.height,0,de,U,j.data)}else if(T.isDataArrayTexture)if(me){if(O&&t.texStorage3D(n.TEXTURE_2D_ARRAY,se,te,ne.width,ne.height,ne.depth),Z)if(T.layerUpdates.size>0){const X=B0(ne.width,ne.height,T.format,T.type);for(const ce of T.layerUpdates){const Le=ne.data.subarray(ce*X/ne.data.BYTES_PER_ELEMENT,(ce+1)*X/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,ne.width,ne.height,1,de,U,Le)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,de,U,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,ne.width,ne.height,ne.depth,0,de,U,ne.data);else if(T.isData3DTexture)me?(O&&t.texStorage3D(n.TEXTURE_3D,se,te,ne.width,ne.height,ne.depth),Z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,de,U,ne.data)):t.texImage3D(n.TEXTURE_3D,0,te,ne.width,ne.height,ne.depth,0,de,U,ne.data);else if(T.isFramebufferTexture){if(O)if(me)t.texStorage2D(n.TEXTURE_2D,se,te,ne.width,ne.height);else{let X=ne.width,ce=ne.height;for(let Le=0;Le<se;Le++)t.texImage2D(n.TEXTURE_2D,Le,te,X,ce,0,de,U,null),X>>=1,ce>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const X=n.canvas;if(X.hasAttribute("layoutsubtree")||X.setAttribute("layoutsubtree","true"),ne.parentNode!==X){X.appendChild(ne),d.add(T),X.onpaint=ce=>{const Le=ce.changedElements;for(const pe of d)Le.includes(pe.image)&&(pe.needsUpdate=!0)},X.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ne);else{const Le=n.RGBA,pe=n.RGBA,$e=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Le,pe,$e,ne)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xe.length>0){if(me&&O){const X=Fe(xe[0]);t.texStorage2D(n.TEXTURE_2D,se,te,X.width,X.height)}for(let X=0,ce=xe.length;X<ce;X++)j=xe[X],me?Z&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,de,U,j):t.texImage2D(n.TEXTURE_2D,X,te,de,U,j);T.generateMipmaps=!1}else if(me){if(O){const X=Fe(ne);t.texStorage2D(n.TEXTURE_2D,se,te,X.width,X.height)}Z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,U,ne)}else t.texImage2D(n.TEXTURE_2D,0,te,de,U,ne);M(T)&&T.mipmapsAutoUpdate===!0&&S(oe),_e.__version=ve.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function qe(P,T,q){if(T.image.length!==6)return;const oe=Ye(P,T),ie=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+q);const ve=i.get(ie);if(ie.version!==ve.__version||oe===!0){t.activeTexture(n.TEXTURE0+q);const _e=tt.getPrimaries(tt.workingColorSpace),ee=T.colorSpace===Rr?null:tt.getPrimaries(T.colorSpace),ne=T.colorSpace===Rr||_e===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);const de=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,te=[];for(let pe=0;pe<6;pe++)!de&&!U?te[pe]=m(T.image[pe],!0,r.maxCubemapSize):te[pe]=U?T.image[pe].image:T.image[pe],te[pe]=ye(T,te[pe]);const j=te[0],xe=s.convert(T.format,T.colorSpace),me=s.convert(T.type);let O=w(T.internalFormat,xe,me,T.normalized,T.colorSpace);const Z=T.isVideoTexture!==!0,se=ve.__version===void 0||oe===!0,X=ie.dataReady;let ce=x(T,j);it(n.TEXTURE_CUBE_MAP,T);let Le;if(T.isDepthTexture){if(O=g(T.format===Lr,T.type),se)if(Z)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,O,j.width,j.height);else for(let pe=0;pe<6;pe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,O,j.width,j.height,0,xe,me,null)}else if(de){Z&&se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ce,O,j.width,j.height);for(let pe=0;pe<6;pe++){Le=te[pe].mipmaps;for(let $e=0;$e<Le.length;$e++){const St=Le[$e];T.format!==Gi?xe!==null?Z?X&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,$e,0,0,St.width,St.height,xe,St.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,$e,O,St.width,St.height,0,St.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,$e,0,0,St.width,St.height,xe,me,St.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,$e,O,St.width,St.height,0,xe,me,St.data)}}}else{if(Le=T.mipmaps,Z&&se){Le.length>0&&ce++;const pe=Fe(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ce,O,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(U){Z?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,te[pe].width,te[pe].height,xe,me,te[pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,O,te[pe].width,te[pe].height,0,xe,me,te[pe].data);for(let $e=0;$e<Le.length;$e++){const bt=Le[$e].image[pe].image;Z?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,$e+1,0,0,bt.width,bt.height,xe,me,bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,$e+1,O,bt.width,bt.height,0,xe,me,bt.data)}}else{Z?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,xe,me,te[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,O,xe,me,te[pe]);for(let $e=0;$e<Le.length;$e++){const St=Le[$e];Z?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,$e+1,0,0,xe,me,St.image[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,$e+1,O,xe,me,St.image[pe])}}}M(T)&&T.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),ve.__version=ie.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ut(P,T,q,oe,ie,ve){const _e=s.convert(q.format,q.colorSpace),ee=s.convert(q.type),ne=w(q.internalFormat,_e,ee,q.normalized,q.colorSpace),de=i.get(T),U=i.get(q);if(U.__renderTarget=T,!de.__hasExternalTextures){const te=Math.max(1,T.width>>ve),j=Math.max(1,T.height>>ve);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,ve,ne,te,j,T.depth,0,_e,ee,null):t.texImage2D(ie,ve,ne,te,j,0,_e,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),re(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,ie,U.__webglTexture,0,Ae(T)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,ie,U.__webglTexture,ve),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(P,T,q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){const oe=T.depthTexture,ie=oe&&oe.isDepthTexture?oe.type:null,ve=g(T.stencilBuffer,ie),_e=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;re(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(T),ve,T.width,T.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(T),ve,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ve,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,P)}else{const oe=T.textures;for(let ie=0;ie<oe.length;ie++){const ve=oe[ie],_e=s.convert(ve.format,ve.colorSpace),ee=s.convert(ve.type),ne=w(ve.internalFormat,_e,ee,ve.normalized,ve.colorSpace);re(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(T),ne,T.width,T.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(T),ne,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ne,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xt(P,T,q){const oe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=i.get(T.depthTexture);ie.__renderTarget=T;const ve=oe?T.depthTexture.image[0]:T.depthTexture.image;(!ie.__webglTexture||ve.width!==T.width||ve.height!==T.height)&&(ve.width=T.width,ve.height=T.height,T.depthTexture.needsUpdate=!0),oe?Me(T.depthTexture,0):ae(T.depthTexture,0);const _e=ie.__webglTexture,ee=Ae(T),ne=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,de=T.depthTexture.format===Lr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Vr)re(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,ne,_e,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,de,ne,_e,0);else if(T.depthTexture.format===Lr)re(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,ne,_e,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,de,ne,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gt(P){const T=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const oe=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),oe){const ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,oe.removeEventListener("dispose",ie)};oe.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=oe}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let oe=0;oe<6;oe++)xt(T.__webglFramebuffer[oe],P,oe);else P.texture.mipmaps.length>0?xt(T.__webglFramebuffer[0],P,0):xt(T.__webglFramebuffer,P,0);else if(q){T.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[oe]),T.__webglDepthbuffer[oe]===void 0)T.__webglDepthbuffer[oe]=n.createRenderbuffer(),Ht(T.__webglDepthbuffer[oe],P,!1);else{const ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=T.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ve)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ht(T.__webglDepthbuffer,P,!1);else{const ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ve)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(P,T,q){const oe=i.get(P);T!==void 0&&ut(oe.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&gt(P)}function Yt(P){const T=P.texture,q=i.get(P),oe=i.get(T);P.addEventListener("dispose",L),C(P);const ie=P.textures,ve=P.isWebGLCubeRenderTarget===!0,_e=ie.length>1;if(_e||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=T.version,o.memory.textures++),ve){q.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0){q.__webglFramebuffer[ee]=[];for(let ne=0;ne<T.mipmaps.length;ne++)q.__webglFramebuffer[ee][ne]=n.createFramebuffer()}else q.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let ee=0;ee<T.mipmaps.length;ee++)q.__webglFramebuffer[ee]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(_e)for(let ee=0,ne=ie.length;ee<ne;ee++){const de=i.get(ie[ee]);de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&re(P)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ee=0;ee<ie.length;ee++){const ne=ie[ee];q.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[ee]);const de=s.convert(ne.format,ne.colorSpace),U=s.convert(ne.type),te=w(ne.internalFormat,de,U,ne.normalized,ne.colorSpace,P.isXRRenderTarget===!0),j=Ae(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,te,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,q.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Ht(q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ve){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),it(n.TEXTURE_CUBE_MAP,T);for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0)for(let ne=0;ne<T.mipmaps.length;ne++)ut(q.__webglFramebuffer[ee][ne],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ne);else ut(q.__webglFramebuffer[ee],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);M(T)?S(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let ee=0,ne=ie.length;ee<ne;ee++){const de=ie[ee],U=i.get(de);let te=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(te=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,U.__webglTexture),it(te,de),ut(q.__webglFramebuffer,P,de,n.COLOR_ATTACHMENT0+ee,te,0),M(de)&&S(te)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ee=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,oe.__webglTexture),it(ee,T),T.mipmaps.length>0)for(let ne=0;ne<T.mipmaps.length;ne++)ut(q.__webglFramebuffer[ne],P,T,n.COLOR_ATTACHMENT0,ee,ne);else ut(q.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,ee,0);M(T)?S(ee):T.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&gt(P)}function G(P){const T=P.textures;for(let q=0,oe=T.length;q<oe;q++){const ie=T[q];if(M(ie)&&ie.mipmapsAutoUpdate===!0){const ve=E(P),_e=i.get(ie).__webglTexture;t.bindTexture(ve,_e),S(ve),t.unbindTexture()}}}const le=[];function ue(P){if(P.samples>0){if(re(P)===!1){const T=P.textures,q=P.width,oe=P.height;let ie=n.COLOR_BUFFER_BIT;const ve=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(P),ee=T.length>1;if(ee)for(let de=0;de<T.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let de=0;de<T.length;de++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[de]);const U=i.get(T[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,q,oe,0,0,q,oe,ie,n.NEAREST),l===!0&&(le.length=0,le.push(n.COLOR_ATTACHMENT0+de),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&le.push(ve),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let de=0;de<T.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,_e.__webglColorRenderbuffer[de]);const U=i.get(T[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,U,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ae(P){return Math.min(r.maxSamples,P.samples)}function re(P){const T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function He(P){const T=o.render.frame;c.get(P)!==T&&(c.set(P,T),P.update())}function ye(P,T){const q=P.colorSpace,oe=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Wu&&q!==Rr&&(tt.getTransfer(q)===ct?(oe!==Gi||ie!==Zn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",q)),T}function Fe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=Ue,this.resetTextureUnits=V,this.getTextureUnits=Y,this.setTextureUnits=fe,this.setTexture2D=ae,this.setTexture2DArray=ge,this.setTexture3D=Se,this.setTextureCube=Me,this.rebindTextures=ot,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=re,this.dispose=H}function h2(n,e){function t(i,r=Rr){let s;const o=tt.getTransfer(r);if(i===Zn)return n.UNSIGNED_BYTE;if(i===Sp)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Mp)return n.UNSIGNED_SHORT_5_5_5_1;if(i===X_)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===q_)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===V_)return n.BYTE;if(i===W_)return n.SHORT;if(i===Ba)return n.UNSIGNED_SHORT;if(i===xp)return n.INT;if(i===Xi)return n.UNSIGNED_INT;if(i===Ai)return n.FLOAT;if(i===Ln)return n.HALF_FLOAT;if(i===Y_)return n.ALPHA;if(i===$_)return n.RGB;if(i===Gi)return n.RGBA;if(i===Vr)return n.DEPTH_COMPONENT;if(i===Lr)return n.DEPTH_STENCIL;if(i===yp)return n.RED;if(i===Ep)return n.RED_INTEGER;if(i===vs)return n.RG;if(i===wp)return n.RG_INTEGER;if(i===Tp)return n.RGBA_INTEGER;if(i===fu||i===hu||i===du||i===pu)if(o===ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===fu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===hu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===du)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===fu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===hu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===du)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oh||i===kh||i===Bh||i===zh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Oh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hh||i===Gh||i===Vh||i===Wh||i===Xh||i===Gu||i===qh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Hh||i===Gh)return o===ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Vh)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Wh)return s.COMPRESSED_R11_EAC;if(i===Xh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Gu)return s.COMPRESSED_RG11_EAC;if(i===qh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Yh||i===$h||i===Kh||i===Zh||i===Qh||i===Jh||i===jh||i===ed||i===td||i===nd||i===id||i===rd||i===sd||i===od)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Yh)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$h)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kh)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zh)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qh)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jh)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jh)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ed)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===td)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nd)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===id)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rd)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sd)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===od)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ad||i===ld||i===ud)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ad)return o===ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ld)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ud)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cd||i===fd||i===Vu||i===hd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===cd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===fd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const d2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p2=`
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

}`;class m2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new ux(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Bn({vertexShader:d2,fragmentShader:p2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class g2 extends Ss{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,d=null,f=null,p=null,v=null;const y=typeof XRWebGLBinding<"u",_=new m2,h={},m=t.getContextAttributes();let M=null,S=null;const E=[],w=[],g=new ke;let x=null,C=null;const R=new Kn;R.viewport=new Ut;const b=new Kn;b.viewport=new Ut;const L=[R,b],N=new A1;let D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ae=E[J];return ae===void 0&&(ae=new af,E[J]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(J){let ae=E[J];return ae===void 0&&(ae=new af,E[J]=ae),ae.getGripSpace()},this.getHand=function(J){let ae=E[J];return ae===void 0&&(ae=new af,E[J]=ae),ae.getHandSpace()};function z(J){const ae=w.indexOf(J.inputSource);if(ae===-1)return;const ge=E[ae];ge!==void 0&&(ge.update(J.inputSource,J.frame,u||o),ge.dispatchEvent({type:J.type,data:J.inputSource}))}function I(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",k);for(let J=0;J<E.length;J++){const ae=w[J];ae!==null&&(w[J]=null,E[J].disconnect(ae))}D=null,H=null,_.reset();for(const J in h)delete h[J];if(e.setRenderTarget(M),p=null,f=null,d=null,r=null,S=null,Ue.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(g.width,g.height,!1),C!==null){const J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(J){u=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",I),r.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Se=null,Me=null;m.depth&&(Me=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=m.stencil?Lr:Vr,Se=m.stencil?vo:Xi);const Be={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(Be),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new In(f.textureWidth,f.textureHeight,{format:Gi,type:Zn,depthTexture:new xo(f.textureWidth,f.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ge={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new In(p.framebufferWidth,p.framebufferHeight,{format:Gi,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),Ue.setContext(r),Ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function k(J){for(let ae=0;ae<J.removed.length;ae++){const ge=J.removed[ae],Se=w.indexOf(ge);Se>=0&&(w[Se]=null,E[Se].disconnect(ge))}for(let ae=0;ae<J.added.length;ae++){const ge=J.added[ae];let Se=w.indexOf(ge);if(Se===-1){for(let Be=0;Be<E.length;Be++)if(Be>=w.length){w.push(ge),Se=Be;break}else if(w[Be]===null){w[Be]=ge,Se=Be;break}if(Se===-1)break}const Me=E[Se];Me&&Me.connect(ge)}}function F(J,ae){ae===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ae.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let ae=J.near,ge=J.far;_.texture!==null&&(_.depthNear>0&&(ae=_.depthNear),_.depthFar>0&&(ge=_.depthFar)),N.near=b.near=R.near=ae,N.far=b.far=R.far=ge,(D!==N.near||H!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),D=N.near,H=N.far),N.layers.mask=J.layers.mask|6,R.layers.mask=N.layers.mask&-5,b.layers.mask=N.layers.mask&-3;const Se=J.parent,Me=N.cameras;F(N,Se);for(let Be=0;Be<Me.length;Be++)F(Me[Be],Se);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),V(J,N,Se)};function V(J,ae,ge){ge===null?J.matrix.copy(ae.matrixWorld):(J.matrix.copy(ge.matrixWorld),J.matrix.invert(),J.matrix.multiply(ae.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ae.projectionMatrix),J.projectionMatrixInverse.copy(ae.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=dd*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(J){return h[J]};let Y=null;function fe(J,ae){if(c=ae.getViewerPose(u||o),v=ae,c!==null){const ge=c.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let Se=!1;ge.length!==N.cameras.length&&(N.cameras.length=0,Se=!0);for(let ze=0;ze<ge.length;ze++){const it=ge[ze];let Ye=null;if(p!==null)Ye=p.getViewport(it);else{const wt=d.getViewSubImage(f,it);Ye=wt.viewport,ze===0&&(e.setRenderTargetTextures(S,wt.colorTexture,wt.depthStencilTexture),e.setRenderTarget(S))}let We=L[ze];We===void 0&&(We=new Kn,We.layers.enable(ze),We.viewport=new Ut,L[ze]=We),We.matrix.fromArray(it.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(it.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),ze===0&&(N.matrix.copy(We.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Se===!0&&N.cameras.push(We)}const Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=i.getBinding();const ze=d.getDepthInformation(ge[0]);ze&&ze.isValid&&ze.texture&&_.init(ze,r.renderState)}if(Me&&Me.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let ze=0;ze<ge.length;ze++){const it=ge[ze].camera;if(it){let Ye=h[it];Ye||(Ye=new ux,h[it]=Ye);const We=d.getCameraImage(it);Ye.sourceTexture=We}}}}for(let ge=0;ge<E.length;ge++){const Se=w[ge],Me=E[ge];Se!==null&&Me!==void 0&&Me.update(Se,ae,u||o)}Y&&Y(J,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),v=null}const Ue=new mx;Ue.setAnimationLoop(fe),this.setAnimationLoop=function(J){Y=J},this.dispose=function(){}}}const v2=new _t,Tx=new Ve;Tx.set(-1,0,0,0,1,0,0,0,1);function _2(n,e){function t(_,h){_.matrixAutoUpdate===!0&&_.updateMatrix(),h.value.copy(_.matrix)}function i(_,h){h.color.getRGB(_.fogColor.value,cx(n)),h.isFog?(_.fogNear.value=h.near,_.fogFar.value=h.far):h.isFogExp2&&(_.fogDensity.value=h.density)}function r(_,h,m,M,S){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(_,h):h.isMeshLambertMaterial?(s(_,h),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(_,h),d(_,h)):h.isMeshPhongMaterial?(s(_,h),c(_,h),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(_,h),f(_,h),h.isMeshPhysicalMaterial&&p(_,h,S)):h.isMeshMatcapMaterial?(s(_,h),v(_,h)):h.isMeshDepthMaterial?s(_,h):h.isMeshDistanceMaterial?(s(_,h),y(_,h)):h.isMeshNormalMaterial?s(_,h):h.isLineBasicMaterial?(o(_,h),h.isLineDashedMaterial&&a(_,h)):h.isPointsMaterial?l(_,h,m,M):h.isSpriteMaterial?u(_,h):h.isShadowMaterial?(_.color.value.copy(h.color),_.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(_,h){_.opacity.value=h.opacity,h.color&&_.diffuse.value.copy(h.color),h.emissive&&_.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(_.map.value=h.map,t(h.map,_.mapTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,t(h.alphaMap,_.alphaMapTransform)),h.bumpMap&&(_.bumpMap.value=h.bumpMap,t(h.bumpMap,_.bumpMapTransform),_.bumpScale.value=h.bumpScale,h.side===Pn&&(_.bumpScale.value*=-1)),h.normalMap&&(_.normalMap.value=h.normalMap,t(h.normalMap,_.normalMapTransform),_.normalScale.value.copy(h.normalScale),h.side===Pn&&_.normalScale.value.negate()),h.displacementMap&&(_.displacementMap.value=h.displacementMap,t(h.displacementMap,_.displacementMapTransform),_.displacementScale.value=h.displacementScale,_.displacementBias.value=h.displacementBias),h.emissiveMap&&(_.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,_.emissiveMapTransform)),h.specularMap&&(_.specularMap.value=h.specularMap,t(h.specularMap,_.specularMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest);const m=e.get(h),M=m.envMap,S=m.envMapRotation;M&&(_.envMap.value=M,_.envMapRotation.value.setFromMatrix4(v2.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Tx),_.reflectivity.value=h.reflectivity,_.ior.value=h.ior,_.refractionRatio.value=h.refractionRatio),h.lightMap&&(_.lightMap.value=h.lightMap,_.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,_.lightMapTransform)),h.aoMap&&(_.aoMap.value=h.aoMap,_.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,_.aoMapTransform))}function o(_,h){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,h.map&&(_.map.value=h.map,t(h.map,_.mapTransform))}function a(_,h){_.dashSize.value=h.dashSize,_.totalSize.value=h.dashSize+h.gapSize,_.scale.value=h.scale}function l(_,h,m,M){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,_.size.value=h.size*m,_.scale.value=M*.5,h.map&&(_.map.value=h.map,t(h.map,_.uvTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,t(h.alphaMap,_.alphaMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest)}function u(_,h){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,_.rotation.value=h.rotation,h.map&&(_.map.value=h.map,t(h.map,_.mapTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,t(h.alphaMap,_.alphaMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest)}function c(_,h){_.specular.value.copy(h.specular),_.shininess.value=Math.max(h.shininess,1e-4)}function d(_,h){h.gradientMap&&(_.gradientMap.value=h.gradientMap)}function f(_,h){_.metalness.value=h.metalness,h.metalnessMap&&(_.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,_.metalnessMapTransform)),_.roughness.value=h.roughness,h.roughnessMap&&(_.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,_.roughnessMapTransform)),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)}function p(_,h,m){_.ior.value=h.ior,h.diffuseRoughness>0&&(_.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),h.sheen>0&&(_.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),_.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(_.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,_.sheenColorMapTransform)),h.sheenRoughnessMap&&(_.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,_.sheenRoughnessMapTransform))),h.clearcoat>0&&(_.clearcoat.value=h.clearcoat,_.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(_.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,_.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(_.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Pn&&_.clearcoatNormalScale.value.negate())),h.dispersion>0&&(_.dispersion.value=h.dispersion),h.retroreflectivity>0&&(_.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(_.iridescence.value=h.iridescence,_.iridescenceIOR.value=h.iridescenceIOR,_.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(_.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,_.iridescenceMapTransform)),h.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),h.transmission>0&&(_.transmission.value=h.transmission,_.transmissionSamplerMap.value=m.texture,_.transmissionSamplerSize.value.set(m.width,m.height),h.transmissionMap&&(_.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,_.transmissionMapTransform)),_.thickness.value=h.thickness,h.thicknessMap&&(_.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=h.attenuationDistance,_.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(_.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(_.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=h.specularIntensity,_.specularColor.value.copy(h.specularColor),h.specularColorMap&&(_.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,_.specularColorMapTransform)),h.specularIntensityMap&&(_.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,_.specularIntensityMapTransform))}function v(_,h){h.matcap&&(_.matcap.value=h.matcap)}function y(_,h){const m=e.get(h).light;_.referencePosition.value.setFromMatrixPosition(m.matrixWorld),_.nearDistance.value=m.shadow.camera.near,_.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function x2(n,e,t,i){let r={},s={};function o(m,M){const S=M.program;i.uniformBlockBinding(m,S,r[m.id])}function a(m,M){let S=r[m.id];S===void 0&&(v(m),S=l(m),r[m.id]=S,m.addEventListener("dispose",_));const E=M.program;i.updateUBOMapping(m,E);const w=e.render.frame;s[m.id]!==w&&(u(m),s[m.id]=w)}function l(m){const M=n.createBuffer(),S=m.__size,E=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function u(m){const M=r[m.id],S=m.uniforms,E=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,g=S.length;w<g;w++){const x=S[w];if(Array.isArray(x))for(let C=0,R=x.length;C<R;C++)c(x[C],w,C,E);else c(x,w,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(m,M,S,E){if(f(m,M,S,E)===!0){const w=m.__offset,g=m.value;if(Array.isArray(g)){let x=0;for(let C=0;C<g.length;C++){const R=g[C],b=y(R,!0);d(R,m.__data,x),x+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,m.__data)}}function d(m,M,S){typeof m=="number"||typeof m=="boolean"?M[S]=m:m.isMatrix3?(M[S]=m.elements[0],M[S+1]=m.elements[1],M[S+2]=m.elements[2],M[S+3]=0,M[S+4]=m.elements[3],M[S+5]=m.elements[4],M[S+6]=m.elements[5],M[S+7]=0,M[S+8]=m.elements[6],M[S+9]=m.elements[7],M[S+10]=m.elements[8],M[S+11]=0):ArrayBuffer.isView(m)?M.set(m.subarray(0,M.length-S),S):m.toArray(M,S)}function f(m,M,S,E){const w=m.value,g=M+"_"+S;if(Array.isArray(w)){E[g]===void 0&&(E[g]=[]);const x=E[g];let C=!1;for(let R=0;R<w.length;R++)p(w[R],x,R)===!0&&(C=!0);return C}return p(w,E,g)}function p(m,M,S){if(M[S]===void 0)return typeof m=="number"||typeof m=="boolean"?M[S]=m:ArrayBuffer.isView(m)?M[S]=m.slice():M[S]=m.clone(),!0;{const E=M[S];if(typeof m=="number"||typeof m=="boolean"){if(E!==m)return M[S]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(E.equals(m)===!1)return E.copy(m),!0}}return!1}function v(m){const M=m.uniforms;let S=0;const E=16;for(let g=0,x=M.length;g<x;g++){const C=Array.isArray(M[g])?M[g]:[M[g]];for(let R=0,b=C.length;R<b;R++){const L=C[R],N=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(M[g])||Array.isArray(L.value);let H=S;for(let I=0,k=N.length;I<k;I++){const F=N[I],V=y(F,D),Y=S%E,fe=Y%V.boundary,Ue=Y+fe;S+=fe,Ue!==0&&E-Ue<V.storage&&(S+=E-Ue),I===0&&(H=S),S+=V.storage}const z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new z((S-H)/Float32Array.BYTES_PER_ELEMENT),L.__offset=H}}const w=S%E;return w>0&&(S+=E-w),m.__size=S,m.__cache={},this}function y(m,M){const S={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(S.boundary=4,S.storage=4):m.isVector2?(S.boundary=8,S.storage=8):m.isVector3||m.isColor?(S.boundary=16,S.storage=12):m.isVector4?(S.boundary=16,S.storage=16):m.isMatrix3?(S.boundary=16,S.storage=48):m.isMatrix4?(S.boundary=16,S.storage=64):m.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(S.boundary=16,S.storage=m.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",m),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function _(m){const M=m.target;M.removeEventListener("dispose",_),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function h(){for(const m in r)n.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:h}}const S2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Oi=null;function M2(){return Oi===null&&(Oi=new sx(S2,16,16,vs,Ln),Oi.name="DFG_LUT",Oi.minFilter=kn,Oi.magFilter=kn,Oi.wrapS=rr,Oi.wrapT=rr,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}class y2{constructor(e={}){const{canvas:t=Hy(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Zn}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=o;const y=p,_=new Set([Tp,wp,Ep]),h=new Set([Zn,Xi,Ba,vo,Sp,Mp]),m=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const g=[],x=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=or,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let b=!1,L=null,N=null,D=null,H=null;this._outputColorSpace=Rn;let z=0,I=0,k=null,F=-1,V=null;const Y=new Ut,fe=new Ut;let Ue=null;const J=new be(0);let ae=0,ge=t.width,Se=t.height,Me=1,Be=null,dt=null;const ze=new Ut(0,0,ge,Se),it=new Ut(0,0,ge,Se);let Ye=!1;const We=new Ha,wt=new Pp;let Tt=!1,qe=!1;const ut=new _t,Ht=new W,xt=new Ut,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function Yt(){return k===null?Me:1}let G=i;function le(A,B){return t.getContext(A,B)}let ue,Ae,re,He,ye,Fe,P,T,q,oe,ie,ve,_e,ee,ne,de,U,te,j,xe,me,O,Z;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${hp}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",pe,!1),G===null){const B="webgl2";if(G=le(B,A),G===null)throw le(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(A){throw t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),lt("WebGLRenderer: "+A.message),A}function se(){ue=new TT(G),ue.init(),me=new h2(G,ue),Ae=new pT(G,ue,e,me),re=new c2(G,ue),Ae.reversedDepthBuffer&&f&&re.buffers.depth.setReversed(!0),N=G.createFramebuffer(),D=G.createFramebuffer(),H=G.createFramebuffer(),He=new bT(G),ye=new ZA,Fe=new f2(G,ue,re,ye,Ae,me,He),P=new wT(R),T=new P1(G),O=new hT(G,T),q=new AT(G,T,He,O),oe=new PT(G,q,T,O,He),te=new CT(G,Ae,Fe),ne=new mT(ye),ie=new KA(R,P,ue,Ae,O,ne),ve=new _2(R,ye),_e=new JA,ee=new r2(ue),U=new fT(R,P,re,oe,v,l),de=new u2(R,oe,Ae),Z=new x2(G,He,Ae,re),j=new dT(G,ue,He),xe=new RT(G,ue,He),He.programs=ie.programs,R.capabilities=Ae,R.extensions=ue,R.properties=ye,R.renderLists=_e,R.shadowMap=de,R.state=re,R.info=He}y!==Zn&&(C=new IT(y,t.width,t.height,a,r,s));const X=new g2(R,G);this.xr=X,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const A=ue.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ue.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(A){A!==void 0&&(Me=A,this.setSize(ge,Se,!1))},this.getSize=function(A){return A.set(ge,Se)},this.setSize=function(A,B,Q=!0){if(X.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=A,Se=B,t.width=Math.floor(A*Me),t.height=Math.floor(B*Me),Q===!0&&(t.style.width=A+"px",t.style.height=B+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(ge*Me,Se*Me).floor()},this.setDrawingBufferSize=function(A,B,Q){ge=A,Se=B,Me=Q,t.width=Math.floor(A*Q),t.height=Math.floor(B*Q),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(y===Zn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Y)},this.getViewport=function(A){return A.copy(ze)},this.setViewport=function(A,B,Q,$){A.isVector4?ze.set(A.x,A.y,A.z,A.w):ze.set(A,B,Q,$),re.viewport(Y.copy(ze).multiplyScalar(Yt()).round())},this.getScissor=function(A){return A.copy(it)},this.setScissor=function(A,B,Q,$){A.isVector4?it.set(A.x,A.y,A.z,A.w):it.set(A,B,Q,$),re.scissor(fe.copy(it).multiplyScalar(Yt()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(A){re.setScissorTest(Ye=A)},this.setOpaqueSort=function(A){Be=A},this.setTransparentSort=function(A){dt=A},this.getClearColor=function(A){return A.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,Q=!0){let $=0;if(A){let K=!1;if(k!==null){const we=k.texture.format;K=_.has(we)}if(K){const we=k.texture.type,Ie=h.has(we),Ee=U.getClearColor(),Ce=U.getClearAlpha(),Oe=Ee.r,Xe=Ee.g,Je=Ee.b;Ie?(m[0]=Oe,m[1]=Xe,m[2]=Je,m[3]=Ce,G.clearBufferuiv(G.COLOR,0,m)):(M[0]=Oe,M[1]=Xe,M[2]=Je,M[3]=Ce,G.clearBufferiv(G.COLOR,0,M))}else $|=G.COLOR_BUFFER_BIT}B&&($|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&($|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&G.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),U.dispose(),_e.dispose(),ee.dispose(),Fe.dispose(),ye.dispose(),P.dispose(),oe.dispose(),q.dispose(),O.dispose(),Z.dispose(),ie.dispose(),X.dispose(),X.removeEventListener("sessionstart",Yi),X.removeEventListener("sessionend",Ni),Vt.stop()};function ce(A){A.preventDefault(),h0("WebGLRenderer: Context Lost."),b=!0}function Le(){h0("WebGLRenderer: Context Restored."),b=!1;const A=He.autoReset,B=de.enabled,Q=de.autoUpdate,$=de.needsUpdate,K=de.type;se(),He.autoReset=A,de.enabled=B,de.autoUpdate=Q,de.needsUpdate=$,de.type=K}function pe(A){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function $e(A){const B=A.target;B.removeEventListener("dispose",$e),St(B)}function St(A){bt(A),ye.remove(A)}function bt(A){const B=ye.get(A).programs;B!==void 0&&(B.forEach(function(Q){ie.releaseProgram(Q)}),A.isShaderMaterial&&ie.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,Q,$,K,we){B===null&&(B=gt);const Ie=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ee=Px(A,B,Q,$,K);re.setMaterial($,Ie);let Ce=Q.index,Oe=1;if($.wireframe===!0){if(Ce=q.getWireframeAttribute(Q),Ce===void 0)return;Oe=2}const Xe=Q.drawRange,Je=Q.attributes.position;let De=Xe.start*Oe,je=(Xe.start+Xe.count)*Oe;we!==null&&(De=Math.max(De,we.start*Oe),je=Math.min(je,(we.start+we.count)*Oe)),Ce!==null?(De=Math.max(De,0),je=Math.min(je,Ce.count)):Je!=null&&(De=Math.max(De,0),je=Math.min(je,Je.count));const Wt=je-De;if(Wt<0||Wt===1/0)return;O.setup(K,$,Ee,Q,Ce);let Mt,vt=j;if(Ce!==null&&(Mt=T.get(Ce),vt=xe,vt.setIndex(Mt)),K.isMesh)$.wireframe===!0?(re.setLineWidth($.wireframeLinewidth*Yt()),vt.setMode(G.LINES)):vt.setMode(G.TRIANGLES);else if(K.isLine){let fn=$.linewidth;fn===void 0&&(fn=1),re.setLineWidth(fn*Yt()),K.isLineSegments?vt.setMode(G.LINES):K.isLineLoop?vt.setMode(G.LINE_LOOP):vt.setMode(G.LINE_STRIP)}else K.isPoints?vt.setMode(G.POINTS):K.isSprite&&vt.setMode(G.TRIANGLES);if(K.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))vt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const fn=K._multiDrawStarts,Ne=K._multiDrawCounts,yn=K._multiDrawCount,at=Ce?T.get(Ce).bytesPerElement:1,$r=ye.get($).currentProgram.getUniforms();for(let hn=0;hn<yn;hn++)$r.setValue(G,"_gl_DrawID",hn),vt.render(fn[hn]/at,Ne[hn])}else if(K.isInstancedMesh)vt.renderInstances(De,Wt,K.count);else if(Q.isInstancedBufferGeometry){const fn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ne=Math.min(Q.instanceCount,fn);vt.renderInstances(De,Wt,Ne)}else vt.render(De,Wt)};function Gt(A,B,Q,$){L!==null&&A.isNodeMaterial&&L.setObject($,A),Tt===!0&&ne.setState(A,Q,!1),A.transparent===!0&&A.side===Hi&&A.forceSinglePass===!1?(A.side=Pn,A.needsUpdate=!0,Po(A,B,$),A.side=gs,A.needsUpdate=!0,Po(A,B,$),A.side=Hi):Po(A,B,$)}this.compile=function(A,B,Q=null){Q===null&&(Q=A),L!==null&&L.renderStart(A,B,Q),w=ee.get(Q),w.init(B),x.push(w),Q.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),A!==Q&&A.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),qe=this.localClippingEnabled,Tt=ne.init(this.clippingPlanes,qe),Tt===!0&&ne.setGlobalState(this.clippingPlanes,B),L!==null&&de.render(w.state.shadowsArray,Q,B);const $=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const we=K.material;if(we)if(Array.isArray(we))for(let Ie=0;Ie<we.length;Ie++){const Ee=we[Ie];Gt(Ee,Q,B,K),$.add(Ee)}else Gt(we,Q,B,K),$.add(we)}),w=x.pop(),L!==null&&L.renderEnd(),$},this.compileAsync=function(A,B,Q=null){const $=this.compile(A,B,Q);return new Promise(K=>{function we(){if($.forEach(function(Ie){const Ce=ye.get(Ie).currentProgram;(Ce===void 0||Ce.isReady())&&$.delete(Ie)}),$.size===0){K(A);return}setTimeout(we,10)}ue.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Mn=null;function Vn(A){Mn&&Mn(A)}function Yi(){Vt.stop()}function Ni(){Vt.start()}const Vt=new mx;Vt.setAnimationLoop(Vn),typeof self<"u"&&Vt.setContext(self),this.setAnimationLoop=function(A){Mn=A,X.setAnimationLoop(A),A===null?Vt.stop():Vt.start()},X.addEventListener("sessionstart",Yi),X.addEventListener("sessionend",Ni),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;L!==null&&L.renderStart(A,B);const Q=X.enabled===!0&&X.isPresenting===!0,$=C!==null&&(k===null||Q)&&C.begin(R,k);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(X.cameraAutoUpdate===!0&&X.updateCamera(B),B=X.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,B,k),w=ee.get(A,x.length),w.init(B),w.state.textureUnits=Fe.getTextureUnits(),x.push(w),ut.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?wt.setFromArrayCamera(B):We.setFromProjectionMatrix(ut,Ri,B.reversedDepth),qe=this.localClippingEnabled,Tt=ne.init(this.clippingPlanes,qe),E=_e.get(A,g.length),E.init(),g.push(E),this.info.render.frame++,X.enabled===!0&&X.isPresenting===!0){const Ie=R.xr.getDepthSensingMesh();Ie!==null&&Wn(Ie,B,-1/0,R.sortObjects)}Wn(A,B,0,R.sortObjects),E.finish(),L!==null&&L.updateLights(w.state.lightsArray),R.sortObjects===!0&&E.sort(Be,dt),ot=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,ot&&U.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),Tt===!0&&ne.beginShadows();const K=w.state.shadowsArray;if(de.render(K,A,B),Tt===!0&&ne.endShadows(),($&&C.hasRenderPass())===!1){const Ie=E.opaque,Ee=E.transmissive;if(w.setupLights(),B.isArrayCamera){const Ce=B.cameras;if(Ee.length>0)for(let Oe=0,Xe=Ce.length;Oe<Xe;Oe++){const Je=Ce[Oe];ni(Ie,Ee,A,Je)}ot&&U.render(A);for(let Oe=0,Xe=Ce.length;Oe<Xe;Oe++){const Je=Ce[Oe];pi(E,A,Je,Je.viewport)}}else Ee.length>0&&ni(Ie,Ee,A,B),ot&&U.render(A),pi(E,A,B)}k!==null&&I===0&&(Fe.updateMultisampleRenderTarget(k),Fe.updateRenderTargetMipmap(k)),$&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,B),O.resetDefaultState(),F=-1,V=null,x.pop(),x.length>0?(w=x[x.length-1],Fe.setTextureUnits(w.state.textureUnits),Tt===!0&&ne.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,L!==null&&L.renderEnd()};function Wn(A,B,Q,$){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const Ie=B.isArrayCamera?wt:We;if(!A.frustumCulled||A.intersectsFrustum(Ie)){$&&xt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ut);const Ee=oe.update(A),Ce=A.material;Ce.visible&&E.push(A,Ee,Ce,Q,xt.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){const Ie=B.isArrayCamera?wt:We;if(!A.frustumCulled||A.intersectsFrustum(Ie)){const Ee=oe.update(A),Ce=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),xt.copy(A.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),xt.copy(Ee.boundingSphere.center)),xt.applyMatrix4(A.matrixWorld).applyMatrix4(ut)),Array.isArray(Ce)){const Oe=Ee.groups;for(let Xe=0,Je=Oe.length;Xe<Je;Xe++){const De=Oe[Xe],je=Ce[De.materialIndex];je&&je.visible&&E.push(A,Ee,je,Q,xt.z,De,B)}}else Ce.visible&&E.push(A,Ee,Ce,Q,xt.z,null,B)}}}const we=A.children;for(let Ie=0,Ee=we.length;Ie<Ee;Ie++)Wn(we[Ie],B,Q,$)}function pi(A,B,Q,$){const{opaque:K,transmissive:we,transparent:Ie}=A;w.setupLightsView(Q),Tt===!0&&ne.setGlobalState(R.clippingPlanes,Q),$&&re.viewport(Y.copy($)),K.length>0&&mi(K,B,Q),we.length>0&&mi(we,B,Q),Ie.length>0&&mi(Ie,B,Q),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function ni(A,B,Q,$){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[$.id]===void 0){const De=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[$.id]=new In(1,1,{generateMipmaps:!0,type:De?Ln:Zn,minFilter:Pr,samples:Math.max(4,Ae.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}const we=w.state.transmissionRenderTarget[$.id],Ie=$.viewport||Y;we.setSize(Ie.z*R.transmissionResolutionScale,Ie.w*R.transmissionResolutionScale);const Ee=R.getRenderTarget(),Ce=R.getActiveCubeFace(),Oe=R.getActiveMipmapLevel();R.setRenderTarget(we),R.getClearColor(J),ae=R.getClearAlpha(),ae<1&&R.setClearColor(16777215,.5),R.clear(),ot&&U.render(Q);const Xe=R.toneMapping;R.toneMapping=or;const Je=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),w.setupLightsView($),Tt===!0&&ne.setGlobalState(R.clippingPlanes,$),mi(A,Q,$),Fe.updateMultisampleRenderTarget(we),Fe.updateRenderTargetMipmap(we),ue.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let je=0,Wt=B.length;je<Wt;je++){const Mt=B[je],{object:vt,geometry:fn,material:Ne,group:yn}=Mt;if(Ne.side===Hi&&vt.layers.test($.layers)){const at=Ne.side;Ne.side=Pn,Ne.needsUpdate=!0,Xp(vt,Q,$,fn,Ne,yn),Ne.side=at,Ne.needsUpdate=!0,De=!0}}De===!0&&(Fe.updateMultisampleRenderTarget(we),Fe.updateRenderTargetMipmap(we))}R.setRenderTarget(Ee,Ce,Oe),R.setClearColor(J,ae),Je!==void 0&&($.viewport=Je),R.toneMapping=Xe}function mi(A,B,Q){const $=B.isScene===!0?B.overrideMaterial:null;for(let K=0,we=A.length;K<we;K++){const Ie=A[K],{object:Ee,geometry:Ce,group:Oe}=Ie;let Xe=Ie.material;Xe.allowOverride===!0&&$!==null&&(Xe=$),Ee.layers.test(Q.layers)&&Xp(Ee,B,Q,Ce,Xe,Oe)}}function Xp(A,B,Q,$,K,we){L!==null&&K.isNodeMaterial&&L.setObject(A,K),A.onBeforeRender(R,B,Q,$,K,we),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(R,B,Q,$,A,we),K.transparent===!0&&K.side===Hi&&K.forceSinglePass===!1?(K.side=Pn,K.needsUpdate=!0,R.renderBufferDirect(Q,B,$,K,A,we),K.side=gs,K.needsUpdate=!0,R.renderBufferDirect(Q,B,$,K,A,we),K.side=Hi):R.renderBufferDirect(Q,B,$,K,A,we),A.onAfterRender(R,B,Q,$,K,we)}function qp(A){let B=0;for(const Q of A)Q.texture!==null&&B++;return B}function Po(A,B,Q){B.isScene!==!0&&(B=gt);const $=ye.get(A),K=w.state.lights,we=w.state.shadowsArray,Ie=K.state.version,Ee=ie.getParameters(A,K.state,we,B,Q,w.state.lightProbeGridArray),Ce=ie.getProgramCacheKey(Ee);let Oe=$.programs;$.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,$.fog=B.fog;const Xe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;$.envMap=P.get(A.envMap||$.environment,Xe),$.envMapRotation=$.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Oe===void 0&&(A.addEventListener("dispose",$e),Oe=new Map,$.programs=Oe,$.programVariants=new Map);let Je=Oe.get(Ce);if(Je!==void 0){if($.currentProgram===Je&&$.lightsStateVersion===Ie)return $p(A,Ee),Je}else Ee.uniforms=ie.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,Q,Ee),A.onBeforeCompile(Ee,R),Je=ie.acquireProgram(Ee,Ce),Oe.set(Ce,Je),$.uniforms=Ee.uniforms;const De=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(De.clippingPlanes=ne.uniform),$p(A,Ee),$.needsLights=Ix(A),$.lightsStateVersion=Ie,$.needsLights&&(De.ambientLightColor.value=K.state.ambient,De.lightProbe.value=K.state.probe,De.sunLights.value=K.state.sun,De.sunLightShadows.value=K.state.sunShadow,De.directionalLights.value=K.state.directional,De.directionalLightShadows.value=K.state.directionalShadow,De.spotLights.value=K.state.spot,De.spotLightShadows.value=K.state.spotShadow,De.rectAreaLights.value=K.state.rectArea,De.ltc_1.value=K.state.rectAreaLTC1,De.ltc_2.value=K.state.rectAreaLTC2,De.pointLights.value=K.state.point,De.pointLightShadows.value=K.state.pointShadow,De.hemisphereLights.value=K.state.hemi,De.sunShadowMatrix.value=K.state.sunShadowMatrix,De.sunShadowCascade.value=K.state.sunShadowCascade,De.directionalShadowMatrix.value=K.state.directionalShadowMatrix,De.spotLightMatrix.value=K.state.spotLightMatrix,De.spotLightMap.value=K.state.spotLightMap,De.pointShadowMatrix.value=K.state.pointShadowMatrix),$.numLightProbeGrids=qp(w.state.lightProbeGridArray),$.currentProgram=Je,$.uniformsList=null,Je}function Cx(A,B,Q,$,K){const we=ye.get(A),Ie=we.currentProgram.id+","+$+","+K;let Ee=we.programVariants.get(Ie);return Ee===void 0?(Ee=Po(A,B,Q),we.programVariants.set(Ie,Ee)):(we.currentProgram=Ee,we.uniformsList=null,we.outputColorSpace=$,we.toneMapping=K),Ee}function Yp(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=gu.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function $p(A,B){const Q=ye.get(A);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function Px(A,B,Q,$,K){B.isScene!==!0&&(B=gt),Fe.resetTextureUnits();const we=B.fog,Ie=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?B.environment:null,Ee=k===null?R.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:tt.workingColorSpace,Ce=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Oe=P.get($.envMap||Ie,Ce),Xe=$.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Je=!!Q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),De=!!Q.morphAttributes.position,je=!!Q.morphAttributes.normal,Wt=!!Q.morphAttributes.color;let Mt=or;$.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Mt=R.toneMapping);const vt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,fn=vt!==void 0?vt.length:0,Ne=ye.get($),yn=w.state.lights;if(Tt===!0&&(qe===!0||A!==V)){const It=A===V&&$.id===F;ne.setState($,A,It)}let at=!1,$r=!1;$.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==yn.state.version||K.isBatchedMesh&&Ne.batching===!1||!K.isBatchedMesh&&Ne.batching===!0||K.isBatchedMesh&&Ne.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ne.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ne.instancing===!1||!K.isInstancedMesh&&Ne.instancing===!0||K.isSkinnedMesh&&Ne.skinning===!1||!K.isSkinnedMesh&&Ne.skinning===!0||K.isInstancedMesh&&Ne.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ne.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ne.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ne.instancingMorph===!1&&K.morphTexture!==null||Ne.envMap!==Oe||$.fog===!0&&Ne.fog!==we||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ne.numPlanes||Ne.numIntersection!==ne.numIntersection)||Ne.vertexAlphas!==Xe||Ne.vertexTangents!==Je||Ne.morphTargets!==De||Ne.morphNormals!==je||Ne.morphColors!==Wt||Ne.morphTargetsCount!==fn||Ne.numLightProbeGrids!==qp(w.state.lightProbeGridArray)?at=!0:(Ne.outputColorSpace!==Ee||Ne.toneMapping!==Mt)&&($r=!0):(at=!0,Ne.__version=$.version);let hn=Ne.currentProgram;(at===!0||$r===!0)&&(hn=$r===!0?Cx($,B,K,Ee,Mt):Po($,B,K),L&&$.isNodeMaterial&&L.onUpdateProgram($,hn,Ne));let Ja=!1,pr=!1,Kr=!1;const rt=hn.getUniforms(),on=Ne.uniforms;if(re.useProgram(hn.program)&&(Ja=!0,pr=!0,Kr=!0),$.id!==F&&(F=$.id,pr=!0),Ja||V!==A){re.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),rt.setValue(G,"projectionMatrix",A.projectionMatrix),rt.setValue(G,"viewMatrix",A.matrixWorldInverse);const tn=rt.map.cameraPosition;tn!==void 0&&tn.setValue(G,Ht.setFromMatrixPosition(A.matrixWorld)),Ae.logarithmicDepthBuffer&&rt.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&rt.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),V!==A&&(V=A,pr=!0,Kr=!0)}if(Ne.needsLights&&(yn.state.sunShadowMap.length>0&&rt.setValue(G,"sunShadowMap",yn.state.sunShadowMap,Fe),yn.state.directionalShadowMap.length>0&&rt.setValue(G,"directionalShadowMap",yn.state.directionalShadowMap,Fe),yn.state.spotShadowMap.length>0&&rt.setValue(G,"spotShadowMap",yn.state.spotShadowMap,Fe),yn.state.pointShadowMap.length>0&&rt.setValue(G,"pointShadowMap",yn.state.pointShadowMap,Fe)),K.isSkinnedMesh){rt.setOptional(G,K,"bindMatrix"),rt.setOptional(G,K,"bindMatrixInverse");const It=K.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),rt.setValue(G,"boneTexture",It.boneTexture,Fe))}K.isBatchedMesh&&(rt.setOptional(G,K,"batchingTexture"),rt.setValue(G,"batchingTexture",K._matricesTexture,Fe),rt.setOptional(G,K,"batchingIdTexture"),rt.setValue(G,"batchingIdTexture",K._indirectTexture,Fe),rt.setOptional(G,K,"batchingColorTexture"),K._colorsTexture!==null&&rt.setValue(G,"batchingColorTexture",K._colorsTexture,Fe));const gi=Q.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&te.update(K,Q,hn),(pr||Ne.receiveShadow!==K.receiveShadow)&&(Ne.receiveShadow=K.receiveShadow,rt.setValue(G,"receiveShadow",K.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&B.environment!==null&&(on.envMapIntensity.value=B.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=M2()),pr){if(rt.setValue(G,"toneMappingExposure",R.toneMappingExposure),Ne.needsLights&&Lx(on,Kr),we&&$.fog===!0&&ve.refreshFogUniforms(on,we),ve.refreshMaterialUniforms(on,$,Me,Se,w.state.transmissionRenderTarget[A.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){const It=S;let tn=0;for(const $i of w.state.lightProbeGridArray)$i.texture!==null&&(It.textures[tn]=$i.texture,It.min[tn]=$i.boundingBox.min,It.max[tn]=$i.boundingBox.max,It.resolution[tn]=$i.resolution,tn++);for(const $i in It)It[$i].length=tn;on.probesSH.value=It.textures,on.probesMin.value=It.min,on.probesMax.value=It.max,on.probesResolution.value=It.resolution}gu.upload(G,Yp(Ne),on,Fe)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(gu.upload(G,Yp(Ne),on,Fe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&rt.setValue(G,"center",K.center),rt.setValue(G,"modelViewMatrix",K.modelViewMatrix),rt.setValue(G,"normalMatrix",K.normalMatrix),rt.setValue(G,"modelMatrix",K.matrixWorld),$.uniformsGroups!==void 0){const It=$.uniformsGroups;for(let tn=0,$i=It.length;tn<$i;tn++){const Zp=It[tn];Z.update(Zp,hn),Z.bind(Zp,hn)}}return hn}function Lx(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Ix(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(A,B,Q){const $=ye.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ye.get(A.texture).__webglTexture=B,ye.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Q,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){const Q=ye.get(A);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,Q=0){k=A,z=B,I=Q;let $=null,K=!1,we=!1;if(A){const Ee=ye.get(A);if(Ee.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(G.FRAMEBUFFER,Ee.__webglFramebuffer),Y.copy(A.viewport),fe.copy(A.scissor),Ue=A.scissorTest,re.viewport(Y),re.scissor(fe),re.setScissorTest(Ue),F=-1;return}else if(Ee.__webglFramebuffer===void 0)Fe.setupRenderTarget(A);else if(Ee.__hasExternalTextures)Fe.rebindTextures(A,ye.get(A.texture).__webglTexture,ye.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Xe=A.depthTexture;if(Ee.__boundDepthTexture!==Xe){if(Xe!==null&&ye.has(Xe)&&(A.width!==Xe.image.width||A.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(A)}}const Ce=A.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(we=!0);const Oe=ye.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Oe[B])?$=Oe[B][Q]:$=Oe[B],K=!0):A.samples>0&&Fe.useMultisampledRTT(A)===!1?$=ye.get(A).__webglMultisampledFramebuffer:Array.isArray(Oe)?$=Oe[Q]:$=Oe,Y.copy(A.viewport),fe.copy(A.scissor),Ue=A.scissorTest}else Y.copy(ze).multiplyScalar(Me).floor(),fe.copy(it).multiplyScalar(Me).floor(),Ue=Ye;if(Q!==0&&($=N),re.bindFramebuffer(G.FRAMEBUFFER,$)&&re.drawBuffers(A,$),re.viewport(Y),re.scissor(fe),re.setScissorTest(Ue),K){const Ee=ye.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ee.__webglTexture,Q)}else if(we){const Ee=B;for(let Ce=0;Ce<A.textures.length;Ce++){const Oe=ye.get(A.textures[Ce]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ce,Oe.__webglTexture,Q,Ee)}}else if(A!==null&&Q!==0){const Ee=ye.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ee.__webglTexture,Q)}F=-1};function Kp(A){const B=ye.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=Ae.textureFormatReadable(A.format),B.__typeReadable=Ae.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,Q,$,K,we,Ie,Ee=0){if(!(A&&A.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ce=Ce[Ie],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){re.bindFramebuffer(G.FRAMEBUFFER,Ce);try{const Oe=A.textures[Ee],Xe=Oe.format,Je=Oe.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ee);const De=Kp(Oe);if(De.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-$&&Q>=0&&Q<=A.height-K&&G.readPixels(B,Q,$,K,me.convert(Xe),me.convert(Je),we)}finally{const Oe=k!==null?ye.get(k).__webglFramebuffer:null;re.bindFramebuffer(G.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(A,B,Q,$,K,we,Ie,Ee=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ce=Ce[Ie],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(B>=0&&B<=A.width-$&&Q>=0&&Q<=A.height-K){re.bindFramebuffer(G.FRAMEBUFFER,Ce);const Oe=A.textures[Ee],Xe=Oe.format,Je=Oe.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ee);const De=Kp(Oe);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const je=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,je),G.bufferData(G.PIXEL_PACK_BUFFER,we.byteLength,G.STREAM_READ),G.readPixels(B,Q,$,K,me.convert(Xe),me.convert(Je),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);const Wt=k!==null?ye.get(k).__webglFramebuffer:null;re.bindFramebuffer(G.FRAMEBUFFER,Wt);const Mt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Gy(G,Mt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,je),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,we),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(je),G.deleteSync(Mt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,Q=0){const $=Math.pow(2,-Q),K=Math.floor(A.image.width*$),we=Math.floor(A.image.height*$),Ie=B!==null?B.x:0,Ee=B!==null?B.y:0;Fe.setTexture2D(A,0),G.copyTexSubImage2D(G.TEXTURE_2D,Q,0,0,Ie,Ee,K,we),re.unbindTexture()},this.copyTextureToTexture=function(A,B,Q=null,$=null,K=0,we=0){let Ie,Ee,Ce,Oe,Xe,Je,De,je,Wt;const Mt=A.isCompressedTexture?A.mipmaps[we]:A.image;if(Q!==null)Ie=Q.max.x-Q.min.x,Ee=Q.max.y-Q.min.y,Ce=Q.isBox3?Q.max.z-Q.min.z:1,Oe=Q.min.x,Xe=Q.min.y,Je=Q.isBox3?Q.min.z:0;else{const rt=Math.pow(2,-K);Ie=Math.floor(Mt.width*rt),Ee=Math.floor(Mt.height*rt),A.isDataArrayTexture?Ce=Mt.depth:A.isData3DTexture?Ce=Math.floor(Mt.depth*rt):Ce=1,Oe=0,Xe=0,Je=0}$!==null?(De=$.x,je=$.y,Wt=$.z):(De=0,je=0,Wt=0);const vt=me.convert(B.format),fn=me.convert(B.type);let Ne;B.isData3DTexture?(Fe.setTexture3D(B,0),Ne=G.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Fe.setTexture2DArray(B,0),Ne=G.TEXTURE_2D_ARRAY):(Fe.setTexture2D(B,0),Ne=G.TEXTURE_2D),re.activeTexture(G.TEXTURE0),re.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,B.flipY),re.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),re.pixelStorei(G.UNPACK_ALIGNMENT,B.unpackAlignment);const yn=re.getParameter(G.UNPACK_ROW_LENGTH),at=re.getParameter(G.UNPACK_IMAGE_HEIGHT),$r=re.getParameter(G.UNPACK_SKIP_PIXELS),hn=re.getParameter(G.UNPACK_SKIP_ROWS),Ja=re.getParameter(G.UNPACK_SKIP_IMAGES);re.pixelStorei(G.UNPACK_ROW_LENGTH,Mt.width),re.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Mt.height),re.pixelStorei(G.UNPACK_SKIP_PIXELS,Oe),re.pixelStorei(G.UNPACK_SKIP_ROWS,Xe),re.pixelStorei(G.UNPACK_SKIP_IMAGES,Je);const pr=A.isDataArrayTexture||A.isData3DTexture,Kr=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const rt=ye.get(A),on=ye.get(B),gi=ye.get(rt.__renderTarget),It=ye.get(on.__renderTarget);re.bindFramebuffer(G.READ_FRAMEBUFFER,gi.__webglFramebuffer),re.bindFramebuffer(G.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let tn=0;tn<Ce;tn++)pr&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ye.get(A).__webglTexture,K,Je+tn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ye.get(B).__webglTexture,we,Wt+tn)),G.blitFramebuffer(Oe,Xe,Oe+Ie,Xe+Ee,De,je,De+Ie,je+Ee,G.DEPTH_BUFFER_BIT,G.NEAREST);re.bindFramebuffer(G.READ_FRAMEBUFFER,null),re.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||ye.has(A)){const rt=ye.get(A),on=ye.get(B);re.bindFramebuffer(G.READ_FRAMEBUFFER,D),re.bindFramebuffer(G.DRAW_FRAMEBUFFER,H);for(let gi=0;gi<Ce;gi++)pr?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,rt.__webglTexture,K,Je+gi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,rt.__webglTexture,K),Kr?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,on.__webglTexture,we,Wt+gi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,on.__webglTexture,we),K!==0?G.blitFramebuffer(Oe,Xe,Oe+Ie,Xe+Ee,De,je,De+Ie,je+Ee,G.COLOR_BUFFER_BIT,G.NEAREST):Kr?G.copyTexSubImage3D(Ne,we,De,je,Wt+gi,Oe,Xe,Ie,Ee):G.copyTexSubImage2D(Ne,we,De,je,Oe,Xe,Ie,Ee);re.bindFramebuffer(G.READ_FRAMEBUFFER,null),re.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Kr?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(Ne,we,De,je,Wt,Ie,Ee,Ce,vt,fn,Mt.data):B.isCompressedArrayTexture?G.compressedTexSubImage3D(Ne,we,De,je,Wt,Ie,Ee,Ce,vt,Mt.data):G.texSubImage3D(Ne,we,De,je,Wt,Ie,Ee,Ce,vt,fn,Mt):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,we,De,je,Ie,Ee,vt,fn,Mt.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,we,De,je,Mt.width,Mt.height,vt,Mt.data):G.texSubImage2D(G.TEXTURE_2D,we,De,je,Ie,Ee,vt,fn,Mt);re.pixelStorei(G.UNPACK_ROW_LENGTH,yn),re.pixelStorei(G.UNPACK_IMAGE_HEIGHT,at),re.pixelStorei(G.UNPACK_SKIP_PIXELS,$r),re.pixelStorei(G.UNPACK_SKIP_ROWS,hn),re.pixelStorei(G.UNPACK_SKIP_IMAGES,Ja),we===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&G.generateMipmap(Ne),re.unbindTexture()},this.initRenderTarget=function(A){ye.get(A).__webglFramebuffer===void 0&&Fe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Fe.setTextureCube(A,0):A.isData3DTexture?Fe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Fe.setTexture2DArray(A,0):Fe.setTexture2D(A,0),re.unbindTexture()},this.resetState=function(){z=0,I=0,k=null,re.reset(),O.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}const vu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class bo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const E2=new Up(-1,1,1,-1,0,1);class w2 extends en{constructor(){super(),this.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new mt([0,2,0,0,2,0],2))}}const T2=new w2;class Op{constructor(e){this._mesh=new ft(T2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,E2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class A2 extends bo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Bn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ga.clone(e.uniforms),this.material=new Bn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Op(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ag extends bo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class R2 extends bo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class b2{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new ke);this._width=i.width,this._height=i.height,t=new In(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ln}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new A2(vu),this.copyPass.material.blending=cs,this.timer=new R1}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ag!==void 0&&(o instanceof ag?i=!0:o instanceof R2&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ke);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class C2 extends bo{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new be}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const P2={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new be(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Mo extends bo{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new ke(e.x,e.y):new ke(256,256),this.clearColor=new be(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new In(s,o,{type:Ln,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const d=new In(s,o,{type:Ln,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new In(s,o,{type:Ln,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=P2;this.highPassUniforms=Ga.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Bn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new ke(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ga.clone(vu.uniforms),this.blendMaterial=new Bn({uniforms:this.copyUniforms,vertexShader:vu.vertexShader,fragmentShader:vu.fragmentShader,premultipliedAlpha:!0,blending:Gr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new be,this._oldClearAlpha=1,this._basic=new Li,this._fsQuad=new Op(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ke(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Mo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Mo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new Bn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new ke(.5,.5)},direction:{value:new ke(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Bn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Mo.BlurDirectionX=new ke(1,0);Mo.BlurDirectionY=new ke(0,1);const Hl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class L2 extends bo{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ga.clone(Hl.uniforms),this.material=new fx({name:Hl.name,uniforms:this.uniforms,vertexShader:Hl.vertexShader,fragmentShader:Hl.fragmentShader}),this._fsQuad=new Op(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},tt.getTransfer(this._outputColorSpace)===ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===dp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===pp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===pc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_p?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===gp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const fi=[{name:"Washington",sound:"Kick",color:16734780,css:"#ff9a80",action:"secondary",key:"G",button:"LT"},{name:"Jefferson",sound:"Snare",color:16758062,css:"#ffc861",action:"jump",key:"Space",button:"A"},{name:"Roosevelt",sound:"Hi-hat",color:3135668,css:"#6be8cd",action:"dash",key:"Shift",button:"B"},{name:"Lincoln",sound:"Bass",color:7310335,css:"#a9b9ff",action:"use",key:"E",button:"X"}],Ax=[-12.9,-4.3,4.3,12.9],Pt=4,Ze=16,Gl=48,Tf=60,lg=-.4;class I2{constructor(e,t,i){this.arrive=i,this.group=new bi,this.motes=[],this.chips=[],this.position=new Float32Array(Gl*3).fill(-999),this.color=new Float32Array(Gl*3),this.geometry=new en,this.tints=fi.map(s=>new be(s.color)),this.put=new zt,this.nextMote=0,this.nextChip=0;for(let s=0;s<Gl;s+=1)this.motes.push({age:9,life:1,voice:0,from:new W,to:new W,rise:0});for(let s=0;s<Tf;s+=1)this.chips.push({age:9,at:new W,speed:new W,size:.1,spin:0});this.geometry.setAttribute("position",new Qt(this.position,3)),this.geometry.setAttribute("color",new Qt(this.color,3));const r=new ox(this.geometry,new Lp({map:e,size:8,vertexColors:!0,transparent:!0,blending:Gr,depthWrite:!1,depthTest:!1,fog:!1}));r.frustumCulled=!1,this.stones=new oo(new Dp(1,0),new Fn({map:t.map,bumpMap:t.bump,color:13221810,roughness:.95}),Tf),this.stones.frustumCulled=!1,this.stones.castShadow=!0,this.group.add(r,this.stones),this.clear()}clear(){for(const e of this.motes)e.age=9;for(const e of this.chips)e.age=9}mote(e,t,i,r){const s=this.motes[this.nextMote];return this.nextMote=(this.nextMote+1)%Gl,s.age=0,s.life=i,s.voice=e,s.rise=r,s.from.copy(t),s}fly(e,t,i){this.mote(e,t,.36,2.2).to.copy(i)}drop(e,t){const i=this.mote(e,t,.3,.5);i.to.copy(t),i.to.y-=1.6,i.to.z+=1.2}shake(e){for(let t=0;t<10;t+=1){const i=this.chips[this.nextChip];this.nextChip=(this.nextChip+1)%Tf,i.age=0,i.at.set(e.x+(Math.random()-.5)*5.4,e.y+(t%2===0?3.4:-1.4)+Math.random(),e.z-.2+Math.random()*.8),i.speed.set((Math.random()-.5)*3,1+Math.random()*2.6,1.4+Math.random()*1.6),i.size=.07+Math.random()*.13,i.spin=(Math.random()-.5)*14}}update(e){this.motes.forEach((t,i)=>{if(t.age>t.life){this.position[i*3+1]=-999;return}t.age+=e;const r=Math.min(1,t.age/t.life),s=r*r*(3-2*r);this.position[i*3]=t.from.x+(t.to.x-t.from.x)*s,this.position[i*3+1]=t.from.y+(t.to.y-t.from.y)*s+Math.sin(r*Math.PI)*t.rise,this.position[i*3+2]=t.from.z+(t.to.z-t.from.z)*s+Math.sin(r*Math.PI)*1.5;const o=this.tints[t.voice],a=2.2*(1-r*r*.7);this.color[i*3]=o.r*a,this.color[i*3+1]=o.g*a,this.color[i*3+2]=o.b*a,t.age>t.life&&t.rise>1&&this.arrive(t.voice)}),this.chips.forEach((t,i)=>{t.age+=e,t.age<1.6&&(t.speed.y-=20*e,t.at.addScaledVector(t.speed,e),t.at.y<lg&&t.speed.y<0&&(t.at.y=lg,t.speed.set(t.speed.x*.4,-t.speed.y*.3,t.speed.z*.4))),this.put.position.copy(t.at),this.put.rotation.set(t.age*t.spin,t.age*t.spin*.7,0),this.put.scale.setScalar(t.age<1.6?t.size*Math.min(1,(1.6-t.age)*4):0),this.put.updateMatrix(),this.stones.setMatrixAt(i,this.put.matrix)}),this.stones.instanceMatrix.needsUpdate=!0,this.geometry.getAttribute("position").needsUpdate=!0,this.geometry.getAttribute("color").needsUpdate=!0}}const kp=4096,Rx=new Float32Array(kp);{let n=9137;for(let e=0;e<kp;e+=1)n=Math.imul(n,1664525)+1013904223|0,Rx[e]=((n^n>>>15)>>>0)/4294967295}const ia=(n,e,t)=>Rx[(Math.imul(n,1327)^Math.imul(e,2659)^Math.imul(t,3803)^e>>3)&kp-1],ao=n=>n*n*(3-2*n),pt=(n,e,t)=>n+(e-n)*t,Et=(n,e,t)=>Math.max(e,Math.min(t,n)),Dt=(n,e,t)=>ao(Et((t-n)/(e-n),0,1));function Co(n,e,t){const i=Math.floor(n),r=Math.floor(e),s=Math.floor(t),o=ao(n-i),a=ao(e-r),l=ao(t-s),u=c=>pt(pt(ia(i,r,c),ia(i+1,r,c),o),pt(ia(i,r+1,c),ia(i+1,r+1,c),o),a);return pt(u(s),u(s+1),l)}function bn(n,e,t,i){let r=0,s=.5,o=1;for(let a=0;a<i;a+=1)r+=(Co(n*o,e*o,t*o+a*17)*2-1)*s,s*=.5,o*=2.03;return r}function li(n,e,t,i){const r=Math.floor(n),s=Math.floor(e),o=ao(n-r),a=ao(e-s),l=(u,c)=>ia((u%t+t)%t,(c%t+t)%t,i);return pt(pt(l(r,s),l(r+1,s),o),pt(l(r,s+1),l(r+1,s+1),o),a)}function D2(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const N2=.7,Vl=9,U2={kind:"none"};class F2{constructor(){this.x=0,this.y=0,this.free=!1,this.choice={kind:"pad",row:2,step:0},this.holding=!1,this.held=0,this.paint=null,this.painted="",this.wait=0,this.direction="",this.column=0,this.loose=!1,this.pending=!1,this.hopped=!1,this.travelled=0,this.dragged=!1}get captive(){return this.dragged&&!this.loose&&!this.hopped}reset(){this.choice={kind:"pad",row:2,step:0},this.free=!1,this.holding=!1,this.held=0,this.paint=null,this.painted="",this.pending=!1,this.hopped=!1,this.dragged=!1,this.wait=0,this.direction="",this.column=0}spot(e){const t=this.choice;return t.kind==="pad"?e.pads[t.row*Ze+t.step]:t.kind==="head"?e.heads[t.index]:t.kind==="sign"?e.signs[t.index]:t.kind==="sun"?e.sun:null}update(e,t,i,r,s,o){const a=t.held("primary"),l=t.pressed("primary");if(!this.free){const f=this.spot(i);f&&(this.x=f.x,this.y=f.y)}const u=t.look.x,c=t.look.y,d=Math.abs(u)+Math.abs(c)>1e-5;if(d){const f=t.device==="touch"?.0048:t.device==="gamepad"?.0024*(1280/Math.max(500,r)):.0024;this.x+=u/f,this.y-=c/f,this.travelled+=(Math.abs(u)+Math.abs(c))/f,this.free=!0,this.hopped=!1,t.device==="keyboard"&&!a&&!t.held("secondary")&&(this.loose=!0)}this.free&&(this.x=Et(this.x,s.left+Vl,s.right-Vl),this.y=Et(this.y,s.top+Vl,s.bottom-Vl)),this.holding&&this.choice.kind==="sun"?d&&o.slide((this.x-i.sunLeft)/Math.max(1,i.sunRight-i.sunLeft)):d&&!(this.choice.kind==="sign"&&this.holding)&&(this.choice=this.under(i)),this.hop(e,t,i,o),l&&(this.travelled=0,t.device==="keyboard"&&!this.loose&&!this.hopped&&this.choice.kind!=="sun"&&this.choice.kind!=="sign"?this.pending=!0:this.press(i,o)),a&&this.holding&&this.keepHolding(e,i,o),a||(this.pending&&this.travelled<5&&this.press(i,o),this.pending&&(this.dragged=!0),this.pending=!1,this.holding=!1,this.paint=null,this.painted="",this.held=Math.max(0,this.held-e*4))}press(e,t){const i=this.choice;this.holding=!0,this.held=0,i.kind==="pad"?(this.paint=!e.isOn(i.row,i.step),this.painted=`${i.row}:${i.step}`,t.pad(i.row,i.step,this.paint)):i.kind==="head"?t.head(i.index):i.kind==="sun"&&(t.grab(),this.x=e.sun.x,this.y=e.sun.y)}keepHolding(e,t,i){const r=this.choice;if(r.kind==="pad"&&this.paint!==null){const s=`${r.row}:${r.step}`;s!==this.painted&&(this.painted=s,t.isOn(r.row,r.step)!==this.paint&&i.pad(r.row,r.step,this.paint))}else r.kind==="sign"&&this.held<1&&(this.held=Math.min(1,this.held+e/N2),this.held>=1&&(this.holding=!1,this.held=0,i.sign(r.index)))}under(e){const{x:t,y:i}=this;if(Math.hypot(t-e.sun.x,i-e.sun.y)<Math.max(26,e.sun.w*1.5))return{kind:"sun"};for(let o=0;o<e.signs.length;o+=1){const a=e.signs[o];if(Math.abs(t-a.x)<a.w+3&&Math.abs(i-a.y)<Math.max(12,a.h))return{kind:"sign",index:o}}let r=-1,s=1.45;for(let o=0;o<e.pads.length;o+=1){const a=e.pads[o],l=Math.max(Math.abs(t-a.x)/a.w,Math.abs(i-a.y)/a.h);l<s&&(s=l,r=o)}if(r>=0)return{kind:"pad",row:Math.floor(r/Ze),step:r%Ze};for(let o=0;o<e.heads.length;o+=1){const a=e.heads[o];if(((t-a.x)/a.w)**2+((i-a.y)/a.h)**2<1.1)return{kind:"head",index:o}}return U2}hop(e,t,i,r){const s=t.move.x,o=t.move.y;if(Math.max(Math.abs(s),Math.abs(o))<.5){this.direction="",this.wait=0;return}const l=Math.abs(s)>Math.abs(o)?s>0?"right":"left":o>0?"up":"down";if(this.choice.kind==="none"&&(this.choice=this.closest(i)),this.choice.kind==="sun"&&(l==="left"||l==="right")){this.direction!==l&&(this.direction=l,r.grab()),this.free=!1,this.hopped=!0,r.slide(i.day+s*e*.42),this.x=i.sun.x,this.y=i.sun.y;return}if(l===this.direction){if(this.wait-=e,this.wait>0)return;this.wait=.085}else this.direction=l,this.wait=.3;if(this.hopped=!0,this.pending&&(this.pending=!1,this.press(i,r)),this.holding&&(this.choice.kind==="sign"||this.choice.kind==="sun"))return;const u=this.neighbour(l);if(this.holding&&this.choice.kind==="pad"&&u.kind!=="pad")return;this.choice=u,this.free=!1;const c=this.spot(i);c&&(this.x=c.x,this.y=c.y)}neighbour(e){const t=this.choice,i=e==="right"?1:e==="left"?-1:0;if(t.kind==="pad"){if(i!==0){const r=(t.step+i+Ze)%Ze;return this.column=r,{kind:"pad",row:t.row,step:r}}return this.column=t.step,e==="up"?t.row>0?{kind:"pad",row:t.row-1,step:t.step}:{kind:"head",index:Math.floor(t.step/4)}:t.row<Pt-1?{kind:"pad",row:t.row+1,step:t.step}:{kind:"sign",index:0}}if(t.kind==="head"){if(i!==0){const r=Et(t.index+i,0,3);return this.column=r*4+1,{kind:"head",index:r}}return e==="up"?{kind:"sun"}:{kind:"pad",row:0,step:this.column}}return t.kind==="sign"?e==="up"?{kind:"pad",row:Pt-1,step:this.column}:t:t.kind==="sun"?e==="down"?{kind:"head",index:Math.floor(this.column/4)}:t:{kind:"pad",row:0,step:0}}closest(e){let t=0,i=1/0;for(let r=0;r<e.pads.length;r+=1){const s=Math.hypot(e.pads[r].x-this.x,e.pads[r].y-this.y);s<i&&(i=s,t=r)}return{kind:"pad",row:Math.floor(t/Ze),step:t%Ze}}}const O2=5.2;class k2{constructor(e,t,i){this.room=e,this.burst=i,this.flash=0,this.glowing=0,this.flashColor=new be(16777215),this.geometry=new en,this.shells=[],this.tints=fi.map(r=>new be(r.color)),this.cursor=0,this.position=new Float32Array(e*3).fill(-999),this.color=new Float32Array(e*3),this.velocity=new Float32Array(e*3),this.base=new Float32Array(e*3),this.age=new Float32Array(e).fill(1),this.life=new Float32Array(e).fill(1),this.fall=new Float32Array(e),this.slow=new Float32Array(e),this.flicker=new Float32Array(e),this.geometry.setAttribute("position",new Qt(this.position,3)),this.geometry.setAttribute("color",new Qt(this.color,3)),this.points=new ox(this.geometry,new Lp({map:t,size:4.2,vertexColors:!0,transparent:!0,blending:Gr,depthWrite:!1,fog:!1})),this.points.frustumCulled=!1}launch(e,t,i,r,s,o){this.shells.push({x:e*.8,y:6,vx:e*.2/r,vy:(t-6)/r,wait:i,fuse:r,voice:s,size:o})}clear(){this.shells.length=0,this.age.set(this.life),this.position.fill(-999),this.flash=0,this.glowing=0}spark(e,t,i,r,s,o,a,l,u=.5,c=1.5,d=.4){const f=this.cursor;this.cursor=(this.cursor+1)%this.room,this.position[f*3]=e,this.position[f*3+1]=t,this.position[f*3+2]=-13,this.velocity[f*3]=i,this.velocity[f*3+1]=r,this.velocity[f*3+2]=s,this.base[f*3]=a.r*l,this.base[f*3+1]=a.g*l,this.base[f*3+2]=a.b*l,this.age[f]=0,this.life[f]=o,this.fall[f]=u,this.slow[f]=c,this.flicker[f]=d}open(e,t){const i=this.room>2e3?1:.45,{x:r,y:s,size:o}=e;if(e.voice===1){const a=Math.floor(120*i*o),l=.25+Math.random()*.5,u=Math.random()*Math.PI;for(let c=0;c<a;c+=1){const d=c/a*Math.PI*2,f=Math.cos(d)*11.5*o,p=Math.sin(d)*11.5*o*l;this.spark(r,s,f*Math.cos(u)-p*Math.sin(u),f*Math.sin(u)+p*Math.cos(u)+1,Math.sin(d)*6,1.3+Math.random()*.3,t,2.6)}this.ball(r,s,Math.floor(40*i*o),3.6*o,.9,Af,2.2,.5,1.5,.4)}else e.voice===2?(this.ball(r,s,Math.floor(110*i*o),8.4*o,.7,t,2.8,.3,2.6,1),this.ball(r,s,Math.floor(60*i*o),6*o,1,ug,2.4,.3,2.2,1)):e.voice===3?(this.ball(r,s,Math.floor(150*i*o),7.4*o,2.3,t,2.5,.62,1.7,.25),this.ball(r,s,Math.floor(50*i*o),5.2*o,2.5,Af,2,.62,1.7,.6)):(this.ball(r,s,Math.floor(180*i*o),10*o,1.5,t,2.4,.5,1.5,.4),this.ball(r,s,Math.floor(50*i*o),5*o,1.3,Af,2.2,.5,1.5,.4))}ball(e,t,i,r,s,o,a,l,u,c){for(let d=0;d<i;d+=1){const f=1-2*(d+.5)/i,p=Math.sqrt(1-f*f),v=d*2.39996,y=r*(.86+Math.random()*.2);this.spark(e,t,Math.cos(v)*p*y,f*y+1,Math.sin(v)*p*y,s*(.85+Math.random()*.4),o,a,l,u,c)}}update(e,t){this.glowing=Math.max(0,this.glowing-e*.55),this.flash+=(this.glowing-this.flash)*(1-Math.exp(-e*3)),t&&(this.flash=0);for(let i=this.shells.length-1;i>=0;i-=1){const r=this.shells[i];if(r.wait>0){r.wait-=e;continue}if(r.fuse-=e,r.x+=r.vx*e,r.y+=r.vy*e,this.spark(r.x,r.y,(Math.random()-.5)*.5,-1,0,.5,this.tints[r.voice%this.tints.length],1.6),r.fuse>0)continue;this.shells.splice(i,1);const s=this.tints[r.voice%this.tints.length];this.open(r,s),this.flashColor.lerp(s,.22).lerp(ug,.08),this.glowing=Math.min(1,this.glowing+.45*r.size),this.burst(r.voice,r.size)}for(let i=0;i<this.room;i+=1){if(this.age[i]>=this.life[i]){this.position[i*3+1]!==-999&&(this.position[i*3+1]=-999);continue}this.age[i]+=e;const r=Math.max(0,1-this.age[i]/this.life[i]),s=Math.exp(-e*this.slow[i]);this.velocity[i*3]*=s,this.velocity[i*3+1]=this.velocity[i*3+1]*s-O2*e*this.fall[i],this.velocity[i*3+2]*=s,this.position[i*3]+=this.velocity[i*3]*e,this.position[i*3+1]+=this.velocity[i*3+1]*e,this.position[i*3+2]+=this.velocity[i*3+2]*e;const o=r<this.flicker[i]&&!t?.35+Math.random()*1.2:1,a=Math.min(1,this.age[i]/.34),l=.05+.95*a*a,u=Math.pow(r,1.3)*o*l;this.color[i*3]=this.base[i*3]*u,this.color[i*3+1]=this.base[i*3+1]*u,this.color[i*3+2]=this.base[i*3+2]*u}this.geometry.getAttribute("position").needsUpdate=!0,this.geometry.getAttribute("color").needsUpdate=!0}}const Af=new be(1,.8,.5),ug=new be(1,1,1);function B2(n){if(n.solid)return"Every pad is lit. Full show!";if(n.full)return"Whole bar! Keep every step filled";if(n.lit===0)return"Light pads to build a beat";const e=n.resting;if(e.length===1)return`Bring in ${fi[e[0]].name}`;if(e.length===2)return`Bring in ${fi[e[0]].name} and ${fi[e[1]].name}`;if(e.length>2)return`Bring in ${e.length} more heads`;const t=Ze-n.covered;return t===1?"Fill the last silent step":`Fill ${t} silent steps for fireworks`}function z2(n){const e=n.resting;return e.length===Pt?"All pads are off. Start again anywhere.":e.length===1?`${fi[e[0]].name} fell silent, so the fireworks stop.`:"A step fell silent, so the fireworks stop."}function H2(n,e){return n===2?"The fireworks follow your beat. Change a pad and watch.":n===6?"The show grows the longer the bar stays whole.":n===12&&!e?"For the biggest show, light all 64 pads.":""}class G2{constructor(){this.given=0,this.quiet=0,this.reminded=0,this.slid=!1,this.sung=!1,this.carried=!1}reset(){this.given=0,this.quiet=0,this.reminded=0,this.slid=!1,this.sung=!1,this.carried=!1}did(e){this.quiet=0,e==="sun"&&(this.slid=!0),e==="head"&&(this.sung=!0)}next(e,t,i,r,s){return this.quiet+=e,this.given===0?(this.given=1,Rf(t,i)):i&&!this.carried?(this.carried=!0,Rf(t,i)):this.given===1&&r>=3&&(this.given=2,!this.slid)?cg(t):this.given===2&&r>=7&&(this.given=3,!this.sung)?fg(t):this.quiet>24&&this.reminded<3&&!s.full?(this.quiet=0,this.reminded+=1,this.reminded===1?Rf(t,i):this.reminded===2?cg(t):fg(t)):""}}function Rf(n,e){return n==="touch"?"Drag on the right to point at a pad, then tap Press.":n==="gamepad"?"Point at a pad and pull the right trigger to light it.":e?"Hold the mouse button and drag the pointer to a pad. Let go, then click.":"Click a pad to light it. Hold and drag to light a row."}function cg(n){return n==="touch"?"Point at the sun, hold Press and drag to change the tempo.":n==="gamepad"?"Point at the sun, hold the right trigger and slide it to change the tempo.":"Drag the sun across the sky to change the tempo."}function fg(n){return n==="touch"?"Tap Kick, Snare, Hi-hat or Bass to sing along.":n==="gamepad"?"Press the left trigger, A, B or X to sing along.":"Click a head to make it sing, or press G, Space, Shift or E."}const et=(n,e,t)=>{const i=Math.max(t-Math.abs(n-e),0)/t;return Math.min(n,e)-i*i*t*.25},ra=(n,e,t)=>-et(-n,e,t),Ct=(n,e,t,i,r,s)=>{const o=Math.sqrt((n/i)**2+(e/r)**2+(t/s)**2),a=Math.sqrt((n/(i*i))**2+(e/(r*r))**2+(t/(s*s))**2);return a<1e-6?-Math.min(i,r,s):o*(o-1)/a},Kt=(n,e,t,i,r,s,o,a,l,u,c)=>{const d=o-i,f=a-r,p=l-s,v=Math.max(0,Math.min(1,((n-i)*d+(e-r)*f+(t-s)*p)/(d*d+f*f+p*p)));return Math.hypot(n-i-d*v,e-r-f*v,t-s-p*v)-(u+(c-u)*v)};function V2(n,e,t){const i=Math.ceil((e.x1-e.x0)/t)+1,r=Math.ceil((e.y1-e.y0)/t)+1,s=Math.ceil((e.z1-e.z0)/t)+1,o=new Float32Array(i*r*s),a=(E,w,g)=>E+i*(w+r*g),l=E=>e.x0+E*t,u=E=>e.y0+E*t,c=E=>e.z0+E*t,d=4,f=t*d*.5*Math.sqrt(3)*1.5;for(let E=0;E<s;E+=d)for(let w=0;w<r;w+=d)for(let g=0;g<i;g+=d){const x=(d-1)/2,C=n(l(g+x),u(w+x),c(E+x)),R=Math.abs(C)>f;for(let b=E;b<Math.min(s,E+d);b+=1)for(let L=w;L<Math.min(r,w+d);L+=1)for(let N=g;N<Math.min(i,g+d);N+=1)o[a(N,L,b)]=R?C:n(l(N),u(L),c(b))}const p=new Int32Array(i*r*s).fill(-1),v=[],y=[],_=new Float32Array(8);for(let E=0;E<s-1;E+=1)for(let w=0;w<r-1;w+=1)for(let g=0;g<i-1;g+=1){let x=0;for(let N=0;N<8;N+=1)_[N]=o[a(g+(N&1),w+(N>>1&1),E+(N>>2&1))],_[N]<0&&(x+=1);if(x===0||x===8)continue;let C=0,R=0,b=0,L=0;for(let N=0;N<8;N+=1)for(let D=1;D<8;D<<=1){const H=N|D;if(H===N||_[N]<0==_[H]<0)continue;const z=_[N]/(_[N]-_[H]);C+=(N&1)+(D===1?z:0),R+=(N>>1&1)+(D===2?z:0),b+=(N>>2&1)+(D===4?z:0),L+=1}p[a(g,w,E)]=v.length/3,v.push(l(g+C/L),u(w+R/L),c(E+b/L))}const h=(E,w,g,x,C)=>{E<0||w<0||g<0||x<0||(C?y.push(E,g,w,E,x,g):y.push(E,w,g,E,g,x))};for(let E=1;E<s-1;E+=1)for(let w=1;w<r-1;w+=1)for(let g=1;g<i-1;g+=1){const x=o[a(g,w,E)]<0;x!==o[a(g+1,w,E)]<0&&h(p[a(g,w-1,E-1)],p[a(g,w,E-1)],p[a(g,w,E)],p[a(g,w-1,E)],!x),x!==o[a(g,w+1,E)]<0&&h(p[a(g-1,w,E-1)],p[a(g-1,w,E)],p[a(g,w,E)],p[a(g,w,E-1)],!x),x!==o[a(g,w,E+1)]<0&&h(p[a(g-1,w-1,E)],p[a(g,w-1,E)],p[a(g,w,E)],p[a(g-1,w,E)],!x)}const m=new en,M=new Float32Array(v.length),S=t*.6;for(let E=0;E<v.length;E+=3){const w=v[E],g=v[E+1],x=v[E+2],C=n(w+S,g,x)-n(w-S,g,x),R=n(w,g+S,x)-n(w,g-S,x),b=n(w,g,x+S)-n(w,g,x-S),L=Math.hypot(C,R,b)||1;M[E]=C/L,M[E+1]=R/L,M[E+2]=b/L}return m.setAttribute("position",new mt(v,3)),m.setAttribute("normal",new Qt(M,3)),m.setIndex(y),m}const Ti=-1.72,An=1.02,yc=n=>(e,t,i)=>{const r=Math.abs(e);let s=Ct(e,t-1.35,i+.7,2.55,2.95,2.9);s=et(s,Ct(e,t+.35,i-.35,n.cheek,3,2.35),.9),s=et(s,Ct(e,t+2.5+An*.6,i-.75,n.jaw+.45,1.75+An*.3,1.75),.9),s=et(s,Ct(e,t+3.35+An,i-1.75,n.jaw*.72,.72,.85),.8),n.chin>0&&(s=et(s,Ct(e,t+3.4+An,i-2.25,.62,.5,.45*n.chin),.5)),s=et(s,Kt(e,t,i,0,-3.2,-.9,0,-7.4,-1.4,1.75,2.5),1.3),s=et(s,Ct(r-1.32,t+.35,i-1.75,.78,.6,.75),.6),s=ra(s,Ct(r-.98,t-.42,i-3.05,.78,.55,.72*n.socket),.45),s=et(s,Kt(r,t,i,.32,1.02,2.5,1.7,1.02,1.95,n.brow,n.brow*.8),.4);const o=Ct(r-.98,t-.4,i-1.95,.56,.5,.52);s=Math.min(s,o),s=et(s,Kt(r,t,i,.5,.62,2.42,1.48,.6,2.28,.13,.12),.12),s=et(s,Kt(r,t,i,.55,.14,2.36,1.42,.16,2.24,.1,.09),.12),s=ra(s,Ct(r-.98,t-.38,i-2.52,.2,.21,.22),.06);const a=-.55-n.noseLength;return s=et(s,Kt(e,t,i,0,.85,2.42,0,a,3.35,.26,.36*n.noseWidth),.35),s=et(s,Ct(r-.36*n.noseWidth,t-a+.08,i-2.9,.28,.26,.42),.22),s=ra(s,Ct(r-.24,t-a+.38,i-3.05,.13,.16,.2),.08),s=ra(s,Ct(e,t-Ti+An*.52,i-2.3,n.lipWidth,An*.6,1.5),.16),s=et(s,Kt(r,t,i,0,Ti+.1,2.72,n.lipWidth,Ti-.18,2.12,.24,.13),.18),s=et(s,Kt(r,t,i,0,Ti-An-.16,2.62,n.lipWidth*.92,Ti-An*.78,2.08,.27,.13),.2),s},W2=()=>{const n=yc({cheek:2.15,jaw:1.35,chin:1,noseLength:.55,noseWidth:1.05,brow:.36,socket:1,lipWidth:.95});return(e,t,i)=>{const r=Math.abs(e);let s=n(e,t,i);return s=et(s,Ct(e,t-2.3,i+1.2,2.85,2.35,2.7),.25),s=et(s,Ct(r-2.35,t-.9,i+.4,.75,1.5,1.2),.35),s=et(s,Ct(r-2.45,t+.75,i+.5,.8,.75,1.2),.18),s=et(s,Ct(r-2.3,t+1.95,i+.75,.72,.62,1.1),.18),s=et(s,Ct(e,t+7.2,i+.9,4.1,2.2,2.3),.6),s=et(s,Kt(r,t,i,.5,-7.6,1.6,1.9,-5.4,.6,.5,.34),.25),s}},X2=()=>{const n=yc({cheek:1.98,jaw:1.12,chin:1.25,noseLength:.4,noseWidth:.9,brow:.3,socket:.85,lipWidth:.88});return(e,t,i)=>{const r=Math.abs(e);let s=n(e,t,i);return s=et(s,Ct(e-.15,t-2.75,i+.7,2.85,2.2,2.75),.2),s=et(s,Kt(e,t,i,.5,3.35,2.05,-1.7,2.45,1.85,.55,.5),.2),s=et(s,Kt(e,t,i,.7,3.35,2,2,2.2,1.5,.5,.45),.2),s=et(s,Kt(r,t,i,2.25,2.1,.7,2.4,-1.9,0,.72,.55),.25),s=et(s,Kt(r,t,i,2.55,.9,.1,2.35,-2.6,-.6,.6,.5),.15),s}},q2=()=>{const n=yc({cheek:2.35,jaw:1.62,chin:.6,noseLength:.28,noseWidth:1.2,brow:.42,socket:.95,lipWidth:.98});return(e,t,i)=>{const r=Math.abs(e);let s=n(e,t,i);s=et(s,Ct(e,t-2.5,i+1,2.75,2.15,2.75),.2),s=et(s,Ct(r-2.5,t-.35,i+.35,.32,.75,.5),.12),s=et(s,Kt(r,t,i,.18,-1.38,3.02,.85,-1.62,2.72,.36,.36),.14),s=et(s,Kt(r,t,i,.85,-1.62,2.72,1.5,-2,2.1,.34,.14),.14);const o=Math.hypot(Math.hypot(r-.98,t-.36)-.74,i-2.62+(r-.98)*.28)-.085;return s=Math.min(s,o),s=Math.min(s,Kt(e,t,i,-.28,.5,2.92,.28,.5,2.92,.09,.09)),s}},Y2=()=>{const n=yc({cheek:1.92,jaw:1.25,chin:0,noseLength:.5,noseWidth:1.12,brow:.46,socket:1.25,lipWidth:.92});return(e,t,i)=>{const r=Math.abs(e);let s=n(e,t,i);return s=ra(s,Ct(r-1.95,t+1.35,i-1.9,.5,.85,.7),.5),s=et(s,Ct(e,t-2.75,i+.8,2.6,2.15,2.6),.2),s=et(s,Kt(e,t,i,-.9,3.6,1.85,1.75,2.7,1.6,.62,.45),.25),s=et(s,Kt(e,t,i,-1,3.5,1.75,-2,2.4,1.1,.5,.45),.25),s=et(s,Ct(r-2.35,t-.1,i+.1,.34,.95,.6),.12),s=et(s,Kt(r,t,i,2,-.6,.7,1.55,-3-An*.8,1.2,.42,.72),.2),s=et(s,Kt(r,t,i,1.4,-3.1-An*.9,1.4,0,-3.75-An,2.25,.72,.85),.3),s=et(s,Ct(e,t+4.4+An,i-1.95,.95,.75,.75),.35),s}},$2=[W2,X2,q2,Y2],hg=[{x:-12.9,y:6.9,z:1.5,turn:.2,lean:0},{x:-4.3,y:7.2,z:.7,turn:.08,lean:-.07},{x:4.3,y:6.5,z:.2,turn:-.06,lean:.02},{x:12.9,y:6.7,z:1.1,turn:-.24,lean:.03}],dg=[.2,.17,.12,.42];function K2(n,e,t){if(e>=Ti)return 0;const i=1-Dt(.95,2.6,Math.abs(n))*.75,r=Dt(-1.2,1.1,t),s=Dt(-6.4,-4.6,e),o=i*r*s;return Math.min(Ti-e,An)*o*.985}function Z2(n,e,t,i){const r=Math.abs(e);let s=1-.62*(1-Dt(.13,.25,Math.hypot(r-.98,t-.38,(i-2.4)*.6)));const o=.84+(Co(e*5.2,t*1.1,i*5.2)-.5)*.34;let a=Dt(2.2,2.9,t+(1.6-i)*.35);return n===1&&(a=Math.max(a,Dt(1.75,2.05,r))),n===2&&(a=Math.max(a,(1-Dt(.42,.62,Math.abs(t+1.55+r*.22)))*Dt(2,2.4,i+r*.5)*(1-Dt(1.4,1.7,r)))),n===3&&(a=Math.max(a,1-Dt(-3.35,-2.95,t),Dt(1.5,1.8,r)*(1-Dt(-.9,-.4,t)))),s*=pt(1,o,a),s}function Q2(n,e,t,i){const r=V2(n,{x0:-4.4,x1:4.4,y0:-7.6,y1:5.4,z0:-2,z1:4},t),s=r.getAttribute("position"),o=r.getAttribute("normal"),a=s.count,l=new Float32Array(a*3),u=new Float32Array(a*3),c=new Float32Array(a*2),d=new Float32Array(a*3);for(let f=0;f<a;f+=1){const p=o.getX(f),v=o.getY(f),y=o.getZ(f);let _=s.getX(f),h=s.getY(f),m=s.getZ(f);const M=Et(n(_+p*.28,h+v*.28,m+y*.28)/.28,0,1),S=Et(n(_+p*1,h+v*1,m+y*1)/1,0,1),E=.22+.78*Math.pow(M*.55+S*.45,1.25),w=bn(_*.9+i,h*.9,m*.9,3)*.13+bn(_*3.1+i,h*2.3,m*3.1,2)*.05;_+=p*w,h+=v*w,m+=y*w;const g=K2(_,h,m);l[f*3]=_,l[f*3+1]=h+g,l[f*3+2]=m,u[f*3+1]=-g,c[f*2]=_*.105+m*.06+i*.31,c[f*2+1]=h*.105;const x=Dt(.62,.86,Co(_*1.5+i,h*.16,3))*Dt(-1,.4,y)*.2,C=E*(1-x)*Z2(e,s.getX(f),s.getY(f),s.getZ(f))*(.95+bn(_*.5,h*.5,m*.5+i,2)*.22);d[f*3]=C,d[f*3+1]=C*.965,d[f*3+2]=C*.915}return r.setAttribute("position",new Qt(l,3)),r.setAttribute("uv",new Qt(c,2)),r.setAttribute("color",new Qt(d,3)),r.morphAttributes.position=[new Qt(u,3)],r.morphTargetsRelative=!0,r}function J2(n,e,t,i){const r=n.quality==="low"?.18:n.quality==="medium"?.155:.135,s=[],o=[],a=[],l=[],u=[],c=[],d=[0,0,0,0],f=[0,0,0,0],p=[0,0,0,0],v=new Di(2,2);return fi.forEach((y,_)=>{const h=hg[_],m=new bi;m.position.set(h.x,h.y,h.z),m.rotation.set(h.lean,h.turn,0),m.scale.set(1.24,1.1,1.14);const M=new Fn({map:t.map,bumpMap:t.bump,bumpScale:2.2,roughness:.92,metalness:0,vertexColors:!0,emissive:y.color,emissiveIntensity:0}),S=new ft(Q2($2[_](),_,r,_*9.7),M);S.castShadow=!0,S.receiveShadow=!0,S.morphTargetInfluences=[0],m.add(S);const E=new ft(new Za(1,20,12),new Li({color:new be(y.color).multiplyScalar(2.4)}));E.position.set(0,Ti-An*.5,1.15),E.scale.set(.72,.001,.2),m.add(E);const w=new w1(y.color,0,9,1.8);w.position.set(0,Ti-An*.5,3.3),m.add(w),e.add(m),m.updateMatrixWorld(!0);const g=new Li({map:i,color:y.color,transparent:!0,opacity:0,blending:Gr,depthWrite:!1}),x=new ft(v,g);x.visible=!1,m.add(x),c.push({mesh:x,material:g,age:1}),s.push({group:m,mouth:m.localToWorld(new W(0,Ti-.4,3.2)),centre:m.localToWorld(new W(0,0,2.6))}),o.push(S),a.push(M),l.push(E),u.push(w)}),{list:s,sing(y,_){d[y]=Math.max(d[y],_),f[y]=dg[y],c[y].age=0},touch(y){p[y]=1},update(y,_,h,m,M,S){for(let E=0;E<s.length;E+=1){f[E]-=y,f[E]<=0&&(d[E]=Math.max(0,d[E]-y/(dg[E]*.9+.05)));const w=d[E],g=o[E].morphTargetInfluences;g&&(g[0]+=(w-g[0])*Math.min(1,y*(w>g[0]?60:24)));const x=g?g[0]:0;l[E].scale.y=Math.max(.001,x*.42),u[E].intensity=x*(26+m*22),p[E]=Math.max(0,p[E]-y*3);const C=p[E]*.12+(h===E?.085+(M?0:Math.sin(_*5)*.02):0)+x*.05;a[E].emissiveIntensity+=(C-a[E].emissiveIntensity)*Math.min(1,y*14),s[E].group.rotation.x=hg[E].lean-(M?0:x*.034),s[E].group.rotation.z=M?0:S*(E%2===0?1:-1)*.032;const R=c[E];R.age=Math.min(1,R.age+y*2.6),R.mesh.visible=R.age<1,R.mesh.position.set(0,Ti-.6,3.6+R.age*1.4),R.mesh.scale.setScalar(1+R.age*2.4),R.material.opacity=(1-R.age)*(1-R.age)*.4}}}}function j2(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new en;l.morphTargetsRelative=a;let u=0;for(let c=0;c<n.length;++c){const d=n[c];let f=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const v in d.attributes){if(!i.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;s[v]===void 0&&(s[v]=[]),s[v].push(d.attributes[v]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const v in d.morphAttributes){if(!r.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[v].length!==n[0].morphAttributes[v].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+v+'" morph attribute.'),null;o[v]===void 0&&(o[v]=[]),o[v].push(d.morphAttributes[v]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let v;if(t)v=d.index.count;else if(d.attributes.position!==void 0)v=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,v,c),u+=v}}if(t){let c=0;const d=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let v=0;v<p.count;++v)d.push(p.getX(v)+c);c+=n[f].attributes.position.count}l.setIndex(d)}for(const c in s){const d=pg(s[c]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,d)}for(const c in o){const d=o[c][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<d;++f){const p=[];for(let y=0;y<o[c].length;++y)p.push(o[c][y][f]);const v=pg(p);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(v)}}}return l}function pg(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const o=new e(s),a=new Qt(o,t,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const d=l/t;for(let f=0,p=c.count;f<p;f++)for(let v=0;v<t;v++){const y=c.getComponent(f,v);a.setComponent(f+d,v,y)}}else o.set(c.array,l);l+=c.count*t}return r!==void 0&&(a.gpuType=r),a}function Bp(n,e,t){const i=n.canvas2d(e,e),r=n.canvas2d(e,e),s=i.getContext("2d"),o=r.getContext("2d");if(s&&o){const l=s.createImageData(e,e),u=o.createImageData(e,e);for(let c=0;c<e;c+=1)for(let d=0;d<e;d+=1){const f=t(d/e,c/e),p=(c*e+d)*4;l.data[p]=Et(f.r,0,1)*255,l.data[p+1]=Et(f.g,0,1)*255,l.data[p+2]=Et(f.b,0,1)*255,l.data[p+3]=255;const v=Et(f.h,0,1)*255;u.data[p]=v,u.data[p+1]=v,u.data[p+2]=v,u.data[p+3]=255}s.putImageData(l,0,0),o.putImageData(u,0,0)}const a=(l,u)=>{const c=new mc(l);return c.wrapS=ka,c.wrapT=ka,c.anisotropy=4,u&&(c.colorSpace=Rn),c};return{map:a(i,!0),bump:a(r,!1)}}function eR(n){return Bp(n,384,(e,t)=>{const i=li(e*6,t*6,6,1)*.6+li(e*14,t*14,14,2)*.4,r=li(e*170,t*170,170,3),s=li(e*230,t*230,230,4),o=li(e*72,t*5,5*72,5),a=Math.abs(li(e*7,t*5,35,6)-.5);let l=.74+(i-.5)*.2+(r-.5)*.14+(o-.5)*.06;return s>.86&&(l-=.16),a<.01&&(l-=.07),{r:l*1.02,g:l*.985,b:l*.94,h:.5+(i-.5)*.4+(r-.5)*.25+(o-.5)*.4-(a<.012?.3:0)}})}function tR(n){return Bp(n,256,(e,t)=>{const i=li(e*5,t*5,5,11)*.7+li(e*13,t*13,13,12)*.3,r=li(e*90,t*90,90,13),s=Et((i-.3)*1.7,0,1),o=.66+(r-.5)*.22+(i-.5)*.12;return{r:o*(.74-s*.2),g:o*(.63+s*.02),b:o*(.42-s*.12),h:.3+r*.5+i*.2}})}function mg(n){return Bp(n,128,(e,t)=>{const i=li(e*44,t*9,396,21),r=li(e*8,t*8,8,22),s=.45+i*.5+(r-.5)*.3;return{r:s*.6,g:s*.76,b:s*.56,h:i}})}function nR(n){const e=n.canvas2d(128,128),t=e.getContext("2d");if(t){const i=t.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.18,"rgba(255,255,255,0.75)"),i.addColorStop(.45,"rgba(255,255,255,0.2)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.fillRect(0,0,128,128)}return new mc(e)}function iR(n,e){const r=n.canvas2d(512,160),s=r.getContext("2d");if(s){s.fillStyle="#4a2f1d",s.fillRect(0,0,512,160);for(let a=0;a<160;a+=2){const l=li(a*.31,3,97,31);s.fillStyle=l>.5?`rgba(120,78,46,${((l-.5)*.8).toFixed(2)})`:`rgba(20,10,4,${((.5-l)*.8).toFixed(2)})`,s.fillRect(0,a,512,2)}s.strokeStyle="rgba(255,226,170,0.55)",s.lineWidth=6,s.strokeRect(12,12,488,136),s.font="700 84px system-ui, -apple-system, Segoe UI, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(0,0,0,0.6)",s.fillText(e,512/2,160/2+2,440),s.fillStyle="#ffe9bf",s.fillText(e,512/2,160/2+6,440)}const o=new mc(r);return o.colorSpace=Rn,o.anisotropy=8,o}function rR(n,e,t){const i=n.canvas2d(128,128),r=i.getContext("2d");r&&(r.fillStyle="#231d1c",r.fillRect(0,0,128,128),r.strokeStyle=t,r.fillStyle=t,r.lineWidth=9,r.lineCap="round",r.lineJoin="round",r.beginPath(),e===0?(r.arc(64,64,38,0,Math.PI*2),r.stroke(),r.beginPath(),r.arc(64,64,13,0,Math.PI*2),r.fill()):e===1?(r.ellipse(64,46,38,15,0,0,Math.PI*2),r.moveTo(26,46),r.lineTo(26,82),r.ellipse(64,82,38,15,0,Math.PI,0,!0),r.lineTo(102,46),r.stroke()):e===2?(r.moveTo(24,54),r.quadraticCurveTo(64,28,104,54),r.moveTo(24,70),r.quadraticCurveTo(64,96,104,70),r.moveTo(64,20),r.lineTo(64,108),r.stroke()):(r.moveTo(18,64),r.bezierCurveTo(34,10,50,10,64,64),r.bezierCurveTo(78,118,94,118,110,64),r.stroke()));const s=new mc(i);return s.colorSpace=Rn,s.anisotropy=4,s}const va=.62,sR=n=>{const e=Dt(17,46,Math.abs(n+1));return pt(11,5.4,e)+bn(n*.17,4,1,4)*2.6+bn(n*.9,9,2,2)*.5};function oR(n){const e=n==="low"?190:n==="medium"?270:340,t=n==="low"?46:n==="medium"?66:84,i=130,r=[],s=[],o=[],a=[];for(let c=0;c<=t;c+=1){const d=c/t*1.35;for(let f=0;f<=e;f+=1){const v=(f/e-.5)*i,y=sR(v),_=Math.min(1,d),h=Math.max(0,d-1);let m=pt(-3,y,_)-h*h*26,M=0;for(const C of Ax)M+=Math.exp(-((v-C)**2)/11-(m-5)**2/26);const S=Math.abs(bn(v*.33+bn(v*.4,m*.25,5,2)*1.4,m*.07,7,3));let E=-m*.24-.4-h*34+M*1.5;E+=bn(v*.12,m*.12,3,3)*5*Dt(15,26,Math.abs(v)),E+=bn(v*.55,m*.42,4,4)*1.7,E-=(1-Dt(0,.09,S))*.9,m+=bn(v*.8,m*.8,12,2)*.5*_;const w=Et(.62+bn(v*.55,m*.42,4,4)*.8,.3,1)*pt(.5,1,Dt(0,.09,S)),g=1-Dt(.58,.82,Co(v*.9,m*.09,6))*.32,x=w*g*.98;r.push(v,m,E),s.push(v*.09,m*.09-h*2),o.push(x,x*.955,x*.9)}}const l=e+1;for(let c=0;c<t;c+=1)for(let d=0;d<e;d+=1){const f=c*l+d;a.push(f,f+1,f+l,f+1,f+l+1,f+l)}const u=new en;return u.setAttribute("position",new mt(r,3)),u.setAttribute("uv",new mt(s,2)),u.setAttribute("color",new mt(o,3)),u.setIndex(a),u.computeVertexNormals(),u}function aR(){const n=new Np(1,1),e=n.getAttribute("position");for(let t=0;t<e.count;t+=1){const i=e.getX(t),r=e.getY(t),s=e.getZ(t),o=1+bn(i*1.1+3,r*1.1,s*1.1,2)*.75;e.setXYZ(t,i*o,r*o*.8,s*o)}return n.computeVertexNormals(),n}function lR(){const n=[],e=new vc(.07,.13,1.1,6).translate(0,.45,0);n.push(e);for(let i=0;i<5;i+=1){const r=new Ip(.92-i*.15,1.15-i*.08,9,2,!0).translate(0,1.15+i*.58,0),s=r.getAttribute("position");for(let o=0;o<s.count;o+=1){const a=1+(Co(s.getX(o)*6+i,s.getY(o)*5,s.getZ(o)*6)-.5)*.55;s.setXYZ(o,s.getX(o)*a,s.getY(o),s.getZ(o)*a)}n.push(r)}const t=j2(n)||e;return t.computeVertexNormals(),t}function gg(n,e,t){const i=new Di(420,60,210,1),r=i.getAttribute("position");for(let s=0;s<r.count;s+=1){const o=r.getX(s),a=n+bn(o*.022,t,0,4)*n*1.1+Co(o*.8,t,2)*.7;r.setXYZ(s,o,r.getY(s)>0?a:-46,e)}return i.computeVertexNormals(),i}function uR(n,e,t){const i=new Fn({map:t.map,bumpMap:t.bump,bumpScale:3,roughness:.95,vertexColors:!0}),r=new ft(oR(n.quality),i);r.castShadow=!0,r.receiveShadow=!0,e.add(r);const s=D2(41),o=new zt,a=new be,l=new Fn({map:t.map,bumpMap:t.bump,bumpScale:2,roughness:.95}),u=new oo(aR(),l,n.quality==="low"?170:330);for(let z=0;z<u.count;z+=1){const I=s(),k=(s()-.5)*74,F=.22+Math.pow(s(),3)*1.25;o.position.set(k,.9-I*1.5+(Math.abs(k)>18?.5:0),1.2+I*2.2),o.rotation.set(s()*6,s()*6,s()*6),o.scale.set(F*(.8+s()*.5),F,F),o.updateMatrix(),u.setMatrixAt(z,o.matrix);const V=.62+s()*.3;u.setColorAt(z,a.setRGB(V,V*.96,V*.9))}u.castShadow=!0,u.receiveShadow=!0,e.add(u);const c=mg(n);c.map.repeat.set(60,6),c.bump.repeat.set(60,6);const d=new ft(gg(4.5,-34,3),new Fn({map:c.map,bumpMap:c.bump,color:7309930,roughness:1})),f=new ft(gg(7.5,-62,8),new Fn({map:c.map,bumpMap:c.bump,color:8229792,roughness:1}));e.add(d,f);const p=new bi;e.add(p);const v=tR(n),y=new Di(260,210,130,84);y.rotateX(-Math.PI/2);const _=y.getAttribute("position");for(let z=0;z<_.count;z+=1){const I=_.getX(z),k=_.getZ(z)+104;_.setXYZ(z,I,bn(I*.12,k*.12,5,3)*.9*Dt(0,6,k)-k*.1+Dt(19,40,Math.abs(I))*3*(1-Dt(0,18,k)),k)}y.computeVertexNormals();const h=y.getAttribute("uv");for(let z=0;z<h.count;z+=1)h.setXY(z,_.getX(z)*.08,_.getZ(z)*.08);const m=new Fn({map:v.map,bumpMap:v.bump,bumpScale:2,roughness:1}),M=new ft(y,m);M.receiveShadow=!0,p.add(M);const S=new Di(156,1,156,12),E=S.getAttribute("position"),w=S.getAttribute("uv");for(let z=0;z<E.count;z+=1){const I=E.getX(z),k=E.getY(z)+.5,F=Dt(17.4,21,Math.abs(I));E.setXYZ(z,I,k,bn(I*.3,k*3,6,3)*1.6*F-1.1*(1-F)),w.setXY(z,I*.08,k*.8)}S.computeVertexNormals();const g=new ft(S,m);g.receiveShadow=!0,e.add(g);const x=mg(n);x.map.repeat.set(3,3),x.bump.repeat.set(3,3);const C=new Fn({map:x.map,bumpMap:x.bump,bumpScale:2,color:10466712,roughness:.95,side:Hi}),R=lR(),b=[],L=(z,I,k)=>{const F=new oo(R,C,I);for(let V=0;V<I;V+=1){const Y=k(V);o.position.set(Y.x,Y.y,Y.z),o.rotation.set((s()-.5)*.08,s()*6,(s()-.5)*.08),o.scale.set(Y.size*(.85+s()*.3),Y.size*(.9+s()*.4),Y.size),o.updateMatrix(),F.setMatrixAt(V,o.matrix);const fe=.55+s()*.4;F.setColorAt(V,a.setRGB(fe*.95,fe,fe*.85))}return F.castShadow=!0,F.receiveShadow=!0,z.add(F),b.push(F),F},N=n.quality==="low"?.5:1,D=(z,I)=>(s()<.5?-1:1)*(z+Math.pow(s(),.8)*(I-z));L(e,Math.floor(70*N),()=>({x:D(22,58),y:-.4,z:2+s()*3,size:1+s()*.9})),L(p,Math.floor(90*N),()=>{const z=D(20.5,62),I=s()*9;return{x:z,y:1.6-I*.25,z:I,size:1.1+s()*1.1}}),L(p,Math.floor(40*N),()=>{const z=9+s()*16;return{x:D(21,62),y:-.5-z*.1,z,size:.8+s()*.8}}),L(p,Math.floor(60*N),()=>{const z=30+s()*60;return{x:(s()-.5)*150,y:-.6-z*.1,z,size:.75+s()*.6}});const H=new W(0,.35,3.3);return{setFoot(z,I){p.position.set(0,z,I);const k=Math.hypot(z-H.y,I-H.z);g.position.set(0,z,I),g.rotation.set(Math.atan2(H.z-I,H.y-z),0,0),g.scale.set(1,k,1)},update(z,I,k){for(const F of b)F.scale.y=I?1:1+k*.045;I||(C.bumpScale=2+Math.sin(z*.6)*.2)}}}const Fs="#fdf3df",Mr="system-ui, -apple-system, Segoe UI, sans-serif";function cR(n){const e=n.getContext("2d");e&&e.clearRect(0,0,n.width,n.height)}function Wl(n,e,t,i,r,s){n.beginPath(),n.moveTo(e+s,t),n.arcTo(e+i,t,e+i,t+r,s),n.arcTo(e+i,t+r,e,t+r,s),n.arcTo(e,t+r,e,t,s),n.arcTo(e,t,e+i,t,s),n.closePath()}function fR(n,e){const t=n.getContext("2d");if(!t)return;const{layout:i,board:r,controls:s}=e;t.clearRect(0,0,n.width,n.height);const o=i.free,a=i.shape!=="wide",l=a?12:Et(Math.round(i.height/58),14,19);t.textBaseline="middle",t.textAlign="left",t.lineJoin="round";const u=r.heads.length>1?Math.abs(r.heads[1].x-r.heads[0].x):120;e.names.forEach((E,w)=>{const g=fi[w],x=e.device==="keyboard"?g.key:e.device==="gamepad"?g.button:"",C=!a&&u>l*11;t.font=`600 ${l}px ${Mr}`;const R=t.measureText(g.name).width;t.font=`700 ${l}px ${Mr}`;const b=x&&u>84?`${g.sound}  ${x}`:g.sound,L=t.measureText(b).width,N=9,D=C?R+8+L:Math.max(R,L),H=Math.min(D+N*2,u-2),z=C?l+12:l*2+10,I=Et(E.x-H/2,o.left+2,o.right-H-2),k=Et(Math.min(E.y-z/2,e.lampLine-z),o.top+2,o.bottom-z-2);t.fillStyle="rgba(24, 18, 22, 0.8)",Wl(t,I,k,H,z,7),t.fill(),e.voice[w]>.05&&(t.globalAlpha=Math.min(1,e.voice[w]),t.strokeStyle=g.css,t.lineWidth=2,t.stroke(),t.globalAlpha=1),C?(t.font=`600 ${l}px ${Mr}`,t.fillStyle=Fs,t.fillText(g.name,I+N,k+z/2+.5),t.font=`700 ${l}px ${Mr}`,t.fillStyle=g.css,t.fillText(b,I+N+R+8,k+z/2+.5)):(t.textAlign="center",t.font=`600 ${l}px ${Mr}`,t.fillStyle=Fs,t.fillText(g.name,I+H/2,k+5+l/2,H-6),t.font=`700 ${l}px ${Mr}`,t.fillStyle=g.css,t.fillText(b,I+H/2,k+6+l*1.5,H-6),t.textAlign="left")});const c=r.sun,d=s.choice.kind==="sun";t.fillStyle=Fs,t.strokeStyle="rgba(24, 18, 22, 0.55)",t.lineWidth=1,e.path.forEach((E,w)=>{Math.hypot(E.x-c.x,E.y-c.y)<c.w*1.9||(t.globalAlpha=d?1:.6,t.beginPath(),t.arc(E.x,E.y,(w%11===0?3:1.6)+(d?.8:0),0,Math.PI*2),t.fill(),t.stroke())}),t.globalAlpha=1,t.font=`700 ${l}px ${Mr}`;const f=d?`Slow  ${e.bpm} BPM  Fast`:`${e.bpm} BPM`,p=t.measureText(f).width+18,v=l+10,y=c.x+c.w*1.9+6,_=c.x-c.w*1.9-6-p,h=y+p>o.right-4&&_<o.left+4,m=h?Et(c.x-p/2,o.left+4,o.right-p-4):y+p<=o.right-4?y:_,M=Et(h?c.y-c.w*1.75-8-v:c.y-v/2,o.top+2,o.bottom-v);t.fillStyle="rgba(24, 18, 22, 0.8)",Wl(t,m,M,p,v,v/2),t.fill(),t.fillStyle=Fs,t.fillText(f,m+9,M+v/2+.5);const S=s.spot(r);if(S){const E=s.choice.kind;if(t.strokeStyle=Fs,t.lineWidth=2.5,t.shadowColor="rgba(0, 0, 0, 0.75)",t.shadowBlur=4,E==="sun")t.beginPath(),t.arc(S.x,S.y,S.w*1.75,0,Math.PI*2),t.stroke();else if(E==="head"){const w=S.x-S.w,g=S.x+S.w,x=S.y-S.h,C=S.y+S.h,R=Math.min(S.w,S.h)*.28;t.beginPath(),t.moveTo(w,x+R),t.lineTo(w,x),t.lineTo(w+R,x),t.moveTo(g-R,x),t.lineTo(g,x),t.lineTo(g,x+R),t.moveTo(g,C-R),t.lineTo(g,C),t.lineTo(g-R,C),t.moveTo(w+R,C),t.lineTo(w,C),t.lineTo(w,C-R),t.stroke()}else Wl(t,S.x-S.w-1,S.y-S.h-1,S.w*2+2,S.h*2+2,4),t.stroke();if(t.shadowBlur=0,E==="sign")if(s.held>0)t.fillStyle="rgba(253, 243, 223, 0.9)",t.fillRect(S.x-S.w,S.y+S.h-4,S.w*2*s.held,4);else{const w=e.device==="touch"?"Hold Press":e.device==="gamepad"?"Hold RT":"Hold click or F";t.font=`700 ${l}px ${Mr}`;const g=t.measureText(w).width+14,x=Math.min(S.x+S.w+8,o.right-g-4);t.fillStyle="rgba(24, 18, 22, 0.86)",Wl(t,x,S.y-l/2-4,g,l+8,6),t.fill(),t.fillStyle=Fs,t.fillText(w,x+7,S.y+.5)}}s.free&&(t.beginPath(),t.arc(s.x,s.y,s.holding?5:7,0,Math.PI*2),t.fillStyle=s.holding?"#ffd27a":"rgba(253, 243, 223, 0.95)",t.fill(),t.lineWidth=2.5,t.strokeStyle="rgba(24, 18, 22, 0.9)",t.stroke())}const qo=new W;function ri(n,e,t,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;qo.copy(e),qo[i]=0,qo.normalize();const u=.5*o/(o+a),c=1-qo.angleTo(n)/l;return Math.sign(qo[t])===1?c*u:a/(o+a)+u+u*(1-c)}class Js extends Ms{constructor(e=1,t=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new W,u=new W,c=new W(e,t,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,v=d.length/6,y=new W,_=.5/o;for(let h=0,m=0;h<d.length;h+=3,m+=2)switch(l.fromArray(d,h),u.copy(l),u.x-=Math.sign(u.x)*_,u.y-=Math.sign(u.y)*_,u.z-=Math.sign(u.z)*_,u.normalize(),d[h+0]=c.x*Math.sign(l.x)+u.x*s,d[h+1]=c.y*Math.sign(l.y)+u.y*s,d[h+2]=c.z*Math.sign(l.z)+u.z*s,f[h+0]=u.x,f[h+1]=u.y,f[h+2]=u.z,Math.floor(h/v)){case 0:y.set(1,0,0),p[m+0]=ri(y,u,"z","y",s,i),p[m+1]=1-ri(y,u,"y","z",s,t);break;case 1:y.set(-1,0,0),p[m+0]=1-ri(y,u,"z","y",s,i),p[m+1]=1-ri(y,u,"y","z",s,t);break;case 2:y.set(0,1,0),p[m+0]=1-ri(y,u,"x","z",s,e),p[m+1]=ri(y,u,"z","x",s,i);break;case 3:y.set(0,-1,0),p[m+0]=1-ri(y,u,"x","z",s,e),p[m+1]=1-ri(y,u,"z","x",s,i);break;case 4:y.set(0,0,1),p[m+0]=1-ri(y,u,"x","y",s,e),p[m+1]=1-ri(y,u,"y","x",s,t);break;case 5:y.set(0,0,-1),p[m+0]=ri(y,u,"x","y",s,e),p[m+1]=1-ri(y,u,"y","x",s,t);break}}static fromJSON(e){return new Js(e.width,e.height,e.depth,e.segments,e.radius)}}const $u={y:.1,z:4.2},is=1.1,bx=2.9,rs=2,Bs=n=>{const e=is+Pt*rs*n+bx;return{y:$u.y-e*Math.cos(va),z:$u.z+e*Math.sin(va)}},Yo=n=>(n-7.5)*1.95+1.05+(Math.floor(n/4)-1.5)*.22,_a=[{words:"Clear pads",x:0}];function hR(n,e,t,i){const r=new bi;r.position.set(0,$u.y,$u.z),r.rotation.x=-va,e.add(r);const s=new Ms(35.9,1,1.4),o=s.getAttribute("uv");for(let b=0;b<o.count;b+=1)o.setXY(b,o.getX(b)*3.2,o.getY(b)*1.1);const a=new ft(s,new Fn({map:t.map,bumpMap:t.bump,bumpScale:2,color:7169376,roughness:.95}));a.receiveShadow=!0,a.castShadow=!0,r.add(a);const l=Pt*Ze,u=new Js(1.8,1.8,.7,2,.14),c=new oo(u,new Fn({map:t.map,bumpMap:t.bump,bumpScale:1.2,roughness:.85}),l);c.castShadow=!0,c.receiveShadow=!0;const d=new oo(new Js(1.36,1.36,.16,2,.07),new Li({color:16777215}),l),f=new oo(new Za(.26,12,8),new Li({color:16777215}),Ze);c.frustumCulled=!1,d.frustumCulled=!1,f.frustumCulled=!1,r.add(c,d,f);const p=new Li({color:16773320,map:i,transparent:!0,opacity:.4,blending:Gr,depthWrite:!1}),v=new ft(new Di(1,1),p);r.add(v);const y=fi.map((b,L)=>{const N=new ft(new Js(1.75,1.75,.6,2,.14),new Fn({map:rR(n,L,b.css),roughness:.6,emissive:b.color,emissiveIntensity:.05}));return N.castShadow=!0,r.add(N),N}),_=_a.map(b=>{const L=iR(n,b.words),N=new ft(new Js(8.4,2.4,.34,2,.1),new Fn({map:L,roughness:.8,emissive:16777215,emissiveMap:L,emissiveIntensity:.12}));return N.castShadow=!0,r.add(N),N}),h=fi.map(b=>new be(b.color)),m=new Float32Array(l),M=new Float32Array(l),S=new Float32Array(Ze).fill(9),E=new zt,w=new be;let g=1;const x={x:.98,y:1},C=b=>-(is+(b+.5)*rs*g),R=()=>-(is+Pt*rs*g+bx*.52);return{half:x,place(b,L,N){return r.localToWorld(N.set(Yo(L),C(b),.75))},signPlace(b,L){return r.localToWorld(L.set(_a[b].x,R(),.6))},lampPlace(b,L){return r.localToWorld(L.set(Yo(b),-is*.48,.3))},cheer(b,L){for(let N=b;N<=L;N+=1)S[N]=-(N-b)*.045},tap(b,L){m[b*Ze+L]=1},update(b,L){g=L.stretch,x.y=rs*g*.5*Math.cos(va);const N=is+Pt*rs*g+.35;a.position.set(0,-N/2,-.62),a.scale.y=N;const D=I=>S[I]<0||S[I]>.6?0:1-S[I]/.6;for(let I=0;I<Ze;I+=1)S[I]=Math.min(9,S[I]+b);for(let I=0;I<Pt;I+=1){const k=C(I),F=L.step>=0&&L.voices.includes(I)?1-L.phase:0;y[I].position.set(-16.55,k,.35),y[I].scale.set(1,g,1),y[I].material.emissiveIntensity=.05+F*.3;for(let V=0;V<Ze;V+=1){const Y=I*Ze+V,fe=L.pattern.has(I,V),Ue=L.step===V;m[Y]=Math.max(0,m[Y]-b*6),Ue&&fe&&L.voices.includes(I)?M[Y]=1-L.phase*.4:M[Y]=Math.max(0,M[Y]-b*6);const J=L.chosenRow===I&&L.chosenStep===V,ae=.32+(L.calm?0:M[Y]*.22+D(V)*.3)+(J?.12:0)-m[Y]*.3;E.rotation.set(0,0,0),E.position.set(Yo(V),k,ae),E.scale.set(1,g*(1-.1*(1-1/g)),1),E.updateMatrix(),c.setMatrixAt(Y,E.matrix);const ge=(Math.floor(V/4)%2===0?1:.68)*(V%4===0?1.12:1)+(J?.35:0)+(Ue?.18:0);c.setColorAt(Y,w.setRGB(ge,ge*.97,ge*.93)),E.position.z=ae+.32,E.scale.y=g*(1-.1*(1-1/g)),E.updateMatrix(),d.setMatrixAt(Y,E.matrix),w.copy(h[I]),fe?w.multiplyScalar(.92+M[Y]*2.2+D(V)*1.6+(J?.25:0)):w.multiplyScalar(J?.34:.1).addScalar(.035+(Ue?.05:0)),d.setColorAt(Y,w)}}const z=L.pattern.covered<Ze&&L.pattern.covered>=Ze-6?L.calm?.45:.3+.3*Math.sin(L.time*5):0;for(let I=0;I<Ze;I+=1){const k=L.pattern.stepCovered(I),F=L.step===I?1-L.phase:0;E.position.set(Yo(I),-is*.48,.3),E.scale.setScalar(1+(L.calm?0:F*.35+D(I)*.7)+(k?0:z*.5)),E.updateMatrix(),f.setMatrixAt(I,E.matrix);const V=k?1.25+F*1.6+D(I)*2:.07+F*.4;f.setColorAt(I,k?w.setRGB(V,V*.78,V*.38):w.setRGB(V+z,V+z,V+z*1.1))}c.instanceMatrix.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0,f.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),d.instanceColor&&(d.instanceColor.needsUpdate=!0),f.instanceColor&&(f.instanceColor.needsUpdate=!0),v.visible=L.step>=0,v.visible&&(v.position.set(Yo(L.step),-(is*.5+Pt*rs*g*.5),1.25),v.scale.set(4.2,Pt*rs*g*1.25,1),p.opacity=Et(.34-L.phase*.14,0,1));for(let I=0;I<_.length;I+=1){const k=L.chosenSign===I;_[I].position.set(_a[I].x,R(),.42),_[I].rotation.x=va*.55,_[I].material.emissiveIntensity+=((k?.55:.14)-_[I].material.emissiveIntensity)*Math.min(1,b*14)}}}}class dR{constructor(){this.cells=new Array(Pt*Ze).fill(!1),this.lit=0,this.covered=0,this.singing=0}has(e,t){return this.cells[e*Ze+t]}set(e,t,i){const r=e*Ze+t;return this.cells[r]===i?!1:(this.cells[r]=i,this.count(),!0)}clear(){this.cells.fill(!1),this.count()}stepCovered(e){for(let t=0;t<Pt;t+=1)if(this.has(t,e))return!0;return!1}voicesAt(e){return[0,1,2,3].filter(t=>this.has(t,e))}get resting(){return[0,1,2,3].filter(e=>!this.sings(e))}sings(e){return this.cells.slice(e*Ze,(e+1)*Ze).some(t=>t)}beatFilled(e){return[0,1,2,3].every(t=>this.stepCovered(e*4+t))}hits(e){const t=[];for(let i=0;i<Ze;i+=1)this.has(e,i)&&t.push(i);return t}get full(){return this.covered===Ze&&this.singing===Pt}get solid(){return this.lit===Pt*Ze}get fraction(){return(this.covered+this.singing*4)/(Ze+Pt*4)}lay(e){for(let t=0;t<Pt;t+=1){const i=e[t]||"";for(let r=0;r<Ze;r+=1)this.cells[t*Ze+r]=i.charAt(r)==="x"}this.count()}write(){return this.cells.map(e=>e?"x":".").join("")}read(e){return e.length!==Pt*Ze||!/^[x.]+$/.test(e)?!1:(this.lay([0,1,2,3].map(t=>e.slice(t*Ze,(t+1)*Ze))),!0)}count(){this.lit=0,this.covered=0,this.singing=0;for(const e of this.cells)e&&(this.lit+=1);for(let e=0;e<Ze;e+=1)this.stepCovered(e)&&(this.covered+=1);for(let e=0;e<Pt;e+=1)this.sings(e)&&(this.singing+=1)}}const Os=[{rows:["x.......x.x.....","....x.......x...","................","................"],day:.36},{rows:["x...x...x...x...","................","..x...x...x...x.","................"],day:.6},{rows:["x.....x...x.....","................","................","x..x......x..x.."],day:.16},{rows:["................","....x..x.x..x...","................","x.x...x.....x.x."],day:.3},{rows:["................","....x.......x..x","x.xxx.x.x.xxx.x.","................"],day:.8}],pR=["x.....x.x.x.....","....x.......x..x","x.x.x.x.x.x.x.x.","x..x..x.....x.x."],Ku=-30,$o=(n,e)=>({x:pt(-15.4,15.4,n),y:14.4+e+Math.sin(n*Math.PI)*1.9}),mR=`
varying vec2 vAt;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vAt = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }`,gR=`
varying vec2 vAt;
uniform vec2 uSun; uniform vec3 uLow; uniform vec3 uHigh; uniform vec3 uWarm; uniform float uNight; uniform float uTime; uniform float uScale;
float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y); }
float f(vec2 p) { float s = 0.0; float a = 0.5; for (int i = 0; i < 5; i++) { s += a * n(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
void main() {
  float up = clamp((vAt.y - 4.0) / (46.0 * uScale), 0.0, 1.0);
  vec3 col = mix(uLow, uHigh, pow(up, 0.72));
  float away = length((vAt - uSun) / uScale);
  col += uWarm * (exp(-away * 0.2) * 0.3 + exp(-away * 0.045) * 0.18) * (1.0 - uNight * 0.75);
  vec2 q = vec2(vAt.x * 0.03 + uTime * 0.006, vAt.y * 0.085);
  float cloud = smoothstep(0.5, 0.86, f(q + f(q * 1.7) * 0.6)) * (1.0 - uNight * 0.7);
  col = mix(col, mix(uLow * 1.15 + uWarm * 0.35, vec3(1.0), 0.25), cloud * 0.6);
  vec2 cell = floor(vAt * 1.4);
  float star = step(0.985, h(cell)) * smoothstep(0.32, 0.0, length(fract(vAt * 1.4) - 0.5));
  col += star * uNight * (0.6 + 0.6 * sin(uTime * 2.0 + h(cell + 3.0) * 40.0)) * 1.4;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Xl=(n,e,t,i,r)=>({at:n,low:new be(e),high:new be(t),warm:new be(i),light:new be(r)}),Yn=[Xl(0,16038048,6258616,16751196,16762010),Xl(.35,12902128,4161480,16768924,16773336),Xl(.62,13820650,4028605,16766348,16773332),Xl(1,16095836,5525647,16738864,16754536)],vR=new be(1909840),_R=new be(461342),xR=new be(16777215),vg=new be(11123967);function SR(n){const e=new Cp,t=new Za(20,24,16),i=t.getAttribute("position"),r=new Float32Array(i.count*3),s=new be;for(let l=0;l<i.count;l+=1){const u=i.getY(l)/20;u>0?s.setRGB(pt(.95,.3,u),pt(.9,.48,u),pt(.85,.85,u)):s.setRGB(.3,.24,.17),r[l*3]=s.r,r[l*3+1]=s.g,r[l*3+2]=s.b}t.setAttribute("color",new Qt(r,3)),e.add(new ft(t,new Li({vertexColors:!0,side:Pn})));const o=new Va(n.renderer),a=o.fromScene(e,.03).texture;return o.dispose(),a}function MR(n,e,t){e.environment=SR(n);const i=new bp(12902128,90,260);e.fog=i;const r={uSun:{value:new ke},uLow:{value:new be},uHigh:{value:new be},uWarm:{value:new be},uNight:{value:0},uTime:{value:0},uScale:{value:1}},s=new ft(new Di(1,1),new Bn({uniforms:r,vertexShader:mR,fragmentShader:gR,depthWrite:!1}));s.renderOrder=-10,s.frustumCulled=!1,e.add(s);const o=new be,a=new Li({color:16777215,fog:!1}),l=new ft(new gc(1,48),a),u=new Li({map:t,transparent:!0,opacity:.6,blending:Gr,depthWrite:!1,fog:!1}),c=new ft(new Di(2,2),u),d=new en,f=[];for(let R=0;R<12;R+=1){const b=R/12*Math.PI*2,L=.075;f.push(Math.cos(b-L)*1.22,Math.sin(b-L)*1.22,0,Math.cos(b+L)*1.22,Math.sin(b+L)*1.22,0,Math.cos(b)*1.62,Math.sin(b)*1.62,0)}d.setAttribute("position",new mt(f,3));const p=new ft(d,a),v=new bi;v.add(c,l,p),e.add(v);const y=new Yu(16777215,3);y.castShadow=n.quality!=="low";const _=n.quality==="high"?2048:1024;y.shadow.mapSize.set(_,_),y.shadow.camera.left=-34,y.shadow.camera.right=34,y.shadow.camera.top=22,y.shadow.camera.bottom=-22,y.shadow.camera.near=5,y.shadow.camera.far=130,y.shadow.bias=-6e-4,y.shadow.normalBias=.06,e.add(y,y.target);const h=new hx(12572927,7034424,.7);e.add(h);const m=new Yu(16777215,0);m.position.set(0,30,24),e.add(m);const M=new be,S=new be,E=new be,w=new be;let g=0,x=0,C=0;return{sun:v.position,update(R,b){const L=Et(b.day,0,1);let N=0;for(;N<Yn.length-2&&L>Yn[N+1].at;)N+=1;const D=Et((L-Yn[N].at)/(Yn[N+1].at-Yn[N].at),0,1);M.copy(Yn[N].low).lerp(Yn[N+1].low,D).lerp(vR,b.night),S.copy(Yn[N].high).lerp(Yn[N+1].high,D).lerp(_R,b.night),E.copy(Yn[N].warm).lerp(Yn[N+1].warm,D).lerp(vg,b.night),w.copy(Yn[N].light).lerp(Yn[N+1].light,D).lerp(vg,b.night),r.uLow.value.copy(M),r.uHigh.value.copy(S),r.uWarm.value.copy(E),r.uNight.value=b.night,b.calm||(C+=R,x+=R*(.12+b.beat*.5)),r.uTime.value=C,i.color.copy(M);const H=b.camera,z=H.position.z+110,I=2*Math.tan(H.fov*Math.PI/360)*z;s.position.set(H.position.x,H.position.y,-110),s.scale.set(I*H.aspect*2.6,I*2.6,1),r.uScale.value=Math.max(1,I/90),i.near=H.position.z+22,i.far=H.position.z+190;const k=(H.position.z+110)/(H.position.z-Ku);r.uSun.value.set(H.position.x+(v.position.x-H.position.x)*k,H.position.y+(v.position.y-H.position.y)*k),g+=(b.held-g)*Math.min(1,R*12),o.copy(E).lerp(xR,.12).multiplyScalar(pt(1.75,1.15,b.night)+g*.8),a.color.copy(o),u.color.copy(E),u.opacity=.2+g*.3,c.scale.setScalar(4.2+g*.8),p.rotation.z=x;const F=(1.18+g*.16+b.beat*.05)*((H.position.z-Ku)/H.position.z);v.scale.setScalar(F);const V=pt(-1,1,L);y.position.set(V*46,26+Math.sin(L*Math.PI)*24,44),y.color.copy(w),y.intensity=pt(3.1,.75,b.night),h.intensity=pt(.75,.4,b.night),h.color.copy(S).lerp(M,.4),e.environmentIntensity=pt(.42,.14,b.night),m.color.copy(b.flashColor),m.intensity=b.flash*1.5}}}const si=55;function yR(n){const{ctx:e,out:t}=n.audio,i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=4,i.attack.value=.004,i.release.value=.14,i.connect(t);const r=e.createGain();r.connect(i);const s=e.createGain();s.connect(i);const o=e.createBuffer(1,e.sampleRate*2,e.sampleRate),a=o.getChannelData(0);for(let x=0;x<a.length;x+=1)a[x]=Math.random()*2-1;const l=e.createConvolver(),u=Math.floor(e.sampleRate*2),c=e.createBuffer(2,u,e.sampleRate);for(let x=0;x<2;x+=1){const C=c.getChannelData(x);let R=0;for(let b=0;b<u;b+=1){const L=b/u;R+=(Math.random()*2-1-R)*(.65-L*.5),C[b]=R*Math.pow(1-L,3.4),b===Math.floor(e.sampleRate*(.17+x*.03))&&(C[b]+=.8)}}l.buffer=c;const d=e.createGain();d.gain.value=.3,l.connect(d).connect(i);const f=e.createGain();f.gain.value=.32,r.connect(f).connect(l);const p=e.createGain();p.gain.value=.4,s.connect(p).connect(l);const v=(x,C,R,b,L)=>{x.gain.setValueAtTime(1e-4,C),x.gain.exponentialRampToValueAtTime(Math.max(2e-4,b),C+R),x.gain.exponentialRampToValueAtTime(1e-4,C+L)},y=(x,C,R,b,L,N,D,H=N,z=.003)=>{const I=e.createOscillator(),k=e.createGain();I.type=C,I.frequency.setValueAtTime(R,L),R!==b&&I.frequency.exponentialRampToValueAtTime(b,L+H),v(k,L,z,D,N),I.connect(k).connect(x),I.start(L),I.stop(L+N+.03)},_=(x,C,R,b,L,N,D,H,z=.002)=>{const I=e.createBufferSource();I.buffer=o,I.loop=!0;const k=e.createBiquadFilter();k.type=C,k.Q.value=L,k.frequency.setValueAtTime(R,N),R!==b&&k.frequency.exponentialRampToValueAtTime(b,N+D);const F=e.createGain();v(F,N,z,H,D),I.connect(k).connect(F).connect(x),I.start(N,Math.random()*1.5),I.stop(N+D+.03)},h=(x,C,R,b,L,N,D)=>{const H=e.createOscillator();H.type="sawtooth",H.frequency.setValueAtTime(C*1.03,R),H.frequency.exponentialRampToValueAtTime(C,R+.05);const z=e.createGain();v(z,R,.012,L,b);for(const[I,k]of[N,D]){const F=e.createBiquadFilter();F.type="bandpass",F.Q.value=7,F.frequency.setValueAtTime(I,R),F.frequency.exponentialRampToValueAtTime(k,R+b*.6),H.connect(F).connect(z)}z.connect(x),H.start(R),H.stop(R+b+.03)},m=e.createBufferSource();m.buffer=o,m.loop=!0;const M=e.createBiquadFilter();M.type="bandpass",M.frequency.value=360,M.Q.value=.6;const S=e.createGain();S.gain.value=.05,m.connect(M).connect(S).connect(t),m.start();const E=e.createBiquadFilter();E.type="lowpass",E.frequency.value=260;const w=e.createGain();w.gain.value=1e-4,E.connect(w).connect(t),w.connect(p);for(const[x,C]of[[2,-5],[2,6],[3,3],[4,-4],[4.8,5]]){const R=e.createOscillator();R.type="sawtooth",R.frequency.value=si*x,R.detune.value=C,R.connect(E),R.start()}let g=0;return{hit(x,C,R){const b=C<=0,L=b?e.currentTime+.004:Math.max(C,e.currentTime),N=b?s:r,D=R;x===0?(y(N,"sine",158,46,L,.36,.95*D,.11),_(N,"lowpass",2400,300,.7,L,.03,.35*D),h(N,92,L,.2,.5*D,[520,300],[900,640])):x===1?(_(N,"highpass",1500,2400,.6,L,.17,.42*D),y(N,"triangle",235,165,L,.12,.42*D,.06),_(N,"bandpass",1250,950,5,L,.13,.9*D),h(N,196,L,.11,.3*D,[780,640],[1350,1150])):x===2?(_(N,"highpass",7200,8200,.8,L,.065,.34*D,.001),_(N,"bandpass",5200,6400,4,L,.05,.3*D,.001)):(y(N,"sine",si,si,L,.5,.6*D,.5,.01),y(N,"triangle",si*2,si*2,L,.36,.16*D,.36,.01),h(N,si,L,.46,.85*D,[300,430],[620,820]))},tick(x){const C=e.currentTime+.003;x==="on"?(y(s,"triangle",720,980,C,.07,.07),_(s,"bandpass",2600,2600,3,C,.03,.2)):x==="off"?(y(s,"triangle",560,360,C,.08,.06),_(s,"bandpass",1300,1300,3,C,.03,.16)):x==="grab"?y(s,"sine",660,990,C,.22,.06):x==="notch"?_(s,"bandpass",3400,3400,6,C,.022,.2):_(s,"bandpass",2200,420,1.4,C,.5,.35,.03)},burst(x,C){const R=e.currentTime+.003,b=x===0?1.15:x===3?1:x===1?.7:.35;y(s,"sine",x===3?84:110,38,R,x===3?.8:.5,.26*C*b,.3),_(s,"lowpass",x===1?2800:1600,240,.7,R,.6,.24*C*b);const L=x===2?10:3;for(let N=0;N<L;N+=1)_(s,"highpass",4200,5200,1,R+.18+Math.random()*.8,.02+Math.random()*.03,.07*C,.001)},quarter(x){const C=e.currentTime+.01,R=[4,4.8,6,8][x]||4;y(s,"triangle",si*R,si*R,C,.5,.07,.5,.006),y(s,"triangle",si*R*1.5,si*R*1.5,C+.08,.7,.07,.7,.006)},whole(){const x=e.currentTime+.01;[4,6,8,9.6,12,16].forEach((C,R)=>y(s,"triangle",si*C,si*C,x+R*.07,1.6,.075,1.6,.01))},update(x,C,R){g+=x;const b=e.currentTime;M.frequency.setTargetAtTime(350+Math.sin(g*.21)*130+Math.sin(g*.53)*70,b,.5),S.gain.setTargetAtTime(.05+Math.sin(g*.27)*.018+Math.sin(g*.7)*.009,b,.5),w.gain.setTargetAtTime(.012+C*.03,b,.8),E.frequency.setTargetAtTime(220+C*420+R*500,b,.8)},level(x,C){r.gain.cancelScheduledValues(e.currentTime),r.gain.setTargetAtTime(Math.max(1e-4,x),e.currentTime,Math.max(.01,C/3))}}}const ql=38.6,bf=18.6,ER=4,_g=29.9;class wR{constructor(){this.camera=new Kn(26,16/9,1,900),this.stretch=1,this.lift=0,this.reach={left:0,top:0,right:1,bottom:1},this.distance=90,this.middle=4,this.shift=new ke,this.fresh=!0,this.roof=0,this.floor=1/0,this.leaning=0}snap(){this.fresh=!0,this.roof=0,this.floor=1/0}room(e,t){const i=e.width,r=e.height;if(!t){const o=e.shape==="wide"?14:4;let{left:a,top:l,right:u,bottom:c}=e.free;const{actions:d,say:f,meters:p,pause:v}=e;if(e.shape==="short"&&d){const y=Math.min(r-e.inset.bottom,f?f.top:r,p?p.top:r),_=Math.max(e.inset.top,e.objective?e.objective.bottom:0,e.counters?e.counters.bottom:0,v?v.bottom:0);Math.min((d.left-e.inset.left)/ql,(y-_)/_g)>Math.min((u-a)/ql,(c-l)/_g)&&(a=e.inset.left,u=d.left,l=_,c=y)}return this.roof=Math.max(this.roof,l),this.floor=Math.min(this.floor,c),this.reach={left:a,top:this.roof,right:u,bottom:this.floor},{left:a+o,top:this.roof+o,right:u-o,bottom:this.floor-o}}return e.shape==="upright"?{left:8,top:e.inset.top+8,right:i-8,bottom:Math.max(150,r*.27)}:{left:Math.max(Math.min(i*.5,600),Math.min(540,i*.6)),top:r*.08,right:i-16,bottom:r*.92}}update(e,t,i,r){const s=Math.max(1,t.width),o=Math.max(1,t.height),a=this.room(t,i),l=Math.max(80,a.right-a.left),u=Math.max(80,a.bottom-a.top),c=u/l*ql,d=bf-Bs(1).y+.8,f=Bs(1).y-Bs(1.8).y,p=i?1:1+Et((c-d)/f,0,1)*.8,v=i?0:Et(c-(bf-Bs(p).y+.8),0,5),y=bf+v,_=Bs(p).y-.8,h=Math.min(l/ql,u/(y-_)),m=o/h/2/Math.tan(this.camera.fov*Math.PI/360),M=s/2-(a.left+a.right)/2,S=o/2-(a.top+a.bottom)/2,E=this.fresh?1:1-Math.exp(-e*5);this.fresh=!1,this.distance=pt(this.distance,m,E),this.middle=pt(this.middle,(y+_)/2,E),this.stretch=pt(this.stretch,p,E),this.lift=pt(this.lift,v,E),this.shift.set(pt(this.shift.x,M,E),pt(this.shift.y,S,E)),this.leaning=pt(this.leaning,r,1-Math.exp(-e*3)),this.camera.position.set(this.leaning,this.middle,this.distance+ER),this.camera.setViewOffset(s,o,this.shift.x,this.shift.y,s,o),this.camera.updateMatrixWorld()}project(e,t,i){return i.copy(e).project(this.camera),i.set((i.x*.5+.5)*t.width,(.5-i.y*.5)*t.height,i.z)}}const TR=.13;class AR{constructor(){this.bpm=100,this.step=-1,this.voices=[],this.now=0,this.nextAt=0,this.next=0,this.heardAt=0,this.audioWas=!1,this.due=[]}get stepSeconds(){return 15/this.bpm}restart(e){this.due=[],this.next=0,this.step=-1,this.voices=[],this.nextAt=this.now+e}get phase(){return Math.max(0,Math.min(1,(this.now-this.heardAt)/this.stepSeconds))}update(e,t,i,r,s){const o=this.now;for(i&&this.audioWas?this.now=t:i?this.shift(t-o):this.now=o+e,this.audioWas=i,this.nextAt<this.now-.3&&(this.due=[],this.nextAt=this.now+.05);this.nextAt<this.now+TR;)this.due.push({step:this.next,time:this.nextAt,voices:r(this.next,this.nextAt)}),this.nextAt+=this.stepSeconds,this.next=(this.next+1)%Ze;for(;this.due.length>0&&this.due[0].time<=this.now;){const a=this.due.shift();if(!a)break;this.step=a.step,this.voices=a.voices,this.heardAt=a.time,s(a.step,a.voices)}}shift(e){this.now+=e,this.nextAt+=e,this.heardAt+=e;for(const t of this.due)t.time+=e}}const RR=70,bR=160,Cf=n=>Math.round(pt(RR,bR,n));function CR(n){const e=new Cp,t=new wR,i=t.camera;n.renderer.toneMappingExposure=.95;const r=eR(n),s=nR(n),o=MR(n,e,s),a=uR(n,e,r),l=J2(n,e,r,s),u=hR(n,e,r,s),c=yR(n),d=new k2(n.quality==="low"?1500:5600,s,(le,ue)=>{h&&c.burst(le,ue)}),f=new I2(s,r,le=>l.touch(le));e.add(d.points,f.group);const p=new dR,v=new AR,y=new F2,_=new G2;let h=!1,m=Os[0].day,M=0,S=0,E=!1,w=0,g=0,x=0,C=0,R=0,b=!1,L=!1,N=0;const D=[!1,!1,!1,!1],H=[!1,!1,!1,!1];let z=0,I=0,k=0;const F=[0,0,0,0],V=le=>Array.from({length:le},()=>({x:0,y:0,w:10,h:10})),Y={pads:V(Pt*Ze),heads:V(4),signs:V(_a.length),sun:{x:0,y:0,w:10,h:10},sunLeft:0,sunRight:1,day:m,isOn:(le,ue)=>p.has(le,ue)},fe=V(4),Ue=V(23);let J=0;const ae=new W,ge=new W,Se=new W,Me=le=>{const ue=(re,He,ye)=>{t.project(ae,le,ge),Se.set(ae.x+He,ae.y,ae.z),t.project(Se,le,Se),re.x=ge.x,re.y=ge.y,re.w=Math.abs(Se.x-ge.x),re.h=re.w*ye/He};for(let re=0;re<Pt;re+=1)for(let He=0;He<Ze;He+=1)u.place(re,He,ae),ue(Y.pads[re*Ze+He],u.half.x,u.half.y);l.list.forEach((re,He)=>{ae.copy(re.centre),ue(Y.heads[He],3.9,4.9),ae.set(re.centre.x,1,5.2),ue(fe[He],4,1)});for(let re=0;re<_a.length;re+=1)u.signPlace(re,ae),ue(Y.signs[re],4.2,1.12);ae.copy(o.sun),ue(Y.sun,1.25,1.25);const Ae=$o(.5,t.lift).y;Y.sunLeft=t.project(ae.set($o(0,0).x,Ae,0),le,ge).x,Y.sunRight=t.project(ae.set($o(1,0).x,Ae,0),le,ge).x,Ue.forEach((re,He)=>{const ye=$o(He/(Ue.length-1),t.lift);t.project(ae.set(ye.x,ye.y,0),le,ge),re.x=ge.x,re.y=ge.y}),u.lampPlace(0,ae),ae.y+=.42,J=t.project(ae,le,ge).y,Y.day=m},Be=(le,ue)=>{l.sing(le,ue),F[le]=1},dt=(le,ue,Ae,re)=>{d.launch(Ax[le]*1.12+(Math.random()-.5)*5,14.6+t.lift*.6+Math.random()*3,ue,Ae,le,re)},ze=()=>{const le=v.stepSeconds*4;for(let ue=0;ue<Pt;ue+=1)dt(ue,ue*le*.25,Math.max(.35,le*.8),1.2)},it=()=>{const le=p.solid?4:1+Math.min(2,Math.floor(N/3));for(let ue=0;ue<Pt;ue+=1){const Ae=p.hits(ue),re=Math.min(le,Ae.length);for(let He=0;He<re;He+=1){const ye=Ae[(Math.floor(He*Ae.length/re)+N)%Ae.length],Fe=ye<4?ye+Ze:ye;dt(ue,(Fe-4)*v.stepSeconds,v.stepSeconds*4,.82+Math.random()*.22+(p.solid?.12:0))}}},Ye=()=>{for(let le=0;le<4;le+=1)D[le]=p.beatFilled(le),H[le]=p.sings(le);b=p.full},We=le=>{w=Math.max(w,p.fraction),I=.4;const ue=p.full;le>=0&&!H[le]&&p.sings(le)&&(Be(le,1),c.hit(le,0,.7),ue||n.hud.say(`${fi[le].name} joins in.`,2.5));for(let Ae=0;Ae<4;Ae+=1)!ue&&p.beatFilled(Ae)&&!D[Ae]&&(u.cheer(Ae*4,Ae*4+3),c.quarter(Ae));ue&&!b?(c.whole(),ze(),u.cheer(0,Ze-1),n.hud.say("A whole bar! The mountain is singing.",4)):!ue&&b&&n.hud.say(z2(p),3),ue||(L=!1,N=0),Ye()},wt=()=>{I=0,n.store.set("mix",p.write()),n.store.set("day",Math.round(m*1e3)/1e3)},Tt={pad(le,ue,Ae){p.set(le,ue,Ae)&&(u.tap(le,ue),c.tick(Ae?"on":"off"),n.reducedMotion||(u.place(le,ue,ae),Ae?f.fly(le,ae,l.list[le].mouth):f.drop(le,ae)),z+=1,_.did("pad"),We(le))},head(le){Be(le,1),c.hit(le,0,.9),n.reducedMotion||f.shake(l.list[le].mouth),C+=1,_.did("head")},grab(){c.tick("grab")},slide(le){m=Et(le,0,1);const ue=v.bpm;v.bpm=Cf(m),Math.floor(ue/5)!==Math.floor(v.bpm/5)&&c.tick("notch"),I=.4,_.did("sun")},sign(le){if(le===0){if(c.tick("wipe"),_.did("pad"),p.lit===0){n.hud.say("All pads are off. Start again anywhere.",3);return}if(!n.reducedMotion)for(let ue=0;ue<Pt;ue+=1)p.hits(ue).forEach(Ae=>{u.place(ue,Ae,ae),f.drop(ue,ae)});p.clear(),b=!1,We(-1),n.hud.say("All pads are off. Start again anywhere.",3)}}},qe=(le,ue)=>{const Ae=p.voicesAt(le);if(h&&n.audio.ctx.state==="running")for(const re of Ae)c.hit(re,ue,le%4===0?1:.86);return Ae},ut=(le,ue)=>{if(le===0){if(E&&R>0&&(g+=1),R=0,L&&p.full&&(N+=1,E)){x+=1;const Ae=H2(N,p.solid);Ae&&n.hud.say(Ae,5)}L=p.full,p.full&&E&&it()}for(const Ae of ue)Be(Ae,1),R+=1};let Ht=null;const xt=(le,ue)=>{S+=le;const Ae=n.hud.layout();(!Ht||Ht.width!==Ae.width||Ht.height!==Ae.height||Ht.touch!==Ae.touch)&&t.snap(),Ht=Ae;const re=n.reducedMotion||ue?0:Et((y.x/Math.max(1,Ae.width)-.5)*1.4,-.7,.7);t.update(le,Ae,ue,re),v.bpm=Cf(m),v.update(le,n.audio.ctx.currentTime,n.audio.ctx.state==="running",qe,ut),M+=((p.full&&E?1:0)-M)*(1-Math.exp(-le*1.6));const He=$o(m,t.lift),ye=(i.position.z-Ku)/i.position.z;o.sun.set(i.position.x+(He.x-i.position.x)*ye,i.position.y+(He.y-i.position.y)*ye,Ku);const Fe=y.choice,P=v.step,T=P>=0&&P%4===0?1-v.phase:0;d.update(le,n.reducedMotion),o.update(le,{day:m,night:M,held:!ue&&Fe.kind==="sun"?1:0,beat:n.reducedMotion?0:T,flash:d.flash,flashColor:d.flashColor,camera:i,calm:n.reducedMotion});const q=Bs(t.stretch);a.setFoot(q.y,q.z);for(let ie=0;ie<4;ie+=1)F[ie]=Math.max(0,F[ie]-le*4);a.update(S,n.reducedMotion,F[0]*F[0]),f.update(le);const oe=P>=0?Math.sin((P+v.phase)/4*Math.PI)*M:0;return l.update(le,S,!ue&&Fe.kind==="head"?Fe.index:-1,M,n.reducedMotion,oe),u.update(le,{pattern:p,step:P,voices:v.voices,phase:v.phase,stretch:t.stretch,calm:n.reducedMotion,time:S,chosenRow:!ue&&Fe.kind==="pad"?Fe.row:-1,chosenStep:!ue&&Fe.kind==="pad"?Fe.step:-1,chosenSign:!ue&&Fe.kind==="sign"?Fe.index:-1}),c.update(le,p.fraction,M),Ae};let gt=null;const ot=new ke,Yt=new ke,G=le=>{if(n.quality==="low"){le.render(e,i);return}if(le.getDrawingBufferSize(ot),!gt){const ue=new In(ot.x,ot.y,{type:Ln,samples:n.quality==="high"?4:0});gt=new b2(le,ue),gt.addPass(new C2(e,i)),gt.addPass(new Mo(new ke(ot.x/2,ot.y/2),.42,.6,1)),gt.addPass(new L2)}if(!Yt.equals(ot)){Yt.copy(ot),gt.renderTarget1.setSize(ot.x,ot.y),gt.renderTarget2.setSize(ot.x,ot.y);for(const ue of gt.passes)ue.setSize(ot.x,ot.y)}gt.render()};return p.lay(pR),xt(0,!0),{scene:e,camera:i,render:G,start(le){I>0&&wt();const ue=n.store.get("mix"),Ae=n.store.get("day");let re="";if(le.begin==="last"&&typeof ue=="string"&&p.read(ue))typeof Ae=="number"&&Number.isFinite(Ae)&&(m=Et(Ae,0,1)),re=p.lit>0?"Your last mix, as you left it.":"Your last mix, with every pad off.";else if(le.begin==="bare")p.clear(),m=Os[0].day;else{const He=n.store.get("turn"),ye=typeof He=="number"&&Number.isInteger(He)&&He>=0?He%Os.length:0;n.store.set("turn",(ye+1)%Os.length),p.lay(Os[ye].rows),m=Os[ye].day,le.begin==="last"&&(re="No mix is saved yet, so here is a beat to finish.")}E=!0,h=!0,M=0,g=0,x=0,C=0,R=0,z=0,N=0,I=0,Ye(),L=!1,_.reset(),f.clear(),w=p.fraction,F.fill(0),y.reset(),d.clear(),v.bpm=Cf(m),v.restart(.35),c.level(1,.05),re&&n.hud.say(re,4),k=re?4.2:0},update(le,ue){E=!0;const Ae=xt(le,!1);if(Me(Ae),y.update(le,ue,Y,Ae.width,t.reach,Tt),fi.forEach((re,He)=>{ue.pressed(re.action)&&Tt.head(He)}),k>0)k-=le;else{const re=_.next(le,ue.device,y.captive,z,p);re&&n.hud.say(re,6)}I>0&&(I-=le,I<=0&&wt()),n.hud.objective(B2(p)),n.hud.counter("steps","Steps filled",`${p.covered} / ${Ze}`),n.hud.counter("heads","Heads singing",`${p.singing} / ${Pt}`),fR(n.hud.canvas,{layout:Ae,board:Y,controls:y,names:fe,path:Ue,lampLine:J,voice:F,bpm:v.bpm,device:ue.device})},idle(le){I>0&&wt(),E&&(E=!1,h=!1,c.level(0,.3)),xt(le,!0),cR(n.hud.canvas)},resize(){t.snap()},snapshot(){return{score:0,progress:Et(w,0,1),health:1,stats:{tempo:v.bpm,padsLit:p.lit,stepsFilled:p.covered,headsSinging:p.singing,barsPlayed:g,wholeBars:x,streak:N,sungByHand:C,step:v.step}}}}}const PR={title:"Rushmore Remix",tagline:"The mountain is a drum machine",briefing:"Four stone heads, one sound each. Light the pads to build a beat and slide the sun to set its speed. Fill a whole bar with all four for fireworks.",theme:{accent:"#ffc861",ink:"#fdf3df",surface:"#1d1620"},actions:{primary:"Press",secondary:"Kick",jump:"Snare",dash:"Hi-hat",use:"Bass"},options:[{id:"begin",label:"Start with",choices:[{id:"beat",label:"Beat"},{id:"bare",label:"Empty"},{id:"last",label:"Last mix"}]}],setup:CR},LR=["primary","secondary","jump","dash","use"],xg=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Sg={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Yl={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},IR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Pf=56,DR=.16;class NR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Pf);this.stickVector={x:s/a*(l/Pf),y:-o/a*(l/Pf)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const v of t)Yl[v]&&a.add(Yl[v]);for(const v of this.tapped)Yl[v]&&a.add(Yl[v]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const v of l){if(!v||!v.connected)continue;const y=E=>Math.abs(v.axes[E]??0)>DR?v.axes[E]:0,_=y(0),h=y(1),m=y(2),M=y(3);let S=_!==0||h!==0||m!==0||M!==0;i+=_,r-=h,s+=m*2.6*e,o-=M*1.8*e;for(const[E,w]of Object.entries(IR))(f=v.buttons[Number(E)])!=null&&f.pressed&&(a.add(w),S=!0);(p=v.buttons[9])!=null&&p.pressed&&(u=!0),S&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const d=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*d,y:o*d*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const UR=[],Lf={items:UR},Mg=Lf==null?void 0:Lf.items,zp=(Array.isArray(Mg)?Mg:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),FR=new Set(zp.map(n=>n.id)),yg=zp.some(n=>n.kind==="coin"),$l={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},OR={low:1,medium:1.5,high:2},kR={low:1e6,medium:16e5,high:16e5},vd=new Set,En=n=>(n&&vd.size<4e3&&vd.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...vd],writable:!1,configurable:!1});function Te(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function BR(n,e){var me;await nS();let t={...$l},i={},r=0;try{const O=JSON.parse(dn.loadSaved()||"{}");if(O&&typeof O=="object"){const Z=O.settings||{};t={volume:typeof Z.volume=="number"?Math.min(1,Math.max(0,Z.volume)):$l.volume,sensitivity:typeof Z.sensitivity=="number"?Math.min(3,Math.max(.2,Z.sensitivity)):$l.sensitivity,invertY:Z.invertY===!0,quality:["low","medium","high"].includes(Z.quality)?Z.quality:$l.quality,reducedMotion:typeof Z.reducedMotion=="boolean"?Z.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},O.store&&typeof O.store=="object"&&(i=O.store),typeof O.best=="number"&&Number.isFinite(O.best)&&(r=Math.max(0,Math.floor(O.best)))}}catch{}const s=()=>dn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Te("canvas",{id:"toki-view",tabindex:0}),c=Te("canvas",{id:"toki-hud-canvas"}),d=Te("div",{class:"toki-objective"}),f=Te("div",{class:"toki-meters"}),p=Te("div",{class:"toki-counters"}),v=Te("div",{class:"toki-say",role:"status"}),y=Te("div",{class:"toki-crosshair",hidden:!0}),_=Te("div",{class:"toki-say-room"},[v]),h=Te("div",{id:"toki-hud"},[d,f,p,_,y]),m=Te("div",{class:"toki-safe"}),M=Te("div",{class:"toki-stick",hidden:!0},[Te("div",{class:"toki-knob"})]),S=Te("div",{class:"toki-touch-buttons",hidden:!0}),E=Te("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>ot()}),w=Te("div",{id:"toki-screen",hidden:!0}),g=Te("div",{id:"toki-shell"},[u,c,h,M,S,E,w,m]);g.style.setProperty("--accent",n.theme.accent),g.style.setProperty("--ink",n.theme.ink),g.style.setProperty("--surface",n.theme.surface),e.replaceChildren(g),document.title=n.title;const x=new y2({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});x.shadowMap.enabled=t.quality!=="low",x.shadowMap.type=B_,x.toneMapping=pc,x.info.autoReset=!1;let C=1,R=0,b=!1;const L=()=>{const O=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),Z=Math.sqrt(kR[t.quality]/O),se=Math.min(window.devicePixelRatio||1,OR[t.quality],Z)*C;Math.abs(se-x.getPixelRatio())>.01&&x.setPixelRatio(se)};L();const N=new AudioContext,D=N.createGain(),H=N.createAnalyser();H.fftSize=512,D.gain.value=t.volume,D.connect(H),H.connect(N.destination);const z=new Float32Array(H.fftSize);let I=0;const k=new Map,F=new Map;let V=0,Y=null,fe=!1;const Ue=[],J=()=>{const O=g.getBoundingClientRect(),Z=e.clientWidth||1,se=e.clientHeight||1,X=ni=>{const mi=ni.getBoundingClientRect();return mi.width<1||mi.height<1?null:Object.freeze({left:Math.floor(mi.left-O.left),top:Math.floor(mi.top-O.top),right:Math.ceil(mi.right-O.left),bottom:Math.ceil(mi.bottom-O.top)})},ce=window.getComputedStyle(m),Le=ni=>Math.max(0,Math.round(parseFloat(ni)||0)),pe=Object.freeze({top:Le(ce.paddingTop),right:Le(ce.paddingRight),bottom:Le(ce.paddingBottom),left:Le(ce.paddingLeft)}),$e=window.getComputedStyle(g).getPropertyValue("--toki-shape").trim(),St=X(d),bt=X(f),Gt=X(p),Mn=X(_),Vn=X(S),Yi=X(E);let Ni=pe.left,Vt=pe.top,Wn=Z-pe.right,pi=se-pe.bottom;for(const ni of[St,Yi,Gt,bt,Mn])ni&&(ni.top+ni.bottom<se?Vt=Math.max(Vt,ni.bottom):pi=Math.min(pi,ni.top));return Vn&&Vn.top<pi&&Vn.bottom>Vt&&((Vn.left-Ni)*(pi-Vt)>=(Wn-Ni)*(Vn.top-Vt)?Wn=Math.min(Wn,Vn.left):pi=Vn.top),Wn=Math.max(Ni,Wn),pi=Math.max(Vt,pi),Object.freeze({width:Z,height:se,shape:$e==="upright"||$e==="short"?$e:"wide",touch:!E.hidden,inset:pe,objective:St,meters:bt,counters:Gt,say:Mn,actions:Vn,pause:Yi,free:Object.freeze({left:Ni,top:Vt,right:Wn,bottom:pi})})},ae={layout(){return Y??(Y=J())},onLayout(O){typeof O=="function"&&Ue.length<8&&Ue.push(O)},objective(O){d.textContent!==O&&(Y=null),d.textContent=En(O),d.hidden=!O},meter(O,Z,se){let X=k.get(O);if(se===null){X==null||X.row.remove(),k.delete(O),Y=null;return}if(!X){Y=null;const ce=Te("div",{class:"toki-meter-fill"}),Le=Te("div",{class:"toki-meter"},[Te("span",{text:En(Z)}),Te("div",{class:"toki-meter-track"},[ce])]);f.append(Le),X={row:Le,fill:ce},k.set(O,X)}X.fill.style.width=`${Math.round(Math.min(1,Math.max(0,se))*100)}%`},counter(O,Z,se){let X=F.get(O);if(se===null){X==null||X.row.remove(),F.delete(O),Y=null;return}if(!X){Y=null;const ce=Te("strong"),Le=Te("div",{class:"toki-counter"},[Te("span",{text:En(Z)}),ce]);p.append(Le),X={row:Le,value:ce},F.set(O,X)}X.value.textContent!==se&&((X.value.textContent||"").length!==se.length&&(Y=null),X.value.textContent=En(se))},say(O,Z=4){v.textContent=En(O),v.hidden=!O,Y=null,window.clearTimeout(V),O&&(V=window.setTimeout(()=>{v.hidden=!0,Y=null},Z*1e3))},crosshair(O){y.hidden=!O},canvas:c},ge=()=>{var O;ae.objective("");for(const Z of[...k.keys()])ae.meter(Z,"",null);for(const Z of[...F.keys()])ae.counter(Z,"",null);ae.say(""),ae.crosshair(!1),(O=c.getContext("2d"))==null||O.clearRect(0,0,c.width,c.height)};let Se=a?"preview":"title",Me=!1,Be={title:"",reason:"",results:[],newBest:!1};const dt=(O,Z)=>typeof O=="string"||typeof O=="number"?String(O).replace(/\s+/g," ").trim().slice(0,Z):"",ze={renderer:x,audio:{ctx:N,out:D},hud:ae,owns:O=>FR.has(O)&&dn.owns(O),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(O,Z){const se=document.createElement("canvas");return se.width=Math.max(1,Math.min(4096,Math.floor(O))),se.height=Math.max(1,Math.min(4096,Math.floor(Z))),se},end(O){if(Se!=="playing")return;Se="ended",Me=!!(O!=null&&O.won),Ye.releaseAll(),Tt();const Z=Math.max(0,Math.floor(qe.snapshot().score||0)),se=(Array.isArray(O==null?void 0:O.results)?O.results:[]).slice(0,6).map(ce=>({label:dt(ce==null?void 0:ce.label,24),value:dt(ce==null?void 0:ce.value,24)})).filter(ce=>ce.label&&ce.value),X=Z>r;X&&(r=Z,s()),Be={title:dt(O==null?void 0:O.title,40),reason:dt(O==null?void 0:O.reason,160),results:se,newBest:X},dn.gameOver(Z,Me),oe("ended")},store:{get:O=>i[O],set(O,Z){O.length>32||Object.keys(i).length>=16&&!(O in i)||(i[O]=typeof Z=="string"?Z.slice(0,120):Z,s())}}};if(a){const O=(o.get("preview")||"").split(",").filter(Boolean);dn.setOwnedForPreview(O),h.hidden=!0;const Z=new Cp;Z.background=new be(1645345),Z.add(new hx(14673663,2105898,1.1));const se=new Yu(16777215,2.4);se.position.set(3,5,4),se.castShadow=!0,Z.add(se);const X=new Yu(10467327,1.2);X.position.set(-4,2,-3),Z.add(X);const ce=new ft(new gc(1.6,48),new Fn({color:2369070,roughness:.9}));ce.rotation.x=-Math.PI/2,ce.receiveShadow=!0,Z.add(ce);const Le=n.preview?n.preview(ze,O):new bi,pe=new Yr().setFromObject(Le),$e=pe.getSize(new W),St=pe.getCenter(new W),bt=1.5/Math.max($e.x,$e.y,$e.z,.001),Gt=new bi;Le.position.sub(St),Gt.add(Le),Gt.scale.setScalar(bt),Gt.position.y=$e.y*bt/2+.02,Z.add(Gt);const Mn=new Kn(38,1,.1,50);Mn.position.set(2.1,1.5,2.6),Mn.lookAt(0,.7,0);const Vn=()=>{const Vt=e.clientWidth||1,Wn=e.clientHeight||1;x.setSize(Vt,Wn,!1),Mn.aspect=Vt/Wn,Mn.updateProjectionMatrix()};new ResizeObserver(Vn).observe(e),Vn();let Yi=0;const Ni=Vt=>{l||(Gt.rotation.y=Vt*6e-4),x.info.reset(),x.render(Z,Mn),Yi+=1,dn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Yi,runSeconds:0,fps:0,triangles:x.info.render.triangles,drawCalls:x.info.render.calls,shadows:!0,look:Ql,audioPeak:0,camera:[Mn.position.x,Mn.position.y,Mn.position.z],yaw:0,pitch:0,device:"keyboard"}),Yi===3&&dn.ready(),window.requestAnimationFrame(Ni)};window.requestAnimationFrame(Ni);return}const it=LR.filter(O=>typeof n.actions[O]=="string"),Ye=new NR({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{Se==="playing"?ot():Se==="paused"&&ue==="pause"&&Yt()},onTouch:()=>{Ae=!0,re()},onStick:O=>{M.hidden=!O,O&&(M.style.left=`${O.x}px`,M.style.top=`${O.y}px`,M.firstElementChild.style.transform=`translate(${O.dx}px, ${O.dy}px)`)}});for(const O of it){const Z=Te("button",{type:"button",class:`toki-touch toki-touch-${O}`,text:En(n.actions[O])}),se=X=>ce=>{ce.preventDefault(),Ye.setTouchAction(O,X)};Z.addEventListener("pointerdown",se(!0));for(const X of["pointerup","pointercancel","pointerleave"])Z.addEventListener(X,se(!1));S.append(Z)}let We=!1;const wt=()=>{var O;if(Ye.device==="keyboard")try{const Z=u.requestPointerLock();(O=Z==null?void 0:Z.catch)==null||O.call(Z,()=>{})}catch{}},Tt=()=>{document.pointerLockElement&&document.exitPointerLock(),We=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?We=!0:We&&Se==="playing"&&(We=!1,ot())}),document.addEventListener("visibilitychange",()=>{document.hidden&&Se==="playing"&&ot()}),u.addEventListener("pointerdown",O=>{window.focus(),Se==="playing"&&O.pointerType==="mouse"&&wt()});const qe=n.setup(ze),ut={};for(const O of n.options||[])ut[O.id]=((me=O.choices[0])==null?void 0:me.id)??"";let Ht=0,xt=0;const gt=()=>{ge(),Ye.releaseAll(),qe.start({...ut}),Ht=0,xt=0,I=0,Se="playing",oe(null),N.resume(),dn.gameplayStart(),wt(),b=!1,R=0},ot=()=>{Se==="playing"&&(Se="paused",Ye.releaseAll(),Tt(),N.suspend(),oe("pause"))},Yt=()=>{Se==="paused"&&(Se="playing",oe(null),N.resume(),wt())},G=()=>{ge(),Se="title",N.resume(),oe("title")};dn.onPause(()=>ot()),dn.onContinue(()=>{Se!=="ended"||Me||!yg||!qe.resume||(Ye.releaseAll(),qe.resume(),Se="playing",oe(null),N.resume())}),window.addEventListener("keydown",O=>{O.code!=="Enter"||O.repeat||ue!=="title"&&ue!=="ended"&&ue!=="pause"||(O.preventDefault(),ue==="pause"?Yt():gt())});const le=O=>{var Z;O&&(window.parent===window||(Z=navigator.userActivation)!=null&&Z.hasBeenActive)&&O.focus({preventScroll:!0})};let ue=null,Ae=!1;function re(){const O=Ae&&ue===null;S.hidden===O&&(Y=null,fe=!0),S.hidden=!O,E.hidden=!O}let He="title";const ye=(O,Z,se,X=!1)=>Te("button",{id:O,type:"button",class:X?"toki-button toki-primary":"toki-button",text:Z,onclick:se}),Fe=(O,Z,se,X)=>Te("div",{class:"toki-field"},[Te("span",{class:"toki-label",text:O}),Te("div",{class:"toki-segmented",role:"group","aria-label":O},Z.map(ce=>Te("button",{type:"button",class:"toki-segment","aria-pressed":String(se()===ce.id),text:ce.label,onclick:()=>{X(ce.id),oe(ue)}})))]),P=(O,Z,se,X,ce,Le)=>{const pe=Te("input",{type:"range",min:Z,max:se,step:X,value:ce,"aria-label":O,oninput:()=>{Le(Number(pe.value)),s()}});return Te("label",{class:"toki-field"},[Te("span",{class:"toki-label",text:O}),pe])},T=(O,Z,se)=>{const X=Te("input",{type:"checkbox","aria-label":O,oninput:()=>{se(X.checked),s()}});return X.checked=Z,Te("label",{class:"toki-field toki-toggle"},[Te("span",{class:"toki-label",text:O}),X])},q=()=>zp.length>0&&dn.hasStore()?ye("toki-store","Store",()=>dn.openStore()):null;function oe(O){if(ue=O,re(),w.hidden=O===null,w.dataset.screen=O??"",h.hidden=Se!=="playing"&&Se!=="paused",Y=null,O===null){w.replaceChildren(),le(u);return}let Z;if(O==="title")Z=Te("div",{class:"toki-panel toki-title"},[Te("h1",{text:En(n.title)}),Te("p",{class:"toki-tagline",text:En(n.tagline)}),Te("p",{class:"toki-briefing",text:En(n.briefing)}),...(n.options||[]).map(se=>Fe(En(se.label),se.choices.map(X=>({id:X.id,label:En(X.label)})),()=>ut[se.id],X=>{ut[se.id]=X})),Te("div",{class:"toki-row"},[ye("toki-play","Play",gt,!0),q(),ye("toki-settings","Settings",()=>{He="title",oe("settings")}),ye("toki-controls","Controls",()=>{He="title",oe("controls")})])]);else if(O==="pause")Z=Te("div",{class:"toki-panel"},[Te("h2",{text:"Paused"}),Te("div",{class:"toki-column"},[ye("toki-resume","Resume",Yt,!0),q(),ye("toki-settings","Settings",()=>{He="pause",oe("settings")}),ye("toki-controls","Controls",()=>{He="pause",oe("controls")}),ye("toki-restart","Restart",gt),ye("toki-title","Quit to title",G)])]);else if(O==="ended"){const se=Math.max(0,Math.floor(qe.snapshot().score||0)),X=ce=>ce.toLocaleString("en-US");Z=Te("div",{class:`toki-panel toki-ended ${Me?"toki-won":"toki-lost"}`},[Te("p",{class:"toki-tagline",text:Me?"Run complete":"Run over"}),Te("h2",{text:En(Be.title)||(Me?"You made it":"Not this time")}),Be.reason?Te("p",{class:"toki-briefing",text:En(Be.reason)}):null,Te("div",{class:"toki-scoreline"},[Te("div",{class:"toki-score"},[Te("span",{class:"toki-label",text:"Score"}),Te("strong",{text:X(se)})]),Te("div",{class:"toki-score toki-best"},[Te("span",{class:"toki-label",text:Be.newBest?"New best":"Best"}),Te("strong",{text:X(Math.max(r,se))})])]),Be.results.length?Te("dl",{class:"toki-results"},Be.results.flatMap(ce=>[Te("dt",{text:En(ce.label)}),Te("dd",{text:En(ce.value)})])):null,Te("div",{class:"toki-row"},[ye("toki-again","Play again",gt,!0),!Me&&yg&&qe.resume&&dn.hasContinue()?ye("toki-continue","Continue",()=>dn.offerContinue()):null,q(),ye("toki-title","Title",G)])])}else if(O==="settings")Z=Te("div",{class:"toki-panel"},[Te("h2",{text:"Settings"}),P("Volume",0,1,.05,t.volume,se=>{t.volume=se,D.gain.value=se}),P("Look sensitivity",.2,3,.1,t.sensitivity,se=>{t.sensitivity=se}),T("Invert look up and down",t.invertY,se=>{t.invertY=se}),Fe("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,se=>{t.quality=se,x.shadowMap.enabled=se!=="low",C=1,b=!1,R=0,L(),s()}),T("Reduce motion",t.reducedMotion,se=>{t.reducedMotion=se}),Te("div",{class:"toki-row"},[ye("toki-back","Back",()=>oe(He),!0)])]);else{const se=[["Move",xg[0][1],"Left stick"],["Look",xg[1][1],"Right stick"],...it.map(X=>[n.actions[X],Sg[X].keyboard,Sg[X].controller]),["Pause","Esc or P","Start"]];Z=Te("div",{class:"toki-panel"},[Te("h2",{text:"Controls"}),Te("table",{class:"toki-table"},[Te("thead",{},[Te("tr",{},[Te("th",{text:""}),Te("th",{text:"Keyboard and mouse"}),Te("th",{text:"Controller"})])]),Te("tbody",{},se.map(([X,ce,Le])=>Te("tr",{},[Te("th",{text:X}),Te("td",{text:ce}),Te("td",{text:Le})])))]),Te("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Te("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Te("div",{class:"toki-row"},[ye("toki-back","Back",()=>oe(He),!0)])])}w.replaceChildren(Z),w.scrollTop=0,le(Z.querySelector(".toki-primary"))}const ie=()=>{var se;const O=e.clientWidth||1,Z=e.clientHeight||1;L(),x.setSize(O,Z,!1),qe.camera.aspect=O/Z,qe.camera.updateProjectionMatrix(),c.width=O,c.height=Z,Y=null,fe=!0,(se=qe.resize)==null||se.call(qe,O,Z)};new ResizeObserver(ie).observe(e),ie();const ve=new W,_e=new W;let ee=Ql;const ne=()=>{const O=qe.scene,Z={...Ql,environment:O.environment!==null,fog:O.fog!==null,post:typeof qe.render=="function"};return O.traverseVisible(se=>{if(se instanceof xc){Z.lights+=1,se.castShadow&&(Z.shadowLights+=1);return}if(!(se instanceof ft))return;Z.meshes+=1,se.castShadow&&(Z.casters+=1);const X=Array.isArray(se.material)?se.material[0]:se.material;X&&(X instanceof Fn?(Z.lit+=1,(X.map||X.bumpMap||X.normalMap||X.roughnessMap)&&(Z.textured+=1),(X.bumpMap||X.normalMap)&&(Z.relief+=1),(Z.environment||X.envMap)&&(Z.reflecting+=1)):X instanceof S1||X instanceof x1||X instanceof N0?(Z.lit+=1,(X.map||X.bumpMap||X.normalMap)&&(Z.textured+=1),(X.bumpMap||X.normalMap)&&(Z.relief+=1),!(X instanceof N0)&&X.envMap&&(Z.reflecting+=1)):X instanceof Li?Z.unlit+=1:Z.custom+=1)}),Z},de=[];let U=performance.now(),te=0,j=0;const xe=O=>{var St;const Z=(O-U)/1e3;U=O;const se=Math.min(Math.max(Z,0),1/20);if(j+=1,fe){fe=!1;const bt=ae.layout();for(const Gt of Ue)Gt(bt)}Se==="playing"?(Ye.beginFrame(se),qe.update(se,Ye),Ht+=1,xt+=se):(Se==="title"||Se==="ended")&&((St=qe.idle)==null||St.call(qe,se)),x.info.reset(),qe.render?qe.render(x):x.render(qe.scene,qe.camera);const X=Z>.25;Se!=="paused"&&!X&&(de.push(Z),de.length>90&&de.shift());const ce=de.reduce((bt,Gt)=>bt+Gt,0)/Math.max(1,de.length),Le=ce>0?1/ce:0;if(j%6===0&&N.state==="running"){H.getFloatTimeDomainData(z);let bt=0;for(let Gt=0;Gt<z.length;Gt+=1)bt+=z[Gt]*z[Gt];I=Math.max(I,Math.sqrt(bt/z.length))}if(X)te=0;else if(Se!=="paused"&&de.length>=45&&!b){if(R>0)Le<R*1.1&&(b=!0,C=1,L(),de.length=0),R=0,te=0;else if(te=Le<50?te+Z:0,te>1.5&&C>.5){const bt=C===1;bt&&(R=Le),C=Math.max(.5,C*(bt?.7:.85)),L(),te=0,de.length=0}}(j===2||j%60===0)&&(ee=ne());const pe=qe.snapshot();qe.camera.getWorldPosition(_e),qe.camera.getWorldDirection(ve);const $e={phase:Se,score:Math.max(0,Math.floor(pe.score||0)),progress:Math.min(1,Math.max(0,pe.progress||0)),health:Math.min(1,Math.max(0,pe.health??1)),stats:pe.stats||{},tick:Ht,runSeconds:xt,fps:Le,triangles:x.info.render.triangles,drawCalls:x.info.render.calls,shadows:x.shadowMap.enabled,look:ee,audioPeak:I,camera:[_e.x,_e.y,_e.z],yaw:Math.atan2(ve.x,ve.z),pitch:Math.asin(Math.max(-1,Math.min(1,ve.y))),device:Ye.device};dn.report($e),j===2&&dn.ready(),window.requestAnimationFrame(xe)};oe("title"),window.requestAnimationFrame(xe)}function zR(){const n=sa.useRef(null),e=sa.useRef(!1);return sa.useEffect(()=>{e.current||!n.current||(e.current=!0,BR(PR,n.current))},[]),Ng.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}k_(document.getElementById("root")).render(Ng.jsx(zR,{}));
