(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var hg={exports:{}},qu={},dg={exports:{}},je={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ha=Symbol.for("react.element"),Mx=Symbol.for("react.portal"),yx=Symbol.for("react.fragment"),Ex=Symbol.for("react.strict_mode"),wx=Symbol.for("react.profiler"),Tx=Symbol.for("react.provider"),Ax=Symbol.for("react.context"),Rx=Symbol.for("react.forward_ref"),bx=Symbol.for("react.suspense"),Cx=Symbol.for("react.memo"),Px=Symbol.for("react.lazy"),Gp=Symbol.iterator;function Lx(t){return t===null||typeof t!="object"?null:(t=Gp&&t[Gp]||t["@@iterator"],typeof t=="function"?t:null)}var pg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},mg=Object.assign,gg={};function xo(t,e,n){this.props=t,this.context=e,this.refs=gg,this.updater=n||pg}xo.prototype.isReactComponent={};xo.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};xo.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function vg(){}vg.prototype=xo.prototype;function cd(t,e,n){this.props=t,this.context=e,this.refs=gg,this.updater=n||pg}var fd=cd.prototype=new vg;fd.constructor=cd;mg(fd,xo.prototype);fd.isPureReactComponent=!0;var Vp=Array.isArray,_g=Object.prototype.hasOwnProperty,hd={current:null},xg={key:!0,ref:!0,__self:!0,__source:!0};function Sg(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)_g.call(e,i)&&!xg.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Ha,type:t,key:s,ref:o,props:r,_owner:hd.current}}function Dx(t,e){return{$$typeof:Ha,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function dd(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ha}function Nx(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Wp=/\/+/g;function _c(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Nx(""+t.key):e.toString(36)}function Xl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Ha:case Mx:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+_c(o,0):i,Vp(r)?(n="",t!=null&&(n=t.replace(Wp,"$&/")+"/"),Xl(r,e,n,"",function(u){return u})):r!=null&&(dd(r)&&(r=Dx(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Wp,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Vp(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+_c(s,a);o+=Xl(s,e,n,l,r)}else if(l=Lx(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+_c(s,a++),o+=Xl(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Za(t,e,n){if(t==null)return t;var i=[],r=0;return Xl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Ix(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Nn={current:null},Yl={transition:null},Ux={ReactCurrentDispatcher:Nn,ReactCurrentBatchConfig:Yl,ReactCurrentOwner:hd};function Mg(){throw Error("act(...) is not supported in production builds of React.")}je.Children={map:Za,forEach:function(t,e,n){Za(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Za(t,function(){e++}),e},toArray:function(t){return Za(t,function(e){return e})||[]},only:function(t){if(!dd(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};je.Component=xo;je.Fragment=yx;je.Profiler=wx;je.PureComponent=cd;je.StrictMode=Ex;je.Suspense=bx;je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ux;je.act=Mg;je.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=mg({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=hd.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)_g.call(e,l)&&!xg.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:Ha,type:t.type,key:r,ref:s,props:i,_owner:o}};je.createContext=function(t){return t={$$typeof:Ax,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Tx,_context:t},t.Consumer=t};je.createElement=Sg;je.createFactory=function(t){var e=Sg.bind(null,t);return e.type=t,e};je.createRef=function(){return{current:null}};je.forwardRef=function(t){return{$$typeof:Rx,render:t}};je.isValidElement=dd;je.lazy=function(t){return{$$typeof:Px,_payload:{_status:-1,_result:t},_init:Ix}};je.memo=function(t,e){return{$$typeof:Cx,type:t,compare:e===void 0?null:e}};je.startTransition=function(t){var e=Yl.transition;Yl.transition={};try{t()}finally{Yl.transition=e}};je.unstable_act=Mg;je.useCallback=function(t,e){return Nn.current.useCallback(t,e)};je.useContext=function(t){return Nn.current.useContext(t)};je.useDebugValue=function(){};je.useDeferredValue=function(t){return Nn.current.useDeferredValue(t)};je.useEffect=function(t,e){return Nn.current.useEffect(t,e)};je.useId=function(){return Nn.current.useId()};je.useImperativeHandle=function(t,e,n){return Nn.current.useImperativeHandle(t,e,n)};je.useInsertionEffect=function(t,e){return Nn.current.useInsertionEffect(t,e)};je.useLayoutEffect=function(t,e){return Nn.current.useLayoutEffect(t,e)};je.useMemo=function(t,e){return Nn.current.useMemo(t,e)};je.useReducer=function(t,e,n){return Nn.current.useReducer(t,e,n)};je.useRef=function(t){return Nn.current.useRef(t)};je.useState=function(t){return Nn.current.useState(t)};je.useSyncExternalStore=function(t,e,n){return Nn.current.useSyncExternalStore(t,e,n)};je.useTransition=function(){return Nn.current.useTransition()};je.version="18.3.1";dg.exports=je;var ta=dg.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fx=ta,Ox=Symbol.for("react.element"),kx=Symbol.for("react.fragment"),Bx=Object.prototype.hasOwnProperty,zx=Fx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Hx={key:!0,ref:!0,__self:!0,__source:!0};function yg(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Bx.call(e,i)&&!Hx.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Ox,type:t,key:s,ref:o,props:r,_owner:zx.current}}qu.Fragment=kx;qu.jsx=yg;qu.jsxs=yg;hg.exports=qu;var Eg=hg.exports;const ql={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},Gx="arcade-sdk",Vx="arcade-host",wg=2,wf=/^[a-z][a-z0-9-]{1,23}$/,Tg=4096;let $l={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:ql,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Xp=!1,Tf=new Set,Af="",Rf=null,na=!1,bf=null,Xo=!1,Kl="",Yo=null;function Jr(t){window.parent!==window&&window.parent.postMessage({ns:Gx,v:wg,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==Vx||e.v!==wg||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Tf=new Set(e.owned.filter(n=>typeof n=="string"&&wf.test(n))),typeof e.saved=="string"&&e.saved.length<=Tg&&(Af=e.saved),Xo=e.store===!0,Kl=typeof e.coin=="string"&&wf.test(e.coin)?e.coin:"",Yo==null||Yo(),Yo=null):e.type==="continue"&&na&&Rf?(na=!1,Rf()):e.type==="pause"&&bf&&bf())});function Wx(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);Yo=()=>{window.clearTimeout(n),e()},Jr({type:"hello"})})}const dn={ready(){Xp||(Xp=!0,Jr({type:"ready"}))},gameplayStart(){na=!1,Jr({type:"gameplayStart"})},gameOver(t,e){na=!e,Jr({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){$l=t},owns(t){return Tf.has(t)},setOwnedForPreview(t){Tf=new Set(t.filter(e=>wf.test(e)))},onContinue(t){Rf=t},onPause(t){bf=t},hasStore(){return Xo},hasContinue(){return Xo&&Kl!==""},openStore(){Xo&&Jr({type:"store"})},offerContinue(){Xo&&Kl&&na&&Jr({type:"store",item:Kl})},loadSaved(){return Af},save(t){t.length>Tg||(Af=t,Jr({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...$l,stats:{...$l.stats},camera:[...$l.camera]}),writable:!1,configurable:!1});var Ag={exports:{}},ei={},Rg={exports:{}},bg={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(z,k){var W=z.length;z.push(k);e:for(;0<W;){var Z=W-1>>>1,ae=z[Z];if(0<r(ae,k))z[Z]=k,z[W]=ae,W=Z;else break e}}function n(z){return z.length===0?null:z[0]}function i(z){if(z.length===0)return null;var k=z[0],W=z.pop();if(W!==k){z[0]=W;e:for(var Z=0,ae=z.length,Fe=ae>>>1;Z<Fe;){var j=2*(Z+1)-1,he=z[j],Me=j+1,ve=z[Me];if(0>r(he,W))Me<ae&&0>r(ve,he)?(z[Z]=ve,z[Me]=W,Z=Me):(z[Z]=he,z[j]=W,Z=j);else if(Me<ae&&0>r(ve,W))z[Z]=ve,z[Me]=W,Z=Me;else break e}}return k}function r(z,k){var W=z.sortIndex-k.sortIndex;return W!==0?W:z.id-k.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],u=[],f=1,p=null,c=3,g=!1,v=!1,E=!1,_=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,d=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function S(z){for(var k=n(u);k!==null;){if(k.callback===null)i(u);else if(k.startTime<=z)i(u),k.sortIndex=k.expirationTime,e(l,k);else break;k=n(u)}}function M(z){if(E=!1,S(z),!v)if(n(l)!==null)v=!0,H(y);else{var k=n(u);k!==null&&O(M,k.startTime-z)}}function y(z,k){v=!1,E&&(E=!1,h(x),x=-1),g=!0;var W=c;try{for(S(k),p=n(l);p!==null&&(!(p.expirationTime>k)||z&&!C());){var Z=p.callback;if(typeof Z=="function"){p.callback=null,c=p.priorityLevel;var ae=Z(p.expirationTime<=k);k=t.unstable_now(),typeof ae=="function"?p.callback=ae:p===n(l)&&i(l),S(k)}else i(l);p=n(l)}if(p!==null)var Fe=!0;else{var j=n(u);j!==null&&O(M,j.startTime-k),Fe=!1}return Fe}finally{p=null,c=W,g=!1}}var w=!1,m=null,x=-1,b=5,A=-1;function C(){return!(t.unstable_now()-A<b)}function D(){if(m!==null){var z=t.unstable_now();A=z;var k=!0;try{k=m(!0,z)}finally{k?N():(w=!1,m=null)}}else w=!1}var N;if(typeof d=="function")N=function(){d(D)};else if(typeof MessageChannel<"u"){var P=new MessageChannel,I=P.port2;P.port1.onmessage=D,N=function(){I.postMessage(null)}}else N=function(){_(D,0)};function H(z){m=z,w||(w=!0,N())}function O(z,k){x=_(function(){z(t.unstable_now())},k)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(z){z.callback=null},t.unstable_continueExecution=function(){v||g||(v=!0,H(y))},t.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<z?Math.floor(1e3/z):5},t.unstable_getCurrentPriorityLevel=function(){return c},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(z){switch(c){case 1:case 2:case 3:var k=3;break;default:k=c}var W=c;c=k;try{return z()}finally{c=W}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(z,k){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var W=c;c=z;try{return k()}finally{c=W}},t.unstable_scheduleCallback=function(z,k,W){var Z=t.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?Z+W:Z):W=Z,z){case 1:var ae=-1;break;case 2:ae=250;break;case 5:ae=1073741823;break;case 4:ae=1e4;break;default:ae=5e3}return ae=W+ae,z={id:f++,callback:k,priorityLevel:z,startTime:W,expirationTime:ae,sortIndex:-1},W>Z?(z.sortIndex=W,e(u,z),n(l)===null&&z===n(u)&&(E?(h(x),x=-1):E=!0,O(M,W-Z))):(z.sortIndex=ae,e(l,z),v||g||(v=!0,H(y))),z},t.unstable_shouldYield=C,t.unstable_wrapCallback=function(z){var k=c;return function(){var W=c;c=k;try{return z.apply(this,arguments)}finally{c=W}}}})(bg);Rg.exports=bg;var Xx=Rg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yx=ta,jn=Xx;function le(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Cg=new Set,ga={};function gs(t,e){ro(t,e),ro(t+"Capture",e)}function ro(t,e){for(ga[t]=e,t=0;t<e.length;t++)Cg.add(e[t])}var ar=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Cf=Object.prototype.hasOwnProperty,qx=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Yp={},qp={};function $x(t){return Cf.call(qp,t)?!0:Cf.call(Yp,t)?!1:qx.test(t)?qp[t]=!0:(Yp[t]=!0,!1)}function Kx(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Zx(t,e,n,i){if(e===null||typeof e>"u"||Kx(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function In(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var cn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){cn[t]=new In(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];cn[e]=new In(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){cn[t]=new In(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){cn[t]=new In(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){cn[t]=new In(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){cn[t]=new In(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){cn[t]=new In(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){cn[t]=new In(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){cn[t]=new In(t,5,!1,t.toLowerCase(),null,!1,!1)});var pd=/[\-:]([a-z])/g;function md(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(pd,md);cn[e]=new In(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(pd,md);cn[e]=new In(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(pd,md);cn[e]=new In(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){cn[t]=new In(t,1,!1,t.toLowerCase(),null,!1,!1)});cn.xlinkHref=new In("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){cn[t]=new In(t,1,!1,t.toLowerCase(),null,!0,!0)});function gd(t,e,n,i){var r=cn.hasOwnProperty(e)?cn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Zx(e,n,r,i)&&(n=null),i||r===null?$x(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var fr=Yx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Qa=Symbol.for("react.element"),Os=Symbol.for("react.portal"),ks=Symbol.for("react.fragment"),vd=Symbol.for("react.strict_mode"),Pf=Symbol.for("react.profiler"),Pg=Symbol.for("react.provider"),Lg=Symbol.for("react.context"),_d=Symbol.for("react.forward_ref"),Lf=Symbol.for("react.suspense"),Df=Symbol.for("react.suspense_list"),xd=Symbol.for("react.memo"),Mr=Symbol.for("react.lazy"),Dg=Symbol.for("react.offscreen"),$p=Symbol.iterator;function bo(t){return t===null||typeof t!="object"?null:(t=$p&&t[$p]||t["@@iterator"],typeof t=="function"?t:null)}var Bt=Object.assign,xc;function qo(t){if(xc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);xc=e&&e[1]||""}return`
`+xc+t}var Sc=!1;function Mc(t,e){if(!t||Sc)return"";Sc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{Sc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?qo(t):""}function Qx(t){switch(t.tag){case 5:return qo(t.type);case 16:return qo("Lazy");case 13:return qo("Suspense");case 19:return qo("SuspenseList");case 0:case 2:case 15:return t=Mc(t.type,!1),t;case 11:return t=Mc(t.type.render,!1),t;case 1:return t=Mc(t.type,!0),t;default:return""}}function Nf(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ks:return"Fragment";case Os:return"Portal";case Pf:return"Profiler";case vd:return"StrictMode";case Lf:return"Suspense";case Df:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Lg:return(t.displayName||"Context")+".Consumer";case Pg:return(t._context.displayName||"Context")+".Provider";case _d:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case xd:return e=t.displayName||null,e!==null?e:Nf(t.type)||"Memo";case Mr:e=t._payload,t=t._init;try{return Nf(t(e))}catch{}}return null}function Jx(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Nf(e);case 8:return e===vd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Br(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Ng(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function jx(t){var e=Ng(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Ja(t){t._valueTracker||(t._valueTracker=jx(t))}function Ig(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Ng(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function pu(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function If(t,e){var n=e.checked;return Bt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Kp(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Br(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Ug(t,e){e=e.checked,e!=null&&gd(t,"checked",e,!1)}function Uf(t,e){Ug(t,e);var n=Br(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Ff(t,e.type,n):e.hasOwnProperty("defaultValue")&&Ff(t,e.type,Br(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Zp(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Ff(t,e,n){(e!=="number"||pu(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var $o=Array.isArray;function Zs(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Br(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Of(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(le(91));return Bt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Qp(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(le(92));if($o(n)){if(1<n.length)throw Error(le(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Br(n)}}function Fg(t,e){var n=Br(e.value),i=Br(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Jp(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Og(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function kf(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Og(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var ja,kg=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(ja=ja||document.createElement("div"),ja.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=ja.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function va(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var ia={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},eS=["Webkit","ms","Moz","O"];Object.keys(ia).forEach(function(t){eS.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),ia[e]=ia[t]})});function Bg(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||ia.hasOwnProperty(t)&&ia[t]?(""+e).trim():e+"px"}function zg(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Bg(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var tS=Bt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Bf(t,e){if(e){if(tS[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(le(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(le(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(le(61))}if(e.style!=null&&typeof e.style!="object")throw Error(le(62))}}function zf(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Hf=null;function Sd(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Gf=null,Qs=null,Js=null;function jp(t){if(t=Wa(t)){if(typeof Gf!="function")throw Error(le(280));var e=t.stateNode;e&&(e=Ju(e),Gf(t.stateNode,t.type,e))}}function Hg(t){Qs?Js?Js.push(t):Js=[t]:Qs=t}function Gg(){if(Qs){var t=Qs,e=Js;if(Js=Qs=null,jp(t),e)for(t=0;t<e.length;t++)jp(e[t])}}function Vg(t,e){return t(e)}function Wg(){}var yc=!1;function Xg(t,e,n){if(yc)return t(e,n);yc=!0;try{return Vg(t,e,n)}finally{yc=!1,(Qs!==null||Js!==null)&&(Wg(),Gg())}}function _a(t,e){var n=t.stateNode;if(n===null)return null;var i=Ju(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(le(231,e,typeof n));return n}var Vf=!1;if(ar)try{var Co={};Object.defineProperty(Co,"passive",{get:function(){Vf=!0}}),window.addEventListener("test",Co,Co),window.removeEventListener("test",Co,Co)}catch{Vf=!1}function nS(t,e,n,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(f){this.onError(f)}}var ra=!1,mu=null,gu=!1,Wf=null,iS={onError:function(t){ra=!0,mu=t}};function rS(t,e,n,i,r,s,o,a,l){ra=!1,mu=null,nS.apply(iS,arguments)}function sS(t,e,n,i,r,s,o,a,l){if(rS.apply(this,arguments),ra){if(ra){var u=mu;ra=!1,mu=null}else throw Error(le(198));gu||(gu=!0,Wf=u)}}function vs(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Yg(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function em(t){if(vs(t)!==t)throw Error(le(188))}function oS(t){var e=t.alternate;if(!e){if(e=vs(t),e===null)throw Error(le(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return em(r),t;if(s===i)return em(r),e;s=s.sibling}throw Error(le(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(le(189))}}if(n.alternate!==i)throw Error(le(190))}if(n.tag!==3)throw Error(le(188));return n.stateNode.current===n?t:e}function qg(t){return t=oS(t),t!==null?$g(t):null}function $g(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=$g(t);if(e!==null)return e;t=t.sibling}return null}var Kg=jn.unstable_scheduleCallback,tm=jn.unstable_cancelCallback,aS=jn.unstable_shouldYield,lS=jn.unstable_requestPaint,Ht=jn.unstable_now,uS=jn.unstable_getCurrentPriorityLevel,Md=jn.unstable_ImmediatePriority,Zg=jn.unstable_UserBlockingPriority,vu=jn.unstable_NormalPriority,cS=jn.unstable_LowPriority,Qg=jn.unstable_IdlePriority,$u=null,Gi=null;function fS(t){if(Gi&&typeof Gi.onCommitFiberRoot=="function")try{Gi.onCommitFiberRoot($u,t,void 0,(t.current.flags&128)===128)}catch{}}var Ai=Math.clz32?Math.clz32:pS,hS=Math.log,dS=Math.LN2;function pS(t){return t>>>=0,t===0?32:31-(hS(t)/dS|0)|0}var el=64,tl=4194304;function Ko(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function _u(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=Ko(a):(s&=o,s!==0&&(i=Ko(s)))}else o=n&~r,o!==0?i=Ko(o):s!==0&&(i=Ko(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Ai(e),r=1<<n,i|=t[n],e&=~r;return i}function mS(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gS(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-Ai(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=mS(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function Xf(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Jg(){var t=el;return el<<=1,!(el&4194240)&&(el=64),t}function Ec(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Ga(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Ai(e),t[e]=n}function vS(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Ai(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function yd(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Ai(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var gt=0;function jg(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var ev,Ed,tv,nv,iv,Yf=!1,nl=[],Lr=null,Dr=null,Nr=null,xa=new Map,Sa=new Map,wr=[],_S="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function nm(t,e){switch(t){case"focusin":case"focusout":Lr=null;break;case"dragenter":case"dragleave":Dr=null;break;case"mouseover":case"mouseout":Nr=null;break;case"pointerover":case"pointerout":xa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Sa.delete(e.pointerId)}}function Po(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Wa(e),e!==null&&Ed(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function xS(t,e,n,i,r){switch(e){case"focusin":return Lr=Po(Lr,t,e,n,i,r),!0;case"dragenter":return Dr=Po(Dr,t,e,n,i,r),!0;case"mouseover":return Nr=Po(Nr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return xa.set(s,Po(xa.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Sa.set(s,Po(Sa.get(s)||null,t,e,n,i,r)),!0}return!1}function rv(t){var e=ns(t.target);if(e!==null){var n=vs(e);if(n!==null){if(e=n.tag,e===13){if(e=Yg(n),e!==null){t.blockedOn=e,iv(t.priority,function(){tv(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Zl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=qf(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Hf=i,n.target.dispatchEvent(i),Hf=null}else return e=Wa(n),e!==null&&Ed(e),t.blockedOn=n,!1;e.shift()}return!0}function im(t,e,n){Zl(t)&&n.delete(e)}function SS(){Yf=!1,Lr!==null&&Zl(Lr)&&(Lr=null),Dr!==null&&Zl(Dr)&&(Dr=null),Nr!==null&&Zl(Nr)&&(Nr=null),xa.forEach(im),Sa.forEach(im)}function Lo(t,e){t.blockedOn===e&&(t.blockedOn=null,Yf||(Yf=!0,jn.unstable_scheduleCallback(jn.unstable_NormalPriority,SS)))}function Ma(t){function e(r){return Lo(r,t)}if(0<nl.length){Lo(nl[0],t);for(var n=1;n<nl.length;n++){var i=nl[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Lr!==null&&Lo(Lr,t),Dr!==null&&Lo(Dr,t),Nr!==null&&Lo(Nr,t),xa.forEach(e),Sa.forEach(e),n=0;n<wr.length;n++)i=wr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<wr.length&&(n=wr[0],n.blockedOn===null);)rv(n),n.blockedOn===null&&wr.shift()}var js=fr.ReactCurrentBatchConfig,xu=!0;function MS(t,e,n,i){var r=gt,s=js.transition;js.transition=null;try{gt=1,wd(t,e,n,i)}finally{gt=r,js.transition=s}}function yS(t,e,n,i){var r=gt,s=js.transition;js.transition=null;try{gt=4,wd(t,e,n,i)}finally{gt=r,js.transition=s}}function wd(t,e,n,i){if(xu){var r=qf(t,e,n,i);if(r===null)Nc(t,e,i,Su,n),nm(t,i);else if(xS(r,t,e,n,i))i.stopPropagation();else if(nm(t,i),e&4&&-1<_S.indexOf(t)){for(;r!==null;){var s=Wa(r);if(s!==null&&ev(s),s=qf(t,e,n,i),s===null&&Nc(t,e,i,Su,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Nc(t,e,i,null,n)}}var Su=null;function qf(t,e,n,i){if(Su=null,t=Sd(i),t=ns(t),t!==null)if(e=vs(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Yg(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Su=t,null}function sv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(uS()){case Md:return 1;case Zg:return 4;case vu:case cS:return 16;case Qg:return 536870912;default:return 16}default:return 16}}var Rr=null,Td=null,Ql=null;function ov(){if(Ql)return Ql;var t,e=Td,n=e.length,i,r="value"in Rr?Rr.value:Rr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return Ql=r.slice(t,1<i?1-i:void 0)}function Jl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function il(){return!0}function rm(){return!1}function ti(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?il:rm,this.isPropagationStopped=rm,this}return Bt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=il)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=il)},persist:function(){},isPersistent:il}),e}var So={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ad=ti(So),Va=Bt({},So,{view:0,detail:0}),ES=ti(Va),wc,Tc,Do,Ku=Bt({},Va,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Rd,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Do&&(Do&&t.type==="mousemove"?(wc=t.screenX-Do.screenX,Tc=t.screenY-Do.screenY):Tc=wc=0,Do=t),wc)},movementY:function(t){return"movementY"in t?t.movementY:Tc}}),sm=ti(Ku),wS=Bt({},Ku,{dataTransfer:0}),TS=ti(wS),AS=Bt({},Va,{relatedTarget:0}),Ac=ti(AS),RS=Bt({},So,{animationName:0,elapsedTime:0,pseudoElement:0}),bS=ti(RS),CS=Bt({},So,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),PS=ti(CS),LS=Bt({},So,{data:0}),om=ti(LS),DS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},NS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},IS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function US(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=IS[t])?!!e[t]:!1}function Rd(){return US}var FS=Bt({},Va,{key:function(t){if(t.key){var e=DS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Jl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?NS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Rd,charCode:function(t){return t.type==="keypress"?Jl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Jl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),OS=ti(FS),kS=Bt({},Ku,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),am=ti(kS),BS=Bt({},Va,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Rd}),zS=ti(BS),HS=Bt({},So,{propertyName:0,elapsedTime:0,pseudoElement:0}),GS=ti(HS),VS=Bt({},Ku,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),WS=ti(VS),XS=[9,13,27,32],bd=ar&&"CompositionEvent"in window,sa=null;ar&&"documentMode"in document&&(sa=document.documentMode);var YS=ar&&"TextEvent"in window&&!sa,av=ar&&(!bd||sa&&8<sa&&11>=sa),lm=" ",um=!1;function lv(t,e){switch(t){case"keyup":return XS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function uv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Bs=!1;function qS(t,e){switch(t){case"compositionend":return uv(e);case"keypress":return e.which!==32?null:(um=!0,lm);case"textInput":return t=e.data,t===lm&&um?null:t;default:return null}}function $S(t,e){if(Bs)return t==="compositionend"||!bd&&lv(t,e)?(t=ov(),Ql=Td=Rr=null,Bs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return av&&e.locale!=="ko"?null:e.data;default:return null}}var KS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function cm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!KS[t.type]:e==="textarea"}function cv(t,e,n,i){Hg(i),e=Mu(e,"onChange"),0<e.length&&(n=new Ad("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var oa=null,ya=null;function ZS(t){Mv(t,0)}function Zu(t){var e=Gs(t);if(Ig(e))return t}function QS(t,e){if(t==="change")return e}var fv=!1;if(ar){var Rc;if(ar){var bc="oninput"in document;if(!bc){var fm=document.createElement("div");fm.setAttribute("oninput","return;"),bc=typeof fm.oninput=="function"}Rc=bc}else Rc=!1;fv=Rc&&(!document.documentMode||9<document.documentMode)}function hm(){oa&&(oa.detachEvent("onpropertychange",hv),ya=oa=null)}function hv(t){if(t.propertyName==="value"&&Zu(ya)){var e=[];cv(e,ya,t,Sd(t)),Xg(ZS,e)}}function JS(t,e,n){t==="focusin"?(hm(),oa=e,ya=n,oa.attachEvent("onpropertychange",hv)):t==="focusout"&&hm()}function jS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Zu(ya)}function eM(t,e){if(t==="click")return Zu(e)}function tM(t,e){if(t==="input"||t==="change")return Zu(e)}function nM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Ci=typeof Object.is=="function"?Object.is:nM;function Ea(t,e){if(Ci(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Cf.call(e,r)||!Ci(t[r],e[r]))return!1}return!0}function dm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function pm(t,e){var n=dm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=dm(n)}}function dv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?dv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function pv(){for(var t=window,e=pu();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=pu(t.document)}return e}function Cd(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function iM(t){var e=pv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&dv(n.ownerDocument.documentElement,n)){if(i!==null&&Cd(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=pm(n,s);var o=pm(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var rM=ar&&"documentMode"in document&&11>=document.documentMode,zs=null,$f=null,aa=null,Kf=!1;function mm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Kf||zs==null||zs!==pu(i)||(i=zs,"selectionStart"in i&&Cd(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),aa&&Ea(aa,i)||(aa=i,i=Mu($f,"onSelect"),0<i.length&&(e=new Ad("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=zs)))}function rl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Hs={animationend:rl("Animation","AnimationEnd"),animationiteration:rl("Animation","AnimationIteration"),animationstart:rl("Animation","AnimationStart"),transitionend:rl("Transition","TransitionEnd")},Cc={},mv={};ar&&(mv=document.createElement("div").style,"AnimationEvent"in window||(delete Hs.animationend.animation,delete Hs.animationiteration.animation,delete Hs.animationstart.animation),"TransitionEvent"in window||delete Hs.transitionend.transition);function Qu(t){if(Cc[t])return Cc[t];if(!Hs[t])return t;var e=Hs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in mv)return Cc[t]=e[n];return t}var gv=Qu("animationend"),vv=Qu("animationiteration"),_v=Qu("animationstart"),xv=Qu("transitionend"),Sv=new Map,gm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Gr(t,e){Sv.set(t,e),gs(e,[t])}for(var Pc=0;Pc<gm.length;Pc++){var Lc=gm[Pc],sM=Lc.toLowerCase(),oM=Lc[0].toUpperCase()+Lc.slice(1);Gr(sM,"on"+oM)}Gr(gv,"onAnimationEnd");Gr(vv,"onAnimationIteration");Gr(_v,"onAnimationStart");Gr("dblclick","onDoubleClick");Gr("focusin","onFocus");Gr("focusout","onBlur");Gr(xv,"onTransitionEnd");ro("onMouseEnter",["mouseout","mouseover"]);ro("onMouseLeave",["mouseout","mouseover"]);ro("onPointerEnter",["pointerout","pointerover"]);ro("onPointerLeave",["pointerout","pointerover"]);gs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));gs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));gs("onBeforeInput",["compositionend","keypress","textInput","paste"]);gs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));gs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));gs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Zo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),aM=new Set("cancel close invalid load scroll toggle".split(" ").concat(Zo));function vm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,sS(i,e,void 0,t),t.currentTarget=null}function Mv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;vm(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;vm(r,a,u),s=l}}}if(gu)throw t=Wf,gu=!1,Wf=null,t}function Rt(t,e){var n=e[eh];n===void 0&&(n=e[eh]=new Set);var i=t+"__bubble";n.has(i)||(yv(e,t,2,!1),n.add(i))}function Dc(t,e,n){var i=0;e&&(i|=4),yv(n,t,i,e)}var sl="_reactListening"+Math.random().toString(36).slice(2);function wa(t){if(!t[sl]){t[sl]=!0,Cg.forEach(function(n){n!=="selectionchange"&&(aM.has(n)||Dc(n,!1,t),Dc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[sl]||(e[sl]=!0,Dc("selectionchange",!1,e))}}function yv(t,e,n,i){switch(sv(e)){case 1:var r=MS;break;case 4:r=yS;break;default:r=wd}n=r.bind(null,e,n,t),r=void 0,!Vf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Nc(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=ns(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Xg(function(){var u=s,f=Sd(n),p=[];e:{var c=Sv.get(t);if(c!==void 0){var g=Ad,v=t;switch(t){case"keypress":if(Jl(n)===0)break e;case"keydown":case"keyup":g=OS;break;case"focusin":v="focus",g=Ac;break;case"focusout":v="blur",g=Ac;break;case"beforeblur":case"afterblur":g=Ac;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=sm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=TS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=zS;break;case gv:case vv:case _v:g=bS;break;case xv:g=GS;break;case"scroll":g=ES;break;case"wheel":g=WS;break;case"copy":case"cut":case"paste":g=PS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=am}var E=(e&4)!==0,_=!E&&t==="scroll",h=E?c!==null?c+"Capture":null:c;E=[];for(var d=u,S;d!==null;){S=d;var M=S.stateNode;if(S.tag===5&&M!==null&&(S=M,h!==null&&(M=_a(d,h),M!=null&&E.push(Ta(d,M,S)))),_)break;d=d.return}0<E.length&&(c=new g(c,v,null,n,f),p.push({event:c,listeners:E}))}}if(!(e&7)){e:{if(c=t==="mouseover"||t==="pointerover",g=t==="mouseout"||t==="pointerout",c&&n!==Hf&&(v=n.relatedTarget||n.fromElement)&&(ns(v)||v[lr]))break e;if((g||c)&&(c=f.window===f?f:(c=f.ownerDocument)?c.defaultView||c.parentWindow:window,g?(v=n.relatedTarget||n.toElement,g=u,v=v?ns(v):null,v!==null&&(_=vs(v),v!==_||v.tag!==5&&v.tag!==6)&&(v=null)):(g=null,v=u),g!==v)){if(E=sm,M="onMouseLeave",h="onMouseEnter",d="mouse",(t==="pointerout"||t==="pointerover")&&(E=am,M="onPointerLeave",h="onPointerEnter",d="pointer"),_=g==null?c:Gs(g),S=v==null?c:Gs(v),c=new E(M,d+"leave",g,n,f),c.target=_,c.relatedTarget=S,M=null,ns(f)===u&&(E=new E(h,d+"enter",v,n,f),E.target=S,E.relatedTarget=_,M=E),_=M,g&&v)t:{for(E=g,h=v,d=0,S=E;S;S=Ss(S))d++;for(S=0,M=h;M;M=Ss(M))S++;for(;0<d-S;)E=Ss(E),d--;for(;0<S-d;)h=Ss(h),S--;for(;d--;){if(E===h||h!==null&&E===h.alternate)break t;E=Ss(E),h=Ss(h)}E=null}else E=null;g!==null&&_m(p,c,g,E,!1),v!==null&&_!==null&&_m(p,_,v,E,!0)}}e:{if(c=u?Gs(u):window,g=c.nodeName&&c.nodeName.toLowerCase(),g==="select"||g==="input"&&c.type==="file")var y=QS;else if(cm(c))if(fv)y=tM;else{y=jS;var w=JS}else(g=c.nodeName)&&g.toLowerCase()==="input"&&(c.type==="checkbox"||c.type==="radio")&&(y=eM);if(y&&(y=y(t,u))){cv(p,y,n,f);break e}w&&w(t,c,u),t==="focusout"&&(w=c._wrapperState)&&w.controlled&&c.type==="number"&&Ff(c,"number",c.value)}switch(w=u?Gs(u):window,t){case"focusin":(cm(w)||w.contentEditable==="true")&&(zs=w,$f=u,aa=null);break;case"focusout":aa=$f=zs=null;break;case"mousedown":Kf=!0;break;case"contextmenu":case"mouseup":case"dragend":Kf=!1,mm(p,n,f);break;case"selectionchange":if(rM)break;case"keydown":case"keyup":mm(p,n,f)}var m;if(bd)e:{switch(t){case"compositionstart":var x="onCompositionStart";break e;case"compositionend":x="onCompositionEnd";break e;case"compositionupdate":x="onCompositionUpdate";break e}x=void 0}else Bs?lv(t,n)&&(x="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(x="onCompositionStart");x&&(av&&n.locale!=="ko"&&(Bs||x!=="onCompositionStart"?x==="onCompositionEnd"&&Bs&&(m=ov()):(Rr=f,Td="value"in Rr?Rr.value:Rr.textContent,Bs=!0)),w=Mu(u,x),0<w.length&&(x=new om(x,t,null,n,f),p.push({event:x,listeners:w}),m?x.data=m:(m=uv(n),m!==null&&(x.data=m)))),(m=YS?qS(t,n):$S(t,n))&&(u=Mu(u,"onBeforeInput"),0<u.length&&(f=new om("onBeforeInput","beforeinput",null,n,f),p.push({event:f,listeners:u}),f.data=m))}Mv(p,e)})}function Ta(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Mu(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=_a(t,n),s!=null&&i.unshift(Ta(t,s,r)),s=_a(t,e),s!=null&&i.push(Ta(t,s,r))),t=t.return}return i}function Ss(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function _m(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=_a(n,s),l!=null&&o.unshift(Ta(n,l,a))):r||(l=_a(n,s),l!=null&&o.push(Ta(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var lM=/\r\n?/g,uM=/\u0000|\uFFFD/g;function xm(t){return(typeof t=="string"?t:""+t).replace(lM,`
`).replace(uM,"")}function ol(t,e,n){if(e=xm(e),xm(t)!==e&&n)throw Error(le(425))}function yu(){}var Zf=null,Qf=null;function Jf(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var jf=typeof setTimeout=="function"?setTimeout:void 0,cM=typeof clearTimeout=="function"?clearTimeout:void 0,Sm=typeof Promise=="function"?Promise:void 0,fM=typeof queueMicrotask=="function"?queueMicrotask:typeof Sm<"u"?function(t){return Sm.resolve(null).then(t).catch(hM)}:jf;function hM(t){setTimeout(function(){throw t})}function Ic(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Ma(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Ma(e)}function Ir(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Mm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Mo=Math.random().toString(36).slice(2),ki="__reactFiber$"+Mo,Aa="__reactProps$"+Mo,lr="__reactContainer$"+Mo,eh="__reactEvents$"+Mo,dM="__reactListeners$"+Mo,pM="__reactHandles$"+Mo;function ns(t){var e=t[ki];if(e)return e;for(var n=t.parentNode;n;){if(e=n[lr]||n[ki]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Mm(t);t!==null;){if(n=t[ki])return n;t=Mm(t)}return e}t=n,n=t.parentNode}return null}function Wa(t){return t=t[ki]||t[lr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Gs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(le(33))}function Ju(t){return t[Aa]||null}var th=[],Vs=-1;function Vr(t){return{current:t}}function bt(t){0>Vs||(t.current=th[Vs],th[Vs]=null,Vs--)}function wt(t,e){Vs++,th[Vs]=t.current,t.current=e}var zr={},Sn=Vr(zr),Bn=Vr(!1),ls=zr;function so(t,e){var n=t.type.contextTypes;if(!n)return zr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function zn(t){return t=t.childContextTypes,t!=null}function Eu(){bt(Bn),bt(Sn)}function ym(t,e,n){if(Sn.current!==zr)throw Error(le(168));wt(Sn,e),wt(Bn,n)}function Ev(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(le(108,Jx(t)||"Unknown",r));return Bt({},n,i)}function wu(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||zr,ls=Sn.current,wt(Sn,t),wt(Bn,Bn.current),!0}function Em(t,e,n){var i=t.stateNode;if(!i)throw Error(le(169));n?(t=Ev(t,e,ls),i.__reactInternalMemoizedMergedChildContext=t,bt(Bn),bt(Sn),wt(Sn,t)):bt(Bn),wt(Bn,n)}var er=null,ju=!1,Uc=!1;function wv(t){er===null?er=[t]:er.push(t)}function mM(t){ju=!0,wv(t)}function Wr(){if(!Uc&&er!==null){Uc=!0;var t=0,e=gt;try{var n=er;for(gt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}er=null,ju=!1}catch(r){throw er!==null&&(er=er.slice(t+1)),Kg(Md,Wr),r}finally{gt=e,Uc=!1}}return null}var Ws=[],Xs=0,Tu=null,Au=0,si=[],oi=0,us=null,tr=1,nr="";function jr(t,e){Ws[Xs++]=Au,Ws[Xs++]=Tu,Tu=t,Au=e}function Tv(t,e,n){si[oi++]=tr,si[oi++]=nr,si[oi++]=us,us=t;var i=tr;t=nr;var r=32-Ai(i)-1;i&=~(1<<r),n+=1;var s=32-Ai(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,tr=1<<32-Ai(e)+r|n<<r|i,nr=s+t}else tr=1<<s|n<<r|i,nr=t}function Pd(t){t.return!==null&&(jr(t,1),Tv(t,1,0))}function Ld(t){for(;t===Tu;)Tu=Ws[--Xs],Ws[Xs]=null,Au=Ws[--Xs],Ws[Xs]=null;for(;t===us;)us=si[--oi],si[oi]=null,nr=si[--oi],si[oi]=null,tr=si[--oi],si[oi]=null}var Jn=null,Qn=null,Lt=!1,Mi=null;function Av(t,e){var n=li(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function wm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Jn=t,Qn=Ir(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Jn=t,Qn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=us!==null?{id:tr,overflow:nr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=li(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Jn=t,Qn=null,!0):!1;default:return!1}}function nh(t){return(t.mode&1)!==0&&(t.flags&128)===0}function ih(t){if(Lt){var e=Qn;if(e){var n=e;if(!wm(t,e)){if(nh(t))throw Error(le(418));e=Ir(n.nextSibling);var i=Jn;e&&wm(t,e)?Av(i,n):(t.flags=t.flags&-4097|2,Lt=!1,Jn=t)}}else{if(nh(t))throw Error(le(418));t.flags=t.flags&-4097|2,Lt=!1,Jn=t}}}function Tm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Jn=t}function al(t){if(t!==Jn)return!1;if(!Lt)return Tm(t),Lt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Jf(t.type,t.memoizedProps)),e&&(e=Qn)){if(nh(t))throw Rv(),Error(le(418));for(;e;)Av(t,e),e=Ir(e.nextSibling)}if(Tm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(le(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Qn=Ir(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Qn=null}}else Qn=Jn?Ir(t.stateNode.nextSibling):null;return!0}function Rv(){for(var t=Qn;t;)t=Ir(t.nextSibling)}function oo(){Qn=Jn=null,Lt=!1}function Dd(t){Mi===null?Mi=[t]:Mi.push(t)}var gM=fr.ReactCurrentBatchConfig;function No(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(le(309));var i=n.stateNode}if(!i)throw Error(le(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(le(284));if(!n._owner)throw Error(le(290,t))}return t}function ll(t,e){throw t=Object.prototype.toString.call(e),Error(le(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Am(t){var e=t._init;return e(t._payload)}function bv(t){function e(h,d){if(t){var S=h.deletions;S===null?(h.deletions=[d],h.flags|=16):S.push(d)}}function n(h,d){if(!t)return null;for(;d!==null;)e(h,d),d=d.sibling;return null}function i(h,d){for(h=new Map;d!==null;)d.key!==null?h.set(d.key,d):h.set(d.index,d),d=d.sibling;return h}function r(h,d){return h=kr(h,d),h.index=0,h.sibling=null,h}function s(h,d,S){return h.index=S,t?(S=h.alternate,S!==null?(S=S.index,S<d?(h.flags|=2,d):S):(h.flags|=2,d)):(h.flags|=1048576,d)}function o(h){return t&&h.alternate===null&&(h.flags|=2),h}function a(h,d,S,M){return d===null||d.tag!==6?(d=Gc(S,h.mode,M),d.return=h,d):(d=r(d,S),d.return=h,d)}function l(h,d,S,M){var y=S.type;return y===ks?f(h,d,S.props.children,M,S.key):d!==null&&(d.elementType===y||typeof y=="object"&&y!==null&&y.$$typeof===Mr&&Am(y)===d.type)?(M=r(d,S.props),M.ref=No(h,d,S),M.return=h,M):(M=su(S.type,S.key,S.props,null,h.mode,M),M.ref=No(h,d,S),M.return=h,M)}function u(h,d,S,M){return d===null||d.tag!==4||d.stateNode.containerInfo!==S.containerInfo||d.stateNode.implementation!==S.implementation?(d=Vc(S,h.mode,M),d.return=h,d):(d=r(d,S.children||[]),d.return=h,d)}function f(h,d,S,M,y){return d===null||d.tag!==7?(d=os(S,h.mode,M,y),d.return=h,d):(d=r(d,S),d.return=h,d)}function p(h,d,S){if(typeof d=="string"&&d!==""||typeof d=="number")return d=Gc(""+d,h.mode,S),d.return=h,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case Qa:return S=su(d.type,d.key,d.props,null,h.mode,S),S.ref=No(h,null,d),S.return=h,S;case Os:return d=Vc(d,h.mode,S),d.return=h,d;case Mr:var M=d._init;return p(h,M(d._payload),S)}if($o(d)||bo(d))return d=os(d,h.mode,S,null),d.return=h,d;ll(h,d)}return null}function c(h,d,S,M){var y=d!==null?d.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return y!==null?null:a(h,d,""+S,M);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Qa:return S.key===y?l(h,d,S,M):null;case Os:return S.key===y?u(h,d,S,M):null;case Mr:return y=S._init,c(h,d,y(S._payload),M)}if($o(S)||bo(S))return y!==null?null:f(h,d,S,M,null);ll(h,S)}return null}function g(h,d,S,M,y){if(typeof M=="string"&&M!==""||typeof M=="number")return h=h.get(S)||null,a(d,h,""+M,y);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Qa:return h=h.get(M.key===null?S:M.key)||null,l(d,h,M,y);case Os:return h=h.get(M.key===null?S:M.key)||null,u(d,h,M,y);case Mr:var w=M._init;return g(h,d,S,w(M._payload),y)}if($o(M)||bo(M))return h=h.get(S)||null,f(d,h,M,y,null);ll(d,M)}return null}function v(h,d,S,M){for(var y=null,w=null,m=d,x=d=0,b=null;m!==null&&x<S.length;x++){m.index>x?(b=m,m=null):b=m.sibling;var A=c(h,m,S[x],M);if(A===null){m===null&&(m=b);break}t&&m&&A.alternate===null&&e(h,m),d=s(A,d,x),w===null?y=A:w.sibling=A,w=A,m=b}if(x===S.length)return n(h,m),Lt&&jr(h,x),y;if(m===null){for(;x<S.length;x++)m=p(h,S[x],M),m!==null&&(d=s(m,d,x),w===null?y=m:w.sibling=m,w=m);return Lt&&jr(h,x),y}for(m=i(h,m);x<S.length;x++)b=g(m,h,x,S[x],M),b!==null&&(t&&b.alternate!==null&&m.delete(b.key===null?x:b.key),d=s(b,d,x),w===null?y=b:w.sibling=b,w=b);return t&&m.forEach(function(C){return e(h,C)}),Lt&&jr(h,x),y}function E(h,d,S,M){var y=bo(S);if(typeof y!="function")throw Error(le(150));if(S=y.call(S),S==null)throw Error(le(151));for(var w=y=null,m=d,x=d=0,b=null,A=S.next();m!==null&&!A.done;x++,A=S.next()){m.index>x?(b=m,m=null):b=m.sibling;var C=c(h,m,A.value,M);if(C===null){m===null&&(m=b);break}t&&m&&C.alternate===null&&e(h,m),d=s(C,d,x),w===null?y=C:w.sibling=C,w=C,m=b}if(A.done)return n(h,m),Lt&&jr(h,x),y;if(m===null){for(;!A.done;x++,A=S.next())A=p(h,A.value,M),A!==null&&(d=s(A,d,x),w===null?y=A:w.sibling=A,w=A);return Lt&&jr(h,x),y}for(m=i(h,m);!A.done;x++,A=S.next())A=g(m,h,x,A.value,M),A!==null&&(t&&A.alternate!==null&&m.delete(A.key===null?x:A.key),d=s(A,d,x),w===null?y=A:w.sibling=A,w=A);return t&&m.forEach(function(D){return e(h,D)}),Lt&&jr(h,x),y}function _(h,d,S,M){if(typeof S=="object"&&S!==null&&S.type===ks&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case Qa:e:{for(var y=S.key,w=d;w!==null;){if(w.key===y){if(y=S.type,y===ks){if(w.tag===7){n(h,w.sibling),d=r(w,S.props.children),d.return=h,h=d;break e}}else if(w.elementType===y||typeof y=="object"&&y!==null&&y.$$typeof===Mr&&Am(y)===w.type){n(h,w.sibling),d=r(w,S.props),d.ref=No(h,w,S),d.return=h,h=d;break e}n(h,w);break}else e(h,w);w=w.sibling}S.type===ks?(d=os(S.props.children,h.mode,M,S.key),d.return=h,h=d):(M=su(S.type,S.key,S.props,null,h.mode,M),M.ref=No(h,d,S),M.return=h,h=M)}return o(h);case Os:e:{for(w=S.key;d!==null;){if(d.key===w)if(d.tag===4&&d.stateNode.containerInfo===S.containerInfo&&d.stateNode.implementation===S.implementation){n(h,d.sibling),d=r(d,S.children||[]),d.return=h,h=d;break e}else{n(h,d);break}else e(h,d);d=d.sibling}d=Vc(S,h.mode,M),d.return=h,h=d}return o(h);case Mr:return w=S._init,_(h,d,w(S._payload),M)}if($o(S))return v(h,d,S,M);if(bo(S))return E(h,d,S,M);ll(h,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,d!==null&&d.tag===6?(n(h,d.sibling),d=r(d,S),d.return=h,h=d):(n(h,d),d=Gc(S,h.mode,M),d.return=h,h=d),o(h)):n(h,d)}return _}var ao=bv(!0),Cv=bv(!1),Ru=Vr(null),bu=null,Ys=null,Nd=null;function Id(){Nd=Ys=bu=null}function Ud(t){var e=Ru.current;bt(Ru),t._currentValue=e}function rh(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function eo(t,e){bu=t,Nd=Ys=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Fn=!0),t.firstContext=null)}function ci(t){var e=t._currentValue;if(Nd!==t)if(t={context:t,memoizedValue:e,next:null},Ys===null){if(bu===null)throw Error(le(308));Ys=t,bu.dependencies={lanes:0,firstContext:t}}else Ys=Ys.next=t;return e}var is=null;function Fd(t){is===null?is=[t]:is.push(t)}function Pv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Fd(e)):(n.next=r.next,r.next=n),e.interleaved=n,ur(t,i)}function ur(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var yr=!1;function Od(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Lv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function rr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Ur(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,at&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,ur(t,n)}return r=i.interleaved,r===null?(e.next=e,Fd(i)):(e.next=r.next,r.next=e),i.interleaved=e,ur(t,n)}function jl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,yd(t,n)}}function Rm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Cu(t,e,n,i){var r=t.updateQueue;yr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var f=t.alternate;f!==null&&(f=f.updateQueue,a=f.lastBaseUpdate,a!==o&&(a===null?f.firstBaseUpdate=u:a.next=u,f.lastBaseUpdate=l))}if(s!==null){var p=r.baseState;o=0,f=u=l=null,a=s;do{var c=a.lane,g=a.eventTime;if((i&c)===c){f!==null&&(f=f.next={eventTime:g,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var v=t,E=a;switch(c=e,g=n,E.tag){case 1:if(v=E.payload,typeof v=="function"){p=v.call(g,p,c);break e}p=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=E.payload,c=typeof v=="function"?v.call(g,p,c):v,c==null)break e;p=Bt({},p,c);break e;case 2:yr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,c=r.effects,c===null?r.effects=[a]:c.push(a))}else g={eventTime:g,lane:c,tag:a.tag,payload:a.payload,callback:a.callback,next:null},f===null?(u=f=g,l=p):f=f.next=g,o|=c;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;c=a,a=c.next,c.next=null,r.lastBaseUpdate=c,r.shared.pending=null}}while(!0);if(f===null&&(l=p),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);fs|=o,t.lanes=o,t.memoizedState=p}}function bm(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(le(191,r));r.call(i)}}}var Xa={},Vi=Vr(Xa),Ra=Vr(Xa),ba=Vr(Xa);function rs(t){if(t===Xa)throw Error(le(174));return t}function kd(t,e){switch(wt(ba,e),wt(Ra,t),wt(Vi,Xa),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:kf(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=kf(e,t)}bt(Vi),wt(Vi,e)}function lo(){bt(Vi),bt(Ra),bt(ba)}function Dv(t){rs(ba.current);var e=rs(Vi.current),n=kf(e,t.type);e!==n&&(wt(Ra,t),wt(Vi,n))}function Bd(t){Ra.current===t&&(bt(Vi),bt(Ra))}var Ut=Vr(0);function Pu(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Fc=[];function zd(){for(var t=0;t<Fc.length;t++)Fc[t]._workInProgressVersionPrimary=null;Fc.length=0}var eu=fr.ReactCurrentDispatcher,Oc=fr.ReactCurrentBatchConfig,cs=0,kt=null,$t=null,tn=null,Lu=!1,la=!1,Ca=0,vM=0;function pn(){throw Error(le(321))}function Hd(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Ci(t[n],e[n]))return!1;return!0}function Gd(t,e,n,i,r,s){if(cs=s,kt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,eu.current=t===null||t.memoizedState===null?MM:yM,t=n(i,r),la){s=0;do{if(la=!1,Ca=0,25<=s)throw Error(le(301));s+=1,tn=$t=null,e.updateQueue=null,eu.current=EM,t=n(i,r)}while(la)}if(eu.current=Du,e=$t!==null&&$t.next!==null,cs=0,tn=$t=kt=null,Lu=!1,e)throw Error(le(300));return t}function Vd(){var t=Ca!==0;return Ca=0,t}function Fi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return tn===null?kt.memoizedState=tn=t:tn=tn.next=t,tn}function fi(){if($t===null){var t=kt.alternate;t=t!==null?t.memoizedState:null}else t=$t.next;var e=tn===null?kt.memoizedState:tn.next;if(e!==null)tn=e,$t=t;else{if(t===null)throw Error(le(310));$t=t,t={memoizedState:$t.memoizedState,baseState:$t.baseState,baseQueue:$t.baseQueue,queue:$t.queue,next:null},tn===null?kt.memoizedState=tn=t:tn=tn.next=t}return tn}function Pa(t,e){return typeof e=="function"?e(t):e}function kc(t){var e=fi(),n=e.queue;if(n===null)throw Error(le(311));n.lastRenderedReducer=t;var i=$t,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var f=u.lane;if((cs&f)===f)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var p={lane:f,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=p,o=i):l=l.next=p,kt.lanes|=f,fs|=f}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Ci(i,e.memoizedState)||(Fn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,kt.lanes|=s,fs|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Bc(t){var e=fi(),n=e.queue;if(n===null)throw Error(le(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);Ci(s,e.memoizedState)||(Fn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Nv(){}function Iv(t,e){var n=kt,i=fi(),r=e(),s=!Ci(i.memoizedState,r);if(s&&(i.memoizedState=r,Fn=!0),i=i.queue,Wd(Ov.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||tn!==null&&tn.memoizedState.tag&1){if(n.flags|=2048,La(9,Fv.bind(null,n,i,r,e),void 0,null),nn===null)throw Error(le(349));cs&30||Uv(n,e,r)}return r}function Uv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=kt.updateQueue,e===null?(e={lastEffect:null,stores:null},kt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Fv(t,e,n,i){e.value=n,e.getSnapshot=i,kv(e)&&Bv(t)}function Ov(t,e,n){return n(function(){kv(e)&&Bv(t)})}function kv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Ci(t,n)}catch{return!0}}function Bv(t){var e=ur(t,1);e!==null&&Ri(e,t,1,-1)}function Cm(t){var e=Fi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Pa,lastRenderedState:t},e.queue=t,t=t.dispatch=SM.bind(null,kt,t),[e.memoizedState,t]}function La(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=kt.updateQueue,e===null?(e={lastEffect:null,stores:null},kt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function zv(){return fi().memoizedState}function tu(t,e,n,i){var r=Fi();kt.flags|=t,r.memoizedState=La(1|e,n,void 0,i===void 0?null:i)}function ec(t,e,n,i){var r=fi();i=i===void 0?null:i;var s=void 0;if($t!==null){var o=$t.memoizedState;if(s=o.destroy,i!==null&&Hd(i,o.deps)){r.memoizedState=La(e,n,s,i);return}}kt.flags|=t,r.memoizedState=La(1|e,n,s,i)}function Pm(t,e){return tu(8390656,8,t,e)}function Wd(t,e){return ec(2048,8,t,e)}function Hv(t,e){return ec(4,2,t,e)}function Gv(t,e){return ec(4,4,t,e)}function Vv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Wv(t,e,n){return n=n!=null?n.concat([t]):null,ec(4,4,Vv.bind(null,e,t),n)}function Xd(){}function Xv(t,e){var n=fi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Hd(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Yv(t,e){var n=fi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Hd(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function qv(t,e,n){return cs&21?(Ci(n,e)||(n=Jg(),kt.lanes|=n,fs|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Fn=!0),t.memoizedState=n)}function _M(t,e){var n=gt;gt=n!==0&&4>n?n:4,t(!0);var i=Oc.transition;Oc.transition={};try{t(!1),e()}finally{gt=n,Oc.transition=i}}function $v(){return fi().memoizedState}function xM(t,e,n){var i=Or(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Kv(t))Zv(e,n);else if(n=Pv(t,e,n,i),n!==null){var r=Cn();Ri(n,t,i,r),Qv(n,e,i)}}function SM(t,e,n){var i=Or(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Kv(t))Zv(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,Ci(a,o)){var l=e.interleaved;l===null?(r.next=r,Fd(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=Pv(t,e,r,i),n!==null&&(r=Cn(),Ri(n,t,i,r),Qv(n,e,i))}}function Kv(t){var e=t.alternate;return t===kt||e!==null&&e===kt}function Zv(t,e){la=Lu=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Qv(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,yd(t,n)}}var Du={readContext:ci,useCallback:pn,useContext:pn,useEffect:pn,useImperativeHandle:pn,useInsertionEffect:pn,useLayoutEffect:pn,useMemo:pn,useReducer:pn,useRef:pn,useState:pn,useDebugValue:pn,useDeferredValue:pn,useTransition:pn,useMutableSource:pn,useSyncExternalStore:pn,useId:pn,unstable_isNewReconciler:!1},MM={readContext:ci,useCallback:function(t,e){return Fi().memoizedState=[t,e===void 0?null:e],t},useContext:ci,useEffect:Pm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,tu(4194308,4,Vv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return tu(4194308,4,t,e)},useInsertionEffect:function(t,e){return tu(4,2,t,e)},useMemo:function(t,e){var n=Fi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Fi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=xM.bind(null,kt,t),[i.memoizedState,t]},useRef:function(t){var e=Fi();return t={current:t},e.memoizedState=t},useState:Cm,useDebugValue:Xd,useDeferredValue:function(t){return Fi().memoizedState=t},useTransition:function(){var t=Cm(!1),e=t[0];return t=_M.bind(null,t[1]),Fi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=kt,r=Fi();if(Lt){if(n===void 0)throw Error(le(407));n=n()}else{if(n=e(),nn===null)throw Error(le(349));cs&30||Uv(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Pm(Ov.bind(null,i,s,t),[t]),i.flags|=2048,La(9,Fv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Fi(),e=nn.identifierPrefix;if(Lt){var n=nr,i=tr;n=(i&~(1<<32-Ai(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Ca++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=vM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},yM={readContext:ci,useCallback:Xv,useContext:ci,useEffect:Wd,useImperativeHandle:Wv,useInsertionEffect:Hv,useLayoutEffect:Gv,useMemo:Yv,useReducer:kc,useRef:zv,useState:function(){return kc(Pa)},useDebugValue:Xd,useDeferredValue:function(t){var e=fi();return qv(e,$t.memoizedState,t)},useTransition:function(){var t=kc(Pa)[0],e=fi().memoizedState;return[t,e]},useMutableSource:Nv,useSyncExternalStore:Iv,useId:$v,unstable_isNewReconciler:!1},EM={readContext:ci,useCallback:Xv,useContext:ci,useEffect:Wd,useImperativeHandle:Wv,useInsertionEffect:Hv,useLayoutEffect:Gv,useMemo:Yv,useReducer:Bc,useRef:zv,useState:function(){return Bc(Pa)},useDebugValue:Xd,useDeferredValue:function(t){var e=fi();return $t===null?e.memoizedState=t:qv(e,$t.memoizedState,t)},useTransition:function(){var t=Bc(Pa)[0],e=fi().memoizedState;return[t,e]},useMutableSource:Nv,useSyncExternalStore:Iv,useId:$v,unstable_isNewReconciler:!1};function xi(t,e){if(t&&t.defaultProps){e=Bt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function sh(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Bt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var tc={isMounted:function(t){return(t=t._reactInternals)?vs(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Cn(),r=Or(t),s=rr(i,r);s.payload=e,n!=null&&(s.callback=n),e=Ur(t,s,r),e!==null&&(Ri(e,t,r,i),jl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Cn(),r=Or(t),s=rr(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Ur(t,s,r),e!==null&&(Ri(e,t,r,i),jl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Cn(),i=Or(t),r=rr(n,i);r.tag=2,e!=null&&(r.callback=e),e=Ur(t,r,i),e!==null&&(Ri(e,t,i,n),jl(e,t,i))}};function Lm(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Ea(n,i)||!Ea(r,s):!0}function Jv(t,e,n){var i=!1,r=zr,s=e.contextType;return typeof s=="object"&&s!==null?s=ci(s):(r=zn(e)?ls:Sn.current,i=e.contextTypes,s=(i=i!=null)?so(t,r):zr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=tc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Dm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&tc.enqueueReplaceState(e,e.state,null)}function oh(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Od(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=ci(s):(s=zn(e)?ls:Sn.current,r.context=so(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(sh(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&tc.enqueueReplaceState(r,r.state,null),Cu(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function uo(t,e){try{var n="",i=e;do n+=Qx(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function zc(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function ah(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var wM=typeof WeakMap=="function"?WeakMap:Map;function jv(t,e,n){n=rr(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Iu||(Iu=!0,vh=i),ah(t,e)},n}function e_(t,e,n){n=rr(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){ah(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){ah(t,e),typeof i!="function"&&(Fr===null?Fr=new Set([this]):Fr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function Nm(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new wM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=kM.bind(null,t,e,n),e.then(t,t))}function Im(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Um(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=rr(-1,1),e.tag=2,Ur(n,e,1))),n.lanes|=1),t)}var TM=fr.ReactCurrentOwner,Fn=!1;function Tn(t,e,n,i){e.child=t===null?Cv(e,null,n,i):ao(e,t.child,n,i)}function Fm(t,e,n,i,r){n=n.render;var s=e.ref;return eo(e,r),i=Gd(t,e,n,i,s,r),n=Vd(),t!==null&&!Fn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,cr(t,e,r)):(Lt&&n&&Pd(e),e.flags|=1,Tn(t,e,i,r),e.child)}function Om(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!jd(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,t_(t,e,s,i,r)):(t=su(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:Ea,n(o,i)&&t.ref===e.ref)return cr(t,e,r)}return e.flags|=1,t=kr(s,i),t.ref=e.ref,t.return=e,e.child=t}function t_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Ea(s,i)&&t.ref===e.ref)if(Fn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Fn=!0);else return e.lanes=t.lanes,cr(t,e,r)}return lh(t,e,n,i,r)}function n_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},wt($s,qn),qn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,wt($s,qn),qn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,wt($s,qn),qn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,wt($s,qn),qn|=i;return Tn(t,e,r,n),e.child}function i_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function lh(t,e,n,i,r){var s=zn(n)?ls:Sn.current;return s=so(e,s),eo(e,r),n=Gd(t,e,n,i,s,r),i=Vd(),t!==null&&!Fn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,cr(t,e,r)):(Lt&&i&&Pd(e),e.flags|=1,Tn(t,e,n,r),e.child)}function km(t,e,n,i,r){if(zn(n)){var s=!0;wu(e)}else s=!1;if(eo(e,r),e.stateNode===null)nu(t,e),Jv(e,n,i),oh(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=ci(u):(u=zn(n)?ls:Sn.current,u=so(e,u));var f=n.getDerivedStateFromProps,p=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function";p||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&Dm(e,o,i,u),yr=!1;var c=e.memoizedState;o.state=c,Cu(e,i,o,r),l=e.memoizedState,a!==i||c!==l||Bn.current||yr?(typeof f=="function"&&(sh(e,n,f,i),l=e.memoizedState),(a=yr||Lm(e,n,a,i,c,l,u))?(p||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Lv(t,e),a=e.memoizedProps,u=e.type===e.elementType?a:xi(e.type,a),o.props=u,p=e.pendingProps,c=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=ci(l):(l=zn(n)?ls:Sn.current,l=so(e,l));var g=n.getDerivedStateFromProps;(f=typeof g=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==p||c!==l)&&Dm(e,o,i,l),yr=!1,c=e.memoizedState,o.state=c,Cu(e,i,o,r);var v=e.memoizedState;a!==p||c!==v||Bn.current||yr?(typeof g=="function"&&(sh(e,n,g,i),v=e.memoizedState),(u=yr||Lm(e,n,u,i,c,v,l)||!1)?(f||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,v,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,v,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&c===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&c===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),o.props=i,o.state=v,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&c===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&c===t.memoizedState||(e.flags|=1024),i=!1)}return uh(t,e,n,i,s,r)}function uh(t,e,n,i,r,s){i_(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Em(e,n,!1),cr(t,e,s);i=e.stateNode,TM.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=ao(e,t.child,null,s),e.child=ao(e,null,a,s)):Tn(t,e,a,s),e.memoizedState=i.state,r&&Em(e,n,!0),e.child}function r_(t){var e=t.stateNode;e.pendingContext?ym(t,e.pendingContext,e.pendingContext!==e.context):e.context&&ym(t,e.context,!1),kd(t,e.containerInfo)}function Bm(t,e,n,i,r){return oo(),Dd(r),e.flags|=256,Tn(t,e,n,i),e.child}var ch={dehydrated:null,treeContext:null,retryLane:0};function fh(t){return{baseLanes:t,cachePool:null,transitions:null}}function s_(t,e,n){var i=e.pendingProps,r=Ut.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),wt(Ut,r&1),t===null)return ih(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=rc(o,i,0,null),t=os(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=fh(n),e.memoizedState=ch,t):Yd(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return AM(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=kr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=kr(a,s):(s=os(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?fh(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=ch,i}return s=t.child,t=s.sibling,i=kr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Yd(t,e){return e=rc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function ul(t,e,n,i){return i!==null&&Dd(i),ao(e,t.child,null,n),t=Yd(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function AM(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=zc(Error(le(422))),ul(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=rc({mode:"visible",children:i.children},r,0,null),s=os(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&ao(e,t.child,null,o),e.child.memoizedState=fh(o),e.memoizedState=ch,s);if(!(e.mode&1))return ul(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(le(419)),i=zc(s,i,void 0),ul(t,e,o,i)}if(a=(o&t.childLanes)!==0,Fn||a){if(i=nn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,ur(t,r),Ri(i,t,r,-1))}return Jd(),i=zc(Error(le(421))),ul(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=BM.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Qn=Ir(r.nextSibling),Jn=e,Lt=!0,Mi=null,t!==null&&(si[oi++]=tr,si[oi++]=nr,si[oi++]=us,tr=t.id,nr=t.overflow,us=e),e=Yd(e,i.children),e.flags|=4096,e)}function zm(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),rh(t.return,e,n)}function Hc(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function o_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Tn(t,e,i.children,n),i=Ut.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&zm(t,n,e);else if(t.tag===19)zm(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(wt(Ut,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Pu(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Hc(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Pu(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Hc(e,!0,n,null,s);break;case"together":Hc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function nu(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function cr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),fs|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(le(153));if(e.child!==null){for(t=e.child,n=kr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=kr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function RM(t,e,n){switch(e.tag){case 3:r_(e),oo();break;case 5:Dv(e);break;case 1:zn(e.type)&&wu(e);break;case 4:kd(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;wt(Ru,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(wt(Ut,Ut.current&1),e.flags|=128,null):n&e.child.childLanes?s_(t,e,n):(wt(Ut,Ut.current&1),t=cr(t,e,n),t!==null?t.sibling:null);wt(Ut,Ut.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return o_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),wt(Ut,Ut.current),i)break;return null;case 22:case 23:return e.lanes=0,n_(t,e,n)}return cr(t,e,n)}var a_,hh,l_,u_;a_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};hh=function(){};l_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,rs(Vi.current);var s=null;switch(n){case"input":r=If(t,r),i=If(t,i),s=[];break;case"select":r=Bt({},r,{value:void 0}),i=Bt({},i,{value:void 0}),s=[];break;case"textarea":r=Of(t,r),i=Of(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=yu)}Bf(n,i);var o;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(ga.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(ga.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Rt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};u_=function(t,e,n,i){n!==i&&(e.flags|=4)};function Io(t,e){if(!Lt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function mn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function bM(t,e,n){var i=e.pendingProps;switch(Ld(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return mn(e),null;case 1:return zn(e.type)&&Eu(),mn(e),null;case 3:return i=e.stateNode,lo(),bt(Bn),bt(Sn),zd(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(al(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Mi!==null&&(Sh(Mi),Mi=null))),hh(t,e),mn(e),null;case 5:Bd(e);var r=rs(ba.current);if(n=e.type,t!==null&&e.stateNode!=null)l_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(le(166));return mn(e),null}if(t=rs(Vi.current),al(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[ki]=e,i[Aa]=s,t=(e.mode&1)!==0,n){case"dialog":Rt("cancel",i),Rt("close",i);break;case"iframe":case"object":case"embed":Rt("load",i);break;case"video":case"audio":for(r=0;r<Zo.length;r++)Rt(Zo[r],i);break;case"source":Rt("error",i);break;case"img":case"image":case"link":Rt("error",i),Rt("load",i);break;case"details":Rt("toggle",i);break;case"input":Kp(i,s),Rt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Rt("invalid",i);break;case"textarea":Qp(i,s),Rt("invalid",i)}Bf(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&ol(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&ol(i.textContent,a,t),r=["children",""+a]):ga.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Rt("scroll",i)}switch(n){case"input":Ja(i),Zp(i,s,!0);break;case"textarea":Ja(i),Jp(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=yu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Og(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[ki]=e,t[Aa]=i,a_(t,e,!1,!1),e.stateNode=t;e:{switch(o=zf(n,i),n){case"dialog":Rt("cancel",t),Rt("close",t),r=i;break;case"iframe":case"object":case"embed":Rt("load",t),r=i;break;case"video":case"audio":for(r=0;r<Zo.length;r++)Rt(Zo[r],t);r=i;break;case"source":Rt("error",t),r=i;break;case"img":case"image":case"link":Rt("error",t),Rt("load",t),r=i;break;case"details":Rt("toggle",t),r=i;break;case"input":Kp(t,i),r=If(t,i),Rt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Bt({},i,{value:void 0}),Rt("invalid",t);break;case"textarea":Qp(t,i),r=Of(t,i),Rt("invalid",t);break;default:r=i}Bf(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?zg(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&kg(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&va(t,l):typeof l=="number"&&va(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(ga.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Rt("scroll",t):l!=null&&gd(t,s,l,o))}switch(n){case"input":Ja(t),Zp(t,i,!1);break;case"textarea":Ja(t),Jp(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Br(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Zs(t,!!i.multiple,s,!1):i.defaultValue!=null&&Zs(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=yu)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return mn(e),null;case 6:if(t&&e.stateNode!=null)u_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(le(166));if(n=rs(ba.current),rs(Vi.current),al(e)){if(i=e.stateNode,n=e.memoizedProps,i[ki]=e,(s=i.nodeValue!==n)&&(t=Jn,t!==null))switch(t.tag){case 3:ol(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&ol(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[ki]=e,e.stateNode=i}return mn(e),null;case 13:if(bt(Ut),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Lt&&Qn!==null&&e.mode&1&&!(e.flags&128))Rv(),oo(),e.flags|=98560,s=!1;else if(s=al(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(le(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(le(317));s[ki]=e}else oo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;mn(e),s=!1}else Mi!==null&&(Sh(Mi),Mi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Ut.current&1?Zt===0&&(Zt=3):Jd())),e.updateQueue!==null&&(e.flags|=4),mn(e),null);case 4:return lo(),hh(t,e),t===null&&wa(e.stateNode.containerInfo),mn(e),null;case 10:return Ud(e.type._context),mn(e),null;case 17:return zn(e.type)&&Eu(),mn(e),null;case 19:if(bt(Ut),s=e.memoizedState,s===null)return mn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Io(s,!1);else{if(Zt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Pu(t),o!==null){for(e.flags|=128,Io(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return wt(Ut,Ut.current&1|2),e.child}t=t.sibling}s.tail!==null&&Ht()>co&&(e.flags|=128,i=!0,Io(s,!1),e.lanes=4194304)}else{if(!i)if(t=Pu(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Io(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Lt)return mn(e),null}else 2*Ht()-s.renderingStartTime>co&&n!==1073741824&&(e.flags|=128,i=!0,Io(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Ht(),e.sibling=null,n=Ut.current,wt(Ut,i?n&1|2:n&1),e):(mn(e),null);case 22:case 23:return Qd(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?qn&1073741824&&(mn(e),e.subtreeFlags&6&&(e.flags|=8192)):mn(e),null;case 24:return null;case 25:return null}throw Error(le(156,e.tag))}function CM(t,e){switch(Ld(e),e.tag){case 1:return zn(e.type)&&Eu(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return lo(),bt(Bn),bt(Sn),zd(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Bd(e),null;case 13:if(bt(Ut),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(le(340));oo()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return bt(Ut),null;case 4:return lo(),null;case 10:return Ud(e.type._context),null;case 22:case 23:return Qd(),null;case 24:return null;default:return null}}var cl=!1,_n=!1,PM=typeof WeakSet=="function"?WeakSet:Set,Ce=null;function qs(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){zt(t,e,i)}else n.current=null}function dh(t,e,n){try{n()}catch(i){zt(t,e,i)}}var Hm=!1;function LM(t,e){if(Zf=xu,t=pv(),Cd(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,u=0,f=0,p=t,c=null;t:for(;;){for(var g;p!==n||r!==0&&p.nodeType!==3||(a=o+r),p!==s||i!==0&&p.nodeType!==3||(l=o+i),p.nodeType===3&&(o+=p.nodeValue.length),(g=p.firstChild)!==null;)c=p,p=g;for(;;){if(p===t)break t;if(c===n&&++u===r&&(a=o),c===s&&++f===i&&(l=o),(g=p.nextSibling)!==null)break;p=c,c=p.parentNode}p=g}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Qf={focusedElem:t,selectionRange:n},xu=!1,Ce=e;Ce!==null;)if(e=Ce,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ce=t;else for(;Ce!==null;){e=Ce;try{var v=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var E=v.memoizedProps,_=v.memoizedState,h=e.stateNode,d=h.getSnapshotBeforeUpdate(e.elementType===e.type?E:xi(e.type,E),_);h.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var S=e.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(le(163))}}catch(M){zt(e,e.return,M)}if(t=e.sibling,t!==null){t.return=e.return,Ce=t;break}Ce=e.return}return v=Hm,Hm=!1,v}function ua(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&dh(e,n,s)}r=r.next}while(r!==i)}}function nc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function ph(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function c_(t){var e=t.alternate;e!==null&&(t.alternate=null,c_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[ki],delete e[Aa],delete e[eh],delete e[dM],delete e[pM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function f_(t){return t.tag===5||t.tag===3||t.tag===4}function Gm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||f_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function mh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=yu));else if(i!==4&&(t=t.child,t!==null))for(mh(t,e,n),t=t.sibling;t!==null;)mh(t,e,n),t=t.sibling}function gh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(gh(t,e,n),t=t.sibling;t!==null;)gh(t,e,n),t=t.sibling}var on=null,Si=!1;function pr(t,e,n){for(n=n.child;n!==null;)h_(t,e,n),n=n.sibling}function h_(t,e,n){if(Gi&&typeof Gi.onCommitFiberUnmount=="function")try{Gi.onCommitFiberUnmount($u,n)}catch{}switch(n.tag){case 5:_n||qs(n,e);case 6:var i=on,r=Si;on=null,pr(t,e,n),on=i,Si=r,on!==null&&(Si?(t=on,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):on.removeChild(n.stateNode));break;case 18:on!==null&&(Si?(t=on,n=n.stateNode,t.nodeType===8?Ic(t.parentNode,n):t.nodeType===1&&Ic(t,n),Ma(t)):Ic(on,n.stateNode));break;case 4:i=on,r=Si,on=n.stateNode.containerInfo,Si=!0,pr(t,e,n),on=i,Si=r;break;case 0:case 11:case 14:case 15:if(!_n&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&dh(n,e,o),r=r.next}while(r!==i)}pr(t,e,n);break;case 1:if(!_n&&(qs(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){zt(n,e,a)}pr(t,e,n);break;case 21:pr(t,e,n);break;case 22:n.mode&1?(_n=(i=_n)||n.memoizedState!==null,pr(t,e,n),_n=i):pr(t,e,n);break;default:pr(t,e,n)}}function Vm(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new PM),e.forEach(function(i){var r=zM.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function mi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:on=a.stateNode,Si=!1;break e;case 3:on=a.stateNode.containerInfo,Si=!0;break e;case 4:on=a.stateNode.containerInfo,Si=!0;break e}a=a.return}if(on===null)throw Error(le(160));h_(s,o,r),on=null,Si=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){zt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)d_(e,t),e=e.sibling}function d_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(mi(e,t),Di(t),i&4){try{ua(3,t,t.return),nc(3,t)}catch(E){zt(t,t.return,E)}try{ua(5,t,t.return)}catch(E){zt(t,t.return,E)}}break;case 1:mi(e,t),Di(t),i&512&&n!==null&&qs(n,n.return);break;case 5:if(mi(e,t),Di(t),i&512&&n!==null&&qs(n,n.return),t.flags&32){var r=t.stateNode;try{va(r,"")}catch(E){zt(t,t.return,E)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Ug(r,s),zf(a,o);var u=zf(a,s);for(o=0;o<l.length;o+=2){var f=l[o],p=l[o+1];f==="style"?zg(r,p):f==="dangerouslySetInnerHTML"?kg(r,p):f==="children"?va(r,p):gd(r,f,p,u)}switch(a){case"input":Uf(r,s);break;case"textarea":Fg(r,s);break;case"select":var c=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var g=s.value;g!=null?Zs(r,!!s.multiple,g,!1):c!==!!s.multiple&&(s.defaultValue!=null?Zs(r,!!s.multiple,s.defaultValue,!0):Zs(r,!!s.multiple,s.multiple?[]:"",!1))}r[Aa]=s}catch(E){zt(t,t.return,E)}}break;case 6:if(mi(e,t),Di(t),i&4){if(t.stateNode===null)throw Error(le(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(E){zt(t,t.return,E)}}break;case 3:if(mi(e,t),Di(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Ma(e.containerInfo)}catch(E){zt(t,t.return,E)}break;case 4:mi(e,t),Di(t);break;case 13:mi(e,t),Di(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Kd=Ht())),i&4&&Vm(t);break;case 22:if(f=n!==null&&n.memoizedState!==null,t.mode&1?(_n=(u=_n)||f,mi(e,t),_n=u):mi(e,t),Di(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!f&&t.mode&1)for(Ce=t,f=t.child;f!==null;){for(p=Ce=f;Ce!==null;){switch(c=Ce,g=c.child,c.tag){case 0:case 11:case 14:case 15:ua(4,c,c.return);break;case 1:qs(c,c.return);var v=c.stateNode;if(typeof v.componentWillUnmount=="function"){i=c,n=c.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(E){zt(i,n,E)}}break;case 5:qs(c,c.return);break;case 22:if(c.memoizedState!==null){Xm(p);continue}}g!==null?(g.return=c,Ce=g):Xm(p)}f=f.sibling}e:for(f=null,p=t;;){if(p.tag===5){if(f===null){f=p;try{r=p.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=p.stateNode,l=p.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Bg("display",o))}catch(E){zt(t,t.return,E)}}}else if(p.tag===6){if(f===null)try{p.stateNode.nodeValue=u?"":p.memoizedProps}catch(E){zt(t,t.return,E)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===t)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===t)break e;for(;p.sibling===null;){if(p.return===null||p.return===t)break e;f===p&&(f=null),p=p.return}f===p&&(f=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:mi(e,t),Di(t),i&4&&Vm(t);break;case 21:break;default:mi(e,t),Di(t)}}function Di(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(f_(n)){var i=n;break e}n=n.return}throw Error(le(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(va(r,""),i.flags&=-33);var s=Gm(t);gh(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Gm(t);mh(t,a,o);break;default:throw Error(le(161))}}catch(l){zt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function DM(t,e,n){Ce=t,p_(t)}function p_(t,e,n){for(var i=(t.mode&1)!==0;Ce!==null;){var r=Ce,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||cl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||_n;a=cl;var u=_n;if(cl=o,(_n=l)&&!u)for(Ce=r;Ce!==null;)o=Ce,l=o.child,o.tag===22&&o.memoizedState!==null?Ym(r):l!==null?(l.return=o,Ce=l):Ym(r);for(;s!==null;)Ce=s,p_(s),s=s.sibling;Ce=r,cl=a,_n=u}Wm(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ce=s):Wm(t)}}function Wm(t){for(;Ce!==null;){var e=Ce;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:_n||nc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!_n)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:xi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&bm(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}bm(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var f=u.memoizedState;if(f!==null){var p=f.dehydrated;p!==null&&Ma(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(le(163))}_n||e.flags&512&&ph(e)}catch(c){zt(e,e.return,c)}}if(e===t){Ce=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ce=n;break}Ce=e.return}}function Xm(t){for(;Ce!==null;){var e=Ce;if(e===t){Ce=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ce=n;break}Ce=e.return}}function Ym(t){for(;Ce!==null;){var e=Ce;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{nc(4,e)}catch(l){zt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){zt(e,r,l)}}var s=e.return;try{ph(e)}catch(l){zt(e,s,l)}break;case 5:var o=e.return;try{ph(e)}catch(l){zt(e,o,l)}}}catch(l){zt(e,e.return,l)}if(e===t){Ce=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Ce=a;break}Ce=e.return}}var NM=Math.ceil,Nu=fr.ReactCurrentDispatcher,qd=fr.ReactCurrentOwner,ui=fr.ReactCurrentBatchConfig,at=0,nn=null,Yt=null,un=0,qn=0,$s=Vr(0),Zt=0,Da=null,fs=0,ic=0,$d=0,ca=null,Un=null,Kd=0,co=1/0,ji=null,Iu=!1,vh=null,Fr=null,fl=!1,br=null,Uu=0,fa=0,_h=null,iu=-1,ru=0;function Cn(){return at&6?Ht():iu!==-1?iu:iu=Ht()}function Or(t){return t.mode&1?at&2&&un!==0?un&-un:gM.transition!==null?(ru===0&&(ru=Jg()),ru):(t=gt,t!==0||(t=window.event,t=t===void 0?16:sv(t.type)),t):1}function Ri(t,e,n,i){if(50<fa)throw fa=0,_h=null,Error(le(185));Ga(t,n,i),(!(at&2)||t!==nn)&&(t===nn&&(!(at&2)&&(ic|=n),Zt===4&&Tr(t,un)),Hn(t,i),n===1&&at===0&&!(e.mode&1)&&(co=Ht()+500,ju&&Wr()))}function Hn(t,e){var n=t.callbackNode;gS(t,e);var i=_u(t,t===nn?un:0);if(i===0)n!==null&&tm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&tm(n),e===1)t.tag===0?mM(qm.bind(null,t)):wv(qm.bind(null,t)),fM(function(){!(at&6)&&Wr()}),n=null;else{switch(jg(i)){case 1:n=Md;break;case 4:n=Zg;break;case 16:n=vu;break;case 536870912:n=Qg;break;default:n=vu}n=y_(n,m_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function m_(t,e){if(iu=-1,ru=0,at&6)throw Error(le(327));var n=t.callbackNode;if(to()&&t.callbackNode!==n)return null;var i=_u(t,t===nn?un:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Fu(t,i);else{e=i;var r=at;at|=2;var s=v_();(nn!==t||un!==e)&&(ji=null,co=Ht()+500,ss(t,e));do try{FM();break}catch(a){g_(t,a)}while(!0);Id(),Nu.current=s,at=r,Yt!==null?e=0:(nn=null,un=0,e=Zt)}if(e!==0){if(e===2&&(r=Xf(t),r!==0&&(i=r,e=xh(t,r))),e===1)throw n=Da,ss(t,0),Tr(t,i),Hn(t,Ht()),n;if(e===6)Tr(t,i);else{if(r=t.current.alternate,!(i&30)&&!IM(r)&&(e=Fu(t,i),e===2&&(s=Xf(t),s!==0&&(i=s,e=xh(t,s))),e===1))throw n=Da,ss(t,0),Tr(t,i),Hn(t,Ht()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(le(345));case 2:es(t,Un,ji);break;case 3:if(Tr(t,i),(i&130023424)===i&&(e=Kd+500-Ht(),10<e)){if(_u(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Cn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=jf(es.bind(null,t,Un,ji),e);break}es(t,Un,ji);break;case 4:if(Tr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-Ai(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Ht()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*NM(i/1960))-i,10<i){t.timeoutHandle=jf(es.bind(null,t,Un,ji),i);break}es(t,Un,ji);break;case 5:es(t,Un,ji);break;default:throw Error(le(329))}}}return Hn(t,Ht()),t.callbackNode===n?m_.bind(null,t):null}function xh(t,e){var n=ca;return t.current.memoizedState.isDehydrated&&(ss(t,e).flags|=256),t=Fu(t,e),t!==2&&(e=Un,Un=n,e!==null&&Sh(e)),t}function Sh(t){Un===null?Un=t:Un.push.apply(Un,t)}function IM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Ci(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Tr(t,e){for(e&=~$d,e&=~ic,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Ai(e),i=1<<n;t[n]=-1,e&=~i}}function qm(t){if(at&6)throw Error(le(327));to();var e=_u(t,0);if(!(e&1))return Hn(t,Ht()),null;var n=Fu(t,e);if(t.tag!==0&&n===2){var i=Xf(t);i!==0&&(e=i,n=xh(t,i))}if(n===1)throw n=Da,ss(t,0),Tr(t,e),Hn(t,Ht()),n;if(n===6)throw Error(le(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,es(t,Un,ji),Hn(t,Ht()),null}function Zd(t,e){var n=at;at|=1;try{return t(e)}finally{at=n,at===0&&(co=Ht()+500,ju&&Wr())}}function hs(t){br!==null&&br.tag===0&&!(at&6)&&to();var e=at;at|=1;var n=ui.transition,i=gt;try{if(ui.transition=null,gt=1,t)return t()}finally{gt=i,ui.transition=n,at=e,!(at&6)&&Wr()}}function Qd(){qn=$s.current,bt($s)}function ss(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,cM(n)),Yt!==null)for(n=Yt.return;n!==null;){var i=n;switch(Ld(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Eu();break;case 3:lo(),bt(Bn),bt(Sn),zd();break;case 5:Bd(i);break;case 4:lo();break;case 13:bt(Ut);break;case 19:bt(Ut);break;case 10:Ud(i.type._context);break;case 22:case 23:Qd()}n=n.return}if(nn=t,Yt=t=kr(t.current,null),un=qn=e,Zt=0,Da=null,$d=ic=fs=0,Un=ca=null,is!==null){for(e=0;e<is.length;e++)if(n=is[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}is=null}return t}function g_(t,e){do{var n=Yt;try{if(Id(),eu.current=Du,Lu){for(var i=kt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Lu=!1}if(cs=0,tn=$t=kt=null,la=!1,Ca=0,qd.current=null,n===null||n.return===null){Zt=1,Da=e,Yt=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=un,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,f=a,p=f.tag;if(!(f.mode&1)&&(p===0||p===11||p===15)){var c=f.alternate;c?(f.updateQueue=c.updateQueue,f.memoizedState=c.memoizedState,f.lanes=c.lanes):(f.updateQueue=null,f.memoizedState=null)}var g=Im(o);if(g!==null){g.flags&=-257,Um(g,o,a,s,e),g.mode&1&&Nm(s,u,e),e=g,l=u;var v=e.updateQueue;if(v===null){var E=new Set;E.add(l),e.updateQueue=E}else v.add(l);break e}else{if(!(e&1)){Nm(s,u,e),Jd();break e}l=Error(le(426))}}else if(Lt&&a.mode&1){var _=Im(o);if(_!==null){!(_.flags&65536)&&(_.flags|=256),Um(_,o,a,s,e),Dd(uo(l,a));break e}}s=l=uo(l,a),Zt!==4&&(Zt=2),ca===null?ca=[s]:ca.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var h=jv(s,l,e);Rm(s,h);break e;case 1:a=l;var d=s.type,S=s.stateNode;if(!(s.flags&128)&&(typeof d.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(Fr===null||!Fr.has(S)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=e_(s,a,e);Rm(s,M);break e}}s=s.return}while(s!==null)}x_(n)}catch(y){e=y,Yt===n&&n!==null&&(Yt=n=n.return);continue}break}while(!0)}function v_(){var t=Nu.current;return Nu.current=Du,t===null?Du:t}function Jd(){(Zt===0||Zt===3||Zt===2)&&(Zt=4),nn===null||!(fs&268435455)&&!(ic&268435455)||Tr(nn,un)}function Fu(t,e){var n=at;at|=2;var i=v_();(nn!==t||un!==e)&&(ji=null,ss(t,e));do try{UM();break}catch(r){g_(t,r)}while(!0);if(Id(),at=n,Nu.current=i,Yt!==null)throw Error(le(261));return nn=null,un=0,Zt}function UM(){for(;Yt!==null;)__(Yt)}function FM(){for(;Yt!==null&&!aS();)__(Yt)}function __(t){var e=M_(t.alternate,t,qn);t.memoizedProps=t.pendingProps,e===null?x_(t):Yt=e,qd.current=null}function x_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=CM(n,e),n!==null){n.flags&=32767,Yt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Zt=6,Yt=null;return}}else if(n=bM(n,e,qn),n!==null){Yt=n;return}if(e=e.sibling,e!==null){Yt=e;return}Yt=e=t}while(e!==null);Zt===0&&(Zt=5)}function es(t,e,n){var i=gt,r=ui.transition;try{ui.transition=null,gt=1,OM(t,e,n,i)}finally{ui.transition=r,gt=i}return null}function OM(t,e,n,i){do to();while(br!==null);if(at&6)throw Error(le(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(le(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(vS(t,s),t===nn&&(Yt=nn=null,un=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||fl||(fl=!0,y_(vu,function(){return to(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=ui.transition,ui.transition=null;var o=gt;gt=1;var a=at;at|=4,qd.current=null,LM(t,n),d_(n,t),iM(Qf),xu=!!Zf,Qf=Zf=null,t.current=n,DM(n),lS(),at=a,gt=o,ui.transition=s}else t.current=n;if(fl&&(fl=!1,br=t,Uu=r),s=t.pendingLanes,s===0&&(Fr=null),fS(n.stateNode),Hn(t,Ht()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Iu)throw Iu=!1,t=vh,vh=null,t;return Uu&1&&t.tag!==0&&to(),s=t.pendingLanes,s&1?t===_h?fa++:(fa=0,_h=t):fa=0,Wr(),null}function to(){if(br!==null){var t=jg(Uu),e=ui.transition,n=gt;try{if(ui.transition=null,gt=16>t?16:t,br===null)var i=!1;else{if(t=br,br=null,Uu=0,at&6)throw Error(le(331));var r=at;for(at|=4,Ce=t.current;Ce!==null;){var s=Ce,o=s.child;if(Ce.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Ce=u;Ce!==null;){var f=Ce;switch(f.tag){case 0:case 11:case 15:ua(8,f,s)}var p=f.child;if(p!==null)p.return=f,Ce=p;else for(;Ce!==null;){f=Ce;var c=f.sibling,g=f.return;if(c_(f),f===u){Ce=null;break}if(c!==null){c.return=g,Ce=c;break}Ce=g}}}var v=s.alternate;if(v!==null){var E=v.child;if(E!==null){v.child=null;do{var _=E.sibling;E.sibling=null,E=_}while(E!==null)}}Ce=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Ce=o;else e:for(;Ce!==null;){if(s=Ce,s.flags&2048)switch(s.tag){case 0:case 11:case 15:ua(9,s,s.return)}var h=s.sibling;if(h!==null){h.return=s.return,Ce=h;break e}Ce=s.return}}var d=t.current;for(Ce=d;Ce!==null;){o=Ce;var S=o.child;if(o.subtreeFlags&2064&&S!==null)S.return=o,Ce=S;else e:for(o=d;Ce!==null;){if(a=Ce,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:nc(9,a)}}catch(y){zt(a,a.return,y)}if(a===o){Ce=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,Ce=M;break e}Ce=a.return}}if(at=r,Wr(),Gi&&typeof Gi.onPostCommitFiberRoot=="function")try{Gi.onPostCommitFiberRoot($u,t)}catch{}i=!0}return i}finally{gt=n,ui.transition=e}}return!1}function $m(t,e,n){e=uo(n,e),e=jv(t,e,1),t=Ur(t,e,1),e=Cn(),t!==null&&(Ga(t,1,e),Hn(t,e))}function zt(t,e,n){if(t.tag===3)$m(t,t,n);else for(;e!==null;){if(e.tag===3){$m(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Fr===null||!Fr.has(i))){t=uo(n,t),t=e_(e,t,1),e=Ur(e,t,1),t=Cn(),e!==null&&(Ga(e,1,t),Hn(e,t));break}}e=e.return}}function kM(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Cn(),t.pingedLanes|=t.suspendedLanes&n,nn===t&&(un&n)===n&&(Zt===4||Zt===3&&(un&130023424)===un&&500>Ht()-Kd?ss(t,0):$d|=n),Hn(t,e)}function S_(t,e){e===0&&(t.mode&1?(e=tl,tl<<=1,!(tl&130023424)&&(tl=4194304)):e=1);var n=Cn();t=ur(t,e),t!==null&&(Ga(t,e,n),Hn(t,n))}function BM(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),S_(t,n)}function zM(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(le(314))}i!==null&&i.delete(e),S_(t,n)}var M_;M_=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Bn.current)Fn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Fn=!1,RM(t,e,n);Fn=!!(t.flags&131072)}else Fn=!1,Lt&&e.flags&1048576&&Tv(e,Au,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;nu(t,e),t=e.pendingProps;var r=so(e,Sn.current);eo(e,n),r=Gd(null,e,i,t,r,n);var s=Vd();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,zn(i)?(s=!0,wu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Od(e),r.updater=tc,e.stateNode=r,r._reactInternals=e,oh(e,i,t,n),e=uh(null,e,i,!0,s,n)):(e.tag=0,Lt&&s&&Pd(e),Tn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(nu(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=GM(i),t=xi(i,t),r){case 0:e=lh(null,e,i,t,n);break e;case 1:e=km(null,e,i,t,n);break e;case 11:e=Fm(null,e,i,t,n);break e;case 14:e=Om(null,e,i,xi(i.type,t),n);break e}throw Error(le(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:xi(i,r),lh(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:xi(i,r),km(t,e,i,r,n);case 3:e:{if(r_(e),t===null)throw Error(le(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Lv(t,e),Cu(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=uo(Error(le(423)),e),e=Bm(t,e,i,n,r);break e}else if(i!==r){r=uo(Error(le(424)),e),e=Bm(t,e,i,n,r);break e}else for(Qn=Ir(e.stateNode.containerInfo.firstChild),Jn=e,Lt=!0,Mi=null,n=Cv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(oo(),i===r){e=cr(t,e,n);break e}Tn(t,e,i,n)}e=e.child}return e;case 5:return Dv(e),t===null&&ih(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Jf(i,r)?o=null:s!==null&&Jf(i,s)&&(e.flags|=32),i_(t,e),Tn(t,e,o,n),e.child;case 6:return t===null&&ih(e),null;case 13:return s_(t,e,n);case 4:return kd(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=ao(e,null,i,n):Tn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:xi(i,r),Fm(t,e,i,r,n);case 7:return Tn(t,e,e.pendingProps,n),e.child;case 8:return Tn(t,e,e.pendingProps.children,n),e.child;case 12:return Tn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,wt(Ru,i._currentValue),i._currentValue=o,s!==null)if(Ci(s.value,o)){if(s.children===r.children&&!Bn.current){e=cr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=rr(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var f=u.pending;f===null?l.next=l:(l.next=f.next,f.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),rh(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(le(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),rh(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Tn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,eo(e,n),r=ci(r),i=i(r),e.flags|=1,Tn(t,e,i,n),e.child;case 14:return i=e.type,r=xi(i,e.pendingProps),r=xi(i.type,r),Om(t,e,i,r,n);case 15:return t_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:xi(i,r),nu(t,e),e.tag=1,zn(i)?(t=!0,wu(e)):t=!1,eo(e,n),Jv(e,i,r),oh(e,i,r,n),uh(null,e,i,!0,t,n);case 19:return o_(t,e,n);case 22:return n_(t,e,n)}throw Error(le(156,e.tag))};function y_(t,e){return Kg(t,e)}function HM(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function li(t,e,n,i){return new HM(t,e,n,i)}function jd(t){return t=t.prototype,!(!t||!t.isReactComponent)}function GM(t){if(typeof t=="function")return jd(t)?1:0;if(t!=null){if(t=t.$$typeof,t===_d)return 11;if(t===xd)return 14}return 2}function kr(t,e){var n=t.alternate;return n===null?(n=li(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function su(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")jd(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case ks:return os(n.children,r,s,e);case vd:o=8,r|=8;break;case Pf:return t=li(12,n,e,r|2),t.elementType=Pf,t.lanes=s,t;case Lf:return t=li(13,n,e,r),t.elementType=Lf,t.lanes=s,t;case Df:return t=li(19,n,e,r),t.elementType=Df,t.lanes=s,t;case Dg:return rc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Pg:o=10;break e;case Lg:o=9;break e;case _d:o=11;break e;case xd:o=14;break e;case Mr:o=16,i=null;break e}throw Error(le(130,t==null?t:typeof t,""))}return e=li(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function os(t,e,n,i){return t=li(7,t,i,e),t.lanes=n,t}function rc(t,e,n,i){return t=li(22,t,i,e),t.elementType=Dg,t.lanes=n,t.stateNode={isHidden:!1},t}function Gc(t,e,n){return t=li(6,t,null,e),t.lanes=n,t}function Vc(t,e,n){return e=li(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function VM(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ec(0),this.expirationTimes=Ec(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ec(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function ep(t,e,n,i,r,s,o,a,l){return t=new VM(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=li(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Od(s),t}function WM(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Os,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function E_(t){if(!t)return zr;t=t._reactInternals;e:{if(vs(t)!==t||t.tag!==1)throw Error(le(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(zn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(le(171))}if(t.tag===1){var n=t.type;if(zn(n))return Ev(t,n,e)}return e}function w_(t,e,n,i,r,s,o,a,l){return t=ep(n,i,!0,t,r,s,o,a,l),t.context=E_(null),n=t.current,i=Cn(),r=Or(n),s=rr(i,r),s.callback=e??null,Ur(n,s,r),t.current.lanes=r,Ga(t,r,i),Hn(t,i),t}function sc(t,e,n,i){var r=e.current,s=Cn(),o=Or(r);return n=E_(n),e.context===null?e.context=n:e.pendingContext=n,e=rr(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Ur(r,e,o),t!==null&&(Ri(t,r,o,s),jl(t,r,o)),o}function Ou(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Km(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function tp(t,e){Km(t,e),(t=t.alternate)&&Km(t,e)}function XM(){return null}var T_=typeof reportError=="function"?reportError:function(t){console.error(t)};function np(t){this._internalRoot=t}oc.prototype.render=np.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(le(409));sc(t,e,null,null)};oc.prototype.unmount=np.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;hs(function(){sc(null,t,null,null)}),e[lr]=null}};function oc(t){this._internalRoot=t}oc.prototype.unstable_scheduleHydration=function(t){if(t){var e=nv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<wr.length&&e!==0&&e<wr[n].priority;n++);wr.splice(n,0,t),n===0&&rv(t)}};function ip(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function ac(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Zm(){}function YM(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Ou(o);s.call(u)}}var o=w_(e,i,t,0,null,!1,!1,"",Zm);return t._reactRootContainer=o,t[lr]=o.current,wa(t.nodeType===8?t.parentNode:t),hs(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=Ou(l);a.call(u)}}var l=ep(t,0,!1,null,null,!1,!1,"",Zm);return t._reactRootContainer=l,t[lr]=l.current,wa(t.nodeType===8?t.parentNode:t),hs(function(){sc(e,l,n,i)}),l}function lc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Ou(o);a.call(l)}}sc(e,o,t,r)}else o=YM(n,e,t,r,i);return Ou(o)}ev=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Ko(e.pendingLanes);n!==0&&(yd(e,n|1),Hn(e,Ht()),!(at&6)&&(co=Ht()+500,Wr()))}break;case 13:hs(function(){var i=ur(t,1);if(i!==null){var r=Cn();Ri(i,t,1,r)}}),tp(t,1)}};Ed=function(t){if(t.tag===13){var e=ur(t,134217728);if(e!==null){var n=Cn();Ri(e,t,134217728,n)}tp(t,134217728)}};tv=function(t){if(t.tag===13){var e=Or(t),n=ur(t,e);if(n!==null){var i=Cn();Ri(n,t,e,i)}tp(t,e)}};nv=function(){return gt};iv=function(t,e){var n=gt;try{return gt=t,e()}finally{gt=n}};Gf=function(t,e,n){switch(e){case"input":if(Uf(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Ju(i);if(!r)throw Error(le(90));Ig(i),Uf(i,r)}}}break;case"textarea":Fg(t,n);break;case"select":e=n.value,e!=null&&Zs(t,!!n.multiple,e,!1)}};Vg=Zd;Wg=hs;var qM={usingClientEntryPoint:!1,Events:[Wa,Gs,Ju,Hg,Gg,Zd]},Uo={findFiberByHostInstance:ns,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},$M={bundleType:Uo.bundleType,version:Uo.version,rendererPackageName:Uo.rendererPackageName,rendererConfig:Uo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:fr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=qg(t),t===null?null:t.stateNode},findFiberByHostInstance:Uo.findFiberByHostInstance||XM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var hl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!hl.isDisabled&&hl.supportsFiber)try{$u=hl.inject($M),Gi=hl}catch{}}ei.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=qM;ei.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ip(e))throw Error(le(200));return WM(t,e,null,n)};ei.createRoot=function(t,e){if(!ip(t))throw Error(le(299));var n=!1,i="",r=T_;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=ep(t,1,!1,null,null,n,!1,i,r),t[lr]=e.current,wa(t.nodeType===8?t.parentNode:t),new np(e)};ei.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(le(188)):(t=Object.keys(t).join(","),Error(le(268,t)));return t=qg(e),t=t===null?null:t.stateNode,t};ei.flushSync=function(t){return hs(t)};ei.hydrate=function(t,e,n){if(!ac(e))throw Error(le(200));return lc(null,t,e,!0,n)};ei.hydrateRoot=function(t,e,n){if(!ip(t))throw Error(le(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=T_;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=w_(e,null,t,1,n??null,r,!1,s,o),t[lr]=e.current,wa(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new oc(e)};ei.render=function(t,e,n){if(!ac(e))throw Error(le(200));return lc(null,t,e,!1,n)};ei.unmountComponentAtNode=function(t){if(!ac(t))throw Error(le(40));return t._reactRootContainer?(hs(function(){lc(null,null,t,!1,function(){t._reactRootContainer=null,t[lr]=null})}),!0):!1};ei.unstable_batchedUpdates=Zd;ei.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!ac(n))throw Error(le(200));if(t==null||t._reactInternals===void 0)throw Error(le(38));return lc(t,e,n,!1,i)};ei.version="18.3.1-next-f1338f8080-20240426";function A_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(A_)}catch(t){console.error(t)}}A_(),Ag.exports=ei;var KM=Ag.exports,R_,Qm=KM;R_=Qm.createRoot,Qm.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rp="187",ZM=0,Jm=1,QM=2,ou=1,b_=2,Qo=3,ds=0,Pn=1,Bi=2,as=0,ha=1,ps=2,jm=3,e0=4,JM=5,Is=100,jM=101,ey=102,ty=103,ny=104,iy=200,ry=201,sy=202,oy=203,C_=204,P_=205,ay=206,ly=207,uy=208,cy=209,fy=210,hy=211,dy=212,py=213,my=214,Mh=0,yh=1,Eh=2,Na=3,wh=4,Th=5,Ah=6,Rh=7,uc=0,gy=1,vy=2,sr=0,sp=1,op=2,ap=3,cc=4,lp=5,up=6,cp=7,L_=300,fo=301,Ia=302,Wc=303,Xc=304,Ua=1e3,ir=1001,bh=1002,an=1003,_y=1004,dl=1005,On=1006,Yc=1007,Cr=1008,Zn=1009,D_=1010,N_=1011,Fa=1012,fp=1013,Wi=1014,wi=1015,Ln=1016,hp=1017,dp=1018,ho=1020,I_=35902,U_=35899,F_=1021,O_=1022,zi=1023,Hr=1026,Pr=1027,pp=1028,mp=1029,ms=1030,gp=1031,vp=1033,au=33776,lu=33777,uu=33778,cu=33779,Ch=35840,Ph=35841,Lh=35842,Dh=35843,Nh=36196,Ih=37492,Uh=37496,Fh=37488,Oh=37489,ku=37490,kh=37491,Bh=37808,zh=37809,Hh=37810,Gh=37811,Vh=37812,Wh=37813,Xh=37814,Yh=37815,qh=37816,$h=37817,Kh=37818,Zh=37819,Qh=37820,Jh=37821,jh=36492,ed=36494,td=36495,nd=36283,id=36284,Bu=36285,rd=36286,xy=3200,po=0,Sy=1,Ar="",Rn="srgb",zu="srgb-linear",Hu="linear",dt="srgb",qc=7680,My=519,yy=512,Ey=513,wy=514,k_=515,Ty=516,Ay=517,B_=518,z_=519,Ry=35044,t0="300 es",Ti=2e3,Oa=2001;function by(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Gu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Cy(){const t=Gu("canvas");return t.style.display="block",t}const n0={};function i0(...t){const e="THREE."+t.shift();console.log(e,...t)}function H_(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Ve(...t){t=H_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function ft(...t){t=H_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function fu(...t){const e=t.join(" ");e in n0||(n0[e]=!0,Ve(...t))}function Py(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const Ly={[Mh]:Mh,[Eh]:Ah,[wh]:wh,[Na]:Th,[yh]:yh,[Ah]:Eh,[Rh]:Rh,[Th]:Na};class _s{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$c=Math.PI/180,sd=180/Math.PI;function Ya(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[t&255]+gn[t>>8&255]+gn[t>>16&255]+gn[t>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[n&63|128]+gn[n>>8&255]+"-"+gn[n>>16&255]+gn[n>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function rt(t,e,n){return Math.max(e,Math.min(n,t))}function Dy(t,e){return(t%e+e)%e}function Kc(t,e,n){return(1-n)*t+n*e}function Ny(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function _p(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Iy(t,e){if(e.constructor===Float32Array)return t;const n=_p(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Uy(t,e){if(e.constructor===Float32Array)return t;const n=_p(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const Dp=class Dp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=rt(this.x,e.x,n.x),this.y=rt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=rt(this.x,e,n),this.y=rt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dp.prototype.isVector2=!0;let Ue=Dp;class yo{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],u=i[r+1],f=i[r+2],p=i[r+3],c=s[o+0],g=s[o+1],v=s[o+2],E=s[o+3];if(p!==E||l!==c||u!==g||f!==v){let _=l*c+u*g+f*v+p*E;_<0&&(c=-c,g=-g,v=-v,E=-E,_=-_);let h=1-a;if(_<.9995){const d=Math.acos(_),S=Math.sin(d);h=Math.sin(h*d)/S,a=Math.sin(a*d)/S,l=l*h+c*a,u=u*h+g*a,f=f*h+v*a,p=p*h+E*a}else{l=l*h+c*a,u=u*h+g*a,f=f*h+v*a,p=p*h+E*a;const d=1/Math.sqrt(l*l+u*u+f*f+p*p);l*=d,u*=d,f*=d,p*=d}}e[n]=l,e[n+1]=u,e[n+2]=f,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],f=i[r+3],p=s[o],c=s[o+1],g=s[o+2],v=s[o+3];return e[n]=a*v+f*p+l*g-u*c,e[n+1]=l*v+f*c+u*p-a*g,e[n+2]=u*v+f*g+a*c-l*p,e[n+3]=f*v-a*p-l*c-u*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),f=a(r/2),p=a(s/2),c=l(i/2),g=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=c*f*p+u*g*v,this._y=u*g*p-c*f*v,this._z=u*f*v+c*g*p,this._w=u*f*p-c*g*v;break;case"YXZ":this._x=c*f*p+u*g*v,this._y=u*g*p-c*f*v,this._z=u*f*v-c*g*p,this._w=u*f*p+c*g*v;break;case"ZXY":this._x=c*f*p-u*g*v,this._y=u*g*p+c*f*v,this._z=u*f*v+c*g*p,this._w=u*f*p-c*g*v;break;case"ZYX":this._x=c*f*p-u*g*v,this._y=u*g*p+c*f*v,this._z=u*f*v-c*g*p,this._w=u*f*p+c*g*v;break;case"YZX":this._x=c*f*p+u*g*v,this._y=u*g*p+c*f*v,this._z=u*f*v-c*g*p,this._w=u*f*p-c*g*v;break;case"XZY":this._x=c*f*p-u*g*v,this._y=u*g*p-c*f*v,this._z=u*f*v+c*g*p,this._w=u*f*p+c*g*v;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],u=n[2],f=n[6],p=n[10],c=i+a+p;if(c>0){const g=.5/Math.sqrt(c+1);this._w=.25/g,this._x=(f-l)*g,this._y=(s-u)*g,this._z=(o-r)*g}else if(i>a&&i>p){const g=2*Math.sqrt(1+i-a-p);this._w=(f-l)/g,this._x=.25*g,this._y=(r+o)/g,this._z=(s+u)/g}else if(a>p){const g=2*Math.sqrt(1+a-i-p);this._w=(s-u)/g,this._x=(r+o)/g,this._y=.25*g,this._z=(l+f)/g}else{const g=2*Math.sqrt(1+p-i-a);this._w=(o-r)/g,this._x=(s+u)/g,this._y=(l+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,u=n._z,f=n._w;return this._x=i*f+o*a+r*u-s*l,this._y=r*f+o*l+s*a-i*u,this._z=s*f+o*u+i*l-r*a,this._w=o*f-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const u=Math.acos(a),f=Math.sin(u);l=Math.sin(l*u)/f,n=Math.sin(n*u)/f,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Np=class Np{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(r0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(r0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),f=2*(a*n-s*r),p=2*(s*i-o*n);return this.x=n+l*u+o*p-a*f,this.y=i+l*f+a*u-s*p,this.z=r+l*p+s*f-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=rt(this.x,e.x,n.x),this.y=rt(this.y,e.y,n.y),this.z=rt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=rt(this.x,e,n),this.y=rt(this.y,e,n),this.z=rt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zc.copy(this).projectOnVector(e),this.sub(Zc)}reflect(e){return this.sub(Zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Np.prototype.isVector3=!0;let V=Np;const Zc=new V,r0=new yo,Ip=class Ip{constructor(e,n,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u)}set(e,n,i,r,s,o,a,l,u){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=n,f[4]=s,f[5]=l,f[6]=i,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],f=i[4],p=i[7],c=i[2],g=i[5],v=i[8],E=r[0],_=r[3],h=r[6],d=r[1],S=r[4],M=r[7],y=r[2],w=r[5],m=r[8];return s[0]=o*E+a*d+l*y,s[3]=o*_+a*S+l*w,s[6]=o*h+a*M+l*m,s[1]=u*E+f*d+p*y,s[4]=u*_+f*S+p*w,s[7]=u*h+f*M+p*m,s[2]=c*E+g*d+v*y,s[5]=c*_+g*S+v*w,s[8]=c*h+g*M+v*m,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8];return n*o*f-n*a*u-i*s*f+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8],p=f*o-a*u,c=a*l-f*s,g=u*s-o*l,v=n*p+i*c+r*g;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/v;return e[0]=p*E,e[1]=(r*u-f*i)*E,e[2]=(a*i-r*o)*E,e[3]=c*E,e[4]=(f*n-r*l)*E,e[5]=(r*s-a*n)*E,e[6]=g*E,e[7]=(i*l-u*n)*E,e[8]=(o*n-i*s)*E,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+n,0,0,1),this}scale(e,n){return fu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qc.makeScale(e,n)),this}rotate(e){return fu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qc.makeRotation(-e)),this}translate(e,n){return fu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qc.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ip.prototype.isMatrix3=!0;let We=Ip;const Qc=new We,s0=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),o0=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fy(){const t={enabled:!0,workingColorSpace:zu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===dt&&(r.r=or(r.r),r.g=or(r.g),r.b=or(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(r.r=no(r.r),r.g=no(r.g),r.b=no(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ar?Hu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[zu]:{primaries:e,whitePoint:i,transfer:Hu,toXYZ:s0,fromXYZ:o0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:s0,fromXYZ:o0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),t}const it=Fy();function or(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function no(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Ms;class Oy{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ms===void 0&&(Ms=Gu("canvas")),Ms.width=e.width,Ms.height=e.height;const r=Ms.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ms}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Gu("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=or(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(or(n[i]/255)*255):n[i]=or(n[i]);return{data:n,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ky=0;class xp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ky++}),this.uuid=Ya(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Jc(r[o].image)):s.push(Jc(r[o]))}else s=Jc(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Jc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Oy.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}let By=0;const jc=new V;class xn extends _s{constructor(e=xn.DEFAULT_IMAGE,n=xn.DEFAULT_MAPPING,i=ir,r=ir,s=On,o=Cr,a=zi,l=Zn,u=xn.DEFAULT_ANISOTROPY,f=Ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:By++}),this.uuid=Ya(),this.name="",this.source=new xp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Ve(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ve(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==L_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ua:e.x=e.x-Math.floor(e.x);break;case ir:e.x=e.x<0?0:1;break;case bh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ua:e.y=e.y-Math.floor(e.y);break;case ir:e.y=e.y<0?0:1;break;case bh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=L_;xn.DEFAULT_ANISOTROPY=1;const Up=class Up{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,u=l[0],f=l[4],p=l[8],c=l[1],g=l[5],v=l[9],E=l[2],_=l[6],h=l[10];if(Math.abs(f-c)<.01&&Math.abs(p-E)<.01&&Math.abs(v-_)<.01){if(Math.abs(f+c)<.1&&Math.abs(p+E)<.1&&Math.abs(v+_)<.1&&Math.abs(u+g+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const S=(u+1)/2,M=(g+1)/2,y=(h+1)/2,w=(f+c)/4,m=(p+E)/4,x=(v+_)/4;return S>M&&S>y?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=w/i,s=m/i):M>y?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=w/r,s=x/r):y<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),i=m/s,r=x/s),this.set(i,r,s,n),this}let d=Math.sqrt((_-v)*(_-v)+(p-E)*(p-E)+(c-f)*(c-f));return Math.abs(d)<.001&&(d=1),this.x=(_-v)/d,this.y=(p-E)/d,this.z=(c-f)/d,this.w=Math.acos((u+g+h-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=rt(this.x,e.x,n.x),this.y=rt(this.y,e.y,n.y),this.z=rt(this.z,e.z,n.z),this.w=rt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=rt(this.x,e,n),this.y=rt(this.y,e,n),this.z=rt(this.z,e,n),this.w=rt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Up.prototype.isVector4=!0;let Ot=Up;class zy extends _s{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ot(0,0,e,n),this.scissorTest=!1,this.viewport=new Ot(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new xn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new xp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dn extends zy{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class G_ extends xn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hy extends xn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Yu=class Yu{constructor(e,n,i,r,s,o,a,l,u,f,p,c,g,v,E,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u,f,p,c,g,v,E,_)}set(e,n,i,r,s,o,a,l,u,f,p,c,g,v,E,_){const h=this.elements;return h[0]=e,h[4]=n,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=u,h[6]=f,h[10]=p,h[14]=c,h[3]=g,h[7]=v,h[11]=E,h[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yu().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/ys.setFromMatrixColumn(e,0).length(),s=1/ys.setFromMatrixColumn(e,1).length(),o=1/ys.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),f=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const c=o*f,g=o*p,v=a*f,E=a*p;n[0]=l*f,n[4]=-l*p,n[8]=u,n[1]=g+v*u,n[5]=c-E*u,n[9]=-a*l,n[2]=E-c*u,n[6]=v+g*u,n[10]=o*l}else if(e.order==="YXZ"){const c=l*f,g=l*p,v=u*f,E=u*p;n[0]=c+E*a,n[4]=v*a-g,n[8]=o*u,n[1]=o*p,n[5]=o*f,n[9]=-a,n[2]=g*a-v,n[6]=E+c*a,n[10]=o*l}else if(e.order==="ZXY"){const c=l*f,g=l*p,v=u*f,E=u*p;n[0]=c-E*a,n[4]=-o*p,n[8]=v+g*a,n[1]=g+v*a,n[5]=o*f,n[9]=E-c*a,n[2]=-o*u,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const c=o*f,g=o*p,v=a*f,E=a*p;n[0]=l*f,n[4]=v*u-g,n[8]=c*u+E,n[1]=l*p,n[5]=E*u+c,n[9]=g*u-v,n[2]=-u,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const c=o*l,g=o*u,v=a*l,E=a*u;n[0]=l*f,n[4]=E-c*p,n[8]=v*p+g,n[1]=p,n[5]=o*f,n[9]=-a*f,n[2]=-u*f,n[6]=g*p+v,n[10]=c-E*p}else if(e.order==="XZY"){const c=o*l,g=o*u,v=a*l,E=a*u;n[0]=l*f,n[4]=-p,n[8]=u*f,n[1]=c*p+E,n[5]=o*f,n[9]=g*p-v,n[2]=v*p-g,n[6]=a*f,n[10]=E*p+c}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gy,e,Vy)}lookAt(e,n,i){const r=this.elements;return Wn.subVectors(e,n),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),mr.crossVectors(i,Wn),mr.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),mr.crossVectors(i,Wn)),mr.normalize(),pl.crossVectors(Wn,mr),r[0]=mr.x,r[4]=pl.x,r[8]=Wn.x,r[1]=mr.y,r[5]=pl.y,r[9]=Wn.y,r[2]=mr.z,r[6]=pl.z,r[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],f=i[1],p=i[5],c=i[9],g=i[13],v=i[2],E=i[6],_=i[10],h=i[14],d=i[3],S=i[7],M=i[11],y=i[15],w=r[0],m=r[4],x=r[8],b=r[12],A=r[1],C=r[5],D=r[9],N=r[13],P=r[2],I=r[6],H=r[10],O=r[14],z=r[3],k=r[7],W=r[11],Z=r[15];return s[0]=o*w+a*A+l*P+u*z,s[4]=o*m+a*C+l*I+u*k,s[8]=o*x+a*D+l*H+u*W,s[12]=o*b+a*N+l*O+u*Z,s[1]=f*w+p*A+c*P+g*z,s[5]=f*m+p*C+c*I+g*k,s[9]=f*x+p*D+c*H+g*W,s[13]=f*b+p*N+c*O+g*Z,s[2]=v*w+E*A+_*P+h*z,s[6]=v*m+E*C+_*I+h*k,s[10]=v*x+E*D+_*H+h*W,s[14]=v*b+E*N+_*O+h*Z,s[3]=d*w+S*A+M*P+y*z,s[7]=d*m+S*C+M*I+y*k,s[11]=d*x+S*D+M*H+y*W,s[15]=d*b+S*N+M*O+y*Z,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],f=e[2],p=e[6],c=e[10],g=e[14],v=e[3],E=e[7],_=e[11],h=e[15],d=l*g-u*c,S=a*g-u*p,M=a*c-l*p,y=o*g-u*f,w=o*c-l*f,m=o*p-a*f;return n*(E*d-_*S+h*M)-i*(v*d-_*y+h*w)+r*(v*S-E*y+h*m)-s*(v*M-E*w+_*m)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],f=e[10];return n*(o*f-a*u)-i*(s*f-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8],p=e[9],c=e[10],g=e[11],v=e[12],E=e[13],_=e[14],h=e[15],d=n*a-i*o,S=n*l-r*o,M=n*u-s*o,y=i*l-r*a,w=i*u-s*a,m=r*u-s*l,x=f*E-p*v,b=f*_-c*v,A=f*h-g*v,C=p*_-c*E,D=p*h-g*E,N=c*h-g*_,P=d*N-S*D+M*C+y*A-w*b+m*x;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/P;return e[0]=(a*N-l*D+u*C)*I,e[1]=(r*D-i*N-s*C)*I,e[2]=(E*m-_*w+h*y)*I,e[3]=(c*w-p*m-g*y)*I,e[4]=(l*A-o*N-u*b)*I,e[5]=(n*N-r*A+s*b)*I,e[6]=(_*M-v*m-h*S)*I,e[7]=(f*m-c*M+g*S)*I,e[8]=(o*D-a*A+u*x)*I,e[9]=(i*A-n*D-s*x)*I,e[10]=(v*w-E*M+h*d)*I,e[11]=(p*M-f*w-g*d)*I,e[12]=(a*b-o*C-l*x)*I,e[13]=(n*C-i*b+r*x)*I,e[14]=(E*S-v*y-_*d)*I,e[15]=(f*y-p*S+c*d)*I,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,f=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,f*a+i,f*l-r*o,0,u*l-r*a,f*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,u=s+s,f=o+o,p=a+a,c=s*u,g=s*f,v=s*p,E=o*f,_=o*p,h=a*p,d=l*u,S=l*f,M=l*p,y=i.x,w=i.y,m=i.z;return r[0]=(1-(E+h))*y,r[1]=(g+M)*y,r[2]=(v-S)*y,r[3]=0,r[4]=(g-M)*w,r[5]=(1-(c+h))*w,r[6]=(_+d)*w,r[7]=0,r[8]=(v+S)*m,r[9]=(_-d)*m,r[10]=(1-(c+E))*m,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=ys.set(r[0],r[1],r[2]).length();const a=ys.set(r[4],r[5],r[6]).length(),l=ys.set(r[8],r[9],r[10]).length();s<0&&(o=-o),gi.copy(this);const u=1/o,f=1/a,p=1/l;return gi.elements[0]*=u,gi.elements[1]*=u,gi.elements[2]*=u,gi.elements[4]*=f,gi.elements[5]*=f,gi.elements[6]*=f,gi.elements[8]*=p,gi.elements[9]*=p,gi.elements[10]*=p,n.setFromRotationMatrix(gi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=Ti,l=!1){const u=this.elements,f=2*s/(n-e),p=2*s/(i-r),c=(n+e)/(n-e),g=(i+r)/(i-r);let v,E;if(l)v=s/(o-s),E=o*s/(o-s);else if(a===Ti)v=-(o+s)/(o-s),E=-2*o*s/(o-s);else if(a===Oa)v=-o/(o-s),E=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=c,u[12]=0,u[1]=0,u[5]=p,u[9]=g,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=E,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Ti,l=!1){const u=this.elements,f=2/(n-e),p=2/(i-r),c=-(n+e)/(n-e),g=-(i+r)/(i-r);let v,E;if(l)v=1/(o-s),E=o/(o-s);else if(a===Ti)v=-2/(o-s),E=-(o+s)/(o-s);else if(a===Oa)v=-1/(o-s),E=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=0,u[12]=c,u[1]=0,u[5]=p,u[9]=0,u[13]=g,u[2]=0,u[6]=0,u[10]=v,u[14]=E,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Yu.prototype.isMatrix4=!0;let Mt=Yu;const ys=new V,gi=new Mt,Gy=new V(0,0,0),Vy=new V(1,1,1),mr=new V,pl=new V,Wn=new V,a0=new Mt,l0=new yo;class Xi{constructor(e=0,n=0,i=0,r=Xi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],f=r[9],p=r[2],c=r[6],g=r[10];switch(n){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-rt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(c,g),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,g),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return a0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(a0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return l0.setFromEuler(this),this.setFromQuaternion(l0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xi.DEFAULT_ORDER="XYZ";class V_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Wy=0;const u0=new V,Es=new yo,$i=new Mt,ml=new V,Fo=new V,Xy=new V,Yy=new yo,c0=new V(1,0,0),f0=new V(0,1,0),h0=new V(0,0,1),d0={type:"added"},qy={type:"removed"},ws={type:"childadded",child:null},ef={type:"childremoved",child:null};class qt extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wy++}),this.uuid=Ya(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qt.DEFAULT_UP.clone();const e=new V,n=new Xi,i=new yo,r=new V(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Mt},normalMatrix:{value:new We}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new V_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Es.setFromAxisAngle(e,n),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,n){return Es.setFromAxisAngle(e,n),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(c0,e)}rotateY(e){return this.rotateOnAxis(f0,e)}rotateZ(e){return this.rotateOnAxis(h0,e)}translateOnAxis(e,n){return u0.copy(e).applyQuaternion(this.quaternion),this.position.add(u0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(c0,e)}translateY(e){return this.translateOnAxis(f0,e)}translateZ(e){return this.translateOnAxis(h0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?ml.copy(e):ml.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Fo,ml,this.up):$i.lookAt(ml,Fo,this.up),this.quaternion.setFromRotationMatrix($i),r&&($i.extractRotation(r.matrixWorld),Es.setFromRotationMatrix($i),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(d0),ws.child=e,this.dispatchEvent(ws),ws.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(qy),ef.child=e,this.dispatchEvent(ef),ef.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(d0),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,e,Xy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,Yy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){const p=l[u];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),f=o(e.images),p=o(e.shapes),c=o(e.skeletons),g=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),c.length>0&&(i.skeletons=c),g.length>0&&(i.animations=g),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){const l=[];for(const u in a){const f=a[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}qt.DEFAULT_UP=new V(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Hi extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $y={type:"move"};class tf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const E of e.hand.values()){const _=n.getJointPose(E,i),h=this._getHandJoint(u,E);_!==null&&(h.matrix.fromArray(_.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=_.radius),h.visible=_!==null}const f=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],c=f.position.distanceTo(p.position),g=.02,v=.005;u.inputState.pinching&&c>g+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&c<=g-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($y)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Hi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const W_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gr={h:0,s:0,l:0},gl={h:0,s:0,l:0};function nf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ae{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=it.workingColorSpace){return this.r=e,this.g=n,this.b=i,it.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=it.workingColorSpace){if(e=Dy(e,1),n=rt(n,0,1),i=rt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=nf(o,s,e+1/3),this.g=nf(o,s,e),this.b=nf(o,s,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,n=Rn){function i(s){s!==void 0&&parseFloat(s)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Ve("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Rn){const i=W_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}copyLinearToSRGB(e){return this.r=no(e.r),this.g=no(e.g),this.b=no(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return it.workingToColorSpace(vn.copy(this),e),Math.round(rt(vn.r*255,0,255))*65536+Math.round(rt(vn.g*255,0,255))*256+Math.round(rt(vn.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=it.workingColorSpace){it.workingToColorSpace(vn.copy(this),n);const i=vn.r,r=vn.g,s=vn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const f=(a+o)/2;if(a===o)l=0,u=0;else{const p=o-a;switch(u=f<=.5?p/(o+a):p/(2-o-a),o){case i:l=(r-s)/p+(r<s?6:0);break;case r:l=(s-i)/p+2;break;case s:l=(i-r)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,n=it.workingColorSpace){return it.workingToColorSpace(vn.copy(this),n),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Rn){it.workingToColorSpace(vn.copy(this),e);const n=vn.r,i=vn.g,r=vn.b;return e!==Rn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(gr),this.setHSL(gr.h+e,gr.s+n,gr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(gr),e.getHSL(gl);const i=Kc(gr.h,gl.h,n),r=Kc(gr.s,gl.s,n),s=Kc(gr.l,gl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vn=new Ae;Ae.NAMES=W_;class Sp{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ae(e),this.near=n,this.far=i}clone(){return new Sp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Mp extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const vi=new V,Ki=new V,rf=new V,Zi=new V,Ts=new V,As=new V,p0=new V,sf=new V,of=new V,af=new V,lf=new Ot,uf=new Ot,cf=new Ot;class yi{constructor(e=new V,n=new V,i=new V){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),vi.subVectors(e,n),r.cross(vi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){vi.subVectors(r,n),Ki.subVectors(i,n),rf.subVectors(e,n);const o=vi.dot(vi),a=vi.dot(Ki),l=vi.dot(rf),u=Ki.dot(Ki),f=Ki.dot(rf),p=o*u-a*a;if(p===0)return s.set(0,0,0),null;const c=1/p,g=(u*l-a*f)*c,v=(o*f-a*l)*c;return s.set(1-g-v,v,g)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Zi.x),l.addScaledVector(o,Zi.y),l.addScaledVector(a,Zi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return lf.setScalar(0),uf.setScalar(0),cf.setScalar(0),lf.fromBufferAttribute(e,n),uf.fromBufferAttribute(e,i),cf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(lf,s.x),o.addScaledVector(uf,s.y),o.addScaledVector(cf,s.z),o}static isFrontFacing(e,n,i,r){return vi.subVectors(i,n),Ki.subVectors(e,n),vi.cross(Ki).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),vi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return yi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return yi.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return yi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Ts.subVectors(r,i),As.subVectors(s,i),sf.subVectors(e,i);const l=Ts.dot(sf),u=As.dot(sf);if(l<=0&&u<=0)return n.copy(i);of.subVectors(e,r);const f=Ts.dot(of),p=As.dot(of);if(f>=0&&p<=f)return n.copy(r);const c=l*p-f*u;if(c<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),n.copy(i).addScaledVector(Ts,o);af.subVectors(e,s);const g=Ts.dot(af),v=As.dot(af);if(v>=0&&g<=v)return n.copy(s);const E=g*u-l*v;if(E<=0&&u>=0&&v<=0)return a=u/(u-v),n.copy(i).addScaledVector(As,a);const _=f*v-g*p;if(_<=0&&p-f>=0&&g-v>=0)return p0.subVectors(s,r),a=(p-f)/(p-f+(g-v)),n.copy(r).addScaledVector(p0,a);const h=1/(_+E+c);return o=E*h,a=c*h,n.copy(i).addScaledVector(Ts,o).addScaledVector(As,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Xr{constructor(e=new V(1/0,1/0,1/0),n=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(_i.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(_i.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=_i.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,_i):_i.fromBufferAttribute(s,o),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vl.copy(i.boundingBox)),vl.applyMatrix4(e.matrixWorld),this.union(vl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Oo),_l.subVectors(this.max,Oo),Rs.subVectors(e.a,Oo),bs.subVectors(e.b,Oo),Cs.subVectors(e.c,Oo),vr.subVectors(bs,Rs),_r.subVectors(Cs,bs),$r.subVectors(Rs,Cs);let n=[0,-vr.z,vr.y,0,-_r.z,_r.y,0,-$r.z,$r.y,vr.z,0,-vr.x,_r.z,0,-_r.x,$r.z,0,-$r.x,-vr.y,vr.x,0,-_r.y,_r.x,0,-$r.y,$r.x,0];return!ff(n,Rs,bs,Cs,_l)||(n=[1,0,0,0,1,0,0,0,1],!ff(n,Rs,bs,Cs,_l))?!1:(xl.crossVectors(vr,_r),n=[xl.x,xl.y,xl.z],ff(n,Rs,bs,Cs,_l))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Qi=[new V,new V,new V,new V,new V,new V,new V,new V],_i=new V,vl=new Xr,Rs=new V,bs=new V,Cs=new V,vr=new V,_r=new V,$r=new V,Oo=new V,_l=new V,xl=new V,Kr=new V;function ff(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Kr.fromArray(t,s);const a=r.x*Math.abs(Kr.x)+r.y*Math.abs(Kr.y)+r.z*Math.abs(Kr.z),l=e.dot(Kr),u=n.dot(Kr),f=i.dot(Kr);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>a)return!1}return!0}const Xt=new V,Sl=new Ue;let Ky=0;class ln extends _s{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ky++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Ry,this.updateRanges=[],this.gpuType=wi,this.version=0,this._normalizationScale=e!==void 0?_p(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Sl.fromBufferAttribute(this,n),Sl.applyMatrix3(e),this.setXY(n,Sl.x,Sl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyMatrix3(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyMatrix4(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyNormalMatrix(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.transformDirection(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Iy(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):Uy(e,this.array)}}class X_ extends ln{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Y_ extends ln{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class _t extends ln{constructor(e,n,i){super(new Float32Array(e),n,i)}}const Zy=new Xr,ko=new V,hf=new V;class Eo{constructor(e=new V,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):Zy.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ko.subVectors(e,this.center);const n=ko.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(ko,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ko.copy(e.center).add(hf)),this.expandByPoint(ko.copy(e.center).sub(hf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Qy=0;const ii=new Mt,df=new qt,Ps=new V,Xn=new Xr,Bo=new Xr,en=new V;class rn extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=Ya(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(by(e)?Y_:X_)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new We().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,n,i){return ii.makeTranslation(e,n,i),this.applyMatrix4(ii),this}scale(e,n,i){return ii.makeScale(e,n,i),this.applyMatrix4(ii),this}lookAt(e){return df.lookAt(e),df.updateMatrix(),this.applyMatrix4(df.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Xn.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Eo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Bo.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Xn.min,Bo.min),Xn.expandByPoint(en),en.addVectors(Xn.max,Bo.max),Xn.expandByPoint(en)):(Xn.expandByPoint(Bo.min),Xn.expandByPoint(Bo.max))}Xn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)en.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(en));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let u=0,f=a.count;u<f;u++)en.fromBufferAttribute(a,u),l&&(Ps.fromBufferAttribute(e,u),en.add(Ps)),r=Math.max(r,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ln(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let b=0;b<i.count;b++)a[b]=new V,l[b]=new V;const f=new V,p=new V,c=new V,g=new Ue,v=new Ue,E=new Ue,_=new V,h=new V;function d(b,A,C){u[b]=u[A]=u[C]=1,f.fromBufferAttribute(i,b),p.fromBufferAttribute(i,A),c.fromBufferAttribute(i,C),g.fromBufferAttribute(s,b),v.fromBufferAttribute(s,A),E.fromBufferAttribute(s,C),p.sub(f),c.sub(f),v.sub(g),E.sub(g);const D=1/(v.x*E.y-E.x*v.y);isFinite(D)&&(_.copy(p).multiplyScalar(E.y).addScaledVector(c,-v.y).multiplyScalar(D),h.copy(c).multiplyScalar(v.x).addScaledVector(p,-E.x).multiplyScalar(D),a[b].add(_),a[A].add(_),a[C].add(_),l[b].add(h),l[A].add(h),l[C].add(h))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let b=0,A=S.length;b<A;++b){const C=S[b],D=C.start,N=C.count;for(let P=D,I=D+N;P<I;P+=3)d(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const M=new V,y=new V,w=new V,m=new V;function x(b){w.fromBufferAttribute(r,b),m.copy(w);const A=a[b];M.copy(A),M.sub(w.multiplyScalar(w.dot(A))).normalize(),y.crossVectors(m,A);const D=y.dot(l[b])<0?-1:1;o.setXYZW(b,M.x,M.y,M.z,D)}for(let b=0,A=i.count;b<A;++b)u[b]&&x(b);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new ln(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let c=0,g=i.count;c<g;c++)i.setXYZ(c,0,0,0);const r=new V,s=new V,o=new V,a=new V,l=new V,u=new V,f=new V,p=new V;if(e)for(let c=0,g=e.count;c<g;c+=3){const v=e.getX(c+0),E=e.getX(c+1),_=e.getX(c+2);r.fromBufferAttribute(n,v),s.fromBufferAttribute(n,E),o.fromBufferAttribute(n,_),f.subVectors(o,s),p.subVectors(r,s),f.cross(p),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,_),a.add(f),l.add(f),u.add(f),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(E,l.x,l.y,l.z),i.setXYZ(_,u.x,u.y,u.z)}else for(let c=0,g=n.count;c<g;c+=3)r.fromBufferAttribute(n,c+0),s.fromBufferAttribute(n,c+1),o.fromBufferAttribute(n,c+2),f.subVectors(o,s),p.subVectors(r,s),f.cross(p),i.setXYZ(c+0,f.x,f.y,f.z),i.setXYZ(c+1,f.x,f.y,f.z),i.setXYZ(c+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)en.fromBufferAttribute(e,n),en.normalize(),e.setXYZ(n,en.x,en.y,en.z)}toNonIndexed(){function e(a,l){const u=a.array,f=a.itemSize,p=a.normalized,c=new u.constructor(l.length*f);let g=0,v=0;for(let E=0,_=l.length;E<_;E++){a.isInterleavedBufferAttribute?g=l[E]*a.data.stride+a.offset:g=l[E]*f;for(let h=0;h<f;h++)c[v++]=u[g++]}return new ln(c,f,p)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new rn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);n.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let f=0,p=u.length;f<p;f++){const c=u[f],g=e(c,i);l.push(g)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],f=[];for(let p=0,c=u.length;p<c;p++){const g=u[p];f.push(g.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const f=r[u];this.setAttribute(u,f.clone(n))}const s=e.morphAttributes;for(const u in s){const f=[],p=s[u];for(let c=0,g=p.length;c<g;c++)f.push(p[c].clone(n));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,f=o.length;u<f;u++){const p=o[u];this.addGroup(p.start,p.count,p.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pf=new V,Jy=new V,jy=new We;class Er{constructor(e=new V(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=pf.subVectors(i,n).cross(Jy.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(pf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||jy.getNormalMatrix(e),r=this.coplanarPoint(pf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let e1=0;class hr extends _s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=Ya(),this.name="",this.type="Material",this.blending=ha,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=C_,this.blendDst=P_,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=Na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=My,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qc,this.stencilZFail=qc,this.stencilZPass=qc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Ve(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ve(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Er().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ji=new V,mf=new V,Ml=new V,yl=new V;class q_{constructor(e=new V,n=new V(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ji.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,n),Ji.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){mf.copy(e).add(n).multiplyScalar(.5),Ml.copy(n).sub(e).normalize(),yl.copy(this.origin).sub(mf);const s=e.distanceTo(n)*.5,o=-this.direction.dot(Ml),a=yl.dot(this.direction),l=-yl.dot(Ml),u=yl.lengthSq(),f=Math.abs(1-o*o);let p,c,g,v;if(f>0)if(p=o*l-a,c=o*a-l,v=s*f,p>=0)if(c>=-v)if(c<=v){const E=1/f;p*=E,c*=E,g=p*(p+o*c+2*a)+c*(o*p+c+2*l)+u}else c=s,p=Math.max(0,-(o*c+a)),g=-p*p+c*(c+2*l)+u;else c=-s,p=Math.max(0,-(o*c+a)),g=-p*p+c*(c+2*l)+u;else c<=-v?(p=Math.max(0,-(-o*s+a)),c=p>0?-s:Math.min(Math.max(-s,-l),s),g=-p*p+c*(c+2*l)+u):c<=v?(p=0,c=Math.min(Math.max(-s,-l),s),g=c*(c+2*l)+u):(p=Math.max(0,-(o*s+a)),c=p>0?s:Math.min(Math.max(-s,-l),s),g=-p*p+c*(c+2*l)+u);else c=o>0?-s:s,p=Math.max(0,-(o*c+a)),g=-p*p+c*(c+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(mf).addScaledVector(Ml,c),g}intersectSphere(e,n){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);const i=Ji.dot(this.direction),r=Ji.dot(Ji)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const u=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,c=this.origin;return u>=0?(i=(e.min.x-c.x)*u,r=(e.max.x-c.x)*u):(i=(e.max.x-c.x)*u,r=(e.min.x-c.x)*u),f>=0?(s=(e.min.y-c.y)*f,o=(e.max.y-c.y)*f):(s=(e.max.y-c.y)*f,o=(e.min.y-c.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),p>=0?(a=(e.min.z-c.z)*p,l=(e.max.z-c.z)*p):(a=(e.max.z-c.z)*p,l=(e.min.z-c.z)*p),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,f=a.z,p=e.x-o.x,c=e.y-o.y,g=e.z-o.z,v=n.x-o.x,E=n.y-o.y,_=n.z-o.z,h=i.x-o.x,d=i.y-o.y,S=i.z-o.z,M=Math.abs(l),y=Math.abs(u),w=Math.abs(f);let m,x,b,A,C,D,N,P,I,H,O,z;if(M>=y&&M>=w?(b=l,D=p,I=v,z=h,l>=0?(m=u,x=f,A=c,C=g,N=E,P=_,H=d,O=S):(m=f,x=u,A=g,C=c,N=_,P=E,H=S,O=d)):y>=w?(b=u,D=c,I=E,z=d,u>=0?(m=f,x=l,A=g,C=p,N=_,P=v,H=S,O=h):(m=l,x=f,A=p,C=g,N=v,P=_,H=h,O=S)):(b=f,D=g,I=_,z=S,f>=0?(m=l,x=u,A=p,C=c,N=v,P=E,H=h,O=d):(m=u,x=l,A=c,C=p,N=E,P=v,H=d,O=h)),b===0)return null;const k=m/b,W=x/b,Z=1/b,ae=A-k*D,Fe=C-W*D,j=N-k*I,he=P-W*I,Me=H-k*z,ve=O-W*z,_e=Me*he-ve*j,Oe=ae*ve-Fe*Me,xt=j*Fe-he*ae;if(r){if(_e<0||Oe<0||xt<0)return null}else if((_e<0||Oe<0||xt<0)&&(_e>0||Oe>0||xt>0))return null;const ke=_e+Oe+xt;if(ke===0)return null;const Ze=Z*(_e*D+Oe*I+xt*z);return(ke>0?Ze<0:Ze>0)?null:this.at(Ze/ke,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class bi extends hr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const m0=new Mt,Zr=new q_,El=new Eo,g0=new V,wl=new V,Tl=new V,Al=new V,gf=new V,Rl=new V,v0=new V,bl=new V;class mt extends qt{constructor(e=new rn,n=new bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Rl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const f=a[l],p=s[l];f!==0&&(gf.fromBufferAttribute(p,e),o?Rl.addScaledVector(gf,f):Rl.addScaledVector(gf.sub(n),f))}n.add(Rl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),El.copy(i.boundingSphere),El.applyMatrix4(s),Zr.copy(e.ray).recast(e.near),!(El.containsPoint(Zr.origin)===!1&&(Zr.intersectSphere(El,g0)===null||Zr.origin.distanceToSquared(g0)>(e.far-e.near)**2))&&(m0.copy(s).invert(),Zr.copy(e.ray).applyMatrix4(m0),!(i.boundingBox!==null&&Zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Zr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,p=s.attributes.normal,c=s.groups,g=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,E=c.length;v<E;v++){const _=c[v],h=o[_.materialIndex],d=Math.max(_.start,g.start),S=Math.min(a.count,Math.min(_.start+_.count,g.start+g.count));for(let M=d,y=S;M<y;M+=3){const w=a.getX(M),m=a.getX(M+1),x=a.getX(M+2);r=Cl(this,h,e,i,u,f,p,w,m,x),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,n.push(r))}}else{const v=Math.max(0,g.start),E=Math.min(a.count,g.start+g.count);for(let _=v,h=E;_<h;_+=3){const d=a.getX(_),S=a.getX(_+1),M=a.getX(_+2);r=Cl(this,o,e,i,u,f,p,d,S,M),r&&(r.faceIndex=Math.floor(_/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,E=c.length;v<E;v++){const _=c[v],h=o[_.materialIndex],d=Math.max(_.start,g.start),S=Math.min(l.count,Math.min(_.start+_.count,g.start+g.count));for(let M=d,y=S;M<y;M+=3){const w=M,m=M+1,x=M+2;r=Cl(this,h,e,i,u,f,p,w,m,x),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,n.push(r))}}else{const v=Math.max(0,g.start),E=Math.min(l.count,g.start+g.count);for(let _=v,h=E;_<h;_+=3){const d=_,S=_+1,M=_+2;r=Cl(this,o,e,i,u,f,p,d,S,M),r&&(r.faceIndex=Math.floor(_/3),n.push(r))}}}}function t1(t,e,n,i,r,s,o,a){let l;if(e.side===Pn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===ds,a),l===null)return null;bl.copy(a),bl.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(bl);return u<n.near||u>n.far?null:{distance:u,point:bl.clone(),object:t}}function Cl(t,e,n,i,r,s,o,a,l,u){t.getVertexPosition(a,wl),t.getVertexPosition(l,Tl),t.getVertexPosition(u,Al);const f=t1(t,e,n,i,wl,Tl,Al,v0);if(f){const p=new V;yi.getBarycoord(v0,wl,Tl,Al,p),r&&(f.uv=yi.getInterpolatedAttribute(r,a,l,u,p,new Ue)),s&&(f.uv1=yi.getInterpolatedAttribute(s,a,l,u,p,new Ue)),o&&(f.normal=yi.getInterpolatedAttribute(o,a,l,u,p,new V),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const c={a,b:l,c:u,normal:new V,materialIndex:0};yi.getNormal(wl,Tl,Al,c.normal),f.face=c,f.barycoord=p}return f}class $_ extends xn{constructor(e=null,n=1,i=1,r,s,o,a,l,u=an,f=an,p,c){super(null,o,a,l,u,f,r,s,p,c),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _0 extends ln{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ls=new Mt,x0=new Mt,Pl=[],S0=new Xr,n1=new Mt,zo=new mt,Ho=new Eo;class da extends mt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new _0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,n1)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Xr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ls),S0.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(S0)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Eo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ls),Ho.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(Ho)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(zo.geometry=this.geometry,zo.material=this.material,zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ho.copy(this.boundingSphere),Ho.applyMatrix4(i),e.ray.intersectsSphere(Ho)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ls),x0.multiplyMatrices(i,Ls),zo.matrixWorld=x0,zo.raycast(e,Pl);for(let o=0,a=Pl.length;o<a;o++){const l=Pl[o];l.instanceId=s,l.object=this,n.push(l)}Pl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new _0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new $_(new Float32Array(r*this.count),r,this.count,pp,wi));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Qr=new Eo,i1=new Ue(.5,.5),Ll=new V;class ka{constructor(e=new Er,n=new Er,i=new Er,r=new Er,s=new Er,o=new Er){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ti,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],f=s[4],p=s[5],c=s[6],g=s[7],v=s[8],E=s[9],_=s[10],h=s[11],d=s[12],S=s[13],M=s[14],y=s[15];if(r[0].setComponents(u-o,g-f,h-v,y-d).normalize(),r[1].setComponents(u+o,g+f,h+v,y+d).normalize(),r[2].setComponents(u+a,g+p,h+E,y+S).normalize(),r[3].setComponents(u-a,g-p,h-E,y-S).normalize(),i)r[4].setComponents(l,c,_,M).normalize(),r[5].setComponents(u-l,g-c,h-_,y-M).normalize();else if(r[4].setComponents(u-l,g-c,h-_,y-M).normalize(),n===Ti)r[5].setComponents(u+l,g+c,h+_,y+M).normalize();else if(n===Oa)r[5].setComponents(l,c,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qr)}intersectsSprite(e){Qr.center.set(0,0,0);const n=i1.distanceTo(e.center);return Qr.radius=.7071067811865476+n,Qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Ll.x=r.normal.x>0?e.max.x:e.min.x,Ll.y=r.normal.y>0?e.max.y:e.min.y,Ll.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ll)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const M0=new Mt;class yp{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];M0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new ka),i[r].setFromProjectionMatrix(M0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new ka),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new yp().copy(this)}}class K_ extends hr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const y0=new Mt,od=new q_,Dl=new Eo,Nl=new V;class r1 extends qt{constructor(e=new rn,n=new K_){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dl.copy(i.boundingSphere),Dl.applyMatrix4(r),Dl.radius+=s,e.ray.intersectsSphere(Dl)===!1)return;y0.copy(r).invert(),od.copy(e.ray).applyMatrix4(y0);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,p=i.attributes.position;if(u!==null){const c=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=c,E=g;v<E;v++){const _=u.getX(v);Nl.fromBufferAttribute(p,_),E0(Nl,_,l,r,e,n,this)}}else{const c=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let v=c,E=g;v<E;v++)Nl.fromBufferAttribute(p,v),E0(Nl,v,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function E0(t,e,n,i,r,s,o){const a=od.distanceSqToPoint(t);if(a<n){const l=new V;od.closestPointToPoint(t,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Z_ extends xn{constructor(e=[],n=fo,i,r,s,o,a,l,u,f){super(e,n,i,r,s,o,a,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class fc extends xn{constructor(e,n,i,r,s,o,a,l,u){super(e,n,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mo extends xn{constructor(e,n,i=Wi,r,s,o,a=an,l=an,u,f=Hr,p=1){if(f!==Hr&&f!==Pr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const c={width:e,height:n,depth:p};super(c,r,s,o,a,l,f,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Q_ extends mo{constructor(e,n=Wi,i=fo,r,s,o=an,a=an,l,u=Hr){const f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,n,i,r,s,o,a,l,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class J_ extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class xs extends rn{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],f=[],p=[];let c=0,g=0;v("z","y","x",-1,-1,i,n,e,o,s,0),v("z","y","x",1,-1,i,n,-e,o,s,1),v("x","z","y",1,1,e,i,n,r,o,2),v("x","z","y",1,-1,e,i,-n,r,o,3),v("x","y","z",1,-1,e,n,i,r,s,4),v("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(p,2));function v(E,_,h,d,S,M,y,w,m,x,b){const A=M/m,C=y/x,D=M/2,N=y/2,P=w/2,I=m+1,H=x+1;let O=0,z=0;const k=new V;for(let W=0;W<H;W++){const Z=W*C-N;for(let ae=0;ae<I;ae++){const Fe=ae*A-D;k[E]=Fe*d,k[_]=Z*S,k[h]=P,u.push(k.x,k.y,k.z),k[E]=0,k[_]=0,k[h]=w>0?1:-1,f.push(k.x,k.y,k.z),p.push(ae/m),p.push(1-W/x),O+=1}}for(let W=0;W<x;W++)for(let Z=0;Z<m;Z++){const ae=c+Z+I*W,Fe=c+Z+I*(W+1),j=c+(Z+1)+I*(W+1),he=c+(Z+1)+I*W;l.push(ae,Fe,he),l.push(Fe,j,he),z+=6}a.addGroup(g,z,b),g+=z,c+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class hc extends rn{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],u=new V,f=new Ue;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,c=3;p<=n;p++,c+=3){const g=i+p/n*r;u.x=e*Math.cos(g),u.y=e*Math.sin(g),o.push(u.x,u.y,u.z),a.push(0,0,1),f.x=(o[c]/e+1)/2,f.y=(o[c+1]/e+1)/2,l.push(f.x,f.y)}for(let p=1;p<=n;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(a,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class dc extends rn{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const f=[],p=[],c=[],g=[];let v=0;const E=[],_=i/2;let h=0;d(),o===!1&&(e>0&&S(!0),n>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new _t(p,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(g,2));function d(){const M=new V,y=new V;let w=0;const m=(n-e)/i;for(let x=0;x<=s;x++){const b=[],A=x/s,C=A*(n-e)+e;for(let D=0;D<=r;D++){const N=D/r,P=N*l+a,I=Math.sin(P),H=Math.cos(P);y.x=C*I,y.y=-A*i+_,y.z=C*H,p.push(y.x,y.y,y.z),M.set(I,m,H).normalize(),c.push(M.x,M.y,M.z),g.push(N,1-A),b.push(v++)}E.push(b)}for(let x=0;x<r;x++)for(let b=0;b<s;b++){const A=E[b][x],C=E[b+1][x],D=E[b+1][x+1],N=E[b][x+1];(e>0||b!==0)&&(f.push(A,C,N),w+=3),(n>0||b!==s-1)&&(f.push(C,D,N),w+=3)}u.addGroup(h,w,0),h+=w}function S(M){const y=v,w=new Ue,m=new V;let x=0;const b=M===!0?e:n,A=M===!0?1:-1;for(let D=1;D<=r;D++)p.push(0,_*A,0),c.push(0,A,0),g.push(.5,.5),v++;const C=v;for(let D=0;D<=r;D++){const P=D/r*l+a,I=Math.cos(P),H=Math.sin(P);m.x=b*H,m.y=_*A,m.z=b*I,p.push(m.x,m.y,m.z),c.push(0,A,0),w.x=I*.5+.5,w.y=H*.5*A+.5,g.push(w.x,w.y),v++}for(let D=0;D<r;D++){const N=y+D,P=C+D;M===!0?f.push(P,P+1,N):f.push(P+1,P,N),x+=3}u.addGroup(h,x,M===!0?1:2),h+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ep extends dc{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ep(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class wp extends rn{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),u(i),f(),this.setAttribute("position",new _t(s,3)),this.setAttribute("normal",new _t(s.slice(),3)),this.setAttribute("uv",new _t(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(d){const S=new V,M=new V,y=new V;for(let w=0;w<n.length;w+=3)g(n[w+0],S),g(n[w+1],M),g(n[w+2],y),l(S,M,y,d)}function l(d,S,M,y){const w=y+1,m=[];for(let x=0;x<=w;x++){m[x]=[];const b=d.clone().lerp(M,x/w),A=S.clone().lerp(M,x/w),C=w-x;for(let D=0;D<=C;D++)D===0&&x===w?m[x][D]=b:m[x][D]=b.clone().lerp(A,D/C)}for(let x=0;x<w;x++)for(let b=0;b<2*(w-x)-1;b++){const A=Math.floor(b/2);b%2===0?(c(m[x][A+1]),c(m[x+1][A]),c(m[x][A])):(c(m[x][A+1]),c(m[x+1][A+1]),c(m[x+1][A]))}}function u(d){const S=new V;for(let M=0;M<s.length;M+=3)S.x=s[M+0],S.y=s[M+1],S.z=s[M+2],S.normalize().multiplyScalar(d),s[M+0]=S.x,s[M+1]=S.y,s[M+2]=S.z}function f(){const d=new V;for(let S=0;S<s.length;S+=3){d.x=s[S+0],d.y=s[S+1],d.z=s[S+2];const M=_(d)/2/Math.PI+.5,y=h(d)/Math.PI+.5;o.push(M,1-y)}v(),p()}function p(){for(let d=0;d<o.length;d+=6){const S=o[d+0],M=o[d+2],y=o[d+4],w=Math.max(S,M,y),m=Math.min(S,M,y);w>.9&&m<.1&&(S<.2&&(o[d+0]+=1),M<.2&&(o[d+2]+=1),y<.2&&(o[d+4]+=1))}}function c(d){s.push(d.x,d.y,d.z)}function g(d,S){const M=d*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function v(){const d=new V,S=new V,M=new V,y=new V,w=new Ue,m=new Ue,x=new Ue;for(let b=0,A=0;b<s.length;b+=9,A+=6){d.set(s[b+0],s[b+1],s[b+2]),S.set(s[b+3],s[b+4],s[b+5]),M.set(s[b+6],s[b+7],s[b+8]),w.set(o[A+0],o[A+1]),m.set(o[A+2],o[A+3]),x.set(o[A+4],o[A+5]),y.copy(d).add(S).add(M).divideScalar(3);const C=_(y);E(w,A+0,d,C),E(m,A+2,S,C),E(x,A+4,M,C)}}function E(d,S,M,y){y<0&&d.x===1&&(o[S]=d.x-1),M.x===0&&M.z===0&&(o[S]=y/2/Math.PI+.5)}function _(d){return Math.atan2(d.z,-d.x)}function h(d){return Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wp(e.vertices,e.indices,e.radius,e.detail)}}class Tp extends wp{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Tp(e.radius,e.detail)}}class Pi extends rn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),u=a+1,f=l+1,p=e/a,c=n/l,g=[],v=[],E=[],_=[];for(let h=0;h<f;h++){const d=h*c-o;for(let S=0;S<u;S++){const M=S*p-s;v.push(M,-d,0),E.push(0,0,1),_.push(S/a),_.push(1-h/l)}}for(let h=0;h<l;h++)for(let d=0;d<a;d++){const S=d+u*h,M=d+u*(h+1),y=d+1+u*(h+1),w=d+1+u*h;g.push(S,M,w),g.push(M,y,w)}this.setIndex(g),this.setAttribute("position",new _t(v,3)),this.setAttribute("normal",new _t(E,3)),this.setAttribute("uv",new _t(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pi(e.width,e.height,e.widthSegments,e.heightSegments)}}class qa extends rn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const f=[],p=new V,c=new V,g=[],v=[],E=[],_=[];for(let h=0;h<=i;h++){const d=[],S=h/i,M=o+S*a,y=e*Math.cos(M),w=Math.sqrt(e*e-y*y);let m=0;h===0&&o===0?m=.5/n:h===i&&l===Math.PI&&(m=-.5/n);for(let x=0;x<=n;x++){const b=x/n,A=r+b*s;p.x=-w*Math.cos(A),p.y=y,p.z=w*Math.sin(A),v.push(p.x,p.y,p.z),c.copy(p).normalize(),E.push(c.x,c.y,c.z),_.push(b+m,1-S),d.push(u++)}f.push(d)}for(let h=0;h<i;h++)for(let d=0;d<n;d++){const S=f[h][d+1],M=f[h][d],y=f[h+1][d],w=f[h+1][d+1];(h!==0||o>0)&&g.push(S,M,w),(h!==i-1||l<Math.PI)&&g.push(M,y,w)}this.setIndex(g),this.setAttribute("position",new _t(v,3)),this.setAttribute("normal",new _t(E,3)),this.setAttribute("uv",new _t(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qa(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function go(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(w0(r))r.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(w0(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function wn(t){const e={};for(let n=0;n<t.length;n++){const i=go(t[n]);for(const r in i)e[r]=i[r]}return e}function w0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function s1(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function j_(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const Ba={clone:go,merge:wn};var o1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends hr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o1,this.fragmentShader=a1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=go(e.uniforms),this.uniformsGroups=s1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Ae().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ue().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ot().fromArray(r.value);break;case"m3":this.uniforms[i].value=new We().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Mt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ex extends kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class $n extends hr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=po,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class l1 extends hr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ae(16777215),this.specular=new Ae(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=po,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=uc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class T0 extends hr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ae(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=po,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class u1 extends hr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=po,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=uc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class c1 extends hr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class f1 extends hr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class pc extends qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class tx extends pc{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const vf=new Mt,A0=new V,R0=new V;class nx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ka,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;A0.setFromMatrixPosition(e.matrixWorld),n.position.copy(A0),R0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(R0),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){vf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(vf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Oa||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),n.multiply(vf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Il=new V,Ul=new yo,Ni=new V;class ix extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Il,Ul,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Ul,Ni.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Il,Ul,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Ul,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const xr=new V,b0=new Ue,C0=new Ue;class Kn extends ix{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=sd*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($c*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sd*2*Math.atan(Math.tan($c*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xr.x,xr.y).multiplyScalar(-e/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xr.x,xr.y).multiplyScalar(-e/xr.z)}getViewSize(e,n){return this.getViewBounds(e,b0,C0),n.subVectors(C0,b0)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan($c*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class h1 extends nx{constructor(){super(new Kn(90,1,.5,500)),this.isPointLightShadow=!0}}class d1 extends pc{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new h1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Ap extends ix{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class p1 extends nx{constructor(){super(new Ap(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vu extends pc{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new p1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Ds=-90,Ns=1;class ad extends qt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Kn(Ds,Ns,e,n);r.layers=this.layers,this.add(r);const s=new Kn(Ds,Ns,e,n);s.layers=this.layers,this.add(s);const o=new Kn(Ds,Ns,e,n);o.layers=this.layers,this.add(o);const a=new Kn(Ds,Ns,e,n);a.layers=this.layers,this.add(a);const l=new Kn(Ds,Ns,e,n);l.layers=this.layers,this.add(l);const u=new Kn(Ds,Ns,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const u of n)this.remove(u);if(e===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,f]=this.children,p=e.getRenderTarget(),c=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const E=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=E,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,f),e.setRenderTarget(p,c,g),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class m1 extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class g1{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=v1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function v1(){this._document.hidden===!1&&this.reset()}function P0(t,e,n,i){const r=_1(i);switch(n){case F_:return t*e;case pp:return t*e/r.components*r.byteLength;case mp:return t*e/r.components*r.byteLength;case ms:return t*e*2/r.components*r.byteLength;case gp:return t*e*2/r.components*r.byteLength;case O_:return t*e*3/r.components*r.byteLength;case zi:return t*e*4/r.components*r.byteLength;case vp:return t*e*4/r.components*r.byteLength;case au:case lu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case uu:case cu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ph:case Dh:return Math.max(t,16)*Math.max(e,8)/4;case Ch:case Lh:return Math.max(t,8)*Math.max(e,8)/2;case Nh:case Ih:case Fh:case Oh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Uh:case ku:case kh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Bh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case zh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Hh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Vh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Wh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Yh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case qh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case $h:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Kh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Zh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Qh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Jh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case jh:case ed:case td:return Math.ceil(t/4)*Math.ceil(e/4)*16;case nd:case id:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Bu:case rd:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function _1(t){switch(t){case Zn:case D_:return{byteLength:1,components:1};case Fa:case N_:case Ln:return{byteLength:2,components:1};case hp:case dp:return{byteLength:2,components:4};case Wi:case fp:case wi:return{byteLength:4,components:1};case I_:case U_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rp}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function rx(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function x1(t){const e=new WeakMap;function n(a,l){const u=a.array,f=a.usage,p=u.byteLength,c=t.createBuffer();t.bindBuffer(l,c),t.bufferData(l,u,f),a.onUploadCallback();let g;if(u instanceof Float32Array)g=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=t.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?g=t.HALF_FLOAT:g=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=t.SHORT;else if(u instanceof Uint32Array)g=t.UNSIGNED_INT;else if(u instanceof Int32Array)g=t.INT;else if(u instanceof Int8Array)g=t.BYTE;else if(u instanceof Uint8Array)g=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:c,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,l,u){const f=l.array,p=l.updateRanges;if(t.bindBuffer(u,a),p.length===0)t.bufferSubData(u,0,f);else{p.sort((g,v)=>g.start-v.start);let c=0;for(let g=1;g<p.length;g++){const v=p[c],E=p[g];E.start<=v.start+v.count+1?v.count=Math.max(v.count,E.start+E.count-v.start):(++c,p[c]=E)}p.length=c+1;for(let g=0,v=p.length;g<v;g++){const E=p[g];t.bufferSubData(u,E.start*f.BYTES_PER_ELEMENT,f,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,n(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var S1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M1=`#ifdef USE_ALPHAHASH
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
#endif`,y1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A1=`#ifdef USE_AOMAP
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
#endif`,R1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b1=`#ifdef USE_BATCHING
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
#endif`,C1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N1=`#ifdef USE_IRIDESCENCE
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
#endif`,I1=`#ifdef USE_BUMPMAP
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
#endif`,U1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,z1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,H1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,G1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,V1=`#define PI 3.141592653589793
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
} // validated`,W1=`vec3 transformedNormal = objectNormal;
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
#endif`,X1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K1="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q1=`#ifdef USE_ENVMAP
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
#endif`,J1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,j1=`#ifdef USE_ENVMAP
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
#endif`,eE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tE=`#ifdef USE_ENVMAP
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
#endif`,nE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,iE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,oE=`#ifdef USE_GRADIENTMAP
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
}`,aE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fE=`#ifdef USE_ENVMAP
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
#endif`,hE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gE=`PhysicalMaterial material;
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
#endif`,vE=`uniform sampler2D dfgLUT;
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
}`,_E=`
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
#endif`,xE=`#if defined( RE_IndirectDiffuse )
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
#endif`,SE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ME=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,EE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,TE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,AE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,RE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,CE=`#if defined( USE_POINTS_UV )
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
#endif`,PE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,LE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,DE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,NE=`#if defined( USE_MORPHCOLORS )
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
#endif`,IE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,UE=`#ifdef USE_MORPHTARGETS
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
#endif`,FE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,BE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,GE=`#ifdef USE_NORMALMAP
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
#endif`,VE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,WE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,XE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,YE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$E=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,KE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ZE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,QE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,JE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ew=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rw=`float getShadowMask() {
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
}`,sw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ow=`#ifdef USE_SKINNING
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
#endif`,aw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lw=`#ifdef USE_SKINNING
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
#endif`,uw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dw=`#ifdef USE_TRANSMISSION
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
#endif`,pw=`#ifdef USE_TRANSMISSION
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
#endif`,mw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_w=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sw=`uniform sampler2D t2D;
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
}`,Mw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yw=`uniform float backgroundBlurriness;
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
}`,Ew=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ww=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tw=`#include <common>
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
}`,Aw=`#if DEPTH_PACKING == 3200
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
}`,Rw=`#define DISTANCE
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
}`,bw=`#define DISTANCE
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
}`,Cw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lw=`uniform float scale;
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
}`,Dw=`uniform vec3 diffuse;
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
}`,Nw=`#include <common>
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
}`,Iw=`uniform vec3 diffuse;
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
}`,Uw=`#define LAMBERT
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
}`,Fw=`#define LAMBERT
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
}`,Ow=`#define MATCAP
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
}`,kw=`#define MATCAP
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
}`,Bw=`#define NORMAL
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
}`,zw=`#define NORMAL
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
}`,Hw=`#define PHONG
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
}`,Gw=`#define PHONG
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
}`,Vw=`#define STANDARD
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
}`,Ww=`#define STANDARD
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
}`,Xw=`#define TOON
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
}`,Yw=`#define TOON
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
}`,qw=`uniform float size;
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
}`,$w=`uniform vec3 diffuse;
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
}`,Kw=`#include <common>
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
}`,Zw=`uniform vec3 color;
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
}`,Qw=`uniform float rotation;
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
}`,Jw=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:S1,alphahash_pars_fragment:M1,alphamap_fragment:y1,alphamap_pars_fragment:E1,alphatest_fragment:w1,alphatest_pars_fragment:T1,aomap_fragment:A1,aomap_pars_fragment:R1,batching_pars_vertex:b1,batching_vertex:C1,begin_vertex:P1,beginnormal_vertex:L1,bsdfs:D1,iridescence_fragment:N1,bumpmap_pars_fragment:I1,clipping_planes_fragment:U1,clipping_planes_pars_fragment:F1,clipping_planes_pars_vertex:O1,clipping_planes_vertex:k1,color_fragment:B1,color_pars_fragment:z1,color_pars_vertex:H1,color_vertex:G1,common:V1,defaultnormal_vertex:W1,displacementmap_pars_vertex:X1,displacementmap_vertex:Y1,emissivemap_fragment:q1,emissivemap_pars_fragment:$1,colorspace_fragment:K1,colorspace_pars_fragment:Z1,envmap_fragment:Q1,envmap_common_pars_fragment:J1,envmap_pars_fragment:j1,envmap_pars_vertex:eE,envmap_physical_pars_fragment:fE,envmap_vertex:tE,fog_vertex:nE,fog_pars_vertex:iE,fog_fragment:rE,fog_pars_fragment:sE,gradientmap_pars_fragment:oE,lightmap_pars_fragment:aE,lights_lambert_fragment:lE,lights_lambert_pars_fragment:uE,lights_pars_begin:cE,lights_toon_fragment:hE,lights_toon_pars_fragment:dE,lights_phong_fragment:pE,lights_phong_pars_fragment:mE,lights_physical_fragment:gE,lights_physical_pars_fragment:vE,lights_fragment_begin:_E,lights_fragment_maps:xE,lights_fragment_end:SE,lightprobes_pars_fragment:ME,logdepthbuf_fragment:yE,logdepthbuf_pars_fragment:EE,logdepthbuf_pars_vertex:wE,logdepthbuf_vertex:TE,map_fragment:AE,map_pars_fragment:RE,map_particle_fragment:bE,map_particle_pars_fragment:CE,metalnessmap_fragment:PE,metalnessmap_pars_fragment:LE,morphinstance_vertex:DE,morphcolor_vertex:NE,morphnormal_vertex:IE,morphtarget_pars_vertex:UE,morphtarget_vertex:FE,normal_fragment_begin:OE,normal_fragment_maps:kE,normal_pars_fragment:BE,normal_pars_vertex:zE,normal_vertex:HE,normalmap_pars_fragment:GE,clearcoat_normal_fragment_begin:VE,clearcoat_normal_fragment_maps:WE,clearcoat_pars_fragment:XE,iridescence_pars_fragment:YE,opaque_fragment:qE,packing:$E,premultiplied_alpha_fragment:KE,project_vertex:ZE,dithering_fragment:QE,dithering_pars_fragment:JE,roughnessmap_fragment:jE,roughnessmap_pars_fragment:ew,shadowmap_pars_fragment:tw,shadowmap_pars_vertex:nw,shadowmap_vertex:iw,shadowmask_pars_fragment:rw,skinbase_vertex:sw,skinning_pars_vertex:ow,skinning_vertex:aw,skinnormal_vertex:lw,specularmap_fragment:uw,specularmap_pars_fragment:cw,tonemapping_fragment:fw,tonemapping_pars_fragment:hw,transmission_fragment:dw,transmission_pars_fragment:pw,uv_pars_fragment:mw,uv_pars_vertex:gw,uv_vertex:vw,worldpos_vertex:_w,background_vert:xw,background_frag:Sw,backgroundCube_vert:Mw,backgroundCube_frag:yw,cube_vert:Ew,cube_frag:ww,depth_vert:Tw,depth_frag:Aw,distance_vert:Rw,distance_frag:bw,equirect_vert:Cw,equirect_frag:Pw,linedashed_vert:Lw,linedashed_frag:Dw,meshbasic_vert:Nw,meshbasic_frag:Iw,meshlambert_vert:Uw,meshlambert_frag:Fw,meshmatcap_vert:Ow,meshmatcap_frag:kw,meshnormal_vert:Bw,meshnormal_frag:zw,meshphong_vert:Hw,meshphong_frag:Gw,meshphysical_vert:Vw,meshphysical_frag:Ww,meshtoon_vert:Xw,meshtoon_frag:Yw,points_vert:qw,points_frag:$w,shadow_vert:Kw,shadow_frag:Zw,sprite_vert:Qw,sprite_frag:Jw},Ee={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Oi={basic:{uniforms:wn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:wn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:wn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:wn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:wn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ae(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:wn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:wn([Ee.points,Ee.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:wn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:wn([Ee.common,Ee.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:wn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:wn([Ee.sprite,Ee.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:wn([Ee.common,Ee.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:wn([Ee.lights,Ee.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Oi.physical={uniforms:wn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const Fl={r:0,b:0,g:0},jw=new Mt,sx=new We;sx.set(-1,0,0,0,1,0,0,0,1);function eT(t,e,n,i,r,s){const o=new Ae(0);let a=r===!0?0:1,l,u,f=null,p=0,c=null;function g(d){let S=d.isScene===!0?d.background:null;if(S&&S.isTexture){const M=d.backgroundBlurriness>0;S=e.get(S,M)}return S}function v(d){let S=!1;const M=g(d);M===null?_(o,a):M&&M.isColor&&(_(M,1),S=!0);const y=t.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function E(d,S){const M=g(S);M&&M.isCubeTexture?(u===void 0&&(u=new mt(new xs(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:go(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(y,w,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(jw.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(sx),u.material.toneMapped=it.getTransfer(M.colorSpace)!==dt,(f!==M||p!==M.version||c!==t.toneMapping)&&(u.material.needsUpdate=!0,f=M,p=M.version,c=t.toneMapping),u.layers.enableAll(),d.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new mt(new Pi(2,2),new kn({name:"BackgroundMaterial",uniforms:go(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=it.getTransfer(M.colorSpace)!==dt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||p!==M.version||c!==t.toneMapping)&&(l.material.needsUpdate=!0,f=M,p=M.version,c=t.toneMapping),l.layers.enableAll(),d.unshift(l,l.geometry,l.material,0,0,null))}function _(d,S){d.getRGB(Fl,j_(t)),n.buffers.color.setClear(Fl.r,Fl.g,Fl.b,S,s)}function h(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(d,S=1){o.set(d),a=S,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(d){a=d,_(o,a)},render:v,addToRenderList:E,dispose:h}}function tT(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=c(null);let s=r,o=!1;function a(C,D,N,P,I){let H=!1;const O=p(C,P,N,D);s!==O&&(s=O,u(s.object)),H=g(C,P,N,I),H&&v(C,P,N,I),I!==null&&e.update(I,t.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(C,D,N,P),I!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return t.createVertexArray()}function u(C){return t.bindVertexArray(C)}function f(C){return t.deleteVertexArray(C)}function p(C,D,N,P){const I=P.wireframe===!0;let H=i[D.id];H===void 0&&(H={},i[D.id]=H);const O=C.isInstancedMesh===!0?C.id:0;let z=H[O];z===void 0&&(z={},H[O]=z);let k=z[N.id];k===void 0&&(k={},z[N.id]=k);let W=k[I];return W===void 0&&(W=c(l()),k[I]=W),W}function c(C){const D=[],N=[],P=[];for(let I=0;I<n;I++)D[I]=0,N[I]=0,P[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:P,object:C,attributes:{},index:null}}function g(C,D,N,P){const I=s.attributes,H=D.attributes;let O=0;const z=N.getAttributes();for(const k in z)if(z[k].location>=0){const Z=I[k];let ae=H[k];if(ae===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(ae=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(ae=C.instanceColor)),Z===void 0||Z.attribute!==ae||ae&&Z.data!==ae.data)return!0;O++}return s.attributesNum!==O||s.index!==P}function v(C,D,N,P){const I={},H=D.attributes;let O=0;const z=N.getAttributes();for(const k in z)if(z[k].location>=0){let Z=H[k];Z===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor));const ae={};ae.attribute=Z,Z&&Z.data&&(ae.data=Z.data),I[k]=ae,O++}s.attributes=I,s.attributesNum=O,s.index=P}function E(){const C=s.newAttributes;for(let D=0,N=C.length;D<N;D++)C[D]=0}function _(C){h(C,0)}function h(C,D){const N=s.newAttributes,P=s.enabledAttributes,I=s.attributeDivisors;N[C]=1,P[C]===0&&(t.enableVertexAttribArray(C),P[C]=1),I[C]!==D&&(t.vertexAttribDivisor(C,D),I[C]=D)}function d(){const C=s.newAttributes,D=s.enabledAttributes;for(let N=0,P=D.length;N<P;N++)D[N]!==C[N]&&(t.disableVertexAttribArray(N),D[N]=0)}function S(C,D,N,P,I,H,O){O===!0?t.vertexAttribIPointer(C,D,N,I,H):t.vertexAttribPointer(C,D,N,P,I,H)}function M(C,D,N,P){E();const I=P.attributes,H=N.getAttributes(),O=D.defaultAttributeValues;for(const z in H){const k=H[z];if(k.location>=0){let W=I[z];if(W===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(W=C.instanceColor)),W!==void 0){const Z=W.normalized,ae=W.itemSize,Fe=e.get(W);if(Fe===void 0)continue;const j=Fe.buffer,he=Fe.type,Me=Fe.bytesPerElement,ve=he===t.INT||he===t.UNSIGNED_INT||W.gpuType===fp;if(W.isInterleavedBufferAttribute){const _e=W.data,Oe=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,xt=W.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let ke=0;ke<k.locationSize;ke++)h(k.location+ke,_e.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let ke=0;ke<k.locationSize;ke++)_(k.location+ke);t.bindBuffer(t.ARRAY_BUFFER,j);for(let ke=0;ke<k.locationSize;ke++)S(k.location+ke,ae/k.locationSize,he,Z,Oe*Me,(xt+ae/k.locationSize*ke)*Me,ve)}else{if(W.isInstancedBufferAttribute){for(let _e=0;_e<k.locationSize;_e++)h(k.location+_e,W.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let _e=0;_e<k.locationSize;_e++)_(k.location+_e);t.bindBuffer(t.ARRAY_BUFFER,j);for(let _e=0;_e<k.locationSize;_e++)S(k.location+_e,ae/k.locationSize,he,Z,ae*Me,ae/k.locationSize*_e*Me,ve)}}else if(O!==void 0){const Z=O[z];if(Z!==void 0)switch(Z.length){case 2:t.vertexAttrib2fv(k.location,Z);break;case 3:t.vertexAttrib3fv(k.location,Z);break;case 4:t.vertexAttrib4fv(k.location,Z);break;default:t.vertexAttrib1fv(k.location,Z)}}}}d()}function y(){b();for(const C in i){const D=i[C];for(const N in D){const P=D[N];for(const I in P){const H=P[I];for(const O in H)f(H[O].object),delete H[O];delete P[I]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;const D=i[C.id];for(const N in D){const P=D[N];for(const I in P){const H=P[I];for(const O in H)f(H[O].object),delete H[O];delete P[I]}}delete i[C.id]}function m(C){for(const D in i){const N=i[D];for(const P in N){const I=N[P];if(I[C.id]===void 0)continue;const H=I[C.id];for(const O in H)f(H[O].object),delete H[O];delete I[C.id]}}}function x(C){for(const D in i){const N=i[D],P=C.isInstancedMesh===!0?C.id:0,I=N[P];if(I!==void 0){for(const H in I){const O=I[H];for(const z in O)f(O[z].object),delete O[z];delete I[H]}delete N[P],Object.keys(N).length===0&&delete i[D]}}}function b(){A(),o=!0,s!==r&&(s=r,u(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:b,resetDefaultState:A,dispose:y,releaseStatesOfGeometry:w,releaseStatesOfObject:x,releaseStatesOfProgram:m,initAttributes:E,enableAttribute:_,disableUnusedAttributes:d}}function nT(t,e,n){let i;function r(l){i=l}function s(l,u){t.drawArrays(i,l,u),n.update(u,i,1)}function o(l,u,f){f!==0&&(t.drawArraysInstanced(i,l,u,f),n.update(u,i,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let c=0;for(let g=0;g<f;g++)c+=u[g];n.update(c,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function iT(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const m=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(m){return!(m!==zi&&i.convert(m)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){const x=m===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Zn&&m!==wi&&!x&&i.convert(m)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const f=l(u);f!==u&&(Ve("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);const p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=t.getParameter(t.MAX_TEXTURE_SIZE),_=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),h=t.getParameter(t.MAX_VERTEX_ATTRIBS),d=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),y=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:v,maxTextureSize:E,maxCubemapSize:_,maxAttributes:h,maxVertexUniforms:d,maxVaryings:S,maxFragmentUniforms:M,maxSamples:y,samples:w}}function rT(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new Er,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,c){const g=p.length!==0||c||i!==0||r;return r=c,i=p.length,g},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,c){n=f(p,c,0)},this.setState=function(p,c,g){const v=p.clippingPlanes,E=p.clipIntersection,_=p.clipShadows,h=t.get(p);if(!r||v===null||v.length===0||s&&!_)s?f(null):u();else{const d=s?0:i,S=d*4;let M=h.clippingState||null;l.value=M,M=f(v,c,S,g);for(let y=0;y!==S;++y)M[y]=n[y];h.clippingState=M,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=d}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(p,c,g,v){const E=p!==null?p.length:0;let _=null;if(E!==0){if(_=l.value,v!==!0||_===null){const h=g+E*4,d=c.matrixWorldInverse;a.getNormalMatrix(d),(_===null||_.length<h)&&(_=new Float32Array(h));for(let S=0,M=g;S!==E;++S,M+=4)o.copy(p[S]).applyMatrix4(d,a),o.normal.toArray(_,M),_[M+3]=o.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,_}}class Rp extends Dn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Z_(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xs(5,5,5),s=new kn({name:"CubemapFromEquirect",uniforms:go(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:as});s.uniforms.tEquirect.value=n;const o=new mt(r,s),a=n.minFilter;return n.minFilter===Cr&&(n.minFilter=On),new ad(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const L0=256,sT=3,oT=20,ox=256,ax=16,aT=3,lT=new V,uT=new Ae;class za{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ad(1,10,null),this._boxMesh=new mt(new xs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=lT}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);const p=l.autoClear,c=l.autoClearColor,g=l.autoClearDepth,v=l.autoClearStencil,E=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,E===null&&(e.background=l.getClearColor(uT));const _=new ad(i,r,f);return _.position.copy(a),_.update(l,e),l.autoClear=p,l.autoClearColor=c,l.autoClearDepth=g,l.autoClearStencil=v,e.background=E,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=I0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=N0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(L0,Ny(e))}_fromTexture(e,n){e.mapping===fo||e.mapping===Ia?this._setSize(e.image.length===0?L0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=D0(e,!1,!1),i=Math.log2(e)-sT;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=D0(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===fo||e.mapping===Ia?(this._cubemapMaterial===null&&(this._cubemapMaterial=I0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=N0()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=cT(),this._integrationMaterial=fT());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/ax);for(let o=0;o<=i;o++){const a=za.lodToRoughness(o,i);if(o>i-aT)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(ox*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=hT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function D0(t,e,n){return new Rp(t,{minFilter:Cr,generateMipmaps:e,type:Ln,colorSpace:zu,depthBuffer:n})}function $a(t,e,n){return new kn({name:t,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:n,side:Pn,blending:as,depthTest:!1,depthWrite:!1})}function cT(){return $a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ox}u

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
	`)}function fT(){return $a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ax}},`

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
	`)}function hT(){return $a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${oT}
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
	`)}function N0(){return $a("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function I0(){return $a("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function dT(t){let e=new WeakMap,n=new WeakMap,i=null;function r(c,g=!1){return c==null?null:g?o(c):s(c)}function s(c){if(c&&c.isTexture){const g=c.mapping;if(g===Wc||g===Xc)if(e.has(c)){const v=e.get(c).texture;return a(v,c.mapping)}else{const v=c.image;if(v&&v.height>0){const E=new Rp(v.height);return E.fromEquirectangularTexture(t,c),e.set(c,E),c.addEventListener("dispose",u),a(E.texture,c.mapping)}else return null}}return c}function o(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){const g=c.mapping,v=g===Wc||g===Xc,E=g===fo||g===Ia;if(v||E){let _=n.get(c);const h=_!==void 0?_.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==h)return i===null&&(i=new za(t)),_=v?i.fromEquirectangular(c,_):i.fromCubemap(c,_),_.texture.pmremVersion=c.pmremVersion,n.set(c,_),_.texture;if(_!==void 0)return _.texture;{const d=c.image;return v&&d&&d.height>0||E&&d&&l(d)?(i===null&&(i=new za(t)),_=v?i.fromEquirectangular(c):i.fromCubemap(c),_.texture.pmremVersion=c.pmremVersion,n.set(c,_),c.addEventListener("dispose",f),_.texture):null}}}return c}function a(c,g){return g===Wc?c.mapping=fo:g===Xc&&(c.mapping=Ia),c}function l(c){let g=0;const v=6;for(let E=0;E<v;E++)c[E]!==void 0&&g++;return g===v}function u(c){const g=c.target;g.removeEventListener("dispose",u);const v=e.get(g);v!==void 0&&(e.delete(g),v.dispose())}function f(c){const g=c.target;g.removeEventListener("dispose",f);const v=n.get(g);v!==void 0&&(n.delete(g),v.dispose())}function p(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function pT(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&fu("WebGLRenderer: "+i+" extension not supported."),r}}}function mT(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(v=>delete r[v]);function a(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(const _ in v.attributes)e.remove(v.attributes[_]);v.removeEventListener("dispose",a),delete r[v.id],o.unregister(v);const E=s.get(v);E&&(e.remove(E),s.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function u(v,E){return r[E.id]!==void 0||(E.addEventListener("dispose",a),r[E.id]=new WeakRef(E),o.register(E,E.id,E),n.memory.geometries++),E}function f(v){const E=v.attributes;for(const _ in E)e.update(E[_],t.ARRAY_BUFFER)}function p(v){const E=v.index,_=v.attributes.position;let h=0;if(_===void 0)return;const d=E!==null?E.array.length:_.array.length/3-1,S=_.count>=65535?Y_:X_,M=new S(Math.ceil(d/3)*6,1),y=M.array;if(E!==null){const m=E.array;h=E.version;for(let x=0,b=0;x<d;x+=3){const A=m[x+0],C=m[x+1],D=m[x+2];y[b++]=A,y[b++]=C,y[b++]=C,y[b++]=D,y[b++]=D,y[b++]=A}}else{h=_.version;for(let m=0,x=0;m<d;m+=3){const b=m+0,A=m+1,C=m+2;y[x++]=b,y[x++]=A,y[x++]=A,y[x++]=C,y[x++]=C,y[x++]=b}}M.version=h;const w=s.get(v);w&&e.remove(w),s.set(v,M)}function c(v){const E=s.get(v);if(E){const _=v.index;_!==null&&E.version<_.version&&p(v)}else p(v);return s.get(v)}function g(){for(const v in r){const E=r[v].deref();E!==void 0&&l(E)}}return{get:u,update:f,getWireframeAttribute:c,dispose:g}}function gT(t,e,n){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,c){t.drawElements(i,c,s,p*o),n.update(c,i,1)}function u(p,c,g){g!==0&&(t.drawElementsInstanced(i,c,s,p*o,g),n.update(c,i,g))}function f(p,c,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,s,p,0,g);let E=0;for(let _=0;_<g;_++)E+=c[_];n.update(E,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function vT(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:ft("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function _T(t,e,n){const i=new WeakMap,r=new Ot;function s(o,a,l){const u=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=f!==void 0?f.length:0;let c=i.get(a);if(c===void 0||c.count!==p){let A=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",A)};var g=A;c!==void 0&&c.texture.dispose();const v=a.morphAttributes.position!==void 0,E=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let M=0;v===!0&&(M=1),E===!0&&(M=2),_===!0&&(M=3);let y=a.attributes.position.count*M,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const m=new Float32Array(y*w*4*p),x=new G_(m,y,w,p);x.type=wi,x.needsUpdate=!0;const b=M*4;for(let C=0;C<p;C++){const D=h[C],N=d[C],P=S[C],I=y*w*4*C;for(let H=0;H<D.count;H++){const O=H*b;v===!0&&(r.fromBufferAttribute(D,H),m[I+O+0]=r.x,m[I+O+1]=r.y,m[I+O+2]=r.z,m[I+O+3]=0),E===!0&&(r.fromBufferAttribute(N,H),m[I+O+4]=r.x,m[I+O+5]=r.y,m[I+O+6]=r.z,m[I+O+7]=0),_===!0&&(r.fromBufferAttribute(P,H),m[I+O+8]=r.x,m[I+O+9]=r.y,m[I+O+10]=r.z,m[I+O+11]=P.itemSize===4?r.w:1)}}c={count:p,texture:x,size:new Ue(y,w)},i.set(a,c),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let v=0;for(let _=0;_<u.length;_++)v+=u[_];const E=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(t,"morphTargetBaseInfluence",E),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",c.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",c.size)}return{update:s}}function xT(t,e,n,i,r){let s=new WeakMap;function o(u){const f=r.render.frame,p=u.geometry,c=e.get(u,p);if(s.get(c)!==f&&(e.update(c),s.set(c,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==f&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,f))),u.isSkinnedMesh){const g=u.skeleton;s.get(g)!==f&&(g.update(),s.set(g,f))}return c}function a(){s=new WeakMap}function l(u){const f=u.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:o,dispose:a}}const ST={[sp]:"LINEAR_TONE_MAPPING",[op]:"REINHARD_TONE_MAPPING",[ap]:"CINEON_TONE_MAPPING",[cc]:"ACES_FILMIC_TONE_MAPPING",[up]:"AGX_TONE_MAPPING",[cp]:"NEUTRAL_TONE_MAPPING",[lp]:"CUSTOM_TONE_MAPPING"};function MT(t,e,n,i,r,s){const o=new Dn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const f=new rn;f.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new _t([0,2,0,0,2,0],2));const p=new ex({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new mt(f,p),g=new Ap(-1,1,1,-1,0,1);let v=null,E=null,_=!1,h,d=null,S=[],M=!1;this.setSize=function(y,w){o.setSize(y,w),a!==null&&a.setSize(y,w),l!==null&&l.setSize(y,w);for(let m=0;m<S.length;m++){const x=S[m];x.setSize&&x.setSize(y,w)}},this.setEffects=function(y){S=y,M=S.length>0&&S[0].isRenderPass===!0;const w=o.width,m=o.height;S.length>0&&a===null&&(a=new Dn(w,m,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(w,m,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));const x=r===!0&&S.some(b=>b.needsDepthTexture===!0);x!==(o.depthTexture!==null)&&(x===!0&&u===null&&(u=new mo(w,m),s===!0&&(u.format=Pr,u.type=ho)),o.dispose(),o.depthTexture=x?u:null,o.resolveDepthBuffer=x,o.storeMultisampledDepthBuffer=x);for(let b=0;b<S.length;b++){const A=S[b];A.setSize&&A.setSize(w,m),x&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(u)}},this.begin=function(y,w){if(_||y.toneMapping===sr&&S.length===0)return!1;if(d=w,w!==null){const m=w.width,x=w.height;(o.width!==m||o.height!==x)&&this.setSize(m,x)}return M===!1&&y.setRenderTarget(o),h=y.toneMapping,y.toneMapping=sr,!0},this.hasRenderPass=function(){return M},this.end=function(y,w){y.toneMapping=h,_=!0;let m=o,x=a;for(let b=0;b<S.length;b++){const A=S[b];A.enabled!==!1&&(A.render(y,x,m,w),A.needsSwap!==!1&&(m=x,x=x===a?l:a))}if(v!==y.outputColorSpace||E!==y.toneMapping){v=y.outputColorSpace,E=y.toneMapping,p.defines={},it.getTransfer(v)===dt&&(p.defines.SRGB_TRANSFER="");const b=ST[E];b&&(p.defines[b]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=m.texture,y.setRenderTarget(d),y.render(c,g),d=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f.dispose(),p.dispose()}}const lx=new xn,ux=new mo(1,1),cx=new Q_(1),fx=new G_,hx=new Hy,dx=new Z_,U0=[],F0=[],O0=new Float32Array(16),k0=new Float32Array(9),B0=new Float32Array(4);function wo(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=U0[r];if(s===void 0&&(s=new Float32Array(r),U0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Qt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Jt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function mc(t,e){let n=F0[e];n===void 0&&(n=new Int32Array(e),F0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function yT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function ET(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2fv(this.addr,e),Jt(n,e)}}function wT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Qt(n,e))return;t.uniform3fv(this.addr,e),Jt(n,e)}}function TT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4fv(this.addr,e),Jt(n,e)}}function AT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Jt(n,e)}else{if(Qt(n,i))return;B0.set(i),t.uniformMatrix2fv(this.addr,!1,B0),Jt(n,i)}}function RT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Jt(n,e)}else{if(Qt(n,i))return;k0.set(i),t.uniformMatrix3fv(this.addr,!1,k0),Jt(n,i)}}function bT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Jt(n,e)}else{if(Qt(n,i))return;O0.set(i),t.uniformMatrix4fv(this.addr,!1,O0),Jt(n,i)}}function CT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function PT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2iv(this.addr,e),Jt(n,e)}}function LT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qt(n,e))return;t.uniform3iv(this.addr,e),Jt(n,e)}}function DT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4iv(this.addr,e),Jt(n,e)}}function NT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function IT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2uiv(this.addr,e),Jt(n,e)}}function UT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qt(n,e))return;t.uniform3uiv(this.addr,e),Jt(n,e)}}function FT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4uiv(this.addr,e),Jt(n,e)}}function gc(t){return t.version===0&&(t.compareFunction=z_,t.needsUpdate=!0),t}function OT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=gc(ux):s=lx,n.setTexture2D(e||s,r)}function kT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||hx,r)}function BT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=gc(cx):s=dx,n.setTextureCube(e||s,r)}function zT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||fx,r)}function HT(t){switch(t){case 5126:return yT;case 35664:return ET;case 35665:return wT;case 35666:return TT;case 35674:return AT;case 35675:return RT;case 35676:return bT;case 5124:case 35670:return CT;case 35667:case 35671:return PT;case 35668:case 35672:return LT;case 35669:case 35673:return DT;case 5125:return NT;case 36294:return IT;case 36295:return UT;case 36296:return FT;case 35678:case 36198:case 36298:case 36306:case 35682:return OT;case 35679:case 36299:case 36307:return kT;case 35680:case 36300:case 36308:case 36293:return BT;case 36289:case 36303:case 36311:case 36292:return zT}}function GT(t,e){t.uniform1fv(this.addr,e)}function VT(t,e){const n=wo(e,this.size,2);t.uniform2fv(this.addr,n)}function WT(t,e){const n=wo(e,this.size,3);t.uniform3fv(this.addr,n)}function XT(t,e){const n=wo(e,this.size,4);t.uniform4fv(this.addr,n)}function YT(t,e){const n=wo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function qT(t,e){const n=wo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function $T(t,e){const n=wo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function KT(t,e){t.uniform1iv(this.addr,e)}function ZT(t,e){t.uniform2iv(this.addr,e)}function QT(t,e){t.uniform3iv(this.addr,e)}function JT(t,e){t.uniform4iv(this.addr,e)}function jT(t,e){t.uniform1uiv(this.addr,e)}function eA(t,e){t.uniform2uiv(this.addr,e)}function tA(t,e){t.uniform3uiv(this.addr,e)}function nA(t,e){t.uniform4uiv(this.addr,e)}function iA(t,e,n){const i=this.cache,r=e.length,s=mc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=gc(ux):o=lx;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function rA(t,e,n){const i=this.cache,r=e.length,s=mc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||hx,s[o])}function sA(t,e,n){const i=this.cache,r=e.length,s=mc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=gc(cx):o=dx;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function oA(t,e,n){const i=this.cache,r=e.length,s=mc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||fx,s[o])}function aA(t){switch(t){case 5126:return GT;case 35664:return VT;case 35665:return WT;case 35666:return XT;case 35674:return YT;case 35675:return qT;case 35676:return $T;case 5124:case 35670:return KT;case 35667:case 35671:return ZT;case 35668:case 35672:return QT;case 35669:case 35673:return JT;case 5125:return jT;case 36294:return eA;case 36295:return tA;case 36296:return nA;case 35678:case 36198:case 36298:case 36306:case 35682:return iA;case 35679:case 36299:case 36307:return rA;case 35680:case 36300:case 36308:case 36293:return sA;case 36289:case 36303:case 36311:case 36292:return oA}}class lA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=HT(n.type)}}class uA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=aA(n.type)}}class cA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const _f=/(\w+)(\])?(\[|\.)?/g;function z0(t,e){t.seq.push(e),t.map[e.id]=e}function fA(t,e,n){const i=t.name,r=i.length;for(_f.lastIndex=0;;){const s=_f.exec(i),o=_f.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){z0(n,u===void 0?new lA(a,t,e):new uA(a,t,e));break}else{let p=n.map[a];p===void 0&&(p=new cA(a),z0(n,p)),n=p}}}class hu{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);fA(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function H0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const hA=37297;let dA=0;function pA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const G0=new We;function mA(t){it._getMatrix(G0,it.workingColorSpace,t);const e=`mat3( ${G0.elements.map(n=>n.toFixed(4))} )`;switch(it.getTransfer(t)){case Hu:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function V0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+pA(t.getShaderSource(e),a)}else return s}function gA(t,e){const n=mA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const vA={[sp]:"Linear",[op]:"Reinhard",[ap]:"Cineon",[cc]:"ACESFilmic",[up]:"AgX",[cp]:"Neutral",[lp]:"Custom"};function _A(t,e){const n=vA[e];return n===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Ol=new V;function xA(){it.getLuminanceCoefficients(Ol);const t=Ol.x.toFixed(4),e=Ol.y.toFixed(4),n=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function SA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jo).join(`
`)}function MA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function yA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Jo(t){return t!==""}function W0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function X0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const EA=/^[ \t]*#include +<([\w\d./]+)>/gm;function ld(t){return t.replace(EA,wA)}function wA(t,e){const n=Ke[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ld(n)}const TA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Y0(t){return t.replace(TA,AA)}function AA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function q0(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const RA={[ou]:"SHADOWMAP_TYPE_PCF",[Qo]:"SHADOWMAP_TYPE_VSM"};function bA(t){return RA[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const CA={[Ia]:"ENVMAP_MODE_REFRACTION"};function PA(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":CA[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const LA={[uc]:"ENVMAP_BLENDING_MULTIPLY",[gy]:"ENVMAP_BLENDING_MIX",[vy]:"ENVMAP_BLENDING_ADD"};function DA(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":LA[t.combine]||"ENVMAP_BLENDING_NONE"}function NA(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=bA(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=PA(n),p=DA(n),c=SA(n),g=MA(s),v=r.createProgram();let E,_,h=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(E=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Jo).join(`
`),E.length>0&&(E+=`
`),_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Jo).join(`
`),_.length>0&&(_+=`
`)):(E=[q0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jo).join(`
`),_=[q0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==sr?"#define TONE_MAPPING":"",n.toneMapping!==sr?Ke.tonemapping_pars_fragment:"",n.toneMapping!==sr?_A("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,gA("linearToOutputTexel",n.outputColorSpace),xA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Jo).join(`
`)),o=ld(o),o=W0(o,n),o=X0(o,n),a=ld(a),a=W0(a,n),a=X0(a,n),o=Y0(o),a=Y0(a),n.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,E=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,_=["#define varying in",n.glslVersion===t0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===t0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const d=h+E+o,S=h+_+a,M=H0(r,r.VERTEX_SHADER,d),y=H0(r,r.FRAGMENT_SHADER,S);r.attachShader(v,M),r.attachShader(v,y),n.index0AttributeName!==void 0?r.bindAttribLocation(v,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function w(A){if(t.debug.checkShaderErrors){const C=r.getProgramInfoLog(v)||"",D=r.getShaderInfoLog(M)||"",N=r.getShaderInfoLog(y)||"",P=C.trim(),I=D.trim(),H=N.trim();let O=!0,z=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(O=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,v,M,y);else{const k=V0(r,M,"vertex"),W=V0(r,y,"fragment");ft("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+k+`
`+W)}else P!==""?Ve("WebGLProgram: Program Info Log:",P):(I===""||H==="")&&(z=!1);z&&(A.diagnostics={runnable:O,programLog:P,vertexShader:{log:I,prefix:E},fragmentShader:{log:H,prefix:_}})}r.deleteShader(M),r.deleteShader(y),m=new hu(r,v),x=yA(r,v)}let m;this.getUniforms=function(){return m===void 0&&w(this),m};let x;this.getAttributes=function(){return x===void 0&&w(this),x};let b=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(v,hA)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=dA++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=y,this}let IA=0;class UA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new FA(e),n.set(e,i)),i}}class FA{constructor(e){this.id=IA++,this.code=e,this.usedTimes=0}}function OA(t){return t===ms||t===ku||t===Bu}function kA(t,e,n,i,r,s){const o=new V_,a=new UA,l=new Set,u=[],f=new Map,p=i.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}function v(m,x,b,A,C,D){const N=A.fog,P=C.geometry,I=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?A.environment:null,H=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,O=e.get(m.envMap||I,H),z=c[m.type];let k=i.precision;m.precision!==null&&(k=i.getMaxPrecision(m.precision),k!==m.precision&&Ve("WebGLProgram.getParameters:",m.precision,"not supported, using",k,"instead."));const W=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Z=W!==void 0?W.length:0;let ae=0;P.morphAttributes.position!==void 0&&(ae=1),P.morphAttributes.normal!==void 0&&(ae=2),P.morphAttributes.color!==void 0&&(ae=3);let Fe,j,he,Me;if(z){const ce=Oi[z];Fe=ce.vertexShader,j=ce.fragmentShader}else{Fe=m.vertexShader,j=m.fragmentShader;const ce=a.getVertexShaderStage(m),$e=a.getFragmentShaderStage(m);a.update(m,ce,$e),he=ce.id,Me=$e.id}const ve=t.getRenderTarget(),_e=t.state.buffers.depth.getReversed(),Oe=C.isInstancedMesh===!0,xt=C.isBatchedMesh===!0,ke=!!m.map,Ze=!!m.matcap,Ye=!!O,ze=Ye&&O.isPMREMTexture===!0,lt=!!m.aoMap,Tt=!!m.lightMap,qe=!!m.bumpMap&&m.wireframe===!1,ht=!!m.normalMap,we=!!m.displacementMap,Re=!!m.emissiveMap,Ge=!!m.metalnessMap,Be=!!m.roughnessMap,Qe=m.anisotropy>0,G=m.clearcoat>0,At=m.diffuseRoughness>0,Je=m.dispersion>0,pt=m.retroreflectivity>0,ge=m.iridescence>0,ut=m.sheen>0,be=m.transmission>0,He=Qe&&!!m.anisotropyMap,L=G&&!!m.clearcoatMap,T=G&&!!m.clearcoatNormalMap,Y=G&&!!m.clearcoatRoughnessMap,se=At&&!!m.diffuseRoughnessMap,ie=ge&&!!m.iridescenceMap,de=ge&&!!m.iridescenceThicknessMap,pe=ut&&!!m.sheenColorMap,ee=ut&&!!m.sheenRoughnessMap,ne=!!m.specularMap,ue=!!m.specularColorMap,U=!!m.specularIntensityMap,te=be&&!!m.transmissionMap,J=be&&!!m.thicknessMap,me=!!m.gradientMap,fe=!!m.alphaMap,F=m.alphaTest>0,K=!!m.alphaHash,re=!!m.extensions;let X=sr;m.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(X=t.toneMapping);const oe=ze?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Pe={shaderID:z,shaderType:m.type,shaderName:m.name,vertexShader:Fe,fragmentShader:j,defines:m.defines,customVertexShaderID:he,customFragmentShaderID:Me,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:k,batching:xt,batchingColor:xt&&C._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&C.instanceColor!==null,instancingMorph:Oe&&C.morphTexture!==null,outputColorSpace:ve===null?t.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ke,matcap:Ze,envMap:Ye,envMapMode:Ye&&O.mapping,envMapPMREM:ze,envMapMaxLod:ze?oe.length-1:null,envMapSize:ze?oe[0].width:null,aoMap:lt,lightMap:Tt,bumpMap:qe,normalMap:ht,displacementMap:we,emissiveMap:Re,normalMapObjectSpace:ht&&m.normalMapType===Sy,normalMapTangentSpace:ht&&m.normalMapType===po,packedNormalMap:ht&&m.normalMapType===po&&OA(m.normalMap.format),metalnessMap:Ge,roughnessMap:Be,anisotropy:Qe,anisotropyMap:He,clearcoat:G,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:At,diffuseRoughnessMap:se,dispersion:Je,retroreflection:pt,iridescence:ge,iridescenceMap:ie,iridescenceThicknessMap:de,sheen:ut,sheenColorMap:pe,sheenRoughnessMap:ee,specularMap:ne,specularColorMap:ue,specularIntensityMap:U,transmission:be,transmissionMap:te,thicknessMap:J,gradientMap:me,opaque:m.transparent===!1&&m.blending===ha&&m.alphaToCoverage===!1,alphaMap:fe,alphaTest:F,alphaHash:K,combine:m.combine,mapUv:ke&&g(m.map.channel),aoMapUv:lt&&g(m.aoMap.channel),lightMapUv:Tt&&g(m.lightMap.channel),bumpMapUv:qe&&g(m.bumpMap.channel),normalMapUv:ht&&g(m.normalMap.channel),displacementMapUv:we&&g(m.displacementMap.channel),emissiveMapUv:Re&&g(m.emissiveMap.channel),metalnessMapUv:Ge&&g(m.metalnessMap.channel),roughnessMapUv:Be&&g(m.roughnessMap.channel),anisotropyMapUv:He&&g(m.anisotropyMap.channel),clearcoatMapUv:L&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:T&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&g(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&g(m.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:de&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:ee&&g(m.sheenRoughnessMap.channel),specularMapUv:ne&&g(m.specularMap.channel),specularColorMapUv:ue&&g(m.specularColorMap.channel),specularIntensityMapUv:U&&g(m.specularIntensityMap.channel),transmissionMapUv:te&&g(m.transmissionMap.channel),thicknessMapUv:J&&g(m.thicknessMap.channel),alphaMapUv:fe&&g(m.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ht||Qe),vertexNormals:!!P.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(ke||fe),fog:!!N,useFog:m.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||P.attributes.normal===void 0&&ht===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:_e,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ae,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:D.filter(ce=>ce.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:t.shadowMap.enabled&&b.length>0,shadowMapType:t.shadowMap.type,toneMapping:X,decodeVideoTexture:ke&&m.map.isVideoTexture===!0&&it.getTransfer(m.map.colorSpace)===dt,decodeVideoTextureEmissive:Re&&m.emissiveMap.isVideoTexture===!0&&it.getTransfer(m.emissiveMap.colorSpace)===dt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Bi,flipSided:m.side===Pn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:re&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&m.extensions.multiDraw===!0||xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function E(m){const x=[];if(m.shaderID?x.push(m.shaderID):(x.push(m.customVertexShaderID),x.push(m.customFragmentShaderID)),m.defines!==void 0)for(const b in m.defines)x.push(b),x.push(m.defines[b]);return m.isRawShaderMaterial===!1&&(_(x,m),h(x,m),x.push(t.outputColorSpace)),x.push(m.customProgramCacheKey),x.join()}function _(m,x){m.push(x.precision),m.push(x.outputColorSpace),m.push(x.envMapMode),m.push(x.envMapPMREM),m.push(x.envMapMaxLod),m.push(x.envMapSize),m.push(x.mapUv),m.push(x.alphaMapUv),m.push(x.lightMapUv),m.push(x.aoMapUv),m.push(x.bumpMapUv),m.push(x.normalMapUv),m.push(x.displacementMapUv),m.push(x.emissiveMapUv),m.push(x.metalnessMapUv),m.push(x.roughnessMapUv),m.push(x.anisotropyMapUv),m.push(x.clearcoatMapUv),m.push(x.clearcoatNormalMapUv),m.push(x.clearcoatRoughnessMapUv),m.push(x.diffuseRoughnessMapUv),m.push(x.iridescenceMapUv),m.push(x.iridescenceThicknessMapUv),m.push(x.sheenColorMapUv),m.push(x.sheenRoughnessMapUv),m.push(x.specularMapUv),m.push(x.specularColorMapUv),m.push(x.specularIntensityMapUv),m.push(x.transmissionMapUv),m.push(x.thicknessMapUv),m.push(x.combine),m.push(x.fogExp2),m.push(x.sizeAttenuation),m.push(x.morphTargetsCount),m.push(x.numSunLights),m.push(x.numDirLights),m.push(x.numPointLights),m.push(x.numSpotLights),m.push(x.numSpotLightMaps),m.push(x.numHemiLights),m.push(x.numRectAreaLights),m.push(x.numSunLightShadows),m.push(x.numDirLightShadows),m.push(x.numPointLightShadows),m.push(x.numSpotLightShadows),m.push(x.numSpotLightShadowsWithMaps),m.push(x.numLightProbes),m.push(x.numLightProbeGrids),m.push(x.shadowMapType),m.push(x.toneMapping),m.push(x.numClippingPlanes),m.push(x.numClipIntersection),m.push(x.depthPacking)}function h(m,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.retroreflection&&o.enable(24),x.diffuseRoughness&&o.enable(25),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),x.packedNormalMap&&o.enable(22),x.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),x.numLightProbeGrids>0&&o.enable(22),x.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function d(m){const x=c[m.type];let b;if(x){const A=Oi[x];b=Ba.clone(A.uniforms)}else b=m.uniforms;return b}function S(m,x){let b=f.get(x);return b!==void 0?++b.usedTimes:(b=new NA(t,x,m,r),u.push(b),f.set(x,b)),b}function M(m){if(--m.usedTimes===0){const x=u.indexOf(m);u[x]=u[u.length-1],u.pop(),f.delete(m.cacheKey),m.destroy()}}function y(m){a.remove(m)}function w(){a.dispose()}return{getParameters:v,getProgramCacheKey:E,getUniforms:d,acquireProgram:S,releaseProgram:M,releaseShaderCache:y,programs:u,dispose:w}}function BA(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function zA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function $0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function K0(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(c){let g=0;return c.isInstancedMesh&&(g+=2),c.isSkinnedMesh&&(g+=1),g}function a(c,g,v,E,_,h){let d=t[e];return d===void 0?(d={id:c.id,object:c,geometry:g,material:v,materialVariant:o(c),groupOrder:E,renderOrder:c.renderOrder,z:_,group:h},t[e]=d):(d.id=c.id,d.object=c,d.geometry=g,d.material=v,d.materialVariant=o(c),d.groupOrder=E,d.renderOrder=c.renderOrder,d.z=_,d.group=h),e++,d}function l(c,g,v,E,_,h,d){d.reversedDepth===!0&&(_=-_);const S=a(c,g,v,E,_,h);v.transmission>0?i.push(S):v.transparent===!0?r.push(S):n.push(S)}function u(c,g,v,E,_,h){const d=a(c,g,v,E,_,h);v.transmission>0?i.unshift(d):v.transparent===!0?r.unshift(d):n.unshift(d)}function f(c,g){n.length>1&&n.sort(c||zA),i.length>1&&i.sort(g||$0),r.length>1&&r.sort(g||$0)}function p(){for(let c=e,g=t.length;c<g;c++){const v=t[c];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:p,sort:f}}function HA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new K0,t.set(i,[o])):r>=s.length?(o=new K0,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function GA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new V,color:new Ae};break;case"SpotLight":n={position:new V,direction:new V,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new V,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":n={direction:new V,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":n={color:new Ae,position:new V,halfWidth:new V,halfHeight:new V};break}return t[e.id]=n,n}}}function VA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let WA=0;function XA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function YA(t){const e=new GA,n=VA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new V);const r=new V,s=new Mt,o=new Mt;function a(u){let f=0,p=0,c=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let g=0,v=0,E=0,_=0,h=0,d=0,S=0,M=0,y=0,w=0,m=0,x=0,b=0,A=0;u.sort(XA);for(let D=0,N=u.length;D<N;D++){const P=u[D],I=P.color,H=P.intensity,O=P.distance;let z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ms?z=P.shadow.map.texture:z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)f+=I.r*H,p+=I.g*H,c+=I.b*H;else if(P.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(P.sh.coefficients[k],H);A++}else if(P.isSunLight){const k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const W=P.shadow,Z=n.get(P);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[v]=Z,i.sunShadowMap[v]=z;const ae=W.getViewportCount();for(let Fe=0;Fe<ae;Fe++)i.sunShadowMatrix[E+Fe]=W.getMatrix(Fe),i.sunShadowCascade[E+Fe]=W._cascadeData[Fe];E+=ae,v++}i.sun[g]=k,g++}else if(P.isDirectionalLight){const k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const W=P.shadow,Z=n.get(P);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,i.directionalShadow[_]=Z,i.directionalShadowMap[_]=z,i.directionalShadowMatrix[_]=P.shadow.matrix,y++}i.directional[_]=k,_++}else if(P.isSpotLight){const k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(I).multiplyScalar(H),k.distance=O,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,i.spot[d]=k;const W=P.shadow;if(P.map&&(i.spotLightMap[x]=P.map,x++,W.updateMatrices(P),P.castShadow&&b++),i.spotLightMatrix[d]=W.matrix,P.castShadow){const Z=n.get(P);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,i.spotShadow[d]=Z,i.spotShadowMap[d]=z,m++}d++}else if(P.isRectAreaLight){const k=e.get(P);k.color.copy(I).multiplyScalar(H),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),i.rectArea[S]=k,S++}else if(P.isPointLight){const k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){const W=P.shadow,Z=n.get(P);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,Z.shadowCameraNear=W.camera.near,Z.shadowCameraFar=W.camera.far,i.pointShadow[h]=Z,i.pointShadowMap[h]=z,i.pointShadowMatrix[h]=P.shadow.matrix,w++}i.point[h]=k,h++}else if(P.isHemisphereLight){const k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(H),k.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[M]=k,M++}}S>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=c;const C=i.hash;(C.sunLength!==g||C.directionalLength!==_||C.pointLength!==h||C.spotLength!==d||C.rectAreaLength!==S||C.hemiLength!==M||C.numSunShadows!==v||C.numDirectionalShadows!==y||C.numPointShadows!==w||C.numSpotShadows!==m||C.numSpotMaps!==x||C.numLightProbes!==A)&&(i.sun.length=g,i.directional.length=_,i.spot.length=d,i.rectArea.length=S,i.point.length=h,i.hemi.length=M,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=E,i.sunShadowCascade.length=E,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+x-b,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=A,C.sunLength=g,C.directionalLength=_,C.pointLength=h,C.spotLength=d,C.rectAreaLength=S,C.hemiLength=M,C.numSunShadows=v,C.numDirectionalShadows=y,C.numPointShadows=w,C.numSpotShadows=m,C.numSpotMaps=x,C.numLightProbes=A,i.version=WA++)}function l(u,f){let p=0,c=0,g=0,v=0,E=0,_=0;const h=f.matrixWorldInverse;for(let d=0,S=u.length;d<S;d++){const M=u[d];if(M.isSunLight){const y=i.sun[p];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(h),p++}else if(M.isDirectionalLight){const y=i.directional[c];y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(h),c++}else if(M.isSpotLight){const y=i.spot[v];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(h),y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(h),v++}else if(M.isRectAreaLight){const y=i.rectArea[E];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(h),o.identity(),s.copy(M.matrixWorld),s.premultiply(h),o.extractRotation(s),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),E++}else if(M.isPointLight){const y=i.point[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(h),g++}else if(M.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(h),_++}}}return{setup:a,setupView:l,state:i}}function Z0(t){const e=new YA(t),n=[],i=[],r=[];function s(p){f.camera=p,n.length=0,i.length=0,r.length=0}function o(p){p.isLightProbeGrid?r.push(p):n.push(p)}function a(p){i.push(p)}function l(){e.setup(n),r.sort((p,c)=>p.priority-c.priority||p.id-c.id)}function u(p){e.setupView(n,p)}const f={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function qA(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Z0(t),e.set(r,[a])):s>=o.length?(a=new Z0(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const $A=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,KA=`uniform sampler2D shadow_pass;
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
}`,ZA=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],QA=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Q0=new Mt,Go=new V,xf=new V;function JA(t,e,n){let i=new ka;const r=new Ue,s=new Ue,o=new Ot,a=new c1,l=new f1,u={},f=n.maxTextureSize,p={[ds]:Pn,[Pn]:ds,[Bi]:Bi},c=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:$A,fragmentShader:KA}),g=c.clone();g.defines.HORIZONTAL_PASS=1;const v=new rn;v.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new mt(v,c),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ou;let h=this.type;this.render=function(w,m,x){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||w.length===0)return;this.type===b_&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ou);const b=t.getRenderTarget(),A=t.getActiveCubeFace(),C=t.getActiveMipmapLevel(),D=t.state;D.setBlending(as),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const N=h!==this.type;N&&m.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(I=>I.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,I=w.length;P<I;P++){const H=w[P],O=H.shadow;if(O===void 0){Ve("WebGLShadowMap:",H,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);const z=O.getFrameExtents();r.multiply(z),s.copy(O.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/z.x),r.x=s.x*z.x,O.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/z.y),r.y=s.y*z.y,O.mapSize.y=s.y));const k=t.state.buffers.depth.getReversed();if(O.camera._reversedDepth=k,O.map===null||N===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Qo){if(H.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Dn(r.x,r.y,{format:ms,type:Ln,minFilter:On,magFilter:On,generateMipmaps:!1}),O.map.texture.name=H.name+".shadowMap",O.map.depthTexture=new mo(r.x,r.y,wi),O.map.depthTexture.name=H.name+".shadowMapDepth",O.map.depthTexture.format=Hr,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=an,O.map.depthTexture.magFilter=an}else H.isPointLight?(O.map=new Rp(r.x),O.map.depthTexture=new Q_(r.x,Wi)):(O.map=new Dn(r.x,r.y),O.map.depthTexture=new mo(r.x,r.y,Wi)),O.map.depthTexture.name=H.name+".shadowMap",O.map.depthTexture.format=Hr,this.type===ou?(O.map.depthTexture.compareFunction=k?B_:k_,O.map.depthTexture.minFilter=On,O.map.depthTexture.magFilter=On):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=an,O.map.depthTexture.magFilter=an);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);const W=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();H.isPointLight!==!0&&O.updateMatrices(H,x);const Z=O.camera.layers.mask&4294967294?O.camera.layers:x.layers;for(let ae=0;ae<W;ae++){const Fe=O.getCamera(ae);if(H.isPointLight){const j=O.camera,he=O.matrix,Me=H.distance||j.far;Me!==j.far&&(j.far=Me,j.updateProjectionMatrix()),Go.setFromMatrixPosition(H.matrixWorld),j.position.copy(Go),xf.copy(j.position),xf.add(ZA[ae]),j.up.copy(QA[ae]),j.lookAt(xf),j.updateMatrixWorld(),he.makeTranslation(-Go.x,-Go.y,-Go.z),Q0.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Q0,j.coordinateSystem,j.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)t.setRenderTarget(O.map,ae),t.clear();else{ae===0&&(t.setRenderTarget(O.map),t.clear());const j=O.getViewport(ae);o.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),D.viewport(o)}i=O.getFrustum(ae),M(m,x,Fe,H,Z,this.type)}O.isPointLightShadow!==!0&&this.type===Qo&&d(O,x),O.needsUpdate=!1}h=this.type,_.needsUpdate=!1,t.setRenderTarget(b,A,C)};function d(w,m){const x=e.update(E);c.defines.VSM_SAMPLES!==w.blurSamples&&(c.defines.VSM_SAMPLES=w.blurSamples,g.defines.VSM_SAMPLES=w.blurSamples,c.needsUpdate=!0,g.needsUpdate=!0),w.mapPass===null?w.mapPass=new Dn(r.x,r.y,{format:ms,type:Ln}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),c.uniforms.shadow_pass.value=w.map.depthTexture,c.uniforms.resolution.value.set(w.map.width,w.map.height),c.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(m,null,x,c,E,null),g.uniforms.shadow_pass.value=w.mapPass.texture,g.uniforms.resolution.value.set(w.map.width,w.map.height),g.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(m,null,x,g,E,null)}function S(w,m,x,b){let A=null;const C=x.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)A=C;else if(A=x.isPointLight===!0?l:a,t.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){const D=A.uuid,N=m.uuid;let P=u[D];P===void 0&&(P={},u[D]=P);let I=P[N];I===void 0&&(I=A.clone(),P[N]=I,m.addEventListener("dispose",y)),A=I}if(A.visible=m.visible,A.wireframe=m.wireframe,b===Qo?A.side=m.shadowSide!==null?m.shadowSide:m.side:A.side=m.shadowSide!==null?m.shadowSide:p[m.side],A.alphaMap=m.alphaMap,A.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,A.map=m.map,A.clipShadows=m.clipShadows,A.clippingPlanes=m.clippingPlanes,A.clipIntersection=m.clipIntersection,A.displacementMap=m.displacementMap,A.displacementScale=m.displacementScale,A.displacementBias=m.displacementBias,A.wireframeLinewidth=m.wireframeLinewidth,A.linewidth=m.linewidth,x.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const D=t.properties.get(A);D.light=x}return A}function M(w,m,x,b,A,C){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Qo)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,w.matrixWorld);const P=e.update(w),I=w.material;if(Array.isArray(I)){const H=P.groups;for(let O=0,z=H.length;O<z;O++){const k=H[O],W=I[k.materialIndex];if(W&&W.visible){const Z=S(w,W,b,C);w.onBeforeShadow(t,w,m,x,P,Z,k),t.renderBufferDirect(x,null,P,Z,w,k),w.onAfterShadow(t,w,m,x,P,Z,k)}}}else if(I.visible){const H=S(w,I,b,C);w.onBeforeShadow(t,w,m,x,P,H,null),t.renderBufferDirect(x,null,P,H,w,null),w.onAfterShadow(t,w,m,x,P,H,null)}}const N=w.children;for(let P=0,I=N.length;P<I;P++)M(N[P],m,x,b,A,C)}function y(w){w.target.removeEventListener("dispose",y);for(const x in u){const b=u[x],A=w.target.uuid;A in b&&(b[A].dispose(),delete b[A])}}}function jA(t,e){function n(){let U=!1;const te=new Ot;let J=null;const me=new Ot(0,0,0,0);return{setMask:function(fe){J!==fe&&!U&&(t.colorMask(fe,fe,fe,fe),J=fe)},setLocked:function(fe){U=fe},setClear:function(fe,F,K,re,X){X===!0&&(fe*=re,F*=re,K*=re),te.set(fe,F,K,re),me.equals(te)===!1&&(t.clearColor(fe,F,K,re),me.copy(te))},reset:function(){U=!1,J=null,me.set(-1,0,0,0)}}}function i(){let U=!1,te=!1,J=null,me=null,fe=null;return{setReversed:function(F){if(te!==F){const K=e.get("EXT_clip_control");F?K.clipControlEXT(K.LOWER_LEFT_EXT,K.ZERO_TO_ONE_EXT):K.clipControlEXT(K.LOWER_LEFT_EXT,K.NEGATIVE_ONE_TO_ONE_EXT),te=F;const re=fe;fe=null,this.setClear(re)}},getReversed:function(){return te},setTest:function(F){F?_e(t.DEPTH_TEST):Oe(t.DEPTH_TEST)},setMask:function(F){J!==F&&!U&&(t.depthMask(F),J=F)},setFunc:function(F){if(te&&(F=Ly[F]),me!==F){switch(F){case Mh:t.depthFunc(t.NEVER);break;case yh:t.depthFunc(t.ALWAYS);break;case Eh:t.depthFunc(t.LESS);break;case Na:t.depthFunc(t.LEQUAL);break;case wh:t.depthFunc(t.EQUAL);break;case Th:t.depthFunc(t.GEQUAL);break;case Ah:t.depthFunc(t.GREATER);break;case Rh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}me=F}},setLocked:function(F){U=F},setClear:function(F){fe!==F&&(fe=F,te&&(F=1-F),t.clearDepth(F))},reset:function(){U=!1,J=null,me=null,fe=null,te=!1}}}function r(){let U=!1,te=null,J=null,me=null,fe=null,F=null,K=null,re=null,X=null;return{setTest:function(oe){U||(oe?_e(t.STENCIL_TEST):Oe(t.STENCIL_TEST))},setMask:function(oe){te!==oe&&!U&&(t.stencilMask(oe),te=oe)},setFunc:function(oe,Pe,ce){(J!==oe||me!==Pe||fe!==ce)&&(t.stencilFunc(oe,Pe,ce),J=oe,me=Pe,fe=ce)},setOp:function(oe,Pe,ce){(F!==oe||K!==Pe||re!==ce)&&(t.stencilOp(oe,Pe,ce),F=oe,K=Pe,re=ce)},setLocked:function(oe){U=oe},setClear:function(oe){X!==oe&&(t.clearStencil(oe),X=oe)},reset:function(){U=!1,te=null,J=null,me=null,fe=null,F=null,K=null,re=null,X=null}}}const s=new n,o=new i,a=new r;let l={};const u=new WeakMap;let f={},p={},c={},g=new WeakMap,v=[],E=null,_=!1,h=null,d=null,S=null,M=null,y=null,w=null,m=null,x=new Ae(0,0,0),b=0,A=!1,C=null,D=null,N=null,P=null,I=null;const H=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,z=0;const k=t.getParameter(t.VERSION);k.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=z>=1):k.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=z>=2);let W=null,Z={};const ae=t.getParameter(t.SCISSOR_BOX),Fe=t.getParameter(t.VIEWPORT),j=new Ot().fromArray(ae),he=new Ot().fromArray(Fe);function Me(U,te,J,me){const fe=new Uint8Array(4),F=t.createTexture();t.bindTexture(U,F),t.texParameteri(U,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(U,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let K=0;K<J;K++)U===t.TEXTURE_3D||U===t.TEXTURE_2D_ARRAY?t.texImage3D(te,0,t.RGBA,1,1,me,0,t.RGBA,t.UNSIGNED_BYTE,fe):t.texImage2D(te+K,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,fe);return F}const ve={};ve[t.TEXTURE_2D]=Me(t.TEXTURE_2D,t.TEXTURE_2D,1),ve[t.TEXTURE_CUBE_MAP]=Me(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[t.TEXTURE_2D_ARRAY]=Me(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ve[t.TEXTURE_3D]=Me(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(t.DEPTH_TEST),o.setFunc(Na),qe(!1),ht(Jm),_e(t.CULL_FACE),lt(as);function _e(U){f[U]!==!0&&(t.enable(U),f[U]=!0)}function Oe(U){f[U]!==!1&&(t.disable(U),f[U]=!1)}function xt(U,te){return c[U]!==te?(t.bindFramebuffer(U,te),c[U]=te,U===t.DRAW_FRAMEBUFFER&&(c[t.FRAMEBUFFER]=te),U===t.FRAMEBUFFER&&(c[t.DRAW_FRAMEBUFFER]=te),!0):!1}function ke(U,te){let J=v,me=!1;if(U){J=g.get(te),J===void 0&&(J=[],g.set(te,J));const fe=U.textures;if(J.length!==fe.length||J[0]!==t.COLOR_ATTACHMENT0){for(let F=0,K=fe.length;F<K;F++)J[F]=t.COLOR_ATTACHMENT0+F;J.length=fe.length,me=!0}}else J[0]!==t.BACK&&(J[0]=t.BACK,me=!0);me&&t.drawBuffers(J)}function Ze(U){return E!==U?(t.useProgram(U),E=U,!0):!1}const Ye={[Is]:t.FUNC_ADD,[jM]:t.FUNC_SUBTRACT,[ey]:t.FUNC_REVERSE_SUBTRACT};Ye[ty]=t.MIN,Ye[ny]=t.MAX;const ze={[iy]:t.ZERO,[ry]:t.ONE,[sy]:t.SRC_COLOR,[C_]:t.SRC_ALPHA,[fy]:t.SRC_ALPHA_SATURATE,[uy]:t.DST_COLOR,[ay]:t.DST_ALPHA,[oy]:t.ONE_MINUS_SRC_COLOR,[P_]:t.ONE_MINUS_SRC_ALPHA,[cy]:t.ONE_MINUS_DST_COLOR,[ly]:t.ONE_MINUS_DST_ALPHA,[hy]:t.CONSTANT_COLOR,[dy]:t.ONE_MINUS_CONSTANT_COLOR,[py]:t.CONSTANT_ALPHA,[my]:t.ONE_MINUS_CONSTANT_ALPHA};function lt(U,te,J,me,fe,F,K,re,X,oe){if(U===as){_===!0&&(Oe(t.BLEND),_=!1);return}if(_===!1&&(_e(t.BLEND),_=!0),U!==JM){if(U!==h||oe!==A){if((d!==Is||y!==Is)&&(t.blendEquation(t.FUNC_ADD),d=Is,y=Is),oe)switch(U){case ha:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ps:t.blendFunc(t.ONE,t.ONE);break;case jm:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case e0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:ft("WebGLState: Invalid blending: ",U);break}else switch(U){case ha:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ps:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case jm:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case e0:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",U);break}S=null,M=null,w=null,m=null,x.set(0,0,0),b=0,h=U,A=oe}return}fe=fe||te,F=F||J,K=K||me,(te!==d||fe!==y)&&(t.blendEquationSeparate(Ye[te],Ye[fe]),d=te,y=fe),(J!==S||me!==M||F!==w||K!==m)&&(t.blendFuncSeparate(ze[J],ze[me],ze[F],ze[K]),S=J,M=me,w=F,m=K),(re.equals(x)===!1||X!==b)&&(t.blendColor(re.r,re.g,re.b,X),x.copy(re),b=X),h=U,A=!1}function Tt(U,te){U.side===Bi?Oe(t.CULL_FACE):_e(t.CULL_FACE);let J=U.side===Pn;te&&(J=!J),qe(J),U.blending===ha&&U.transparent===!1?lt(as):lt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const me=U.stencilWrite;a.setTest(me),me&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Re(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?_e(t.SAMPLE_ALPHA_TO_COVERAGE):Oe(t.SAMPLE_ALPHA_TO_COVERAGE)}function qe(U){C!==U&&(U?t.frontFace(t.CW):t.frontFace(t.CCW),C=U)}function ht(U){U!==ZM?(_e(t.CULL_FACE),U!==D&&(U===Jm?t.cullFace(t.BACK):U===QM?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Oe(t.CULL_FACE),D=U}function we(U){U!==N&&(O&&t.lineWidth(U),N=U)}function Re(U,te,J){U?(_e(t.POLYGON_OFFSET_FILL),(P!==te||I!==J)&&(P=te,I=J,o.getReversed()&&(te=-te,J=-J),t.polygonOffset(te,J))):Oe(t.POLYGON_OFFSET_FILL)}function Ge(U){U?_e(t.SCISSOR_TEST):Oe(t.SCISSOR_TEST)}function Be(U){U===void 0&&(U=t.TEXTURE0+H-1),W!==U&&(t.activeTexture(U),W=U)}function Qe(U,te,J){J===void 0&&(W===null?J=t.TEXTURE0+H-1:J=W);let me=Z[J];me===void 0&&(me={type:void 0,texture:void 0},Z[J]=me),(me.type!==U||me.texture!==te)&&(W!==J&&(t.activeTexture(J),W=J),t.bindTexture(U,te||ve[U]),me.type=U,me.texture=te)}function G(){const U=Z[W];U!==void 0&&U.type!==void 0&&(t.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function At(){try{t.compressedTexImage2D(...arguments)}catch(U){ft("WebGLState:",U)}}function Je(){try{t.compressedTexImage3D(...arguments)}catch(U){ft("WebGLState:",U)}}function pt(){try{t.texSubImage2D(...arguments)}catch(U){ft("WebGLState:",U)}}function ge(){try{t.texSubImage3D(...arguments)}catch(U){ft("WebGLState:",U)}}function ut(){try{t.compressedTexSubImage2D(...arguments)}catch(U){ft("WebGLState:",U)}}function be(){try{t.compressedTexSubImage3D(...arguments)}catch(U){ft("WebGLState:",U)}}function He(){try{t.texStorage2D(...arguments)}catch(U){ft("WebGLState:",U)}}function L(){try{t.texStorage3D(...arguments)}catch(U){ft("WebGLState:",U)}}function T(){try{t.texImage2D(...arguments)}catch(U){ft("WebGLState:",U)}}function Y(){try{t.texImage3D(...arguments)}catch(U){ft("WebGLState:",U)}}function se(U){return p[U]!==void 0?p[U]:t.getParameter(U)}function ie(U,te){p[U]!==te&&(t.pixelStorei(U,te),p[U]=te)}function de(U){j.equals(U)===!1&&(t.scissor(U.x,U.y,U.z,U.w),j.copy(U))}function pe(U){he.equals(U)===!1&&(t.viewport(U.x,U.y,U.z,U.w),he.copy(U))}function ee(U,te){let J=u.get(te);J===void 0&&(J=new WeakMap,u.set(te,J));let me=J.get(U);me===void 0&&(me=t.getUniformBlockIndex(te,U.name),t.uniformBlockBinding(te,me,me),J.set(U,me))}function ne(U,te,J){const fe=u.get(te).get(U);l[fe]!==J&&(t.bindBufferBase(t.UNIFORM_BUFFER,fe,J),l[fe]=J)}function ue(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},p={},W=null,Z={},c={},l={},g=new WeakMap,v=[],E=null,_=!1,h=null,d=null,S=null,M=null,y=null,w=null,m=null,x=new Ae(0,0,0),b=0,A=!1,C=null,D=null,N=null,P=null,I=null,j.set(0,0,t.canvas.width,t.canvas.height),he.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:_e,disable:Oe,bindFramebuffer:xt,drawBuffers:ke,useProgram:Ze,setBlending:lt,setMaterial:Tt,setFlipSided:qe,setCullFace:ht,setLineWidth:we,setPolygonOffset:Re,setScissorTest:Ge,activeTexture:Be,bindTexture:Qe,unbindTexture:G,compressedTexImage2D:At,compressedTexImage3D:Je,texImage2D:T,texImage3D:Y,pixelStorei:ie,getParameter:se,updateUBOMapping:ee,uniformBlockBinding:ne,texStorage2D:He,texStorage3D:L,texSubImage2D:pt,texSubImage3D:ge,compressedTexSubImage2D:ut,compressedTexSubImage3D:be,scissor:de,viewport:pe,reset:ue}}function e2(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ue,f=new WeakMap,p=new Set;let c;const g=new WeakMap,v=new Set,E=new FinalizationRegistry(L=>v.delete(L));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(L,T){return _?new OffscreenCanvas(L,T):Gu("canvas")}function d(L,T,Y){let se=1;const ie=He(L);if((ie.width>Y||ie.height>Y)&&(se=Y/Math.max(ie.width,ie.height)),se<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const de=Math.floor(se*ie.width),pe=Math.floor(se*ie.height);c===void 0&&(c=h(de,pe));const ee=T?h(de,pe):c;return ee.width=de,ee.height=pe,ee.getContext("2d").drawImage(L,0,0,de,pe),Ve("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+de+"x"+pe+")."),ee}else return"data"in L&&Ve("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),L;return L}function S(L){return L.generateMipmaps}function M(L){t.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?t.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function w(L,T,Y,se,ie,de=!1){if(L!==null){if(t[L]!==void 0)return t[L];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let pe;se&&(pe=e.get("EXT_texture_norm16"),pe||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=T;if(T===t.RED&&(Y===t.FLOAT&&(ee=t.R32F),Y===t.HALF_FLOAT&&(ee=t.R16F),Y===t.UNSIGNED_BYTE&&(ee=t.R8),Y===t.UNSIGNED_SHORT&&pe&&(ee=pe.R16_EXT),Y===t.SHORT&&pe&&(ee=pe.R16_SNORM_EXT)),T===t.RED_INTEGER&&(Y===t.UNSIGNED_BYTE&&(ee=t.R8UI),Y===t.UNSIGNED_SHORT&&(ee=t.R16UI),Y===t.UNSIGNED_INT&&(ee=t.R32UI),Y===t.BYTE&&(ee=t.R8I),Y===t.SHORT&&(ee=t.R16I),Y===t.INT&&(ee=t.R32I)),T===t.RG&&(Y===t.FLOAT&&(ee=t.RG32F),Y===t.HALF_FLOAT&&(ee=t.RG16F),Y===t.UNSIGNED_BYTE&&(ee=t.RG8),Y===t.UNSIGNED_SHORT&&pe&&(ee=pe.RG16_EXT),Y===t.SHORT&&pe&&(ee=pe.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(Y===t.UNSIGNED_BYTE&&(ee=t.RG8UI),Y===t.UNSIGNED_SHORT&&(ee=t.RG16UI),Y===t.UNSIGNED_INT&&(ee=t.RG32UI),Y===t.BYTE&&(ee=t.RG8I),Y===t.SHORT&&(ee=t.RG16I),Y===t.INT&&(ee=t.RG32I)),T===t.RGB_INTEGER&&(Y===t.UNSIGNED_BYTE&&(ee=t.RGB8UI),Y===t.UNSIGNED_SHORT&&(ee=t.RGB16UI),Y===t.UNSIGNED_INT&&(ee=t.RGB32UI),Y===t.BYTE&&(ee=t.RGB8I),Y===t.SHORT&&(ee=t.RGB16I),Y===t.INT&&(ee=t.RGB32I)),T===t.RGBA_INTEGER&&(Y===t.UNSIGNED_BYTE&&(ee=t.RGBA8UI),Y===t.UNSIGNED_SHORT&&(ee=t.RGBA16UI),Y===t.UNSIGNED_INT&&(ee=t.RGBA32UI),Y===t.BYTE&&(ee=t.RGBA8I),Y===t.SHORT&&(ee=t.RGBA16I),Y===t.INT&&(ee=t.RGBA32I)),T===t.RGB&&(Y===t.UNSIGNED_SHORT&&pe&&(ee=pe.RGB16_EXT),Y===t.SHORT&&pe&&(ee=pe.RGB16_SNORM_EXT),Y===t.UNSIGNED_INT_5_9_9_9_REV&&(ee=t.RGB9_E5),Y===t.UNSIGNED_INT_10F_11F_11F_REV&&(ee=t.R11F_G11F_B10F)),T===t.RGBA){const ne=de?Hu:it.getTransfer(ie);Y===t.FLOAT&&(ee=t.RGBA32F),Y===t.HALF_FLOAT&&(ee=t.RGBA16F),Y===t.UNSIGNED_BYTE&&(ee=ne===dt?t.SRGB8_ALPHA8:t.RGBA8),Y===t.UNSIGNED_SHORT&&pe&&(ee=pe.RGBA16_EXT),Y===t.SHORT&&pe&&(ee=pe.RGBA16_SNORM_EXT),Y===t.UNSIGNED_SHORT_4_4_4_4&&(ee=t.RGBA4),Y===t.UNSIGNED_SHORT_5_5_5_1&&(ee=t.RGB5_A1)}return(ee===t.R16F||ee===t.R32F||ee===t.RG16F||ee===t.RG32F||ee===t.RGBA16F||ee===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function m(L,T){let Y;return L?T===null||T===Wi||T===ho?Y=t.DEPTH24_STENCIL8:T===wi?Y=t.DEPTH32F_STENCIL8:T===Fa&&(Y=t.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Wi||T===ho?Y=t.DEPTH_COMPONENT24:T===wi?Y=t.DEPTH_COMPONENT32F:T===Fa&&(Y=t.DEPTH_COMPONENT16),Y}function x(L,T){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==an&&L.minFilter!==On?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function b(L){const T=new WeakRef(L);i.get(L).__ref=T,v.add(T),E.register(L,T,T)}function A(L){const T=i.get(L).__ref;T!==void 0&&(v.delete(T),E.unregister(T))}function C(L){N(L.target)}function D(L){P(L.target)}function N(L){L.removeEventListener("dispose",C),A(L),H(L),L.isVideoTexture&&f.delete(L),L.isHTMLTexture&&p.delete(L)}function P(L){L.removeEventListener("dispose",D),A(L),z(L)}function I(){for(const L of v){const T=L.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):N(T))}v.clear(),p.clear()}function H(L){const T=i.get(L);if(T.__webglInit===void 0)return;const Y=L.source,se=g.get(Y);if(se){const ie=se[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&O(L),Object.keys(se).length===0&&g.delete(Y)}i.remove(L)}function O(L){const T=i.get(L);t.deleteTexture(T.__webglTexture);const Y=L.source,se=g.get(Y);delete se[T.__cacheKey],o.memory.textures--}function z(L){const T=i.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();const Y=L.depthTexture;if(Y&&Y.renderTarget===L&&N(Y),L.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let de=0;de<T.__webglFramebuffer[ie].length;de++)t.deleteFramebuffer(T.__webglFramebuffer[ie][de]);else t.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)t.deleteFramebuffer(T.__webglFramebuffer[ie]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const se=L.textures;for(let ie=0,de=se.length;ie<de;ie++){const pe=i.get(se[ie]);pe.__webglTexture&&(t.deleteTexture(pe.__webglTexture),o.memory.textures--),i.remove(se[ie])}i.remove(L)}let k=0;function W(){k=0}function Z(){return k}function ae(L){k=L}function Fe(){const L=k;return L>=r.maxTextures&&Ve("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),k+=1,L}function j(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function he(L,T){const Y=i.get(L);if(L.isVideoTexture&&ut(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){const se=L.image;if(se===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(Y,L,T);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,Y.__webglTexture,t.TEXTURE0+T)}function Me(L,T){const Y=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){Tt(Y,L,T);return}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,Y.__webglTexture,t.TEXTURE0+T)}function ve(L,T){const Y=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){Tt(Y,L,T);return}n.bindTexture(t.TEXTURE_3D,Y.__webglTexture,t.TEXTURE0+T)}function _e(L,T){const Y=i.get(L);if(L.version>0&&Y.__version!==L.version){qe(Y,L,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,Y.__webglTexture,t.TEXTURE0+T)}const Oe={[Ua]:t.REPEAT,[ir]:t.CLAMP_TO_EDGE,[bh]:t.MIRRORED_REPEAT},xt={[an]:t.NEAREST,[_y]:t.NEAREST_MIPMAP_NEAREST,[dl]:t.NEAREST_MIPMAP_LINEAR,[On]:t.LINEAR,[Yc]:t.LINEAR_MIPMAP_NEAREST,[Cr]:t.LINEAR_MIPMAP_LINEAR},ke={[yy]:t.NEVER,[z_]:t.ALWAYS,[Ey]:t.LESS,[k_]:t.LEQUAL,[wy]:t.EQUAL,[B_]:t.GEQUAL,[Ty]:t.GREATER,[Ay]:t.NOTEQUAL};function Ze(L,T){if(T.type===wi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===On||T.magFilter===Yc||T.magFilter===dl||T.magFilter===Cr||T.minFilter===On||T.minFilter===Yc||T.minFilter===dl||T.minFilter===Cr)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(L,t.TEXTURE_WRAP_S,Oe[T.wrapS]),t.texParameteri(L,t.TEXTURE_WRAP_T,Oe[T.wrapT]),(L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY)&&t.texParameteri(L,t.TEXTURE_WRAP_R,Oe[T.wrapR]),t.texParameteri(L,t.TEXTURE_MAG_FILTER,xt[T.magFilter]),t.texParameteri(L,t.TEXTURE_MIN_FILTER,xt[T.minFilter]),T.compareFunction&&(t.texParameteri(L,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(L,t.TEXTURE_COMPARE_FUNC,ke[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===an||T.minFilter!==dl&&T.minFilter!==Cr||T.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");t.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ye(L,T){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",C),b(T));const se=T.source;let ie=g.get(se);ie===void 0&&(ie={},g.set(se,ie));const de=j(T);if(de!==L.__cacheKey){ie[de]===void 0&&(ie[de]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ie[de].usedTimes++;const pe=ie[L.__cacheKey];pe!==void 0&&(ie[L.__cacheKey].usedTimes--,pe.usedTimes===0&&O(T)),L.__cacheKey=de,L.__webglTexture=ie[de].texture}return Y}function ze(L,T,Y){return Math.floor(Math.floor(L/Y)/T)}function lt(L,T,Y,se){const de=L.updateRanges;if(de.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,Y,se,T.data);else{de.sort((U,te)=>U.start-te.start);let pe=0;for(let U=1;U<de.length;U++){const te=de[pe],J=de[U],me=te.start+te.count,fe=ze(J.start,T.width,4),F=ze(te.start,T.width,4);J.start<=me+1&&fe===F&&ze(J.start+J.count-1,T.width,4)===fe?te.count=Math.max(te.count,J.start+J.count-te.start):(++pe,de[pe]=J)}de.length=pe+1;const ee=n.getParameter(t.UNPACK_ROW_LENGTH),ne=n.getParameter(t.UNPACK_SKIP_PIXELS),ue=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let U=0,te=de.length;U<te;U++){const J=de[U],me=Math.floor(J.start/4),fe=Math.ceil(J.count/4),F=me%T.width,K=Math.floor(me/T.width),re=fe,X=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,F),n.pixelStorei(t.UNPACK_SKIP_ROWS,K),n.texSubImage2D(t.TEXTURE_2D,0,F,K,re,X,Y,se,T.data)}L.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,ee),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ne),n.pixelStorei(t.UNPACK_SKIP_ROWS,ue)}}function Tt(L,T,Y){let se=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=t.TEXTURE_3D);const ie=Ye(L,T),de=T.source;n.bindTexture(se,L.__webglTexture,t.TEXTURE0+Y);const pe=i.get(de);if(de.version!==pe.__version||ie===!0){if(n.activeTexture(t.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const X=it.getPrimaries(it.workingColorSpace),oe=T.colorSpace===Ar?null:it.getPrimaries(T.colorSpace),Pe=T.colorSpace===Ar||X===oe?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let ne=d(T.image,!1,r.maxTextureSize);ne=be(T,ne);const ue=s.convert(T.format,T.colorSpace),U=s.convert(T.type);let te=w(T.internalFormat,ue,U,T.normalized,T.colorSpace,T.isVideoTexture);Ze(se,T);let J;const me=T.mipmaps,fe=T.isVideoTexture!==!0,F=pe.__version===void 0||ie===!0,K=de.dataReady,re=x(T,ne);if(T.isDepthTexture)te=m(T.format===Pr,T.type),F&&(fe?n.texStorage2D(t.TEXTURE_2D,1,te,ne.width,ne.height):n.texImage2D(t.TEXTURE_2D,0,te,ne.width,ne.height,0,ue,U,null));else if(T.isDataTexture)if(me.length>0){fe&&F&&n.texStorage2D(t.TEXTURE_2D,re,te,me[0].width,me[0].height);for(let X=0,oe=me.length;X<oe;X++)J=me[X],fe?K&&n.texSubImage2D(t.TEXTURE_2D,X,0,0,J.width,J.height,ue,U,J.data):n.texImage2D(t.TEXTURE_2D,X,te,J.width,J.height,0,ue,U,J.data);T.generateMipmaps=!1}else fe?(F&&n.texStorage2D(t.TEXTURE_2D,re,te,ne.width,ne.height),K&&lt(T,ne,ue,U)):n.texImage2D(t.TEXTURE_2D,0,te,ne.width,ne.height,0,ue,U,ne.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){fe&&F&&n.texStorage3D(t.TEXTURE_2D_ARRAY,re,te,me[0].width,me[0].height,ne.depth);for(let X=0,oe=me.length;X<oe;X++)if(J=me[X],T.format!==zi)if(ue!==null)if(fe){if(K)if(T.layerUpdates.size>0){const Pe=P0(J.width,J.height,T.format,T.type);for(const ce of T.layerUpdates){const $e=J.data.subarray(ce*Pe/J.data.BYTES_PER_ELEMENT,(ce+1)*Pe/J.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,X,0,0,ce,J.width,J.height,1,ue,$e)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,X,0,0,0,J.width,J.height,ne.depth,ue,J.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,X,te,J.width,J.height,ne.depth,0,J.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?K&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,X,0,0,0,J.width,J.height,ne.depth,ue,U,J.data):n.texImage3D(t.TEXTURE_2D_ARRAY,X,te,J.width,J.height,ne.depth,0,ue,U,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{fe&&F&&n.texStorage2D(t.TEXTURE_2D,re,te,me[0].width,me[0].height);for(let X=0,oe=me.length;X<oe;X++)J=me[X],T.format!==zi?ue!==null?fe?K&&n.compressedTexSubImage2D(t.TEXTURE_2D,X,0,0,J.width,J.height,ue,J.data):n.compressedTexImage2D(t.TEXTURE_2D,X,te,J.width,J.height,0,J.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?K&&n.texSubImage2D(t.TEXTURE_2D,X,0,0,J.width,J.height,ue,U,J.data):n.texImage2D(t.TEXTURE_2D,X,te,J.width,J.height,0,ue,U,J.data)}else if(T.isDataArrayTexture)if(fe){if(F&&n.texStorage3D(t.TEXTURE_2D_ARRAY,re,te,ne.width,ne.height,ne.depth),K)if(T.layerUpdates.size>0){const X=P0(ne.width,ne.height,T.format,T.type);for(const oe of T.layerUpdates){const Pe=ne.data.subarray(oe*X/ne.data.BYTES_PER_ELEMENT,(oe+1)*X/ne.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,oe,ne.width,ne.height,1,ue,U,Pe)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ue,U,ne.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,te,ne.width,ne.height,ne.depth,0,ue,U,ne.data);else if(T.isData3DTexture)fe?(F&&n.texStorage3D(t.TEXTURE_3D,re,te,ne.width,ne.height,ne.depth),K&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ue,U,ne.data)):n.texImage3D(t.TEXTURE_3D,0,te,ne.width,ne.height,ne.depth,0,ue,U,ne.data);else if(T.isFramebufferTexture){if(F)if(fe)n.texStorage2D(t.TEXTURE_2D,re,te,ne.width,ne.height);else{let X=ne.width,oe=ne.height;for(let Pe=0;Pe<re;Pe++)n.texImage2D(t.TEXTURE_2D,Pe,te,X,oe,0,ue,U,null),X>>=1,oe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in t){const X=t.canvas;if(X.hasAttribute("layoutsubtree")||X.setAttribute("layoutsubtree","true"),ne.parentNode!==X){X.appendChild(ne),p.add(T),X.onpaint=oe=>{const Pe=oe.changedElements;for(const ce of p)Pe.includes(ce.image)&&(ce.needsUpdate=!0)},X.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,ne);else{const Pe=t.RGBA,ce=t.RGBA,$e=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Pe,ce,$e,ne)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(me.length>0){if(fe&&F){const X=He(me[0]);n.texStorage2D(t.TEXTURE_2D,re,te,X.width,X.height)}for(let X=0,oe=me.length;X<oe;X++)J=me[X],fe?K&&n.texSubImage2D(t.TEXTURE_2D,X,0,0,ue,U,J):n.texImage2D(t.TEXTURE_2D,X,te,ue,U,J);T.generateMipmaps=!1}else if(fe){if(F){const X=He(ne);n.texStorage2D(t.TEXTURE_2D,re,te,X.width,X.height)}K&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ue,U,ne)}else n.texImage2D(t.TEXTURE_2D,0,te,ue,U,ne);S(T)&&T.mipmapsAutoUpdate===!0&&M(se),pe.__version=de.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function qe(L,T,Y){if(T.image.length!==6)return;const se=Ye(L,T),ie=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,L.__webglTexture,t.TEXTURE0+Y);const de=i.get(ie);if(ie.version!==de.__version||se===!0){n.activeTexture(t.TEXTURE0+Y);const pe=it.getPrimaries(it.workingColorSpace),ee=T.colorSpace===Ar?null:it.getPrimaries(T.colorSpace),ne=T.colorSpace===Ar||pe===ee?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);const ue=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,te=[];for(let ce=0;ce<6;ce++)!ue&&!U?te[ce]=d(T.image[ce],!0,r.maxCubemapSize):te[ce]=U?T.image[ce].image:T.image[ce],te[ce]=be(T,te[ce]);const J=te[0],me=s.convert(T.format,T.colorSpace),fe=s.convert(T.type);let F=w(T.internalFormat,me,fe,T.normalized,T.colorSpace);const K=T.isVideoTexture!==!0,re=de.__version===void 0||se===!0,X=ie.dataReady;let oe=x(T,J);Ze(t.TEXTURE_CUBE_MAP,T);let Pe;if(T.isDepthTexture){if(F=m(T.format===Pr,T.type),re)if(K)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,F,J.width,J.height);else for(let ce=0;ce<6;ce++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,F,J.width,J.height,0,me,fe,null)}else if(ue){K&&re&&n.texStorage2D(t.TEXTURE_CUBE_MAP,oe,F,J.width,J.height);for(let ce=0;ce<6;ce++){Pe=te[ce].mipmaps;for(let $e=0;$e<Pe.length;$e++){const yt=Pe[$e];T.format!==zi?me!==null?K?X&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,$e,0,0,yt.width,yt.height,me,yt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,$e,F,yt.width,yt.height,0,yt.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?X&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,$e,0,0,yt.width,yt.height,me,fe,yt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,$e,F,yt.width,yt.height,0,me,fe,yt.data)}}}else{if(Pe=T.mipmaps,K&&re){Pe.length>0&&oe++;const ce=He(te[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,oe,F,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(U){K?X&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,te[ce].width,te[ce].height,me,fe,te[ce].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,F,te[ce].width,te[ce].height,0,me,fe,te[ce].data);for(let $e=0;$e<Pe.length;$e++){const Ct=Pe[$e].image[ce].image;K?X&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,$e+1,0,0,Ct.width,Ct.height,me,fe,Ct.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,$e+1,F,Ct.width,Ct.height,0,me,fe,Ct.data)}}else{K?X&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,me,fe,te[ce]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,F,me,fe,te[ce]);for(let $e=0;$e<Pe.length;$e++){const yt=Pe[$e];K?X&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,$e+1,0,0,me,fe,yt.image[ce]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,$e+1,F,me,fe,yt.image[ce])}}}S(T)&&T.mipmapsAutoUpdate===!0&&M(t.TEXTURE_CUBE_MAP),de.__version=ie.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ht(L,T,Y,se,ie,de){const pe=s.convert(Y.format,Y.colorSpace),ee=s.convert(Y.type),ne=w(Y.internalFormat,pe,ee,Y.normalized,Y.colorSpace),ue=i.get(T),U=i.get(Y);if(U.__renderTarget=T,!ue.__hasExternalTextures){const te=Math.max(1,T.width>>de),J=Math.max(1,T.height>>de);ie===t.TEXTURE_3D||ie===t.TEXTURE_2D_ARRAY?n.texImage3D(ie,de,ne,te,J,T.depth,0,pe,ee,null):n.texImage2D(ie,de,ne,te,J,0,pe,ee,null)}n.bindFramebuffer(t.FRAMEBUFFER,L),ge(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,se,ie,U.__webglTexture,0,pt(T)):(ie===t.TEXTURE_2D||ie>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,se,ie,U.__webglTexture,de),n.bindFramebuffer(t.FRAMEBUFFER,null)}function we(L,T,Y){if(t.bindRenderbuffer(t.RENDERBUFFER,L),T.depthBuffer){const se=T.depthTexture,ie=se&&se.isDepthTexture?se.type:null,de=m(T.stencilBuffer,ie),pe=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;ge(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,pt(T),de,T.width,T.height):Y?t.renderbufferStorageMultisample(t.RENDERBUFFER,pt(T),de,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,de,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,pe,t.RENDERBUFFER,L)}else{const se=T.textures;for(let ie=0;ie<se.length;ie++){const de=se[ie],pe=s.convert(de.format,de.colorSpace),ee=s.convert(de.type),ne=w(de.internalFormat,pe,ee,de.normalized,de.colorSpace);ge(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,pt(T),ne,T.width,T.height):Y?t.renderbufferStorageMultisample(t.RENDERBUFFER,pt(T),ne,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,ne,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Re(L,T,Y){const se=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=i.get(T.depthTexture);ie.__renderTarget=T;const de=se?T.depthTexture.image[0]:T.depthTexture.image;(!ie.__webglTexture||de.width!==T.width||de.height!==T.height)&&(de.width=T.width,de.height=T.height,T.depthTexture.needsUpdate=!0),se?_e(T.depthTexture,0):he(T.depthTexture,0);const pe=ie.__webglTexture,ee=pt(T),ne=se?t.TEXTURE_CUBE_MAP_POSITIVE_X+Y:t.TEXTURE_2D,ue=T.depthTexture.format===Pr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===Hr)ge(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ue,ne,pe,0,ee):t.framebufferTexture2D(t.FRAMEBUFFER,ue,ne,pe,0);else if(T.depthTexture.format===Pr)ge(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ue,ne,pe,0,ee):t.framebufferTexture2D(t.FRAMEBUFFER,ue,ne,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(L){const T=i.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const se=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){const ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",ie)};se.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=se}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let se=0;se<6;se++)Re(T.__webglFramebuffer[se],L,se);else L.texture.mipmaps.length>0?Re(T.__webglFramebuffer[0],L,0):Re(T.__webglFramebuffer,L,0);else if(Y){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=t.createRenderbuffer(),we(T.__webglDepthbuffer[se],L,!1);else{const ie=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer[se];t.bindRenderbuffer(t.RENDERBUFFER,de),t.framebufferRenderbuffer(t.FRAMEBUFFER,ie,t.RENDERBUFFER,de)}}else if(L.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),we(T.__webglDepthbuffer,L,!1);else{const ie=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,de),t.framebufferRenderbuffer(t.FRAMEBUFFER,ie,t.RENDERBUFFER,de)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Be(L,T,Y){const se=i.get(L);T!==void 0&&ht(se.__webglFramebuffer,L,L.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),Y!==void 0&&Ge(L)}function Qe(L){const T=L.texture,Y=i.get(L),se=i.get(T);L.addEventListener("dispose",D),b(L);const ie=L.textures,de=L.isWebGLCubeRenderTarget===!0,pe=ie.length>1;if(pe||(se.__webglTexture===void 0&&(se.__webglTexture=t.createTexture()),se.__version=T.version,o.memory.textures++),de){Y.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0){Y.__webglFramebuffer[ee]=[];for(let ne=0;ne<T.mipmaps.length;ne++)Y.__webglFramebuffer[ee][ne]=t.createFramebuffer()}else Y.__webglFramebuffer[ee]=t.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ee=0;ee<T.mipmaps.length;ee++)Y.__webglFramebuffer[ee]=t.createFramebuffer()}else Y.__webglFramebuffer=t.createFramebuffer();if(pe)for(let ee=0,ne=ie.length;ee<ne;ee++){const ue=i.get(ie[ee]);ue.__webglTexture===void 0&&(ue.__webglTexture=t.createTexture(),o.memory.textures++)}if(L.samples>0&&ge(L)===!1){Y.__webglMultisampledFramebuffer=t.createFramebuffer(),Y.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ee=0;ee<ie.length;ee++){const ne=ie[ee];Y.__webglColorRenderbuffer[ee]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,Y.__webglColorRenderbuffer[ee]);const ue=s.convert(ne.format,ne.colorSpace),U=s.convert(ne.type),te=w(ne.internalFormat,ue,U,ne.normalized,ne.colorSpace,L.isXRRenderTarget===!0),J=pt(L);t.renderbufferStorageMultisample(t.RENDERBUFFER,J,te,L.width,L.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ee,t.RENDERBUFFER,Y.__webglColorRenderbuffer[ee])}t.bindRenderbuffer(t.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=t.createRenderbuffer(),we(Y.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(de){n.bindTexture(t.TEXTURE_CUBE_MAP,se.__webglTexture),Ze(t.TEXTURE_CUBE_MAP,T);for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0)for(let ne=0;ne<T.mipmaps.length;ne++)ht(Y.__webglFramebuffer[ee][ne],L,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ne);else ht(Y.__webglFramebuffer[ee],L,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);S(T)?M(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(pe){for(let ee=0,ne=ie.length;ee<ne;ee++){const ue=ie[ee],U=i.get(ue);let te=t.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(te=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(te,U.__webglTexture),Ze(te,ue),ht(Y.__webglFramebuffer,L,ue,t.COLOR_ATTACHMENT0+ee,te,0),S(ue)&&M(te)}n.unbindTexture()}else{let ee=t.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ee=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ee,se.__webglTexture),Ze(ee,T),T.mipmaps.length>0)for(let ne=0;ne<T.mipmaps.length;ne++)ht(Y.__webglFramebuffer[ne],L,T,t.COLOR_ATTACHMENT0,ee,ne);else ht(Y.__webglFramebuffer,L,T,t.COLOR_ATTACHMENT0,ee,0);S(T)?M(ee):T.mipmaps.length>0&&t.texParameteri(ee,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}L.depthBuffer&&Ge(L)}function G(L){const T=L.textures;for(let Y=0,se=T.length;Y<se;Y++){const ie=T[Y];if(S(ie)&&ie.mipmapsAutoUpdate===!0){const de=y(L),pe=i.get(ie).__webglTexture;n.bindTexture(de,pe),M(de),n.unbindTexture()}}}const At=[];function Je(L){if(L.samples>0){if(ge(L)===!1){const T=L.textures,Y=L.width,se=L.height;let ie=t.COLOR_BUFFER_BIT;const de=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=i.get(L),ee=T.length>1;if(ee)for(let ue=0;ue<T.length;ue++)n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ue=0;ue<T.length;ue++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ie|=t.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ie|=t.STENCIL_BUFFER_BIT)),ee){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);const U=i.get(T[ue]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,U,0)}t.blitFramebuffer(0,0,Y,se,0,0,Y,se,ie,t.NEAREST),l===!0&&(At.length=0,At.push(t.COLOR_ATTACHMENT0+ue),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&At.push(de),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,At))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ee)for(let ue=0;ue<T.length;ue++){n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);const U=i.get(T[ue]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.TEXTURE_2D,U,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const T=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function pt(L){return Math.min(r.maxSamples,L.samples)}function ge(L){const T=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ut(L){const T=o.render.frame;f.get(L)!==T&&(f.set(L,T),L.update())}function be(L,T){const Y=L.colorSpace,se=L.format,ie=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==zu&&Y!==Ar&&(it.getTransfer(Y)===dt?(se!==zi||ie!==Zn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",Y)),T}function He(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=Fe,this.resetTextureUnits=W,this.getTextureUnits=Z,this.setTextureUnits=ae,this.setTexture2D=he,this.setTexture2DArray=Me,this.setTexture3D=ve,this.setTextureCube=_e,this.rebindTextures=Be,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=ge,this.dispose=I}function t2(t,e){function n(i,r=Ar){let s;const o=it.getTransfer(r);if(i===Zn)return t.UNSIGNED_BYTE;if(i===hp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===dp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===I_)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===U_)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===D_)return t.BYTE;if(i===N_)return t.SHORT;if(i===Fa)return t.UNSIGNED_SHORT;if(i===fp)return t.INT;if(i===Wi)return t.UNSIGNED_INT;if(i===wi)return t.FLOAT;if(i===Ln)return t.HALF_FLOAT;if(i===F_)return t.ALPHA;if(i===O_)return t.RGB;if(i===zi)return t.RGBA;if(i===Hr)return t.DEPTH_COMPONENT;if(i===Pr)return t.DEPTH_STENCIL;if(i===pp)return t.RED;if(i===mp)return t.RED_INTEGER;if(i===ms)return t.RG;if(i===gp)return t.RG_INTEGER;if(i===vp)return t.RGBA_INTEGER;if(i===au||i===lu||i===uu||i===cu)if(o===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===au)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===uu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===au)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===uu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ch||i===Ph||i===Lh||i===Dh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ch)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ph)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nh||i===Ih||i===Uh||i===Fh||i===Oh||i===ku||i===kh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Nh||i===Ih)return o===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Uh)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fh)return s.COMPRESSED_R11_EAC;if(i===Oh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ku)return s.COMPRESSED_RG11_EAC;if(i===kh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Bh||i===zh||i===Hh||i===Gh||i===Vh||i===Wh||i===Xh||i===Yh||i===qh||i===$h||i===Kh||i===Zh||i===Qh||i===Jh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Bh)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zh)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hh)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gh)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vh)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wh)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xh)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yh)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qh)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$h)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kh)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zh)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qh)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jh)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jh||i===ed||i===td)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===jh)return o===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ed)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===td)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nd||i===id||i===Bu||i===rd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===nd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===id)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ho?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const n2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i2=`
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

}`;class r2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new J_(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new kn({vertexShader:n2,fragmentShader:i2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new mt(new Pi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class s2 extends _s{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,f=null,p=null,c=null,g=null,v=null;const E=typeof XRWebGLBinding<"u",_=new r2,h={},d=n.getContextAttributes();let S=null,M=null;const y=[],w=[],m=new Ue;let x=null,b=null;const A=new Kn;A.viewport=new Ot;const C=new Kn;C.viewport=new Ot;const D=[A,C],N=new m1;let P=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let he=y[j];return he===void 0&&(he=new tf,y[j]=he),he.getTargetRaySpace()},this.getControllerGrip=function(j){let he=y[j];return he===void 0&&(he=new tf,y[j]=he),he.getGripSpace()},this.getHand=function(j){let he=y[j];return he===void 0&&(he=new tf,y[j]=he),he.getHandSpace()};function H(j){const he=w.indexOf(j.inputSource);if(he===-1)return;const Me=y[he];Me!==void 0&&(Me.update(j.inputSource,j.frame,u||o),Me.dispatchEvent({type:j.type,data:j.inputSource}))}function O(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",z);for(let j=0;j<y.length;j++){const he=w[j];he!==null&&(w[j]=null,y[j].disconnect(he))}P=null,I=null,_.reset();for(const j in h)delete h[j];if(e.setRenderTarget(S),g=null,c=null,p=null,r=null,M=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(m.width,m.height,!1),b!==null){const j=b.camera;j.fov=b.fov,j.zoom=b.zoom,j.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(j){u=j},this.getBaseLayer=function(){return c!==null?c:g},this.getBinding=function(){return p===null&&E&&(p=new XRWebGLBinding(r,n)),p},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",O),r.addEventListener("inputsourceschange",z),d.xrCompatible!==!0&&await n.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(m),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,ve=null,_e=null;d.depth&&(_e=d.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Me=d.stencil?Pr:Hr,ve=d.stencil?ho:Wi);const Oe={colorFormat:n.RGBA8,depthFormat:_e,scaleFactor:s};p=this.getBinding(),c=p.createProjectionLayer(Oe),r.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),M=new Dn(c.textureWidth,c.textureHeight,{format:zi,type:Zn,depthTexture:new mo(c.textureWidth,c.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:d.stencil,colorSpace:e.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{const Me={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,n,Me),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new Dn(g.framebufferWidth,g.framebufferHeight,{format:zi,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:d.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),Fe.setContext(r),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(j){for(let he=0;he<j.removed.length;he++){const Me=j.removed[he],ve=w.indexOf(Me);ve>=0&&(w[ve]=null,y[ve].disconnect(Me))}for(let he=0;he<j.added.length;he++){const Me=j.added[he];let ve=w.indexOf(Me);if(ve===-1){for(let Oe=0;Oe<y.length;Oe++)if(Oe>=w.length){w.push(Me),ve=Oe;break}else if(w[Oe]===null){w[Oe]=Me,ve=Oe;break}if(ve===-1)break}const _e=y[ve];_e&&_e.connect(Me)}}function k(j,he){he===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(he.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let he=j.near,Me=j.far;_.texture!==null&&(_.depthNear>0&&(he=_.depthNear),_.depthFar>0&&(Me=_.depthFar)),N.near=C.near=A.near=he,N.far=C.far=A.far=Me,(P!==N.near||I!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,I=N.far),N.layers.mask=j.layers.mask|6,A.layers.mask=N.layers.mask&-5,C.layers.mask=N.layers.mask&-3;const ve=j.parent,_e=N.cameras;k(N,ve);for(let Oe=0;Oe<_e.length;Oe++)k(_e[Oe],ve);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),b===null&&j.isPerspectiveCamera&&(b={camera:j,fov:j.fov,zoom:j.zoom}),W(j,N,ve)};function W(j,he,Me){Me===null?j.matrix.copy(he.matrixWorld):(j.matrix.copy(Me.matrixWorld),j.matrix.invert(),j.matrix.multiply(he.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(he.projectionMatrix),j.projectionMatrixInverse.copy(he.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=sd*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(c===null&&g===null))return l},this.setFoveation=function(j){l=j,c!==null&&(c.fixedFoveation=j),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(j){return h[j]};let Z=null;function ae(j,he){if(f=he.getViewerPose(u||o),v=he,f!==null){const Me=f.views;g!==null&&(e.setRenderTargetFramebuffer(M,g.framebuffer),e.setRenderTarget(M));let ve=!1;Me.length!==N.cameras.length&&(N.cameras.length=0,ve=!0);for(let ke=0;ke<Me.length;ke++){const Ze=Me[ke];let Ye=null;if(g!==null)Ye=g.getViewport(Ze);else{const lt=p.getViewSubImage(c,Ze);Ye=lt.viewport,ke===0&&(e.setRenderTargetTextures(M,lt.colorTexture,lt.depthStencilTexture),e.setRenderTarget(M))}let ze=D[ke];ze===void 0&&(ze=new Kn,ze.layers.enable(ke),ze.viewport=new Ot,D[ke]=ze),ze.matrix.fromArray(Ze.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Ze.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),ke===0&&(N.matrix.copy(ze.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ve===!0&&N.cameras.push(ze)}const _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&E){p=i.getBinding();const ke=p.getDepthInformation(Me[0]);ke&&ke.isValid&&ke.texture&&_.init(ke,r.renderState)}if(_e&&_e.includes("camera-access")&&E){e.state.unbindTexture(),p=i.getBinding();for(let ke=0;ke<Me.length;ke++){const Ze=Me[ke].camera;if(Ze){let Ye=h[Ze];Ye||(Ye=new J_,h[Ze]=Ye);const ze=p.getCameraImage(Ze);Ye.sourceTexture=ze}}}}for(let Me=0;Me<y.length;Me++){const ve=w[Me],_e=y[Me];ve!==null&&_e!==void 0&&_e.update(ve,he,u||o)}Z&&Z(j,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),v=null}const Fe=new rx;Fe.setAnimationLoop(ae),this.setAnimationLoop=function(j){Z=j},this.dispose=function(){}}}const o2=new Mt,px=new We;px.set(-1,0,0,0,1,0,0,0,1);function a2(t,e){function n(_,h){_.matrixAutoUpdate===!0&&_.updateMatrix(),h.value.copy(_.matrix)}function i(_,h){h.color.getRGB(_.fogColor.value,j_(t)),h.isFog?(_.fogNear.value=h.near,_.fogFar.value=h.far):h.isFogExp2&&(_.fogDensity.value=h.density)}function r(_,h,d,S,M){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(_,h):h.isMeshLambertMaterial?(s(_,h),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(_,h),p(_,h)):h.isMeshPhongMaterial?(s(_,h),f(_,h),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(_,h),c(_,h),h.isMeshPhysicalMaterial&&g(_,h,M)):h.isMeshMatcapMaterial?(s(_,h),v(_,h)):h.isMeshDepthMaterial?s(_,h):h.isMeshDistanceMaterial?(s(_,h),E(_,h)):h.isMeshNormalMaterial?s(_,h):h.isLineBasicMaterial?(o(_,h),h.isLineDashedMaterial&&a(_,h)):h.isPointsMaterial?l(_,h,d,S):h.isSpriteMaterial?u(_,h):h.isShadowMaterial?(_.color.value.copy(h.color),_.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(_,h){_.opacity.value=h.opacity,h.color&&_.diffuse.value.copy(h.color),h.emissive&&_.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(_.map.value=h.map,n(h.map,_.mapTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,n(h.alphaMap,_.alphaMapTransform)),h.bumpMap&&(_.bumpMap.value=h.bumpMap,n(h.bumpMap,_.bumpMapTransform),_.bumpScale.value=h.bumpScale,h.side===Pn&&(_.bumpScale.value*=-1)),h.normalMap&&(_.normalMap.value=h.normalMap,n(h.normalMap,_.normalMapTransform),_.normalScale.value.copy(h.normalScale),h.side===Pn&&_.normalScale.value.negate()),h.displacementMap&&(_.displacementMap.value=h.displacementMap,n(h.displacementMap,_.displacementMapTransform),_.displacementScale.value=h.displacementScale,_.displacementBias.value=h.displacementBias),h.emissiveMap&&(_.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,_.emissiveMapTransform)),h.specularMap&&(_.specularMap.value=h.specularMap,n(h.specularMap,_.specularMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest);const d=e.get(h),S=d.envMap,M=d.envMapRotation;S&&(_.envMap.value=S,_.envMapRotation.value.setFromMatrix4(o2.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(px),_.reflectivity.value=h.reflectivity,_.ior.value=h.ior,_.refractionRatio.value=h.refractionRatio),h.lightMap&&(_.lightMap.value=h.lightMap,_.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,_.lightMapTransform)),h.aoMap&&(_.aoMap.value=h.aoMap,_.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,_.aoMapTransform))}function o(_,h){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,h.map&&(_.map.value=h.map,n(h.map,_.mapTransform))}function a(_,h){_.dashSize.value=h.dashSize,_.totalSize.value=h.dashSize+h.gapSize,_.scale.value=h.scale}function l(_,h,d,S){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,_.size.value=h.size*d,_.scale.value=S*.5,h.map&&(_.map.value=h.map,n(h.map,_.uvTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,n(h.alphaMap,_.alphaMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest)}function u(_,h){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,_.rotation.value=h.rotation,h.map&&(_.map.value=h.map,n(h.map,_.mapTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,n(h.alphaMap,_.alphaMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest)}function f(_,h){_.specular.value.copy(h.specular),_.shininess.value=Math.max(h.shininess,1e-4)}function p(_,h){h.gradientMap&&(_.gradientMap.value=h.gradientMap)}function c(_,h){_.metalness.value=h.metalness,h.metalnessMap&&(_.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,_.metalnessMapTransform)),_.roughness.value=h.roughness,h.roughnessMap&&(_.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,_.roughnessMapTransform)),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)}function g(_,h,d){_.ior.value=h.ior,h.diffuseRoughness>0&&(_.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=h.diffuseRoughnessMap,n(h.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),h.sheen>0&&(_.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),_.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(_.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,_.sheenColorMapTransform)),h.sheenRoughnessMap&&(_.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,_.sheenRoughnessMapTransform))),h.clearcoat>0&&(_.clearcoat.value=h.clearcoat,_.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(_.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,_.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(_.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Pn&&_.clearcoatNormalScale.value.negate())),h.dispersion>0&&(_.dispersion.value=h.dispersion),h.retroreflectivity>0&&(_.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(_.iridescence.value=h.iridescence,_.iridescenceIOR.value=h.iridescenceIOR,_.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(_.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,_.iridescenceMapTransform)),h.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),h.transmission>0&&(_.transmission.value=h.transmission,_.transmissionSamplerMap.value=d.texture,_.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(_.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,_.transmissionMapTransform)),_.thickness.value=h.thickness,h.thicknessMap&&(_.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=h.attenuationDistance,_.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(_.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(_.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=h.specularIntensity,_.specularColor.value.copy(h.specularColor),h.specularColorMap&&(_.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,_.specularColorMapTransform)),h.specularIntensityMap&&(_.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,_.specularIntensityMapTransform))}function v(_,h){h.matcap&&(_.matcap.value=h.matcap)}function E(_,h){const d=e.get(h).light;_.referencePosition.value.setFromMatrixPosition(d.matrixWorld),_.nearDistance.value=d.shadow.camera.near,_.farDistance.value=d.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function l2(t,e,n,i){let r={},s={};function o(d,S){const M=S.program;i.uniformBlockBinding(d,M,r[d.id])}function a(d,S){let M=r[d.id];M===void 0&&(v(d),M=l(d),r[d.id]=M,d.addEventListener("dispose",_));const y=S.program;i.updateUBOMapping(d,y);const w=e.render.frame;s[d.id]!==w&&(u(d),s[d.id]=w)}function l(d){const S=t.createBuffer(),M=d.__size,y=d.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,M,y),t.bindBuffer(t.UNIFORM_BUFFER,null),S}function u(d){const S=r[d.id],M=d.uniforms,y=d.__cache;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let w=0,m=M.length;w<m;w++){const x=M[w];if(Array.isArray(x))for(let b=0,A=x.length;b<A;b++)f(x[b],w,b,y);else f(x,w,0,y)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(d,S,M,y){if(c(d,S,M,y)===!0){const w=d.__offset,m=d.value;if(Array.isArray(m)){let x=0;for(let b=0;b<m.length;b++){const A=m[b],C=E(A,!0);p(A,d.__data,x),x+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else p(m,d.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,w,d.__data)}}function p(d,S,M){typeof d=="number"||typeof d=="boolean"?S[M]=d:d.isMatrix3?(S[M]=d.elements[0],S[M+1]=d.elements[1],S[M+2]=d.elements[2],S[M+3]=0,S[M+4]=d.elements[3],S[M+5]=d.elements[4],S[M+6]=d.elements[5],S[M+7]=0,S[M+8]=d.elements[6],S[M+9]=d.elements[7],S[M+10]=d.elements[8],S[M+11]=0):ArrayBuffer.isView(d)?S.set(d.subarray(0,S.length-M),M):d.toArray(S,M)}function c(d,S,M,y){const w=d.value,m=S+"_"+M;if(Array.isArray(w)){y[m]===void 0&&(y[m]=[]);const x=y[m];let b=!1;for(let A=0;A<w.length;A++)g(w[A],x,A)===!0&&(b=!0);return b}return g(w,y,m)}function g(d,S,M){if(S[M]===void 0)return typeof d=="number"||typeof d=="boolean"?S[M]=d:ArrayBuffer.isView(d)?S[M]=d.slice():S[M]=d.clone(),!0;{const y=S[M];if(typeof d=="number"||typeof d=="boolean"){if(y!==d)return S[M]=d,!0}else{if(ArrayBuffer.isView(d))return!0;if(y.equals(d)===!1)return y.copy(d),!0}}return!1}function v(d){const S=d.uniforms;let M=0;const y=16;for(let m=0,x=S.length;m<x;m++){const b=Array.isArray(S[m])?S[m]:[S[m]];for(let A=0,C=b.length;A<C;A++){const D=b[A],N=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(S[m])||Array.isArray(D.value);let I=M;for(let O=0,z=N.length;O<z;O++){const k=N[O],W=E(k,P),Z=M%y,ae=Z%W.boundary,Fe=Z+ae;M+=ae,Fe!==0&&y-Fe<W.storage&&(M+=y-Fe),O===0&&(I=M),M+=W.storage}const H=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new H((M-I)/Float32Array.BYTES_PER_ELEMENT),D.__offset=I}}const w=M%y;return w>0&&(M+=y-w),d.__size=M,d.__cache={},this}function E(d,S){const M={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(M.boundary=4,M.storage=4):d.isVector2?(M.boundary=8,M.storage=8):d.isVector3||d.isColor?(M.boundary=16,M.storage=12):d.isVector4?(M.boundary=16,M.storage=16):d.isMatrix3?(M.boundary=16,M.storage=48):d.isMatrix4?(M.boundary=16,M.storage=64):d.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(d)?(M.boundary=16,M.storage=d.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",d),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function _(d){const S=d.target;S.removeEventListener("dispose",_),t.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function h(){for(const d in r)t.deleteBuffer(r[d]);r={},s={}}return{bind:o,update:a,dispose:h}}const u2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ii=null;function c2(){return Ii===null&&(Ii=new $_(u2,16,16,ms,Ln),Ii.name="DFG_LUT",Ii.minFilter=On,Ii.magFilter=On,Ii.wrapS=ir,Ii.wrapT=ir,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}class f2{constructor(e={}){const{canvas:n=Cy(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:c=!1,outputBufferType:g=Zn}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=o;const E=g,_=new Set([vp,gp,mp]),h=new Set([Zn,Wi,Fa,ho,hp,dp]),d=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let y=null,w=null;const m=[],x=[];let b=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let C=!1,D=null,N=null,P=null,I=null;this._outputColorSpace=Rn;let H=0,O=0,z=null,k=-1,W=null;const Z=new Ot,ae=new Ot;let Fe=null;const j=new Ae(0);let he=0,Me=n.width,ve=n.height,_e=1,Oe=null,xt=null;const ke=new Ot(0,0,Me,ve),Ze=new Ot(0,0,Me,ve);let Ye=!1;const ze=new ka,lt=new yp;let Tt=!1,qe=!1;const ht=new Mt,we=new V,Re=new Ot,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Be=!1;function Qe(){return z===null?_e:1}let G=i;function At(R,B){return n.getContext(R,B)}let Je,pt,ge,ut,be,He,L,T,Y,se,ie,de,pe,ee,ne,ue,U,te,J,me,fe,F,K;try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${rp}`),n.addEventListener("webglcontextlost",oe,!1),n.addEventListener("webglcontextrestored",Pe,!1),n.addEventListener("webglcontextcreationerror",ce,!1),G===null){const B="webgl2";if(G=At(B,R),G===null)throw At(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(R){throw n.removeEventListener("webglcontextlost",oe,!1),n.removeEventListener("webglcontextrestored",Pe,!1),n.removeEventListener("webglcontextcreationerror",ce,!1),ft("WebGLRenderer: "+R.message),R}function re(){Je=new pT(G),Je.init(),fe=new t2(G,Je),pt=new iT(G,Je,e,fe),ge=new jA(G,Je),pt.reversedDepthBuffer&&c&&ge.buffers.depth.setReversed(!0),N=G.createFramebuffer(),P=G.createFramebuffer(),I=G.createFramebuffer(),ut=new vT(G),be=new BA,He=new e2(G,Je,ge,be,pt,fe,ut),L=new dT(A),T=new x1(G),F=new tT(G,T),Y=new mT(G,T,ut,F),se=new xT(G,Y,T,F,ut),te=new _T(G,pt,He),ne=new rT(be),ie=new kA(A,L,Je,pt,F,ne),de=new a2(A,be),pe=new HA,ee=new qA(Je),U=new eT(A,L,ge,se,v,l),ue=new JA(A,se,pt),K=new l2(G,ut,pt,ge),J=new nT(G,Je,ut),me=new gT(G,Je,ut),ut.programs=ie.programs,A.capabilities=pt,A.extensions=Je,A.properties=be,A.renderLists=pe,A.shadowMap=ue,A.state=ge,A.info=ut}E!==Zn&&(b=new MT(E,n.width,n.height,a,r,s));const X=new s2(A,G);this.xr=X,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const R=Je.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Je.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(R){R!==void 0&&(_e=R,this.setSize(Me,ve,!1))},this.getSize=function(R){return R.set(Me,ve)},this.setSize=function(R,B,Q=!0){if(X.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=R,ve=B,n.width=Math.floor(R*_e),n.height=Math.floor(B*_e),Q===!0&&(n.style.width=R+"px",n.style.height=B+"px"),b!==null&&b.setSize(n.width,n.height),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(Me*_e,ve*_e).floor()},this.setDrawingBufferSize=function(R,B,Q){Me=R,ve=B,_e=Q,n.width=Math.floor(R*Q),n.height=Math.floor(B*Q),this.setViewport(0,0,R,B)},this.setEffects=function(R){if(E===Zn){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let B=0;B<R.length;B++)if(R[B].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Z)},this.getViewport=function(R){return R.copy(ke)},this.setViewport=function(R,B,Q,q){R.isVector4?ke.set(R.x,R.y,R.z,R.w):ke.set(R,B,Q,q),ge.viewport(Z.copy(ke).multiplyScalar(Qe()).round())},this.getScissor=function(R){return R.copy(Ze)},this.setScissor=function(R,B,Q,q){R.isVector4?Ze.set(R.x,R.y,R.z,R.w):Ze.set(R,B,Q,q),ge.scissor(ae.copy(Ze).multiplyScalar(Qe()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(R){ge.setScissorTest(Ye=R)},this.setOpaqueSort=function(R){Oe=R},this.setTransparentSort=function(R){xt=R},this.getClearColor=function(R){return R.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,Q=!0){let q=0;if(R){let $=!1;if(z!==null){const Se=z.texture.format;$=_.has(Se)}if($){const Se=z.texture.type,Le=h.has(Se),xe=U.getClearColor(),Te=U.getClearAlpha(),Ie=xe.r,Xe=xe.g,et=xe.b;Le?(d[0]=Ie,d[1]=Xe,d[2]=et,d[3]=Te,G.clearBufferuiv(G.COLOR,0,d)):(S[0]=Ie,S[1]=Xe,S[2]=et,S[3]=Te,G.clearBufferiv(G.COLOR,0,S))}else q|=G.COLOR_BUFFER_BIT}B&&(q|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&G.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){n.removeEventListener("webglcontextlost",oe,!1),n.removeEventListener("webglcontextrestored",Pe,!1),n.removeEventListener("webglcontextcreationerror",ce,!1),U.dispose(),pe.dispose(),ee.dispose(),He.dispose(),be.dispose(),L.dispose(),se.dispose(),Y.dispose(),F.dispose(),K.dispose(),ie.dispose(),X.dispose(),X.removeEventListener("sessionstart",Yi),X.removeEventListener("sessionend",Li),Vt.stop()};function oe(R){R.preventDefault(),i0("WebGLRenderer: Context Lost."),C=!0}function Pe(){i0("WebGLRenderer: Context Restored."),C=!1;const R=ut.autoReset,B=ue.enabled,Q=ue.autoUpdate,q=ue.needsUpdate,$=ue.type;re(),ut.autoReset=R,ue.enabled=B,ue.autoUpdate=Q,ue.needsUpdate=q,ue.type=$}function ce(R){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function $e(R){const B=R.target;B.removeEventListener("dispose",$e),yt(B)}function yt(R){Ct(R),be.remove(R)}function Ct(R){const B=be.get(R).programs;B!==void 0&&(B.forEach(function(Q){ie.releaseProgram(Q)}),R.isShaderMaterial&&ie.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,Q,q,$,Se){B===null&&(B=Ge);const Le=$.isMesh&&$.matrixWorld.determinantAffine()<0,xe=_x(R,B,Q,q,$);ge.setMaterial(q,Le);let Te=Q.index,Ie=1;if(q.wireframe===!0){if(Te=Y.getWireframeAttribute(Q),Te===void 0)return;Ie=2}const Xe=Q.drawRange,et=Q.attributes.position;let De=Xe.start*Ie,tt=(Xe.start+Xe.count)*Ie;Se!==null&&(De=Math.max(De,Se.start*Ie),tt=Math.min(tt,(Se.start+Se.count)*Ie)),Te!==null?(De=Math.max(De,0),tt=Math.min(tt,Te.count)):et!=null&&(De=Math.max(De,0),tt=Math.min(tt,et.count));const Wt=tt-De;if(Wt<0||Wt===1/0)return;F.setup($,q,xe,Q,Te);let Et,St=J;if(Te!==null&&(Et=T.get(Te),St=me,St.setIndex(Et)),$.isMesh)q.wireframe===!0?(ge.setLineWidth(q.wireframeLinewidth*Qe()),St.setMode(G.LINES)):St.setMode(G.TRIANGLES);else if($.isLine){let fn=q.linewidth;fn===void 0&&(fn=1),ge.setLineWidth(fn*Qe()),$.isLineSegments?St.setMode(G.LINES):$.isLineLoop?St.setMode(G.LINE_LOOP):St.setMode(G.LINE_STRIP)}else $.isPoints?St.setMode(G.POINTS):$.isSprite&&St.setMode(G.TRIANGLES);if($.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))St.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const fn=$._multiDrawStarts,Ne=$._multiDrawCounts,yn=$._multiDrawCount,ct=Te?T.get(Te).bytesPerElement:1,Yr=be.get(q).currentProgram.getUniforms();for(let hn=0;hn<yn;hn++)Yr.setValue(G,"_gl_DrawID",hn),St.render(fn[hn]/ct,Ne[hn])}else if($.isInstancedMesh)St.renderInstances(De,Wt,$.count);else if(Q.isInstancedBufferGeometry){const fn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ne=Math.min(Q.instanceCount,fn);St.renderInstances(De,Wt,Ne)}else St.render(De,Wt)};function Gt(R,B,Q,q){D!==null&&R.isNodeMaterial&&D.setObject(q,R),Tt===!0&&ne.setState(R,Q,!1),R.transparent===!0&&R.side===Bi&&R.forceSinglePass===!1?(R.side=Pn,R.needsUpdate=!0,Ro(R,B,q),R.side=ds,R.needsUpdate=!0,Ro(R,B,q),R.side=Bi):Ro(R,B,q)}this.compile=function(R,B,Q=null){Q===null&&(Q=R),D!==null&&D.renderStart(R,B,Q),w=ee.get(Q),w.init(B),x.push(w),Q.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),R!==Q&&R.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),qe=this.localClippingEnabled,Tt=ne.init(this.clippingPlanes,qe),Tt===!0&&ne.setGlobalState(this.clippingPlanes,B),D!==null&&ue.render(w.state.shadowsArray,Q,B);const q=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Se=$.material;if(Se)if(Array.isArray(Se))for(let Le=0;Le<Se.length;Le++){const xe=Se[Le];Gt(xe,Q,B,$),q.add(xe)}else Gt(Se,Q,B,$),q.add(Se)}),w=x.pop(),D!==null&&D.renderEnd(),q},this.compileAsync=function(R,B,Q=null){const q=this.compile(R,B,Q);return new Promise($=>{function Se(){if(q.forEach(function(Le){const Te=be.get(Le).currentProgram;(Te===void 0||Te.isReady())&&q.delete(Le)}),q.size===0){$(R);return}setTimeout(Se,10)}Je.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Mn=null;function Gn(R){Mn&&Mn(R)}function Yi(){Vt.stop()}function Li(){Vt.start()}const Vt=new rx;Vt.setAnimationLoop(Gn),typeof self<"u"&&Vt.setContext(self),this.setAnimationLoop=function(R){Mn=R,X.setAnimationLoop(R),R===null?Vt.stop():Vt.start()},X.addEventListener("sessionstart",Yi),X.addEventListener("sessionend",Li),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(R,B);const Q=X.enabled===!0&&X.isPresenting===!0,q=b!==null&&(z===null||Q)&&b.begin(A,z);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(X.cameraAutoUpdate===!0&&X.updateCamera(B),B=X.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,B,z),w=ee.get(R,x.length),w.init(B),w.state.textureUnits=He.getTextureUnits(),x.push(w),ht.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?lt.setFromArrayCamera(B):ze.setFromProjectionMatrix(ht,Ti,B.reversedDepth),qe=this.localClippingEnabled,Tt=ne.init(this.clippingPlanes,qe),y=pe.get(R,m.length),y.init(),m.push(y),this.info.render.frame++,X.enabled===!0&&X.isPresenting===!0){const Le=A.xr.getDepthSensingMesh();Le!==null&&Vn(Le,B,-1/0,A.sortObjects)}Vn(R,B,0,A.sortObjects),y.finish(),D!==null&&D.updateLights(w.state.lightsArray),A.sortObjects===!0&&y.sort(Oe,xt),Be=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Be&&U.addToRenderList(y,R),this.info.autoReset===!0&&this.info.reset(),Tt===!0&&ne.beginShadows();const $=w.state.shadowsArray;if(ue.render($,R,B),Tt===!0&&ne.endShadows(),(q&&b.hasRenderPass())===!1){const Le=y.opaque,xe=y.transmissive;if(w.setupLights(),B.isArrayCamera){const Te=B.cameras;if(xe.length>0)for(let Ie=0,Xe=Te.length;Ie<Xe;Ie++){const et=Te[Ie];ni(Le,xe,R,et)}Be&&U.render(R);for(let Ie=0,Xe=Te.length;Ie<Xe;Ie++){const et=Te[Ie];hi(y,R,et,et.viewport)}}else xe.length>0&&ni(Le,xe,R,B),Be&&U.render(R),hi(y,R,B)}z!==null&&O===0&&(He.updateMultisampleRenderTarget(z),He.updateRenderTargetMipmap(z)),q&&b.end(A),R.isScene===!0&&R.onAfterRender(A,R,B),F.resetDefaultState(),k=-1,W=null,x.pop(),x.length>0?(w=x[x.length-1],He.setTextureUnits(w.state.textureUnits),Tt===!0&&ne.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,m.pop(),m.length>0?y=m[m.length-1]:y=null,D!==null&&D.renderEnd()};function Vn(R,B,Q,q){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)Q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){const Le=B.isArrayCamera?lt:ze;if(!R.frustumCulled||R.intersectsFrustum(Le)){q&&Re.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ht);const xe=se.update(R),Te=R.material;Te.visible&&y.push(R,xe,Te,Q,Re.z,null,B)}}else if(R.isMesh||R.isLine||R.isPoints){const Le=B.isArrayCamera?lt:ze;if(!R.frustumCulled||R.intersectsFrustum(Le)){const xe=se.update(R),Te=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Re.copy(R.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Re.copy(xe.boundingSphere.center)),Re.applyMatrix4(R.matrixWorld).applyMatrix4(ht)),Array.isArray(Te)){const Ie=xe.groups;for(let Xe=0,et=Ie.length;Xe<et;Xe++){const De=Ie[Xe],tt=Te[De.materialIndex];tt&&tt.visible&&y.push(R,xe,tt,Q,Re.z,De,B)}}else Te.visible&&y.push(R,xe,Te,Q,Re.z,null,B)}}}const Se=R.children;for(let Le=0,xe=Se.length;Le<xe;Le++)Vn(Se[Le],B,Q,q)}function hi(R,B,Q,q){const{opaque:$,transmissive:Se,transparent:Le}=R;w.setupLightsView(Q),Tt===!0&&ne.setGlobalState(A.clippingPlanes,Q),q&&ge.viewport(Z.copy(q)),$.length>0&&di($,B,Q),Se.length>0&&di(Se,B,Q),Le.length>0&&di(Le,B,Q),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function ni(R,B,Q,q){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){const De=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new Dn(1,1,{generateMipmaps:!0,type:De?Ln:Zn,minFilter:Cr,samples:Math.max(4,pt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}const Se=w.state.transmissionRenderTarget[q.id],Le=q.viewport||Z;Se.setSize(Le.z*A.transmissionResolutionScale,Le.w*A.transmissionResolutionScale);const xe=A.getRenderTarget(),Te=A.getActiveCubeFace(),Ie=A.getActiveMipmapLevel();A.setRenderTarget(Se),A.getClearColor(j),he=A.getClearAlpha(),he<1&&A.setClearColor(16777215,.5),A.clear(),Be&&U.render(Q);const Xe=A.toneMapping;A.toneMapping=sr;const et=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),Tt===!0&&ne.setGlobalState(A.clippingPlanes,q),di(R,Q,q),He.updateMultisampleRenderTarget(Se),He.updateRenderTargetMipmap(Se),Je.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let tt=0,Wt=B.length;tt<Wt;tt++){const Et=B[tt],{object:St,geometry:fn,material:Ne,group:yn}=Et;if(Ne.side===Bi&&St.layers.test(q.layers)){const ct=Ne.side;Ne.side=Pn,Ne.needsUpdate=!0,Fp(St,Q,q,fn,Ne,yn),Ne.side=ct,Ne.needsUpdate=!0,De=!0}}De===!0&&(He.updateMultisampleRenderTarget(Se),He.updateRenderTargetMipmap(Se))}A.setRenderTarget(xe,Te,Ie),A.setClearColor(j,he),et!==void 0&&(q.viewport=et),A.toneMapping=Xe}function di(R,B,Q){const q=B.isScene===!0?B.overrideMaterial:null;for(let $=0,Se=R.length;$<Se;$++){const Le=R[$],{object:xe,geometry:Te,group:Ie}=Le;let Xe=Le.material;Xe.allowOverride===!0&&q!==null&&(Xe=q),xe.layers.test(Q.layers)&&Fp(xe,B,Q,Te,Xe,Ie)}}function Fp(R,B,Q,q,$,Se){D!==null&&$.isNodeMaterial&&D.setObject(R,$),R.onBeforeRender(A,B,Q,q,$,Se),R.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(A,B,Q,q,R,Se),$.transparent===!0&&$.side===Bi&&$.forceSinglePass===!1?($.side=Pn,$.needsUpdate=!0,A.renderBufferDirect(Q,B,q,$,R,Se),$.side=ds,$.needsUpdate=!0,A.renderBufferDirect(Q,B,q,$,R,Se),$.side=Bi):A.renderBufferDirect(Q,B,q,$,R,Se),R.onAfterRender(A,B,Q,q,$,Se)}function Op(R){let B=0;for(const Q of R)Q.texture!==null&&B++;return B}function Ro(R,B,Q){B.isScene!==!0&&(B=Ge);const q=be.get(R),$=w.state.lights,Se=w.state.shadowsArray,Le=$.state.version,xe=ie.getParameters(R,$.state,Se,B,Q,w.state.lightProbeGridArray),Te=ie.getProgramCacheKey(xe);let Ie=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;const Xe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=L.get(R.envMap||q.environment,Xe),q.envMapRotation=q.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Ie===void 0&&(R.addEventListener("dispose",$e),Ie=new Map,q.programs=Ie,q.programVariants=new Map);let et=Ie.get(Te);if(et!==void 0){if(q.currentProgram===et&&q.lightsStateVersion===Le)return Bp(R,xe),et}else xe.uniforms=ie.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,Q,xe),R.onBeforeCompile(xe,A),et=ie.acquireProgram(xe,Te),Ie.set(Te,et),q.uniforms=xe.uniforms;const De=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(De.clippingPlanes=ne.uniform),Bp(R,xe),q.needsLights=Sx(R),q.lightsStateVersion=Le,q.needsLights&&(De.ambientLightColor.value=$.state.ambient,De.lightProbe.value=$.state.probe,De.sunLights.value=$.state.sun,De.sunLightShadows.value=$.state.sunShadow,De.directionalLights.value=$.state.directional,De.directionalLightShadows.value=$.state.directionalShadow,De.spotLights.value=$.state.spot,De.spotLightShadows.value=$.state.spotShadow,De.rectAreaLights.value=$.state.rectArea,De.ltc_1.value=$.state.rectAreaLTC1,De.ltc_2.value=$.state.rectAreaLTC2,De.pointLights.value=$.state.point,De.pointLightShadows.value=$.state.pointShadow,De.hemisphereLights.value=$.state.hemi,De.sunShadowMatrix.value=$.state.sunShadowMatrix,De.sunShadowCascade.value=$.state.sunShadowCascade,De.directionalShadowMatrix.value=$.state.directionalShadowMatrix,De.spotLightMatrix.value=$.state.spotLightMatrix,De.spotLightMap.value=$.state.spotLightMap,De.pointShadowMatrix.value=$.state.pointShadowMatrix),q.numLightProbeGrids=Op(w.state.lightProbeGridArray),q.currentProgram=et,q.uniformsList=null,et}function vx(R,B,Q,q,$){const Se=be.get(R),Le=Se.currentProgram.id+","+q+","+$;let xe=Se.programVariants.get(Le);return xe===void 0?(xe=Ro(R,B,Q),Se.programVariants.set(Le,xe)):(Se.currentProgram=xe,Se.uniformsList=null,Se.outputColorSpace=q,Se.toneMapping=$),xe}function kp(R){if(R.uniformsList===null){const B=R.currentProgram.getUniforms();R.uniformsList=hu.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function Bp(R,B){const Q=be.get(R);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function _x(R,B,Q,q,$){B.isScene!==!0&&(B=Ge),He.resetTextureUnits();const Se=B.fog,Le=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,xe=z===null?A.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:it.workingColorSpace,Te=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ie=L.get(q.envMap||Le,Te),Xe=q.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,et=!!Q.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),De=!!Q.morphAttributes.position,tt=!!Q.morphAttributes.normal,Wt=!!Q.morphAttributes.color;let Et=sr;q.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Et=A.toneMapping);const St=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,fn=St!==void 0?St.length:0,Ne=be.get(q),yn=w.state.lights;if(Tt===!0&&(qe===!0||R!==W)){const Nt=R===W&&q.id===k;ne.setState(q,R,Nt)}let ct=!1,Yr=!1;q.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==yn.state.version||$.isBatchedMesh&&Ne.batching===!1||!$.isBatchedMesh&&Ne.batching===!0||$.isBatchedMesh&&Ne.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ne.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ne.instancing===!1||!$.isInstancedMesh&&Ne.instancing===!0||$.isSkinnedMesh&&Ne.skinning===!1||!$.isSkinnedMesh&&Ne.skinning===!0||$.isInstancedMesh&&Ne.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ne.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ne.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ne.instancingMorph===!1&&$.morphTexture!==null||Ne.envMap!==Ie||q.fog===!0&&Ne.fog!==Se||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ne.numPlanes||Ne.numIntersection!==ne.numIntersection)||Ne.vertexAlphas!==Xe||Ne.vertexTangents!==et||Ne.morphTargets!==De||Ne.morphNormals!==tt||Ne.morphColors!==Wt||Ne.morphTargetsCount!==fn||Ne.numLightProbeGrids!==Op(w.state.lightProbeGridArray)?ct=!0:(Ne.outputColorSpace!==xe||Ne.toneMapping!==Et)&&(Yr=!0):(ct=!0,Ne.__version=q.version);let hn=Ne.currentProgram;(ct===!0||Yr===!0)&&(hn=Yr===!0?vx(q,B,$,xe,Et):Ro(q,B,$),D&&q.isNodeMaterial&&D.onUpdateProgram(q,hn,Ne));let Ka=!1,dr=!1,qr=!1;const st=hn.getUniforms(),sn=Ne.uniforms;if(ge.useProgram(hn.program)&&(Ka=!0,dr=!0,qr=!0),q.id!==k&&(k=q.id,dr=!0),Ka||W!==R){ge.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),st.setValue(G,"projectionMatrix",R.projectionMatrix),st.setValue(G,"viewMatrix",R.matrixWorldInverse);const jt=st.map.cameraPosition;jt!==void 0&&jt.setValue(G,we.setFromMatrixPosition(R.matrixWorld)),pt.logarithmicDepthBuffer&&st.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&st.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),W!==R&&(W=R,dr=!0,qr=!0)}if(Ne.needsLights&&(yn.state.sunShadowMap.length>0&&st.setValue(G,"sunShadowMap",yn.state.sunShadowMap,He),yn.state.directionalShadowMap.length>0&&st.setValue(G,"directionalShadowMap",yn.state.directionalShadowMap,He),yn.state.spotShadowMap.length>0&&st.setValue(G,"spotShadowMap",yn.state.spotShadowMap,He),yn.state.pointShadowMap.length>0&&st.setValue(G,"pointShadowMap",yn.state.pointShadowMap,He)),$.isSkinnedMesh){st.setOptional(G,$,"bindMatrix"),st.setOptional(G,$,"bindMatrixInverse");const Nt=$.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),st.setValue(G,"boneTexture",Nt.boneTexture,He))}$.isBatchedMesh&&(st.setOptional(G,$,"batchingTexture"),st.setValue(G,"batchingTexture",$._matricesTexture,He),st.setOptional(G,$,"batchingIdTexture"),st.setValue(G,"batchingIdTexture",$._indirectTexture,He),st.setOptional(G,$,"batchingColorTexture"),$._colorsTexture!==null&&st.setValue(G,"batchingColorTexture",$._colorsTexture,He));const pi=Q.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&te.update($,Q,hn),(dr||Ne.receiveShadow!==$.receiveShadow)&&(Ne.receiveShadow=$.receiveShadow,st.setValue(G,"receiveShadow",$.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(sn.envMapIntensity.value=B.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=c2()),dr){if(st.setValue(G,"toneMappingExposure",A.toneMappingExposure),Ne.needsLights&&xx(sn,qr),Se&&q.fog===!0&&de.refreshFogUniforms(sn,Se),de.refreshMaterialUniforms(sn,q,_e,ve,w.state.transmissionRenderTarget[R.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){const Nt=M;let jt=0;for(const qi of w.state.lightProbeGridArray)qi.texture!==null&&(Nt.textures[jt]=qi.texture,Nt.min[jt]=qi.boundingBox.min,Nt.max[jt]=qi.boundingBox.max,Nt.resolution[jt]=qi.resolution,jt++);for(const qi in Nt)Nt[qi].length=jt;sn.probesSH.value=Nt.textures,sn.probesMin.value=Nt.min,sn.probesMax.value=Nt.max,sn.probesResolution.value=Nt.resolution}hu.upload(G,kp(Ne),sn,He)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(hu.upload(G,kp(Ne),sn,He),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&st.setValue(G,"center",$.center),st.setValue(G,"modelViewMatrix",$.modelViewMatrix),st.setValue(G,"normalMatrix",$.normalMatrix),st.setValue(G,"modelMatrix",$.matrixWorld),q.uniformsGroups!==void 0){const Nt=q.uniformsGroups;for(let jt=0,qi=Nt.length;jt<qi;jt++){const Hp=Nt[jt];K.update(Hp,hn),K.bind(Hp,hn)}}return hn}function xx(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.sunLights.needsUpdate=B,R.sunLightShadows.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function Sx(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(R,B,Q){const q=be.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),be.get(R.texture).__webglTexture=B,be.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Q,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){const Q=be.get(R);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,Q=0){z=R,H=B,O=Q;let q=null,$=!1,Se=!1;if(R){const xe=be.get(R);if(xe.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(G.FRAMEBUFFER,xe.__webglFramebuffer),Z.copy(R.viewport),ae.copy(R.scissor),Fe=R.scissorTest,ge.viewport(Z),ge.scissor(ae),ge.setScissorTest(Fe),k=-1;return}else if(xe.__webglFramebuffer===void 0)He.setupRenderTarget(R);else if(xe.__hasExternalTextures)He.rebindTextures(R,be.get(R.texture).__webglTexture,be.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Xe=R.depthTexture;if(xe.__boundDepthTexture!==Xe){if(Xe!==null&&be.has(Xe)&&(R.width!==Xe.image.width||R.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(R)}}const Te=R.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(Se=!0);const Ie=be.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ie[B])?q=Ie[B][Q]:q=Ie[B],$=!0):R.samples>0&&He.useMultisampledRTT(R)===!1?q=be.get(R).__webglMultisampledFramebuffer:Array.isArray(Ie)?q=Ie[Q]:q=Ie,Z.copy(R.viewport),ae.copy(R.scissor),Fe=R.scissorTest}else Z.copy(ke).multiplyScalar(_e).floor(),ae.copy(Ze).multiplyScalar(_e).floor(),Fe=Ye;if(Q!==0&&(q=N),ge.bindFramebuffer(G.FRAMEBUFFER,q)&&ge.drawBuffers(R,q),ge.viewport(Z),ge.scissor(ae),ge.setScissorTest(Fe),$){const xe=be.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+B,xe.__webglTexture,Q)}else if(Se){const xe=B;for(let Te=0;Te<R.textures.length;Te++){const Ie=be.get(R.textures[Te]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Te,Ie.__webglTexture,Q,xe)}}else if(R!==null&&Q!==0){const xe=be.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,xe.__webglTexture,Q)}k=-1};function zp(R){const B=be.get(R);return(B.__readFormat!==R.format||B.__readType!==R.type)&&(B.__readFormat=R.format,B.__readType=R.type,B.__formatReadable=pt.textureFormatReadable(R.format),B.__typeReadable=pt.textureTypeReadable(R.type)),B}this.readRenderTargetPixels=function(R,B,Q,q,$,Se,Le,xe=0){if(!(R&&R.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=be.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(Te=Te[Le],Array.isArray(Te)&&(Te=Te[0])),Te){ge.bindFramebuffer(G.FRAMEBUFFER,Te);try{const Ie=R.textures[xe],Xe=Ie.format,et=Ie.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+xe);const De=zp(Ie);if(De.__formatReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-q&&Q>=0&&Q<=R.height-$&&G.readPixels(B,Q,q,$,fe.convert(Xe),fe.convert(et),Se)}finally{const Ie=z!==null?be.get(z).__webglFramebuffer:null;ge.bindFramebuffer(G.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(R,B,Q,q,$,Se,Le,xe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=be.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(Te=Te[Le],Array.isArray(Te)&&(Te=Te[0])),Te)if(B>=0&&B<=R.width-q&&Q>=0&&Q<=R.height-$){ge.bindFramebuffer(G.FRAMEBUFFER,Te);const Ie=R.textures[xe],Xe=Ie.format,et=Ie.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+xe);const De=zp(Ie);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,tt),G.bufferData(G.PIXEL_PACK_BUFFER,Se.byteLength,G.STREAM_READ),G.readPixels(B,Q,q,$,fe.convert(Xe),fe.convert(et),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);const Wt=z!==null?be.get(z).__webglFramebuffer:null;ge.bindFramebuffer(G.FRAMEBUFFER,Wt);const Et=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Py(G,Et,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,tt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Se),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(tt),G.deleteSync(Et),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,Q=0){const q=Math.pow(2,-Q),$=Math.floor(R.image.width*q),Se=Math.floor(R.image.height*q),Le=B!==null?B.x:0,xe=B!==null?B.y:0;He.setTexture2D(R,0),G.copyTexSubImage2D(G.TEXTURE_2D,Q,0,0,Le,xe,$,Se),ge.unbindTexture()},this.copyTextureToTexture=function(R,B,Q=null,q=null,$=0,Se=0){let Le,xe,Te,Ie,Xe,et,De,tt,Wt;const Et=R.isCompressedTexture?R.mipmaps[Se]:R.image;if(Q!==null)Le=Q.max.x-Q.min.x,xe=Q.max.y-Q.min.y,Te=Q.isBox3?Q.max.z-Q.min.z:1,Ie=Q.min.x,Xe=Q.min.y,et=Q.isBox3?Q.min.z:0;else{const st=Math.pow(2,-$);Le=Math.floor(Et.width*st),xe=Math.floor(Et.height*st),R.isDataArrayTexture?Te=Et.depth:R.isData3DTexture?Te=Math.floor(Et.depth*st):Te=1,Ie=0,Xe=0,et=0}q!==null?(De=q.x,tt=q.y,Wt=q.z):(De=0,tt=0,Wt=0);const St=fe.convert(B.format),fn=fe.convert(B.type);let Ne;B.isData3DTexture?(He.setTexture3D(B,0),Ne=G.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(He.setTexture2DArray(B,0),Ne=G.TEXTURE_2D_ARRAY):(He.setTexture2D(B,0),Ne=G.TEXTURE_2D),ge.activeTexture(G.TEXTURE0),ge.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,B.flipY),ge.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ge.pixelStorei(G.UNPACK_ALIGNMENT,B.unpackAlignment);const yn=ge.getParameter(G.UNPACK_ROW_LENGTH),ct=ge.getParameter(G.UNPACK_IMAGE_HEIGHT),Yr=ge.getParameter(G.UNPACK_SKIP_PIXELS),hn=ge.getParameter(G.UNPACK_SKIP_ROWS),Ka=ge.getParameter(G.UNPACK_SKIP_IMAGES);ge.pixelStorei(G.UNPACK_ROW_LENGTH,Et.width),ge.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Et.height),ge.pixelStorei(G.UNPACK_SKIP_PIXELS,Ie),ge.pixelStorei(G.UNPACK_SKIP_ROWS,Xe),ge.pixelStorei(G.UNPACK_SKIP_IMAGES,et);const dr=R.isDataArrayTexture||R.isData3DTexture,qr=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){const st=be.get(R),sn=be.get(B),pi=be.get(st.__renderTarget),Nt=be.get(sn.__renderTarget);ge.bindFramebuffer(G.READ_FRAMEBUFFER,pi.__webglFramebuffer),ge.bindFramebuffer(G.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let jt=0;jt<Te;jt++)dr&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,be.get(R).__webglTexture,$,et+jt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,be.get(B).__webglTexture,Se,Wt+jt)),G.blitFramebuffer(Ie,Xe,Ie+Le,Xe+xe,De,tt,De+Le,tt+xe,G.DEPTH_BUFFER_BIT,G.NEAREST);ge.bindFramebuffer(G.READ_FRAMEBUFFER,null),ge.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if($!==0||R.isRenderTargetTexture||be.has(R)){const st=be.get(R),sn=be.get(B);ge.bindFramebuffer(G.READ_FRAMEBUFFER,P),ge.bindFramebuffer(G.DRAW_FRAMEBUFFER,I);for(let pi=0;pi<Te;pi++)dr?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,st.__webglTexture,$,et+pi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,st.__webglTexture,$),qr?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,sn.__webglTexture,Se,Wt+pi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,sn.__webglTexture,Se),$!==0?G.blitFramebuffer(Ie,Xe,Ie+Le,Xe+xe,De,tt,De+Le,tt+xe,G.COLOR_BUFFER_BIT,G.NEAREST):qr?G.copyTexSubImage3D(Ne,Se,De,tt,Wt+pi,Ie,Xe,Le,xe):G.copyTexSubImage2D(Ne,Se,De,tt,Ie,Xe,Le,xe);ge.bindFramebuffer(G.READ_FRAMEBUFFER,null),ge.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else qr?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(Ne,Se,De,tt,Wt,Le,xe,Te,St,fn,Et.data):B.isCompressedArrayTexture?G.compressedTexSubImage3D(Ne,Se,De,tt,Wt,Le,xe,Te,St,Et.data):G.texSubImage3D(Ne,Se,De,tt,Wt,Le,xe,Te,St,fn,Et):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Se,De,tt,Le,xe,St,fn,Et.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Se,De,tt,Et.width,Et.height,St,Et.data):G.texSubImage2D(G.TEXTURE_2D,Se,De,tt,Le,xe,St,fn,Et);ge.pixelStorei(G.UNPACK_ROW_LENGTH,yn),ge.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ct),ge.pixelStorei(G.UNPACK_SKIP_PIXELS,Yr),ge.pixelStorei(G.UNPACK_SKIP_ROWS,hn),ge.pixelStorei(G.UNPACK_SKIP_IMAGES,Ka),Se===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&G.generateMipmap(Ne),ge.unbindTexture()},this.initRenderTarget=function(R){be.get(R).__webglFramebuffer===void 0&&He.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?He.setTextureCube(R,0):R.isData3DTexture?He.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?He.setTexture2DArray(R,0):He.setTexture2D(R,0),ge.unbindTexture()},this.resetState=function(){H=0,O=0,z=null,ge.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),n.unpackColorSpace=it._getUnpackColorSpace()}}const du={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class To{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const h2=new Ap(-1,1,1,-1,0,1);class d2 extends rn{constructor(){super(),this.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new _t([0,2,0,0,2,0],2))}}const p2=new d2;class bp{constructor(e){this._mesh=new mt(p2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,h2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class m2 extends To{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof kn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ba.clone(e.uniforms),this.material=new kn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new bp(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class J0 extends To{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class g2 extends To{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class v2{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new Ue);this._width=i.width,this._height=i.height,n=new Dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ln}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new m2(du),this.copyPass.material.blending=as,this.timer=new g1}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}J0!==void 0&&(o instanceof J0?i=!0:o instanceof g2&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new Ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class _2 extends To{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ae}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const x2={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ae(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class vo extends To{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Ue(e.x,e.y):new Ue(256,256),this.clearColor=new Ae(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Dn(s,o,{type:Ln,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const p=new Dn(s,o,{type:Ln,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+f,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const c=new Dn(s,o,{type:Ln,depthBuffer:!1});c.texture.name="UnrealBloomPass.v"+f,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),s=Math.round(s/2),o=Math.round(o/2)}const a=x2;this.highPassUniforms=Ba.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new kn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Ue(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ba.clone(du.uniforms),this.blendMaterial=new kn({uniforms:this.copyUniforms,vertexShader:du.vertexShader,fragmentShader:du.fragmentShader,premultipliedAlpha:!0,blending:ps,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ae,this._oldClearAlpha=1,this._basic=new bi,this._fsQuad=new bp(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Ue(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=vo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=vo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let o=0;o<e;o++)n.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=n[o],l=o+1<e?n[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new kn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ue(.5,.5)},direction:{value:new Ue(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new kn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}vo.BlurDirectionX=new Ue(1,0);vo.BlurDirectionY=new Ue(0,1);const kl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class S2 extends To{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ba.clone(kl.uniforms),this.material=new ex({name:kl.name,uniforms:this.uniforms,vertexShader:kl.vertexShader,fragmentShader:kl.fragmentShader}),this._fsQuad=new bp(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},it.getTransfer(this._outputColorSpace)===dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===sp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===op?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ap?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===cc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===up?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===cp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===lp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Cp=4096,mx=new Float32Array(Cp);{let t=9137;for(let e=0;e<Cp;e+=1)t=Math.imul(t,1664525)+1013904223|0,mx[e]=((t^t>>>15)>>>0)/4294967295}const jo=(t,e,n)=>mx[(Math.imul(t,1327)^Math.imul(e,2659)^Math.imul(n,3803)^e>>3)&Cp-1],io=t=>t*t*(3-2*t),vt=(t,e,n)=>t+(e-t)*n,Dt=(t,e,n)=>Math.max(e,Math.min(n,t)),It=(t,e,n)=>io(Dt((n-t)/(e-t),0,1));function Ao(t,e,n){const i=Math.floor(t),r=Math.floor(e),s=Math.floor(n),o=io(t-i),a=io(e-r),l=io(n-s),u=f=>vt(vt(jo(i,r,f),jo(i+1,r,f),o),vt(jo(i,r+1,f),jo(i+1,r+1,f),o),a);return vt(u(s),u(s+1),l)}function bn(t,e,n,i){let r=0,s=.5,o=1;for(let a=0;a<i;a+=1)r+=(Ao(t*o,e*o,n*o+a*17)*2-1)*s,s*=.5,o*=2.03;return r}function ai(t,e,n,i){const r=Math.floor(t),s=Math.floor(e),o=io(t-r),a=io(e-s),l=(u,f)=>jo((u%n+n)%n,(f%n+n)%n,i);return vt(vt(l(r,s),l(r+1,s),o),vt(l(r,s+1),l(r+1,s+1),o),a)}function M2(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const _o=[{name:"Washington",sound:"Kick",color:16734780,css:"#ff9a80",action:"secondary",key:"G",button:"LT"},{name:"Jefferson",sound:"Snare",color:16758062,css:"#ffc861",action:"jump",key:"Space",button:"A"},{name:"Roosevelt",sound:"Hi-hat",color:3135668,css:"#6be8cd",action:"dash",key:"Shift",button:"B"},{name:"Lincoln",sound:"Bass",color:7310335,css:"#a9b9ff",action:"use",key:"E",button:"X"}],Ft=4,ot=16,y2=.7,E2={kind:"none"};class w2{constructor(){this.x=0,this.y=0,this.free=!1,this.choice={kind:"pad",row:2,step:0},this.holding=!1,this.held=0,this.paint=null,this.painted="",this.wait=0,this.direction="",this.column=0,this.loose=!1,this.pending=!1,this.hopped=!1,this.travelled=0}reset(){this.choice={kind:"pad",row:2,step:0},this.free=!1,this.holding=!1,this.held=0,this.paint=null,this.painted="",this.pending=!1,this.hopped=!1,this.wait=0,this.direction="",this.column=0}spot(e){const n=this.choice;return n.kind==="pad"?e.pads[n.row*ot+n.step]:n.kind==="head"?e.heads[n.index]:n.kind==="sign"?e.signs[n.index]:n.kind==="sun"?e.sun:null}update(e,n,i,r,s,o){const a=n.held("primary"),l=n.pressed("primary");if(!this.free){const c=this.spot(i);c&&(this.x=c.x,this.y=c.y)}const u=n.look.x,f=n.look.y,p=Math.abs(u)+Math.abs(f)>1e-5;if(p){const c=n.device==="touch"?.0048:n.device==="gamepad"?.0024*(1280/Math.max(500,r)):.0024;this.x=Dt(this.x+u/c,2,r-2),this.y=Dt(this.y-f/c,2,s-2),this.travelled+=(Math.abs(u)+Math.abs(f))/c,this.free=!0,this.hopped=!1,n.device==="keyboard"&&!a&&!n.held("secondary")&&(this.loose=!0)}this.holding&&this.choice.kind==="sun"?p&&o.slide((this.x-i.sunLeft)/Math.max(1,i.sunRight-i.sunLeft)):p&&!(this.choice.kind==="sign"&&this.holding)&&(this.choice=this.under(i)),this.hop(e,n,i,o),l&&(this.travelled=0,n.device==="keyboard"&&!this.loose&&!this.hopped&&this.choice.kind!=="sun"&&this.choice.kind!=="sign"?this.pending=!0:this.press(i,o)),a&&this.holding&&this.keepHolding(e,i,o),a||(this.pending&&this.travelled<5&&this.press(i,o),this.pending=!1,this.holding=!1,this.paint=null,this.painted="",this.held=Math.max(0,this.held-e*4))}press(e,n){const i=this.choice;this.holding=!0,this.held=0,i.kind==="pad"?(this.paint=!e.isOn(i.row,i.step),this.painted=`${i.row}:${i.step}`,n.pad(i.row,i.step,this.paint)):i.kind==="head"?n.head(i.index):i.kind==="sun"&&(n.grab(),this.x=e.sun.x,this.y=e.sun.y)}keepHolding(e,n,i){const r=this.choice;if(r.kind==="pad"&&this.paint!==null){const s=`${r.row}:${r.step}`;s!==this.painted&&(this.painted=s,n.isOn(r.row,r.step)!==this.paint&&i.pad(r.row,r.step,this.paint))}else r.kind==="sign"&&this.held<1&&(this.held=Math.min(1,this.held+e/y2),this.held>=1&&(this.holding=!1,this.held=0,i.sign(r.index)))}under(e){const{x:n,y:i}=this;if(Math.hypot(n-e.sun.x,i-e.sun.y)<Math.max(26,e.sun.w*1.5))return{kind:"sun"};for(let o=0;o<e.signs.length;o+=1){const a=e.signs[o];if(Math.abs(n-a.x)<a.w+3&&Math.abs(i-a.y)<Math.max(12,a.h))return{kind:"sign",index:o}}let r=-1,s=1.45;for(let o=0;o<e.pads.length;o+=1){const a=e.pads[o],l=Math.max(Math.abs(n-a.x)/a.w,Math.abs(i-a.y)/a.h);l<s&&(s=l,r=o)}if(r>=0)return{kind:"pad",row:Math.floor(r/ot),step:r%ot};for(let o=0;o<e.heads.length;o+=1){const a=e.heads[o];if(((n-a.x)/a.w)**2+((i-a.y)/a.h)**2<1.1)return{kind:"head",index:o}}return E2}hop(e,n,i,r){const s=n.move.x,o=n.move.y;if(Math.max(Math.abs(s),Math.abs(o))<.5){this.direction="",this.wait=0;return}const l=Math.abs(s)>Math.abs(o)?s>0?"right":"left":o>0?"up":"down";if(this.choice.kind==="none"&&(this.choice=this.closest(i)),this.choice.kind==="sun"&&(l==="left"||l==="right")){this.direction!==l&&(this.direction=l,r.grab()),this.free=!1,this.hopped=!0,r.slide(i.day+s*e*.42),this.x=i.sun.x,this.y=i.sun.y;return}if(l===this.direction){if(this.wait-=e,this.wait>0)return;this.wait=.085}else this.direction=l,this.wait=.3;if(this.hopped=!0,this.pending&&(this.pending=!1,this.press(i,r)),this.holding&&(this.choice.kind==="sign"||this.choice.kind==="sun"))return;const u=this.neighbour(l);if(this.holding&&this.choice.kind==="pad"&&u.kind!=="pad")return;this.choice=u,this.free=!1;const f=this.spot(i);f&&(this.x=f.x,this.y=f.y)}neighbour(e){const n=this.choice,i=e==="right"?1:e==="left"?-1:0;if(n.kind==="pad"){if(i!==0){const r=(n.step+i+ot)%ot;return this.column=r,{kind:"pad",row:n.row,step:r}}return this.column=n.step,e==="up"?n.row>0?{kind:"pad",row:n.row-1,step:n.step}:{kind:"head",index:Math.floor(n.step/4)}:n.row<Ft-1?{kind:"pad",row:n.row+1,step:n.step}:{kind:"sign",index:n.step<8?0:1}}if(n.kind==="head"){if(i!==0){const r=Dt(n.index+i,0,3);return this.column=r*4+1,{kind:"head",index:r}}return e==="up"?{kind:"sun"}:{kind:"pad",row:0,step:this.column}}return n.kind==="sign"?i!==0?{kind:"sign",index:i>0?1:0}:e==="up"?{kind:"pad",row:Ft-1,step:n.index===0?Math.min(7,this.column):Math.max(8,this.column)}:n:n.kind==="sun"?e==="down"?{kind:"head",index:Math.floor(this.column/4)}:n:{kind:"pad",row:0,step:0}}closest(e){let n=0,i=1/0;for(let r=0;r<e.pads.length;r+=1){const s=Math.hypot(e.pads[r].x-this.x,e.pads[r].y-this.y);s<i&&(i=s,n=r)}return{kind:"pad",row:Math.floor(n/ot),step:n%ot}}}const T2=5.2;class A2{constructor(e,n,i){this.room=e,this.burst=i,this.flash=0,this.flashColor=new Ae(16777215),this.geometry=new rn,this.shells=[],this.tints=_o.map(r=>new Ae(r.color)),this.cursor=0,this.position=new Float32Array(e*3).fill(-999),this.color=new Float32Array(e*3),this.velocity=new Float32Array(e*3),this.base=new Float32Array(e*3),this.age=new Float32Array(e).fill(1),this.life=new Float32Array(e).fill(1),this.geometry.setAttribute("position",new ln(this.position,3)),this.geometry.setAttribute("color",new ln(this.color,3)),this.points=new r1(this.geometry,new K_({map:n,size:5,vertexColors:!0,transparent:!0,blending:ps,depthWrite:!1,fog:!1})),this.points.frustumCulled=!1}launch(e,n,i,r,s,o){this.shells.push({x:e*.8,y:6,vx:e*.2/r,vy:(n-6)/r,wait:i,fuse:r,color:s,size:o})}clear(){this.shells.length=0,this.age.set(this.life),this.position.fill(-999),this.flash=0}spark(e,n,i,r,s,o,a,l){const u=this.cursor;this.cursor=(this.cursor+1)%this.room,this.position[u*3]=e,this.position[u*3+1]=n,this.position[u*3+2]=-13,this.velocity[u*3]=i,this.velocity[u*3+1]=r,this.velocity[u*3+2]=s,this.base[u*3]=a.r*l,this.base[u*3+1]=a.g*l,this.base[u*3+2]=a.b*l,this.age[u]=0,this.life[u]=o}update(e,n){this.flash=Math.max(0,this.flash-e*2.2);for(let r=this.shells.length-1;r>=0;r-=1){const s=this.shells[r];if(s.wait>0){s.wait-=e;continue}if(s.fuse-=e,s.x+=s.vx*e,s.y+=s.vy*e,this.spark(s.x,s.y,(Math.random()-.5)*.5,-1,0,.5,j0,1.6),s.fuse>0)continue;this.shells.splice(r,1);const o=this.tints[s.color%this.tints.length],a=Math.floor((this.room>2e3?230:100)*s.size),l=9.5*s.size;for(let u=0;u<a;u+=1){const f=1-2*(u+.5)/a,p=Math.sqrt(1-f*f),c=u*2.39996,g=l*(.86+Math.random()*.2);this.spark(s.x,s.y,Math.cos(c)*p*g,f*g+1,Math.sin(c)*p*g,1.3+Math.random()*.7,u%5===0?j0:o,2.3)}this.flashColor.copy(o),n||(this.flash=Math.min(1,this.flash+.55*s.size)),this.burst(s.size)}const i=Math.exp(-e*1.5);for(let r=0;r<this.room;r+=1){if(this.age[r]>=this.life[r]){this.position[r*3+1]!==-999&&(this.position[r*3+1]=-999);continue}this.age[r]+=e;const s=Math.max(0,1-this.age[r]/this.life[r]);this.velocity[r*3]*=i,this.velocity[r*3+1]=this.velocity[r*3+1]*i-T2*e*.5,this.velocity[r*3+2]*=i,this.position[r*3]+=this.velocity[r*3]*e,this.position[r*3+1]+=this.velocity[r*3+1]*e,this.position[r*3+2]+=this.velocity[r*3+2]*e;const o=s<.4&&!n?.5+Math.random():1,a=Math.pow(s,1.3)*o;this.color[r*3]=this.base[r*3]*a,this.color[r*3+1]=this.base[r*3+1]*a,this.color[r*3+2]=this.base[r*3+2]*a}this.geometry.getAttribute("position").needsUpdate=!0,this.geometry.getAttribute("color").needsUpdate=!0}}const j0=new Ae(1,.8,.5),nt=(t,e,n)=>{const i=Math.max(n-Math.abs(t-e),0)/n;return Math.min(t,e)-i*i*n*.25},ea=(t,e,n)=>-nt(-t,e,n),Pt=(t,e,n,i,r,s)=>{const o=Math.sqrt((t/i)**2+(e/r)**2+(n/s)**2),a=Math.sqrt((t/(i*i))**2+(e/(r*r))**2+(n/(s*s))**2);return a<1e-6?-Math.min(i,r,s):o*(o-1)/a},Kt=(t,e,n,i,r,s,o,a,l,u,f)=>{const p=o-i,c=a-r,g=l-s,v=Math.max(0,Math.min(1,((t-i)*p+(e-r)*c+(n-s)*g)/(p*p+c*c+g*g)));return Math.hypot(t-i-p*v,e-r-c*v,n-s-g*v)-(u+(f-u)*v)};function R2(t,e,n){const i=Math.ceil((e.x1-e.x0)/n)+1,r=Math.ceil((e.y1-e.y0)/n)+1,s=Math.ceil((e.z1-e.z0)/n)+1,o=new Float32Array(i*r*s),a=(y,w,m)=>y+i*(w+r*m),l=y=>e.x0+y*n,u=y=>e.y0+y*n,f=y=>e.z0+y*n,p=4,c=n*p*.5*Math.sqrt(3)*1.5;for(let y=0;y<s;y+=p)for(let w=0;w<r;w+=p)for(let m=0;m<i;m+=p){const x=(p-1)/2,b=t(l(m+x),u(w+x),f(y+x)),A=Math.abs(b)>c;for(let C=y;C<Math.min(s,y+p);C+=1)for(let D=w;D<Math.min(r,w+p);D+=1)for(let N=m;N<Math.min(i,m+p);N+=1)o[a(N,D,C)]=A?b:t(l(N),u(D),f(C))}const g=new Int32Array(i*r*s).fill(-1),v=[],E=[],_=new Float32Array(8);for(let y=0;y<s-1;y+=1)for(let w=0;w<r-1;w+=1)for(let m=0;m<i-1;m+=1){let x=0;for(let N=0;N<8;N+=1)_[N]=o[a(m+(N&1),w+(N>>1&1),y+(N>>2&1))],_[N]<0&&(x+=1);if(x===0||x===8)continue;let b=0,A=0,C=0,D=0;for(let N=0;N<8;N+=1)for(let P=1;P<8;P<<=1){const I=N|P;if(I===N||_[N]<0==_[I]<0)continue;const H=_[N]/(_[N]-_[I]);b+=(N&1)+(P===1?H:0),A+=(N>>1&1)+(P===2?H:0),C+=(N>>2&1)+(P===4?H:0),D+=1}g[a(m,w,y)]=v.length/3,v.push(l(m+b/D),u(w+A/D),f(y+C/D))}const h=(y,w,m,x,b)=>{y<0||w<0||m<0||x<0||(b?E.push(y,m,w,y,x,m):E.push(y,w,m,y,m,x))};for(let y=1;y<s-1;y+=1)for(let w=1;w<r-1;w+=1)for(let m=1;m<i-1;m+=1){const x=o[a(m,w,y)]<0;x!==o[a(m+1,w,y)]<0&&h(g[a(m,w-1,y-1)],g[a(m,w,y-1)],g[a(m,w,y)],g[a(m,w-1,y)],!x),x!==o[a(m,w+1,y)]<0&&h(g[a(m-1,w,y-1)],g[a(m-1,w,y)],g[a(m,w,y)],g[a(m,w,y-1)],!x),x!==o[a(m,w,y+1)]<0&&h(g[a(m-1,w-1,y)],g[a(m,w-1,y)],g[a(m,w,y)],g[a(m-1,w,y)],!x)}const d=new rn,S=new Float32Array(v.length),M=n*.6;for(let y=0;y<v.length;y+=3){const w=v[y],m=v[y+1],x=v[y+2],b=t(w+M,m,x)-t(w-M,m,x),A=t(w,m+M,x)-t(w,m-M,x),C=t(w,m,x+M)-t(w,m,x-M),D=Math.hypot(b,A,C)||1;S[y]=b/D,S[y+1]=A/D,S[y+2]=C/D}return d.setAttribute("position",new _t(v,3)),d.setAttribute("normal",new ln(S,3)),d.setIndex(E),d}const Ei=-1.72,An=1.02,vc=t=>(e,n,i)=>{const r=Math.abs(e);let s=Pt(e,n-1.35,i+.7,2.55,2.95,2.9);s=nt(s,Pt(e,n+.35,i-.35,t.cheek,3,2.35),.9),s=nt(s,Pt(e,n+2.5+An*.6,i-.75,t.jaw+.45,1.75+An*.3,1.75),.9),s=nt(s,Pt(e,n+3.35+An,i-1.75,t.jaw*.72,.72,.85),.8),t.chin>0&&(s=nt(s,Pt(e,n+3.4+An,i-2.25,.62,.5,.45*t.chin),.5)),s=nt(s,Kt(e,n,i,0,-3.2,-.9,0,-7.4,-1.4,1.75,2.5),1.3),s=nt(s,Pt(r-1.32,n+.35,i-1.75,.78,.6,.75),.6),s=ea(s,Pt(r-.98,n-.42,i-3.05,.78,.55,.72*t.socket),.45),s=nt(s,Kt(r,n,i,.32,1.02,2.5,1.7,1.02,1.95,t.brow,t.brow*.8),.4);const o=Pt(r-.98,n-.4,i-1.95,.56,.5,.52);s=Math.min(s,o),s=nt(s,Kt(r,n,i,.5,.62,2.42,1.48,.6,2.28,.13,.12),.12),s=nt(s,Kt(r,n,i,.55,.14,2.36,1.42,.16,2.24,.1,.09),.12),s=ea(s,Pt(r-.98,n-.38,i-2.52,.2,.21,.22),.06);const a=-.55-t.noseLength;return s=nt(s,Kt(e,n,i,0,.85,2.42,0,a,3.35,.26,.36*t.noseWidth),.35),s=nt(s,Pt(r-.36*t.noseWidth,n-a+.08,i-2.9,.28,.26,.42),.22),s=ea(s,Pt(r-.24,n-a+.38,i-3.05,.13,.16,.2),.08),s=ea(s,Pt(e,n-Ei+An*.52,i-2.3,t.lipWidth,An*.6,1.5),.16),s=nt(s,Kt(r,n,i,0,Ei+.1,2.72,t.lipWidth,Ei-.18,2.12,.24,.13),.18),s=nt(s,Kt(r,n,i,0,Ei-An-.16,2.62,t.lipWidth*.92,Ei-An*.78,2.08,.27,.13),.2),s},b2=()=>{const t=vc({cheek:2.15,jaw:1.35,chin:1,noseLength:.55,noseWidth:1.05,brow:.36,socket:1,lipWidth:.95});return(e,n,i)=>{const r=Math.abs(e);let s=t(e,n,i);return s=nt(s,Pt(e,n-2.3,i+1.2,2.85,2.35,2.7),.25),s=nt(s,Pt(r-2.35,n-.9,i+.4,.75,1.5,1.2),.35),s=nt(s,Pt(r-2.45,n+.75,i+.5,.8,.75,1.2),.18),s=nt(s,Pt(r-2.3,n+1.95,i+.75,.72,.62,1.1),.18),s=nt(s,Pt(e,n+7.2,i+.9,4.1,2.2,2.3),.6),s=nt(s,Kt(r,n,i,.5,-7.6,1.6,1.9,-5.4,.6,.5,.34),.25),s}},C2=()=>{const t=vc({cheek:1.98,jaw:1.12,chin:1.25,noseLength:.4,noseWidth:.9,brow:.3,socket:.85,lipWidth:.88});return(e,n,i)=>{const r=Math.abs(e);let s=t(e,n,i);return s=nt(s,Pt(e-.15,n-2.75,i+.7,2.85,2.2,2.75),.2),s=nt(s,Kt(e,n,i,.5,3.35,2.05,-1.7,2.45,1.85,.55,.5),.2),s=nt(s,Kt(e,n,i,.7,3.35,2,2,2.2,1.5,.5,.45),.2),s=nt(s,Kt(r,n,i,2.25,2.1,.7,2.4,-1.9,0,.72,.55),.25),s=nt(s,Kt(r,n,i,2.55,.9,.1,2.35,-2.6,-.6,.6,.5),.15),s}},P2=()=>{const t=vc({cheek:2.35,jaw:1.62,chin:.6,noseLength:.28,noseWidth:1.2,brow:.42,socket:.95,lipWidth:.98});return(e,n,i)=>{const r=Math.abs(e);let s=t(e,n,i);s=nt(s,Pt(e,n-2.5,i+1,2.75,2.15,2.75),.2),s=nt(s,Pt(r-2.5,n-.35,i+.35,.32,.75,.5),.12),s=nt(s,Kt(r,n,i,.18,-1.38,3.02,.85,-1.62,2.72,.36,.36),.14),s=nt(s,Kt(r,n,i,.85,-1.62,2.72,1.5,-2,2.1,.34,.14),.14);const o=Math.hypot(Math.hypot(r-.98,n-.36)-.74,i-2.62+(r-.98)*.28)-.085;return s=Math.min(s,o),s=Math.min(s,Kt(e,n,i,-.28,.5,2.92,.28,.5,2.92,.09,.09)),s}},L2=()=>{const t=vc({cheek:1.92,jaw:1.25,chin:0,noseLength:.5,noseWidth:1.12,brow:.46,socket:1.25,lipWidth:.92});return(e,n,i)=>{const r=Math.abs(e);let s=t(e,n,i);return s=ea(s,Pt(r-1.95,n+1.35,i-1.9,.5,.85,.7),.5),s=nt(s,Pt(e,n-2.75,i+.8,2.6,2.15,2.6),.2),s=nt(s,Kt(e,n,i,-.9,3.6,1.85,1.75,2.7,1.6,.62,.45),.25),s=nt(s,Kt(e,n,i,-1,3.5,1.75,-2,2.4,1.1,.5,.45),.25),s=nt(s,Pt(r-2.35,n-.1,i+.1,.34,.95,.6),.12),s=nt(s,Kt(r,n,i,2,-.6,.7,1.55,-3-An*.8,1.2,.42,.72),.2),s=nt(s,Kt(r,n,i,1.4,-3.1-An*.9,1.4,0,-3.75-An,2.25,.72,.85),.3),s=nt(s,Pt(e,n+4.4+An,i-1.95,.95,.75,.75),.35),s}},D2=[b2,C2,P2,L2],eg=[{x:-12.9,y:6.9,z:1.5,turn:.2,lean:0},{x:-4.3,y:7.2,z:.7,turn:.08,lean:-.07},{x:4.3,y:6.5,z:.2,turn:-.06,lean:.02},{x:12.9,y:6.7,z:1.1,turn:-.24,lean:.03}],tg=[.2,.17,.12,.42];function N2(t,e,n){if(e>=Ei)return 0;const i=1-It(.95,2.6,Math.abs(t))*.75,r=It(-1.2,1.1,n),s=It(-6.4,-4.6,e),o=i*r*s;return Math.min(Ei-e,An)*o*.985}function I2(t,e,n,i){const r=Math.abs(e);let s=1-.62*(1-It(.13,.25,Math.hypot(r-.98,n-.38,(i-2.4)*.6)));const o=.84+(Ao(e*5.2,n*1.1,i*5.2)-.5)*.34;let a=It(2.2,2.9,n+(1.6-i)*.35);return t===1&&(a=Math.max(a,It(1.75,2.05,r))),t===2&&(a=Math.max(a,(1-It(.42,.62,Math.abs(n+1.55+r*.22)))*It(2,2.4,i+r*.5)*(1-It(1.4,1.7,r)))),t===3&&(a=Math.max(a,1-It(-3.35,-2.95,n),It(1.5,1.8,r)*(1-It(-.9,-.4,n)))),s*=vt(1,o,a),s}function U2(t,e,n,i){const r=R2(t,{x0:-4.4,x1:4.4,y0:-7.6,y1:5.4,z0:-2,z1:4},n),s=r.getAttribute("position"),o=r.getAttribute("normal"),a=s.count,l=new Float32Array(a*3),u=new Float32Array(a*3),f=new Float32Array(a*2),p=new Float32Array(a*3);for(let c=0;c<a;c+=1){const g=o.getX(c),v=o.getY(c),E=o.getZ(c);let _=s.getX(c),h=s.getY(c),d=s.getZ(c);const S=Dt(t(_+g*.28,h+v*.28,d+E*.28)/.28,0,1),M=Dt(t(_+g*1,h+v*1,d+E*1)/1,0,1),y=.22+.78*Math.pow(S*.55+M*.45,1.25),w=bn(_*.9+i,h*.9,d*.9,3)*.13+bn(_*3.1+i,h*2.3,d*3.1,2)*.05;_+=g*w,h+=v*w,d+=E*w;const m=N2(_,h,d);l[c*3]=_,l[c*3+1]=h+m,l[c*3+2]=d,u[c*3+1]=-m,f[c*2]=_*.105+d*.06+i*.31,f[c*2+1]=h*.105;const x=It(.62,.86,Ao(_*1.5+i,h*.16,3))*It(-1,.4,E)*.2,b=y*(1-x)*I2(e,s.getX(c),s.getY(c),s.getZ(c))*(.95+bn(_*.5,h*.5,d*.5+i,2)*.22);p[c*3]=b,p[c*3+1]=b*.965,p[c*3+2]=b*.915}return r.setAttribute("position",new ln(l,3)),r.setAttribute("uv",new ln(f,2)),r.setAttribute("color",new ln(p,3)),r.morphAttributes.position=[new ln(u,3)],r.morphTargetsRelative=!0,r}function F2(t,e,n,i){const r=t.quality==="low"?.18:.135,s=[],o=[],a=[],l=[],u=[],f=[],p=[0,0,0,0],c=[0,0,0,0],g=new Pi(2,2);return _o.forEach((v,E)=>{const _=eg[E],h=new Hi;h.position.set(_.x,_.y,_.z),h.rotation.set(_.lean,_.turn,0),h.scale.set(1.24,1.1,1.14);const d=new $n({map:n.map,bumpMap:n.bump,bumpScale:2.2,roughness:.92,metalness:0,vertexColors:!0,emissive:v.color,emissiveIntensity:0}),S=new mt(U2(D2[E](),E,r,E*9.7),d);S.castShadow=!0,S.receiveShadow=!0,S.morphTargetInfluences=[0],h.add(S);const M=new mt(new qa(1,20,12),new bi({color:new Ae(v.color).multiplyScalar(2.4)}));M.position.set(0,Ei-An*.5,1.15),M.scale.set(.72,.001,.2),h.add(M);const y=new d1(v.color,0,9,1.8);y.position.set(0,Ei-An*.5,3.3),h.add(y),e.add(h),h.updateMatrixWorld(!0);const w=new bi({map:i,color:v.color,transparent:!0,opacity:0,blending:ps,depthWrite:!1}),m=new mt(g,w);m.visible=!1,h.add(m),f.push({mesh:m,material:w,age:1}),s.push({group:h,mouth:h.localToWorld(new V(0,Ei-.4,3.2)),centre:h.localToWorld(new V(0,0,2.6))}),o.push(S),a.push(d),l.push(M),u.push(y)}),{list:s,sing(v,E){p[v]=Math.max(p[v],E),c[v]=tg[v],f[v].age=0},update(v,E,_,h,d){for(let S=0;S<s.length;S+=1){c[S]-=v,c[S]<=0&&(p[S]=Math.max(0,p[S]-v/(tg[S]*.9+.05)));const M=p[S],y=o[S].morphTargetInfluences;y&&(y[0]+=(M-y[0])*Math.min(1,v*(M>y[0]?60:24)));const w=y?y[0]:0;l[S].scale.y=Math.max(.001,w*.42),u[S].intensity=w*(26+h*22);const m=(_===S?.085+(d?0:Math.sin(E*5)*.02):0)+w*.05;a[S].emissiveIntensity+=(m-a[S].emissiveIntensity)*Math.min(1,v*14),s[S].group.rotation.x=eg[S].lean-(d?0:w*.028);const x=f[S];x.age=Math.min(1,x.age+v*2.6),x.mesh.visible=x.age<1,x.mesh.position.set(0,Ei-.6,3.6+x.age*1.4),x.mesh.scale.setScalar(1+x.age*2.4),x.material.opacity=(1-x.age)*(1-x.age)*.4}}}}function O2(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},o={},a=t[0].morphTargetsRelative,l=new rn;l.morphTargetsRelative=a;let u=0;for(let f=0;f<t.length;++f){const p=t[f];let c=0,g=0;if(n!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const v in p.attributes){if(!i.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;s[v]===void 0&&(s[v]=[]),s[v].push(p.attributes[v]),c++}if(c!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const v in p.morphAttributes){if(!r.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[v].length!==t[0].morphAttributes[v].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+v+'" morph attribute.'),null;o[v]===void 0&&(o[v]=[]),o[v].push(p.morphAttributes[v]),g++}if(g!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let v;if(n)v=p.index.count;else if(p.attributes.position!==void 0)v=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,v,f),u+=v}}if(n){let f=0;const p=[];for(let c=0;c<t.length;++c){const g=t[c].index;for(let v=0;v<g.count;++v)p.push(g.getX(v)+f);f+=t[c].attributes.position.count}l.setIndex(p)}for(const f in s){const p=ng(s[f]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,p)}for(const f in o){const p=o[f][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let c=0;c<p;++c){const g=[];for(let E=0;E<o[f].length;++E)g.push(o[f][E][c]);const v=ng(g);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(v)}}}return l}function ng(t){let e,n,i,r=-1,s=0;for(let u=0;u<t.length;++u){const f=t[u];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=f.itemSize),n!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*n}const o=new e(s),a=new ln(o,n,i);let l=0;for(let u=0;u<t.length;++u){const f=t[u];if(f.isInterleavedBufferAttribute){const p=l/n;for(let c=0,g=f.count;c<g;c++)for(let v=0;v<n;v++){const E=f.getComponent(c,v);a.setComponent(c+p,v,E)}}else o.set(f.array,l);l+=f.count*n}return r!==void 0&&(a.gpuType=r),a}function Pp(t,e,n){const i=t.canvas2d(e,e),r=t.canvas2d(e,e),s=i.getContext("2d"),o=r.getContext("2d");if(s&&o){const l=s.createImageData(e,e),u=o.createImageData(e,e);for(let f=0;f<e;f+=1)for(let p=0;p<e;p+=1){const c=n(p/e,f/e),g=(f*e+p)*4;l.data[g]=Dt(c.r,0,1)*255,l.data[g+1]=Dt(c.g,0,1)*255,l.data[g+2]=Dt(c.b,0,1)*255,l.data[g+3]=255;const v=Dt(c.h,0,1)*255;u.data[g]=v,u.data[g+1]=v,u.data[g+2]=v,u.data[g+3]=255}s.putImageData(l,0,0),o.putImageData(u,0,0)}const a=(l,u)=>{const f=new fc(l);return f.wrapS=Ua,f.wrapT=Ua,f.anisotropy=4,u&&(f.colorSpace=Rn),f};return{map:a(i,!0),bump:a(r,!1)}}function k2(t){return Pp(t,384,(e,n)=>{const i=ai(e*6,n*6,6,1)*.6+ai(e*14,n*14,14,2)*.4,r=ai(e*170,n*170,170,3),s=ai(e*230,n*230,230,4),o=ai(e*72,n*5,5*72,5),a=Math.abs(ai(e*7,n*5,35,6)-.5);let l=.74+(i-.5)*.2+(r-.5)*.14+(o-.5)*.06;return s>.86&&(l-=.16),a<.01&&(l-=.07),{r:l*1.02,g:l*.985,b:l*.94,h:.5+(i-.5)*.4+(r-.5)*.25+(o-.5)*.4-(a<.012?.3:0)}})}function B2(t){return Pp(t,256,(e,n)=>{const i=ai(e*5,n*5,5,11)*.7+ai(e*13,n*13,13,12)*.3,r=ai(e*90,n*90,90,13),s=Dt((i-.3)*1.7,0,1),o=.66+(r-.5)*.22+(i-.5)*.12;return{r:o*(.74-s*.2),g:o*(.63+s*.02),b:o*(.42-s*.12),h:.3+r*.5+i*.2}})}function ig(t){return Pp(t,128,(e,n)=>{const i=ai(e*44,n*9,396,21),r=ai(e*8,n*8,8,22),s=.45+i*.5+(r-.5)*.3;return{r:s*.6,g:s*.76,b:s*.56,h:i}})}function z2(t){const e=t.canvas2d(128,128),n=e.getContext("2d");if(n){const i=n.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.18,"rgba(255,255,255,0.75)"),i.addColorStop(.45,"rgba(255,255,255,0.2)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,128,128)}return new fc(e)}function H2(t,e){const r=t.canvas2d(512,160),s=r.getContext("2d");if(s){s.fillStyle="#4a2f1d",s.fillRect(0,0,512,160);for(let a=0;a<160;a+=2){const l=ai(a*.31,3,97,31);s.fillStyle=l>.5?`rgba(120,78,46,${((l-.5)*.8).toFixed(2)})`:`rgba(20,10,4,${((.5-l)*.8).toFixed(2)})`,s.fillRect(0,a,512,2)}s.strokeStyle="rgba(255,226,170,0.55)",s.lineWidth=6,s.strokeRect(12,12,488,136),s.font="700 84px system-ui, -apple-system, Segoe UI, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(0,0,0,0.6)",s.fillText(e,512/2,160/2+2,440),s.fillStyle="#ffe9bf",s.fillText(e,512/2,160/2+6,440)}const o=new fc(r);return o.colorSpace=Rn,o.anisotropy=8,o}function G2(t,e,n){const i=t.canvas2d(128,128),r=i.getContext("2d");r&&(r.fillStyle="#231d1c",r.fillRect(0,0,128,128),r.strokeStyle=n,r.fillStyle=n,r.lineWidth=9,r.lineCap="round",r.lineJoin="round",r.beginPath(),e===0?(r.arc(64,64,38,0,Math.PI*2),r.stroke(),r.beginPath(),r.arc(64,64,13,0,Math.PI*2),r.fill()):e===1?(r.ellipse(64,46,38,15,0,0,Math.PI*2),r.moveTo(26,46),r.lineTo(26,82),r.ellipse(64,82,38,15,0,Math.PI,0,!0),r.lineTo(102,46),r.stroke()):e===2?(r.moveTo(24,54),r.quadraticCurveTo(64,28,104,54),r.moveTo(24,70),r.quadraticCurveTo(64,96,104,70),r.moveTo(64,20),r.lineTo(64,108),r.stroke()):(r.moveTo(18,64),r.bezierCurveTo(34,10,50,10,64,64),r.bezierCurveTo(78,118,94,118,110,64),r.stroke()));const s=new fc(i);return s.colorSpace=Rn,s.anisotropy=4,s}const pa=.62,V2=t=>{const e=It(17,46,Math.abs(t+1));return vt(11,5.4,e)+bn(t*.17,4,1,4)*2.6+bn(t*.9,9,2,2)*.5},W2=[-12.9,-4.3,4.3,12.9];function X2(t){const e=t==="low"?190:340,n=t==="low"?46:84,i=130,r=[],s=[],o=[],a=[];for(let f=0;f<=n;f+=1){const p=f/n*1.35;for(let c=0;c<=e;c+=1){const v=(c/e-.5)*i,E=V2(v),_=Math.min(1,p),h=Math.max(0,p-1);let d=vt(-3,E,_)-h*h*26,S=0;for(const b of W2)S+=Math.exp(-((v-b)**2)/11-(d-5)**2/26);const M=Math.abs(bn(v*.33+bn(v*.4,d*.25,5,2)*1.4,d*.07,7,3));let y=-d*.24-.4-h*34+S*1.5;y+=bn(v*.12,d*.12,3,3)*5*It(15,26,Math.abs(v)),y+=bn(v*.55,d*.42,4,4)*1.7,y-=(1-It(0,.09,M))*.9,d+=bn(v*.8,d*.8,12,2)*.5*_;const w=Dt(.62+bn(v*.55,d*.42,4,4)*.8,.3,1)*vt(.5,1,It(0,.09,M)),m=1-It(.58,.82,Ao(v*.9,d*.09,6))*.32,x=w*m*.98;r.push(v,d,y),s.push(v*.09,d*.09-h*2),o.push(x,x*.955,x*.9)}}const l=e+1;for(let f=0;f<n;f+=1)for(let p=0;p<e;p+=1){const c=f*l+p;a.push(c,c+1,c+l,c+1,c+l+1,c+l)}const u=new rn;return u.setAttribute("position",new _t(r,3)),u.setAttribute("uv",new _t(s,2)),u.setAttribute("color",new _t(o,3)),u.setIndex(a),u.computeVertexNormals(),u}function Y2(){const t=new Tp(1,1),e=t.getAttribute("position");for(let n=0;n<e.count;n+=1){const i=e.getX(n),r=e.getY(n),s=e.getZ(n),o=1+bn(i*1.1+3,r*1.1,s*1.1,2)*.75;e.setXYZ(n,i*o,r*o*.8,s*o)}return t.computeVertexNormals(),t}function q2(){const t=[],e=new dc(.07,.13,1.1,6).translate(0,.45,0);t.push(e);for(let i=0;i<5;i+=1){const r=new Ep(.92-i*.15,1.15-i*.08,9,2,!0).translate(0,1.15+i*.58,0),s=r.getAttribute("position");for(let o=0;o<s.count;o+=1){const a=1+(Ao(s.getX(o)*6+i,s.getY(o)*5,s.getZ(o)*6)-.5)*.55;s.setXYZ(o,s.getX(o)*a,s.getY(o),s.getZ(o)*a)}t.push(r)}const n=O2(t)||e;return n.computeVertexNormals(),n}function rg(t,e,n){const i=new Pi(420,60,210,1),r=i.getAttribute("position");for(let s=0;s<r.count;s+=1){const o=r.getX(s),a=t+bn(o*.022,n,0,4)*t*1.1+Ao(o*.8,n,2)*.7;r.setXYZ(s,o,r.getY(s)>0?a:-46,e)}return i.computeVertexNormals(),i}function $2(t,e,n){const i=new $n({map:n.map,bumpMap:n.bump,bumpScale:3,roughness:.95,vertexColors:!0}),r=new mt(X2(t.quality),i);r.castShadow=!0,r.receiveShadow=!0,e.add(r);const s=M2(41),o=new qt,a=new Ae,l=new $n({map:n.map,bumpMap:n.bump,bumpScale:2,roughness:.95}),u=new da(Y2(),l,t.quality==="low"?170:330);for(let I=0;I<u.count;I+=1){const H=s(),O=(s()-.5)*74,z=.22+Math.pow(s(),3)*1.25;o.position.set(O,.9-H*1.5+(Math.abs(O)>18?.5:0),1.2+H*2.2),o.rotation.set(s()*6,s()*6,s()*6),o.scale.set(z*(.8+s()*.5),z,z),o.updateMatrix(),u.setMatrixAt(I,o.matrix);const k=.62+s()*.3;u.setColorAt(I,a.setRGB(k,k*.96,k*.9))}u.castShadow=!0,u.receiveShadow=!0,e.add(u);const f=ig(t);f.map.repeat.set(60,6),f.bump.repeat.set(60,6);const p=new mt(rg(4.5,-34,3),new $n({map:f.map,bumpMap:f.bump,color:7309930,roughness:1})),c=new mt(rg(7.5,-62,8),new $n({map:f.map,bumpMap:f.bump,color:8229792,roughness:1}));e.add(p,c);const g=new Hi;e.add(g);const v=B2(t),E=new Pi(260,210,130,84);E.rotateX(-Math.PI/2);const _=E.getAttribute("position");for(let I=0;I<_.count;I+=1){const H=_.getX(I),O=_.getZ(I)+104;_.setXYZ(I,H,bn(H*.12,O*.12,5,3)*.9*It(0,6,O)-O*.1+It(19,40,Math.abs(H))*3*(1-It(0,18,O)),O)}E.computeVertexNormals();const h=E.getAttribute("uv");for(let I=0;I<h.count;I+=1)h.setXY(I,_.getX(I)*.08,_.getZ(I)*.08);const d=new $n({map:v.map,bumpMap:v.bump,bumpScale:2,roughness:1}),S=new mt(E,d);S.receiveShadow=!0,g.add(S);const M=new Pi(156,1,156,12),y=M.getAttribute("position"),w=M.getAttribute("uv");for(let I=0;I<y.count;I+=1){const H=y.getX(I),O=y.getY(I)+.5,z=It(17.4,21,Math.abs(H));y.setXYZ(I,H,O,bn(H*.3,O*3,6,3)*1.6*z-1.1*(1-z)),w.setXY(I,H*.08,O*.8)}M.computeVertexNormals();const m=new mt(M,d);m.receiveShadow=!0,e.add(m);const x=ig(t);x.map.repeat.set(3,3),x.bump.repeat.set(3,3);const b=new $n({map:x.map,bumpMap:x.bump,bumpScale:2,color:10466712,roughness:.95,side:Bi}),A=q2(),C=(I,H,O)=>{const z=new da(A,b,H);for(let k=0;k<H;k+=1){const W=O(k);o.position.set(W.x,W.y,W.z),o.rotation.set((s()-.5)*.08,s()*6,(s()-.5)*.08),o.scale.set(W.size*(.85+s()*.3),W.size*(.9+s()*.4),W.size),o.updateMatrix(),z.setMatrixAt(k,o.matrix);const Z=.55+s()*.4;z.setColorAt(k,a.setRGB(Z*.95,Z,Z*.85))}return z.castShadow=!0,z.receiveShadow=!0,I.add(z),z},D=t.quality==="low"?.5:1,N=(I,H)=>(s()<.5?-1:1)*(I+Math.pow(s(),.8)*(H-I));C(e,Math.floor(70*D),()=>({x:N(22,58),y:-.4,z:2+s()*3,size:1+s()*.9})),C(g,Math.floor(90*D),()=>{const I=N(20.5,62),H=s()*9;return{x:I,y:1.6-H*.25,z:H,size:1.1+s()*1.1}}),C(g,Math.floor(40*D),()=>{const I=9+s()*16;return{x:N(21,62),y:-.5-I*.1,z:I,size:.8+s()*.8}}),C(g,Math.floor(60*D),()=>{const I=30+s()*60;return{x:(s()-.5)*150,y:-.6-I*.1,z:I,size:.75+s()*.6}});const P=new V(0,.35,3.3);return{setFoot(I,H){g.position.set(0,I,H);const O=Math.hypot(I-P.y,H-P.z);m.position.set(0,I,H),m.rotation.set(Math.atan2(P.z-H,P.y-I),0,0),m.scale.set(1,O,1)},update(I,H){H||(b.bumpScale=2+Math.sin(I*.6)*.2)}}}const Vo="#fdf3df",Sr="system-ui, -apple-system, Segoe UI, sans-serif";function K2(t){const e=t.getContext("2d");e&&e.clearRect(0,0,t.width,t.height)}function Bl(t,e,n,i,r,s){t.beginPath(),t.moveTo(e+s,n),t.arcTo(e+i,n,e+i,n+r,s),t.arcTo(e+i,n+r,e,n+r,s),t.arcTo(e,n+r,e,n,s),t.arcTo(e,n,e+i,n,s),t.closePath()}function Z2(t,e){const n=t.getContext("2d");if(!n)return;const{layout:i,board:r,controls:s}=e;n.clearRect(0,0,t.width,t.height);const o=i.free,a=i.shape!=="wide",l=a?12:14;n.textBaseline="middle",n.textAlign="left",n.lineJoin="round";const u=r.heads.length>1?Math.abs(r.heads[1].x-r.heads[0].x):120;e.names.forEach((S,M)=>{const y=_o[M],w=e.device==="keyboard"?y.key:e.device==="gamepad"?y.button:"",m=!a&&u>150;n.font=`600 ${l}px ${Sr}`;const x=n.measureText(y.name).width;n.font=`700 ${l}px ${Sr}`;const b=w&&u>84?`${y.sound}  ${w}`:y.sound,A=n.measureText(b).width,C=9,D=m?x+8+A:Math.max(x,A),N=Math.min(D+C*2,u-2),P=m?l+12:l*2+10,I=Dt(S.x-N/2,o.left+2,o.right-N-2),H=Dt(S.y-P/2,o.top+2,o.bottom-P-2);n.fillStyle="rgba(24, 18, 22, 0.8)",Bl(n,I,H,N,P,7),n.fill(),e.voice[M]>.05&&(n.globalAlpha=Math.min(1,e.voice[M]),n.strokeStyle=y.css,n.lineWidth=2,n.stroke(),n.globalAlpha=1),m?(n.font=`600 ${l}px ${Sr}`,n.fillStyle=Vo,n.fillText(y.name,I+C,H+P/2+.5),n.font=`700 ${l}px ${Sr}`,n.fillStyle=y.css,n.fillText(b,I+C+x+8,H+P/2+.5)):(n.textAlign="center",n.font=`600 ${l}px ${Sr}`,n.fillStyle=Vo,n.fillText(y.name,I+N/2,H+5+l/2,N-6),n.font=`700 ${l}px ${Sr}`,n.fillStyle=y.css,n.fillText(b,I+N/2,H+6+l*1.5,N-6),n.textAlign="left")});const f=r.sun,p=s.choice.kind==="sun";n.font=`700 ${l}px ${Sr}`;const c=p?`Slow  ${e.bpm} BPM  Fast`:`${e.bpm} BPM`,g=n.measureText(c).width+18,v=l+10,E=f.x+f.w*1.9+6,_=E+g<o.right-4?E:f.x-f.w*1.9-6-g,h=Dt(f.y-v/2,o.top+2,o.bottom-v);n.fillStyle="rgba(24, 18, 22, 0.8)",Bl(n,_,h,g,v,v/2),n.fill(),n.fillStyle=Vo,n.fillText(c,_+9,h+v/2+.5);const d=s.spot(r);if(d){const S=s.choice.kind;if(n.strokeStyle=Vo,n.lineWidth=2.5,n.shadowColor="rgba(0, 0, 0, 0.75)",n.shadowBlur=4,S==="sun")n.beginPath(),n.arc(d.x,d.y,d.w*1.75,0,Math.PI*2),n.stroke();else if(S==="head"){const M=d.x-d.w,y=d.x+d.w,w=d.y-d.h,m=d.y+d.h,x=Math.min(d.w,d.h)*.28;n.beginPath(),n.moveTo(M,w+x),n.lineTo(M,w),n.lineTo(M+x,w),n.moveTo(y-x,w),n.lineTo(y,w),n.lineTo(y,w+x),n.moveTo(y,m-x),n.lineTo(y,m),n.lineTo(y-x,m),n.moveTo(M+x,m),n.lineTo(M,m),n.lineTo(M,m-x),n.stroke()}else Bl(n,d.x-d.w-1,d.y-d.h-1,d.w*2+2,d.h*2+2,4),n.stroke();if(n.shadowBlur=0,S==="sign")if(s.held>0)n.fillStyle="rgba(253, 243, 223, 0.9)",n.fillRect(d.x-d.w,d.y+d.h-4,d.w*2*s.held,4);else{const M="Hold Press";n.font=`700 ${a?12:14}px ${Sr}`;const y=n.measureText(M).width+14,w=d.x<(o.left+o.right)/2?d.x+d.w+8:d.x-d.w-8-y;n.fillStyle="rgba(24, 18, 22, 0.86)",Bl(n,w,d.y-11,y,22,6),n.fill(),n.fillStyle=Vo,n.fillText(M,w+7,d.y+.5)}}s.free&&(n.beginPath(),n.arc(s.x,s.y,s.holding?5:7,0,Math.PI*2),n.fillStyle=s.holding?"#ffd27a":"rgba(253, 243, 223, 0.95)",n.fill(),n.lineWidth=2.5,n.strokeStyle="rgba(24, 18, 22, 0.9)",n.stroke())}const Wo=new V;function ri(t,e,n,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Wo.copy(e),Wo[i]=0,Wo.normalize();const u=.5*o/(o+a),f=1-Wo.angleTo(t)/l;return Math.sign(Wo[n])===1?f*u:a/(o+a)+u+u*(1-f)}class Ks extends xs{constructor(e=1,n=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,n/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:n,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new V,u=new V,f=new V(e,n,i).divideScalar(2).subScalar(s),p=this.attributes.position.array,c=this.attributes.normal.array,g=this.attributes.uv.array,v=p.length/6,E=new V,_=.5/o;for(let h=0,d=0;h<p.length;h+=3,d+=2)switch(l.fromArray(p,h),u.copy(l),u.x-=Math.sign(u.x)*_,u.y-=Math.sign(u.y)*_,u.z-=Math.sign(u.z)*_,u.normalize(),p[h+0]=f.x*Math.sign(l.x)+u.x*s,p[h+1]=f.y*Math.sign(l.y)+u.y*s,p[h+2]=f.z*Math.sign(l.z)+u.z*s,c[h+0]=u.x,c[h+1]=u.y,c[h+2]=u.z,Math.floor(h/v)){case 0:E.set(1,0,0),g[d+0]=ri(E,u,"z","y",s,i),g[d+1]=1-ri(E,u,"y","z",s,n);break;case 1:E.set(-1,0,0),g[d+0]=1-ri(E,u,"z","y",s,i),g[d+1]=1-ri(E,u,"y","z",s,n);break;case 2:E.set(0,1,0),g[d+0]=1-ri(E,u,"x","z",s,e),g[d+1]=ri(E,u,"z","x",s,i);break;case 3:E.set(0,-1,0),g[d+0]=1-ri(E,u,"x","z",s,e),g[d+1]=1-ri(E,u,"z","x",s,i);break;case 4:E.set(0,0,1),g[d+0]=1-ri(E,u,"x","y",s,e),g[d+1]=1-ri(E,u,"y","x",s,n);break;case 5:E.set(0,0,-1),g[d+0]=ri(E,u,"x","y",s,e),g[d+1]=1-ri(E,u,"y","x",s,n);break}}static fromJSON(e){return new Ks(e.width,e.height,e.depth,e.segments,e.radius)}}const Wu={y:.1,z:4.2},Us=1.1,gx=2.9,ts=2,Fs=t=>{const e=Us+Ft*ts*t+gx;return{y:Wu.y-e*Math.cos(pa),z:Wu.z+e*Math.sin(pa)}},zl=t=>(t-7.5)*1.95+1.05+(Math.floor(t/4)-1.5)*.22,ma=[{words:"Clear pads",x:-11.6},{words:"Take a bow",x:11.9}];function Q2(t,e,n,i){const r=new Hi;r.position.set(0,Wu.y,Wu.z),r.rotation.x=-pa,e.add(r);const s=new xs(35.9,1,1.4),o=s.getAttribute("uv");for(let A=0;A<o.count;A+=1)o.setXY(A,o.getX(A)*3.2,o.getY(A)*1.1);const a=new mt(s,new $n({map:n.map,bumpMap:n.bump,bumpScale:2,color:7169376,roughness:.95}));a.receiveShadow=!0,a.castShadow=!0,r.add(a);const l=Ft*ot,u=new Ks(1.8,1.8,.7,2,.14),f=new da(u,new $n({map:n.map,bumpMap:n.bump,bumpScale:1.2,roughness:.85}),l);f.castShadow=!0,f.receiveShadow=!0;const p=new da(new Ks(1.36,1.36,.16,2,.07),new bi({color:16777215}),l),c=new da(new qa(.26,12,8),new bi({color:16777215}),ot);f.frustumCulled=!1,p.frustumCulled=!1,c.frustumCulled=!1,r.add(f,p,c);const g=new bi({color:16773320,map:i,transparent:!0,opacity:.4,blending:ps,depthWrite:!1}),v=new mt(new Pi(1,1),g);r.add(v);const E=_o.map((A,C)=>{const D=new mt(new Ks(1.75,1.75,.6,2,.14),new $n({map:G2(t,C,A.css),roughness:.6,emissive:A.color,emissiveIntensity:.05}));return D.castShadow=!0,r.add(D),D}),_=ma.map(A=>{const C=H2(t,A.words),D=new mt(new Ks(8.4,2.4,.34,2,.1),new $n({map:C,roughness:.8,emissive:16777215,emissiveMap:C,emissiveIntensity:.12}));return D.castShadow=!0,r.add(D),D}),h=_o.map(A=>new Ae(A.color)),d=new Float32Array(l),S=new Float32Array(l),M=new qt,y=new Ae;let w=1;const m={x:.98,y:1},x=A=>-(Us+(A+.5)*ts*w),b=()=>-(Us+Ft*ts*w+gx*.52);return{half:m,place(A,C,D){return r.localToWorld(D.set(zl(C),x(A),.75))},signPlace(A,C){return r.localToWorld(C.set(ma[A].x,b(),.6))},tap(A,C){d[A*ot+C]=1},update(A,C){w=C.stretch,m.y=ts*w*.5*Math.cos(pa);const D=Us+Ft*ts*w+.35;a.position.set(0,-D/2,-.62),a.scale.y=D;for(let N=0;N<Ft;N+=1){const P=x(N),I=C.step>=0&&C.pattern.has(N,C.step)?1-C.phase:0;E[N].position.set(-16.55,P,.35),E[N].scale.set(1,w,1),E[N].material.emissiveIntensity=.05+I*.3;for(let H=0;H<ot;H+=1){const O=N*ot+H,z=C.pattern.has(N,H),k=C.step===H;d[O]=Math.max(0,d[O]-A*6),k&&z?S[O]=1-C.phase*.4:S[O]=Math.max(0,S[O]-A*6);const W=C.chosenRow===N&&C.chosenStep===H,Z=.32+(C.calm?0:S[O]*.22)+(W?.12:0)-d[O]*.3;M.rotation.set(0,0,0),M.position.set(zl(H),P,Z),M.scale.set(1,w*(1-.1*(1-1/w)),1),M.updateMatrix(),f.setMatrixAt(O,M.matrix);const ae=(Math.floor(H/4)%2===0?1:.68)*(H%4===0?1.12:1)+(W?.35:0)+(k?.18:0);f.setColorAt(O,y.setRGB(ae,ae*.97,ae*.93)),M.position.z=Z+.32,M.scale.y=w*(1-.1*(1-1/w)),M.updateMatrix(),p.setMatrixAt(O,M.matrix),y.copy(h[N]),z?y.multiplyScalar(.92+S[O]*2.2+(W?.25:0)):y.multiplyScalar(W?.34:.1).addScalar(.035+(k?.05:0)),p.setColorAt(O,y)}}for(let N=0;N<ot;N+=1){const P=C.pattern.stepCovered(N),I=C.step===N?1-C.phase:0;M.position.set(zl(N),-Us*.48,.3),M.scale.setScalar(1+I*.35),M.updateMatrix(),c.setMatrixAt(N,M.matrix);const H=P?1.25+I*1.6:.07+I*.4;c.setColorAt(N,y.setRGB(H,H*.78,H*.38))}f.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),p.instanceColor&&(p.instanceColor.needsUpdate=!0),c.instanceColor&&(c.instanceColor.needsUpdate=!0),v.visible=C.step>=0,v.visible&&(v.position.set(zl(C.step),-(Us*.5+Ft*ts*w*.5),1.25),v.scale.set(4.2,Ft*ts*w*1.25,1),g.opacity=Dt(.34-C.phase*.14,0,1));for(let N=0;N<_.length;N+=1){const P=C.chosenSign===N;_[N].position.set(ma[N].x,b(),.42),_[N].rotation.x=pa*.55,_[N].material.emissiveIntensity+=((P?.55:.14)-_[N].material.emissiveIntensity)*Math.min(1,A*14)}}}}class J2{constructor(){this.cells=new Array(Ft*ot).fill(!1),this.lit=0,this.covered=0,this.singing=0}has(e,n){return this.cells[e*ot+n]}set(e,n,i){const r=e*ot+n;return this.cells[r]===i?!1:(this.cells[r]=i,this.count(),!0)}clear(){this.cells.fill(!1),this.count()}stepCovered(e){for(let n=0;n<Ft;n+=1)if(this.has(n,e))return!0;return!1}get full(){return this.covered===ot&&this.singing===Ft}get solid(){return this.lit===Ft*ot}get fraction(){return(this.covered+this.singing*4)/(ot+Ft*4)}lay(e){for(let n=0;n<Ft;n+=1){const i=e[n]||"";for(let r=0;r<ot;r+=1)this.cells[n*ot+r]=i.charAt(r)==="x"}this.count()}write(){return this.cells.map(e=>e?"x":".").join("")}read(e){return e.length!==Ft*ot||!/^[x.]+$/.test(e)?!1:(this.lay([0,1,2,3].map(n=>e.slice(n*ot,(n+1)*ot))),this.lit>0)}count(){this.lit=0,this.covered=0,this.singing=0;for(const e of this.cells)e&&(this.lit+=1);for(let e=0;e<ot;e+=1)this.stepCovered(e)&&(this.covered+=1);for(let e=0;e<Ft;e+=1)this.cells.slice(e*ot,(e+1)*ot).some(n=>n)&&(this.singing+=1)}}const j2=["x.......x.x.....","....x.......x...","................","................"],eR=["x.....x.x.x.....","....x.......x..x","x.x.x.x.x.x.x.x.","x..x..x.....x.x."],Xu=-30,Hl=(t,e)=>({x:vt(-15.4,15.4,t),y:14.4+e+Math.sin(t*Math.PI)*1.9}),tR=`
varying vec2 vAt;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vAt = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }`,nR=`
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
}`,Gl=(t,e,n,i,r)=>({at:t,low:new Ae(e),high:new Ae(n),warm:new Ae(i),light:new Ae(r)}),Yn=[Gl(0,16038048,6258616,16751196,16762010),Gl(.35,12902128,4161480,16768924,16773336),Gl(.62,13820650,4028605,16766348,16773332),Gl(1,16095836,5525647,16738864,16754536)],iR=new Ae(1909840),rR=new Ae(461342),sR=new Ae(16777215),sg=new Ae(11123967);function oR(t){const e=new Mp,n=new qa(20,24,16),i=n.getAttribute("position"),r=new Float32Array(i.count*3),s=new Ae;for(let l=0;l<i.count;l+=1){const u=i.getY(l)/20;u>0?s.setRGB(vt(.95,.3,u),vt(.9,.48,u),vt(.85,.85,u)):s.setRGB(.3,.24,.17),r[l*3]=s.r,r[l*3+1]=s.g,r[l*3+2]=s.b}n.setAttribute("color",new ln(r,3)),e.add(new mt(n,new bi({vertexColors:!0,side:Pn})));const o=new za(t.renderer),a=o.fromScene(e,.03).texture;return o.dispose(),a}function aR(t,e,n){e.environment=oR(t);const i=new Sp(12902128,90,260);e.fog=i;const r={uSun:{value:new Ue},uLow:{value:new Ae},uHigh:{value:new Ae},uWarm:{value:new Ae},uNight:{value:0},uTime:{value:0},uScale:{value:1}},s=new mt(new Pi(1,1),new kn({uniforms:r,vertexShader:tR,fragmentShader:nR,depthWrite:!1}));s.renderOrder=-10,s.frustumCulled=!1,e.add(s);const o=new Ae,a=new bi({color:16777215,fog:!1}),l=new mt(new hc(1,48),a),u=new bi({map:n,transparent:!0,opacity:.6,blending:ps,depthWrite:!1,fog:!1}),f=new mt(new Pi(2,2),u),p=new rn,c=[];for(let b=0;b<12;b+=1){const A=b/12*Math.PI*2,C=.075;c.push(Math.cos(A-C)*1.22,Math.sin(A-C)*1.22,0,Math.cos(A+C)*1.22,Math.sin(A+C)*1.22,0,Math.cos(A)*1.62,Math.sin(A)*1.62,0)}p.setAttribute("position",new _t(c,3));const g=new mt(p,a),v=new Hi;v.add(f,l,g),e.add(v);const E=new Vu(16777215,3);E.castShadow=t.quality!=="low";const _=t.quality==="high"?2048:1024;E.shadow.mapSize.set(_,_),E.shadow.camera.left=-34,E.shadow.camera.right=34,E.shadow.camera.top=22,E.shadow.camera.bottom=-22,E.shadow.camera.near=5,E.shadow.camera.far=130,E.shadow.bias=-6e-4,E.shadow.normalBias=.06,e.add(E,E.target);const h=new tx(12572927,7034424,.7);e.add(h);const d=new Vu(16777215,0);d.position.set(0,30,24),e.add(d);const S=new Ae,M=new Ae,y=new Ae,w=new Ae;let m=0,x=0;return{sun:v.position,update(b,A){const C=Dt(A.day,0,1);let D=0;for(;D<Yn.length-2&&C>Yn[D+1].at;)D+=1;const N=Dt((C-Yn[D].at)/(Yn[D+1].at-Yn[D].at),0,1);S.copy(Yn[D].low).lerp(Yn[D+1].low,N).lerp(iR,A.night),M.copy(Yn[D].high).lerp(Yn[D+1].high,N).lerp(rR,A.night),y.copy(Yn[D].warm).lerp(Yn[D+1].warm,N).lerp(sg,A.night),w.copy(Yn[D].light).lerp(Yn[D+1].light,N).lerp(sg,A.night),r.uLow.value.copy(S),r.uHigh.value.copy(M),r.uWarm.value.copy(y),r.uNight.value=A.night,r.uTime.value=A.time,i.color.copy(S);const P=A.camera,I=P.position.z+110,H=2*Math.tan(P.fov*Math.PI/360)*I;s.position.set(P.position.x,P.position.y,-110),s.scale.set(H*P.aspect*2.6,H*2.6,1),r.uScale.value=Math.max(1,H/90),i.near=P.position.z+22,i.far=P.position.z+190;const O=(P.position.z+110)/(P.position.z-Xu);r.uSun.value.set(P.position.x+(v.position.x-P.position.x)*O,P.position.y+(v.position.y-P.position.y)*O),m+=(A.held-m)*Math.min(1,b*12),x+=b*(.12+A.beat*.5),o.copy(y).lerp(sR,.12).multiplyScalar(vt(1.75,1.15,A.night)+m*.8),a.color.copy(o),u.color.copy(y),u.opacity=.2+m*.3,f.scale.setScalar(4.2+m*.8),g.rotation.z=x;const z=(1.18+m*.16+A.beat*.05)*((P.position.z-Xu)/P.position.z);v.scale.setScalar(z);const k=vt(-1,1,C);E.position.set(k*46,26+Math.sin(C*Math.PI)*24,44),E.color.copy(w),E.intensity=vt(3.1,.75,A.night),h.intensity=vt(.75,.4,A.night),h.color.copy(M).lerp(S,.4),e.environmentIntensity=vt(.42,.14,A.night),d.color.copy(A.flashColor),d.intensity=A.flash*3.2}}}const Ui=55;function lR(t){const{ctx:e,out:n}=t.audio,i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=4,i.attack.value=.004,i.release.value=.14,i.connect(n);const r=e.createGain();r.connect(i);const s=e.createGain();s.connect(i);const o=e.createBuffer(1,e.sampleRate*2,e.sampleRate),a=o.getChannelData(0);for(let x=0;x<a.length;x+=1)a[x]=Math.random()*2-1;const l=e.createConvolver(),u=Math.floor(e.sampleRate*2),f=e.createBuffer(2,u,e.sampleRate);for(let x=0;x<2;x+=1){const b=f.getChannelData(x);let A=0;for(let C=0;C<u;C+=1){const D=C/u;A+=(Math.random()*2-1-A)*(.65-D*.5),b[C]=A*Math.pow(1-D,3.4),C===Math.floor(e.sampleRate*(.17+x*.03))&&(b[C]+=.8)}}l.buffer=f;const p=e.createGain();p.gain.value=.3,l.connect(p).connect(i);const c=e.createGain();c.gain.value=.32,r.connect(c).connect(l);const g=e.createGain();g.gain.value=.4,s.connect(g).connect(l);const v=(x,b,A,C,D)=>{x.gain.setValueAtTime(1e-4,b),x.gain.exponentialRampToValueAtTime(Math.max(2e-4,C),b+A),x.gain.exponentialRampToValueAtTime(1e-4,b+D)},E=(x,b,A,C,D,N,P,I=N,H=.003)=>{const O=e.createOscillator(),z=e.createGain();O.type=b,O.frequency.setValueAtTime(A,D),A!==C&&O.frequency.exponentialRampToValueAtTime(C,D+I),v(z,D,H,P,N),O.connect(z).connect(x),O.start(D),O.stop(D+N+.03)},_=(x,b,A,C,D,N,P,I,H=.002)=>{const O=e.createBufferSource();O.buffer=o,O.loop=!0;const z=e.createBiquadFilter();z.type=b,z.Q.value=D,z.frequency.setValueAtTime(A,N),A!==C&&z.frequency.exponentialRampToValueAtTime(C,N+P);const k=e.createGain();v(k,N,H,I,P),O.connect(z).connect(k).connect(x),O.start(N,Math.random()*1.5),O.stop(N+P+.03)},h=(x,b,A,C,D,N,P)=>{const I=e.createOscillator();I.type="sawtooth",I.frequency.setValueAtTime(b*1.03,A),I.frequency.exponentialRampToValueAtTime(b,A+.05);const H=e.createGain();v(H,A,.012,D,C);for(const[O,z]of[N,P]){const k=e.createBiquadFilter();k.type="bandpass",k.Q.value=7,k.frequency.setValueAtTime(O,A),k.frequency.exponentialRampToValueAtTime(z,A+C*.6),I.connect(k).connect(H)}H.connect(x),I.start(A),I.stop(A+C+.03)},d=e.createBufferSource();d.buffer=o,d.loop=!0;const S=e.createBiquadFilter();S.type="bandpass",S.frequency.value=360,S.Q.value=.6;const M=e.createGain();M.gain.value=.05,d.connect(S).connect(M).connect(n),d.start();const y=e.createBiquadFilter();y.type="lowpass",y.frequency.value=260;const w=e.createGain();w.gain.value=1e-4,y.connect(w).connect(n),w.connect(g);for(const[x,b]of[[2,-5],[2,6],[3,3],[4,-4],[4.8,5]]){const A=e.createOscillator();A.type="sawtooth",A.frequency.value=Ui*x,A.detune.value=b,A.connect(y),A.start()}let m=0;return{hit(x,b,A){const C=b<=0,D=C?e.currentTime+.004:Math.max(b,e.currentTime),N=C?s:r,P=A;x===0?(E(N,"sine",158,46,D,.36,.95*P,.11),_(N,"lowpass",2400,300,.7,D,.03,.35*P),h(N,92,D,.2,.5*P,[520,300],[900,640])):x===1?(_(N,"highpass",1500,2400,.6,D,.17,.42*P),E(N,"triangle",235,165,D,.12,.42*P,.06),_(N,"bandpass",1250,950,5,D,.13,.9*P),h(N,196,D,.11,.3*P,[780,640],[1350,1150])):x===2?(_(N,"highpass",7200,8200,.8,D,.065,.34*P,.001),_(N,"bandpass",5200,6400,4,D,.05,.3*P,.001)):(E(N,"sine",Ui,Ui,D,.5,.6*P,.5,.01),E(N,"triangle",Ui*2,Ui*2,D,.36,.16*P,.36,.01),h(N,Ui,D,.46,.85*P,[300,430],[620,820]))},tick(x){const b=e.currentTime+.003;x==="on"?(E(s,"triangle",720,980,b,.07,.07),_(s,"bandpass",2600,2600,3,b,.03,.2)):x==="off"?(E(s,"triangle",560,360,b,.08,.06),_(s,"bandpass",1300,1300,3,b,.03,.16)):x==="grab"?E(s,"sine",660,990,b,.22,.06):_(s,"bandpass",2200,420,1.4,b,.5,.35,.03)},burst(x){const b=e.currentTime+.003;E(s,"sine",110,38,b,.5,.32*x,.3),_(s,"lowpass",1600,240,.7,b,.6,.3*x);for(let A=0;A<9;A+=1)_(s,"highpass",4200,5200,1,b+.18+Math.random()*.8,.02+Math.random()*.03,.07*x,.001)},whole(){const x=e.currentTime+.01;[4,6,8,9.6,12,16].forEach((b,A)=>E(s,"triangle",Ui*b,Ui*b,x+A*.07,1.6,.075,1.6,.01))},bow(){const x=e.currentTime+.01;[16,12,9.6,8,6,4].forEach((b,A)=>E(s,"triangle",Ui*b,Ui*b,x+A*.16,2,.08,2,.01))},update(x,b,A){m+=x;const C=e.currentTime;S.frequency.setTargetAtTime(350+Math.sin(m*.21)*130+Math.sin(m*.53)*70,C,.5),M.gain.setTargetAtTime(.05+Math.sin(m*.27)*.018+Math.sin(m*.7)*.009,C,.5),w.gain.setTargetAtTime(.012+b*.03,C,.8),y.frequency.setTargetAtTime(220+b*420+A*500,C,.8)},level(x,b){r.gain.cancelScheduledValues(e.currentTime),r.gain.setTargetAtTime(Math.max(1e-4,x),e.currentTime,Math.max(.01,b/3))}}}const og=38.6,Sf=18.6,uR=4;class cR{constructor(){this.camera=new Kn(26,16/9,1,900),this.stretch=1,this.lift=0,this.distance=90,this.middle=4,this.shift=new Ue,this.fresh=!0,this.leaning=0}snap(){this.fresh=!0}room(e,n){const i=e.width,r=e.height;if(!n){const o=e.shape==="wide"?14:4;return{left:e.free.left+o,top:e.free.top+o,right:e.free.right-o,bottom:e.free.bottom-o}}return e.shape==="upright"?{left:8,top:e.inset.top+8,right:i-8,bottom:Math.max(150,r*.27)}:{left:Math.min(i*.5,600),top:r*.08,right:i-16,bottom:r*.92}}update(e,n,i,r){const s=Math.max(1,n.width),o=Math.max(1,n.height),a=this.room(n,i),l=Math.max(80,a.right-a.left),u=Math.max(80,a.bottom-a.top),f=u/l*og,p=Sf-Fs(1).y+.8,c=Fs(1).y-Fs(1.8).y,g=i?1:1+Dt((f-p)/c,0,1)*.8,v=i?0:Dt(f-(Sf-Fs(g).y+.8),0,5),E=Sf+v,_=Fs(g).y-.8,h=Math.min(l/og,u/(E-_)),d=o/h/2/Math.tan(this.camera.fov*Math.PI/360),S=s/2-(a.left+a.right)/2,M=o/2-(a.top+a.bottom)/2,y=this.fresh?1:1-Math.exp(-e*5);this.fresh=!1,this.distance=vt(this.distance,d,y),this.middle=vt(this.middle,(E+_)/2,y),this.stretch=vt(this.stretch,g,y),this.lift=vt(this.lift,v,y),this.shift.set(vt(this.shift.x,S,y),vt(this.shift.y,M,y)),this.leaning=vt(this.leaning,r,1-Math.exp(-e*3)),this.camera.position.set(this.leaning,this.middle,this.distance+uR),this.camera.setViewOffset(s,o,this.shift.x,this.shift.y,s,o),this.camera.updateMatrixWorld()}project(e,n,i){return i.copy(e).project(this.camera),i.set((i.x*.5+.5)*n.width,(.5-i.y*.5)*n.height,i.z)}}const fR=.13;class hR{constructor(){this.bpm=100,this.step=-1,this.now=0,this.nextAt=0,this.next=0,this.heardAt=0,this.audioWas=!1,this.due=[]}get stepSeconds(){return 15/this.bpm}restart(e){this.due=[],this.next=0,this.step=-1,this.nextAt=this.now+e}get phase(){return Math.max(0,Math.min(1,(this.now-this.heardAt)/this.stepSeconds))}update(e,n,i,r,s){const o=this.now;for(i&&this.audioWas?this.now=n:i?this.shift(n-o):this.now=o+e,this.audioWas=i,this.nextAt<this.now-.3&&(this.due=[],this.nextAt=this.now+.05);this.nextAt<this.now+fR;)r(this.next,this.nextAt),this.due.push({step:this.next,time:this.nextAt}),this.nextAt+=this.stepSeconds,this.next=(this.next+1)%ot;for(;this.due.length>0&&this.due[0].time<=this.now;){const a=this.due.shift();if(!a)break;this.step=a.step,this.heardAt=a.time,s(a.step)}}shift(e){this.now+=e,this.nextAt+=e,this.heardAt+=e;for(const n of this.due)n.time+=e}}const dR=70,pR=160,ag=.36,Mf=t=>Math.round(vt(dR,pR,t));function mR(t){const e=new Mp,n=new cR,i=n.camera;t.renderer.toneMappingExposure=.95;const r=k2(t),s=z2(t),o=aR(t,e,s),a=$2(t,e,r),l=F2(t,e,r,s),u=Q2(t,e,r,s),f=lR(t),p=new A2(t.quality==="low"?1400:4200,s,we=>{E&&f.burst(we)});e.add(p.points);const c=new J2,g=new hR,v=new w2;let E=!1,_=ag,h=0,d=0,S=!1,M=!1,y=0,w=0,m=0,x=0,b=0,A=0,C=!1,D=!1,N=0,P=0,I=0;const H=[0,0,0,0],O=we=>Array.from({length:we},()=>({x:0,y:0,w:10,h:10})),z={pads:O(Ft*ot),heads:O(4),signs:O(ma.length),sun:{x:0,y:0,w:10,h:10},sunLeft:0,sunRight:1,day:_,isOn:(we,Re)=>c.has(we,Re)},k=O(4),W=new V,Z=new V,ae=new V,Fe=we=>{const Re=(Be,Qe,G)=>{n.project(W,we,Z),ae.set(W.x+Qe,W.y,W.z),n.project(ae,we,ae),Be.x=Z.x,Be.y=Z.y,Be.w=Math.abs(ae.x-Z.x),Be.h=Be.w*G/Qe};for(let Be=0;Be<Ft;Be+=1)for(let Qe=0;Qe<ot;Qe+=1)u.place(Be,Qe,W),Re(z.pads[Be*ot+Qe],u.half.x,u.half.y);l.list.forEach((Be,Qe)=>{W.copy(Be.centre),Re(z.heads[Qe],3.9,4.9),W.set(Be.centre.x,1,5.2),Re(k[Qe],4,1)});for(let Be=0;Be<ma.length;Be+=1)u.signPlace(Be,W),Re(z.signs[Be],4.2,1.12);W.copy(o.sun),Re(z.sun,1.25,1.25);const Ge=Hl(.5,n.lift).y;z.sunLeft=n.project(W.set(Hl(0,0).x,Ge,0),we,Z).x,z.sunRight=n.project(W.set(Hl(1,0).x,Ge,0),we,Z).x,z.day=_},j=(we,Re)=>{l.sing(we,Re),H[we]=1},he=we=>{const Re=g.stepSeconds*4,Ge=c.solid?3:1;for(let Be=0;Be<4;Be+=1)for(let Qe=0;Qe<Ge;Qe+=1){const G=(Be*.37+Qe*.33+Math.random()*.2)%1*2-1;p.launch(G*16,15.5+n.lift*.6+Math.random()*2.2,Be*Re+Qe*Re*.25,Re,Be+Qe,(we?1.15:.9)+Math.random()*.25+(c.solid?.2:0))}},Me=()=>{w=Math.max(w,c.fraction),I=.4,!C&&c.full?(C=!0,f.whole(),he(!0),t.hud.say("A whole bar! The mountain is singing.",4)):c.full||(C=!1,D=!1)},ve=()=>{t.store.set("mix",c.write()),t.store.set("day",Math.round(_*1e3)/1e3)},_e=()=>{M||(M=!0,y=0,ve(),f.bow(),c.full&&he(!0),t.end({won:!0,title:x>0?"The mountain takes a bow":"The mountain rests",reason:x>0?"Four stone heads, one whole bar, and a sky full of fireworks.":"Your mix is kept. Pick Last mix on the title to carry on with it.",results:[{label:"Whole bars",value:String(x)},{label:"Bars played",value:String(m)},{label:"Pads lit",value:`${c.lit} of ${Ft*ot}`},{label:"Tempo",value:`${g.bpm} BPM`},{label:"Sung by hand",value:String(b)}]}))},Oe={pad(we,Re,Ge){c.set(we,Re,Ge)&&(u.tap(we,Re),f.tick(Ge?"on":"off"),N+=1,Me())},head(we){j(we,1),f.hit(we,0,.9),b+=1},grab(){f.tick("grab")},slide(we){_=Dt(we,0,1),g.bpm=Mf(_),I=.4,P=Math.max(P,2)},sign(we){if(we===1){_e();return}c.clear(),f.tick("wipe"),Me(),t.hud.say("Bare rock. Start again anywhere.",3)}},xt=(we,Re)=>{if(!E)return;const Ge=t.audio.ctx.state==="running";for(let Be=0;Be<Ft;Be+=1)Ge&&c.has(Be,we)&&f.hit(Be,Re,we%4===0?1:.86)},ke=we=>{we===0&&(S&&A>0&&(m+=1),A=0,S&&D&&c.full&&(x+=1),D=c.full,c.full&&(S||M)&&he(!1));for(let Re=0;Re<Ft;Re+=1)c.has(Re,we)&&(j(Re,1),A+=1)};let Ze=null;const Ye=(we,Re)=>{d+=we;const Ge=t.hud.layout();(!Ze||Ze.width!==Ge.width||Ze.height!==Ge.height||Ze.touch!==Ge.touch)&&n.snap(),Ze=Ge;const Be=t.reducedMotion||Re?0:Dt((v.x/Math.max(1,Ge.width)-.5)*1.4,-.7,.7);n.update(we,Ge,Re,Be),g.bpm=Mf(_),g.update(we,t.audio.ctx.currentTime,t.audio.ctx.state==="running",xt,ke),h+=((c.full&&(S||M)?1:0)-h)*(1-Math.exp(-we*1.6));const Qe=Hl(_,n.lift),G=(i.position.z-Xu)/i.position.z;o.sun.set(i.position.x+(Qe.x-i.position.x)*G,i.position.y+(Qe.y-i.position.y)*G,Xu);const At=v.choice,Je=g.step,pt=Je>=0&&Je%4===0?1-g.phase:0;p.update(we,t.reducedMotion),o.update(we,{day:_,night:h,held:!Re&&At.kind==="sun"?1:0,beat:t.reducedMotion?0:pt,flash:p.flash,flashColor:p.flashColor,camera:i,time:d});const ge=Fs(n.stretch);a.setFoot(ge.y,ge.z),a.update(d,t.reducedMotion);for(let ut=0;ut<4;ut+=1)H[ut]=Math.max(0,H[ut]-we*4);return l.update(we,d,!Re&&At.kind==="head"?At.index:-1,h,t.reducedMotion),u.update(we,{pattern:c,step:Je,phase:g.phase,stretch:n.stretch,calm:t.reducedMotion,chosenRow:!Re&&At.kind==="pad"?At.row:-1,chosenStep:!Re&&At.kind==="pad"?At.step:-1,chosenSign:!Re&&At.kind==="sign"?At.index:-1}),f.update(we,c.fraction,h),Ge};let ze=null;const lt=new Ue;let Tt="";const qe=we=>{if(t.quality==="low"){we.render(e,i);return}if(we.getDrawingBufferSize(lt),!ze){const Ge=new Dn(lt.x,lt.y,{type:Ln,samples:t.quality==="high"?4:0});ze=new v2(we,Ge),ze.addPass(new _2(e,i)),ze.addPass(new vo(new Ue(lt.x/2,lt.y/2),.42,.6,1)),ze.addPass(new S2)}const Re=`${lt.x}x${lt.y}`;Re!==Tt&&(Tt=Re,ze.setSize(lt.x,lt.y)),ze.render()},ht=we=>{const Re=we==="touch"?"tap Press":we==="gamepad"?"pull the right trigger":"click";P===0?(P=1,t.hud.say(`Pick any pad and ${Re} to add a hit.`,7)):P===1&&N>=3?(P=2,t.hud.say("Now slide the sun to change the tempo.",6)):P===2&&N>=8&&!c.full&&(P=3,t.hud.say("Leave no step silent and use all four heads for fireworks.",7))};return c.lay(eR),Ye(0,!0),{scene:e,camera:i,render:qe,start(we){_=ag;const Re=t.store.get("mix"),Ge=t.store.get("day");we.begin==="last"&&typeof Re=="string"&&c.read(Re)?typeof Ge=="number"&&Number.isFinite(Ge)&&(_=Dt(Ge,0,1)):we.begin==="bare"?c.clear():c.lay(j2),S=!0,M=!1,E=!0,h=0,m=0,x=0,b=0,A=0,N=0,P=0,I=0,C=c.full,D=!1,w=c.fraction,H.fill(0),v.reset(),p.clear(),g.bpm=Mf(_),g.restart(.35),f.level(1,.05)},update(we,Re){S=!0;const Ge=Ye(we,!1);if(Fe(Ge),v.update(we,Re,z,Ge.width,Ge.height,Oe),M){S=!1;return}_o.forEach((Be,Qe)=>{Re.pressed(Be.action)&&Oe.head(Qe)}),ht(Re.device),I>0&&(I-=we,I<=0&&ve()),t.hud.objective(c.full?"Whole bar! Keep it singing":"Fill all 16 steps with all 4 heads"),t.hud.counter("steps","Steps filled",`${c.covered} / ${ot}`),t.hud.counter("heads","Heads singing",`${c.singing} / ${Ft}`),Z2(t.hud.canvas,{layout:Ge,board:z,controls:v,names:k,voice:H,bpm:g.bpm,device:Re.device})},idle(we){if((S||M&&y===0)&&(S&&(E=!1),S=!1,f.level(M?.4:0,M?.6:.3)),M){const Re=y;y+=we,Re<9&&y>=9&&f.level(0,5),Re<16&&y>=16&&(E=!1)}Ye(we,!0),K2(t.hud.canvas)},resize(){n.snap()},snapshot(){return{score:x,progress:Dt(w,0,1),health:1,stats:{tempo:g.bpm,padsLit:c.lit,stepsFilled:c.covered,headsSinging:c.singing,barsPlayed:m,wholeBars:x,sungByHand:b,step:g.step}}}}}const gR={title:"Rushmore Remix",tagline:"The mountain is a drum machine",briefing:"Four stone heads, one sound each. Light the pads to build a beat and slide the sun to set its speed. Fill a whole bar with all four for fireworks.",theme:{accent:"#ffc861",ink:"#fdf3df",surface:"#1d1620"},actions:{primary:"Press",secondary:"Kick",jump:"Snare",dash:"Hi-hat",use:"Bass"},options:[{id:"begin",label:"Start with",choices:[{id:"beat",label:"Beat"},{id:"bare",label:"Empty"},{id:"last",label:"Last mix"}]}],setup:mR},vR=["primary","secondary","jump","dash","use"],lg=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],ug={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Vl={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},_R={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},yf=56,xR=.16;class SR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,yf);this.stickVector={x:s/a*(l/yf),y:-o/a*(l/yf)};const u=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var c,g;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const v of n)Vl[v]&&a.add(Vl[v]);for(const v of this.tapped)Vl[v]&&a.add(Vl[v]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const v of l){if(!v||!v.connected)continue;const E=y=>Math.abs(v.axes[y]??0)>xR?v.axes[y]:0,_=E(0),h=E(1),d=E(2),S=E(3);let M=_!==0||h!==0||d!==0||S!==0;i+=_,r-=h,s+=d*2.6*e,o-=S*1.8*e;for(const[y,w]of Object.entries(_R))(c=v.buttons[Number(y)])!=null&&c.pressed&&(a.add(w),M=!0);(g=v.buttons[9])!=null&&g.pressed&&(u=!0),M&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const f=Math.hypot(i,r);f>1&&(i/=f,r/=f);const p=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*p,y:o*p*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const MR=[],Ef={items:MR},cg=Ef==null?void 0:Ef.items,Lp=(Array.isArray(cg)?cg:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),yR=new Set(Lp.map(t=>t.id)),fg=Lp.some(t=>t.kind==="coin"),Wl={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},ER={low:1,medium:1.5,high:2},wR={low:1e6,medium:16e5,high:16e5},ud=new Set,En=t=>(t&&ud.size<4e3&&ud.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...ud],writable:!1,configurable:!1});function ye(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function TR(t,e){var fe;await Wx();let n={...Wl},i={},r=0;try{const F=JSON.parse(dn.loadSaved()||"{}");if(F&&typeof F=="object"){const K=F.settings||{};n={volume:typeof K.volume=="number"?Math.min(1,Math.max(0,K.volume)):Wl.volume,sensitivity:typeof K.sensitivity=="number"?Math.min(3,Math.max(.2,K.sensitivity)):Wl.sensitivity,invertY:K.invertY===!0,quality:["low","medium","high"].includes(K.quality)?K.quality:Wl.quality,reducedMotion:typeof K.reducedMotion=="boolean"?K.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},F.store&&typeof F.store=="object"&&(i=F.store),typeof F.best=="number"&&Number.isFinite(F.best)&&(r=Math.max(0,Math.floor(F.best)))}}catch{}const s=()=>dn.save(JSON.stringify({settings:n,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=ye("canvas",{id:"toki-view",tabindex:0}),f=ye("canvas",{id:"toki-hud-canvas"}),p=ye("div",{class:"toki-objective"}),c=ye("div",{class:"toki-meters"}),g=ye("div",{class:"toki-counters"}),v=ye("div",{class:"toki-say",role:"status"}),E=ye("div",{class:"toki-crosshair",hidden:!0}),_=ye("div",{class:"toki-say-room"},[v]),h=ye("div",{id:"toki-hud"},[p,c,g,_,E]),d=ye("div",{class:"toki-safe"}),S=ye("div",{class:"toki-stick",hidden:!0},[ye("div",{class:"toki-knob"})]),M=ye("div",{class:"toki-touch-buttons",hidden:!0}),y=ye("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Be()}),w=ye("div",{id:"toki-screen",hidden:!0}),m=ye("div",{id:"toki-shell"},[u,f,h,S,M,y,w,d]);m.style.setProperty("--accent",t.theme.accent),m.style.setProperty("--ink",t.theme.ink),m.style.setProperty("--surface",t.theme.surface),e.replaceChildren(m),document.title=t.title;const x=new f2({canvas:u,antialias:n.quality!=="low",powerPreference:"high-performance"});x.shadowMap.enabled=n.quality!=="low",x.shadowMap.type=b_,x.toneMapping=cc,x.info.autoReset=!1;let b=1,A=0,C=!1;const D=()=>{const F=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),K=Math.sqrt(wR[n.quality]/F),re=Math.min(window.devicePixelRatio||1,ER[n.quality],K)*b;Math.abs(re-x.getPixelRatio())>.01&&x.setPixelRatio(re)};D();const N=new AudioContext,P=N.createGain(),I=N.createAnalyser();I.fftSize=512,P.gain.value=n.volume,P.connect(I),I.connect(N.destination);const H=new Float32Array(I.fftSize);let O=0;const z=new Map,k=new Map;let W=0,Z=null,ae=!1;const Fe=[],j=()=>{const F=m.getBoundingClientRect(),K=e.clientWidth||1,re=e.clientHeight||1,X=ni=>{const di=ni.getBoundingClientRect();return di.width<1||di.height<1?null:Object.freeze({left:Math.floor(di.left-F.left),top:Math.floor(di.top-F.top),right:Math.ceil(di.right-F.left),bottom:Math.ceil(di.bottom-F.top)})},oe=window.getComputedStyle(d),Pe=ni=>Math.max(0,Math.round(parseFloat(ni)||0)),ce=Object.freeze({top:Pe(oe.paddingTop),right:Pe(oe.paddingRight),bottom:Pe(oe.paddingBottom),left:Pe(oe.paddingLeft)}),$e=window.getComputedStyle(m).getPropertyValue("--toki-shape").trim(),yt=X(p),Ct=X(c),Gt=X(g),Mn=X(_),Gn=X(M),Yi=X(y);let Li=ce.left,Vt=ce.top,Vn=K-ce.right,hi=re-ce.bottom;for(const ni of[yt,Yi,Gt,Ct,Mn])ni&&(ni.top+ni.bottom<re?Vt=Math.max(Vt,ni.bottom):hi=Math.min(hi,ni.top));return Gn&&Gn.top<hi&&Gn.bottom>Vt&&((Gn.left-Li)*(hi-Vt)>=(Vn-Li)*(Gn.top-Vt)?Vn=Math.min(Vn,Gn.left):hi=Gn.top),Vn=Math.max(Li,Vn),hi=Math.max(Vt,hi),Object.freeze({width:K,height:re,shape:$e==="upright"||$e==="short"?$e:"wide",touch:!y.hidden,inset:ce,objective:yt,meters:Ct,counters:Gt,say:Mn,actions:Gn,pause:Yi,free:Object.freeze({left:Li,top:Vt,right:Vn,bottom:hi})})},he={layout(){return Z??(Z=j())},onLayout(F){typeof F=="function"&&Fe.length<8&&Fe.push(F)},objective(F){p.textContent!==F&&(Z=null),p.textContent=En(F),p.hidden=!F},meter(F,K,re){let X=z.get(F);if(re===null){X==null||X.row.remove(),z.delete(F),Z=null;return}if(!X){Z=null;const oe=ye("div",{class:"toki-meter-fill"}),Pe=ye("div",{class:"toki-meter"},[ye("span",{text:En(K)}),ye("div",{class:"toki-meter-track"},[oe])]);c.append(Pe),X={row:Pe,fill:oe},z.set(F,X)}X.fill.style.width=`${Math.round(Math.min(1,Math.max(0,re))*100)}%`},counter(F,K,re){let X=k.get(F);if(re===null){X==null||X.row.remove(),k.delete(F),Z=null;return}if(!X){Z=null;const oe=ye("strong"),Pe=ye("div",{class:"toki-counter"},[ye("span",{text:En(K)}),oe]);g.append(Pe),X={row:Pe,value:oe},k.set(F,X)}X.value.textContent!==re&&((X.value.textContent||"").length!==re.length&&(Z=null),X.value.textContent=En(re))},say(F,K=4){v.textContent=En(F),v.hidden=!F,Z=null,window.clearTimeout(W),F&&(W=window.setTimeout(()=>{v.hidden=!0,Z=null},K*1e3))},crosshair(F){E.hidden=!F},canvas:f},Me=()=>{var F;he.objective("");for(const K of[...z.keys()])he.meter(K,"",null);for(const K of[...k.keys()])he.counter(K,"",null);he.say(""),he.crosshair(!1),(F=f.getContext("2d"))==null||F.clearRect(0,0,f.width,f.height)};let ve=a?"preview":"title",_e=!1,Oe={title:"",reason:"",results:[],newBest:!1};const xt=(F,K)=>typeof F=="string"||typeof F=="number"?String(F).replace(/\s+/g," ").trim().slice(0,K):"",ke={renderer:x,audio:{ctx:N,out:P},hud:he,owns:F=>yR.has(F)&&dn.owns(F),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(F,K){const re=document.createElement("canvas");return re.width=Math.max(1,Math.min(4096,Math.floor(F))),re.height=Math.max(1,Math.min(4096,Math.floor(K))),re},end(F){if(ve!=="playing")return;ve="ended",_e=!!(F!=null&&F.won),Ye.releaseAll(),Tt();const K=Math.max(0,Math.floor(qe.snapshot().score||0)),re=(Array.isArray(F==null?void 0:F.results)?F.results:[]).slice(0,6).map(oe=>({label:xt(oe==null?void 0:oe.label,24),value:xt(oe==null?void 0:oe.value,24)})).filter(oe=>oe.label&&oe.value),X=K>r;X&&(r=K,s()),Oe={title:xt(F==null?void 0:F.title,40),reason:xt(F==null?void 0:F.reason,160),results:re,newBest:X},dn.gameOver(K,_e),se("ended")},store:{get:F=>i[F],set(F,K){F.length>32||Object.keys(i).length>=16&&!(F in i)||(i[F]=typeof K=="string"?K.slice(0,120):K,s())}}};if(a){const F=(o.get("preview")||"").split(",").filter(Boolean);dn.setOwnedForPreview(F),h.hidden=!0;const K=new Mp;K.background=new Ae(1645345),K.add(new tx(14673663,2105898,1.1));const re=new Vu(16777215,2.4);re.position.set(3,5,4),re.castShadow=!0,K.add(re);const X=new Vu(10467327,1.2);X.position.set(-4,2,-3),K.add(X);const oe=new mt(new hc(1.6,48),new $n({color:2369070,roughness:.9}));oe.rotation.x=-Math.PI/2,oe.receiveShadow=!0,K.add(oe);const Pe=t.preview?t.preview(ke,F):new Hi,ce=new Xr().setFromObject(Pe),$e=ce.getSize(new V),yt=ce.getCenter(new V),Ct=1.5/Math.max($e.x,$e.y,$e.z,.001),Gt=new Hi;Pe.position.sub(yt),Gt.add(Pe),Gt.scale.setScalar(Ct),Gt.position.y=$e.y*Ct/2+.02,K.add(Gt);const Mn=new Kn(38,1,.1,50);Mn.position.set(2.1,1.5,2.6),Mn.lookAt(0,.7,0);const Gn=()=>{const Vt=e.clientWidth||1,Vn=e.clientHeight||1;x.setSize(Vt,Vn,!1),Mn.aspect=Vt/Vn,Mn.updateProjectionMatrix()};new ResizeObserver(Gn).observe(e),Gn();let Yi=0;const Li=Vt=>{l||(Gt.rotation.y=Vt*6e-4),x.info.reset(),x.render(K,Mn),Yi+=1,dn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Yi,runSeconds:0,fps:0,triangles:x.info.render.triangles,drawCalls:x.info.render.calls,shadows:!0,look:ql,audioPeak:0,camera:[Mn.position.x,Mn.position.y,Mn.position.z],yaw:0,pitch:0,device:"keyboard"}),Yi===3&&dn.ready(),window.requestAnimationFrame(Li)};window.requestAnimationFrame(Li);return}const Ze=vR.filter(F=>typeof t.actions[F]=="string"),Ye=new SR({surface:u,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{ve==="playing"?Be():ve==="paused"&&Je==="pause"&&Qe()},onTouch:()=>{pt=!0,ge()},onStick:F=>{S.hidden=!F,F&&(S.style.left=`${F.x}px`,S.style.top=`${F.y}px`,S.firstElementChild.style.transform=`translate(${F.dx}px, ${F.dy}px)`)}});for(const F of Ze){const K=ye("button",{type:"button",class:`toki-touch toki-touch-${F}`,text:En(t.actions[F])}),re=X=>oe=>{oe.preventDefault(),Ye.setTouchAction(F,X)};K.addEventListener("pointerdown",re(!0));for(const X of["pointerup","pointercancel","pointerleave"])K.addEventListener(X,re(!1));M.append(K)}let ze=!1;const lt=()=>{var F;if(Ye.device==="keyboard")try{const K=u.requestPointerLock();(F=K==null?void 0:K.catch)==null||F.call(K,()=>{})}catch{}},Tt=()=>{document.pointerLockElement&&document.exitPointerLock(),ze=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?ze=!0:ze&&ve==="playing"&&(ze=!1,Be())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ve==="playing"&&Be()}),u.addEventListener("pointerdown",F=>{window.focus(),ve==="playing"&&F.pointerType==="mouse"&&lt()});const qe=t.setup(ke),ht={};for(const F of t.options||[])ht[F.id]=((fe=F.choices[0])==null?void 0:fe.id)??"";let we=0,Re=0;const Ge=()=>{Me(),Ye.releaseAll(),qe.start({...ht}),we=0,Re=0,O=0,ve="playing",se(null),N.resume(),dn.gameplayStart(),lt(),C=!1,A=0},Be=()=>{ve==="playing"&&(ve="paused",Ye.releaseAll(),Tt(),N.suspend(),se("pause"))},Qe=()=>{ve==="paused"&&(ve="playing",se(null),N.resume(),lt())},G=()=>{Me(),ve="title",N.resume(),se("title")};dn.onPause(()=>Be()),dn.onContinue(()=>{ve!=="ended"||_e||!fg||!qe.resume||(Ye.releaseAll(),qe.resume(),ve="playing",se(null),N.resume())}),window.addEventListener("keydown",F=>{F.code!=="Enter"||F.repeat||Je!=="title"&&Je!=="ended"&&Je!=="pause"||(F.preventDefault(),Je==="pause"?Qe():Ge())});const At=F=>{var K;F&&(window.parent===window||(K=navigator.userActivation)!=null&&K.hasBeenActive)&&F.focus({preventScroll:!0})};let Je=null,pt=!1;function ge(){const F=pt&&Je===null;M.hidden===F&&(Z=null,ae=!0),M.hidden=!F,y.hidden=!F}let ut="title";const be=(F,K,re,X=!1)=>ye("button",{id:F,type:"button",class:X?"toki-button toki-primary":"toki-button",text:K,onclick:re}),He=(F,K,re,X)=>ye("div",{class:"toki-field"},[ye("span",{class:"toki-label",text:F}),ye("div",{class:"toki-segmented",role:"group","aria-label":F},K.map(oe=>ye("button",{type:"button",class:"toki-segment","aria-pressed":String(re()===oe.id),text:oe.label,onclick:()=>{X(oe.id),se(Je)}})))]),L=(F,K,re,X,oe,Pe)=>{const ce=ye("input",{type:"range",min:K,max:re,step:X,value:oe,"aria-label":F,oninput:()=>{Pe(Number(ce.value)),s()}});return ye("label",{class:"toki-field"},[ye("span",{class:"toki-label",text:F}),ce])},T=(F,K,re)=>{const X=ye("input",{type:"checkbox","aria-label":F,oninput:()=>{re(X.checked),s()}});return X.checked=K,ye("label",{class:"toki-field toki-toggle"},[ye("span",{class:"toki-label",text:F}),X])},Y=()=>Lp.length>0&&dn.hasStore()?be("toki-store","Store",()=>dn.openStore()):null;function se(F){if(Je=F,ge(),w.hidden=F===null,w.dataset.screen=F??"",h.hidden=ve!=="playing"&&ve!=="paused",Z=null,F===null){w.replaceChildren(),At(u);return}let K;if(F==="title")K=ye("div",{class:"toki-panel toki-title"},[ye("h1",{text:En(t.title)}),ye("p",{class:"toki-tagline",text:En(t.tagline)}),ye("p",{class:"toki-briefing",text:En(t.briefing)}),...(t.options||[]).map(re=>He(En(re.label),re.choices.map(X=>({id:X.id,label:En(X.label)})),()=>ht[re.id],X=>{ht[re.id]=X})),ye("div",{class:"toki-row"},[be("toki-play","Play",Ge,!0),Y(),be("toki-settings","Settings",()=>{ut="title",se("settings")}),be("toki-controls","Controls",()=>{ut="title",se("controls")})])]);else if(F==="pause")K=ye("div",{class:"toki-panel"},[ye("h2",{text:"Paused"}),ye("div",{class:"toki-column"},[be("toki-resume","Resume",Qe,!0),Y(),be("toki-settings","Settings",()=>{ut="pause",se("settings")}),be("toki-controls","Controls",()=>{ut="pause",se("controls")}),be("toki-restart","Restart",Ge),be("toki-title","Quit to title",G)])]);else if(F==="ended"){const re=Math.max(0,Math.floor(qe.snapshot().score||0)),X=oe=>oe.toLocaleString("en-US");K=ye("div",{class:`toki-panel toki-ended ${_e?"toki-won":"toki-lost"}`},[ye("p",{class:"toki-tagline",text:_e?"Run complete":"Run over"}),ye("h2",{text:En(Oe.title)||(_e?"You made it":"Not this time")}),Oe.reason?ye("p",{class:"toki-briefing",text:En(Oe.reason)}):null,ye("div",{class:"toki-scoreline"},[ye("div",{class:"toki-score"},[ye("span",{class:"toki-label",text:"Score"}),ye("strong",{text:X(re)})]),ye("div",{class:"toki-score toki-best"},[ye("span",{class:"toki-label",text:Oe.newBest?"New best":"Best"}),ye("strong",{text:X(Math.max(r,re))})])]),Oe.results.length?ye("dl",{class:"toki-results"},Oe.results.flatMap(oe=>[ye("dt",{text:En(oe.label)}),ye("dd",{text:En(oe.value)})])):null,ye("div",{class:"toki-row"},[be("toki-again","Play again",Ge,!0),!_e&&fg&&qe.resume&&dn.hasContinue()?be("toki-continue","Continue",()=>dn.offerContinue()):null,Y(),be("toki-title","Title",G)])])}else if(F==="settings")K=ye("div",{class:"toki-panel"},[ye("h2",{text:"Settings"}),L("Volume",0,1,.05,n.volume,re=>{n.volume=re,P.gain.value=re}),L("Look sensitivity",.2,3,.1,n.sensitivity,re=>{n.sensitivity=re}),T("Invert look up and down",n.invertY,re=>{n.invertY=re}),He("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,re=>{n.quality=re,x.shadowMap.enabled=re!=="low",b=1,C=!1,A=0,D(),s()}),T("Reduce motion",n.reducedMotion,re=>{n.reducedMotion=re}),ye("div",{class:"toki-row"},[be("toki-back","Back",()=>se(ut),!0)])]);else{const re=[["Move",lg[0][1],"Left stick"],["Look",lg[1][1],"Right stick"],...Ze.map(X=>[t.actions[X],ug[X].keyboard,ug[X].controller]),["Pause","Esc or P","Start"]];K=ye("div",{class:"toki-panel"},[ye("h2",{text:"Controls"}),ye("table",{class:"toki-table"},[ye("thead",{},[ye("tr",{},[ye("th",{text:""}),ye("th",{text:"Keyboard and mouse"}),ye("th",{text:"Controller"})])]),ye("tbody",{},re.map(([X,oe,Pe])=>ye("tr",{},[ye("th",{text:X}),ye("td",{text:oe}),ye("td",{text:Pe})])))]),ye("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),ye("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),ye("div",{class:"toki-row"},[be("toki-back","Back",()=>se(ut),!0)])])}w.replaceChildren(K),w.scrollTop=0,At(K.querySelector(".toki-primary"))}const ie=()=>{var re;const F=e.clientWidth||1,K=e.clientHeight||1;D(),x.setSize(F,K,!1),qe.camera.aspect=F/K,qe.camera.updateProjectionMatrix(),f.width=F,f.height=K,Z=null,ae=!0,(re=qe.resize)==null||re.call(qe,F,K)};new ResizeObserver(ie).observe(e),ie();const de=new V,pe=new V;let ee=ql;const ne=()=>{const F=qe.scene,K={...ql,environment:F.environment!==null,fog:F.fog!==null,post:typeof qe.render=="function"};return F.traverseVisible(re=>{if(re instanceof pc){K.lights+=1,re.castShadow&&(K.shadowLights+=1);return}if(!(re instanceof mt))return;K.meshes+=1,re.castShadow&&(K.casters+=1);const X=Array.isArray(re.material)?re.material[0]:re.material;X&&(X instanceof $n?(K.lit+=1,(X.map||X.bumpMap||X.normalMap||X.roughnessMap)&&(K.textured+=1),(X.bumpMap||X.normalMap)&&(K.relief+=1),(K.environment||X.envMap)&&(K.reflecting+=1)):X instanceof u1||X instanceof l1||X instanceof T0?(K.lit+=1,(X.map||X.bumpMap||X.normalMap)&&(K.textured+=1),(X.bumpMap||X.normalMap)&&(K.relief+=1),!(X instanceof T0)&&X.envMap&&(K.reflecting+=1)):X instanceof bi?K.unlit+=1:K.custom+=1)}),K},ue=[];let U=performance.now(),te=0,J=0;const me=F=>{var yt;const K=(F-U)/1e3;U=F;const re=Math.min(Math.max(K,0),1/20);if(J+=1,ae){ae=!1;const Ct=he.layout();for(const Gt of Fe)Gt(Ct)}ve==="playing"?(Ye.beginFrame(re),qe.update(re,Ye),we+=1,Re+=re):(ve==="title"||ve==="ended")&&((yt=qe.idle)==null||yt.call(qe,re)),x.info.reset(),qe.render?qe.render(x):x.render(qe.scene,qe.camera);const X=K>.25;ve!=="paused"&&!X&&(ue.push(K),ue.length>90&&ue.shift());const oe=ue.reduce((Ct,Gt)=>Ct+Gt,0)/Math.max(1,ue.length),Pe=oe>0?1/oe:0;if(J%6===0&&N.state==="running"){I.getFloatTimeDomainData(H);let Ct=0;for(let Gt=0;Gt<H.length;Gt+=1)Ct+=H[Gt]*H[Gt];O=Math.max(O,Math.sqrt(Ct/H.length))}if(X)te=0;else if(ve!=="paused"&&ue.length>=45&&!C){if(A>0)Pe<A*1.1&&(C=!0,b=1,D(),ue.length=0),A=0,te=0;else if(te=Pe<50?te+K:0,te>1.5&&b>.5){const Ct=b===1;Ct&&(A=Pe),b=Math.max(.5,b*(Ct?.7:.85)),D(),te=0,ue.length=0}}(J===2||J%60===0)&&(ee=ne());const ce=qe.snapshot();qe.camera.getWorldPosition(pe),qe.camera.getWorldDirection(de);const $e={phase:ve,score:Math.max(0,Math.floor(ce.score||0)),progress:Math.min(1,Math.max(0,ce.progress||0)),health:Math.min(1,Math.max(0,ce.health??1)),stats:ce.stats||{},tick:we,runSeconds:Re,fps:Pe,triangles:x.info.render.triangles,drawCalls:x.info.render.calls,shadows:x.shadowMap.enabled,look:ee,audioPeak:O,camera:[pe.x,pe.y,pe.z],yaw:Math.atan2(de.x,de.z),pitch:Math.asin(Math.max(-1,Math.min(1,de.y))),device:Ye.device};dn.report($e),J===2&&dn.ready(),window.requestAnimationFrame(me)};se("title"),window.requestAnimationFrame(me)}function AR(){const t=ta.useRef(null),e=ta.useRef(!1);return ta.useEffect(()=>{e.current||!t.current||(e.current=!0,TR(gR,t.current))},[]),Eg.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}R_(document.getElementById("root")).render(Eg.jsx(AR,{}));
