(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const f of c.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&s(f)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function H0(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Qf={exports:{}},Co={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var x_;function Cy(){if(x_)return Co;x_=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,c){var f=null;if(c!==void 0&&(f=""+c),l.key!==void 0&&(f=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:r,type:s,key:f,ref:l!==void 0?l:null,props:c}}return Co.Fragment=t,Co.jsx=i,Co.jsxs=i,Co}var y_;function wy(){return y_||(y_=1,Qf.exports=Cy()),Qf.exports}var O=wy(),Jf={exports:{}},ee={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var S_;function Dy(){if(S_)return ee;S_=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),f=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),x=Symbol.iterator;function y(B){return B===null||typeof B!="object"?null:(B=x&&B[x]||B["@@iterator"],typeof B=="function"?B:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,S={};function v(B,et,St){this.props=B,this.context=et,this.refs=S,this.updater=St||b}v.prototype.isReactComponent={},v.prototype.setState=function(B,et){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,et,"setState")},v.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function N(){}N.prototype=v.prototype;function U(B,et,St){this.props=B,this.context=et,this.refs=S,this.updater=St||b}var T=U.prototype=new N;T.constructor=U,E(T,v.prototype),T.isPureReactComponent=!0;var I=Array.isArray;function P(){}var L={H:null,A:null,T:null,S:null},V=Object.prototype.hasOwnProperty;function w(B,et,St){var Q=St.ref;return{$$typeof:r,type:B,key:et,ref:Q!==void 0?Q:null,props:St}}function C(B,et){return w(B.type,et,B.props)}function G(B){return typeof B=="object"&&B!==null&&B.$$typeof===r}function ot(B){var et={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function(St){return et[St]})}var at=/\/+/g;function pt(B,et){return typeof B=="object"&&B!==null&&B.key!=null?ot(""+B.key):et.toString(36)}function mt(B){switch(B.status){case"fulfilled":return B.value;case"rejected":throw B.reason;default:switch(typeof B.status=="string"?B.then(P,P):(B.status="pending",B.then(function(et){B.status==="pending"&&(B.status="fulfilled",B.value=et)},function(et){B.status==="pending"&&(B.status="rejected",B.reason=et)})),B.status){case"fulfilled":return B.value;case"rejected":throw B.reason}}throw B}function F(B,et,St,Q,ut){var Et=typeof B;(Et==="undefined"||Et==="boolean")&&(B=null);var yt=!1;if(B===null)yt=!0;else switch(Et){case"bigint":case"string":case"number":yt=!0;break;case"object":switch(B.$$typeof){case r:case t:yt=!0;break;case g:return yt=B._init,F(yt(B._payload),et,St,Q,ut)}}if(yt)return ut=ut(B),yt=Q===""?"."+pt(B,0):Q,I(ut)?(St="",yt!=null&&(St=yt.replace(at,"$&/")+"/"),F(ut,et,St,"",function(ne){return ne})):ut!=null&&(G(ut)&&(ut=C(ut,St+(ut.key==null||B&&B.key===ut.key?"":(""+ut.key).replace(at,"$&/")+"/")+yt)),et.push(ut)),1;yt=0;var Ht=Q===""?".":Q+":";if(I(B))for(var Ft=0;Ft<B.length;Ft++)Q=B[Ft],Et=Ht+pt(Q,Ft),yt+=F(Q,et,St,Et,ut);else if(Ft=y(B),typeof Ft=="function")for(B=Ft.call(B),Ft=0;!(Q=B.next()).done;)Q=Q.value,Et=Ht+pt(Q,Ft++),yt+=F(Q,et,St,Et,ut);else if(Et==="object"){if(typeof B.then=="function")return F(mt(B),et,St,Q,ut);throw et=String(B),Error("Objects are not valid as a React child (found: "+(et==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":et)+"). If you meant to render a collection of children, use an array instead.")}return yt}function K(B,et,St){if(B==null)return B;var Q=[],ut=0;return F(B,Q,"","",function(Et){return et.call(St,Et,ut++)}),Q}function Y(B){if(B._status===-1){var et=B._result;et=et(),et.then(function(St){(B._status===0||B._status===-1)&&(B._status=1,B._result=St)},function(St){(B._status===0||B._status===-1)&&(B._status=2,B._result=St)}),B._status===-1&&(B._status=0,B._result=et)}if(B._status===1)return B._result.default;throw B._result}var xt=typeof reportError=="function"?reportError:function(B){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var et=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof B=="object"&&B!==null&&typeof B.message=="string"?String(B.message):String(B),error:B});if(!window.dispatchEvent(et))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",B);return}console.error(B)},bt={map:K,forEach:function(B,et,St){K(B,function(){et.apply(this,arguments)},St)},count:function(B){var et=0;return K(B,function(){et++}),et},toArray:function(B){return K(B,function(et){return et})||[]},only:function(B){if(!G(B))throw Error("React.Children.only expected to receive a single React element child.");return B}};return ee.Activity=_,ee.Children=bt,ee.Component=v,ee.Fragment=i,ee.Profiler=l,ee.PureComponent=U,ee.StrictMode=s,ee.Suspense=p,ee.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=L,ee.__COMPILER_RUNTIME={__proto__:null,c:function(B){return L.H.useMemoCache(B)}},ee.cache=function(B){return function(){return B.apply(null,arguments)}},ee.cacheSignal=function(){return null},ee.cloneElement=function(B,et,St){if(B==null)throw Error("The argument must be a React element, but you passed "+B+".");var Q=E({},B.props),ut=B.key;if(et!=null)for(Et in et.key!==void 0&&(ut=""+et.key),et)!V.call(et,Et)||Et==="key"||Et==="__self"||Et==="__source"||Et==="ref"&&et.ref===void 0||(Q[Et]=et[Et]);var Et=arguments.length-2;if(Et===1)Q.children=St;else if(1<Et){for(var yt=Array(Et),Ht=0;Ht<Et;Ht++)yt[Ht]=arguments[Ht+2];Q.children=yt}return w(B.type,ut,Q)},ee.createContext=function(B){return B={$$typeof:f,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null},B.Provider=B,B.Consumer={$$typeof:c,_context:B},B},ee.createElement=function(B,et,St){var Q,ut={},Et=null;if(et!=null)for(Q in et.key!==void 0&&(Et=""+et.key),et)V.call(et,Q)&&Q!=="key"&&Q!=="__self"&&Q!=="__source"&&(ut[Q]=et[Q]);var yt=arguments.length-2;if(yt===1)ut.children=St;else if(1<yt){for(var Ht=Array(yt),Ft=0;Ft<yt;Ft++)Ht[Ft]=arguments[Ft+2];ut.children=Ht}if(B&&B.defaultProps)for(Q in yt=B.defaultProps,yt)ut[Q]===void 0&&(ut[Q]=yt[Q]);return w(B,Et,ut)},ee.createRef=function(){return{current:null}},ee.forwardRef=function(B){return{$$typeof:h,render:B}},ee.isValidElement=G,ee.lazy=function(B){return{$$typeof:g,_payload:{_status:-1,_result:B},_init:Y}},ee.memo=function(B,et){return{$$typeof:m,type:B,compare:et===void 0?null:et}},ee.startTransition=function(B){var et=L.T,St={};L.T=St;try{var Q=B(),ut=L.S;ut!==null&&ut(St,Q),typeof Q=="object"&&Q!==null&&typeof Q.then=="function"&&Q.then(P,xt)}catch(Et){xt(Et)}finally{et!==null&&St.types!==null&&(et.types=St.types),L.T=et}},ee.unstable_useCacheRefresh=function(){return L.H.useCacheRefresh()},ee.use=function(B){return L.H.use(B)},ee.useActionState=function(B,et,St){return L.H.useActionState(B,et,St)},ee.useCallback=function(B,et){return L.H.useCallback(B,et)},ee.useContext=function(B){return L.H.useContext(B)},ee.useDebugValue=function(){},ee.useDeferredValue=function(B,et){return L.H.useDeferredValue(B,et)},ee.useEffect=function(B,et){return L.H.useEffect(B,et)},ee.useEffectEvent=function(B){return L.H.useEffectEvent(B)},ee.useId=function(){return L.H.useId()},ee.useImperativeHandle=function(B,et,St){return L.H.useImperativeHandle(B,et,St)},ee.useInsertionEffect=function(B,et){return L.H.useInsertionEffect(B,et)},ee.useLayoutEffect=function(B,et){return L.H.useLayoutEffect(B,et)},ee.useMemo=function(B,et){return L.H.useMemo(B,et)},ee.useOptimistic=function(B,et){return L.H.useOptimistic(B,et)},ee.useReducer=function(B,et,St){return L.H.useReducer(B,et,St)},ee.useRef=function(B){return L.H.useRef(B)},ee.useState=function(B){return L.H.useState(B)},ee.useSyncExternalStore=function(B,et,St){return L.H.useSyncExternalStore(B,et,St)},ee.useTransition=function(){return L.H.useTransition()},ee.version="19.2.4",ee}var M_;function Td(){return M_||(M_=1,Jf.exports=Dy()),Jf.exports}var pe=Td();const Uy=H0(pe);var $f={exports:{}},wo={},th={exports:{}},eh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var E_;function Ny(){return E_||(E_=1,(function(r){function t(F,K){var Y=F.length;F.push(K);t:for(;0<Y;){var xt=Y-1>>>1,bt=F[xt];if(0<l(bt,K))F[xt]=K,F[Y]=bt,Y=xt;else break t}}function i(F){return F.length===0?null:F[0]}function s(F){if(F.length===0)return null;var K=F[0],Y=F.pop();if(Y!==K){F[0]=Y;t:for(var xt=0,bt=F.length,B=bt>>>1;xt<B;){var et=2*(xt+1)-1,St=F[et],Q=et+1,ut=F[Q];if(0>l(St,Y))Q<bt&&0>l(ut,St)?(F[xt]=ut,F[Q]=Y,xt=Q):(F[xt]=St,F[et]=Y,xt=et);else if(Q<bt&&0>l(ut,Y))F[xt]=ut,F[Q]=Y,xt=Q;else break t}}return K}function l(F,K){var Y=F.sortIndex-K.sortIndex;return Y!==0?Y:F.id-K.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;r.unstable_now=function(){return c.now()}}else{var f=Date,h=f.now();r.unstable_now=function(){return f.now()-h}}var p=[],m=[],g=1,_=null,x=3,y=!1,b=!1,E=!1,S=!1,v=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function T(F){for(var K=i(m);K!==null;){if(K.callback===null)s(m);else if(K.startTime<=F)s(m),K.sortIndex=K.expirationTime,t(p,K);else break;K=i(m)}}function I(F){if(E=!1,T(F),!b)if(i(p)!==null)b=!0,P||(P=!0,ot());else{var K=i(m);K!==null&&mt(I,K.startTime-F)}}var P=!1,L=-1,V=5,w=-1;function C(){return S?!0:!(r.unstable_now()-w<V)}function G(){if(S=!1,P){var F=r.unstable_now();w=F;var K=!0;try{t:{b=!1,E&&(E=!1,N(L),L=-1),y=!0;var Y=x;try{e:{for(T(F),_=i(p);_!==null&&!(_.expirationTime>F&&C());){var xt=_.callback;if(typeof xt=="function"){_.callback=null,x=_.priorityLevel;var bt=xt(_.expirationTime<=F);if(F=r.unstable_now(),typeof bt=="function"){_.callback=bt,T(F),K=!0;break e}_===i(p)&&s(p),T(F)}else s(p);_=i(p)}if(_!==null)K=!0;else{var B=i(m);B!==null&&mt(I,B.startTime-F),K=!1}}break t}finally{_=null,x=Y,y=!1}K=void 0}}finally{K?ot():P=!1}}}var ot;if(typeof U=="function")ot=function(){U(G)};else if(typeof MessageChannel<"u"){var at=new MessageChannel,pt=at.port2;at.port1.onmessage=G,ot=function(){pt.postMessage(null)}}else ot=function(){v(G,0)};function mt(F,K){L=v(function(){F(r.unstable_now())},K)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(F){F.callback=null},r.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<F?Math.floor(1e3/F):5},r.unstable_getCurrentPriorityLevel=function(){return x},r.unstable_next=function(F){switch(x){case 1:case 2:case 3:var K=3;break;default:K=x}var Y=x;x=K;try{return F()}finally{x=Y}},r.unstable_requestPaint=function(){S=!0},r.unstable_runWithPriority=function(F,K){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var Y=x;x=F;try{return K()}finally{x=Y}},r.unstable_scheduleCallback=function(F,K,Y){var xt=r.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?xt+Y:xt):Y=xt,F){case 1:var bt=-1;break;case 2:bt=250;break;case 5:bt=1073741823;break;case 4:bt=1e4;break;default:bt=5e3}return bt=Y+bt,F={id:g++,callback:K,priorityLevel:F,startTime:Y,expirationTime:bt,sortIndex:-1},Y>xt?(F.sortIndex=Y,t(m,F),i(p)===null&&F===i(m)&&(E?(N(L),L=-1):E=!0,mt(I,Y-xt))):(F.sortIndex=bt,t(p,F),b||y||(b=!0,P||(P=!0,ot()))),F},r.unstable_shouldYield=C,r.unstable_wrapCallback=function(F){var K=x;return function(){var Y=x;x=K;try{return F.apply(this,arguments)}finally{x=Y}}}})(eh)),eh}var b_;function Ly(){return b_||(b_=1,th.exports=Ny()),th.exports}var nh={exports:{}},Rn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var T_;function Oy(){if(T_)return Rn;T_=1;var r=Td();function t(p){var m="https://react.dev/errors/"+p;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)m+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+p+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(p,m,g){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:_==null?null:""+_,children:p,containerInfo:m,implementation:g}}var f=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(p,m){if(p==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Rn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Rn.createPortal=function(p,m){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(t(299));return c(p,m,null,g)},Rn.flushSync=function(p){var m=f.T,g=s.p;try{if(f.T=null,s.p=2,p)return p()}finally{f.T=m,s.p=g,s.d.f()}},Rn.preconnect=function(p,m){typeof p=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(p,m))},Rn.prefetchDNS=function(p){typeof p=="string"&&s.d.D(p)},Rn.preinit=function(p,m){if(typeof p=="string"&&m&&typeof m.as=="string"){var g=m.as,_=h(g,m.crossOrigin),x=typeof m.integrity=="string"?m.integrity:void 0,y=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;g==="style"?s.d.S(p,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:_,integrity:x,fetchPriority:y}):g==="script"&&s.d.X(p,{crossOrigin:_,integrity:x,fetchPriority:y,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Rn.preinitModule=function(p,m){if(typeof p=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var g=h(m.as,m.crossOrigin);s.d.M(p,{crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&s.d.M(p)},Rn.preload=function(p,m){if(typeof p=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var g=m.as,_=h(g,m.crossOrigin);s.d.L(p,g,{crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Rn.preloadModule=function(p,m){if(typeof p=="string")if(m){var g=h(m.as,m.crossOrigin);s.d.m(p,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else s.d.m(p)},Rn.requestFormReset=function(p){s.d.r(p)},Rn.unstable_batchedUpdates=function(p,m){return p(m)},Rn.useFormState=function(p,m,g){return f.H.useFormState(p,m,g)},Rn.useFormStatus=function(){return f.H.useHostTransitionStatus()},Rn.version="19.2.4",Rn}var A_;function Py(){if(A_)return nh.exports;A_=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),nh.exports=Oy(),nh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var R_;function zy(){if(R_)return wo;R_=1;var r=Ly(),t=Td(),i=Py();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var n=e,a=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(a=n.return),e=n.return;while(e)}return n.tag===3?a:null}function f(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function h(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(c(e)!==e)throw Error(s(188))}function m(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,o=n;;){var u=a.return;if(u===null)break;var d=u.alternate;if(d===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===d.child){for(d=u.child;d;){if(d===a)return p(u),e;if(d===o)return p(u),n;d=d.sibling}throw Error(s(188))}if(a.return!==o.return)a=u,o=d;else{for(var M=!1,A=u.child;A;){if(A===a){M=!0,a=u,o=d;break}if(A===o){M=!0,o=u,a=d;break}A=A.sibling}if(!M){for(A=d.child;A;){if(A===a){M=!0,a=d,o=u;break}if(A===o){M=!0,o=d,a=u;break}A=A.sibling}if(!M)throw Error(s(189))}}if(a.alternate!==o)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function g(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=g(e),n!==null)return n;e=e.sibling}return null}var _=Object.assign,x=Symbol.for("react.element"),y=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),E=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),v=Symbol.for("react.profiler"),N=Symbol.for("react.consumer"),U=Symbol.for("react.context"),T=Symbol.for("react.forward_ref"),I=Symbol.for("react.suspense"),P=Symbol.for("react.suspense_list"),L=Symbol.for("react.memo"),V=Symbol.for("react.lazy"),w=Symbol.for("react.activity"),C=Symbol.for("react.memo_cache_sentinel"),G=Symbol.iterator;function ot(e){return e===null||typeof e!="object"?null:(e=G&&e[G]||e["@@iterator"],typeof e=="function"?e:null)}var at=Symbol.for("react.client.reference");function pt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===at?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case E:return"Fragment";case v:return"Profiler";case S:return"StrictMode";case I:return"Suspense";case P:return"SuspenseList";case w:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case b:return"Portal";case U:return e.displayName||"Context";case N:return(e._context.displayName||"Context")+".Consumer";case T:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case L:return n=e.displayName||null,n!==null?n:pt(e.type)||"Memo";case V:n=e._payload,e=e._init;try{return pt(e(n))}catch{}}return null}var mt=Array.isArray,F=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,K=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Y={pending:!1,data:null,method:null,action:null},xt=[],bt=-1;function B(e){return{current:e}}function et(e){0>bt||(e.current=xt[bt],xt[bt]=null,bt--)}function St(e,n){bt++,xt[bt]=e.current,e.current=n}var Q=B(null),ut=B(null),Et=B(null),yt=B(null);function Ht(e,n){switch(St(Et,n),St(ut,e),St(Q,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Vg(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Vg(n),e=kg(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}et(Q),St(Q,e)}function Ft(){et(Q),et(ut),et(Et)}function ne(e){e.memoizedState!==null&&St(yt,e);var n=Q.current,a=kg(n,e.type);n!==a&&(St(ut,e),St(Q,a))}function Le(e){ut.current===e&&(et(Q),et(ut)),yt.current===e&&(et(yt),bo._currentValue=Y)}var fe,Xe;function q(e){if(fe===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);fe=n&&n[1]||"",Xe=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+fe+e+Xe}var bn=!1;function ue(e,n){if(!e||bn)return"";bn=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(lt){var nt=lt}Reflect.construct(e,[],_t)}else{try{_t.call()}catch(lt){nt=lt}e.call(_t.prototype)}}else{try{throw Error()}catch(lt){nt=lt}(_t=e())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(lt){if(lt&&nt&&typeof lt.stack=="string")return[lt.stack,nt.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=o.DetermineComponentFrameRoot(),M=d[0],A=d[1];if(M&&A){var H=M.split(`
`),$=A.split(`
`);for(u=o=0;o<H.length&&!H[o].includes("DetermineComponentFrameRoot");)o++;for(;u<$.length&&!$[u].includes("DetermineComponentFrameRoot");)u++;if(o===H.length||u===$.length)for(o=H.length-1,u=$.length-1;1<=o&&0<=u&&H[o]!==$[u];)u--;for(;1<=o&&0<=u;o--,u--)if(H[o]!==$[u]){if(o!==1||u!==1)do if(o--,u--,0>u||H[o]!==$[u]){var ft=`
`+H[o].replace(" at new "," at ");return e.displayName&&ft.includes("<anonymous>")&&(ft=ft.replace("<anonymous>",e.displayName)),ft}while(1<=o&&0<=u);break}}}finally{bn=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?q(a):""}function me(e,n){switch(e.tag){case 26:case 27:case 5:return q(e.type);case 16:return q("Lazy");case 13:return e.child!==n&&n!==null?q("Suspense Fallback"):q("Suspense");case 19:return q("SuspenseList");case 0:case 15:return ue(e.type,!1);case 11:return ue(e.type.render,!1);case 1:return ue(e.type,!0);case 31:return q("Activity");default:return""}}function Zt(e){try{var n="",a=null;do n+=me(e,a),a=e,e=e.return;while(e);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var we=Object.prototype.hasOwnProperty,qt=r.unstable_scheduleCallback,z=r.unstable_cancelCallback,R=r.unstable_shouldYield,it=r.unstable_requestPaint,ht=r.unstable_now,Mt=r.unstable_getCurrentPriorityLevel,gt=r.unstable_ImmediatePriority,Xt=r.unstable_UserBlockingPriority,Ut=r.unstable_NormalPriority,Pt=r.unstable_LowPriority,ge=r.unstable_IdlePriority,At=r.log,zt=r.unstable_setDisableYieldValue,Yt=null,jt=null;function Ot(e){if(typeof At=="function"&&zt(e),jt&&typeof jt.setStrictMode=="function")try{jt.setStrictMode(Yt,e)}catch{}}var Jt=Math.clz32?Math.clz32:X,ae=Math.log,Oe=Math.LN2;function X(e){return e>>>=0,e===0?32:31-(ae(e)/Oe|0)|0}var Rt=256,ct=262144,vt=4194304;function Ct(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Nt(e,n,a){var o=e.pendingLanes;if(o===0)return 0;var u=0,d=e.suspendedLanes,M=e.pingedLanes;e=e.warmLanes;var A=o&134217727;return A!==0?(o=A&~d,o!==0?u=Ct(o):(M&=A,M!==0?u=Ct(M):a||(a=A&~e,a!==0&&(u=Ct(a))))):(A=o&~d,A!==0?u=Ct(A):M!==0?u=Ct(M):a||(a=o&~e,a!==0&&(u=Ct(a)))),u===0?0:n!==0&&n!==u&&(n&d)===0&&(d=u&-u,a=n&-n,d>=a||d===32&&(a&4194048)!==0)?n:u}function $t(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function je(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function on(){var e=vt;return vt<<=1,(vt&62914560)===0&&(vt=4194304),e}function Ee(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function _n(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function pi(e,n,a,o,u,d){var M=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var A=e.entanglements,H=e.expirationTimes,$=e.hiddenUpdates;for(a=M&~a;0<a;){var ft=31-Jt(a),_t=1<<ft;A[ft]=0,H[ft]=-1;var nt=$[ft];if(nt!==null)for($[ft]=null,ft=0;ft<nt.length;ft++){var lt=nt[ft];lt!==null&&(lt.lane&=-536870913)}a&=~_t}o!==0&&zr(e,o,0),d!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=d&~(M&~n))}function zr(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var o=31-Jt(n);e.entangledLanes|=n,e.entanglements[o]=e.entanglements[o]|1073741824|a&261930}function Br(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var o=31-Jt(a),u=1<<o;u&n|e[o]&n&&(e[o]|=n),a&=~u}}function Ai(e,n){var a=n&-n;return a=(a&42)!==0?1:Za(a),(a&(e.suspendedLanes|n))!==0?0:a}function Za(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Cs(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Ir(){var e=K.p;return e!==0?e:(e=window.event,e===void 0?32:h_(e.type))}function Ka(e,n){var a=K.p;try{return K.p=e,n()}finally{K.p=a}}var mi=Math.random().toString(36).slice(2),Ye="__reactFiber$"+mi,vn="__reactProps$"+mi,Oi="__reactContainer$"+mi,Fr="__reactEvents$"+mi,Xc="__reactListeners$"+mi,jc="__reactHandles$"+mi,D="__reactResources$"+mi,j="__reactMarker$"+mi;function rt(e){delete e[Ye],delete e[vn],delete e[Fr],delete e[Xc],delete e[jc]}function st(e){var n=e[Ye];if(n)return n;for(var a=e.parentNode;a;){if(n=a[Oi]||a[Ye]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=Kg(e);e!==null;){if(a=e[Ye])return a;e=Kg(e)}return n}e=a,a=e.parentNode}return null}function W(e){if(e=e[Ye]||e[Oi]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Tt(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function wt(e){var n=e[D];return n||(n=e[D]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Dt(e){e[j]=!0}var Gt=new Set,te={};function Qt(e,n){Bt(e,n),Bt(e+"Capture",n)}function Bt(e,n){for(te[e]=n,e=0;e<n.length;e++)Gt.add(n[e])}var Me=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),De={},Pe={};function Tn(e){return we.call(Pe,e)?!0:we.call(De,e)?!1:Me.test(e)?Pe[e]=!0:(De[e]=!0,!1)}function xe(e,n,a){if(Tn(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+a)}}function Vt(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+a)}}function ln(e,n,a,o){if(o===null)e.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,""+o)}}function ie(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function On(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function ha(e,n,a){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,d=o.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(M){a=""+M,d.call(this,M)}}),Object.defineProperty(e,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(M){a=""+M},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function xn(e){if(!e._valueTracker){var n=On(e)?"checked":"value";e._valueTracker=ha(e,n,""+e[n])}}function da(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return e&&(o=On(e)?e.checked?"true":"false":e.value),e=o,e!==a?(n.setValue(e),!0):!1}function Ce(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var ti=/[\n"\\]/g;function dn(e){return e.replace(ti,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function An(e,n,a,o,u,d,M,A){e.name="",M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"?e.type=M:e.removeAttribute("type"),n!=null?M==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+ie(n)):e.value!==""+ie(n)&&(e.value=""+ie(n)):M!=="submit"&&M!=="reset"||e.removeAttribute("value"),n!=null?ei(e,M,ie(n)):a!=null?ei(e,M,ie(a)):o!=null&&e.removeAttribute("value"),u==null&&d!=null&&(e.defaultChecked=!!d),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?e.name=""+ie(A):e.removeAttribute("name")}function gi(e,n,a,o,u,d,M,A){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(e.type=d),n!=null||a!=null){if(!(d!=="submit"&&d!=="reset"||n!=null)){xn(e);return}a=a!=null?""+ie(a):"",n=n!=null?""+ie(n):a,A||n===e.value||(e.value=n),e.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=A?e.checked:!!o,e.defaultChecked=!!o,M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"&&(e.name=M),xn(e)}function ei(e,n,a){n==="number"&&Ce(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function Pi(e,n,a,o){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&o&&(e[a].defaultSelected=!0)}else{for(a=""+ie(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,o&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function Bd(e,n,a){if(n!=null&&(n=""+ie(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+ie(a):""}function Id(e,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(s(92));if(mt(o)){if(1<o.length)throw Error(s(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=ie(n),e.defaultValue=a,o=e.textContent,o===a&&o!==""&&o!==null&&(e.value=o),xn(e)}function ws(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var Ev=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Fd(e,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":o?e.setProperty(n,a):typeof a!="number"||a===0||Ev.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Hd(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="");for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&Fd(e,u,o)}else for(var d in n)n.hasOwnProperty(d)&&Fd(e,d,n[d])}function Wc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var bv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Tv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Xo(e){return Tv.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function zi(){}var qc=null;function Yc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ds=null,Us=null;function Gd(e){var n=W(e);if(n&&(e=n.stateNode)){var a=e[vn]||null;t:switch(e=n.stateNode,n.type){case"input":if(An(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+dn(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==e&&o.form===e.form){var u=o[vn]||null;if(!u)throw Error(s(90));An(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===e.form&&da(o)}break t;case"textarea":Bd(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Pi(e,!!a.multiple,n,!1)}}}var Zc=!1;function Vd(e,n,a){if(Zc)return e(n,a);Zc=!0;try{var o=e(n);return o}finally{if(Zc=!1,(Ds!==null||Us!==null)&&(Ul(),Ds&&(n=Ds,e=Us,Us=Ds=null,Gd(n),e)))for(n=0;n<e.length;n++)Gd(e[n])}}function Hr(e,n){var a=e.stateNode;if(a===null)return null;var o=a[vn]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Bi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Kc=!1;if(Bi)try{var Gr={};Object.defineProperty(Gr,"passive",{get:function(){Kc=!0}}),window.addEventListener("test",Gr,Gr),window.removeEventListener("test",Gr,Gr)}catch{Kc=!1}var pa=null,Qc=null,jo=null;function kd(){if(jo)return jo;var e,n=Qc,a=n.length,o,u="value"in pa?pa.value:pa.textContent,d=u.length;for(e=0;e<a&&n[e]===u[e];e++);var M=a-e;for(o=1;o<=M&&n[a-o]===u[d-o];o++);return jo=u.slice(e,1<o?1-o:void 0)}function Wo(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function qo(){return!0}function Xd(){return!1}function Pn(e){function n(a,o,u,d,M){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=d,this.target=M,this.currentTarget=null;for(var A in e)e.hasOwnProperty(A)&&(a=e[A],this[A]=a?a(d):d[A]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?qo:Xd,this.isPropagationStopped=Xd,this}return _(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=qo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=qo)},persist:function(){},isPersistent:qo}),n}var Qa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Yo=Pn(Qa),Vr=_({},Qa,{view:0,detail:0}),Av=Pn(Vr),Jc,$c,kr,Zo=_({},Vr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:eu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==kr&&(kr&&e.type==="mousemove"?(Jc=e.screenX-kr.screenX,$c=e.screenY-kr.screenY):$c=Jc=0,kr=e),Jc)},movementY:function(e){return"movementY"in e?e.movementY:$c}}),jd=Pn(Zo),Rv=_({},Zo,{dataTransfer:0}),Cv=Pn(Rv),wv=_({},Vr,{relatedTarget:0}),tu=Pn(wv),Dv=_({},Qa,{animationName:0,elapsedTime:0,pseudoElement:0}),Uv=Pn(Dv),Nv=_({},Qa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Lv=Pn(Nv),Ov=_({},Qa,{data:0}),Wd=Pn(Ov),Pv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},zv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Bv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Iv(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Bv[e])?!!n[e]:!1}function eu(){return Iv}var Fv=_({},Vr,{key:function(e){if(e.key){var n=Pv[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Wo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?zv[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:eu,charCode:function(e){return e.type==="keypress"?Wo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Wo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Hv=Pn(Fv),Gv=_({},Zo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),qd=Pn(Gv),Vv=_({},Vr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:eu}),kv=Pn(Vv),Xv=_({},Qa,{propertyName:0,elapsedTime:0,pseudoElement:0}),jv=Pn(Xv),Wv=_({},Zo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),qv=Pn(Wv),Yv=_({},Qa,{newState:0,oldState:0}),Zv=Pn(Yv),Kv=[9,13,27,32],nu=Bi&&"CompositionEvent"in window,Xr=null;Bi&&"documentMode"in document&&(Xr=document.documentMode);var Qv=Bi&&"TextEvent"in window&&!Xr,Yd=Bi&&(!nu||Xr&&8<Xr&&11>=Xr),Zd=" ",Kd=!1;function Qd(e,n){switch(e){case"keyup":return Kv.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Jd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ns=!1;function Jv(e,n){switch(e){case"compositionend":return Jd(n);case"keypress":return n.which!==32?null:(Kd=!0,Zd);case"textInput":return e=n.data,e===Zd&&Kd?null:e;default:return null}}function $v(e,n){if(Ns)return e==="compositionend"||!nu&&Qd(e,n)?(e=kd(),jo=Qc=pa=null,Ns=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Yd&&n.locale!=="ko"?null:n.data;default:return null}}var tx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function $d(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!tx[e.type]:n==="textarea"}function tp(e,n,a,o){Ds?Us?Us.push(o):Us=[o]:Ds=o,n=Il(n,"onChange"),0<n.length&&(a=new Yo("onChange","change",null,a,o),e.push({event:a,listeners:n}))}var jr=null,Wr=null;function ex(e){zg(e,0)}function Ko(e){var n=Tt(e);if(da(n))return e}function ep(e,n){if(e==="change")return n}var np=!1;if(Bi){var iu;if(Bi){var au="oninput"in document;if(!au){var ip=document.createElement("div");ip.setAttribute("oninput","return;"),au=typeof ip.oninput=="function"}iu=au}else iu=!1;np=iu&&(!document.documentMode||9<document.documentMode)}function ap(){jr&&(jr.detachEvent("onpropertychange",sp),Wr=jr=null)}function sp(e){if(e.propertyName==="value"&&Ko(Wr)){var n=[];tp(n,Wr,e,Yc(e)),Vd(ex,n)}}function nx(e,n,a){e==="focusin"?(ap(),jr=n,Wr=a,jr.attachEvent("onpropertychange",sp)):e==="focusout"&&ap()}function ix(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ko(Wr)}function ax(e,n){if(e==="click")return Ko(n)}function sx(e,n){if(e==="input"||e==="change")return Ko(n)}function rx(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var jn=typeof Object.is=="function"?Object.is:rx;function qr(e,n){if(jn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!we.call(n,u)||!jn(e[u],n[u]))return!1}return!0}function rp(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function op(e,n){var a=rp(e);e=0;for(var o;a;){if(a.nodeType===3){if(o=e+a.textContent.length,e<=n&&o>=n)return{node:a,offset:n-e};e=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=rp(a)}}function lp(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?lp(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function cp(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Ce(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Ce(e.document)}return n}function su(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var ox=Bi&&"documentMode"in document&&11>=document.documentMode,Ls=null,ru=null,Yr=null,ou=!1;function up(e,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;ou||Ls==null||Ls!==Ce(o)||(o=Ls,"selectionStart"in o&&su(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Yr&&qr(Yr,o)||(Yr=o,o=Il(ru,"onSelect"),0<o.length&&(n=new Yo("onSelect","select",null,n,a),e.push({event:n,listeners:o}),n.target=Ls)))}function Ja(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Os={animationend:Ja("Animation","AnimationEnd"),animationiteration:Ja("Animation","AnimationIteration"),animationstart:Ja("Animation","AnimationStart"),transitionrun:Ja("Transition","TransitionRun"),transitionstart:Ja("Transition","TransitionStart"),transitioncancel:Ja("Transition","TransitionCancel"),transitionend:Ja("Transition","TransitionEnd")},lu={},fp={};Bi&&(fp=document.createElement("div").style,"AnimationEvent"in window||(delete Os.animationend.animation,delete Os.animationiteration.animation,delete Os.animationstart.animation),"TransitionEvent"in window||delete Os.transitionend.transition);function $a(e){if(lu[e])return lu[e];if(!Os[e])return e;var n=Os[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in fp)return lu[e]=n[a];return e}var hp=$a("animationend"),dp=$a("animationiteration"),pp=$a("animationstart"),lx=$a("transitionrun"),cx=$a("transitionstart"),ux=$a("transitioncancel"),mp=$a("transitionend"),gp=new Map,cu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");cu.push("scrollEnd");function _i(e,n){gp.set(e,n),Qt(n,[e])}var Qo=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ni=[],Ps=0,uu=0;function Jo(){for(var e=Ps,n=uu=Ps=0;n<e;){var a=ni[n];ni[n++]=null;var o=ni[n];ni[n++]=null;var u=ni[n];ni[n++]=null;var d=ni[n];if(ni[n++]=null,o!==null&&u!==null){var M=o.pending;M===null?u.next=u:(u.next=M.next,M.next=u),o.pending=u}d!==0&&_p(a,u,d)}}function $o(e,n,a,o){ni[Ps++]=e,ni[Ps++]=n,ni[Ps++]=a,ni[Ps++]=o,uu|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function fu(e,n,a,o){return $o(e,n,a,o),tl(e)}function ts(e,n){return $o(e,null,null,n),tl(e)}function _p(e,n,a){e.lanes|=a;var o=e.alternate;o!==null&&(o.lanes|=a);for(var u=!1,d=e.return;d!==null;)d.childLanes|=a,o=d.alternate,o!==null&&(o.childLanes|=a),d.tag===22&&(e=d.stateNode,e===null||e._visibility&1||(u=!0)),e=d,d=d.return;return e.tag===3?(d=e.stateNode,u&&n!==null&&(u=31-Jt(a),e=d.hiddenUpdates,o=e[u],o===null?e[u]=[n]:o.push(n),n.lane=a|536870912),d):null}function tl(e){if(50<_o)throw _o=0,Sf=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var zs={};function fx(e,n,a,o){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wn(e,n,a,o){return new fx(e,n,a,o)}function hu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ii(e,n){var a=e.alternate;return a===null?(a=Wn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function vp(e,n){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function el(e,n,a,o,u,d){var M=0;if(o=e,typeof e=="function")hu(e)&&(M=1);else if(typeof e=="string")M=gy(e,a,Q.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case w:return e=Wn(31,a,n,u),e.elementType=w,e.lanes=d,e;case E:return es(a.children,u,d,n);case S:M=8,u|=24;break;case v:return e=Wn(12,a,n,u|2),e.elementType=v,e.lanes=d,e;case I:return e=Wn(13,a,n,u),e.elementType=I,e.lanes=d,e;case P:return e=Wn(19,a,n,u),e.elementType=P,e.lanes=d,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case U:M=10;break t;case N:M=9;break t;case T:M=11;break t;case L:M=14;break t;case V:M=16,o=null;break t}M=29,a=Error(s(130,e===null?"null":typeof e,"")),o=null}return n=Wn(M,a,n,u),n.elementType=e,n.type=o,n.lanes=d,n}function es(e,n,a,o){return e=Wn(7,e,o,n),e.lanes=a,e}function du(e,n,a){return e=Wn(6,e,null,n),e.lanes=a,e}function xp(e){var n=Wn(18,null,null,0);return n.stateNode=e,n}function pu(e,n,a){return n=Wn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var yp=new WeakMap;function ii(e,n){if(typeof e=="object"&&e!==null){var a=yp.get(e);return a!==void 0?a:(n={value:e,source:n,stack:Zt(n)},yp.set(e,n),n)}return{value:e,source:n,stack:Zt(n)}}var Bs=[],Is=0,nl=null,Zr=0,ai=[],si=0,ma=null,Ri=1,Ci="";function Fi(e,n){Bs[Is++]=Zr,Bs[Is++]=nl,nl=e,Zr=n}function Sp(e,n,a){ai[si++]=Ri,ai[si++]=Ci,ai[si++]=ma,ma=e;var o=Ri;e=Ci;var u=32-Jt(o)-1;o&=~(1<<u),a+=1;var d=32-Jt(n)+u;if(30<d){var M=u-u%5;d=(o&(1<<M)-1).toString(32),o>>=M,u-=M,Ri=1<<32-Jt(n)+u|a<<u|o,Ci=d+e}else Ri=1<<d|a<<u|o,Ci=e}function mu(e){e.return!==null&&(Fi(e,1),Sp(e,1,0))}function gu(e){for(;e===nl;)nl=Bs[--Is],Bs[Is]=null,Zr=Bs[--Is],Bs[Is]=null;for(;e===ma;)ma=ai[--si],ai[si]=null,Ci=ai[--si],ai[si]=null,Ri=ai[--si],ai[si]=null}function Mp(e,n){ai[si++]=Ri,ai[si++]=Ci,ai[si++]=ma,Ri=n.id,Ci=n.overflow,ma=e}var yn=null,Ve=null,ye=!1,ga=null,ri=!1,_u=Error(s(519));function _a(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Kr(ii(n,e)),_u}function Ep(e){var n=e.stateNode,a=e.type,o=e.memoizedProps;switch(n[Ye]=e,n[vn]=o,a){case"dialog":de("cancel",n),de("close",n);break;case"iframe":case"object":case"embed":de("load",n);break;case"video":case"audio":for(a=0;a<xo.length;a++)de(xo[a],n);break;case"source":de("error",n);break;case"img":case"image":case"link":de("error",n),de("load",n);break;case"details":de("toggle",n);break;case"input":de("invalid",n),gi(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":de("invalid",n);break;case"textarea":de("invalid",n),Id(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||Hg(n.textContent,a)?(o.popover!=null&&(de("beforetoggle",n),de("toggle",n)),o.onScroll!=null&&de("scroll",n),o.onScrollEnd!=null&&de("scrollend",n),o.onClick!=null&&(n.onclick=zi),n=!0):n=!1,n||_a(e,!0)}function bp(e){for(yn=e.return;yn;)switch(yn.tag){case 5:case 31:case 13:ri=!1;return;case 27:case 3:ri=!0;return;default:yn=yn.return}}function Fs(e){if(e!==yn)return!1;if(!ye)return bp(e),ye=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||zf(e.type,e.memoizedProps)),a=!a),a&&Ve&&_a(e),bp(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Ve=Zg(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Ve=Zg(e)}else n===27?(n=Ve,Ua(e.type)?(e=Gf,Gf=null,Ve=e):Ve=n):Ve=yn?li(e.stateNode.nextSibling):null;return!0}function ns(){Ve=yn=null,ye=!1}function vu(){var e=ga;return e!==null&&(Fn===null?Fn=e:Fn.push.apply(Fn,e),ga=null),e}function Kr(e){ga===null?ga=[e]:ga.push(e)}var xu=B(null),is=null,Hi=null;function va(e,n,a){St(xu,n._currentValue),n._currentValue=a}function Gi(e){e._currentValue=xu.current,et(xu)}function yu(e,n,a){for(;e!==null;){var o=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),e===a)break;e=e.return}}function Su(e,n,a,o){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var d=u.dependencies;if(d!==null){var M=u.child;d=d.firstContext;t:for(;d!==null;){var A=d;d=u;for(var H=0;H<n.length;H++)if(A.context===n[H]){d.lanes|=a,A=d.alternate,A!==null&&(A.lanes|=a),yu(d.return,a,e),o||(M=null);break t}d=A.next}}else if(u.tag===18){if(M=u.return,M===null)throw Error(s(341));M.lanes|=a,d=M.alternate,d!==null&&(d.lanes|=a),yu(M,a,e),M=null}else M=u.child;if(M!==null)M.return=u;else for(M=u;M!==null;){if(M===e){M=null;break}if(u=M.sibling,u!==null){u.return=M.return,M=u;break}M=M.return}u=M}}function Hs(e,n,a,o){e=null;for(var u=n,d=!1;u!==null;){if(!d){if((u.flags&524288)!==0)d=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var M=u.alternate;if(M===null)throw Error(s(387));if(M=M.memoizedProps,M!==null){var A=u.type;jn(u.pendingProps.value,M.value)||(e!==null?e.push(A):e=[A])}}else if(u===yt.current){if(M=u.alternate,M===null)throw Error(s(387));M.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(bo):e=[bo])}u=u.return}e!==null&&Su(n,e,a,o),n.flags|=262144}function il(e){for(e=e.firstContext;e!==null;){if(!jn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function as(e){is=e,Hi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Sn(e){return Tp(is,e)}function al(e,n){return is===null&&as(e),Tp(e,n)}function Tp(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Hi===null){if(e===null)throw Error(s(308));Hi=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Hi=Hi.next=n;return a}var hx=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,o){e.push(o)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},dx=r.unstable_scheduleCallback,px=r.unstable_NormalPriority,en={$$typeof:U,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Mu(){return{controller:new hx,data:new Map,refCount:0}}function Qr(e){e.refCount--,e.refCount===0&&dx(px,function(){e.controller.abort()})}var Jr=null,Eu=0,Gs=0,Vs=null;function mx(e,n){if(Jr===null){var a=Jr=[];Eu=0,Gs=Rf(),Vs={status:"pending",value:void 0,then:function(o){a.push(o)}}}return Eu++,n.then(Ap,Ap),n}function Ap(){if(--Eu===0&&Jr!==null){Vs!==null&&(Vs.status="fulfilled");var e=Jr;Jr=null,Gs=0,Vs=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function gx(e,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var Rp=F.S;F.S=function(e,n){ug=ht(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&mx(e,n),Rp!==null&&Rp(e,n)};var ss=B(null);function bu(){var e=ss.current;return e!==null?e:Ge.pooledCache}function sl(e,n){n===null?St(ss,ss.current):St(ss,n.pool)}function Cp(){var e=bu();return e===null?null:{parent:en._currentValue,pool:e}}var ks=Error(s(460)),Tu=Error(s(474)),rl=Error(s(542)),ol={then:function(){}};function wp(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Dp(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(zi,zi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Np(e),e;default:if(typeof n.status=="string")n.then(zi,zi);else{if(e=Ge,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Np(e),e}throw os=n,ks}}function rs(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(os=a,ks):a}}var os=null;function Up(){if(os===null)throw Error(s(459));var e=os;return os=null,e}function Np(e){if(e===ks||e===rl)throw Error(s(483))}var Xs=null,$r=0;function ll(e){var n=$r;return $r+=1,Xs===null&&(Xs=[]),Dp(Xs,e,n)}function to(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function cl(e,n){throw n.$$typeof===x?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Lp(e){function n(Z,k){if(e){var J=Z.deletions;J===null?(Z.deletions=[k],Z.flags|=16):J.push(k)}}function a(Z,k){if(!e)return null;for(;k!==null;)n(Z,k),k=k.sibling;return null}function o(Z){for(var k=new Map;Z!==null;)Z.key!==null?k.set(Z.key,Z):k.set(Z.index,Z),Z=Z.sibling;return k}function u(Z,k){return Z=Ii(Z,k),Z.index=0,Z.sibling=null,Z}function d(Z,k,J){return Z.index=J,e?(J=Z.alternate,J!==null?(J=J.index,J<k?(Z.flags|=67108866,k):J):(Z.flags|=67108866,k)):(Z.flags|=1048576,k)}function M(Z){return e&&Z.alternate===null&&(Z.flags|=67108866),Z}function A(Z,k,J,dt){return k===null||k.tag!==6?(k=du(J,Z.mode,dt),k.return=Z,k):(k=u(k,J),k.return=Z,k)}function H(Z,k,J,dt){var Wt=J.type;return Wt===E?ft(Z,k,J.props.children,dt,J.key):k!==null&&(k.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===V&&rs(Wt)===k.type)?(k=u(k,J.props),to(k,J),k.return=Z,k):(k=el(J.type,J.key,J.props,null,Z.mode,dt),to(k,J),k.return=Z,k)}function $(Z,k,J,dt){return k===null||k.tag!==4||k.stateNode.containerInfo!==J.containerInfo||k.stateNode.implementation!==J.implementation?(k=pu(J,Z.mode,dt),k.return=Z,k):(k=u(k,J.children||[]),k.return=Z,k)}function ft(Z,k,J,dt,Wt){return k===null||k.tag!==7?(k=es(J,Z.mode,dt,Wt),k.return=Z,k):(k=u(k,J),k.return=Z,k)}function _t(Z,k,J){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=du(""+k,Z.mode,J),k.return=Z,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case y:return J=el(k.type,k.key,k.props,null,Z.mode,J),to(J,k),J.return=Z,J;case b:return k=pu(k,Z.mode,J),k.return=Z,k;case V:return k=rs(k),_t(Z,k,J)}if(mt(k)||ot(k))return k=es(k,Z.mode,J,null),k.return=Z,k;if(typeof k.then=="function")return _t(Z,ll(k),J);if(k.$$typeof===U)return _t(Z,al(Z,k),J);cl(Z,k)}return null}function nt(Z,k,J,dt){var Wt=k!==null?k.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return Wt!==null?null:A(Z,k,""+J,dt);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case y:return J.key===Wt?H(Z,k,J,dt):null;case b:return J.key===Wt?$(Z,k,J,dt):null;case V:return J=rs(J),nt(Z,k,J,dt)}if(mt(J)||ot(J))return Wt!==null?null:ft(Z,k,J,dt,null);if(typeof J.then=="function")return nt(Z,k,ll(J),dt);if(J.$$typeof===U)return nt(Z,k,al(Z,J),dt);cl(Z,J)}return null}function lt(Z,k,J,dt,Wt){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return Z=Z.get(J)||null,A(k,Z,""+dt,Wt);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case y:return Z=Z.get(dt.key===null?J:dt.key)||null,H(k,Z,dt,Wt);case b:return Z=Z.get(dt.key===null?J:dt.key)||null,$(k,Z,dt,Wt);case V:return dt=rs(dt),lt(Z,k,J,dt,Wt)}if(mt(dt)||ot(dt))return Z=Z.get(J)||null,ft(k,Z,dt,Wt,null);if(typeof dt.then=="function")return lt(Z,k,J,ll(dt),Wt);if(dt.$$typeof===U)return lt(Z,k,J,al(k,dt),Wt);cl(k,dt)}return null}function It(Z,k,J,dt){for(var Wt=null,Te=null,kt=k,re=k=0,ve=null;kt!==null&&re<J.length;re++){kt.index>re?(ve=kt,kt=null):ve=kt.sibling;var Ae=nt(Z,kt,J[re],dt);if(Ae===null){kt===null&&(kt=ve);break}e&&kt&&Ae.alternate===null&&n(Z,kt),k=d(Ae,k,re),Te===null?Wt=Ae:Te.sibling=Ae,Te=Ae,kt=ve}if(re===J.length)return a(Z,kt),ye&&Fi(Z,re),Wt;if(kt===null){for(;re<J.length;re++)kt=_t(Z,J[re],dt),kt!==null&&(k=d(kt,k,re),Te===null?Wt=kt:Te.sibling=kt,Te=kt);return ye&&Fi(Z,re),Wt}for(kt=o(kt);re<J.length;re++)ve=lt(kt,Z,re,J[re],dt),ve!==null&&(e&&ve.alternate!==null&&kt.delete(ve.key===null?re:ve.key),k=d(ve,k,re),Te===null?Wt=ve:Te.sibling=ve,Te=ve);return e&&kt.forEach(function(za){return n(Z,za)}),ye&&Fi(Z,re),Wt}function Kt(Z,k,J,dt){if(J==null)throw Error(s(151));for(var Wt=null,Te=null,kt=k,re=k=0,ve=null,Ae=J.next();kt!==null&&!Ae.done;re++,Ae=J.next()){kt.index>re?(ve=kt,kt=null):ve=kt.sibling;var za=nt(Z,kt,Ae.value,dt);if(za===null){kt===null&&(kt=ve);break}e&&kt&&za.alternate===null&&n(Z,kt),k=d(za,k,re),Te===null?Wt=za:Te.sibling=za,Te=za,kt=ve}if(Ae.done)return a(Z,kt),ye&&Fi(Z,re),Wt;if(kt===null){for(;!Ae.done;re++,Ae=J.next())Ae=_t(Z,Ae.value,dt),Ae!==null&&(k=d(Ae,k,re),Te===null?Wt=Ae:Te.sibling=Ae,Te=Ae);return ye&&Fi(Z,re),Wt}for(kt=o(kt);!Ae.done;re++,Ae=J.next())Ae=lt(kt,Z,re,Ae.value,dt),Ae!==null&&(e&&Ae.alternate!==null&&kt.delete(Ae.key===null?re:Ae.key),k=d(Ae,k,re),Te===null?Wt=Ae:Te.sibling=Ae,Te=Ae);return e&&kt.forEach(function(Ry){return n(Z,Ry)}),ye&&Fi(Z,re),Wt}function Ie(Z,k,J,dt){if(typeof J=="object"&&J!==null&&J.type===E&&J.key===null&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case y:t:{for(var Wt=J.key;k!==null;){if(k.key===Wt){if(Wt=J.type,Wt===E){if(k.tag===7){a(Z,k.sibling),dt=u(k,J.props.children),dt.return=Z,Z=dt;break t}}else if(k.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===V&&rs(Wt)===k.type){a(Z,k.sibling),dt=u(k,J.props),to(dt,J),dt.return=Z,Z=dt;break t}a(Z,k);break}else n(Z,k);k=k.sibling}J.type===E?(dt=es(J.props.children,Z.mode,dt,J.key),dt.return=Z,Z=dt):(dt=el(J.type,J.key,J.props,null,Z.mode,dt),to(dt,J),dt.return=Z,Z=dt)}return M(Z);case b:t:{for(Wt=J.key;k!==null;){if(k.key===Wt)if(k.tag===4&&k.stateNode.containerInfo===J.containerInfo&&k.stateNode.implementation===J.implementation){a(Z,k.sibling),dt=u(k,J.children||[]),dt.return=Z,Z=dt;break t}else{a(Z,k);break}else n(Z,k);k=k.sibling}dt=pu(J,Z.mode,dt),dt.return=Z,Z=dt}return M(Z);case V:return J=rs(J),Ie(Z,k,J,dt)}if(mt(J))return It(Z,k,J,dt);if(ot(J)){if(Wt=ot(J),typeof Wt!="function")throw Error(s(150));return J=Wt.call(J),Kt(Z,k,J,dt)}if(typeof J.then=="function")return Ie(Z,k,ll(J),dt);if(J.$$typeof===U)return Ie(Z,k,al(Z,J),dt);cl(Z,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,k!==null&&k.tag===6?(a(Z,k.sibling),dt=u(k,J),dt.return=Z,Z=dt):(a(Z,k),dt=du(J,Z.mode,dt),dt.return=Z,Z=dt),M(Z)):a(Z,k)}return function(Z,k,J,dt){try{$r=0;var Wt=Ie(Z,k,J,dt);return Xs=null,Wt}catch(kt){if(kt===ks||kt===rl)throw kt;var Te=Wn(29,kt,null,Z.mode);return Te.lanes=dt,Te.return=Z,Te}finally{}}}var ls=Lp(!0),Op=Lp(!1),xa=!1;function Au(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ru(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ya(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Sa(e,n,a){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(Re&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=tl(e),_p(e,null,a),n}return $o(e,o,n,a),tl(e)}function eo(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,Br(e,a)}}function Cu(e,n){var a=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,d=null;if(a=a.firstBaseUpdate,a!==null){do{var M={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};d===null?u=d=M:d=d.next=M,a=a.next}while(a!==null);d===null?u=d=n:d=d.next=n}else u=d=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:d,shared:o.shared,callbacks:o.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var wu=!1;function no(){if(wu){var e=Vs;if(e!==null)throw e}}function io(e,n,a,o){wu=!1;var u=e.updateQueue;xa=!1;var d=u.firstBaseUpdate,M=u.lastBaseUpdate,A=u.shared.pending;if(A!==null){u.shared.pending=null;var H=A,$=H.next;H.next=null,M===null?d=$:M.next=$,M=H;var ft=e.alternate;ft!==null&&(ft=ft.updateQueue,A=ft.lastBaseUpdate,A!==M&&(A===null?ft.firstBaseUpdate=$:A.next=$,ft.lastBaseUpdate=H))}if(d!==null){var _t=u.baseState;M=0,ft=$=H=null,A=d;do{var nt=A.lane&-536870913,lt=nt!==A.lane;if(lt?(_e&nt)===nt:(o&nt)===nt){nt!==0&&nt===Gs&&(wu=!0),ft!==null&&(ft=ft.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});t:{var It=e,Kt=A;nt=n;var Ie=a;switch(Kt.tag){case 1:if(It=Kt.payload,typeof It=="function"){_t=It.call(Ie,_t,nt);break t}_t=It;break t;case 3:It.flags=It.flags&-65537|128;case 0:if(It=Kt.payload,nt=typeof It=="function"?It.call(Ie,_t,nt):It,nt==null)break t;_t=_({},_t,nt);break t;case 2:xa=!0}}nt=A.callback,nt!==null&&(e.flags|=64,lt&&(e.flags|=8192),lt=u.callbacks,lt===null?u.callbacks=[nt]:lt.push(nt))}else lt={lane:nt,tag:A.tag,payload:A.payload,callback:A.callback,next:null},ft===null?($=ft=lt,H=_t):ft=ft.next=lt,M|=nt;if(A=A.next,A===null){if(A=u.shared.pending,A===null)break;lt=A,A=lt.next,lt.next=null,u.lastBaseUpdate=lt,u.shared.pending=null}}while(!0);ft===null&&(H=_t),u.baseState=H,u.firstBaseUpdate=$,u.lastBaseUpdate=ft,d===null&&(u.shared.lanes=0),Aa|=M,e.lanes=M,e.memoizedState=_t}}function Pp(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function zp(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Pp(a[e],n)}var js=B(null),ul=B(0);function Bp(e,n){e=Ki,St(ul,e),St(js,n),Ki=e|n.baseLanes}function Du(){St(ul,Ki),St(js,js.current)}function Uu(){Ki=ul.current,et(js),et(ul)}var qn=B(null),oi=null;function Ma(e){var n=e.alternate;St($e,$e.current&1),St(qn,e),oi===null&&(n===null||js.current!==null||n.memoizedState!==null)&&(oi=e)}function Nu(e){St($e,$e.current),St(qn,e),oi===null&&(oi=e)}function Ip(e){e.tag===22?(St($e,$e.current),St(qn,e),oi===null&&(oi=e)):Ea()}function Ea(){St($e,$e.current),St(qn,qn.current)}function Yn(e){et(qn),oi===e&&(oi=null),et($e)}var $e=B(0);function fl(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Ff(a)||Hf(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Vi=0,se=null,ze=null,nn=null,hl=!1,Ws=!1,cs=!1,dl=0,ao=0,qs=null,_x=0;function Ze(){throw Error(s(321))}function Lu(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!jn(e[a],n[a]))return!1;return!0}function Ou(e,n,a,o,u,d){return Vi=d,se=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,F.H=e===null||e.memoizedState===null?Sm:Zu,cs=!1,d=a(o,u),cs=!1,Ws&&(d=Hp(n,a,o,u)),Fp(e),d}function Fp(e){F.H=oo;var n=ze!==null&&ze.next!==null;if(Vi=0,nn=ze=se=null,hl=!1,ao=0,qs=null,n)throw Error(s(300));e===null||an||(e=e.dependencies,e!==null&&il(e)&&(an=!0))}function Hp(e,n,a,o){se=e;var u=0;do{if(Ws&&(qs=null),ao=0,Ws=!1,25<=u)throw Error(s(301));if(u+=1,nn=ze=null,e.updateQueue!=null){var d=e.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}F.H=Mm,d=n(a,o)}while(Ws);return d}function vx(){var e=F.H,n=e.useState()[0];return n=typeof n.then=="function"?so(n):n,e=e.useState()[0],(ze!==null?ze.memoizedState:null)!==e&&(se.flags|=1024),n}function Pu(){var e=dl!==0;return dl=0,e}function zu(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Bu(e){if(hl){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}hl=!1}Vi=0,nn=ze=se=null,Ws=!1,ao=dl=0,qs=null}function Dn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return nn===null?se.memoizedState=nn=e:nn=nn.next=e,nn}function tn(){if(ze===null){var e=se.alternate;e=e!==null?e.memoizedState:null}else e=ze.next;var n=nn===null?se.memoizedState:nn.next;if(n!==null)nn=n,ze=e;else{if(e===null)throw se.alternate===null?Error(s(467)):Error(s(310));ze=e,e={memoizedState:ze.memoizedState,baseState:ze.baseState,baseQueue:ze.baseQueue,queue:ze.queue,next:null},nn===null?se.memoizedState=nn=e:nn=nn.next=e}return nn}function pl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function so(e){var n=ao;return ao+=1,qs===null&&(qs=[]),e=Dp(qs,e,n),n=se,(nn===null?n.memoizedState:nn.next)===null&&(n=n.alternate,F.H=n===null||n.memoizedState===null?Sm:Zu),e}function ml(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return so(e);if(e.$$typeof===U)return Sn(e)}throw Error(s(438,String(e)))}function Iu(e){var n=null,a=se.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=se.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=pl(),se.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),o=0;o<e;o++)a[o]=C;return n.index++,a}function ki(e,n){return typeof n=="function"?n(e):n}function gl(e){var n=tn();return Fu(n,ze,e)}function Fu(e,n,a){var o=e.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=a;var u=e.baseQueue,d=o.pending;if(d!==null){if(u!==null){var M=u.next;u.next=d.next,d.next=M}n.baseQueue=u=d,o.pending=null}if(d=e.baseState,u===null)e.memoizedState=d;else{n=u.next;var A=M=null,H=null,$=n,ft=!1;do{var _t=$.lane&-536870913;if(_t!==$.lane?(_e&_t)===_t:(Vi&_t)===_t){var nt=$.revertLane;if(nt===0)H!==null&&(H=H.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),_t===Gs&&(ft=!0);else if((Vi&nt)===nt){$=$.next,nt===Gs&&(ft=!0);continue}else _t={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},H===null?(A=H=_t,M=d):H=H.next=_t,se.lanes|=nt,Aa|=nt;_t=$.action,cs&&a(d,_t),d=$.hasEagerState?$.eagerState:a(d,_t)}else nt={lane:_t,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},H===null?(A=H=nt,M=d):H=H.next=nt,se.lanes|=_t,Aa|=_t;$=$.next}while($!==null&&$!==n);if(H===null?M=d:H.next=A,!jn(d,e.memoizedState)&&(an=!0,ft&&(a=Vs,a!==null)))throw a;e.memoizedState=d,e.baseState=M,e.baseQueue=H,o.lastRenderedState=d}return u===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function Hu(e){var n=tn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var o=a.dispatch,u=a.pending,d=n.memoizedState;if(u!==null){a.pending=null;var M=u=u.next;do d=e(d,M.action),M=M.next;while(M!==u);jn(d,n.memoizedState)||(an=!0),n.memoizedState=d,n.baseQueue===null&&(n.baseState=d),a.lastRenderedState=d}return[d,o]}function Gp(e,n,a){var o=se,u=tn(),d=ye;if(d){if(a===void 0)throw Error(s(407));a=a()}else a=n();var M=!jn((ze||u).memoizedState,a);if(M&&(u.memoizedState=a,an=!0),u=u.queue,ku(Xp.bind(null,o,u,e),[e]),u.getSnapshot!==n||M||nn!==null&&nn.memoizedState.tag&1){if(o.flags|=2048,Ys(9,{destroy:void 0},kp.bind(null,o,u,a,n),null),Ge===null)throw Error(s(349));d||(Vi&127)!==0||Vp(o,n,a)}return a}function Vp(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=se.updateQueue,n===null?(n=pl(),se.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function kp(e,n,a,o){n.value=a,n.getSnapshot=o,jp(n)&&Wp(e)}function Xp(e,n,a){return a(function(){jp(n)&&Wp(e)})}function jp(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!jn(e,a)}catch{return!0}}function Wp(e){var n=ts(e,2);n!==null&&Hn(n,e,2)}function Gu(e){var n=Dn();if(typeof e=="function"){var a=e;if(e=a(),cs){Ot(!0);try{a()}finally{Ot(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ki,lastRenderedState:e},n}function qp(e,n,a,o){return e.baseState=a,Fu(e,ze,typeof o=="function"?o:ki)}function xx(e,n,a,o,u){if(xl(e))throw Error(s(485));if(e=n.action,e!==null){var d={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(M){d.listeners.push(M)}};F.T!==null?a(!0):d.isTransition=!1,o(d),a=n.pending,a===null?(d.next=n.pending=d,Yp(n,d)):(d.next=a.next,n.pending=a.next=d)}}function Yp(e,n){var a=n.action,o=n.payload,u=e.state;if(n.isTransition){var d=F.T,M={};F.T=M;try{var A=a(u,o),H=F.S;H!==null&&H(M,A),Zp(e,n,A)}catch($){Vu(e,n,$)}finally{d!==null&&M.types!==null&&(d.types=M.types),F.T=d}}else try{d=a(u,o),Zp(e,n,d)}catch($){Vu(e,n,$)}}function Zp(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){Kp(e,n,o)},function(o){return Vu(e,n,o)}):Kp(e,n,a)}function Kp(e,n,a){n.status="fulfilled",n.value=a,Qp(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,Yp(e,a)))}function Vu(e,n,a){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,Qp(n),n=n.next;while(n!==o)}e.action=null}function Qp(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Jp(e,n){return n}function $p(e,n){if(ye){var a=Ge.formState;if(a!==null){t:{var o=se;if(ye){if(Ve){e:{for(var u=Ve,d=ri;u.nodeType!==8;){if(!d){u=null;break e}if(u=li(u.nextSibling),u===null){u=null;break e}}d=u.data,u=d==="F!"||d==="F"?u:null}if(u){Ve=li(u.nextSibling),o=u.data==="F!";break t}}_a(o)}o=!1}o&&(n=a[0])}}return a=Dn(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Jp,lastRenderedState:n},a.queue=o,a=vm.bind(null,se,o),o.dispatch=a,o=Gu(!1),d=Yu.bind(null,se,!1,o.queue),o=Dn(),u={state:n,dispatch:null,action:e,pending:null},o.queue=u,a=xx.bind(null,se,u,d,a),u.dispatch=a,o.memoizedState=e,[n,a,!1]}function tm(e){var n=tn();return em(n,ze,e)}function em(e,n,a){if(n=Fu(e,n,Jp)[0],e=gl(ki)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=so(n)}catch(M){throw M===ks?rl:M}else o=n;n=tn();var u=n.queue,d=u.dispatch;return a!==n.memoizedState&&(se.flags|=2048,Ys(9,{destroy:void 0},yx.bind(null,u,a),null)),[o,d,e]}function yx(e,n){e.action=n}function nm(e){var n=tn(),a=ze;if(a!==null)return em(n,a,e);tn(),n=n.memoizedState,a=tn();var o=a.queue.dispatch;return a.memoizedState=e,[n,o,!1]}function Ys(e,n,a,o){return e={tag:e,create:a,deps:o,inst:n,next:null},n=se.updateQueue,n===null&&(n=pl(),se.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(o=a.next,a.next=e,e.next=o,n.lastEffect=e),e}function im(){return tn().memoizedState}function _l(e,n,a,o){var u=Dn();se.flags|=e,u.memoizedState=Ys(1|n,{destroy:void 0},a,o===void 0?null:o)}function vl(e,n,a,o){var u=tn();o=o===void 0?null:o;var d=u.memoizedState.inst;ze!==null&&o!==null&&Lu(o,ze.memoizedState.deps)?u.memoizedState=Ys(n,d,a,o):(se.flags|=e,u.memoizedState=Ys(1|n,d,a,o))}function am(e,n){_l(8390656,8,e,n)}function ku(e,n){vl(2048,8,e,n)}function Sx(e){se.flags|=4;var n=se.updateQueue;if(n===null)n=pl(),se.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function sm(e){var n=tn().memoizedState;return Sx({ref:n,nextImpl:e}),function(){if((Re&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function rm(e,n){return vl(4,2,e,n)}function om(e,n){return vl(4,4,e,n)}function lm(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function cm(e,n,a){a=a!=null?a.concat([e]):null,vl(4,4,lm.bind(null,n,e),a)}function Xu(){}function um(e,n){var a=tn();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&Lu(n,o[1])?o[0]:(a.memoizedState=[e,n],e)}function fm(e,n){var a=tn();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&Lu(n,o[1]))return o[0];if(o=e(),cs){Ot(!0);try{e()}finally{Ot(!1)}}return a.memoizedState=[o,n],o}function ju(e,n,a){return a===void 0||(Vi&1073741824)!==0&&(_e&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=hg(),se.lanes|=e,Aa|=e,a)}function hm(e,n,a,o){return jn(a,n)?a:js.current!==null?(e=ju(e,a,o),jn(e,n)||(an=!0),e):(Vi&42)===0||(Vi&1073741824)!==0&&(_e&261930)===0?(an=!0,e.memoizedState=a):(e=hg(),se.lanes|=e,Aa|=e,n)}function dm(e,n,a,o,u){var d=K.p;K.p=d!==0&&8>d?d:8;var M=F.T,A={};F.T=A,Yu(e,!1,n,a);try{var H=u(),$=F.S;if($!==null&&$(A,H),H!==null&&typeof H=="object"&&typeof H.then=="function"){var ft=gx(H,o);ro(e,n,ft,Qn(e))}else ro(e,n,o,Qn(e))}catch(_t){ro(e,n,{then:function(){},status:"rejected",reason:_t},Qn())}finally{K.p=d,M!==null&&A.types!==null&&(M.types=A.types),F.T=M}}function Mx(){}function Wu(e,n,a,o){if(e.tag!==5)throw Error(s(476));var u=pm(e).queue;dm(e,u,n,Y,a===null?Mx:function(){return mm(e),a(o)})}function pm(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Y,baseState:Y,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ki,lastRenderedState:Y},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ki,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function mm(e){var n=pm(e);n.next===null&&(n=e.alternate.memoizedState),ro(e,n.next.queue,{},Qn())}function qu(){return Sn(bo)}function gm(){return tn().memoizedState}function _m(){return tn().memoizedState}function Ex(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=Qn();e=ya(a);var o=Sa(n,e,a);o!==null&&(Hn(o,n,a),eo(o,n,a)),n={cache:Mu()},e.payload=n;return}n=n.return}}function bx(e,n,a){var o=Qn();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},xl(e)?xm(n,a):(a=fu(e,n,a,o),a!==null&&(Hn(a,e,o),ym(a,n,o)))}function vm(e,n,a){var o=Qn();ro(e,n,a,o)}function ro(e,n,a,o){var u={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(xl(e))xm(n,u);else{var d=e.alternate;if(e.lanes===0&&(d===null||d.lanes===0)&&(d=n.lastRenderedReducer,d!==null))try{var M=n.lastRenderedState,A=d(M,a);if(u.hasEagerState=!0,u.eagerState=A,jn(A,M))return $o(e,n,u,0),Ge===null&&Jo(),!1}catch{}finally{}if(a=fu(e,n,u,o),a!==null)return Hn(a,e,o),ym(a,n,o),!0}return!1}function Yu(e,n,a,o){if(o={lane:2,revertLane:Rf(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},xl(e)){if(n)throw Error(s(479))}else n=fu(e,a,o,2),n!==null&&Hn(n,e,2)}function xl(e){var n=e.alternate;return e===se||n!==null&&n===se}function xm(e,n){Ws=hl=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function ym(e,n,a){if((a&4194048)!==0){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,Br(e,a)}}var oo={readContext:Sn,use:ml,useCallback:Ze,useContext:Ze,useEffect:Ze,useImperativeHandle:Ze,useLayoutEffect:Ze,useInsertionEffect:Ze,useMemo:Ze,useReducer:Ze,useRef:Ze,useState:Ze,useDebugValue:Ze,useDeferredValue:Ze,useTransition:Ze,useSyncExternalStore:Ze,useId:Ze,useHostTransitionStatus:Ze,useFormState:Ze,useActionState:Ze,useOptimistic:Ze,useMemoCache:Ze,useCacheRefresh:Ze};oo.useEffectEvent=Ze;var Sm={readContext:Sn,use:ml,useCallback:function(e,n){return Dn().memoizedState=[e,n===void 0?null:n],e},useContext:Sn,useEffect:am,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,_l(4194308,4,lm.bind(null,n,e),a)},useLayoutEffect:function(e,n){return _l(4194308,4,e,n)},useInsertionEffect:function(e,n){_l(4,2,e,n)},useMemo:function(e,n){var a=Dn();n=n===void 0?null:n;var o=e();if(cs){Ot(!0);try{e()}finally{Ot(!1)}}return a.memoizedState=[o,n],o},useReducer:function(e,n,a){var o=Dn();if(a!==void 0){var u=a(n);if(cs){Ot(!0);try{a(n)}finally{Ot(!1)}}}else u=n;return o.memoizedState=o.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},o.queue=e,e=e.dispatch=bx.bind(null,se,e),[o.memoizedState,e]},useRef:function(e){var n=Dn();return e={current:e},n.memoizedState=e},useState:function(e){e=Gu(e);var n=e.queue,a=vm.bind(null,se,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:Xu,useDeferredValue:function(e,n){var a=Dn();return ju(a,e,n)},useTransition:function(){var e=Gu(!1);return e=dm.bind(null,se,e.queue,!0,!1),Dn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var o=se,u=Dn();if(ye){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ge===null)throw Error(s(349));(_e&127)!==0||Vp(o,n,a)}u.memoizedState=a;var d={value:a,getSnapshot:n};return u.queue=d,am(Xp.bind(null,o,d,e),[e]),o.flags|=2048,Ys(9,{destroy:void 0},kp.bind(null,o,d,a,n),null),a},useId:function(){var e=Dn(),n=Ge.identifierPrefix;if(ye){var a=Ci,o=Ri;a=(o&~(1<<32-Jt(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=dl++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=_x++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:qu,useFormState:$p,useActionState:$p,useOptimistic:function(e){var n=Dn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Yu.bind(null,se,!0,a),a.dispatch=n,[e,n]},useMemoCache:Iu,useCacheRefresh:function(){return Dn().memoizedState=Ex.bind(null,se)},useEffectEvent:function(e){var n=Dn(),a={impl:e};return n.memoizedState=a,function(){if((Re&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Zu={readContext:Sn,use:ml,useCallback:um,useContext:Sn,useEffect:ku,useImperativeHandle:cm,useInsertionEffect:rm,useLayoutEffect:om,useMemo:fm,useReducer:gl,useRef:im,useState:function(){return gl(ki)},useDebugValue:Xu,useDeferredValue:function(e,n){var a=tn();return hm(a,ze.memoizedState,e,n)},useTransition:function(){var e=gl(ki)[0],n=tn().memoizedState;return[typeof e=="boolean"?e:so(e),n]},useSyncExternalStore:Gp,useId:gm,useHostTransitionStatus:qu,useFormState:tm,useActionState:tm,useOptimistic:function(e,n){var a=tn();return qp(a,ze,e,n)},useMemoCache:Iu,useCacheRefresh:_m};Zu.useEffectEvent=sm;var Mm={readContext:Sn,use:ml,useCallback:um,useContext:Sn,useEffect:ku,useImperativeHandle:cm,useInsertionEffect:rm,useLayoutEffect:om,useMemo:fm,useReducer:Hu,useRef:im,useState:function(){return Hu(ki)},useDebugValue:Xu,useDeferredValue:function(e,n){var a=tn();return ze===null?ju(a,e,n):hm(a,ze.memoizedState,e,n)},useTransition:function(){var e=Hu(ki)[0],n=tn().memoizedState;return[typeof e=="boolean"?e:so(e),n]},useSyncExternalStore:Gp,useId:gm,useHostTransitionStatus:qu,useFormState:nm,useActionState:nm,useOptimistic:function(e,n){var a=tn();return ze!==null?qp(a,ze,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Iu,useCacheRefresh:_m};Mm.useEffectEvent=sm;function Ku(e,n,a,o){n=e.memoizedState,a=a(o,n),a=a==null?n:_({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Qu={enqueueSetState:function(e,n,a){e=e._reactInternals;var o=Qn(),u=ya(o);u.payload=n,a!=null&&(u.callback=a),n=Sa(e,u,o),n!==null&&(Hn(n,e,o),eo(n,e,o))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var o=Qn(),u=ya(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Sa(e,u,o),n!==null&&(Hn(n,e,o),eo(n,e,o))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=Qn(),o=ya(a);o.tag=2,n!=null&&(o.callback=n),n=Sa(e,o,a),n!==null&&(Hn(n,e,a),eo(n,e,a))}};function Em(e,n,a,o,u,d,M){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,d,M):n.prototype&&n.prototype.isPureReactComponent?!qr(a,o)||!qr(u,d):!0}function bm(e,n,a,o){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==e&&Qu.enqueueReplaceState(n,n.state,null)}function us(e,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(e=e.defaultProps){a===n&&(a=_({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function Tm(e){Qo(e)}function Am(e){console.error(e)}function Rm(e){Qo(e)}function yl(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function Cm(e,n,a){try{var o=e.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Ju(e,n,a){return a=ya(a),a.tag=3,a.payload={element:null},a.callback=function(){yl(e,n)},a}function wm(e){return e=ya(e),e.tag=3,e}function Dm(e,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var d=o.value;e.payload=function(){return u(d)},e.callback=function(){Cm(n,a,o)}}var M=a.stateNode;M!==null&&typeof M.componentDidCatch=="function"&&(e.callback=function(){Cm(n,a,o),typeof u!="function"&&(Ra===null?Ra=new Set([this]):Ra.add(this));var A=o.stack;this.componentDidCatch(o.value,{componentStack:A!==null?A:""})})}function Tx(e,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&Hs(n,a,u,!0),a=qn.current,a!==null){switch(a.tag){case 31:case 13:return oi===null?Nl():a.alternate===null&&Ke===0&&(Ke=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===ol?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),bf(e,o,u)),!1;case 22:return a.flags|=65536,o===ol?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),bf(e,o,u)),!1}throw Error(s(435,a.tag))}return bf(e,o,u),Nl(),!1}if(ye)return n=qn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==_u&&(e=Error(s(422),{cause:o}),Kr(ii(e,a)))):(o!==_u&&(n=Error(s(423),{cause:o}),Kr(ii(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,o=ii(o,a),u=Ju(e.stateNode,o,u),Cu(e,u),Ke!==4&&(Ke=2)),!1;var d=Error(s(520),{cause:o});if(d=ii(d,a),go===null?go=[d]:go.push(d),Ke!==4&&(Ke=2),n===null)return!0;o=ii(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=Ju(a.stateNode,o,e),Cu(a,e),!1;case 1:if(n=a.type,d=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(Ra===null||!Ra.has(d))))return a.flags|=65536,u&=-u,a.lanes|=u,u=wm(u),Dm(u,e,a,o),Cu(a,u),!1}a=a.return}while(a!==null);return!1}var $u=Error(s(461)),an=!1;function Mn(e,n,a,o){n.child=e===null?Op(n,null,a,o):ls(n,e.child,a,o)}function Um(e,n,a,o,u){a=a.render;var d=n.ref;if("ref"in o){var M={};for(var A in o)A!=="ref"&&(M[A]=o[A])}else M=o;return as(n),o=Ou(e,n,a,M,d,u),A=Pu(),e!==null&&!an?(zu(e,n,u),Xi(e,n,u)):(ye&&A&&mu(n),n.flags|=1,Mn(e,n,o,u),n.child)}function Nm(e,n,a,o,u){if(e===null){var d=a.type;return typeof d=="function"&&!hu(d)&&d.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=d,Lm(e,n,d,o,u)):(e=el(a.type,null,o,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(d=e.child,!lf(e,u)){var M=d.memoizedProps;if(a=a.compare,a=a!==null?a:qr,a(M,o)&&e.ref===n.ref)return Xi(e,n,u)}return n.flags|=1,e=Ii(d,o),e.ref=n.ref,e.return=n,n.child=e}function Lm(e,n,a,o,u){if(e!==null){var d=e.memoizedProps;if(qr(d,o)&&e.ref===n.ref)if(an=!1,n.pendingProps=o=d,lf(e,u))(e.flags&131072)!==0&&(an=!0);else return n.lanes=e.lanes,Xi(e,n,u)}return tf(e,n,a,o,u)}function Om(e,n,a,o){var u=o.children,d=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(d=d!==null?d.baseLanes|a:a,e!==null){for(o=n.child=e.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~d}else o=0,n.child=null;return Pm(e,n,d,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&sl(n,d!==null?d.cachePool:null),d!==null?Bp(n,d):Du(),Ip(n);else return o=n.lanes=536870912,Pm(e,n,d!==null?d.baseLanes|a:a,a,o)}else d!==null?(sl(n,d.cachePool),Bp(n,d),Ea(),n.memoizedState=null):(e!==null&&sl(n,null),Du(),Ea());return Mn(e,n,u,a),n.child}function lo(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Pm(e,n,a,o,u){var d=bu();return d=d===null?null:{parent:en._currentValue,pool:d},n.memoizedState={baseLanes:a,cachePool:d},e!==null&&sl(n,null),Du(),Ip(n),e!==null&&Hs(e,n,o,!0),n.childLanes=u,null}function Sl(e,n){return n=El({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function zm(e,n,a){return ls(n,e.child,null,a),e=Sl(n,n.pendingProps),e.flags|=2,Yn(n),n.memoizedState=null,e}function Ax(e,n,a){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(ye){if(o.mode==="hidden")return e=Sl(n,o),n.lanes=536870912,lo(null,e);if(Nu(n),(e=Ve)?(e=Yg(e,ri),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ma!==null?{id:Ri,overflow:Ci}:null,retryLane:536870912,hydrationErrors:null},a=xp(e),a.return=n,n.child=a,yn=n,Ve=null)):e=null,e===null)throw _a(n);return n.lanes=536870912,null}return Sl(n,o)}var d=e.memoizedState;if(d!==null){var M=d.dehydrated;if(Nu(n),u)if(n.flags&256)n.flags&=-257,n=zm(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(an||Hs(e,n,a,!1),u=(a&e.childLanes)!==0,an||u){if(o=Ge,o!==null&&(M=Ai(o,a),M!==0&&M!==d.retryLane))throw d.retryLane=M,ts(e,M),Hn(o,e,M),$u;Nl(),n=zm(e,n,a)}else e=d.treeContext,Ve=li(M.nextSibling),yn=n,ye=!0,ga=null,ri=!1,e!==null&&Mp(n,e),n=Sl(n,o),n.flags|=4096;return n}return e=Ii(e.child,{mode:o.mode,children:o.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Ml(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function tf(e,n,a,o,u){return as(n),a=Ou(e,n,a,o,void 0,u),o=Pu(),e!==null&&!an?(zu(e,n,u),Xi(e,n,u)):(ye&&o&&mu(n),n.flags|=1,Mn(e,n,a,u),n.child)}function Bm(e,n,a,o,u,d){return as(n),n.updateQueue=null,a=Hp(n,o,a,u),Fp(e),o=Pu(),e!==null&&!an?(zu(e,n,d),Xi(e,n,d)):(ye&&o&&mu(n),n.flags|=1,Mn(e,n,a,d),n.child)}function Im(e,n,a,o,u){if(as(n),n.stateNode===null){var d=zs,M=a.contextType;typeof M=="object"&&M!==null&&(d=Sn(M)),d=new a(o,d),n.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=Qu,n.stateNode=d,d._reactInternals=n,d=n.stateNode,d.props=o,d.state=n.memoizedState,d.refs={},Au(n),M=a.contextType,d.context=typeof M=="object"&&M!==null?Sn(M):zs,d.state=n.memoizedState,M=a.getDerivedStateFromProps,typeof M=="function"&&(Ku(n,a,M,o),d.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(M=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),M!==d.state&&Qu.enqueueReplaceState(d,d.state,null),io(n,o,d,u),no(),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(e===null){d=n.stateNode;var A=n.memoizedProps,H=us(a,A);d.props=H;var $=d.context,ft=a.contextType;M=zs,typeof ft=="object"&&ft!==null&&(M=Sn(ft));var _t=a.getDerivedStateFromProps;ft=typeof _t=="function"||typeof d.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,ft||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(A||$!==M)&&bm(n,d,o,M),xa=!1;var nt=n.memoizedState;d.state=nt,io(n,o,d,u),no(),$=n.memoizedState,A||nt!==$||xa?(typeof _t=="function"&&(Ku(n,a,_t,o),$=n.memoizedState),(H=xa||Em(n,a,H,o,nt,$,M))?(ft||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(n.flags|=4194308)):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=$),d.props=o,d.state=$,d.context=M,o=H):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{d=n.stateNode,Ru(e,n),M=n.memoizedProps,ft=us(a,M),d.props=ft,_t=n.pendingProps,nt=d.context,$=a.contextType,H=zs,typeof $=="object"&&$!==null&&(H=Sn($)),A=a.getDerivedStateFromProps,($=typeof A=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(M!==_t||nt!==H)&&bm(n,d,o,H),xa=!1,nt=n.memoizedState,d.state=nt,io(n,o,d,u),no();var lt=n.memoizedState;M!==_t||nt!==lt||xa||e!==null&&e.dependencies!==null&&il(e.dependencies)?(typeof A=="function"&&(Ku(n,a,A,o),lt=n.memoizedState),(ft=xa||Em(n,a,ft,o,nt,lt,H)||e!==null&&e.dependencies!==null&&il(e.dependencies))?($||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(o,lt,H),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(o,lt,H)),typeof d.componentDidUpdate=="function"&&(n.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof d.componentDidUpdate!="function"||M===e.memoizedProps&&nt===e.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||M===e.memoizedProps&&nt===e.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=lt),d.props=o,d.state=lt,d.context=H,o=ft):(typeof d.componentDidUpdate!="function"||M===e.memoizedProps&&nt===e.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||M===e.memoizedProps&&nt===e.memoizedState||(n.flags|=1024),o=!1)}return d=o,Ml(e,n),o=(n.flags&128)!==0,d||o?(d=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:d.render(),n.flags|=1,e!==null&&o?(n.child=ls(n,e.child,null,u),n.child=ls(n,null,a,u)):Mn(e,n,a,u),n.memoizedState=d.state,e=n.child):e=Xi(e,n,u),e}function Fm(e,n,a,o){return ns(),n.flags|=256,Mn(e,n,a,o),n.child}var ef={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function nf(e){return{baseLanes:e,cachePool:Cp()}}function af(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=Kn),e}function Hm(e,n,a){var o=n.pendingProps,u=!1,d=(n.flags&128)!==0,M;if((M=d)||(M=e!==null&&e.memoizedState===null?!1:($e.current&2)!==0),M&&(u=!0,n.flags&=-129),M=(n.flags&32)!==0,n.flags&=-33,e===null){if(ye){if(u?Ma(n):Ea(),(e=Ve)?(e=Yg(e,ri),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ma!==null?{id:Ri,overflow:Ci}:null,retryLane:536870912,hydrationErrors:null},a=xp(e),a.return=n,n.child=a,yn=n,Ve=null)):e=null,e===null)throw _a(n);return Hf(e)?n.lanes=32:n.lanes=536870912,null}var A=o.children;return o=o.fallback,u?(Ea(),u=n.mode,A=El({mode:"hidden",children:A},u),o=es(o,u,a,null),A.return=n,o.return=n,A.sibling=o,n.child=A,o=n.child,o.memoizedState=nf(a),o.childLanes=af(e,M,a),n.memoizedState=ef,lo(null,o)):(Ma(n),sf(n,A))}var H=e.memoizedState;if(H!==null&&(A=H.dehydrated,A!==null)){if(d)n.flags&256?(Ma(n),n.flags&=-257,n=rf(e,n,a)):n.memoizedState!==null?(Ea(),n.child=e.child,n.flags|=128,n=null):(Ea(),A=o.fallback,u=n.mode,o=El({mode:"visible",children:o.children},u),A=es(A,u,a,null),A.flags|=2,o.return=n,A.return=n,o.sibling=A,n.child=o,ls(n,e.child,null,a),o=n.child,o.memoizedState=nf(a),o.childLanes=af(e,M,a),n.memoizedState=ef,n=lo(null,o));else if(Ma(n),Hf(A)){if(M=A.nextSibling&&A.nextSibling.dataset,M)var $=M.dgst;M=$,o=Error(s(419)),o.stack="",o.digest=M,Kr({value:o,source:null,stack:null}),n=rf(e,n,a)}else if(an||Hs(e,n,a,!1),M=(a&e.childLanes)!==0,an||M){if(M=Ge,M!==null&&(o=Ai(M,a),o!==0&&o!==H.retryLane))throw H.retryLane=o,ts(e,o),Hn(M,e,o),$u;Ff(A)||Nl(),n=rf(e,n,a)}else Ff(A)?(n.flags|=192,n.child=e.child,n=null):(e=H.treeContext,Ve=li(A.nextSibling),yn=n,ye=!0,ga=null,ri=!1,e!==null&&Mp(n,e),n=sf(n,o.children),n.flags|=4096);return n}return u?(Ea(),A=o.fallback,u=n.mode,H=e.child,$=H.sibling,o=Ii(H,{mode:"hidden",children:o.children}),o.subtreeFlags=H.subtreeFlags&65011712,$!==null?A=Ii($,A):(A=es(A,u,a,null),A.flags|=2),A.return=n,o.return=n,o.sibling=A,n.child=o,lo(null,o),o=n.child,A=e.child.memoizedState,A===null?A=nf(a):(u=A.cachePool,u!==null?(H=en._currentValue,u=u.parent!==H?{parent:H,pool:H}:u):u=Cp(),A={baseLanes:A.baseLanes|a,cachePool:u}),o.memoizedState=A,o.childLanes=af(e,M,a),n.memoizedState=ef,lo(e.child,o)):(Ma(n),a=e.child,e=a.sibling,a=Ii(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,e!==null&&(M=n.deletions,M===null?(n.deletions=[e],n.flags|=16):M.push(e)),n.child=a,n.memoizedState=null,a)}function sf(e,n){return n=El({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function El(e,n){return e=Wn(22,e,null,n),e.lanes=0,e}function rf(e,n,a){return ls(n,e.child,null,a),e=sf(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Gm(e,n,a){e.lanes|=n;var o=e.alternate;o!==null&&(o.lanes|=n),yu(e.return,n,a)}function of(e,n,a,o,u,d){var M=e.memoizedState;M===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u,treeForkCount:d}:(M.isBackwards=n,M.rendering=null,M.renderingStartTime=0,M.last=o,M.tail=a,M.tailMode=u,M.treeForkCount=d)}function Vm(e,n,a){var o=n.pendingProps,u=o.revealOrder,d=o.tail;o=o.children;var M=$e.current,A=(M&2)!==0;if(A?(M=M&1|2,n.flags|=128):M&=1,St($e,M),Mn(e,n,o,a),o=ye?Zr:0,!A&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Gm(e,a,n);else if(e.tag===19)Gm(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)e=a.alternate,e!==null&&fl(e)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),of(n,!1,u,a,d,o);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&fl(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}of(n,!0,a,null,d,o);break;case"together":of(n,!1,null,null,void 0,o);break;default:n.memoizedState=null}return n.child}function Xi(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),Aa|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Hs(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=Ii(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=Ii(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function lf(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&il(e)))}function Rx(e,n,a){switch(n.tag){case 3:Ht(n,n.stateNode.containerInfo),va(n,en,e.memoizedState.cache),ns();break;case 27:case 5:ne(n);break;case 4:Ht(n,n.stateNode.containerInfo);break;case 10:va(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Nu(n),null;break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(Ma(n),n.flags|=128,null):(a&n.child.childLanes)!==0?Hm(e,n,a):(Ma(n),e=Xi(e,n,a),e!==null?e.sibling:null);Ma(n);break;case 19:var u=(e.flags&128)!==0;if(o=(a&n.childLanes)!==0,o||(Hs(e,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return Vm(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),St($e,$e.current),o)break;return null;case 22:return n.lanes=0,Om(e,n,a,n.pendingProps);case 24:va(n,en,e.memoizedState.cache)}return Xi(e,n,a)}function km(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)an=!0;else{if(!lf(e,a)&&(n.flags&128)===0)return an=!1,Rx(e,n,a);an=(e.flags&131072)!==0}else an=!1,ye&&(n.flags&1048576)!==0&&Sp(n,Zr,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(e=rs(n.elementType),n.type=e,typeof e=="function")hu(e)?(o=us(e,o),n.tag=1,n=Im(null,n,e,o,a)):(n.tag=0,n=tf(null,n,e,o,a));else{if(e!=null){var u=e.$$typeof;if(u===T){n.tag=11,n=Um(null,n,e,o,a);break t}else if(u===L){n.tag=14,n=Nm(null,n,e,o,a);break t}}throw n=pt(e)||e,Error(s(306,n,""))}}return n;case 0:return tf(e,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=us(o,n.pendingProps),Im(e,n,o,u,a);case 3:t:{if(Ht(n,n.stateNode.containerInfo),e===null)throw Error(s(387));o=n.pendingProps;var d=n.memoizedState;u=d.element,Ru(e,n),io(n,o,null,a);var M=n.memoizedState;if(o=M.cache,va(n,en,o),o!==d.cache&&Su(n,[en],a,!0),no(),o=M.element,d.isDehydrated)if(d={element:o,isDehydrated:!1,cache:M.cache},n.updateQueue.baseState=d,n.memoizedState=d,n.flags&256){n=Fm(e,n,o,a);break t}else if(o!==u){u=ii(Error(s(424)),n),Kr(u),n=Fm(e,n,o,a);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ve=li(e.firstChild),yn=n,ye=!0,ga=null,ri=!0,a=Op(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(ns(),o===u){n=Xi(e,n,a);break t}Mn(e,n,o,a)}n=n.child}return n;case 26:return Ml(e,n),e===null?(a=t_(n.type,null,n.pendingProps,null))?n.memoizedState=a:ye||(a=n.type,e=n.pendingProps,o=Fl(Et.current).createElement(a),o[Ye]=n,o[vn]=e,En(o,a,e),Dt(o),n.stateNode=o):n.memoizedState=t_(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return ne(n),e===null&&ye&&(o=n.stateNode=Qg(n.type,n.pendingProps,Et.current),yn=n,ri=!0,u=Ve,Ua(n.type)?(Gf=u,Ve=li(o.firstChild)):Ve=u),Mn(e,n,n.pendingProps.children,a),Ml(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&ye&&((u=o=Ve)&&(o=iy(o,n.type,n.pendingProps,ri),o!==null?(n.stateNode=o,yn=n,Ve=li(o.firstChild),ri=!1,u=!0):u=!1),u||_a(n)),ne(n),u=n.type,d=n.pendingProps,M=e!==null?e.memoizedProps:null,o=d.children,zf(u,d)?o=null:M!==null&&zf(u,M)&&(n.flags|=32),n.memoizedState!==null&&(u=Ou(e,n,vx,null,null,a),bo._currentValue=u),Ml(e,n),Mn(e,n,o,a),n.child;case 6:return e===null&&ye&&((e=a=Ve)&&(a=ay(a,n.pendingProps,ri),a!==null?(n.stateNode=a,yn=n,Ve=null,e=!0):e=!1),e||_a(n)),null;case 13:return Hm(e,n,a);case 4:return Ht(n,n.stateNode.containerInfo),o=n.pendingProps,e===null?n.child=ls(n,null,o,a):Mn(e,n,o,a),n.child;case 11:return Um(e,n,n.type,n.pendingProps,a);case 7:return Mn(e,n,n.pendingProps,a),n.child;case 8:return Mn(e,n,n.pendingProps.children,a),n.child;case 12:return Mn(e,n,n.pendingProps.children,a),n.child;case 10:return o=n.pendingProps,va(n,n.type,o.value),Mn(e,n,o.children,a),n.child;case 9:return u=n.type._context,o=n.pendingProps.children,as(n),u=Sn(u),o=o(u),n.flags|=1,Mn(e,n,o,a),n.child;case 14:return Nm(e,n,n.type,n.pendingProps,a);case 15:return Lm(e,n,n.type,n.pendingProps,a);case 19:return Vm(e,n,a);case 31:return Ax(e,n,a);case 22:return Om(e,n,a,n.pendingProps);case 24:return as(n),o=Sn(en),e===null?(u=bu(),u===null&&(u=Ge,d=Mu(),u.pooledCache=d,d.refCount++,d!==null&&(u.pooledCacheLanes|=a),u=d),n.memoizedState={parent:o,cache:u},Au(n),va(n,en,u)):((e.lanes&a)!==0&&(Ru(e,n),io(n,null,null,a),no()),u=e.memoizedState,d=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),va(n,en,o)):(o=d.cache,va(n,en,o),o!==u.cache&&Su(n,[en],a,!0))),Mn(e,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function ji(e){e.flags|=4}function cf(e,n,a,o,u){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(gg())e.flags|=8192;else throw os=ol,Tu}else e.flags&=-16777217}function Xm(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!s_(n))if(gg())e.flags|=8192;else throw os=ol,Tu}function bl(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?on():536870912,e.lanes|=n,Js|=n)}function co(e,n){if(!ye)switch(e.tailMode){case"hidden":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function ke(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,o=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&65011712,o|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=o,e.childLanes=a,n}function Cx(e,n,a){var o=n.pendingProps;switch(gu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ke(n),null;case 1:return ke(n),null;case 3:return a=n.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),Gi(en),Ft(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Fs(n)?ji(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,vu())),ke(n),null;case 26:var u=n.type,d=n.memoizedState;return e===null?(ji(n),d!==null?(ke(n),Xm(n,d)):(ke(n),cf(n,u,null,o,a))):d?d!==e.memoizedState?(ji(n),ke(n),Xm(n,d)):(ke(n),n.flags&=-16777217):(e=e.memoizedProps,e!==o&&ji(n),ke(n),cf(n,u,e,o,a)),null;case 27:if(Le(n),a=Et.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&ji(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return ke(n),null}e=Q.current,Fs(n)?Ep(n):(e=Qg(u,o,a),n.stateNode=e,ji(n))}return ke(n),null;case 5:if(Le(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&ji(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return ke(n),null}if(d=Q.current,Fs(n))Ep(n);else{var M=Fl(Et.current);switch(d){case 1:d=M.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:d=M.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":d=M.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":d=M.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":d=M.createElement("div"),d.innerHTML="<script><\/script>",d=d.removeChild(d.firstChild);break;case"select":d=typeof o.is=="string"?M.createElement("select",{is:o.is}):M.createElement("select"),o.multiple?d.multiple=!0:o.size&&(d.size=o.size);break;default:d=typeof o.is=="string"?M.createElement(u,{is:o.is}):M.createElement(u)}}d[Ye]=n,d[vn]=o;t:for(M=n.child;M!==null;){if(M.tag===5||M.tag===6)d.appendChild(M.stateNode);else if(M.tag!==4&&M.tag!==27&&M.child!==null){M.child.return=M,M=M.child;continue}if(M===n)break t;for(;M.sibling===null;){if(M.return===null||M.return===n)break t;M=M.return}M.sibling.return=M.return,M=M.sibling}n.stateNode=d;t:switch(En(d,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&ji(n)}}return ke(n),cf(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==o&&ji(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(e=Et.current,Fs(n)){if(e=n.stateNode,a=n.memoizedProps,o=null,u=yn,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}e[Ye]=n,e=!!(e.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||Hg(e.nodeValue,a)),e||_a(n,!0)}else e=Fl(e).createTextNode(o),e[Ye]=n,n.stateNode=e}return ke(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(o=Fs(n),a!==null){if(e===null){if(!o)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Ye]=n}else ns(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;ke(n),e=!1}else a=vu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(Yn(n),n):(Yn(n),null);if((n.flags&128)!==0)throw Error(s(558))}return ke(n),null;case 13:if(o=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=Fs(n),o!==null&&o.dehydrated!==null){if(e===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Ye]=n}else ns(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;ke(n),u=!1}else u=vu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Yn(n),n):(Yn(n),null)}return Yn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,e=e!==null&&e.memoizedState!==null,a&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),d=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(d=o.memoizedState.cachePool.pool),d!==u&&(o.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),bl(n,n.updateQueue),ke(n),null);case 4:return Ft(),e===null&&Uf(n.stateNode.containerInfo),ke(n),null;case 10:return Gi(n.type),ke(n),null;case 19:if(et($e),o=n.memoizedState,o===null)return ke(n),null;if(u=(n.flags&128)!==0,d=o.rendering,d===null)if(u)co(o,!1);else{if(Ke!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(d=fl(e),d!==null){for(n.flags|=128,co(o,!1),e=d.updateQueue,n.updateQueue=e,bl(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)vp(a,e),a=a.sibling;return St($e,$e.current&1|2),ye&&Fi(n,o.treeForkCount),n.child}e=e.sibling}o.tail!==null&&ht()>wl&&(n.flags|=128,u=!0,co(o,!1),n.lanes=4194304)}else{if(!u)if(e=fl(d),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,bl(n,e),co(o,!0),o.tail===null&&o.tailMode==="hidden"&&!d.alternate&&!ye)return ke(n),null}else 2*ht()-o.renderingStartTime>wl&&a!==536870912&&(n.flags|=128,u=!0,co(o,!1),n.lanes=4194304);o.isBackwards?(d.sibling=n.child,n.child=d):(e=o.last,e!==null?e.sibling=d:n.child=d,o.last=d)}return o.tail!==null?(e=o.tail,o.rendering=e,o.tail=e.sibling,o.renderingStartTime=ht(),e.sibling=null,a=$e.current,St($e,u?a&1|2:a&1),ye&&Fi(n,o.treeForkCount),e):(ke(n),null);case 22:case 23:return Yn(n),Uu(),o=n.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(ke(n),n.subtreeFlags&6&&(n.flags|=8192)):ke(n),a=n.updateQueue,a!==null&&bl(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),e!==null&&et(ss),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Gi(en),ke(n),null;case 25:return null;case 30:return null}throw Error(s(156,n.tag))}function wx(e,n){switch(gu(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Gi(en),Ft(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Le(n),null;case 31:if(n.memoizedState!==null){if(Yn(n),n.alternate===null)throw Error(s(340));ns()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Yn(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));ns()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return et($e),null;case 4:return Ft(),null;case 10:return Gi(n.type),null;case 22:case 23:return Yn(n),Uu(),e!==null&&et(ss),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Gi(en),null;case 25:return null;default:return null}}function jm(e,n){switch(gu(n),n.tag){case 3:Gi(en),Ft();break;case 26:case 27:case 5:Le(n);break;case 4:Ft();break;case 31:n.memoizedState!==null&&Yn(n);break;case 13:Yn(n);break;case 19:et($e);break;case 10:Gi(n.type);break;case 22:case 23:Yn(n),Uu(),e!==null&&et(ss);break;case 24:Gi(en)}}function uo(e,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&e)===e){o=void 0;var d=a.create,M=a.inst;o=d(),M.destroy=o}a=a.next}while(a!==u)}}catch(A){Ne(n,n.return,A)}}function ba(e,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var d=u.next;o=d;do{if((o.tag&e)===e){var M=o.inst,A=M.destroy;if(A!==void 0){M.destroy=void 0,u=n;var H=a,$=A;try{$()}catch(ft){Ne(u,H,ft)}}}o=o.next}while(o!==d)}}catch(ft){Ne(n,n.return,ft)}}function Wm(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{zp(n,a)}catch(o){Ne(e,e.return,o)}}}function qm(e,n,a){a.props=us(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(o){Ne(e,n,o)}}function fo(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:o=e.stateNode;break;default:o=e.stateNode}typeof a=="function"?e.refCleanup=a(o):a.current=o}}catch(u){Ne(e,n,u)}}function wi(e,n){var a=e.ref,o=e.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){Ne(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ne(e,n,u)}else a.current=null}function Ym(e){var n=e.type,a=e.memoizedProps,o=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){Ne(e,e.return,u)}}function uf(e,n,a){try{var o=e.stateNode;Qx(o,e.type,a,n),o[vn]=n}catch(u){Ne(e,e.return,u)}}function Zm(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ua(e.type)||e.tag===4}function ff(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Zm(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ua(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function hf(e,n,a){var o=e.tag;if(o===5||o===6)e=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(e),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=zi));else if(o!==4&&(o===27&&Ua(e.type)&&(a=e.stateNode,n=null),e=e.child,e!==null))for(hf(e,n,a),e=e.sibling;e!==null;)hf(e,n,a),e=e.sibling}function Tl(e,n,a){var o=e.tag;if(o===5||o===6)e=e.stateNode,n?a.insertBefore(e,n):a.appendChild(e);else if(o!==4&&(o===27&&Ua(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Tl(e,n,a),e=e.sibling;e!==null;)Tl(e,n,a),e=e.sibling}function Km(e){var n=e.stateNode,a=e.memoizedProps;try{for(var o=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);En(n,o,a),n[Ye]=e,n[vn]=a}catch(d){Ne(e,e.return,d)}}var Wi=!1,sn=!1,df=!1,Qm=typeof WeakSet=="function"?WeakSet:Set,pn=null;function Dx(e,n){if(e=e.containerInfo,Of=Wl,e=cp(e),su(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else t:{a=(a=e.ownerDocument)&&a.defaultView||window;var o=a.getSelection&&a.getSelection();if(o&&o.rangeCount!==0){a=o.anchorNode;var u=o.anchorOffset,d=o.focusNode;o=o.focusOffset;try{a.nodeType,d.nodeType}catch{a=null;break t}var M=0,A=-1,H=-1,$=0,ft=0,_t=e,nt=null;e:for(;;){for(var lt;_t!==a||u!==0&&_t.nodeType!==3||(A=M+u),_t!==d||o!==0&&_t.nodeType!==3||(H=M+o),_t.nodeType===3&&(M+=_t.nodeValue.length),(lt=_t.firstChild)!==null;)nt=_t,_t=lt;for(;;){if(_t===e)break e;if(nt===a&&++$===u&&(A=M),nt===d&&++ft===o&&(H=M),(lt=_t.nextSibling)!==null)break;_t=nt,nt=_t.parentNode}_t=lt}a=A===-1||H===-1?null:{start:A,end:H}}else a=null}a=a||{start:0,end:0}}else a=null;for(Pf={focusedElem:e,selectionRange:a},Wl=!1,pn=n;pn!==null;)if(n=pn,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,pn=e;else for(;pn!==null;){switch(n=pn,d=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)u=e[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&d!==null){e=void 0,a=n,u=d.memoizedProps,d=d.memoizedState,o=a.stateNode;try{var It=us(a.type,u);e=o.getSnapshotBeforeUpdate(It,d),o.__reactInternalSnapshotBeforeUpdate=e}catch(Kt){Ne(a,a.return,Kt)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,a=e.nodeType,a===9)If(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":If(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(s(163))}if(e=n.sibling,e!==null){e.return=n.return,pn=e;break}pn=n.return}}function Jm(e,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:Yi(e,a),o&4&&uo(5,a);break;case 1:if(Yi(e,a),o&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(M){Ne(a,a.return,M)}else{var u=us(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(M){Ne(a,a.return,M)}}o&64&&Wm(a),o&512&&fo(a,a.return);break;case 3:if(Yi(e,a),o&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{zp(e,n)}catch(M){Ne(a,a.return,M)}}break;case 27:n===null&&o&4&&Km(a);case 26:case 5:Yi(e,a),n===null&&o&4&&Ym(a),o&512&&fo(a,a.return);break;case 12:Yi(e,a);break;case 31:Yi(e,a),o&4&&eg(e,a);break;case 13:Yi(e,a),o&4&&ng(e,a),o&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Fx.bind(null,a),sy(e,a))));break;case 22:if(o=a.memoizedState!==null||Wi,!o){n=n!==null&&n.memoizedState!==null||sn,u=Wi;var d=sn;Wi=o,(sn=n)&&!d?Zi(e,a,(a.subtreeFlags&8772)!==0):Yi(e,a),Wi=u,sn=d}break;case 30:break;default:Yi(e,a)}}function $m(e){var n=e.alternate;n!==null&&(e.alternate=null,$m(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&rt(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var We=null,zn=!1;function qi(e,n,a){for(a=a.child;a!==null;)tg(e,n,a),a=a.sibling}function tg(e,n,a){if(jt&&typeof jt.onCommitFiberUnmount=="function")try{jt.onCommitFiberUnmount(Yt,a)}catch{}switch(a.tag){case 26:sn||wi(a,n),qi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:sn||wi(a,n);var o=We,u=zn;Ua(a.type)&&(We=a.stateNode,zn=!1),qi(e,n,a),So(a.stateNode),We=o,zn=u;break;case 5:sn||wi(a,n);case 6:if(o=We,u=zn,We=null,qi(e,n,a),We=o,zn=u,We!==null)if(zn)try{(We.nodeType===9?We.body:We.nodeName==="HTML"?We.ownerDocument.body:We).removeChild(a.stateNode)}catch(d){Ne(a,n,d)}else try{We.removeChild(a.stateNode)}catch(d){Ne(a,n,d)}break;case 18:We!==null&&(zn?(e=We,Wg(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),rr(e)):Wg(We,a.stateNode));break;case 4:o=We,u=zn,We=a.stateNode.containerInfo,zn=!0,qi(e,n,a),We=o,zn=u;break;case 0:case 11:case 14:case 15:ba(2,a,n),sn||ba(4,a,n),qi(e,n,a);break;case 1:sn||(wi(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&qm(a,n,o)),qi(e,n,a);break;case 21:qi(e,n,a);break;case 22:sn=(o=sn)||a.memoizedState!==null,qi(e,n,a),sn=o;break;default:qi(e,n,a)}}function eg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{rr(e)}catch(a){Ne(n,n.return,a)}}}function ng(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{rr(e)}catch(a){Ne(n,n.return,a)}}function Ux(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Qm),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Qm),n;default:throw Error(s(435,e.tag))}}function Al(e,n){var a=Ux(e);n.forEach(function(o){if(!a.has(o)){a.add(o);var u=Hx.bind(null,e,o);o.then(u,u)}})}function Bn(e,n){var a=n.deletions;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o],d=e,M=n,A=M;t:for(;A!==null;){switch(A.tag){case 27:if(Ua(A.type)){We=A.stateNode,zn=!1;break t}break;case 5:We=A.stateNode,zn=!1;break t;case 3:case 4:We=A.stateNode.containerInfo,zn=!0;break t}A=A.return}if(We===null)throw Error(s(160));tg(d,M,u),We=null,zn=!1,d=u.alternate,d!==null&&(d.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)ig(n,e),n=n.sibling}var vi=null;function ig(e,n){var a=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Bn(n,e),In(e),o&4&&(ba(3,e,e.return),uo(3,e),ba(5,e,e.return));break;case 1:Bn(n,e),In(e),o&512&&(sn||a===null||wi(a,a.return)),o&64&&Wi&&(e=e.updateQueue,e!==null&&(o=e.callbacks,o!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?o:a.concat(o))));break;case 26:var u=vi;if(Bn(n,e),In(e),o&512&&(sn||a===null||wi(a,a.return)),o&4){var d=a!==null?a.memoizedState:null;if(o=e.memoizedState,a===null)if(o===null)if(e.stateNode===null){t:{o=e.type,a=e.memoizedProps,u=u.ownerDocument||u;e:switch(o){case"title":d=u.getElementsByTagName("title")[0],(!d||d[j]||d[Ye]||d.namespaceURI==="http://www.w3.org/2000/svg"||d.hasAttribute("itemprop"))&&(d=u.createElement(o),u.head.insertBefore(d,u.querySelector("head > title"))),En(d,o,a),d[Ye]=e,Dt(d),o=d;break t;case"link":var M=i_("link","href",u).get(o+(a.href||""));if(M){for(var A=0;A<M.length;A++)if(d=M[A],d.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&d.getAttribute("rel")===(a.rel==null?null:a.rel)&&d.getAttribute("title")===(a.title==null?null:a.title)&&d.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){M.splice(A,1);break e}}d=u.createElement(o),En(d,o,a),u.head.appendChild(d);break;case"meta":if(M=i_("meta","content",u).get(o+(a.content||""))){for(A=0;A<M.length;A++)if(d=M[A],d.getAttribute("content")===(a.content==null?null:""+a.content)&&d.getAttribute("name")===(a.name==null?null:a.name)&&d.getAttribute("property")===(a.property==null?null:a.property)&&d.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&d.getAttribute("charset")===(a.charSet==null?null:a.charSet)){M.splice(A,1);break e}}d=u.createElement(o),En(d,o,a),u.head.appendChild(d);break;default:throw Error(s(468,o))}d[Ye]=e,Dt(d),o=d}e.stateNode=o}else a_(u,e.type,e.stateNode);else e.stateNode=n_(u,o,e.memoizedProps);else d!==o?(d===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):d.count--,o===null?a_(u,e.type,e.stateNode):n_(u,o,e.memoizedProps)):o===null&&e.stateNode!==null&&uf(e,e.memoizedProps,a.memoizedProps)}break;case 27:Bn(n,e),In(e),o&512&&(sn||a===null||wi(a,a.return)),a!==null&&o&4&&uf(e,e.memoizedProps,a.memoizedProps);break;case 5:if(Bn(n,e),In(e),o&512&&(sn||a===null||wi(a,a.return)),e.flags&32){u=e.stateNode;try{ws(u,"")}catch(It){Ne(e,e.return,It)}}o&4&&e.stateNode!=null&&(u=e.memoizedProps,uf(e,u,a!==null?a.memoizedProps:u)),o&1024&&(df=!0);break;case 6:if(Bn(n,e),In(e),o&4){if(e.stateNode===null)throw Error(s(162));o=e.memoizedProps,a=e.stateNode;try{a.nodeValue=o}catch(It){Ne(e,e.return,It)}}break;case 3:if(Vl=null,u=vi,vi=Hl(n.containerInfo),Bn(n,e),vi=u,In(e),o&4&&a!==null&&a.memoizedState.isDehydrated)try{rr(n.containerInfo)}catch(It){Ne(e,e.return,It)}df&&(df=!1,ag(e));break;case 4:o=vi,vi=Hl(e.stateNode.containerInfo),Bn(n,e),In(e),vi=o;break;case 12:Bn(n,e),In(e);break;case 31:Bn(n,e),In(e),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,Al(e,o)));break;case 13:Bn(n,e),In(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Cl=ht()),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,Al(e,o)));break;case 22:u=e.memoizedState!==null;var H=a!==null&&a.memoizedState!==null,$=Wi,ft=sn;if(Wi=$||u,sn=ft||H,Bn(n,e),sn=ft,Wi=$,In(e),o&8192)t:for(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||H||Wi||sn||fs(e)),a=null,n=e;;){if(n.tag===5||n.tag===26){if(a===null){H=a=n;try{if(d=H.stateNode,u)M=d.style,typeof M.setProperty=="function"?M.setProperty("display","none","important"):M.display="none";else{A=H.stateNode;var _t=H.memoizedProps.style,nt=_t!=null&&_t.hasOwnProperty("display")?_t.display:null;A.style.display=nt==null||typeof nt=="boolean"?"":(""+nt).trim()}}catch(It){Ne(H,H.return,It)}}}else if(n.tag===6){if(a===null){H=n;try{H.stateNode.nodeValue=u?"":H.memoizedProps}catch(It){Ne(H,H.return,It)}}}else if(n.tag===18){if(a===null){H=n;try{var lt=H.stateNode;u?qg(lt,!0):qg(H.stateNode,!1)}catch(It){Ne(H,H.return,It)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break t;for(;n.sibling===null;){if(n.return===null||n.return===e)break t;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=e.updateQueue,o!==null&&(a=o.retryQueue,a!==null&&(o.retryQueue=null,Al(e,a))));break;case 19:Bn(n,e),In(e),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,Al(e,o)));break;case 30:break;case 21:break;default:Bn(n,e),In(e)}}function In(e){var n=e.flags;if(n&2){try{for(var a,o=e.return;o!==null;){if(Zm(o)){a=o;break}o=o.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var u=a.stateNode,d=ff(e);Tl(e,d,u);break;case 5:var M=a.stateNode;a.flags&32&&(ws(M,""),a.flags&=-33);var A=ff(e);Tl(e,A,M);break;case 3:case 4:var H=a.stateNode.containerInfo,$=ff(e);hf(e,$,H);break;default:throw Error(s(161))}}catch(ft){Ne(e,e.return,ft)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function ag(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;ag(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function Yi(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Jm(e,n.alternate,n),n=n.sibling}function fs(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:ba(4,n,n.return),fs(n);break;case 1:wi(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&qm(n,n.return,a),fs(n);break;case 27:So(n.stateNode);case 26:case 5:wi(n,n.return),fs(n);break;case 22:n.memoizedState===null&&fs(n);break;case 30:fs(n);break;default:fs(n)}e=e.sibling}}function Zi(e,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,u=e,d=n,M=d.flags;switch(d.tag){case 0:case 11:case 15:Zi(u,d,a),uo(4,d);break;case 1:if(Zi(u,d,a),o=d,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch($){Ne(o,o.return,$)}if(o=d,u=o.updateQueue,u!==null){var A=o.stateNode;try{var H=u.shared.hiddenCallbacks;if(H!==null)for(u.shared.hiddenCallbacks=null,u=0;u<H.length;u++)Pp(H[u],A)}catch($){Ne(o,o.return,$)}}a&&M&64&&Wm(d),fo(d,d.return);break;case 27:Km(d);case 26:case 5:Zi(u,d,a),a&&o===null&&M&4&&Ym(d),fo(d,d.return);break;case 12:Zi(u,d,a);break;case 31:Zi(u,d,a),a&&M&4&&eg(u,d);break;case 13:Zi(u,d,a),a&&M&4&&ng(u,d);break;case 22:d.memoizedState===null&&Zi(u,d,a),fo(d,d.return);break;case 30:break;default:Zi(u,d,a)}n=n.sibling}}function pf(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Qr(a))}function mf(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Qr(e))}function xi(e,n,a,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)sg(e,n,a,o),n=n.sibling}function sg(e,n,a,o){var u=n.flags;switch(n.tag){case 0:case 11:case 15:xi(e,n,a,o),u&2048&&uo(9,n);break;case 1:xi(e,n,a,o);break;case 3:xi(e,n,a,o),u&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Qr(e)));break;case 12:if(u&2048){xi(e,n,a,o),e=n.stateNode;try{var d=n.memoizedProps,M=d.id,A=d.onPostCommit;typeof A=="function"&&A(M,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(H){Ne(n,n.return,H)}}else xi(e,n,a,o);break;case 31:xi(e,n,a,o);break;case 13:xi(e,n,a,o);break;case 23:break;case 22:d=n.stateNode,M=n.alternate,n.memoizedState!==null?d._visibility&2?xi(e,n,a,o):ho(e,n):d._visibility&2?xi(e,n,a,o):(d._visibility|=2,Zs(e,n,a,o,(n.subtreeFlags&10256)!==0||!1)),u&2048&&pf(M,n);break;case 24:xi(e,n,a,o),u&2048&&mf(n.alternate,n);break;default:xi(e,n,a,o)}}function Zs(e,n,a,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var d=e,M=n,A=a,H=o,$=M.flags;switch(M.tag){case 0:case 11:case 15:Zs(d,M,A,H,u),uo(8,M);break;case 23:break;case 22:var ft=M.stateNode;M.memoizedState!==null?ft._visibility&2?Zs(d,M,A,H,u):ho(d,M):(ft._visibility|=2,Zs(d,M,A,H,u)),u&&$&2048&&pf(M.alternate,M);break;case 24:Zs(d,M,A,H,u),u&&$&2048&&mf(M.alternate,M);break;default:Zs(d,M,A,H,u)}n=n.sibling}}function ho(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,o=n,u=o.flags;switch(o.tag){case 22:ho(a,o),u&2048&&pf(o.alternate,o);break;case 24:ho(a,o),u&2048&&mf(o.alternate,o);break;default:ho(a,o)}n=n.sibling}}var po=8192;function Ks(e,n,a){if(e.subtreeFlags&po)for(e=e.child;e!==null;)rg(e,n,a),e=e.sibling}function rg(e,n,a){switch(e.tag){case 26:Ks(e,n,a),e.flags&po&&e.memoizedState!==null&&_y(a,vi,e.memoizedState,e.memoizedProps);break;case 5:Ks(e,n,a);break;case 3:case 4:var o=vi;vi=Hl(e.stateNode.containerInfo),Ks(e,n,a),vi=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=po,po=16777216,Ks(e,n,a),po=o):Ks(e,n,a));break;default:Ks(e,n,a)}}function og(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function mo(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];pn=o,cg(o,e)}og(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)lg(e),e=e.sibling}function lg(e){switch(e.tag){case 0:case 11:case 15:mo(e),e.flags&2048&&ba(9,e,e.return);break;case 3:mo(e);break;case 12:mo(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Rl(e)):mo(e);break;default:mo(e)}}function Rl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];pn=o,cg(o,e)}og(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:ba(8,n,n.return),Rl(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Rl(n));break;default:Rl(n)}e=e.sibling}}function cg(e,n){for(;pn!==null;){var a=pn;switch(a.tag){case 0:case 11:case 15:ba(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:Qr(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,pn=o;else t:for(a=e;pn!==null;){o=pn;var u=o.sibling,d=o.return;if($m(o),o===a){pn=null;break t}if(u!==null){u.return=d,pn=u;break t}pn=d}}}var Nx={getCacheForType:function(e){var n=Sn(en),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Sn(en).controller.signal}},Lx=typeof WeakMap=="function"?WeakMap:Map,Re=0,Ge=null,he=null,_e=0,Ue=0,Zn=null,Ta=!1,Qs=!1,gf=!1,Ki=0,Ke=0,Aa=0,hs=0,_f=0,Kn=0,Js=0,go=null,Fn=null,vf=!1,Cl=0,ug=0,wl=1/0,Dl=null,Ra=null,cn=0,Ca=null,$s=null,Qi=0,xf=0,yf=null,fg=null,_o=0,Sf=null;function Qn(){return(Re&2)!==0&&_e!==0?_e&-_e:F.T!==null?Rf():Ir()}function hg(){if(Kn===0)if((_e&536870912)===0||ye){var e=ct;ct<<=1,(ct&3932160)===0&&(ct=262144),Kn=e}else Kn=536870912;return e=qn.current,e!==null&&(e.flags|=32),Kn}function Hn(e,n,a){(e===Ge&&(Ue===2||Ue===9)||e.cancelPendingCommit!==null)&&(tr(e,0),wa(e,_e,Kn,!1)),_n(e,a),((Re&2)===0||e!==Ge)&&(e===Ge&&((Re&2)===0&&(hs|=a),Ke===4&&wa(e,_e,Kn,!1)),Di(e))}function dg(e,n,a){if((Re&6)!==0)throw Error(s(327));var o=!a&&(n&127)===0&&(n&e.expiredLanes)===0||$t(e,n),u=o?zx(e,n):Ef(e,n,!0),d=o;do{if(u===0){Qs&&!o&&wa(e,n,0,!1);break}else{if(a=e.current.alternate,d&&!Ox(a)){u=Ef(e,n,!1),d=!1;continue}if(u===2){if(d=n,e.errorRecoveryDisabledLanes&d)var M=0;else M=e.pendingLanes&-536870913,M=M!==0?M:M&536870912?536870912:0;if(M!==0){n=M;t:{var A=e;u=go;var H=A.current.memoizedState.isDehydrated;if(H&&(tr(A,M).flags|=256),M=Ef(A,M,!1),M!==2){if(gf&&!H){A.errorRecoveryDisabledLanes|=d,hs|=d,u=4;break t}d=Fn,Fn=u,d!==null&&(Fn===null?Fn=d:Fn.push.apply(Fn,d))}u=M}if(d=!1,u!==2)continue}}if(u===1){tr(e,0),wa(e,n,0,!0);break}t:{switch(o=e,d=u,d){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n)break;case 6:wa(o,n,Kn,!Ta);break t;case 2:Fn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Cl+300-ht(),10<u)){if(wa(o,n,Kn,!Ta),Nt(o,0,!0)!==0)break t;Qi=n,o.timeoutHandle=Xg(pg.bind(null,o,a,Fn,Dl,vf,n,Kn,hs,Js,Ta,d,"Throttled",-0,0),u);break t}pg(o,a,Fn,Dl,vf,n,Kn,hs,Js,Ta,d,null,-0,0)}}break}while(!0);Di(e)}function pg(e,n,a,o,u,d,M,A,H,$,ft,_t,nt,lt){if(e.timeoutHandle=-1,_t=n.subtreeFlags,_t&8192||(_t&16785408)===16785408){_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:zi},rg(n,d,_t);var It=(d&62914560)===d?Cl-ht():(d&4194048)===d?ug-ht():0;if(It=vy(_t,It),It!==null){Qi=d,e.cancelPendingCommit=It(Mg.bind(null,e,n,d,a,o,u,M,A,H,ft,_t,null,nt,lt)),wa(e,d,M,!$);return}}Mg(e,n,d,a,o,u,M,A,H)}function Ox(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],d=u.getSnapshot;u=u.value;try{if(!jn(d(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function wa(e,n,a,o){n&=~_f,n&=~hs,e.suspendedLanes|=n,e.pingedLanes&=~n,o&&(e.warmLanes|=n),o=e.expirationTimes;for(var u=n;0<u;){var d=31-Jt(u),M=1<<d;o[d]=-1,u&=~M}a!==0&&zr(e,a,n)}function Ul(){return(Re&6)===0?(vo(0),!1):!0}function Mf(){if(he!==null){if(Ue===0)var e=he.return;else e=he,Hi=is=null,Bu(e),Xs=null,$r=0,e=he;for(;e!==null;)jm(e.alternate,e),e=e.return;he=null}}function tr(e,n){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,ty(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Qi=0,Mf(),Ge=e,he=a=Ii(e.current,null),_e=n,Ue=0,Zn=null,Ta=!1,Qs=$t(e,n),gf=!1,Js=Kn=_f=hs=Aa=Ke=0,Fn=go=null,vf=!1,(n&8)!==0&&(n|=n&32);var o=e.entangledLanes;if(o!==0)for(e=e.entanglements,o&=n;0<o;){var u=31-Jt(o),d=1<<u;n|=e[u],o&=~d}return Ki=n,Jo(),a}function mg(e,n){se=null,F.H=oo,n===ks||n===rl?(n=Up(),Ue=3):n===Tu?(n=Up(),Ue=4):Ue=n===$u?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Zn=n,he===null&&(Ke=1,yl(e,ii(n,e.current)))}function gg(){var e=qn.current;return e===null?!0:(_e&4194048)===_e?oi===null:(_e&62914560)===_e||(_e&536870912)!==0?e===oi:!1}function _g(){var e=F.H;return F.H=oo,e===null?oo:e}function vg(){var e=F.A;return F.A=Nx,e}function Nl(){Ke=4,Ta||(_e&4194048)!==_e&&qn.current!==null||(Qs=!0),(Aa&134217727)===0&&(hs&134217727)===0||Ge===null||wa(Ge,_e,Kn,!1)}function Ef(e,n,a){var o=Re;Re|=2;var u=_g(),d=vg();(Ge!==e||_e!==n)&&(Dl=null,tr(e,n)),n=!1;var M=Ke;t:do try{if(Ue!==0&&he!==null){var A=he,H=Zn;switch(Ue){case 8:Mf(),M=6;break t;case 3:case 2:case 9:case 6:qn.current===null&&(n=!0);var $=Ue;if(Ue=0,Zn=null,er(e,A,H,$),a&&Qs){M=0;break t}break;default:$=Ue,Ue=0,Zn=null,er(e,A,H,$)}}Px(),M=Ke;break}catch(ft){mg(e,ft)}while(!0);return n&&e.shellSuspendCounter++,Hi=is=null,Re=o,F.H=u,F.A=d,he===null&&(Ge=null,_e=0,Jo()),M}function Px(){for(;he!==null;)xg(he)}function zx(e,n){var a=Re;Re|=2;var o=_g(),u=vg();Ge!==e||_e!==n?(Dl=null,wl=ht()+500,tr(e,n)):Qs=$t(e,n);t:do try{if(Ue!==0&&he!==null){n=he;var d=Zn;e:switch(Ue){case 1:Ue=0,Zn=null,er(e,n,d,1);break;case 2:case 9:if(wp(d)){Ue=0,Zn=null,yg(n);break}n=function(){Ue!==2&&Ue!==9||Ge!==e||(Ue=7),Di(e)},d.then(n,n);break t;case 3:Ue=7;break t;case 4:Ue=5;break t;case 7:wp(d)?(Ue=0,Zn=null,yg(n)):(Ue=0,Zn=null,er(e,n,d,7));break;case 5:var M=null;switch(he.tag){case 26:M=he.memoizedState;case 5:case 27:var A=he;if(M?s_(M):A.stateNode.complete){Ue=0,Zn=null;var H=A.sibling;if(H!==null)he=H;else{var $=A.return;$!==null?(he=$,Ll($)):he=null}break e}}Ue=0,Zn=null,er(e,n,d,5);break;case 6:Ue=0,Zn=null,er(e,n,d,6);break;case 8:Mf(),Ke=6;break t;default:throw Error(s(462))}}Bx();break}catch(ft){mg(e,ft)}while(!0);return Hi=is=null,F.H=o,F.A=u,Re=a,he!==null?0:(Ge=null,_e=0,Jo(),Ke)}function Bx(){for(;he!==null&&!R();)xg(he)}function xg(e){var n=km(e.alternate,e,Ki);e.memoizedProps=e.pendingProps,n===null?Ll(e):he=n}function yg(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=Bm(a,n,n.pendingProps,n.type,void 0,_e);break;case 11:n=Bm(a,n,n.pendingProps,n.type.render,n.ref,_e);break;case 5:Bu(n);default:jm(a,n),n=he=vp(n,Ki),n=km(a,n,Ki)}e.memoizedProps=e.pendingProps,n===null?Ll(e):he=n}function er(e,n,a,o){Hi=is=null,Bu(n),Xs=null,$r=0;var u=n.return;try{if(Tx(e,u,n,a,_e)){Ke=1,yl(e,ii(a,e.current)),he=null;return}}catch(d){if(u!==null)throw he=u,d;Ke=1,yl(e,ii(a,e.current)),he=null;return}n.flags&32768?(ye||o===1?e=!0:Qs||(_e&536870912)!==0?e=!1:(Ta=e=!0,(o===2||o===9||o===3||o===6)&&(o=qn.current,o!==null&&o.tag===13&&(o.flags|=16384))),Sg(n,e)):Ll(n)}function Ll(e){var n=e;do{if((n.flags&32768)!==0){Sg(n,Ta);return}e=n.return;var a=Cx(n.alternate,n,Ki);if(a!==null){he=a;return}if(n=n.sibling,n!==null){he=n;return}he=n=e}while(n!==null);Ke===0&&(Ke=5)}function Sg(e,n){do{var a=wx(e.alternate,e);if(a!==null){a.flags&=32767,he=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){he=e;return}he=e=a}while(e!==null);Ke=6,he=null}function Mg(e,n,a,o,u,d,M,A,H){e.cancelPendingCommit=null;do Ol();while(cn!==0);if((Re&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));if(d=n.lanes|n.childLanes,d|=uu,pi(e,a,d,M,A,H),e===Ge&&(he=Ge=null,_e=0),$s=n,Ca=e,Qi=a,xf=d,yf=u,fg=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Gx(Ut,function(){return Rg(),null})):(e.callbackNode=null,e.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=F.T,F.T=null,u=K.p,K.p=2,M=Re,Re|=4;try{Dx(e,n,a)}finally{Re=M,K.p=u,F.T=o}}cn=1,Eg(),bg(),Tg()}}function Eg(){if(cn===1){cn=0;var e=Ca,n=$s,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=F.T,F.T=null;var o=K.p;K.p=2;var u=Re;Re|=4;try{ig(n,e);var d=Pf,M=cp(e.containerInfo),A=d.focusedElem,H=d.selectionRange;if(M!==A&&A&&A.ownerDocument&&lp(A.ownerDocument.documentElement,A)){if(H!==null&&su(A)){var $=H.start,ft=H.end;if(ft===void 0&&(ft=$),"selectionStart"in A)A.selectionStart=$,A.selectionEnd=Math.min(ft,A.value.length);else{var _t=A.ownerDocument||document,nt=_t&&_t.defaultView||window;if(nt.getSelection){var lt=nt.getSelection(),It=A.textContent.length,Kt=Math.min(H.start,It),Ie=H.end===void 0?Kt:Math.min(H.end,It);!lt.extend&&Kt>Ie&&(M=Ie,Ie=Kt,Kt=M);var Z=op(A,Kt),k=op(A,Ie);if(Z&&k&&(lt.rangeCount!==1||lt.anchorNode!==Z.node||lt.anchorOffset!==Z.offset||lt.focusNode!==k.node||lt.focusOffset!==k.offset)){var J=_t.createRange();J.setStart(Z.node,Z.offset),lt.removeAllRanges(),Kt>Ie?(lt.addRange(J),lt.extend(k.node,k.offset)):(J.setEnd(k.node,k.offset),lt.addRange(J))}}}}for(_t=[],lt=A;lt=lt.parentNode;)lt.nodeType===1&&_t.push({element:lt,left:lt.scrollLeft,top:lt.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<_t.length;A++){var dt=_t[A];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}Wl=!!Of,Pf=Of=null}finally{Re=u,K.p=o,F.T=a}}e.current=n,cn=2}}function bg(){if(cn===2){cn=0;var e=Ca,n=$s,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=F.T,F.T=null;var o=K.p;K.p=2;var u=Re;Re|=4;try{Jm(e,n.alternate,n)}finally{Re=u,K.p=o,F.T=a}}cn=3}}function Tg(){if(cn===4||cn===3){cn=0,it();var e=Ca,n=$s,a=Qi,o=fg;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?cn=5:(cn=0,$s=Ca=null,Ag(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(Ra=null),Cs(a),n=n.stateNode,jt&&typeof jt.onCommitFiberRoot=="function")try{jt.onCommitFiberRoot(Yt,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=F.T,u=K.p,K.p=2,F.T=null;try{for(var d=e.onRecoverableError,M=0;M<o.length;M++){var A=o[M];d(A.value,{componentStack:A.stack})}}finally{F.T=n,K.p=u}}(Qi&3)!==0&&Ol(),Di(e),u=e.pendingLanes,(a&261930)!==0&&(u&42)!==0?e===Sf?_o++:(_o=0,Sf=e):_o=0,vo(0)}}function Ag(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Qr(n)))}function Ol(){return Eg(),bg(),Tg(),Rg()}function Rg(){if(cn!==5)return!1;var e=Ca,n=xf;xf=0;var a=Cs(Qi),o=F.T,u=K.p;try{K.p=32>a?32:a,F.T=null,a=yf,yf=null;var d=Ca,M=Qi;if(cn=0,$s=Ca=null,Qi=0,(Re&6)!==0)throw Error(s(331));var A=Re;if(Re|=4,lg(d.current),sg(d,d.current,M,a),Re=A,vo(0,!1),jt&&typeof jt.onPostCommitFiberRoot=="function")try{jt.onPostCommitFiberRoot(Yt,d)}catch{}return!0}finally{K.p=u,F.T=o,Ag(e,n)}}function Cg(e,n,a){n=ii(a,n),n=Ju(e.stateNode,n,2),e=Sa(e,n,2),e!==null&&(_n(e,2),Di(e))}function Ne(e,n,a){if(e.tag===3)Cg(e,e,a);else for(;n!==null;){if(n.tag===3){Cg(n,e,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Ra===null||!Ra.has(o))){e=ii(a,e),a=wm(2),o=Sa(n,a,2),o!==null&&(Dm(a,o,n,e),_n(o,2),Di(o));break}}n=n.return}}function bf(e,n,a){var o=e.pingCache;if(o===null){o=e.pingCache=new Lx;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(gf=!0,u.add(a),e=Ix.bind(null,e,n,a),n.then(e,e))}function Ix(e,n,a){var o=e.pingCache;o!==null&&o.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Ge===e&&(_e&a)===a&&(Ke===4||Ke===3&&(_e&62914560)===_e&&300>ht()-Cl?(Re&2)===0&&tr(e,0):_f|=a,Js===_e&&(Js=0)),Di(e)}function wg(e,n){n===0&&(n=on()),e=ts(e,n),e!==null&&(_n(e,n),Di(e))}function Fx(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),wg(e,a)}function Hx(e,n){var a=0;switch(e.tag){case 31:case 13:var o=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),wg(e,a)}function Gx(e,n){return qt(e,n)}var Pl=null,nr=null,Tf=!1,zl=!1,Af=!1,Da=0;function Di(e){e!==nr&&e.next===null&&(nr===null?Pl=nr=e:nr=nr.next=e),zl=!0,Tf||(Tf=!0,kx())}function vo(e,n){if(!Af&&zl){Af=!0;do for(var a=!1,o=Pl;o!==null;){if(e!==0){var u=o.pendingLanes;if(u===0)var d=0;else{var M=o.suspendedLanes,A=o.pingedLanes;d=(1<<31-Jt(42|e)+1)-1,d&=u&~(M&~A),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(a=!0,Lg(o,d))}else d=_e,d=Nt(o,o===Ge?d:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(d&3)===0||$t(o,d)||(a=!0,Lg(o,d));o=o.next}while(a);Af=!1}}function Vx(){Dg()}function Dg(){zl=Tf=!1;var e=0;Da!==0&&$x()&&(e=Da);for(var n=ht(),a=null,o=Pl;o!==null;){var u=o.next,d=Ug(o,n);d===0?(o.next=null,a===null?Pl=u:a.next=u,u===null&&(nr=a)):(a=o,(e!==0||(d&3)!==0)&&(zl=!0)),o=u}cn!==0&&cn!==5||vo(e),Da!==0&&(Da=0)}function Ug(e,n){for(var a=e.suspendedLanes,o=e.pingedLanes,u=e.expirationTimes,d=e.pendingLanes&-62914561;0<d;){var M=31-Jt(d),A=1<<M,H=u[M];H===-1?((A&a)===0||(A&o)!==0)&&(u[M]=je(A,n)):H<=n&&(e.expiredLanes|=A),d&=~A}if(n=Ge,a=_e,a=Nt(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,a===0||e===n&&(Ue===2||Ue===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&z(o),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||$t(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(o!==null&&z(o),Cs(a)){case 2:case 8:a=Xt;break;case 32:a=Ut;break;case 268435456:a=ge;break;default:a=Ut}return o=Ng.bind(null,e),a=qt(a,o),e.callbackPriority=n,e.callbackNode=a,n}return o!==null&&o!==null&&z(o),e.callbackPriority=2,e.callbackNode=null,2}function Ng(e,n){if(cn!==0&&cn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Ol()&&e.callbackNode!==a)return null;var o=_e;return o=Nt(e,e===Ge?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(dg(e,o,n),Ug(e,ht()),e.callbackNode!=null&&e.callbackNode===a?Ng.bind(null,e):null)}function Lg(e,n){if(Ol())return null;dg(e,n,!0)}function kx(){ey(function(){(Re&6)!==0?qt(gt,Vx):Dg()})}function Rf(){if(Da===0){var e=Gs;e===0&&(e=Rt,Rt<<=1,(Rt&261888)===0&&(Rt=256)),Da=e}return Da}function Og(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Xo(""+e)}function Pg(e,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,e.id&&a.setAttribute("form",e.id),n.parentNode.insertBefore(a,n),e=new FormData(e),a.parentNode.removeChild(a),e}function Xx(e,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var d=Og((u[vn]||null).action),M=o.submitter;M&&(n=(n=M[vn]||null)?Og(n.formAction):M.getAttribute("formAction"),n!==null&&(d=n,M=null));var A=new Yo("action","action",null,o,u);e.push({event:A,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Da!==0){var H=M?Pg(u,M):new FormData(u);Wu(a,{pending:!0,data:H,method:u.method,action:d},null,H)}}else typeof d=="function"&&(A.preventDefault(),H=M?Pg(u,M):new FormData(u),Wu(a,{pending:!0,data:H,method:u.method,action:d},d,H))},currentTarget:u}]})}}for(var Cf=0;Cf<cu.length;Cf++){var wf=cu[Cf],jx=wf.toLowerCase(),Wx=wf[0].toUpperCase()+wf.slice(1);_i(jx,"on"+Wx)}_i(hp,"onAnimationEnd"),_i(dp,"onAnimationIteration"),_i(pp,"onAnimationStart"),_i("dblclick","onDoubleClick"),_i("focusin","onFocus"),_i("focusout","onBlur"),_i(lx,"onTransitionRun"),_i(cx,"onTransitionStart"),_i(ux,"onTransitionCancel"),_i(mp,"onTransitionEnd"),Bt("onMouseEnter",["mouseout","mouseover"]),Bt("onMouseLeave",["mouseout","mouseover"]),Bt("onPointerEnter",["pointerout","pointerover"]),Bt("onPointerLeave",["pointerout","pointerover"]),Qt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Qt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Qt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Qt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Qt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Qt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var xo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),qx=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(xo));function zg(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var o=e[a],u=o.event;o=o.listeners;t:{var d=void 0;if(n)for(var M=o.length-1;0<=M;M--){var A=o[M],H=A.instance,$=A.currentTarget;if(A=A.listener,H!==d&&u.isPropagationStopped())break t;d=A,u.currentTarget=$;try{d(u)}catch(ft){Qo(ft)}u.currentTarget=null,d=H}else for(M=0;M<o.length;M++){if(A=o[M],H=A.instance,$=A.currentTarget,A=A.listener,H!==d&&u.isPropagationStopped())break t;d=A,u.currentTarget=$;try{d(u)}catch(ft){Qo(ft)}u.currentTarget=null,d=H}}}}function de(e,n){var a=n[Fr];a===void 0&&(a=n[Fr]=new Set);var o=e+"__bubble";a.has(o)||(Bg(n,e,2,!1),a.add(o))}function Df(e,n,a){var o=0;n&&(o|=4),Bg(a,e,o,n)}var Bl="_reactListening"+Math.random().toString(36).slice(2);function Uf(e){if(!e[Bl]){e[Bl]=!0,Gt.forEach(function(a){a!=="selectionchange"&&(qx.has(a)||Df(a,!1,e),Df(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Bl]||(n[Bl]=!0,Df("selectionchange",!1,n))}}function Bg(e,n,a,o){switch(h_(n)){case 2:var u=Sy;break;case 8:u=My;break;default:u=Wf}a=u.bind(null,n,a,e),u=void 0,!Kc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function Nf(e,n,a,o,u){var d=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var M=o.tag;if(M===3||M===4){var A=o.stateNode.containerInfo;if(A===u)break;if(M===4)for(M=o.return;M!==null;){var H=M.tag;if((H===3||H===4)&&M.stateNode.containerInfo===u)return;M=M.return}for(;A!==null;){if(M=st(A),M===null)return;if(H=M.tag,H===5||H===6||H===26||H===27){o=d=M;continue t}A=A.parentNode}}o=o.return}Vd(function(){var $=d,ft=Yc(a),_t=[];t:{var nt=gp.get(e);if(nt!==void 0){var lt=Yo,It=e;switch(e){case"keypress":if(Wo(a)===0)break t;case"keydown":case"keyup":lt=Hv;break;case"focusin":It="focus",lt=tu;break;case"focusout":It="blur",lt=tu;break;case"beforeblur":case"afterblur":lt=tu;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":lt=jd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":lt=Cv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":lt=kv;break;case hp:case dp:case pp:lt=Uv;break;case mp:lt=jv;break;case"scroll":case"scrollend":lt=Av;break;case"wheel":lt=qv;break;case"copy":case"cut":case"paste":lt=Lv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":lt=qd;break;case"toggle":case"beforetoggle":lt=Zv}var Kt=(n&4)!==0,Ie=!Kt&&(e==="scroll"||e==="scrollend"),Z=Kt?nt!==null?nt+"Capture":null:nt;Kt=[];for(var k=$,J;k!==null;){var dt=k;if(J=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||J===null||Z===null||(dt=Hr(k,Z),dt!=null&&Kt.push(yo(k,dt,J))),Ie)break;k=k.return}0<Kt.length&&(nt=new lt(nt,It,null,a,ft),_t.push({event:nt,listeners:Kt}))}}if((n&7)===0){t:{if(nt=e==="mouseover"||e==="pointerover",lt=e==="mouseout"||e==="pointerout",nt&&a!==qc&&(It=a.relatedTarget||a.fromElement)&&(st(It)||It[Oi]))break t;if((lt||nt)&&(nt=ft.window===ft?ft:(nt=ft.ownerDocument)?nt.defaultView||nt.parentWindow:window,lt?(It=a.relatedTarget||a.toElement,lt=$,It=It?st(It):null,It!==null&&(Ie=c(It),Kt=It.tag,It!==Ie||Kt!==5&&Kt!==27&&Kt!==6)&&(It=null)):(lt=null,It=$),lt!==It)){if(Kt=jd,dt="onMouseLeave",Z="onMouseEnter",k="mouse",(e==="pointerout"||e==="pointerover")&&(Kt=qd,dt="onPointerLeave",Z="onPointerEnter",k="pointer"),Ie=lt==null?nt:Tt(lt),J=It==null?nt:Tt(It),nt=new Kt(dt,k+"leave",lt,a,ft),nt.target=Ie,nt.relatedTarget=J,dt=null,st(ft)===$&&(Kt=new Kt(Z,k+"enter",It,a,ft),Kt.target=J,Kt.relatedTarget=Ie,dt=Kt),Ie=dt,lt&&It)e:{for(Kt=Yx,Z=lt,k=It,J=0,dt=Z;dt;dt=Kt(dt))J++;dt=0;for(var Wt=k;Wt;Wt=Kt(Wt))dt++;for(;0<J-dt;)Z=Kt(Z),J--;for(;0<dt-J;)k=Kt(k),dt--;for(;J--;){if(Z===k||k!==null&&Z===k.alternate){Kt=Z;break e}Z=Kt(Z),k=Kt(k)}Kt=null}else Kt=null;lt!==null&&Ig(_t,nt,lt,Kt,!1),It!==null&&Ie!==null&&Ig(_t,Ie,It,Kt,!0)}}t:{if(nt=$?Tt($):window,lt=nt.nodeName&&nt.nodeName.toLowerCase(),lt==="select"||lt==="input"&&nt.type==="file")var Te=ep;else if($d(nt))if(np)Te=sx;else{Te=ix;var kt=nx}else lt=nt.nodeName,!lt||lt.toLowerCase()!=="input"||nt.type!=="checkbox"&&nt.type!=="radio"?$&&Wc($.elementType)&&(Te=ep):Te=ax;if(Te&&(Te=Te(e,$))){tp(_t,Te,a,ft);break t}kt&&kt(e,nt,$),e==="focusout"&&$&&nt.type==="number"&&$.memoizedProps.value!=null&&ei(nt,"number",nt.value)}switch(kt=$?Tt($):window,e){case"focusin":($d(kt)||kt.contentEditable==="true")&&(Ls=kt,ru=$,Yr=null);break;case"focusout":Yr=ru=Ls=null;break;case"mousedown":ou=!0;break;case"contextmenu":case"mouseup":case"dragend":ou=!1,up(_t,a,ft);break;case"selectionchange":if(ox)break;case"keydown":case"keyup":up(_t,a,ft)}var re;if(nu)t:{switch(e){case"compositionstart":var ve="onCompositionStart";break t;case"compositionend":ve="onCompositionEnd";break t;case"compositionupdate":ve="onCompositionUpdate";break t}ve=void 0}else Ns?Qd(e,a)&&(ve="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(ve="onCompositionStart");ve&&(Yd&&a.locale!=="ko"&&(Ns||ve!=="onCompositionStart"?ve==="onCompositionEnd"&&Ns&&(re=kd()):(pa=ft,Qc="value"in pa?pa.value:pa.textContent,Ns=!0)),kt=Il($,ve),0<kt.length&&(ve=new Wd(ve,e,null,a,ft),_t.push({event:ve,listeners:kt}),re?ve.data=re:(re=Jd(a),re!==null&&(ve.data=re)))),(re=Qv?Jv(e,a):$v(e,a))&&(ve=Il($,"onBeforeInput"),0<ve.length&&(kt=new Wd("onBeforeInput","beforeinput",null,a,ft),_t.push({event:kt,listeners:ve}),kt.data=re)),Xx(_t,e,$,a,ft)}zg(_t,n)})}function yo(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Il(e,n){for(var a=n+"Capture",o=[];e!==null;){var u=e,d=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||d===null||(u=Hr(e,a),u!=null&&o.unshift(yo(e,u,d)),u=Hr(e,n),u!=null&&o.push(yo(e,u,d))),e.tag===3)return o;e=e.return}return[]}function Yx(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Ig(e,n,a,o,u){for(var d=n._reactName,M=[];a!==null&&a!==o;){var A=a,H=A.alternate,$=A.stateNode;if(A=A.tag,H!==null&&H===o)break;A!==5&&A!==26&&A!==27||$===null||(H=$,u?($=Hr(a,d),$!=null&&M.unshift(yo(a,$,H))):u||($=Hr(a,d),$!=null&&M.push(yo(a,$,H)))),a=a.return}M.length!==0&&e.push({event:n,listeners:M})}var Zx=/\r\n?/g,Kx=/\u0000|\uFFFD/g;function Fg(e){return(typeof e=="string"?e:""+e).replace(Zx,`
`).replace(Kx,"")}function Hg(e,n){return n=Fg(n),Fg(e)===n}function Be(e,n,a,o,u,d){switch(a){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||ws(e,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&ws(e,""+o);break;case"className":Vt(e,"class",o);break;case"tabIndex":Vt(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Vt(e,a,o);break;case"style":Hd(e,o,d);break;case"data":if(n!=="object"){Vt(e,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=Xo(""+o),e.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(a==="formAction"?(n!=="input"&&Be(e,n,"name",u.name,u,null),Be(e,n,"formEncType",u.formEncType,u,null),Be(e,n,"formMethod",u.formMethod,u,null),Be(e,n,"formTarget",u.formTarget,u,null)):(Be(e,n,"encType",u.encType,u,null),Be(e,n,"method",u.method,u,null),Be(e,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=Xo(""+o),e.setAttribute(a,o);break;case"onClick":o!=null&&(e.onclick=zi);break;case"onScroll":o!=null&&de("scroll",e);break;case"onScrollEnd":o!=null&&de("scrollend",e);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}a=Xo(""+o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""+o):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":o===!0?e.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(a,o):e.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(a):e.setAttribute(a,o);break;case"popover":de("beforetoggle",e),de("toggle",e),xe(e,"popover",o);break;case"xlinkActuate":ln(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":ln(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":ln(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":ln(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":ln(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":ln(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":ln(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":ln(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":ln(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":xe(e,"is",o);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=bv.get(a)||a,xe(e,a,o))}}function Lf(e,n,a,o,u,d){switch(a){case"style":Hd(e,o,d);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"children":typeof o=="string"?ws(e,o):(typeof o=="number"||typeof o=="bigint")&&ws(e,""+o);break;case"onScroll":o!=null&&de("scroll",e);break;case"onScrollEnd":o!=null&&de("scrollend",e);break;case"onClick":o!=null&&(e.onclick=zi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!te.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),d=e[vn]||null,d=d!=null?d[a]:null,typeof d=="function"&&e.removeEventListener(n,d,u),typeof o=="function")){typeof d!="function"&&d!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(n,o,u);break t}a in e?e[a]=o:o===!0?e.setAttribute(a,""):xe(e,a,o)}}}function En(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":de("error",e),de("load",e);var o=!1,u=!1,d;for(d in a)if(a.hasOwnProperty(d)){var M=a[d];if(M!=null)switch(d){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(e,n,d,M,a,null)}}u&&Be(e,n,"srcSet",a.srcSet,a,null),o&&Be(e,n,"src",a.src,a,null);return;case"input":de("invalid",e);var A=d=M=u=null,H=null,$=null;for(o in a)if(a.hasOwnProperty(o)){var ft=a[o];if(ft!=null)switch(o){case"name":u=ft;break;case"type":M=ft;break;case"checked":H=ft;break;case"defaultChecked":$=ft;break;case"value":d=ft;break;case"defaultValue":A=ft;break;case"children":case"dangerouslySetInnerHTML":if(ft!=null)throw Error(s(137,n));break;default:Be(e,n,o,ft,a,null)}}gi(e,d,A,H,$,M,u,!1);return;case"select":de("invalid",e),o=M=d=null;for(u in a)if(a.hasOwnProperty(u)&&(A=a[u],A!=null))switch(u){case"value":d=A;break;case"defaultValue":M=A;break;case"multiple":o=A;default:Be(e,n,u,A,a,null)}n=d,a=M,e.multiple=!!o,n!=null?Pi(e,!!o,n,!1):a!=null&&Pi(e,!!o,a,!0);return;case"textarea":de("invalid",e),d=u=o=null;for(M in a)if(a.hasOwnProperty(M)&&(A=a[M],A!=null))switch(M){case"value":o=A;break;case"defaultValue":u=A;break;case"children":d=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(s(91));break;default:Be(e,n,M,A,a,null)}Id(e,o,u,d);return;case"option":for(H in a)if(a.hasOwnProperty(H)&&(o=a[H],o!=null))switch(H){case"selected":e.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:Be(e,n,H,o,a,null)}return;case"dialog":de("beforetoggle",e),de("toggle",e),de("cancel",e),de("close",e);break;case"iframe":case"object":de("load",e);break;case"video":case"audio":for(o=0;o<xo.length;o++)de(xo[o],e);break;case"image":de("error",e),de("load",e);break;case"details":de("toggle",e);break;case"embed":case"source":case"link":de("error",e),de("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in a)if(a.hasOwnProperty($)&&(o=a[$],o!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(e,n,$,o,a,null)}return;default:if(Wc(n)){for(ft in a)a.hasOwnProperty(ft)&&(o=a[ft],o!==void 0&&Lf(e,n,ft,o,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(o=a[A],o!=null&&Be(e,n,A,o,a,null))}function Qx(e,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,d=null,M=null,A=null,H=null,$=null,ft=null;for(lt in a){var _t=a[lt];if(a.hasOwnProperty(lt)&&_t!=null)switch(lt){case"checked":break;case"value":break;case"defaultValue":H=_t;default:o.hasOwnProperty(lt)||Be(e,n,lt,null,o,_t)}}for(var nt in o){var lt=o[nt];if(_t=a[nt],o.hasOwnProperty(nt)&&(lt!=null||_t!=null))switch(nt){case"type":d=lt;break;case"name":u=lt;break;case"checked":$=lt;break;case"defaultChecked":ft=lt;break;case"value":M=lt;break;case"defaultValue":A=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:lt!==_t&&Be(e,n,nt,lt,o,_t)}}An(e,M,A,H,$,ft,d,u);return;case"select":lt=M=A=nt=null;for(d in a)if(H=a[d],a.hasOwnProperty(d)&&H!=null)switch(d){case"value":break;case"multiple":lt=H;default:o.hasOwnProperty(d)||Be(e,n,d,null,o,H)}for(u in o)if(d=o[u],H=a[u],o.hasOwnProperty(u)&&(d!=null||H!=null))switch(u){case"value":nt=d;break;case"defaultValue":A=d;break;case"multiple":M=d;default:d!==H&&Be(e,n,u,d,o,H)}n=A,a=M,o=lt,nt!=null?Pi(e,!!a,nt,!1):!!o!=!!a&&(n!=null?Pi(e,!!a,n,!0):Pi(e,!!a,a?[]:"",!1));return;case"textarea":lt=nt=null;for(A in a)if(u=a[A],a.hasOwnProperty(A)&&u!=null&&!o.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Be(e,n,A,null,o,u)}for(M in o)if(u=o[M],d=a[M],o.hasOwnProperty(M)&&(u!=null||d!=null))switch(M){case"value":nt=u;break;case"defaultValue":lt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==d&&Be(e,n,M,u,o,d)}Bd(e,nt,lt);return;case"option":for(var It in a)if(nt=a[It],a.hasOwnProperty(It)&&nt!=null&&!o.hasOwnProperty(It))switch(It){case"selected":e.selected=!1;break;default:Be(e,n,It,null,o,nt)}for(H in o)if(nt=o[H],lt=a[H],o.hasOwnProperty(H)&&nt!==lt&&(nt!=null||lt!=null))switch(H){case"selected":e.selected=nt&&typeof nt!="function"&&typeof nt!="symbol";break;default:Be(e,n,H,nt,o,lt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Kt in a)nt=a[Kt],a.hasOwnProperty(Kt)&&nt!=null&&!o.hasOwnProperty(Kt)&&Be(e,n,Kt,null,o,nt);for($ in o)if(nt=o[$],lt=a[$],o.hasOwnProperty($)&&nt!==lt&&(nt!=null||lt!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(nt!=null)throw Error(s(137,n));break;default:Be(e,n,$,nt,o,lt)}return;default:if(Wc(n)){for(var Ie in a)nt=a[Ie],a.hasOwnProperty(Ie)&&nt!==void 0&&!o.hasOwnProperty(Ie)&&Lf(e,n,Ie,void 0,o,nt);for(ft in o)nt=o[ft],lt=a[ft],!o.hasOwnProperty(ft)||nt===lt||nt===void 0&&lt===void 0||Lf(e,n,ft,nt,o,lt);return}}for(var Z in a)nt=a[Z],a.hasOwnProperty(Z)&&nt!=null&&!o.hasOwnProperty(Z)&&Be(e,n,Z,null,o,nt);for(_t in o)nt=o[_t],lt=a[_t],!o.hasOwnProperty(_t)||nt===lt||nt==null&&lt==null||Be(e,n,_t,nt,o,lt)}function Gg(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Jx(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var u=a[o],d=u.transferSize,M=u.initiatorType,A=u.duration;if(d&&A&&Gg(M)){for(M=0,A=u.responseEnd,o+=1;o<a.length;o++){var H=a[o],$=H.startTime;if($>A)break;var ft=H.transferSize,_t=H.initiatorType;ft&&Gg(_t)&&(H=H.responseEnd,M+=ft*(H<A?1:(A-$)/(H-$)))}if(--o,n+=8*(d+M)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Of=null,Pf=null;function Fl(e){return e.nodeType===9?e:e.ownerDocument}function Vg(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function kg(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function zf(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Bf=null;function $x(){var e=window.event;return e&&e.type==="popstate"?e===Bf?!1:(Bf=e,!0):(Bf=null,!1)}var Xg=typeof setTimeout=="function"?setTimeout:void 0,ty=typeof clearTimeout=="function"?clearTimeout:void 0,jg=typeof Promise=="function"?Promise:void 0,ey=typeof queueMicrotask=="function"?queueMicrotask:typeof jg<"u"?function(e){return jg.resolve(null).then(e).catch(ny)}:Xg;function ny(e){setTimeout(function(){throw e})}function Ua(e){return e==="head"}function Wg(e,n){var a=n,o=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(o===0){e.removeChild(u),rr(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")So(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,So(a);for(var d=a.firstChild;d;){var M=d.nextSibling,A=d.nodeName;d[j]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&d.rel.toLowerCase()==="stylesheet"||a.removeChild(d),d=M}}else a==="body"&&So(e.ownerDocument.body);a=u}while(a);rr(n)}function qg(e,n){var a=e;e=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=o}while(a)}function If(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":If(a),rt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function iy(e,n,a,o){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[j])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(d=e.getAttribute("rel"),d==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(d!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(d=e.getAttribute("src"),(d!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&d&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var d=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===d)return e}else return e;if(e=li(e.nextSibling),e===null)break}return null}function ay(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=li(e.nextSibling),e===null))return null;return e}function Yg(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=li(e.nextSibling),e===null))return null;return e}function Ff(e){return e.data==="$?"||e.data==="$~"}function Hf(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function sy(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function li(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Gf=null;function Zg(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return li(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function Kg(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function Qg(e,n,a){switch(n=Fl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function So(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);rt(e)}var ci=new Map,Jg=new Set;function Hl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Ji=K.d;K.d={f:ry,r:oy,D:ly,C:cy,L:uy,m:fy,X:dy,S:hy,M:py};function ry(){var e=Ji.f(),n=Ul();return e||n}function oy(e){var n=W(e);n!==null&&n.tag===5&&n.type==="form"?mm(n):Ji.r(e)}var ir=typeof document>"u"?null:document;function $g(e,n,a){var o=ir;if(o&&typeof n=="string"&&n){var u=dn(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),Jg.has(u)||(Jg.add(u),e={rel:e,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),En(n,"link",e),Dt(n),o.head.appendChild(n)))}}function ly(e){Ji.D(e),$g("dns-prefetch",e,null)}function cy(e,n){Ji.C(e,n),$g("preconnect",e,n)}function uy(e,n,a){Ji.L(e,n,a);var o=ir;if(o&&e&&n){var u='link[rel="preload"][as="'+dn(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+dn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+dn(a.imageSizes)+'"]')):u+='[href="'+dn(e)+'"]';var d=u;switch(n){case"style":d=ar(e);break;case"script":d=sr(e)}ci.has(d)||(e=_({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),ci.set(d,e),o.querySelector(u)!==null||n==="style"&&o.querySelector(Mo(d))||n==="script"&&o.querySelector(Eo(d))||(n=o.createElement("link"),En(n,"link",e),Dt(n),o.head.appendChild(n)))}}function fy(e,n){Ji.m(e,n);var a=ir;if(a&&e){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+dn(o)+'"][href="'+dn(e)+'"]',d=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=sr(e)}if(!ci.has(d)&&(e=_({rel:"modulepreload",href:e},n),ci.set(d,e),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Eo(d)))return}o=a.createElement("link"),En(o,"link",e),Dt(o),a.head.appendChild(o)}}}function hy(e,n,a){Ji.S(e,n,a);var o=ir;if(o&&e){var u=wt(o).hoistableStyles,d=ar(e);n=n||"default";var M=u.get(d);if(!M){var A={loading:0,preload:null};if(M=o.querySelector(Mo(d)))A.loading=5;else{e=_({rel:"stylesheet",href:e,"data-precedence":n},a),(a=ci.get(d))&&Vf(e,a);var H=M=o.createElement("link");Dt(H),En(H,"link",e),H._p=new Promise(function($,ft){H.onload=$,H.onerror=ft}),H.addEventListener("load",function(){A.loading|=1}),H.addEventListener("error",function(){A.loading|=2}),A.loading|=4,Gl(M,n,o)}M={type:"stylesheet",instance:M,count:1,state:A},u.set(d,M)}}}function dy(e,n){Ji.X(e,n);var a=ir;if(a&&e){var o=wt(a).hoistableScripts,u=sr(e),d=o.get(u);d||(d=a.querySelector(Eo(u)),d||(e=_({src:e,async:!0},n),(n=ci.get(u))&&kf(e,n),d=a.createElement("script"),Dt(d),En(d,"link",e),a.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(u,d))}}function py(e,n){Ji.M(e,n);var a=ir;if(a&&e){var o=wt(a).hoistableScripts,u=sr(e),d=o.get(u);d||(d=a.querySelector(Eo(u)),d||(e=_({src:e,async:!0,type:"module"},n),(n=ci.get(u))&&kf(e,n),d=a.createElement("script"),Dt(d),En(d,"link",e),a.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(u,d))}}function t_(e,n,a,o){var u=(u=Et.current)?Hl(u):null;if(!u)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=ar(a.href),a=wt(u).hoistableStyles,o=a.get(n),o||(o={type:"style",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=ar(a.href);var d=wt(u).hoistableStyles,M=d.get(e);if(M||(u=u.ownerDocument||u,M={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(e,M),(d=u.querySelector(Mo(e)))&&!d._p&&(M.instance=d,M.state.loading=5),ci.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ci.set(e,a),d||my(u,e,a,M.state))),n&&o===null)throw Error(s(528,""));return M}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=sr(a),a=wt(u).hoistableScripts,o=a.get(n),o||(o={type:"script",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function ar(e){return'href="'+dn(e)+'"'}function Mo(e){return'link[rel="stylesheet"]['+e+"]"}function e_(e){return _({},e,{"data-precedence":e.precedence,precedence:null})}function my(e,n,a,o){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=e.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),En(n,"link",a),Dt(n),e.head.appendChild(n))}function sr(e){return'[src="'+dn(e)+'"]'}function Eo(e){return"script[async]"+e}function n_(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=e.querySelector('style[data-href~="'+dn(a.href)+'"]');if(o)return n.instance=o,Dt(o),o;var u=_({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),Dt(o),En(o,"style",u),Gl(o,a.precedence,e),n.instance=o;case"stylesheet":u=ar(a.href);var d=e.querySelector(Mo(u));if(d)return n.state.loading|=4,n.instance=d,Dt(d),d;o=e_(a),(u=ci.get(u))&&Vf(o,u),d=(e.ownerDocument||e).createElement("link"),Dt(d);var M=d;return M._p=new Promise(function(A,H){M.onload=A,M.onerror=H}),En(d,"link",o),n.state.loading|=4,Gl(d,a.precedence,e),n.instance=d;case"script":return d=sr(a.src),(u=e.querySelector(Eo(d)))?(n.instance=u,Dt(u),u):(o=a,(u=ci.get(d))&&(o=_({},a),kf(o,u)),e=e.ownerDocument||e,u=e.createElement("script"),Dt(u),En(u,"link",o),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,Gl(o,a.precedence,e));return n.instance}function Gl(e,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,d=u,M=0;M<o.length;M++){var A=o[M];if(A.dataset.precedence===n)d=A;else if(d!==u)break}d?d.parentNode.insertBefore(e,d.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Vf(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function kf(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Vl=null;function i_(e,n,a){if(Vl===null){var o=new Map,u=Vl=new Map;u.set(a,o)}else u=Vl,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(e))return o;for(o.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var d=a[u];if(!(d[j]||d[Ye]||e==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var M=d.getAttribute(n)||"";M=e+M;var A=o.get(M);A?A.push(d):o.set(M,[d])}}return o}function a_(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function gy(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function s_(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function _y(e,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=ar(o.href),d=n.querySelector(Mo(u));if(d){n=d._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=kl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=d,Dt(d);return}d=n.ownerDocument||n,o=e_(o),(u=ci.get(u))&&Vf(o,u),d=d.createElement("link"),Dt(d);var M=d;M._p=new Promise(function(A,H){M.onload=A,M.onerror=H}),En(d,"link",o),a.instance=d}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=kl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Xf=0;function vy(e,n){return e.stylesheets&&e.count===0&&jl(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var o=setTimeout(function(){if(e.stylesheets&&jl(e,e.stylesheets),e.unsuspend){var d=e.unsuspend;e.unsuspend=null,d()}},6e4+n);0<e.imgBytes&&Xf===0&&(Xf=62500*Jx());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&jl(e,e.stylesheets),e.unsuspend)){var d=e.unsuspend;e.unsuspend=null,d()}},(e.imgBytes>Xf?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function kl(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)jl(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Xl=null;function jl(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Xl=new Map,n.forEach(xy,e),Xl=null,kl.call(e))}function xy(e,n){if(!(n.state.loading&4)){var a=Xl.get(e);if(a)var o=a.get(null);else{a=new Map,Xl.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<u.length;d++){var M=u[d];(M.nodeName==="LINK"||M.getAttribute("media")!=="not all")&&(a.set(M.dataset.precedence,M),o=M)}o&&a.set(null,o)}u=n.instance,M=u.getAttribute("data-precedence"),d=a.get(M)||o,d===o&&a.set(null,u),a.set(M,u),this.count++,o=kl.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),d?d.parentNode.insertBefore(u,d.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var bo={$$typeof:U,Provider:null,Consumer:null,_currentValue:Y,_currentValue2:Y,_threadCount:0};function yy(e,n,a,o,u,d,M,A,H){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ee(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ee(0),this.hiddenUpdates=Ee(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=d,this.onRecoverableError=M,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=H,this.incompleteTransitions=new Map}function r_(e,n,a,o,u,d,M,A,H,$,ft,_t){return e=new yy(e,n,a,M,H,$,ft,_t,A),n=1,d===!0&&(n|=24),d=Wn(3,null,null,n),e.current=d,d.stateNode=e,n=Mu(),n.refCount++,e.pooledCache=n,n.refCount++,d.memoizedState={element:o,isDehydrated:a,cache:n},Au(d),e}function o_(e){return e?(e=zs,e):zs}function l_(e,n,a,o,u,d){u=o_(u),o.context===null?o.context=u:o.pendingContext=u,o=ya(n),o.payload={element:a},d=d===void 0?null:d,d!==null&&(o.callback=d),a=Sa(e,o,n),a!==null&&(Hn(a,e,n),eo(a,e,n))}function c_(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function jf(e,n){c_(e,n),(e=e.alternate)&&c_(e,n)}function u_(e){if(e.tag===13||e.tag===31){var n=ts(e,67108864);n!==null&&Hn(n,e,67108864),jf(e,67108864)}}function f_(e){if(e.tag===13||e.tag===31){var n=Qn();n=Za(n);var a=ts(e,n);a!==null&&Hn(a,e,n),jf(e,n)}}var Wl=!0;function Sy(e,n,a,o){var u=F.T;F.T=null;var d=K.p;try{K.p=2,Wf(e,n,a,o)}finally{K.p=d,F.T=u}}function My(e,n,a,o){var u=F.T;F.T=null;var d=K.p;try{K.p=8,Wf(e,n,a,o)}finally{K.p=d,F.T=u}}function Wf(e,n,a,o){if(Wl){var u=qf(o);if(u===null)Nf(e,n,o,ql,a),d_(e,o);else if(by(u,e,n,a,o))o.stopPropagation();else if(d_(e,o),n&4&&-1<Ey.indexOf(e)){for(;u!==null;){var d=W(u);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var M=Ct(d.pendingLanes);if(M!==0){var A=d;for(A.pendingLanes|=2,A.entangledLanes|=2;M;){var H=1<<31-Jt(M);A.entanglements[1]|=H,M&=~H}Di(d),(Re&6)===0&&(wl=ht()+500,vo(0))}}break;case 31:case 13:A=ts(d,2),A!==null&&Hn(A,d,2),Ul(),jf(d,2)}if(d=qf(o),d===null&&Nf(e,n,o,ql,a),d===u)break;u=d}u!==null&&o.stopPropagation()}else Nf(e,n,o,null,a)}}function qf(e){return e=Yc(e),Yf(e)}var ql=null;function Yf(e){if(ql=null,e=st(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=f(n),e!==null)return e;e=null}else if(a===31){if(e=h(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return ql=e,null}function h_(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Mt()){case gt:return 2;case Xt:return 8;case Ut:case Pt:return 32;case ge:return 268435456;default:return 32}default:return 32}}var Zf=!1,Na=null,La=null,Oa=null,To=new Map,Ao=new Map,Pa=[],Ey="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function d_(e,n){switch(e){case"focusin":case"focusout":Na=null;break;case"dragenter":case"dragleave":La=null;break;case"mouseover":case"mouseout":Oa=null;break;case"pointerover":case"pointerout":To.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ao.delete(n.pointerId)}}function Ro(e,n,a,o,u,d){return e===null||e.nativeEvent!==d?(e={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:d,targetContainers:[u]},n!==null&&(n=W(n),n!==null&&u_(n)),e):(e.eventSystemFlags|=o,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function by(e,n,a,o,u){switch(n){case"focusin":return Na=Ro(Na,e,n,a,o,u),!0;case"dragenter":return La=Ro(La,e,n,a,o,u),!0;case"mouseover":return Oa=Ro(Oa,e,n,a,o,u),!0;case"pointerover":var d=u.pointerId;return To.set(d,Ro(To.get(d)||null,e,n,a,o,u)),!0;case"gotpointercapture":return d=u.pointerId,Ao.set(d,Ro(Ao.get(d)||null,e,n,a,o,u)),!0}return!1}function p_(e){var n=st(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=f(a),n!==null){e.blockedOn=n,Ka(e.priority,function(){f_(a)});return}}else if(n===31){if(n=h(a),n!==null){e.blockedOn=n,Ka(e.priority,function(){f_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Yl(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=qf(e.nativeEvent);if(a===null){a=e.nativeEvent;var o=new a.constructor(a.type,a);qc=o,a.target.dispatchEvent(o),qc=null}else return n=W(a),n!==null&&u_(n),e.blockedOn=a,!1;n.shift()}return!0}function m_(e,n,a){Yl(e)&&a.delete(n)}function Ty(){Zf=!1,Na!==null&&Yl(Na)&&(Na=null),La!==null&&Yl(La)&&(La=null),Oa!==null&&Yl(Oa)&&(Oa=null),To.forEach(m_),Ao.forEach(m_)}function Zl(e,n){e.blockedOn===n&&(e.blockedOn=null,Zf||(Zf=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,Ty)))}var Kl=null;function g_(e){Kl!==e&&(Kl=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Kl===e&&(Kl=null);for(var n=0;n<e.length;n+=3){var a=e[n],o=e[n+1],u=e[n+2];if(typeof o!="function"){if(Yf(o||a)===null)continue;break}var d=W(a);d!==null&&(e.splice(n,3),n-=3,Wu(d,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function rr(e){function n(H){return Zl(H,e)}Na!==null&&Zl(Na,e),La!==null&&Zl(La,e),Oa!==null&&Zl(Oa,e),To.forEach(n),Ao.forEach(n);for(var a=0;a<Pa.length;a++){var o=Pa[a];o.blockedOn===e&&(o.blockedOn=null)}for(;0<Pa.length&&(a=Pa[0],a.blockedOn===null);)p_(a),a.blockedOn===null&&Pa.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],d=a[o+1],M=u[vn]||null;if(typeof d=="function")M||g_(a);else if(M){var A=null;if(d&&d.hasAttribute("formAction")){if(u=d,M=d[vn]||null)A=M.formAction;else if(Yf(u)!==null)continue}else A=M.action;typeof A=="function"?a[o+1]=A:(a.splice(o,3),o-=3),g_(a)}}}function __(){function e(d){d.canIntercept&&d.info==="react-transition"&&d.intercept({handler:function(){return new Promise(function(M){return u=M})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var d=navigation.currentEntry;d&&d.url!=null&&navigation.navigate(d.url,{state:d.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Kf(e){this._internalRoot=e}Ql.prototype.render=Kf.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,o=Qn();l_(a,o,e,n,null,null)},Ql.prototype.unmount=Kf.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;l_(e.current,2,null,e,null,null),Ul(),n[Oi]=null}};function Ql(e){this._internalRoot=e}Ql.prototype.unstable_scheduleHydration=function(e){if(e){var n=Ir();e={blockedOn:null,target:e,priority:n};for(var a=0;a<Pa.length&&n!==0&&n<Pa[a].priority;a++);Pa.splice(a,0,e),a===0&&p_(e)}};var v_=t.version;if(v_!=="19.2.4")throw Error(s(527,v_,"19.2.4"));K.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=m(n),e=e!==null?g(e):null,e=e===null?null:e.stateNode,e};var Ay={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:F,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Jl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jl.isDisabled&&Jl.supportsFiber)try{Yt=Jl.inject(Ay),jt=Jl}catch{}}return wo.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,o="",u=Tm,d=Am,M=Rm;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(d=n.onCaughtError),n.onRecoverableError!==void 0&&(M=n.onRecoverableError)),n=r_(e,1,!1,null,null,a,o,null,u,d,M,__),e[Oi]=n.current,Uf(e),new Kf(n)},wo.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var o=!1,u="",d=Tm,M=Am,A=Rm,H=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(d=a.onUncaughtError),a.onCaughtError!==void 0&&(M=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(H=a.formState)),n=r_(e,1,!0,n,a??null,o,u,H,d,M,A,__),n.context=o_(null),a=n.current,o=Qn(),o=Za(o),u=ya(o),u.callback=null,Sa(a,u,o),a=o,n.current.lanes=a,_n(n,a),Di(n),e[Oi]=n.current,Uf(e),new Ql(n)},wo.version="19.2.4",wo}var C_;function By(){if(C_)return $f.exports;C_=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),$f.exports=zy(),$f.exports}var Iy=By();const Fy=H0(Iy);class Hy{constructor(){this.layers={conv1:this.initConvLayer(3,64,7,2),conv2_x:this.initResBlock(64,64,3),conv3_x:this.initResBlock(64,128,4),conv4_x:this.initResBlock(128,256,6),conv5_x:this.initResBlock(256,512,3)}}initConvLayer(t,i,s,l){const c=t*s*s,f=i*s*s,h=Math.sqrt(6/(c+f)),p=[];for(let m=0;m<i;m++)p.push(this.randomMatrix(s,s,t,-h,h));return{weights:p,kernelSize:s,stride:l,inChannels:t,outChannels:i}}initResBlock(t,i,s){const l=[];for(let c=0;c<s;c++)l.push({conv1:this.initConvLayer(t,i,3,1),conv2:this.initConvLayer(i,i,3,1)});return l}randomMatrix(t,i,s,l,c){const f=[];for(let h=0;h<t;h++){const p=[];for(let m=0;m<i;m++){const g=[];for(let _=0;_<s;_++)g.push(Math.random()*(c-l)+l);p.push(g)}f.push(p)}return f}extract(t){const{width:i,height:s}=t;let l=this.conv2d(t.data,i,s,this.layers.conv1);const c=[];for(const f of["conv2_x","conv3_x","conv4_x","conv5_x"]){const h=this.layers[f];for(const p of h){const m=l;l=this.conv2d(l,l.width,l.height,p.conv1),l=this.relu(l),l=this.conv2d(l,l.width,l.height,p.conv2),l=this.residualAdd(l,m),l=this.relu(l)}c.push(l)}return c}conv2d(t,i,s,l){const{weights:c,kernelSize:f,stride:h,outChannels:p}=l,m=Math.floor((i-f)/h)+1,g=Math.floor((s-f)/h)+1,_=new Float32Array(m*g*p);for(let x=0;x<p;x++)for(let y=0;y<g;y++)for(let b=0;b<m;b++){let E=0;for(let S=0;S<f;S++)for(let v=0;v<f;v++){const N=y*h+S,U=b*h+v;if(N<s&&U<i){const T=(N*i+U)*3;for(let I=0;I<3;I++)E+=t[T+I]*c[x][S][v][I]}}_[(y*m+b)*p+x]=E}return{data:_,width:m,height:g,channels:p}}relu(t){const i=new Float32Array(t.data.length);for(let s=0;s<t.data.length;s++)i[s]=Math.max(0,t.data[s]);return{...t,data:i}}residualAdd(t,i){const s=new Float32Array(t.data.length);for(let l=0;l<Math.min(t.data.length,i.data.length);l++)s[l]=t.data[l]+i.data[l];return{...t,data:s}}}class Gy{constructor(t=256){this.featureDim=t,this.attentionWeights=this.initAttentionWeights()}initAttentionWeights(){const i=this.featureDim/8;return{queryWeights:this.randomTensor([8,i,this.featureDim]),keyWeights:this.randomTensor([8,i,this.featureDim]),valueWeights:this.randomTensor([8,i,this.featureDim]),outputWeights:this.randomTensor([this.featureDim,this.featureDim])}}randomTensor(t){const i=t.reduce((c,f)=>c*f,1),s=new Float32Array(i),l=Math.sqrt(2/t[t.length-1]);for(let c=0;c<i;c++)s[c]=(Math.random()*2-1)*l;return{data:s,shape:t}}fuse(t,i,s){const{width:l,height:c}=s,f=this.extractBoundaries(i,l,c),h=this.computeBoundaryAttention(f,l,c),p=new Float32Array(l*c*this.featureDim);for(let m=0;m<c;m++)for(let g=0;g<l;g++){const _=m*l+g,x=h[_];for(let y=0;y<this.featureDim;y++){const b=t.data[_*t.channels+y%t.channels]||0,E=s.data[_]||0;p[_*this.featureDim+y]=x*b+(1-x)*E*.1}}return{data:p,width:l,height:c,channels:this.featureDim,attentionMap:h}}extractBoundaries(t,i,s){const l=new Float32Array(i*s),c=[[-1,0,1],[-2,0,2],[-1,0,1]],f=[[-1,-2,-1],[0,0,0],[1,2,1]];for(let h=1;h<s-1;h++)for(let p=1;p<i-1;p++){let m=0,g=0;for(let _=-1;_<=1;_++)for(let x=-1;x<=1;x++){const y=(h+_)*i+(p+x),b=t.data[y]||0;m+=b*c[_+1][x+1],g+=b*f[_+1][x+1]}l[h*i+p]=Math.sqrt(m*m+g*g)}return l}computeBoundaryAttention(t,i,s){const l=new Float32Array(i*s);let c=0;for(let f=0;f<t.length;f++)c=Math.max(c,t[f]);if(c>0)for(let f=0;f<t.length;f++){const h=t[f]/c;l[f]=1/(1+Math.exp(-5*(h-.5)))}return l}}class Vy{constructor(t=4){this.scale=t,this.fusion=new Gy(256),this.upsampleLayers=this.initUpsampleLayers()}initUpsampleLayers(){return{conv1:{filters:64,kernelSize:3},conv2:{filters:128,kernelSize:3},conv3:{filters:256,kernelSize:3},pixelShuffle:{scale:this.scale},conv4:{filters:1,kernelSize:1}}}upsample(t,i,s,l=1){const{width:c,height:f,data:h}=t;let p=this.extractDepthFeatures(h,c,f);const m=this.fusion.fuse(i,s,p),g=this.subPixelUpsample(m,this.scale,l);return{data:this.refineDepth(g).data,width:c*this.scale,height:f*this.scale,attentionMap:m.attentionMap}}extractDepthFeatures(t,i,s){const l=new Float32Array(i*s);for(let c=0;c<s;c++)for(let f=0;f<i;f++){const h=c*i+f,p=t[h]||0;let m=0,g=0;f<i-1&&(m=(t[h+1]||0)-p),c<s-1&&(g=(t[h+i]||0)-p),l[h]=Math.sqrt(m*m+g*g)}return{data:l,width:i,height:s}}subPixelUpsample(t,i,s){const{width:l,height:c,data:f,channels:h,attentionMap:p}=t,m=l*i,g=c*i,_=new Float32Array(m*g);for(let x=0;x<g;x++)for(let y=0;y<m;y++){const b=y/i,E=x/i,S=Math.floor(b),v=Math.min(S+1,l-1),N=Math.floor(E),U=Math.min(N+1,c-1),T=b-S,I=E-N,P=p[N*l+S]||0,L=p[N*l+v]||0,V=p[U*l+S]||0,w=p[U*l+v]||0,C=(P+L+V+w)/4,G=1+s*C;let ot=0;for(let at=0;at<Math.min(h,8);at++){const pt=f[(N*l+S)*h+at]||0,mt=f[(N*l+v)*h+at]||0,F=f[(U*l+S)*h+at]||0,K=f[(U*l+v)*h+at]||0,Y=pt*(1-T)*(1-I)+mt*T*(1-I)+F*(1-T)*I+K*T*I;ot+=Y*G}_[x*m+y]=ot/Math.min(h,8)}return{data:_,width:m,height:g}}refineDepth(t){const{data:i,width:s,height:l}=t,c=new Float32Array(s*l),f=2;for(let h=0;h<l;h++)for(let p=0;p<s;p++){const m=h*s+p,g=i[m]||0;let _=0,x=0;for(let y=-f;y<=f;y++)for(let b=-f;b<=f;b++){const E=h+y,S=p+b;if(E>=0&&E<l&&S>=0&&S<s){const v=E*s+S,N=i[v]||0,U=b*b+y*y,T=(N-g)*(N-g),I=Math.exp(-U/4-T/.1);_+=N*I,x+=I}}c[m]=x>0?_/x:g}return{data:c,width:s,height:l}}}class ky{constructor(){this.rgbExtractor=new Hy,this.upsamplingNet=new Vy(4)}process(t,i,s,l=1){const c=this.rgbExtractor.extract(i),f=c[c.length-1];return this.upsamplingNet.upsample(t,f,s,l)}}class Xy{constructor(t=4){this.scale=t}cubic(t){const s=Math.abs(t);return s<=1?(-.5+2)*s*s*s-(-.5+3)*s*s+1:s<2?-.5*s*s*s-5*-.5*s*s+8*-.5*s-4*-.5:0}upsample(t){const{width:i,height:s,data:l}=t,c=i*this.scale,f=s*this.scale,h=new Float32Array(c*f);for(let p=0;p<f;p++)for(let m=0;m<c;m++){const g=m/this.scale,_=p/this.scale,x=Math.floor(g),y=Math.floor(_);let b=0,E=0;for(let S=-1;S<=2;S++)for(let v=-1;v<=2;v++){const N=x+v,U=y+S;if(N>=0&&N<i&&U>=0&&U<s){const T=this.cubic(g-N),I=this.cubic(_-U),P=T*I;b+=l[U*i+N]*P,E+=P}}h[p*c+m]=E>0?b/E:0}return{data:h,width:c,height:f}}}class jy{constructor(t=4){this.scale=t}extractMultiScaleGuidance(t){const{width:i,height:s,data:l}=t,c=[1,2,4],f=[];for(const h of c){const p=Math.floor(i/h),m=Math.floor(s/h),g=new Float32Array(p*m);for(let _=0;_<m;_++)for(let x=0;x<p;x++){const y=Math.floor(x*h),b=Math.floor(_*h),E=(b*i+y)*4,S=l[E]||0,v=l[E+1]||0,N=l[E+2]||0;let U=0;if(y<i-1&&b<s-1){const T=((b+1)*i+y)*4,I=(b*i+y+1)*4,P=Math.abs(S-(l[T]||0)),L=Math.abs(v-(l[T+1]||0)),V=Math.abs(N-(l[T+2]||0)),w=Math.abs(S-(l[I]||0)),C=Math.abs(v-(l[I+1]||0)),G=Math.abs(N-(l[I+2]||0));U=Math.sqrt(P*P+L*L+V*V+w*w+C*C+G*G)}g[_*p+x]=U}f.push({data:g,width:p,height:m})}return f}upsample(t,i){const{width:s,height:l,data:c}=t,f=this.extractMultiScaleGuidance(i),h=s*this.scale,p=l*this.scale,m=new Float32Array(h*p);for(let g=0;g<p;g++)for(let _=0;_<h;_++){const x=_/this.scale,y=g/this.scale;let b=0;const E=Math.floor(x),S=Math.min(E+1,s-1),v=Math.floor(y),N=Math.min(v+1,l-1),U=x-E,T=y-v;let I=1;for(const C of f){const G=Math.floor(_/this.scale/C.width*s),ot=Math.floor(g/this.scale/C.height*l);G<C.width&&ot<C.height&&(I+=C.data[ot*C.width+G]*.1)}const P=c[v*s+E]*(1-U)*(1-T),L=c[v*s+S]*U*(1-T),V=c[N*s+E]*(1-U)*T,w=c[N*s+S]*U*T;b=(P+L+V+w)*I,m[g*h+_]=b}return{data:m,width:h,height:p}}}class Wy{constructor(t=4){this.scale=t}upsample(t,i){const{width:s,height:l,data:c}=t,f=s*this.scale,h=l*this.scale,p=new Float32Array(f*h),m=new Float32Array(f*h);for(let _=0;_<h;_++)for(let x=0;x<f;x++){const y=x/this.scale,b=_/this.scale,E=Math.floor(y),S=Math.min(E+1,s-1),v=Math.floor(b),N=Math.min(v+1,l-1),U=y-E,T=b-v,I=c[v*s+E],P=c[v*s+S],L=c[N*s+E],V=c[N*s+S];p[_*f+x]=I*(1-U)*(1-T)+P*U*(1-T)+L*(1-U)*T+V*U*T;const w=(I+P+L+V)/4,C=((I-w)**2+(P-w)**2+(L-w)**2+(V-w)**2)/4;m[_*f+x]=Math.sqrt(C)}const g=3;for(let _=0;_<g;_++){const x=new Float32Array(f*h);for(let y=1;y<h-1;y++)for(let b=1;b<f-1;b++){const E=y*f+b,S=p[E],v=m[E],N=[{idx:E-1,weight:1},{idx:E+1,weight:1},{idx:E-f,weight:1},{idx:E+f,weight:1}];let U=S*(1/v),T=1/v;for(const{idx:I,weight:P}of N){const L=p[I],V=m[I],w=P/V;U+=L*w,T+=w}x[E]=U/T}for(let y=0;y<p.length;y++)p[y]=x[y]}return{data:p,width:f,height:h}}}class qy{constructor(t=4){this.scale=t}upsample(t,i){const{width:s,height:l,data:c}=t,f=s*this.scale,h=l*this.scale,p=this.extractEdges(i),m=new Float32Array(f*h);for(let g=0;g<h;g++)for(let _=0;_<f;_++){const x=_/this.scale,y=g/this.scale,E=(p[g*f+_]||0)>.3?1:2;let S=0,v=0;const N=Math.floor(x),U=Math.floor(y);for(let T=-E;T<=E;T++)for(let I=-E;I<=E;I++){const P=N+I,L=U+T;if(P>=0&&P<s&&L>=0&&L<l){const V=Math.sqrt(I*I+T*T),w=Math.exp(-V/2);S+=c[L*s+P]*w,v+=w}}m[g*f+_]=v>0?S/v:0}return{data:m,width:f,height:h}}extractEdges(t){const{width:i,height:s,data:l}=t,c=new Float32Array(i*s);for(let f=1;f<s-1;f++)for(let h=1;h<i-1;h++){let p=0,m=0;for(let g=0;g<3;g++){const _=l[((f-1)*i+(h-1))*4+g]||0,x=l[((f-1)*i+h)*4+g]||0,y=l[((f-1)*i+(h+1))*4+g]||0,b=l[(f*i+(h-1))*4+g]||0,E=l[(f*i+(h+1))*4+g]||0,S=l[((f+1)*i+(h-1))*4+g]||0,v=l[((f+1)*i+h)*4+g]||0,N=l[((f+1)*i+(h+1))*4+g]||0;p+=(-_+y-2*b+2*E-S+N)/3,m+=(-_-2*x-y+S+2*v+N)/3}c[f*i+h]=Math.sqrt(p*p+m*m)/255}return c}}class Yy{constructor(t=4){this.scale=t}buildPyramid(t,i=3){const s=[t];for(let l=1;l<i;l++){const c=s[l-1],f=2,h=c.width*f,p=c.height*f,m=new Float32Array(h*p);for(let g=0;g<p;g++)for(let _=0;_<h;_++){const x=_/f,y=g/f,b=Math.floor(x),E=Math.min(b+1,c.width-1),S=Math.floor(y),v=Math.min(S+1,c.height-1),N=x-b,U=y-S;m[g*h+_]=c.data[S*c.width+b]*(1-N)*(1-U)+c.data[S*c.width+E]*N*(1-U)+c.data[v*c.width+b]*(1-N)*U+c.data[v*c.width+E]*N*U}s.push({data:m,width:h,height:p})}return s}refineEdges(t,i){const{width:s,height:l,data:c}=t,f=new Float32Array(s*l);for(let h=1;h<l-1;h++)for(let p=1;p<s-1;p++){const m=h*s+p,g=c[m],_=(h*s+p)*4,x=i.data[_]||0,y=i.data[_+1]||0,b=i.data[_+2]||0;let E=0,S=0;for(let v=-1;v<=1;v++)for(let N=-1;N<=1;N++){const U=(h+v)*s+(p+N),T=c[U],I=((h+v)*s+(p+N))*4,P=i.data[I]||0,L=i.data[I+1]||0,V=i.data[I+2]||0,w=N*N+v*v,C=(x-P)**2+(y-L)**2+(b-V)**2,G=(g-T)**2,ot=Math.exp(-w/2-C/1e3-G/.1);E+=T*ot,S+=ot}f[m]=S>0?E/S:g}return{data:f,width:s,height:l}}upsample(t,i){const s=this.buildPyramid(t,Math.log2(this.scale)+1);let l=s[s.length-1];return l=this.refineEdges(l,i),l}}const Qe={ROAD:0,VEHICLE:1,PEDESTRIAN:2,BUILDING:3,VEGETATION:4,SKY:5,UNKNOWN:6},Ac={[Qe.ROAD]:[128,64,128],[Qe.VEHICLE]:[0,0,142],[Qe.PEDESTRIAN]:[220,20,60],[Qe.BUILDING]:[70,70,70],[Qe.VEGETATION]:[107,142,35],[Qe.SKY]:[70,130,180],[Qe.UNKNOWN]:[0,0,0]},Zy={[Qe.ROAD]:"Road",[Qe.VEHICLE]:"Vehicle",[Qe.PEDESTRIAN]:"Pedestrian",[Qe.BUILDING]:"Building",[Qe.VEGETATION]:"Vegetation",[Qe.SKY]:"Sky",[Qe.UNKNOWN]:"Unknown"};class Ky{constructor(){this.layers=this.initLayers()}initLayers(){return{stem:{filters:32,stride:2},bottlenecks:[{expandRatio:1,filters:16,stride:1,repeat:1},{expandRatio:6,filters:24,stride:2,repeat:2},{expandRatio:6,filters:32,stride:2,repeat:3},{expandRatio:6,filters:64,stride:2,repeat:4},{expandRatio:6,filters:96,stride:1,repeat:3},{expandRatio:6,filters:160,stride:2,repeat:3},{expandRatio:6,filters:320,stride:1,repeat:1}],conv:{filters:1280,stride:1}}}extractFeatures(t){const{width:i,height:s,data:l}=t,c=[];let f=i,h=s,p=new Float32Array(l);const m=this.depthwiseSeparableConv(p,f,h,3,this.layers.stem.filters,this.layers.stem.stride);p=m.data,f=m.width,h=m.height,c.push(m);for(const g of this.layers.bottlenecks){for(let _=0;_<g.repeat;_++){const x=_===0?g.stride:1,y=this.invertedResidualBlock(p,f,h,32,g.filters,g.expandRatio,x);p=y.data,f=y.width,h=y.height}c.push({data:p,width:f,height:h,channels:g.filters})}return c}depthwiseSeparableConv(t,i,s,l,c,f){const h=Math.floor((i-1)/f)+1,p=Math.floor((s-1)/f)+1,m=new Float32Array(h*p*c);for(let g=0;g<p;g++)for(let _=0;_<h;_++)for(let x=0;x<c;x++){let y=0;const b=g*f,E=_*f;if(b<s&&E<i){const S=(b*i+E)*l;for(let v=0;v<Math.min(l,t.length/(i*s));v++)y+=(t[S+v]||0)*(Math.random()*.2-.1)}m[(g*h+_)*c+x]=Math.max(0,y)}return{data:m,width:h,height:p,channels:c}}invertedResidualBlock(t,i,s,l,c,f,h){const p=l*f;let m=t;if(f>1){const _=new Float32Array(i*s*p);for(let x=0;x<i*s;x++)for(let y=0;y<p;y++)_[x*p+y]=t[x*l+y%l]||0;m=_}const g=this.depthwiseSeparableConv(m,i,s,p,c,h);if(h===1&&l===c)for(let _=0;_<Math.min(g.data.length,t.length);_++)g.data[_]+=t[_]||0;return g}}class Qy{constructor(t=320,i=256){this.inChannels=t,this.outChannels=i,this.rates=[6,12,18]}apply(t){const{width:i,height:s,data:l,channels:c}=t,f=[];f.push(this.conv1x1(l,i,s,c));for(const h of this.rates)f.push(this.atrousConv(l,i,s,c,h));return f.push(this.globalAvgPool(l,i,s,c)),this.concatenateAndProject(f,i,s)}conv1x1(t,i,s,l){const c=new Float32Array(i*s*this.outChannels);for(let f=0;f<i*s;f++)for(let h=0;h<this.outChannels;h++){let p=0;for(let m=0;m<Math.min(l,32);m++)p+=(t[f*l+m]||0)*(Math.random()*.2-.1);c[f*this.outChannels+h]=Math.max(0,p)}return c}atrousConv(t,i,s,l,c){const f=new Float32Array(i*s*this.outChannels);for(let h=0;h<s;h++)for(let p=0;p<i;p++)for(let m=0;m<this.outChannels;m++){let g=0;for(let _=-1;_<=1;_++)for(let x=-1;x<=1;x++){const y=h+_*c,b=p+x*c;if(y>=0&&y<s&&b>=0&&b<i){const E=(y*i+b)*l;for(let S=0;S<Math.min(l,32);S++)g+=(t[E+S]||0)*(Math.random()*.2-.1)}}f[(h*i+p)*this.outChannels+m]=Math.max(0,g/9)}return f}globalAvgPool(t,i,s,l){const c=new Float32Array(i*s*this.outChannels),f=new Float32Array(Math.min(l,32));for(let h=0;h<Math.min(l,32);h++){let p=0;for(let m=0;m<i*s;m++)p+=t[m*l+h]||0;f[h]=p/(i*s)}for(let h=0;h<i*s;h++)for(let p=0;p<this.outChannels;p++)c[h*this.outChannels+p]=f[p%f.length]*.5;return c}concatenateAndProject(t,i,s){const l=this.outChannels*t.length,c=new Float32Array(i*s*l);for(let h=0;h<i*s;h++)for(let p=0;p<t.length;p++)for(let m=0;m<this.outChannels;m++)c[h*l+p*this.outChannels+m]=t[p][h*this.outChannels+m];const f=new Float32Array(i*s*this.outChannels);for(let h=0;h<i*s;h++)for(let p=0;p<this.outChannels;p++){let m=0;for(let g=0;g<l;g++)m+=c[h*l+g]*(Math.random()*.1-.05);f[h*this.outChannels+p]=Math.max(0,m)}return{data:f,width:i,height:s,channels:this.outChannels}}}class Jy{constructor(t=7){this.numClasses=t}decode(t,i){const{width:s,height:l,data:c,channels:f}=t,h=this.upsample(c,s,l,f,4),p=this.fuseFeatures(h,i);return this.classify(p)}upsample(t,i,s,l,c){const f=i*c,h=s*c,p=new Float32Array(f*h*l);for(let m=0;m<h;m++)for(let g=0;g<f;g++){const _=g/c,x=m/c,y=Math.floor(_),b=Math.min(y+1,i-1),E=Math.floor(x),S=Math.min(E+1,s-1),v=_-y,N=x-E;for(let U=0;U<l;U++){const T=t[(E*i+y)*l+U],I=t[(E*i+b)*l+U],P=t[(S*i+y)*l+U],L=t[(S*i+b)*l+U];p[(m*f+g)*l+U]=T*(1-v)*(1-N)+I*v*(1-N)+P*(1-v)*N+L*v*N}}return{data:p,width:f,height:h,channels:l}}fuseFeatures(t,i){return t}classify(t){const{width:i,height:s,data:l,channels:c}=t,f=new Float32Array(i*s*this.numClasses);for(let h=0;h<i*s;h++)for(let p=0;p<this.numClasses;p++){let m=0;for(let g=0;g<Math.min(c,32);g++)m+=(l[h*c+g]||0)*(Math.random()*.2-.1);f[h*this.numClasses+p]=m}return{data:f,width:i,height:s,channels:this.numClasses}}}class $y{constructor(){this.backbone=new Ky,this.aspp=new Qy,this.decoder=new Jy(Object.keys(Qe).length)}segment(t){const i=this.backbone.extractFeatures(t),s=i[i.length-1],l=this.aspp.apply(s),c=this.decoder.decode(l,i[1]);return this.argmax(c)}argmax(t){const{width:i,height:s,data:l,channels:c}=t,f=new Uint8Array(i*s);for(let h=0;h<i*s;h++){let p=0,m=l[h*c];for(let g=1;g<c;g++){const _=l[h*c+g];_>m&&(m=_,p=g)}f[h]=p}return{data:f,width:i,height:s}}visualize(t){const{width:i,height:s,data:l}=t,c=new Uint8ClampedArray(i*s*4);for(let f=0;f<i*s;f++){const h=l[f],p=Ac[h]||[0,0,0];c[f*4]=p[0],c[f*4+1]=p[1],c[f*4+2]=p[2],c[f*4+3]=255}return{data:c,width:i,height:s}}}class tS{constructor(t,i,s){this.width=t,this.height=i,this.segmentation=new Uint8Array(s.data),this.history=[]}paint(t,i,s,l=5){this.history.push(new Uint8Array(this.segmentation));for(let c=-l;c<=l;c++)for(let f=-l;f<=l;f++){const h=t+f,p=i+c;h>=0&&h<this.width&&p>=0&&p<this.height&&Math.sqrt(f*f+c*c)<=l&&(this.segmentation[p*this.width+h]=s)}return{data:this.segmentation,width:this.width,height:this.height}}undo(){return this.history.length>0?(this.segmentation=this.history.pop(),{data:this.segmentation,width:this.width,height:this.height}):null}getSegmentation(){return{data:this.segmentation,width:this.width,height:this.height}}}function eS(r,t){const{width:i,height:s,data:l}=r,{data:c}=t;let f=0,h=0;for(let p=0;p<i*s;p++){const m=l[p]||0,g=c[p]||0;if(g>0&&!isNaN(m)&&!isNaN(g)){const _=m-g;f+=_*_,h++}}return h>0?Math.sqrt(f/h):0}function nS(r,t){const{width:i,height:s,data:l}=r,{data:c}=t;let f=0,h=0;for(let p=0;p<i*s;p++){const m=l[p]||0,g=c[p]||0;g>0&&!isNaN(m)&&!isNaN(g)&&(f+=Math.abs(m-g),h++)}return h>0?f/h:0}function ih(r,t,i=1.25){const{width:s,height:l,data:c}=r,{data:f}=t;let h=0,p=0;for(let m=0;m<s*l;m++){const g=c[m]||0,_=f[m]||0;_>0&&g>0&&!isNaN(g)&&!isNaN(_)&&(Math.max(g/_,_/g)<i&&h++,p++)}return p>0?h/p:0}function iS(r,t){return{delta1:ih(r,t,1.25),delta2:ih(r,t,1.25**2),delta3:ih(r,t,1.25**3)}}function aS(r,t,i){const{width:s,height:l}=r,c=w_(r),f=w_(t);let h=0,p=0;for(let m=0;m<s*l;m++){const g=c[m],_=f[m];_>.1&&(p++,Math.abs(g-_)<.2&&h++)}return p>0?h/p:0}function w_(r){const{width:t,height:i,data:s}=r,l=new Float32Array(t*i);for(let f=1;f<i-1;f++)for(let h=1;h<t-1;h++){const p=f*t+h,m=s[(f-1)*t+(h-1)]||0,g=s[(f-1)*t+h]||0,_=s[(f-1)*t+(h+1)]||0,x=s[f*t+(h-1)]||0,y=s[f*t+(h+1)]||0,b=s[(f+1)*t+(h-1)]||0,E=s[(f+1)*t+h]||0,S=s[(f+1)*t+(h+1)]||0,v=-m+_-2*x+2*y-b+S,N=-m-2*g-_+b+2*E+S;l[p]=Math.sqrt(v*v+N*N)}let c=0;for(let f=0;f<l.length;f++)c=Math.max(c,l[f]);if(c>0)for(let f=0;f<l.length;f++)l[f]/=c;return l}function sS(r,t,i){const{width:s,height:l,data:c}=r,{data:f}=t,{data:h}=i,p=new Uint8Array(s*l);for(let x=1;x<l-1;x++)for(let y=1;y<s-1;y++){const b=x*s+y,E=h[b];let S=!1;for(let v=-1;v<=1;v++){for(let N=-1;N<=1;N++){if(N===0&&v===0)continue;const U=(x+v)*s+(y+N);if(h[U]!==E){S=!0;break}}if(S)break}p[b]=S?1:0}let m=0,g=0;for(let x=0;x<s*l;x++)if(p[x]===1){const y=c[x]||0,b=f[x]||0;if(b>0&&!isNaN(y)&&!isNaN(b)){const E=y-b;m+=E*E,g++}}return{boundaryRMSE:g>0?Math.sqrt(m/g):0,boundaryCount:g}}function rS(r,t,i,s){const l=eS(r,t),c=nS(r,t),f=iS(r,t),h=aS(r,t),p=sS(r,t,s);return{rmse:l,mae:c,delta1:f.delta1,delta2:f.delta2,delta3:f.delta3,edgePreservation:h,boundaryRMSE:p.boundaryRMSE,boundaryCount:p.boundaryCount}}function oS(r,t){const{width:i,height:s}=t,c={NAIMA:45,Bicubic:2,"MSG-Net":25,DKN:35,FDSR:15,PENet:40}[r]||30,f=i*s/(256*192),h=Math.random()*.2-.1+1;return c*f*h}function lS(r){return 1e3/r}function cS(r){const t=r.map(l=>({name:l.name,rmse:l.metrics.rmse,fps:l.fps,inferenceTime:l.inferenceTime}));t.sort((l,c)=>l.rmse-c.rmse);const i=[];let s=0;for(const l of t)l.fps>=s&&(i.push(l),s=l.fps);return{points:t,frontier:i}}function D_(r="urban"){const t={urban:Ic,highway:dS,parking:pS,intersection:mS};return(t[r]||t.urban)()}function Ic(){const l=uS(1024,768),c=fS(1024,768),f=gS(c,256,192),h=hS(256,192);return{rgb:l,gtDepth:c,lowResDepth:f,semantic:h,metadata:{scene:"urban",timestamp:Date.now(),vehicleSpeed:25+Math.random()*10,location:{lat:37.7749,lon:-122.4194},sensorRig:"Delby Multi-Sensor v2.1"}}}function uS(r,t){const i=document.createElement("canvas");i.width=r,i.height=t;const s=i.getContext("2d"),l=s.createLinearGradient(0,0,0,t*.4);l.addColorStop(0,"#5090d3"),l.addColorStop(1,"#a8c8e1"),s.fillStyle=l,s.fillRect(0,0,r,t*.4);const c=8;for(let m=0;m<c;m++){const g=r/c,_=200+Math.random()*150,x=m*g,y=t*.4-_*.3;s.fillStyle=`hsl(${220+Math.random()*20}, 10%, ${30+Math.random()*20}%)`,s.fillRect(x,y,g-10,_),s.fillStyle="rgba(255, 230, 150, 0.6)";for(let b=0;b<_;b+=30)for(let E=0;E<g-20;E+=25)Math.random()>.3&&s.fillRect(x+E+5,y+b+5,15,20)}s.fillStyle="#404040",s.fillRect(0,t*.6,r,t*.4),s.strokeStyle="#ffffff",s.lineWidth=3,s.setLineDash([40,30]),s.beginPath(),s.moveTo(0,t*.7),s.lineTo(r,t*.7),s.stroke(),s.setLineDash([]);const f=3+Math.floor(Math.random()*3);for(let m=0;m<f;m++){const g=Math.random()*r,_=t*.65+Math.random()*t*.2,x=80+Math.random()*40,y=50+Math.random()*30;s.fillStyle=`hsl(${Math.random()*360}, 60%, 40%)`,s.fillRect(g,_,x,y),s.fillStyle="rgba(100, 150, 200, 0.5)",s.fillRect(g+x*.1,_+5,x*.35,y*.4),s.fillRect(g+x*.55,_+5,x*.35,y*.4),s.fillStyle="#000000",s.beginPath(),s.arc(g+x*.2,_+y,15,0,Math.PI*2),s.arc(g+x*.8,_+y,15,0,Math.PI*2),s.fill()}const h=2+Math.floor(Math.random()*2);for(let m=0;m<h;m++){const g=Math.random()*r,_=t*.65+Math.random()*t*.15;s.fillStyle=`hsl(${Math.random()*360}, 50%, 50%)`,s.beginPath(),s.arc(g,_,8,0,Math.PI*2),s.fill(),s.fillRect(g-6,_+8,12,25),s.fillRect(g-8,_+10,6,18),s.fillRect(g+2,_+10,6,18),s.fillRect(g-6,_+33,5,20),s.fillRect(g+1,_+33,5,20)}return{data:s.getImageData(0,0,r,t).data,width:r,height:t}}function fS(r,t){const i=new Float32Array(r*t);for(let f=0;f<t*.4;f++)for(let h=0;h<r;h++)i[f*r+h]=80+Math.random()*20;const s=8;for(let f=0;f<s;f++){const h=r/s,p=200+Math.random()*150,m=20+Math.random()*30;for(let g=t*.4-p*.3;g<t*.6;g++)for(let _=f*h;_<(f+1)*h-10;_++)_<r&&g>=0&&g<t&&(i[Math.floor(g)*r+Math.floor(_)]=m+Math.random()*2)}for(let f=t*.6;f<t;f++){const h=5+(f-t*.6)/(t*.4)*40;for(let p=0;p<r;p++)i[f*r+p]=h+Math.random()*.5}const l=3+Math.floor(Math.random()*3);for(let f=0;f<l;f++){const h=Math.floor(Math.random()*r),p=Math.floor(t*.65+Math.random()*t*.2),m=Math.floor(80+Math.random()*40),g=Math.floor(50+Math.random()*30),_=8+Math.random()*15;for(let x=p;x<Math.min(p+g,t);x++)for(let y=h;y<Math.min(h+m,r);y++)i[x*r+y]=_+Math.random()*.3}const c=2+Math.floor(Math.random()*2);for(let f=0;f<c;f++){const h=Math.floor(Math.random()*r),p=Math.floor(t*.65+Math.random()*t*.15),m=5+Math.random()*8;for(let g=p-10;g<p+50;g++)for(let _=h-10;_<h+10;_++)_>=0&&_<r&&g>=0&&g<t&&(i[g*r+_]=m)}return{data:i,width:r,height:t}}function hS(r,t){const i=new Uint8Array(r*t);for(let c=0;c<t*.3;c++)for(let f=0;f<r;f++)i[c*r+f]=Qe.SKY;for(let c=t*.3;c<t*.55;c++)for(let f=0;f<r;f++)i[c*r+f]=Qe.BUILDING;for(let c=t*.55;c<t;c++)for(let f=0;f<r;f++)i[c*r+f]=Qe.ROAD;const s=3;for(let c=0;c<s;c++){const f=Math.floor(Math.random()*r*.8),h=Math.floor(t*.6+Math.random()*t*.25),p=Math.floor(r*.08),m=Math.floor(t*.08);for(let g=h;g<Math.min(h+m,t);g++)for(let _=f;_<Math.min(f+p,r);_++)i[g*r+_]=Qe.VEHICLE}const l=2;for(let c=0;c<l;c++){const f=Math.floor(Math.random()*r),h=Math.floor(t*.65+Math.random()*t*.2),p=Math.floor(r*.02),m=Math.floor(t*.08);for(let g=h;g<Math.min(h+m,t);g++)for(let _=Math.max(0,f-p);_<Math.min(f+p,r);_++)i[g*r+_]=Qe.PEDESTRIAN}return{data:i,width:r,height:t}}function dS(){return Ic()}function pS(){return Ic()}function mS(){return Ic()}function gS(r,t,i){const{width:s,height:l,data:c}=r,f=new Float32Array(t*i),h=s/t,p=l/i;for(let m=0;m<i;m++)for(let g=0;g<t;g++){const _=Math.floor(g*h),x=Math.floor(m*p);let y=0,b=0;for(let E=0;E<Math.ceil(p);E++)for(let S=0;S<Math.ceil(h);S++){const v=Math.min(_+S,s-1),N=Math.min(x+E,l-1),U=c[N*s+v];U>0&&(y+=U,b++)}f[m*t+g]=b>0?y/b:0}for(let m=0;m<t*i;m++)Math.random()<.15&&(f[m]=0);return{data:f,width:t,height:i}}function ah(r,t=100){const{width:i,height:s,data:l}=r,c=new Uint8ClampedArray(i*s*4);for(let f=0;f<i*s;f++){const h=l[f];if(h>0){const p=Math.min(h/t,1),m=Math.floor(p*255),g=Math.floor((1-Math.abs(2*p-1))*255),_=Math.floor((1-p)*255);c[f*4]=m,c[f*4+1]=g,c[f*4+2]=_,c[f*4+3]=255}else c[f*4]=0,c[f*4+1]=0,c[f*4+2]=0,c[f*4+3]=255}return{data:c,width:i,height:s}}function _S({semanticGuidanceStrength:r,setSemanticGuidanceStrength:t,selectedBaselines:i,setSelectedBaselines:s,processing:l,onRunBenchmark:c}){const f=["Bicubic","MSG-Net","DKN","FDSR","PENet","NAIMA"],h=p=>{i.includes(p)?s(i.filter(m=>m!==p)):s([...i,p])};return O.jsx("div",{className:"control-panel",children:O.jsxs("div",{className:"card",children:[O.jsx("h3",{className:"card-title",children:"Control Panel"}),O.jsxs("div",{className:"control-section",children:[O.jsxs("div",{className:"control-group",children:[O.jsxs("label",{className:"label",children:["Semantic Guidance Strength: ",r.toFixed(2)]}),O.jsx("input",{type:"range",min:"0",max:"2",step:"0.1",value:r,onChange:p=>t(parseFloat(p.target.value)),className:"slider"}),O.jsxs("div",{className:"slider-labels",children:[O.jsx("span",{children:"No Guidance"}),O.jsx("span",{children:"Max Guidance"})]}),O.jsx("p",{className:"help-text",children:"Higher values increase semantic boundary preservation during upsampling"})]}),O.jsx("div",{className:"divider"}),O.jsxs("div",{className:"control-group",children:[O.jsx("label",{className:"label",children:"Select Models to Compare"}),O.jsx("div",{className:"model-selector",children:f.map(p=>O.jsxs("button",{className:`model-btn ${i.includes(p)?"active":""}`,onClick:()=>h(p),children:[p,p==="NAIMA"&&O.jsx("span",{className:"badge badge-success",children:"SOTA"})]},p))}),O.jsxs("p",{className:"help-text",children:[i.length," model",i.length!==1?"s":""," selected"]})]}),O.jsx("div",{className:"divider"}),O.jsx("div",{className:"control-group",children:O.jsx("button",{className:"btn btn-primary w-full",onClick:c,disabled:l||i.length===0,children:l?O.jsxs(O.Fragment,{children:[O.jsx("div",{className:"spinner",style:{width:16,height:16}}),"Processing..."]}):O.jsxs(O.Fragment,{children:[O.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",children:O.jsx("polygon",{points:"5 3 19 12 5 21 5 3",strokeWidth:"2"})}),"Run Benchmark"]})})}),O.jsxs("div",{className:"info-box",children:[O.jsx("div",{className:"info-icon",children:"ℹ️"}),O.jsxs("div",{className:"info-text",children:[O.jsx("strong",{children:"Hardware Constraints:"})," Target inference time ","<","50ms on Nvidia Jetson Orin for real-time autonomous vehicle deployment"]})]})]})]})})}function vS({results:r}){var l,c;if(r.length===0)return O.jsx("div",{className:"metrics-panel",children:O.jsxs("div",{className:"card",children:[O.jsx("h3",{className:"card-title",children:"Performance Metrics"}),O.jsx("div",{className:"empty-state",children:O.jsx("p",{children:"Run benchmark to see metrics..."})})]})});const t=Math.min(...r.map(f=>f.metrics.rmse)),i=Math.max(...r.map(f=>f.metrics.delta1)),s=Math.max(...r.map(f=>f.fps));return O.jsx("div",{className:"metrics-panel",children:O.jsxs("div",{className:"card",children:[O.jsx("h3",{className:"card-title",children:"Performance Metrics"}),O.jsx("div",{className:"metrics-table-wrapper",children:O.jsxs("table",{className:"metrics-table",children:[O.jsx("thead",{children:O.jsxs("tr",{children:[O.jsx("th",{children:"Model"}),O.jsxs("th",{children:["RMSE",O.jsx("span",{className:"tooltip","data-tooltip":"Root Mean Square Error - lower is better",children:"ⓘ"})]}),O.jsxs("th",{children:["MAE",O.jsx("span",{className:"tooltip","data-tooltip":"Mean Absolute Error",children:"ⓘ"})]}),O.jsxs("th",{children:["δ₁",O.jsx("span",{className:"tooltip","data-tooltip":"Accuracy within 1.25x threshold",children:"ⓘ"})]}),O.jsxs("th",{children:["Edge Pres.",O.jsx("span",{className:"tooltip","data-tooltip":"Edge Preservation Score",children:"ⓘ"})]}),O.jsxs("th",{children:["Boundary RMSE",O.jsx("span",{className:"tooltip","data-tooltip":"RMSE at semantic boundaries",children:"ⓘ"})]}),O.jsxs("th",{children:["Inference Time",O.jsx("span",{className:"tooltip","data-tooltip":"Time per frame on Jetson Orin",children:"ⓘ"})]}),O.jsxs("th",{children:["FPS",O.jsx("span",{className:"tooltip","data-tooltip":"Frames per second",children:"ⓘ"})]})]})}),O.jsx("tbody",{children:r.map(f=>O.jsxs("tr",{children:[O.jsxs("td",{className:"model-name",children:[f.name,f.name==="NAIMA"&&O.jsx("span",{className:"badge badge-success",children:"SOTA"})]}),O.jsx("td",{className:f.metrics.rmse===t?"best-metric":"",children:f.metrics.rmse.toFixed(3)}),O.jsx("td",{children:f.metrics.mae.toFixed(3)}),O.jsxs("td",{className:f.metrics.delta1===i?"best-metric":"",children:[(f.metrics.delta1*100).toFixed(1),"%"]}),O.jsxs("td",{children:[(f.metrics.edgePreservation*100).toFixed(1),"%"]}),O.jsx("td",{children:f.metrics.boundaryRMSE.toFixed(3)}),O.jsxs("td",{children:[f.inferenceTime.toFixed(1)," ms"]}),O.jsx("td",{className:f.fps===s?"best-metric":"",children:f.fps.toFixed(1)})]},f.name))})]})}),O.jsxs("div",{className:"metrics-summary",children:[O.jsxs("div",{className:"summary-card",children:[O.jsx("div",{className:"summary-icon",children:"🎯"}),O.jsxs("div",{className:"summary-content",children:[O.jsx("div",{className:"summary-label",children:"Best Accuracy"}),O.jsx("div",{className:"summary-value",children:((l=r.find(f=>f.metrics.rmse===t))==null?void 0:l.name)||"-"}),O.jsxs("div",{className:"summary-detail",children:["RMSE: ",t.toFixed(3)]})]})]}),O.jsxs("div",{className:"summary-card",children:[O.jsx("div",{className:"summary-icon",children:"⚡"}),O.jsxs("div",{className:"summary-content",children:[O.jsx("div",{className:"summary-label",children:"Fastest"}),O.jsx("div",{className:"summary-value",children:((c=r.find(f=>f.fps===s))==null?void 0:c.name)||"-"}),O.jsxs("div",{className:"summary-detail",children:[s.toFixed(1)," FPS"]})]})]}),O.jsxs("div",{className:"summary-card",children:[O.jsx("div",{className:"summary-icon",children:"🏆"}),O.jsxs("div",{className:"summary-content",children:[O.jsx("div",{className:"summary-label",children:"Best Balanced"}),O.jsx("div",{className:"summary-value",children:r.map(p=>({name:p.name,score:(1-p.metrics.rmse/Math.max(...r.map(m=>m.metrics.rmse)))*(p.fps/s)})).reduce((p,m)=>p.score>m.score?p:m).name}),O.jsx("div",{className:"summary-detail",children:"Accuracy × Speed"})]})]})]})]})})}function xS({results:r}){const t=pe.useRef(null);pe.useEffect(()=>{r.length>0&&i()},[r]);const i=()=>{const s=t.current;if(!s)return;const l=s.getContext("2d"),c=s.width,f=s.height;l.clearRect(0,0,c,f);const{points:h,frontier:p}=cS(r),m=h.map(T=>T.rmse),g=h.map(T=>T.fps),_=Math.min(...m)*.9,x=Math.max(...m)*1.1,y=0,b=Math.max(...g)*1.1,E={top:40,right:40,bottom:60,left:70},S=c-E.left-E.right,v=f-E.top-E.bottom,N=T=>E.left+(T-y)/(b-y)*S,U=T=>f-E.bottom-(T-_)/(x-_)*v;l.strokeStyle="rgba(255, 255, 255, 0.05)",l.lineWidth=1;for(let T=0;T<=5;T++){const I=E.top+v/5*T;l.beginPath(),l.moveTo(E.left,I),l.lineTo(c-E.right,I),l.stroke();const P=E.left+S/5*T;l.beginPath(),l.moveTo(P,E.top),l.lineTo(P,f-E.bottom),l.stroke()}l.strokeStyle="rgba(255, 255, 255, 0.3)",l.lineWidth=2,l.beginPath(),l.moveTo(E.left,E.top),l.lineTo(E.left,f-E.bottom),l.lineTo(c-E.right,f-E.bottom),l.stroke(),l.fillStyle="#9ca3af",l.font="12px sans-serif",l.textAlign="center",l.fillText("FPS (Frames Per Second)",c/2,f-20),l.save(),l.translate(20,f/2),l.rotate(-Math.PI/2),l.fillText("RMSE (Lower is Better)",0,0),l.restore(),l.font="10px sans-serif";for(let T=0;T<=5;T++){const I=y+(b-y)*(T/5),P=N(I);l.fillText(I.toFixed(0),P,f-E.bottom+20)}l.textAlign="right";for(let T=0;T<=5;T++){const I=_+(x-_)*(T/5),P=U(I);l.fillText(I.toFixed(2),E.left-10,P+4)}p.length>1&&(l.strokeStyle="#00ffff",l.lineWidth=2,l.setLineDash([5,5]),l.beginPath(),[...p].sort((I,P)=>I.fps-P.fps).forEach((I,P)=>{const L=N(I.fps),V=U(I.rmse);P===0?l.moveTo(L,V):l.lineTo(L,V)}),l.stroke(),l.setLineDash([])),h.forEach(T=>{const I=N(T.fps),P=U(T.rmse),L=p.some(V=>V.name===T.name);l.beginPath(),l.arc(I,P,L?8:6,0,Math.PI*2),l.fillStyle=L?"#00a8ff":"rgba(255, 255, 255, 0.5)",l.fill(),L&&(l.strokeStyle="#00ffff",l.lineWidth=2,l.stroke()),l.fillStyle="white",l.font="bold 11px sans-serif",l.textAlign="center",l.fillText(T.name,I,P-15)}),l.fillStyle="#00ffff",l.font="bold 14px sans-serif",l.textAlign="center",l.fillText("RMSE vs FPS Trade-off (Pareto Frontier)",c/2,25),l.font="11px sans-serif",l.textAlign="left",l.fillStyle="#00a8ff",l.beginPath(),l.arc(c-140,35,6,0,Math.PI*2),l.fill(),l.fillStyle="white",l.fillText("Pareto Optimal",c-125,40),l.fillStyle="rgba(255, 255, 255, 0.5)",l.beginPath(),l.arc(c-140,55,6,0,Math.PI*2),l.fill(),l.fillStyle="white",l.fillText("Sub-optimal",c-125,60)};return O.jsxs("div",{className:"pareto-chart",children:[O.jsx("canvas",{ref:t,width:800,height:500,style:{width:"100%",height:"auto"}}),O.jsxs("div",{className:"pareto-info",children:[O.jsx("div",{className:"info-icon",children:"💡"}),O.jsxs("div",{className:"info-text",children:[O.jsx("strong",{children:"Pareto Frontier:"})," Models on the frontier represent optimal trade-offs between accuracy (RMSE) and speed (FPS). Points below the line are sub-optimal. NAIMA typically achieves best accuracy while maintaining real-time performance."]})]})]})}function yS({segmentation:r,painter:t,onUpdate:i,show:s,onToggle:l}){const c=pe.useRef(null),[f,h]=pe.useState(Qe.ROAD),[p,m]=pe.useState(5),[g,_]=pe.useState(!1);pe.useEffect(()=>{r&&x()},[r]);const x=()=>{const T=c.current;if(!T||!r)return;const I=T.getContext("2d");T.width=r.width,T.height=r.height;const P=y(r),L=new ImageData(P,r.width,r.height);I.putImageData(L,0,0)},y=T=>{const{width:I,height:P,data:L}=T,V=new Uint8ClampedArray(I*P*4);for(let w=0;w<I*P;w++){const C=L[w],G=Ac[C]||[0,0,0];V[w*4]=G[0],V[w*4+1]=G[1],V[w*4+2]=G[2],V[w*4+3]=255}return V},b=T=>{!s||!t||(_(!0),v(T))},E=T=>{!g||!s||!t||v(T)},S=()=>{_(!1)},v=T=>{const I=c.current;if(!I||!t)return;const P=I.getBoundingClientRect(),L=I.width/P.width,V=I.height/P.height,w=Math.floor((T.clientX-P.left)*L),C=Math.floor((T.clientY-P.top)*V),G=t.paint(w,C,f,p);x(),i(G)},N=()=>{if(!t)return;const T=t.undo();T&&(x(),i(T))},U=Object.entries(Qe).filter(([T])=>T!=="UNKNOWN");return s?O.jsxs("div",{className:"semantic-paint-tool active",children:[O.jsx("canvas",{ref:c,onMouseDown:b,onMouseMove:E,onMouseUp:S,onMouseLeave:S,style:{cursor:"crosshair"}}),O.jsxs("div",{className:"paint-controls",children:[O.jsx("div",{className:"control-row",children:O.jsxs("div",{className:"class-selector",children:[O.jsx("label",{className:"label",children:"Paint Class:"}),O.jsx("div",{className:"class-buttons",children:U.map(([T,I])=>O.jsxs("button",{className:`class-btn ${f===I?"active":""}`,onClick:()=>h(I),style:{borderColor:f===I?`rgb(${Ac[I].join(",")})`:"rgba(255,255,255,0.1)"},children:[O.jsx("div",{className:"class-color",style:{background:`rgb(${Ac[I].join(",")})`}}),Zy[I]]},I))})]})}),O.jsxs("div",{className:"control-row",children:[O.jsxs("label",{className:"label",children:["Brush Size: ",p,"px"]}),O.jsx("input",{type:"range",min:"1",max:"15",value:p,onChange:T=>m(parseInt(T.target.value)),className:"slider"})]}),O.jsxs("div",{className:"control-row",children:[O.jsx("button",{className:"btn btn-secondary btn-small",onClick:N,children:"↶ Undo"}),O.jsx("button",{className:"btn btn-secondary btn-small",onClick:l,children:"Done Editing"})]}),O.jsxs("div",{className:"gesture-hint",children:[O.jsx("div",{className:"hint-icon",children:"✋"}),O.jsxs("div",{className:"hint-text",children:[O.jsx("strong",{children:"Smart Glove Gesture:"})," Pinch with thumb + index to segment region in real-time"]})]})]})]}):O.jsx("div",{className:"semantic-paint-tool",children:O.jsx("canvas",{ref:c})})}function SS({sensorData:r}){const[t,i]=pe.useState(1),[s,l]=pe.useState(["Bicubic","MSG-Net","NAIMA"]),[c,f]=pe.useState(!1),[h,p]=pe.useState([]),[m,g]=pe.useState(null),[_,x]=pe.useState(null),[y,b]=pe.useState(!1),E={rgb:pe.useRef(null),lowRes:pe.useRef(null),gtDepth:pe.useRef(null),semantic:pe.useRef(null)},S=pe.useRef({});pe.useEffect(()=>{if(r){const P=new $y().segment(r.rgb);g(P);const L=new tS(P.width,P.height,P);x(L),v(),N()}},[r]),pe.useEffect(()=>{m&&t!==null&&N()},[t,s,m]);const v=()=>{const I=E.rgb.current;if(I){const V=I.getContext("2d");I.width=r.rgb.width,I.height=r.rgb.height;const w=new ImageData(new Uint8ClampedArray(r.rgb.data),r.rgb.width,r.rgb.height);V.putImageData(w,0,0)}const P=E.lowRes.current;if(P){const V=P.getContext("2d");P.width=r.lowResDepth.width,P.height=r.lowResDepth.height;const w=ah(r.lowResDepth,50),C=new ImageData(w.data,w.width,w.height);V.putImageData(C,0,0)}const L=E.gtDepth.current;if(L){const V=L.getContext("2d");L.width=r.gtDepth.width,L.height=r.gtDepth.height;const w=ah(r.gtDepth,50),C=new ImageData(w.data,w.width,w.height);V.putImageData(C,0,0)}},N=async()=>{if(!r||!m)return;f(!0),await new Promise(L=>setTimeout(L,100));const I={Bicubic:new Xy(4),"MSG-Net":new jy(4),DKN:new Wy(4),FDSR:new qy(4),PENet:new Yy(4),NAIMA:new ky},P=[];for(const L of s){const V=I[L];if(!V)continue;performance.now();let w;L==="NAIMA"?w=V.process(r.lowResDepth,r.rgb,m,t):L==="Bicubic"?w=V.upsample(r.lowResDepth):w=V.upsample(r.lowResDepth,r.rgb),performance.now();const G=oS(L,{width:r.lowResDepth.width,height:r.lowResDepth.height}),ot=rS(w,r.gtDepth,r.rgb,m),at=lS(G);P.push({name:L,upsampled:w,metrics:ot,inferenceTime:G,fps:at,attentionMap:w.attentionMap}),U(L,w)}p(P),f(!1)},U=(I,P)=>{const L=S.current[I];if(L){const V=L.getContext("2d");L.width=P.width,L.height=P.height;const w=ah(P,50),C=new ImageData(w.data,w.width,w.height);V.putImageData(C,0,0)}},T=I=>{g(I)};return O.jsxs("div",{className:"benchmark-view",children:[O.jsxs("div",{className:"benchmark-header",children:[O.jsx("h2",{children:"Live RGB→Depth Super-Resolution Benchmark"}),O.jsx("p",{children:"Semantic-aware 4x upsampling with real-time boundary surgery on Delby fleet sensor data"})]}),O.jsxs("div",{className:"benchmark-grid",children:[O.jsx("div",{className:"input-section",children:O.jsxs("div",{className:"card",children:[O.jsx("h3",{className:"card-title",children:"Input Data"}),O.jsxs("div",{className:"input-grid",children:[O.jsxs("div",{className:"input-item",children:[O.jsx("div",{className:"label",children:"RGB Camera (1024×768)"}),O.jsx("div",{className:"canvas-container",children:O.jsx("canvas",{ref:E.rgb})}),O.jsx("div",{className:"caption",children:"Multi-sensor rig @ 30 FPS"})]}),O.jsxs("div",{className:"input-item",children:[O.jsx("div",{className:"label",children:"Low-Res LiDAR Depth (256×192)"}),O.jsx("div",{className:"canvas-container",children:O.jsx("canvas",{ref:E.lowRes})}),O.jsx("div",{className:"caption",children:"Sparse depth measurements"})]}),O.jsxs("div",{className:"input-item",children:[O.jsx("div",{className:"label",children:"Ground Truth Depth (1024×768)"}),O.jsx("div",{className:"canvas-container",children:O.jsx("canvas",{ref:E.gtDepth})}),O.jsx("div",{className:"caption",children:"High-res LiDAR reference"})]}),O.jsxs("div",{className:"input-item",children:[O.jsx("div",{className:"label",children:"Semantic Segmentation"}),O.jsx("div",{className:"canvas-container",children:O.jsx(yS,{segmentation:m,painter:_,onUpdate:T,show:y,onToggle:()=>b(!y)})}),O.jsx("div",{className:"caption",children:O.jsxs("button",{className:"btn btn-small btn-secondary",onClick:()=>b(!y),children:[y?"Hide":"Edit"," Boundaries"]})})]})]})]})}),O.jsx(_S,{semanticGuidanceStrength:t,setSemanticGuidanceStrength:i,selectedBaselines:s,setSelectedBaselines:l,processing:c,onRunBenchmark:N}),O.jsx("div",{className:"results-section",children:O.jsxs("div",{className:"card",children:[O.jsxs("h3",{className:"card-title",children:["Upsampled Results (4x)",c&&O.jsx("span",{className:"spinner",style:{width:20,height:20,marginLeft:12}})]}),O.jsx("div",{className:"results-grid",children:s.map(I=>O.jsxs("div",{className:"result-item",children:[O.jsxs("div",{className:"result-header",children:[O.jsx("span",{className:"label",children:I}),h.find(P=>P.name===I)&&O.jsxs("span",{className:"badge badge-info",children:[h.find(P=>P.name===I).fps.toFixed(1)," FPS"]})]}),O.jsx("div",{className:"canvas-container",children:O.jsx("canvas",{ref:P=>{P&&(S.current[I]=P)}})})]},I))})]})}),O.jsx(vS,{results:h}),h.length>0&&O.jsx("div",{className:"pareto-section",children:O.jsxs("div",{className:"card",children:[O.jsx("h3",{className:"card-title",children:"Pareto Frontier: RMSE vs FPS"}),O.jsx(xS,{results:h})]})})]})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ad="170",Er={ROTATE:0,DOLLY:1,PAN:2},Sr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},MS=0,U_=1,ES=2,G0=1,bS=2,aa=3,qa=0,kn=1,sa=2,ja=0,br=1,N_=2,L_=3,O_=4,TS=5,ys=100,AS=101,RS=102,CS=103,wS=104,DS=200,US=201,NS=202,LS=203,Bh=204,Ih=205,OS=206,PS=207,zS=208,BS=209,IS=210,FS=211,HS=212,GS=213,VS=214,Fh=0,Hh=1,Gh=2,Rr=3,Vh=4,kh=5,Xh=6,jh=7,V0=0,kS=1,XS=2,Wa=0,jS=1,WS=2,qS=3,YS=4,ZS=5,KS=6,QS=7,k0=300,Cr=301,wr=302,Wh=303,qh=304,Fc=306,Yh=1e3,Ms=1001,Zh=1002,Ti=1003,JS=1004,$l=1005,Ni=1006,sh=1007,Es=1008,ua=1009,X0=1010,j0=1011,Io=1012,Rd=1013,bs=1014,ra=1015,Fo=1016,Cd=1017,wd=1018,Dr=1020,W0=35902,q0=1021,Y0=1022,bi=1023,Z0=1024,K0=1025,Tr=1026,Ur=1027,Q0=1028,Dd=1029,J0=1030,Ud=1031,Nd=1033,Rc=33776,Cc=33777,wc=33778,Dc=33779,Kh=35840,Qh=35841,Jh=35842,$h=35843,td=36196,ed=37492,nd=37496,id=37808,ad=37809,sd=37810,rd=37811,od=37812,ld=37813,cd=37814,ud=37815,fd=37816,hd=37817,dd=37818,pd=37819,md=37820,gd=37821,Uc=36492,_d=36494,vd=36495,$0=36283,xd=36284,yd=36285,Sd=36286,$S=3200,tM=3201,eM=0,nM=1,Xa="",fi="srgb",Lr="srgb-linear",Hc="linear",Fe="srgb",or=7680,P_=519,iM=512,aM=513,sM=514,tv=515,rM=516,oM=517,lM=518,cM=519,z_=35044,B_="300 es",oa=2e3,Oc=2001;class Rs{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;const l=this._listeners[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const s=this._listeners[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let c=0,f=l.length;c<f;c++)l[c].call(this,t);t.target=null}}}const Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nc=Math.PI/180,Md=180/Math.PI;function Ho(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Cn[r&255]+Cn[r>>8&255]+Cn[r>>16&255]+Cn[r>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[i&63|128]+Cn[i>>8&255]+"-"+Cn[i>>16&255]+Cn[i>>24&255]+Cn[s&255]+Cn[s>>8&255]+Cn[s>>16&255]+Cn[s>>24&255]).toLowerCase()}function Nn(r,t,i){return Math.max(t,Math.min(i,r))}function uM(r,t){return(r%t+t)%t}function rh(r,t,i){return(1-i)*r+i*t}function Do(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Gn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const fM={DEG2RAD:Nc};class ce{constructor(t=0,i=0){ce.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Nn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-t.x,f=this.y-t.y;return this.x=c*s-f*l+t.x,this.y=c*l+f*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class oe{constructor(t,i,s,l,c,f,h,p,m){oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,f,h,p,m)}set(t,i,s,l,c,f,h,p,m){const g=this.elements;return g[0]=t,g[1]=l,g[2]=h,g[3]=i,g[4]=c,g[5]=p,g[6]=s,g[7]=f,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,f=s[0],h=s[3],p=s[6],m=s[1],g=s[4],_=s[7],x=s[2],y=s[5],b=s[8],E=l[0],S=l[3],v=l[6],N=l[1],U=l[4],T=l[7],I=l[2],P=l[5],L=l[8];return c[0]=f*E+h*N+p*I,c[3]=f*S+h*U+p*P,c[6]=f*v+h*T+p*L,c[1]=m*E+g*N+_*I,c[4]=m*S+g*U+_*P,c[7]=m*v+g*T+_*L,c[2]=x*E+y*N+b*I,c[5]=x*S+y*U+b*P,c[8]=x*v+y*T+b*L,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],f=t[4],h=t[5],p=t[6],m=t[7],g=t[8];return i*f*g-i*h*m-s*c*g+s*h*p+l*c*m-l*f*p}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],f=t[4],h=t[5],p=t[6],m=t[7],g=t[8],_=g*f-h*m,x=h*p-g*c,y=m*c-f*p,b=i*_+s*x+l*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/b;return t[0]=_*E,t[1]=(l*m-g*s)*E,t[2]=(h*s-l*f)*E,t[3]=x*E,t[4]=(g*i-l*p)*E,t[5]=(l*c-h*i)*E,t[6]=y*E,t[7]=(s*p-m*i)*E,t[8]=(f*i-s*c)*E,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,c,f,h){const p=Math.cos(c),m=Math.sin(c);return this.set(s*p,s*m,-s*(p*f+m*h)+f+t,-l*m,l*p,-l*(-m*f+p*h)+h+i,0,0,1),this}scale(t,i){return this.premultiply(oh.makeScale(t,i)),this}rotate(t){return this.premultiply(oh.makeRotation(-t)),this}translate(t,i){return this.premultiply(oh.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const oh=new oe;function ev(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Pc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function hM(){const r=Pc("canvas");return r.style.display="block",r}const I_={};function zo(r){r in I_||(I_[r]=!0,console.warn(r))}function dM(r,t,i){return new Promise(function(s,l){function c(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}function pM(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function mM(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const be={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(r,t,i){return this.enabled===!1||t===i||!t||!i||(this.spaces[t].transfer===Fe&&(r.r=ca(r.r),r.g=ca(r.g),r.b=ca(r.b)),this.spaces[t].primaries!==this.spaces[i].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===Fe&&(r.r=Ar(r.r),r.g=Ar(r.g),r.b=Ar(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Xa?Hc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,i){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function ca(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ar(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const F_=[.64,.33,.3,.6,.15,.06],H_=[.2126,.7152,.0722],G_=[.3127,.329],V_=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),k_=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);be.define({[Lr]:{primaries:F_,whitePoint:G_,transfer:Hc,toXYZ:V_,fromXYZ:k_,luminanceCoefficients:H_,workingColorSpaceConfig:{unpackColorSpace:fi},outputColorSpaceConfig:{drawingBufferColorSpace:fi}},[fi]:{primaries:F_,whitePoint:G_,transfer:Fe,toXYZ:V_,fromXYZ:k_,luminanceCoefficients:H_,outputColorSpaceConfig:{drawingBufferColorSpace:fi}}});let lr;class gM{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{lr===void 0&&(lr=Pc("canvas")),lr.width=t.width,lr.height=t.height;const s=lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=lr}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Pc("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),c=l.data;for(let f=0;f<c.length;f++)c[f]=ca(c[f]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(ca(i[s]/255)*255):i[s]=ca(i[s]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let _M=0;class nv{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_M++}),this.uuid=Ho(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let f=0,h=l.length;f<h;f++)l[f].isDataTexture?c.push(lh(l[f].image)):c.push(lh(l[f]))}else c=lh(l);s.url=c}return i||(t.images[this.uuid]=s),s}}function lh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?gM.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vM=0;class Xn extends Rs{constructor(t=Xn.DEFAULT_IMAGE,i=Xn.DEFAULT_MAPPING,s=Ms,l=Ms,c=Ni,f=Es,h=bi,p=ua,m=Xn.DEFAULT_ANISOTROPY,g=Xa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vM++}),this.uuid=Ho(),this.name="",this.source=new nv(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=f,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=p,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==k0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yh:t.x=t.x-Math.floor(t.x);break;case Ms:t.x=t.x<0?0:1;break;case Zh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yh:t.y=t.y-Math.floor(t.y);break;case Ms:t.y=t.y<0?0:1;break;case Zh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=k0;Xn.DEFAULT_ANISOTROPY=1;class Je{constructor(t=0,i=0,s=0,l=1){Je.prototype.isVector4=!0,this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=this.w,f=t.elements;return this.x=f[0]*i+f[4]*s+f[8]*l+f[12]*c,this.y=f[1]*i+f[5]*s+f[9]*l+f[13]*c,this.z=f[2]*i+f[6]*s+f[10]*l+f[14]*c,this.w=f[3]*i+f[7]*s+f[11]*l+f[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,c;const p=t.elements,m=p[0],g=p[4],_=p[8],x=p[1],y=p[5],b=p[9],E=p[2],S=p[6],v=p[10];if(Math.abs(g-x)<.01&&Math.abs(_-E)<.01&&Math.abs(b-S)<.01){if(Math.abs(g+x)<.1&&Math.abs(_+E)<.1&&Math.abs(b+S)<.1&&Math.abs(m+y+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const U=(m+1)/2,T=(y+1)/2,I=(v+1)/2,P=(g+x)/4,L=(_+E)/4,V=(b+S)/4;return U>T&&U>I?U<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(U),l=P/s,c=L/s):T>I?T<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(T),s=P/l,c=V/l):I<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(I),s=L/c,l=V/c),this.set(s,l,c,i),this}let N=Math.sqrt((S-b)*(S-b)+(_-E)*(_-E)+(x-g)*(x-g));return Math.abs(N)<.001&&(N=1),this.x=(S-b)/N,this.y=(_-E)/N,this.z=(x-g)/N,this.w=Math.acos((m+y+v-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xM extends Rs{constructor(t=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new Je(0,0,t,i),this.scissorTest=!1,this.viewport=new Je(0,0,t,i);const l={width:t,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const c=new Xn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);c.flipY=!1,c.generateMipmaps=s.generateMipmaps,c.internalFormat=s.internalFormat,this.textures=[];const f=s.count;for(let h=0;h<f;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,l=t.textures.length;s<l;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const i=Object.assign({},t.texture.image);return this.texture.source=new nv(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ts extends xM{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class iv extends Xn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class yM extends Xn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class As{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,c,f,h){let p=s[l+0],m=s[l+1],g=s[l+2],_=s[l+3];const x=c[f+0],y=c[f+1],b=c[f+2],E=c[f+3];if(h===0){t[i+0]=p,t[i+1]=m,t[i+2]=g,t[i+3]=_;return}if(h===1){t[i+0]=x,t[i+1]=y,t[i+2]=b,t[i+3]=E;return}if(_!==E||p!==x||m!==y||g!==b){let S=1-h;const v=p*x+m*y+g*b+_*E,N=v>=0?1:-1,U=1-v*v;if(U>Number.EPSILON){const I=Math.sqrt(U),P=Math.atan2(I,v*N);S=Math.sin(S*P)/I,h=Math.sin(h*P)/I}const T=h*N;if(p=p*S+x*T,m=m*S+y*T,g=g*S+b*T,_=_*S+E*T,S===1-h){const I=1/Math.sqrt(p*p+m*m+g*g+_*_);p*=I,m*=I,g*=I,_*=I}}t[i]=p,t[i+1]=m,t[i+2]=g,t[i+3]=_}static multiplyQuaternionsFlat(t,i,s,l,c,f){const h=s[l],p=s[l+1],m=s[l+2],g=s[l+3],_=c[f],x=c[f+1],y=c[f+2],b=c[f+3];return t[i]=h*b+g*_+p*y-m*x,t[i+1]=p*b+g*x+m*_-h*y,t[i+2]=m*b+g*y+h*x-p*_,t[i+3]=g*b-h*_-p*x-m*y,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,c=t._z,f=t._order,h=Math.cos,p=Math.sin,m=h(s/2),g=h(l/2),_=h(c/2),x=p(s/2),y=p(l/2),b=p(c/2);switch(f){case"XYZ":this._x=x*g*_+m*y*b,this._y=m*y*_-x*g*b,this._z=m*g*b+x*y*_,this._w=m*g*_-x*y*b;break;case"YXZ":this._x=x*g*_+m*y*b,this._y=m*y*_-x*g*b,this._z=m*g*b-x*y*_,this._w=m*g*_+x*y*b;break;case"ZXY":this._x=x*g*_-m*y*b,this._y=m*y*_+x*g*b,this._z=m*g*b+x*y*_,this._w=m*g*_-x*y*b;break;case"ZYX":this._x=x*g*_-m*y*b,this._y=m*y*_+x*g*b,this._z=m*g*b-x*y*_,this._w=m*g*_+x*y*b;break;case"YZX":this._x=x*g*_+m*y*b,this._y=m*y*_+x*g*b,this._z=m*g*b-x*y*_,this._w=m*g*_-x*y*b;break;case"XZY":this._x=x*g*_-m*y*b,this._y=m*y*_-x*g*b,this._z=m*g*b+x*y*_,this._w=m*g*_+x*y*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],c=i[8],f=i[1],h=i[5],p=i[9],m=i[2],g=i[6],_=i[10],x=s+h+_;if(x>0){const y=.5/Math.sqrt(x+1);this._w=.25/y,this._x=(g-p)*y,this._y=(c-m)*y,this._z=(f-l)*y}else if(s>h&&s>_){const y=2*Math.sqrt(1+s-h-_);this._w=(g-p)/y,this._x=.25*y,this._y=(l+f)/y,this._z=(c+m)/y}else if(h>_){const y=2*Math.sqrt(1+h-s-_);this._w=(c-m)/y,this._x=(l+f)/y,this._y=.25*y,this._z=(p+g)/y}else{const y=2*Math.sqrt(1+_-s-h);this._w=(f-l)/y,this._x=(c+m)/y,this._y=(p+g)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Nn(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,c=t._z,f=t._w,h=i._x,p=i._y,m=i._z,g=i._w;return this._x=s*g+f*h+l*m-c*p,this._y=l*g+f*p+c*h-s*m,this._z=c*g+f*m+s*p-l*h,this._w=f*g-s*h-l*p-c*m,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const s=this._x,l=this._y,c=this._z,f=this._w;let h=f*t._w+s*t._x+l*t._y+c*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=f,this._x=s,this._y=l,this._z=c,this;const p=1-h*h;if(p<=Number.EPSILON){const y=1-i;return this._w=y*f+i*this._w,this._x=y*s+i*this._x,this._y=y*l+i*this._y,this._z=y*c+i*this._z,this.normalize(),this}const m=Math.sqrt(p),g=Math.atan2(m,h),_=Math.sin((1-i)*g)/m,x=Math.sin(i*g)/m;return this._w=f*_+this._w*x,this._x=s*_+this._x*x,this._y=l*_+this._y*x,this._z=c*_+this._z*x,this._onChangeCallback(),this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class tt{constructor(t=0,i=0,s=0){tt.prototype.isVector3=!0,this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(X_.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(X_.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=t.elements,f=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*f,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*f,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*f,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,c=t.x,f=t.y,h=t.z,p=t.w,m=2*(f*l-h*s),g=2*(h*i-c*l),_=2*(c*s-f*i);return this.x=i+p*m+f*_-h*g,this.y=s+p*g+h*m-c*_,this.z=l+p*_+c*g-f*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,c=t.z,f=i.x,h=i.y,p=i.z;return this.x=l*p-c*h,this.y=c*f-s*p,this.z=s*h-l*f,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return ch.copy(this).projectOnVector(t),this.sub(ch)}reflect(t){return this.sub(ch.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Nn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ch=new tt,X_=new As;class Go{constructor(t=new tt(1/0,1/0,1/0),i=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(yi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(yi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=yi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let f=0,h=c.count;f<h;f++)t.isMesh===!0?t.getVertexPosition(f,yi):yi.fromBufferAttribute(c,f),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tc.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),tc.copy(s.boundingBox)),tc.applyMatrix4(t.matrixWorld),this.union(tc)}const l=t.children;for(let c=0,f=l.length;c<f;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Uo),ec.subVectors(this.max,Uo),cr.subVectors(t.a,Uo),ur.subVectors(t.b,Uo),fr.subVectors(t.c,Uo),Ba.subVectors(ur,cr),Ia.subVectors(fr,ur),ds.subVectors(cr,fr);let i=[0,-Ba.z,Ba.y,0,-Ia.z,Ia.y,0,-ds.z,ds.y,Ba.z,0,-Ba.x,Ia.z,0,-Ia.x,ds.z,0,-ds.x,-Ba.y,Ba.x,0,-Ia.y,Ia.x,0,-ds.y,ds.x,0];return!uh(i,cr,ur,fr,ec)||(i=[1,0,0,0,1,0,0,0,1],!uh(i,cr,ur,fr,ec))?!1:(nc.crossVectors(Ba,Ia),i=[nc.x,nc.y,nc.z],uh(i,cr,ur,fr,ec))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const $i=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],yi=new tt,tc=new Go,cr=new tt,ur=new tt,fr=new tt,Ba=new tt,Ia=new tt,ds=new tt,Uo=new tt,ec=new tt,nc=new tt,ps=new tt;function uh(r,t,i,s,l){for(let c=0,f=r.length-3;c<=f;c+=3){ps.fromArray(r,c);const h=l.x*Math.abs(ps.x)+l.y*Math.abs(ps.y)+l.z*Math.abs(ps.z),p=t.dot(ps),m=i.dot(ps),g=s.dot(ps);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>h)return!1}return!0}const SM=new Go,No=new tt,fh=new tt;class Vo{constructor(t=new tt,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):SM.setFromPoints(t).getCenter(s);let l=0;for(let c=0,f=t.length;c<f;c++)l=Math.max(l,s.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;No.subVectors(t,this.center);const i=No.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(No,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(No.copy(t.center).add(fh)),this.expandByPoint(No.copy(t.center).sub(fh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ta=new tt,hh=new tt,ic=new tt,Fa=new tt,dh=new tt,ac=new tt,ph=new tt;class Gc{constructor(t=new tt,i=new tt(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ta)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=ta.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(ta.copy(this.origin).addScaledVector(this.direction,i),ta.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){hh.copy(t).add(i).multiplyScalar(.5),ic.copy(i).sub(t).normalize(),Fa.copy(this.origin).sub(hh);const c=t.distanceTo(i)*.5,f=-this.direction.dot(ic),h=Fa.dot(this.direction),p=-Fa.dot(ic),m=Fa.lengthSq(),g=Math.abs(1-f*f);let _,x,y,b;if(g>0)if(_=f*p-h,x=f*h-p,b=c*g,_>=0)if(x>=-b)if(x<=b){const E=1/g;_*=E,x*=E,y=_*(_+f*x+2*h)+x*(f*_+x+2*p)+m}else x=c,_=Math.max(0,-(f*x+h)),y=-_*_+x*(x+2*p)+m;else x=-c,_=Math.max(0,-(f*x+h)),y=-_*_+x*(x+2*p)+m;else x<=-b?(_=Math.max(0,-(-f*c+h)),x=_>0?-c:Math.min(Math.max(-c,-p),c),y=-_*_+x*(x+2*p)+m):x<=b?(_=0,x=Math.min(Math.max(-c,-p),c),y=x*(x+2*p)+m):(_=Math.max(0,-(f*c+h)),x=_>0?c:Math.min(Math.max(-c,-p),c),y=-_*_+x*(x+2*p)+m);else x=f>0?-c:c,_=Math.max(0,-(f*x+h)),y=-_*_+x*(x+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(hh).addScaledVector(ic,x),y}intersectSphere(t,i){ta.subVectors(t.center,this.origin);const s=ta.dot(this.direction),l=ta.dot(ta)-s*s,c=t.radius*t.radius;if(l>c)return null;const f=Math.sqrt(c-l),h=s-f,p=s+f;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,c,f,h,p;const m=1/this.direction.x,g=1/this.direction.y,_=1/this.direction.z,x=this.origin;return m>=0?(s=(t.min.x-x.x)*m,l=(t.max.x-x.x)*m):(s=(t.max.x-x.x)*m,l=(t.min.x-x.x)*m),g>=0?(c=(t.min.y-x.y)*g,f=(t.max.y-x.y)*g):(c=(t.max.y-x.y)*g,f=(t.min.y-x.y)*g),s>f||c>l||((c>s||isNaN(s))&&(s=c),(f<l||isNaN(l))&&(l=f),_>=0?(h=(t.min.z-x.z)*_,p=(t.max.z-x.z)*_):(h=(t.max.z-x.z)*_,p=(t.min.z-x.z)*_),s>p||h>l)||((h>s||s!==s)&&(s=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,ta)!==null}intersectTriangle(t,i,s,l,c){dh.subVectors(i,t),ac.subVectors(s,t),ph.crossVectors(dh,ac);let f=this.direction.dot(ph),h;if(f>0){if(l)return null;h=1}else if(f<0)h=-1,f=-f;else return null;Fa.subVectors(this.origin,t);const p=h*this.direction.dot(ac.crossVectors(Fa,ac));if(p<0)return null;const m=h*this.direction.dot(dh.cross(Fa));if(m<0||p+m>f)return null;const g=-h*Fa.dot(ph);return g<0?null:this.at(g/f,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qe{constructor(t,i,s,l,c,f,h,p,m,g,_,x,y,b,E,S){qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,f,h,p,m,g,_,x,y,b,E,S)}set(t,i,s,l,c,f,h,p,m,g,_,x,y,b,E,S){const v=this.elements;return v[0]=t,v[4]=i,v[8]=s,v[12]=l,v[1]=c,v[5]=f,v[9]=h,v[13]=p,v[2]=m,v[6]=g,v[10]=_,v[14]=x,v[3]=y,v[7]=b,v[11]=E,v[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qe().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,s=t.elements,l=1/hr.setFromMatrixColumn(t,0).length(),c=1/hr.setFromMatrixColumn(t,1).length(),f=1/hr.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*f,i[9]=s[9]*f,i[10]=s[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,c=t.z,f=Math.cos(s),h=Math.sin(s),p=Math.cos(l),m=Math.sin(l),g=Math.cos(c),_=Math.sin(c);if(t.order==="XYZ"){const x=f*g,y=f*_,b=h*g,E=h*_;i[0]=p*g,i[4]=-p*_,i[8]=m,i[1]=y+b*m,i[5]=x-E*m,i[9]=-h*p,i[2]=E-x*m,i[6]=b+y*m,i[10]=f*p}else if(t.order==="YXZ"){const x=p*g,y=p*_,b=m*g,E=m*_;i[0]=x+E*h,i[4]=b*h-y,i[8]=f*m,i[1]=f*_,i[5]=f*g,i[9]=-h,i[2]=y*h-b,i[6]=E+x*h,i[10]=f*p}else if(t.order==="ZXY"){const x=p*g,y=p*_,b=m*g,E=m*_;i[0]=x-E*h,i[4]=-f*_,i[8]=b+y*h,i[1]=y+b*h,i[5]=f*g,i[9]=E-x*h,i[2]=-f*m,i[6]=h,i[10]=f*p}else if(t.order==="ZYX"){const x=f*g,y=f*_,b=h*g,E=h*_;i[0]=p*g,i[4]=b*m-y,i[8]=x*m+E,i[1]=p*_,i[5]=E*m+x,i[9]=y*m-b,i[2]=-m,i[6]=h*p,i[10]=f*p}else if(t.order==="YZX"){const x=f*p,y=f*m,b=h*p,E=h*m;i[0]=p*g,i[4]=E-x*_,i[8]=b*_+y,i[1]=_,i[5]=f*g,i[9]=-h*g,i[2]=-m*g,i[6]=y*_+b,i[10]=x-E*_}else if(t.order==="XZY"){const x=f*p,y=f*m,b=h*p,E=h*m;i[0]=p*g,i[4]=-_,i[8]=m*g,i[1]=x*_+E,i[5]=f*g,i[9]=y*_-b,i[2]=b*_-y,i[6]=h*g,i[10]=E*_+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(MM,t,EM)}lookAt(t,i,s){const l=this.elements;return Jn.subVectors(t,i),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Ha.crossVectors(s,Jn),Ha.lengthSq()===0&&(Math.abs(s.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Ha.crossVectors(s,Jn)),Ha.normalize(),sc.crossVectors(Jn,Ha),l[0]=Ha.x,l[4]=sc.x,l[8]=Jn.x,l[1]=Ha.y,l[5]=sc.y,l[9]=Jn.y,l[2]=Ha.z,l[6]=sc.z,l[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,f=s[0],h=s[4],p=s[8],m=s[12],g=s[1],_=s[5],x=s[9],y=s[13],b=s[2],E=s[6],S=s[10],v=s[14],N=s[3],U=s[7],T=s[11],I=s[15],P=l[0],L=l[4],V=l[8],w=l[12],C=l[1],G=l[5],ot=l[9],at=l[13],pt=l[2],mt=l[6],F=l[10],K=l[14],Y=l[3],xt=l[7],bt=l[11],B=l[15];return c[0]=f*P+h*C+p*pt+m*Y,c[4]=f*L+h*G+p*mt+m*xt,c[8]=f*V+h*ot+p*F+m*bt,c[12]=f*w+h*at+p*K+m*B,c[1]=g*P+_*C+x*pt+y*Y,c[5]=g*L+_*G+x*mt+y*xt,c[9]=g*V+_*ot+x*F+y*bt,c[13]=g*w+_*at+x*K+y*B,c[2]=b*P+E*C+S*pt+v*Y,c[6]=b*L+E*G+S*mt+v*xt,c[10]=b*V+E*ot+S*F+v*bt,c[14]=b*w+E*at+S*K+v*B,c[3]=N*P+U*C+T*pt+I*Y,c[7]=N*L+U*G+T*mt+I*xt,c[11]=N*V+U*ot+T*F+I*bt,c[15]=N*w+U*at+T*K+I*B,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[12],f=t[1],h=t[5],p=t[9],m=t[13],g=t[2],_=t[6],x=t[10],y=t[14],b=t[3],E=t[7],S=t[11],v=t[15];return b*(+c*p*_-l*m*_-c*h*x+s*m*x+l*h*y-s*p*y)+E*(+i*p*y-i*m*x+c*f*x-l*f*y+l*m*g-c*p*g)+S*(+i*m*_-i*h*y-c*f*_+s*f*y+c*h*g-s*m*g)+v*(-l*h*g-i*p*_+i*h*x+l*f*_-s*f*x+s*p*g)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],f=t[4],h=t[5],p=t[6],m=t[7],g=t[8],_=t[9],x=t[10],y=t[11],b=t[12],E=t[13],S=t[14],v=t[15],N=_*S*m-E*x*m+E*p*y-h*S*y-_*p*v+h*x*v,U=b*x*m-g*S*m-b*p*y+f*S*y+g*p*v-f*x*v,T=g*E*m-b*_*m+b*h*y-f*E*y-g*h*v+f*_*v,I=b*_*p-g*E*p-b*h*x+f*E*x+g*h*S-f*_*S,P=i*N+s*U+l*T+c*I;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/P;return t[0]=N*L,t[1]=(E*x*c-_*S*c-E*l*y+s*S*y+_*l*v-s*x*v)*L,t[2]=(h*S*c-E*p*c+E*l*m-s*S*m-h*l*v+s*p*v)*L,t[3]=(_*p*c-h*x*c-_*l*m+s*x*m+h*l*y-s*p*y)*L,t[4]=U*L,t[5]=(g*S*c-b*x*c+b*l*y-i*S*y-g*l*v+i*x*v)*L,t[6]=(b*p*c-f*S*c-b*l*m+i*S*m+f*l*v-i*p*v)*L,t[7]=(f*x*c-g*p*c+g*l*m-i*x*m-f*l*y+i*p*y)*L,t[8]=T*L,t[9]=(b*_*c-g*E*c-b*s*y+i*E*y+g*s*v-i*_*v)*L,t[10]=(f*E*c-b*h*c+b*s*m-i*E*m-f*s*v+i*h*v)*L,t[11]=(g*h*c-f*_*c-g*s*m+i*_*m+f*s*y-i*h*y)*L,t[12]=I*L,t[13]=(g*E*l-b*_*l+b*s*x-i*E*x-g*s*S+i*_*S)*L,t[14]=(b*h*l-f*E*l-b*s*p+i*E*p+f*s*S-i*h*S)*L,t[15]=(f*_*l-g*h*l+g*s*p-i*_*p-f*s*x+i*h*x)*L,this}scale(t){const i=this.elements,s=t.x,l=t.y,c=t.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,f=t.x,h=t.y,p=t.z,m=c*f,g=c*h;return this.set(m*f+s,m*h-l*p,m*p+l*h,0,m*h+l*p,g*h+s,g*p-l*f,0,m*p-l*h,g*p+l*f,c*p*p+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,c,f){return this.set(1,s,c,0,t,1,f,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,c=i._x,f=i._y,h=i._z,p=i._w,m=c+c,g=f+f,_=h+h,x=c*m,y=c*g,b=c*_,E=f*g,S=f*_,v=h*_,N=p*m,U=p*g,T=p*_,I=s.x,P=s.y,L=s.z;return l[0]=(1-(E+v))*I,l[1]=(y+T)*I,l[2]=(b-U)*I,l[3]=0,l[4]=(y-T)*P,l[5]=(1-(x+v))*P,l[6]=(S+N)*P,l[7]=0,l[8]=(b+U)*L,l[9]=(S-N)*L,l[10]=(1-(x+E))*L,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;let c=hr.set(l[0],l[1],l[2]).length();const f=hr.set(l[4],l[5],l[6]).length(),h=hr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),t.x=l[12],t.y=l[13],t.z=l[14],Si.copy(this);const m=1/c,g=1/f,_=1/h;return Si.elements[0]*=m,Si.elements[1]*=m,Si.elements[2]*=m,Si.elements[4]*=g,Si.elements[5]*=g,Si.elements[6]*=g,Si.elements[8]*=_,Si.elements[9]*=_,Si.elements[10]*=_,i.setFromRotationMatrix(Si),s.x=c,s.y=f,s.z=h,this}makePerspective(t,i,s,l,c,f,h=oa){const p=this.elements,m=2*c/(i-t),g=2*c/(s-l),_=(i+t)/(i-t),x=(s+l)/(s-l);let y,b;if(h===oa)y=-(f+c)/(f-c),b=-2*f*c/(f-c);else if(h===Oc)y=-f/(f-c),b=-f*c/(f-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=m,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=g,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=y,p[14]=b,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,s,l,c,f,h=oa){const p=this.elements,m=1/(i-t),g=1/(s-l),_=1/(f-c),x=(i+t)*m,y=(s+l)*g;let b,E;if(h===oa)b=(f+c)*_,E=-2*_;else if(h===Oc)b=c*_,E=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*g,p[9]=0,p[13]=-y,p[2]=0,p[6]=0,p[10]=E,p[14]=-b,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}}const hr=new tt,Si=new qe,MM=new tt(0,0,0),EM=new tt(1,1,1),Ha=new tt,sc=new tt,Jn=new tt,j_=new qe,W_=new As;class fa{constructor(t=0,i=0,s=0,l=fa.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,c=l[0],f=l[4],h=l[8],p=l[1],m=l[5],g=l[9],_=l[2],x=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(Nn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,y),this._z=Math.atan2(-f,c)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Nn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,y),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-_,c),this._z=0);break;case"ZXY":this._x=Math.asin(Nn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-_,y),this._z=Math.atan2(-f,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Nn(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(x,y),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-f,m));break;case"YZX":this._z=Math.asin(Nn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-_,c)):(this._x=0,this._y=Math.atan2(h,y));break;case"XZY":this._z=Math.asin(-Nn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-g,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return j_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(j_,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return W_.setFromEuler(this),this.setFromQuaternion(W_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fa.DEFAULT_ORDER="XYZ";class av{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let bM=0;const q_=new tt,dr=new As,ea=new qe,rc=new tt,Lo=new tt,TM=new tt,AM=new As,Y_=new tt(1,0,0),Z_=new tt(0,1,0),K_=new tt(0,0,1),Q_={type:"added"},RM={type:"removed"},pr={type:"childadded",child:null},mh={type:"childremoved",child:null};class gn extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bM++}),this.uuid=Ho(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const t=new tt,i=new fa,s=new As,l=new tt(1,1,1);function c(){s.setFromEuler(i,!1)}function f(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new qe},normalMatrix:{value:new oe}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new av,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return dr.setFromAxisAngle(t,i),this.quaternion.multiply(dr),this}rotateOnWorldAxis(t,i){return dr.setFromAxisAngle(t,i),this.quaternion.premultiply(dr),this}rotateX(t){return this.rotateOnAxis(Y_,t)}rotateY(t){return this.rotateOnAxis(Z_,t)}rotateZ(t){return this.rotateOnAxis(K_,t)}translateOnAxis(t,i){return q_.copy(t).applyQuaternion(this.quaternion),this.position.add(q_.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Y_,t)}translateY(t){return this.translateOnAxis(Z_,t)}translateZ(t){return this.translateOnAxis(K_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ea.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?rc.copy(t):rc.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ea.lookAt(Lo,rc,this.up):ea.lookAt(rc,Lo,this.up),this.quaternion.setFromRotationMatrix(ea),l&&(ea.extractRotation(l.matrixWorld),dr.setFromRotationMatrix(ea),this.quaternion.premultiply(dr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Q_),pr.child=t,this.dispatchEvent(pr),pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(RM),mh.child=t,this.dispatchEvent(mh),mh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ea.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ea.multiply(t.parent.matrixWorld)),t.applyMatrix4(ea),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Q_),pr.child=t,this.dispatchEvent(pr),pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const f=this.children[s].getObjectByProperty(t,i);if(f!==void 0)return f}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,t,TM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,AM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const _=p[m];c(t.shapes,_)}else c(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,m=this.material.length;p<m;p++)h.push(c(t.materials,this.material[p]));l.material=h}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(c(t.animations,p))}}if(i){const h=f(t.geometries),p=f(t.materials),m=f(t.textures),g=f(t.images),_=f(t.shapes),x=f(t.skeletons),y=f(t.animations),b=f(t.nodes);h.length>0&&(s.geometries=h),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),g.length>0&&(s.images=g),_.length>0&&(s.shapes=_),x.length>0&&(s.skeletons=x),y.length>0&&(s.animations=y),b.length>0&&(s.nodes=b)}return s.object=l,s;function f(h){const p=[];for(const m in h){const g=h[m];delete g.metadata,p.push(g)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}}gn.DEFAULT_UP=new tt(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mi=new tt,na=new tt,gh=new tt,ia=new tt,mr=new tt,gr=new tt,J_=new tt,_h=new tt,vh=new tt,xh=new tt,yh=new Je,Sh=new Je,Mh=new Je;class Ei{constructor(t=new tt,i=new tt,s=new tt){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),Mi.subVectors(t,i),l.cross(Mi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,s,l,c){Mi.subVectors(l,i),na.subVectors(s,i),gh.subVectors(t,i);const f=Mi.dot(Mi),h=Mi.dot(na),p=Mi.dot(gh),m=na.dot(na),g=na.dot(gh),_=f*m-h*h;if(_===0)return c.set(0,0,0),null;const x=1/_,y=(m*p-h*g)*x,b=(f*g-h*p)*x;return c.set(1-y-b,b,y)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,ia)===null?!1:ia.x>=0&&ia.y>=0&&ia.x+ia.y<=1}static getInterpolation(t,i,s,l,c,f,h,p){return this.getBarycoord(t,i,s,l,ia)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,ia.x),p.addScaledVector(f,ia.y),p.addScaledVector(h,ia.z),p)}static getInterpolatedAttribute(t,i,s,l,c,f){return yh.setScalar(0),Sh.setScalar(0),Mh.setScalar(0),yh.fromBufferAttribute(t,i),Sh.fromBufferAttribute(t,s),Mh.fromBufferAttribute(t,l),f.setScalar(0),f.addScaledVector(yh,c.x),f.addScaledVector(Sh,c.y),f.addScaledVector(Mh,c.z),f}static isFrontFacing(t,i,s,l){return Mi.subVectors(s,i),na.subVectors(t,i),Mi.cross(na).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),na.subVectors(this.a,this.b),Mi.cross(na).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ei.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Ei.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,c){return Ei.getInterpolation(t,this.a,this.b,this.c,i,s,l,c)}containsPoint(t){return Ei.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ei.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,c=this.c;let f,h;mr.subVectors(l,s),gr.subVectors(c,s),_h.subVectors(t,s);const p=mr.dot(_h),m=gr.dot(_h);if(p<=0&&m<=0)return i.copy(s);vh.subVectors(t,l);const g=mr.dot(vh),_=gr.dot(vh);if(g>=0&&_<=g)return i.copy(l);const x=p*_-g*m;if(x<=0&&p>=0&&g<=0)return f=p/(p-g),i.copy(s).addScaledVector(mr,f);xh.subVectors(t,c);const y=mr.dot(xh),b=gr.dot(xh);if(b>=0&&y<=b)return i.copy(c);const E=y*m-p*b;if(E<=0&&m>=0&&b<=0)return h=m/(m-b),i.copy(s).addScaledVector(gr,h);const S=g*b-y*_;if(S<=0&&_-g>=0&&y-b>=0)return J_.subVectors(c,l),h=(_-g)/(_-g+(y-b)),i.copy(l).addScaledVector(J_,h);const v=1/(S+E+x);return f=E*v,h=x*v,i.copy(s).addScaledVector(mr,f).addScaledVector(gr,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const sv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ga={h:0,s:0,l:0},oc={h:0,s:0,l:0};function Eh(r,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(t-r)*6*i:i<1/2?t:i<2/3?r+(t-r)*6*(2/3-i):r}class Se{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=fi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.toWorkingColorSpace(this,i),this}setRGB(t,i,s,l=be.workingColorSpace){return this.r=t,this.g=i,this.b=s,be.toWorkingColorSpace(this,l),this}setHSL(t,i,s,l=be.workingColorSpace){if(t=uM(t,1),i=Nn(i,0,1),s=Nn(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,f=2*s-c;this.r=Eh(f,c,t+1/3),this.g=Eh(f,c,t),this.b=Eh(f,c,t-1/3)}return be.toWorkingColorSpace(this,l),this}setStyle(t,i=fi){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const f=l[1],h=l[2];switch(f){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],f=c.length;if(f===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=fi){const s=sv[t.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ca(t.r),this.g=ca(t.g),this.b=ca(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fi){return be.fromWorkingColorSpace(wn.copy(this),t),Math.round(Nn(wn.r*255,0,255))*65536+Math.round(Nn(wn.g*255,0,255))*256+Math.round(Nn(wn.b*255,0,255))}getHexString(t=fi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=be.workingColorSpace){be.fromWorkingColorSpace(wn.copy(this),i);const s=wn.r,l=wn.g,c=wn.b,f=Math.max(s,l,c),h=Math.min(s,l,c);let p,m;const g=(h+f)/2;if(h===f)p=0,m=0;else{const _=f-h;switch(m=g<=.5?_/(f+h):_/(2-f-h),f){case s:p=(l-c)/_+(l<c?6:0);break;case l:p=(c-s)/_+2;break;case c:p=(s-l)/_+4;break}p/=6}return t.h=p,t.s=m,t.l=g,t}getRGB(t,i=be.workingColorSpace){return be.fromWorkingColorSpace(wn.copy(this),i),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=fi){be.fromWorkingColorSpace(wn.copy(this),t);const i=wn.r,s=wn.g,l=wn.b;return t!==fi?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(Ga),this.setHSL(Ga.h+t,Ga.s+i,Ga.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(Ga),t.getHSL(oc);const s=rh(Ga.h,oc.h,i),l=rh(Ga.s,oc.s,i),c=rh(Ga.l,oc.l,i);return this.setHSL(s,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wn=new Se;Se.NAMES=sv;let CM=0;class Or extends Rs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:CM++}),this.uuid=Ho(),this.name="",this.blending=br,this.side=qa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bh,this.blendDst=Ih,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=P_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=or,this.stencilZFail=or,this.stencilZPass=or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==br&&(s.blending=this.blending),this.side!==qa&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Bh&&(s.blendSrc=this.blendSrc),this.blendDst!==Ih&&(s.blendDst=this.blendDst),this.blendEquation!==ys&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Rr&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==P_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==or&&(s.stencilFail=this.stencilFail),this.stencilZFail!==or&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==or&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const f=[];for(const h in c){const p=c[h];delete p.metadata,f.push(p)}return f}if(i){const c=l(t.textures),f=l(t.images);c.length>0&&(s.textures=c),f.length>0&&(s.images=f)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class rv extends Or{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fa,this.combine=V0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const rn=new tt,lc=new ce;class Li{constructor(t,i,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=z_,this.updateRanges=[],this.gpuType=ra,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)lc.fromBufferAttribute(this,i),lc.applyMatrix3(t),this.setXY(i,lc.x,lc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)rn.fromBufferAttribute(this,i),rn.applyMatrix3(t),this.setXYZ(i,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)rn.fromBufferAttribute(this,i),rn.applyMatrix4(t),this.setXYZ(i,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)rn.fromBufferAttribute(this,i),rn.applyNormalMatrix(t),this.setXYZ(i,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)rn.fromBufferAttribute(this,i),rn.transformDirection(t),this.setXYZ(i,rn.x,rn.y,rn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=Do(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=Gn(s,this.array)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=Do(i,this.array)),i}setX(t,i){return this.normalized&&(i=Gn(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=Do(i,this.array)),i}setY(t,i){return this.normalized&&(i=Gn(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=Do(i,this.array)),i}setZ(t,i){return this.normalized&&(i=Gn(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=Do(i,this.array)),i}setW(t,i){return this.normalized&&(i=Gn(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=Gn(i,this.array),s=Gn(s,this.array)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=Gn(i,this.array),s=Gn(s,this.array),l=Gn(l,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t*=this.itemSize,this.normalized&&(i=Gn(i,this.array),s=Gn(s,this.array),l=Gn(l,this.array),c=Gn(c,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==z_&&(t.usage=this.usage),t}}class ov extends Li{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class lv extends Li{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class Ln extends Li{constructor(t,i,s){super(new Float32Array(t),i,s)}}let wM=0;const ui=new qe,bh=new gn,_r=new tt,$n=new Go,Oo=new Go,mn=new tt;class di extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wM++}),this.uuid=Ho(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ev(t)?lv:ov)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new oe().getNormalMatrix(t);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,i,s){return ui.makeTranslation(t,i,s),this.applyMatrix4(ui),this}scale(t,i,s){return ui.makeScale(t,i,s),this.applyMatrix4(ui),this}lookAt(t){return bh.lookAt(t),bh.updateMatrix(),this.applyMatrix4(bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=t.length;l<c;l++){const f=t[l];s.push(f.x,f.y,f.z||0)}this.setAttribute("position",new Ln(s,3))}else{for(let s=0,l=i.count;s<l;s++){const c=t[s];i.setXYZ(s,c.x,c.y,c.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Go);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];$n.setFromBufferAttribute(c),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vo);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){const s=this.boundingSphere.center;if($n.setFromBufferAttribute(t),i)for(let c=0,f=i.length;c<f;c++){const h=i[c];Oo.setFromBufferAttribute(h),this.morphTargetsRelative?(mn.addVectors($n.min,Oo.min),$n.expandByPoint(mn),mn.addVectors($n.max,Oo.max),$n.expandByPoint(mn)):($n.expandByPoint(Oo.min),$n.expandByPoint(Oo.max))}$n.getCenter(s);let l=0;for(let c=0,f=t.count;c<f;c++)mn.fromBufferAttribute(t,c),l=Math.max(l,s.distanceToSquared(mn));if(i)for(let c=0,f=i.length;c<f;c++){const h=i[c],p=this.morphTargetsRelative;for(let m=0,g=h.count;m<g;m++)mn.fromBufferAttribute(h,m),p&&(_r.fromBufferAttribute(t,m),mn.add(_r)),l=Math.max(l,s.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Li(new Float32Array(4*s.count),4));const f=this.getAttribute("tangent"),h=[],p=[];for(let V=0;V<s.count;V++)h[V]=new tt,p[V]=new tt;const m=new tt,g=new tt,_=new tt,x=new ce,y=new ce,b=new ce,E=new tt,S=new tt;function v(V,w,C){m.fromBufferAttribute(s,V),g.fromBufferAttribute(s,w),_.fromBufferAttribute(s,C),x.fromBufferAttribute(c,V),y.fromBufferAttribute(c,w),b.fromBufferAttribute(c,C),g.sub(m),_.sub(m),y.sub(x),b.sub(x);const G=1/(y.x*b.y-b.x*y.y);isFinite(G)&&(E.copy(g).multiplyScalar(b.y).addScaledVector(_,-y.y).multiplyScalar(G),S.copy(_).multiplyScalar(y.x).addScaledVector(g,-b.x).multiplyScalar(G),h[V].add(E),h[w].add(E),h[C].add(E),p[V].add(S),p[w].add(S),p[C].add(S))}let N=this.groups;N.length===0&&(N=[{start:0,count:t.count}]);for(let V=0,w=N.length;V<w;++V){const C=N[V],G=C.start,ot=C.count;for(let at=G,pt=G+ot;at<pt;at+=3)v(t.getX(at+0),t.getX(at+1),t.getX(at+2))}const U=new tt,T=new tt,I=new tt,P=new tt;function L(V){I.fromBufferAttribute(l,V),P.copy(I);const w=h[V];U.copy(w),U.sub(I.multiplyScalar(I.dot(w))).normalize(),T.crossVectors(P,w);const G=T.dot(p[V])<0?-1:1;f.setXYZW(V,U.x,U.y,U.z,G)}for(let V=0,w=N.length;V<w;++V){const C=N[V],G=C.start,ot=C.count;for(let at=G,pt=G+ot;at<pt;at+=3)L(t.getX(at+0)),L(t.getX(at+1)),L(t.getX(at+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Li(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,y=s.count;x<y;x++)s.setXYZ(x,0,0,0);const l=new tt,c=new tt,f=new tt,h=new tt,p=new tt,m=new tt,g=new tt,_=new tt;if(t)for(let x=0,y=t.count;x<y;x+=3){const b=t.getX(x+0),E=t.getX(x+1),S=t.getX(x+2);l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,E),f.fromBufferAttribute(i,S),g.subVectors(f,c),_.subVectors(l,c),g.cross(_),h.fromBufferAttribute(s,b),p.fromBufferAttribute(s,E),m.fromBufferAttribute(s,S),h.add(g),p.add(g),m.add(g),s.setXYZ(b,h.x,h.y,h.z),s.setXYZ(E,p.x,p.y,p.z),s.setXYZ(S,m.x,m.y,m.z)}else for(let x=0,y=i.count;x<y;x+=3)l.fromBufferAttribute(i,x+0),c.fromBufferAttribute(i,x+1),f.fromBufferAttribute(i,x+2),g.subVectors(f,c),_.subVectors(l,c),g.cross(_),s.setXYZ(x+0,g.x,g.y,g.z),s.setXYZ(x+1,g.x,g.y,g.z),s.setXYZ(x+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)mn.fromBufferAttribute(t,i),mn.normalize(),t.setXYZ(i,mn.x,mn.y,mn.z)}toNonIndexed(){function t(h,p){const m=h.array,g=h.itemSize,_=h.normalized,x=new m.constructor(p.length*g);let y=0,b=0;for(let E=0,S=p.length;E<S;E++){h.isInterleavedBufferAttribute?y=p[E]*h.data.stride+h.offset:y=p[E]*g;for(let v=0;v<g;v++)x[b++]=m[y++]}return new Li(x,g,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new di,s=this.index.array,l=this.attributes;for(const h in l){const p=l[h],m=t(p,s);i.setAttribute(h,m)}const c=this.morphAttributes;for(const h in c){const p=[],m=c[h];for(let g=0,_=m.length;g<_;g++){const x=m[g],y=t(x,s);p.push(y)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let h=0,p=f.length;h<p;h++){const m=f[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let _=0,x=m.length;_<x;_++){const y=m[_];g.push(y.toJSON(t.data))}g.length>0&&(l[p]=g,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(t.data.groups=JSON.parse(JSON.stringify(f)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone(i));const l=t.attributes;for(const m in l){const g=l[m];this.setAttribute(m,g.clone(i))}const c=t.morphAttributes;for(const m in c){const g=[],_=c[m];for(let x=0,y=_.length;x<y;x++)g.push(_[x].clone(i));this.morphAttributes[m]=g}this.morphTargetsRelative=t.morphTargetsRelative;const f=t.groups;for(let m=0,g=f.length;m<g;m++){const _=f[m];this.addGroup(_.start,_.count,_.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $_=new qe,ms=new Gc,cc=new Vo,t0=new tt,uc=new tt,fc=new tt,hc=new tt,Th=new tt,dc=new tt,e0=new tt,pc=new tt;class la extends gn{constructor(t=new di,i=new rv){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,f=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const h=this.morphTargetInfluences;if(c&&h){dc.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const g=h[p],_=c[p];g!==0&&(Th.fromBufferAttribute(_,t),f?dc.addScaledVector(Th,g):dc.addScaledVector(Th.sub(i),g))}i.add(dc)}return i}raycast(t,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),cc.copy(s.boundingSphere),cc.applyMatrix4(c),ms.copy(t.ray).recast(t.near),!(cc.containsPoint(ms.origin)===!1&&(ms.intersectSphere(cc,t0)===null||ms.origin.distanceToSquared(t0)>(t.far-t.near)**2))&&($_.copy(c).invert(),ms.copy(t.ray).applyMatrix4($_),!(s.boundingBox!==null&&ms.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,ms)))}_computeIntersections(t,i,s){let l;const c=this.geometry,f=this.material,h=c.index,p=c.attributes.position,m=c.attributes.uv,g=c.attributes.uv1,_=c.attributes.normal,x=c.groups,y=c.drawRange;if(h!==null)if(Array.isArray(f))for(let b=0,E=x.length;b<E;b++){const S=x[b],v=f[S.materialIndex],N=Math.max(S.start,y.start),U=Math.min(h.count,Math.min(S.start+S.count,y.start+y.count));for(let T=N,I=U;T<I;T+=3){const P=h.getX(T),L=h.getX(T+1),V=h.getX(T+2);l=mc(this,v,t,s,m,g,_,P,L,V),l&&(l.faceIndex=Math.floor(T/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const b=Math.max(0,y.start),E=Math.min(h.count,y.start+y.count);for(let S=b,v=E;S<v;S+=3){const N=h.getX(S),U=h.getX(S+1),T=h.getX(S+2);l=mc(this,f,t,s,m,g,_,N,U,T),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(f))for(let b=0,E=x.length;b<E;b++){const S=x[b],v=f[S.materialIndex],N=Math.max(S.start,y.start),U=Math.min(p.count,Math.min(S.start+S.count,y.start+y.count));for(let T=N,I=U;T<I;T+=3){const P=T,L=T+1,V=T+2;l=mc(this,v,t,s,m,g,_,P,L,V),l&&(l.faceIndex=Math.floor(T/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const b=Math.max(0,y.start),E=Math.min(p.count,y.start+y.count);for(let S=b,v=E;S<v;S+=3){const N=S,U=S+1,T=S+2;l=mc(this,f,t,s,m,g,_,N,U,T),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function DM(r,t,i,s,l,c,f,h){let p;if(t.side===kn?p=s.intersectTriangle(f,c,l,!0,h):p=s.intersectTriangle(l,c,f,t.side===qa,h),p===null)return null;pc.copy(h),pc.applyMatrix4(r.matrixWorld);const m=i.ray.origin.distanceTo(pc);return m<i.near||m>i.far?null:{distance:m,point:pc.clone(),object:r}}function mc(r,t,i,s,l,c,f,h,p,m){r.getVertexPosition(h,uc),r.getVertexPosition(p,fc),r.getVertexPosition(m,hc);const g=DM(r,t,i,s,uc,fc,hc,e0);if(g){const _=new tt;Ei.getBarycoord(e0,uc,fc,hc,_),l&&(g.uv=Ei.getInterpolatedAttribute(l,h,p,m,_,new ce)),c&&(g.uv1=Ei.getInterpolatedAttribute(c,h,p,m,_,new ce)),f&&(g.normal=Ei.getInterpolatedAttribute(f,h,p,m,_,new tt),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));const x={a:h,b:p,c:m,normal:new tt,materialIndex:0};Ei.getNormal(uc,fc,hc,x.normal),g.face=x,g.barycoord=_}return g}class ko extends di{constructor(t=1,i=1,s=1,l=1,c=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:f};const h=this;l=Math.floor(l),c=Math.floor(c),f=Math.floor(f);const p=[],m=[],g=[],_=[];let x=0,y=0;b("z","y","x",-1,-1,s,i,t,f,c,0),b("z","y","x",1,-1,s,i,-t,f,c,1),b("x","z","y",1,1,t,s,i,l,f,2),b("x","z","y",1,-1,t,s,-i,l,f,3),b("x","y","z",1,-1,t,i,s,l,c,4),b("x","y","z",-1,-1,t,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new Ln(m,3)),this.setAttribute("normal",new Ln(g,3)),this.setAttribute("uv",new Ln(_,2));function b(E,S,v,N,U,T,I,P,L,V,w){const C=T/L,G=I/V,ot=T/2,at=I/2,pt=P/2,mt=L+1,F=V+1;let K=0,Y=0;const xt=new tt;for(let bt=0;bt<F;bt++){const B=bt*G-at;for(let et=0;et<mt;et++){const St=et*C-ot;xt[E]=St*N,xt[S]=B*U,xt[v]=pt,m.push(xt.x,xt.y,xt.z),xt[E]=0,xt[S]=0,xt[v]=P>0?1:-1,g.push(xt.x,xt.y,xt.z),_.push(et/L),_.push(1-bt/V),K+=1}}for(let bt=0;bt<V;bt++)for(let B=0;B<L;B++){const et=x+B+mt*bt,St=x+B+mt*(bt+1),Q=x+(B+1)+mt*(bt+1),ut=x+(B+1)+mt*bt;p.push(et,St,ut),p.push(St,Q,ut),Y+=6}h.addGroup(y,Y,w),y+=Y,x+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ko(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Nr(r){const t={};for(const i in r){t[i]={};for(const s in r[i]){const l=r[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone():Array.isArray(l)?t[i][s]=l.slice():t[i][s]=l}}return t}function Un(r){const t={};for(let i=0;i<r.length;i++){const s=Nr(r[i]);for(const l in s)t[l]=s[l]}return t}function UM(r){const t=[];for(let i=0;i<r.length;i++)t.push(r[i].clone());return t}function cv(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}const NM={clone:Nr,merge:Un};var LM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,OM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ya extends Or{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=LM,this.fragmentShader=OM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Nr(t.uniforms),this.uniformsGroups=UM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const f=this.uniforms[l].value;f&&f.isTexture?i.uniforms[l]={type:"t",value:f.toJSON(t).uuid}:f&&f.isColor?i.uniforms[l]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[l]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[l]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[l]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[l]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[l]={type:"m4",value:f.toArray()}:i.uniforms[l]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class uv extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=oa}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Va=new tt,n0=new ce,i0=new ce;class hi extends uv{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Md*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Nc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Md*2*Math.atan(Math.tan(Nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){Va.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Va.x,Va.y).multiplyScalar(-t/Va.z),Va.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Va.x,Va.y).multiplyScalar(-t/Va.z)}getViewSize(t,i){return this.getViewBounds(t,n0,i0),i.subVectors(i0,n0)}setViewOffset(t,i,s,l,c,f){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Nc*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const f=this.view;if(this.view!==null&&this.view.enabled){const p=f.fullWidth,m=f.fullHeight;c+=f.offsetX*l/p,i-=f.offsetY*s/m,l*=f.width/p,s*=f.height/m}const h=this.filmOffset;h!==0&&(c+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const vr=-90,xr=1;class PM extends gn{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new hi(vr,xr,t,i);l.layers=this.layers,this.add(l);const c=new hi(vr,xr,t,i);c.layers=this.layers,this.add(c);const f=new hi(vr,xr,t,i);f.layers=this.layers,this.add(f);const h=new hi(vr,xr,t,i);h.layers=this.layers,this.add(h);const p=new hi(vr,xr,t,i);p.layers=this.layers,this.add(p);const m=new hi(vr,xr,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,c,f,h,p]=i;for(const m of i)this.remove(m);if(t===oa)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===Oc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,f,h,p,m,g]=this.children,_=t.getRenderTarget(),x=t.getActiveCubeFace(),y=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;const E=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,l),t.render(i,c),t.setRenderTarget(s,1,l),t.render(i,f),t.setRenderTarget(s,2,l),t.render(i,h),t.setRenderTarget(s,3,l),t.render(i,p),t.setRenderTarget(s,4,l),t.render(i,m),s.texture.generateMipmaps=E,t.setRenderTarget(s,5,l),t.render(i,g),t.setRenderTarget(_,x,y),t.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class fv extends Xn{constructor(t,i,s,l,c,f,h,p,m,g){t=t!==void 0?t:[],i=i!==void 0?i:Cr,super(t,i,s,l,c,f,h,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class zM extends Ts{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new fv(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Ni}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new ko(5,5,5),c=new Ya({name:"CubemapFromEquirect",uniforms:Nr(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:kn,blending:ja});c.uniforms.tEquirect.value=i;const f=new la(l,c),h=i.minFilter;return i.minFilter===Es&&(i.minFilter=Ni),new PM(1,10,this).update(t,f),i.minFilter=h,f.geometry.dispose(),f.material.dispose(),this}clear(t,i,s,l){const c=t.getRenderTarget();for(let f=0;f<6;f++)t.setRenderTarget(this,f),t.clear(i,s,l);t.setRenderTarget(c)}}const Ah=new tt,BM=new tt,IM=new oe;class ka{constructor(t=new tt(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=Ah.subVectors(s,i).cross(BM.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const s=t.delta(Ah),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(t.start).addScaledVector(s,c)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||IM.getNormalMatrix(t),l=this.coplanarPoint(Ah).applyMatrix4(t),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gs=new Vo,gc=new tt;class Ld{constructor(t=new ka,i=new ka,s=new ka,l=new ka,c=new ka,f=new ka){this.planes=[t,i,s,l,c,f]}set(t,i,s,l,c,f){const h=this.planes;return h[0].copy(t),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(c),h[5].copy(f),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=oa){const s=this.planes,l=t.elements,c=l[0],f=l[1],h=l[2],p=l[3],m=l[4],g=l[5],_=l[6],x=l[7],y=l[8],b=l[9],E=l[10],S=l[11],v=l[12],N=l[13],U=l[14],T=l[15];if(s[0].setComponents(p-c,x-m,S-y,T-v).normalize(),s[1].setComponents(p+c,x+m,S+y,T+v).normalize(),s[2].setComponents(p+f,x+g,S+b,T+N).normalize(),s[3].setComponents(p-f,x-g,S-b,T-N).normalize(),s[4].setComponents(p-h,x-_,S-E,T-U).normalize(),i===oa)s[5].setComponents(p+h,x+_,S+E,T+U).normalize();else if(i===Oc)s[5].setComponents(h,_,E,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),gs.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(gc.x=l.normal.x>0?t.max.x:t.min.x,gc.y=l.normal.y>0?t.max.y:t.min.y,gc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(gc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function hv(){let r=null,t=!1,i=null,s=null;function l(c,f){i(c,f),s=r.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(s=r.requestAnimationFrame(l),t=!0)},stop:function(){r.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){r=c}}}function FM(r){const t=new WeakMap;function i(h,p){const m=h.array,g=h.usage,_=m.byteLength,x=r.createBuffer();r.bindBuffer(p,x),r.bufferData(p,m,g),h.onUploadCallback();let y;if(m instanceof Float32Array)y=r.FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?y=r.HALF_FLOAT:y=r.UNSIGNED_SHORT;else if(m instanceof Int16Array)y=r.SHORT;else if(m instanceof Uint32Array)y=r.UNSIGNED_INT;else if(m instanceof Int32Array)y=r.INT;else if(m instanceof Int8Array)y=r.BYTE;else if(m instanceof Uint8Array)y=r.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)y=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:y,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:_}}function s(h,p,m){const g=p.array,_=p.updateRanges;if(r.bindBuffer(m,h),_.length===0)r.bufferSubData(m,0,g);else{_.sort((y,b)=>y.start-b.start);let x=0;for(let y=1;y<_.length;y++){const b=_[x],E=_[y];E.start<=b.start+b.count+1?b.count=Math.max(b.count,E.start+E.count-b.start):(++x,_[x]=E)}_.length=x+1;for(let y=0,b=_.length;y<b;y++){const E=_[y];r.bufferSubData(m,E.start*g.BYTES_PER_ELEMENT,g,E.start,E.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=t.get(h);p&&(r.deleteBuffer(p.buffer),t.delete(h))}function f(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const g=t.get(h);(!g||g.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=t.get(h);if(m===void 0)t.set(h,i(h,p));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,p),m.version=h.version}}return{get:l,remove:c,update:f}}class Vc extends di{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const c=t/2,f=i/2,h=Math.floor(s),p=Math.floor(l),m=h+1,g=p+1,_=t/h,x=i/p,y=[],b=[],E=[],S=[];for(let v=0;v<g;v++){const N=v*x-f;for(let U=0;U<m;U++){const T=U*_-c;b.push(T,-N,0),E.push(0,0,1),S.push(U/h),S.push(1-v/p)}}for(let v=0;v<p;v++)for(let N=0;N<h;N++){const U=N+m*v,T=N+m*(v+1),I=N+1+m*(v+1),P=N+1+m*v;y.push(U,T,P),y.push(T,I,P)}this.setIndex(y),this.setAttribute("position",new Ln(b,3)),this.setAttribute("normal",new Ln(E,3)),this.setAttribute("uv",new Ln(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vc(t.width,t.height,t.widthSegments,t.heightSegments)}}var HM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,GM=`#ifdef USE_ALPHAHASH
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
#endif`,VM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,XM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,WM=`#ifdef USE_AOMAP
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
#endif`,qM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,YM=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ZM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,KM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,QM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,JM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$M=`#ifdef USE_IRIDESCENCE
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
#endif`,tE=`#ifdef USE_BUMPMAP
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
#endif`,eE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,aE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,oE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lE=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,cE=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,uE=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,fE=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,hE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gE="gl_FragColor = linearToOutputTexel( gl_FragColor );",_E=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,xE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yE=`#ifdef USE_ENVMAP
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
#endif`,SE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ME=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,EE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,TE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,AE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,RE=`#ifdef USE_GRADIENTMAP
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
}`,CE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,DE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,UE=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,NE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,LE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,OE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,PE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,BE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,IE=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,FE=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,HE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,GE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,VE=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kE=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,XE=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,WE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,YE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ZE=`#if defined( USE_POINTS_UV )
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
#endif`,KE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,QE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,JE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$E=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eb=`#ifdef USE_MORPHTARGETS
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
#endif`,nb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ib=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ab=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,sb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ob=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lb=`#ifdef USE_NORMALMAP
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
#endif`,cb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ub=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,db=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,mb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_b=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Mb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Eb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,bb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Tb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ab=`#ifdef USE_SKINNING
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
#endif`,Rb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cb=`#ifdef USE_SKINNING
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
#endif`,wb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Db=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ub=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lb=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ob=`#ifdef USE_TRANSMISSION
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
#endif`,Pb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ib=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hb=`uniform sampler2D t2D;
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
}`,Gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jb=`#include <common>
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
}`,Wb=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,qb=`#define DISTANCE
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
}`,Yb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Zb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qb=`uniform float scale;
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
}`,Jb=`uniform vec3 diffuse;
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
}`,$b=`#include <common>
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
}`,tT=`uniform vec3 diffuse;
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
}`,eT=`#define LAMBERT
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
}`,nT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,iT=`#define MATCAP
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
}`,aT=`#define MATCAP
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
}`,sT=`#define NORMAL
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
}`,rT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,oT=`#define PHONG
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
}`,lT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,cT=`#define STANDARD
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
}`,uT=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,fT=`#define TOON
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
}`,hT=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,dT=`uniform float size;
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
}`,pT=`uniform vec3 diffuse;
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
}`,mT=`#include <common>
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
}`,gT=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_T=`uniform float rotation;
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
}`,vT=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:HM,alphahash_pars_fragment:GM,alphamap_fragment:VM,alphamap_pars_fragment:kM,alphatest_fragment:XM,alphatest_pars_fragment:jM,aomap_fragment:WM,aomap_pars_fragment:qM,batching_pars_vertex:YM,batching_vertex:ZM,begin_vertex:KM,beginnormal_vertex:QM,bsdfs:JM,iridescence_fragment:$M,bumpmap_pars_fragment:tE,clipping_planes_fragment:eE,clipping_planes_pars_fragment:nE,clipping_planes_pars_vertex:iE,clipping_planes_vertex:aE,color_fragment:sE,color_pars_fragment:rE,color_pars_vertex:oE,color_vertex:lE,common:cE,cube_uv_reflection_fragment:uE,defaultnormal_vertex:fE,displacementmap_pars_vertex:hE,displacementmap_vertex:dE,emissivemap_fragment:pE,emissivemap_pars_fragment:mE,colorspace_fragment:gE,colorspace_pars_fragment:_E,envmap_fragment:vE,envmap_common_pars_fragment:xE,envmap_pars_fragment:yE,envmap_pars_vertex:SE,envmap_physical_pars_fragment:NE,envmap_vertex:ME,fog_vertex:EE,fog_pars_vertex:bE,fog_fragment:TE,fog_pars_fragment:AE,gradientmap_pars_fragment:RE,lightmap_pars_fragment:CE,lights_lambert_fragment:wE,lights_lambert_pars_fragment:DE,lights_pars_begin:UE,lights_toon_fragment:LE,lights_toon_pars_fragment:OE,lights_phong_fragment:PE,lights_phong_pars_fragment:zE,lights_physical_fragment:BE,lights_physical_pars_fragment:IE,lights_fragment_begin:FE,lights_fragment_maps:HE,lights_fragment_end:GE,logdepthbuf_fragment:VE,logdepthbuf_pars_fragment:kE,logdepthbuf_pars_vertex:XE,logdepthbuf_vertex:jE,map_fragment:WE,map_pars_fragment:qE,map_particle_fragment:YE,map_particle_pars_fragment:ZE,metalnessmap_fragment:KE,metalnessmap_pars_fragment:QE,morphinstance_vertex:JE,morphcolor_vertex:$E,morphnormal_vertex:tb,morphtarget_pars_vertex:eb,morphtarget_vertex:nb,normal_fragment_begin:ib,normal_fragment_maps:ab,normal_pars_fragment:sb,normal_pars_vertex:rb,normal_vertex:ob,normalmap_pars_fragment:lb,clearcoat_normal_fragment_begin:cb,clearcoat_normal_fragment_maps:ub,clearcoat_pars_fragment:fb,iridescence_pars_fragment:hb,opaque_fragment:db,packing:pb,premultiplied_alpha_fragment:mb,project_vertex:gb,dithering_fragment:_b,dithering_pars_fragment:vb,roughnessmap_fragment:xb,roughnessmap_pars_fragment:yb,shadowmap_pars_fragment:Sb,shadowmap_pars_vertex:Mb,shadowmap_vertex:Eb,shadowmask_pars_fragment:bb,skinbase_vertex:Tb,skinning_pars_vertex:Ab,skinning_vertex:Rb,skinnormal_vertex:Cb,specularmap_fragment:wb,specularmap_pars_fragment:Db,tonemapping_fragment:Ub,tonemapping_pars_fragment:Nb,transmission_fragment:Lb,transmission_pars_fragment:Ob,uv_pars_fragment:Pb,uv_pars_vertex:zb,uv_vertex:Bb,worldpos_vertex:Ib,background_vert:Fb,background_frag:Hb,backgroundCube_vert:Gb,backgroundCube_frag:Vb,cube_vert:kb,cube_frag:Xb,depth_vert:jb,depth_frag:Wb,distanceRGBA_vert:qb,distanceRGBA_frag:Yb,equirect_vert:Zb,equirect_frag:Kb,linedashed_vert:Qb,linedashed_frag:Jb,meshbasic_vert:$b,meshbasic_frag:tT,meshlambert_vert:eT,meshlambert_frag:nT,meshmatcap_vert:iT,meshmatcap_frag:aT,meshnormal_vert:sT,meshnormal_frag:rT,meshphong_vert:oT,meshphong_frag:lT,meshphysical_vert:cT,meshphysical_frag:uT,meshtoon_vert:fT,meshtoon_frag:hT,points_vert:dT,points_frag:pT,shadow_vert:mT,shadow_frag:gT,sprite_vert:_T,sprite_frag:vT},Lt={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Ui={basic:{uniforms:Un([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Un([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Se(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Un([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Un([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Un([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Se(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Un([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Un([Lt.points,Lt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Un([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Un([Lt.common,Lt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Un([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Un([Lt.sprite,Lt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:Un([Lt.common,Lt.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:Un([Lt.lights,Lt.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Ui.physical={uniforms:Un([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};const _c={r:0,b:0,g:0},_s=new fa,xT=new qe;function yT(r,t,i,s,l,c,f){const h=new Se(0);let p=c===!0?0:1,m,g,_=null,x=0,y=null;function b(N){let U=N.isScene===!0?N.background:null;return U&&U.isTexture&&(U=(N.backgroundBlurriness>0?i:t).get(U)),U}function E(N){let U=!1;const T=b(N);T===null?v(h,p):T&&T.isColor&&(v(T,1),U=!0);const I=r.xr.getEnvironmentBlendMode();I==="additive"?s.buffers.color.setClear(0,0,0,1,f):I==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,f),(r.autoClear||U)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function S(N,U){const T=b(U);T&&(T.isCubeTexture||T.mapping===Fc)?(g===void 0&&(g=new la(new ko(1,1,1),new Ya({name:"BackgroundCubeMaterial",uniforms:Nr(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(I,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),_s.copy(U.backgroundRotation),_s.x*=-1,_s.y*=-1,_s.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),g.material.uniforms.envMap.value=T,g.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(xT.makeRotationFromEuler(_s)),g.material.toneMapped=be.getTransfer(T.colorSpace)!==Fe,(_!==T||x!==T.version||y!==r.toneMapping)&&(g.material.needsUpdate=!0,_=T,x=T.version,y=r.toneMapping),g.layers.enableAll(),N.unshift(g,g.geometry,g.material,0,0,null)):T&&T.isTexture&&(m===void 0&&(m=new la(new Vc(2,2),new Ya({name:"BackgroundMaterial",uniforms:Nr(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:qa,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=T,m.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,m.material.toneMapped=be.getTransfer(T.colorSpace)!==Fe,T.matrixAutoUpdate===!0&&T.updateMatrix(),m.material.uniforms.uvTransform.value.copy(T.matrix),(_!==T||x!==T.version||y!==r.toneMapping)&&(m.material.needsUpdate=!0,_=T,x=T.version,y=r.toneMapping),m.layers.enableAll(),N.unshift(m,m.geometry,m.material,0,0,null))}function v(N,U){N.getRGB(_c,cv(r)),s.buffers.color.setClear(_c.r,_c.g,_c.b,U,f)}return{getClearColor:function(){return h},setClearColor:function(N,U=1){h.set(N),p=U,v(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(N){p=N,v(h,p)},render:E,addToRenderList:S}}function ST(r,t){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},l=x(null);let c=l,f=!1;function h(C,G,ot,at,pt){let mt=!1;const F=_(at,ot,G);c!==F&&(c=F,m(c.object)),mt=y(C,at,ot,pt),mt&&b(C,at,ot,pt),pt!==null&&t.update(pt,r.ELEMENT_ARRAY_BUFFER),(mt||f)&&(f=!1,T(C,G,ot,at),pt!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(pt).buffer))}function p(){return r.createVertexArray()}function m(C){return r.bindVertexArray(C)}function g(C){return r.deleteVertexArray(C)}function _(C,G,ot){const at=ot.wireframe===!0;let pt=s[C.id];pt===void 0&&(pt={},s[C.id]=pt);let mt=pt[G.id];mt===void 0&&(mt={},pt[G.id]=mt);let F=mt[at];return F===void 0&&(F=x(p()),mt[at]=F),F}function x(C){const G=[],ot=[],at=[];for(let pt=0;pt<i;pt++)G[pt]=0,ot[pt]=0,at[pt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:ot,attributeDivisors:at,object:C,attributes:{},index:null}}function y(C,G,ot,at){const pt=c.attributes,mt=G.attributes;let F=0;const K=ot.getAttributes();for(const Y in K)if(K[Y].location>=0){const bt=pt[Y];let B=mt[Y];if(B===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(B=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(B=C.instanceColor)),bt===void 0||bt.attribute!==B||B&&bt.data!==B.data)return!0;F++}return c.attributesNum!==F||c.index!==at}function b(C,G,ot,at){const pt={},mt=G.attributes;let F=0;const K=ot.getAttributes();for(const Y in K)if(K[Y].location>=0){let bt=mt[Y];bt===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(bt=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(bt=C.instanceColor));const B={};B.attribute=bt,bt&&bt.data&&(B.data=bt.data),pt[Y]=B,F++}c.attributes=pt,c.attributesNum=F,c.index=at}function E(){const C=c.newAttributes;for(let G=0,ot=C.length;G<ot;G++)C[G]=0}function S(C){v(C,0)}function v(C,G){const ot=c.newAttributes,at=c.enabledAttributes,pt=c.attributeDivisors;ot[C]=1,at[C]===0&&(r.enableVertexAttribArray(C),at[C]=1),pt[C]!==G&&(r.vertexAttribDivisor(C,G),pt[C]=G)}function N(){const C=c.newAttributes,G=c.enabledAttributes;for(let ot=0,at=G.length;ot<at;ot++)G[ot]!==C[ot]&&(r.disableVertexAttribArray(ot),G[ot]=0)}function U(C,G,ot,at,pt,mt,F){F===!0?r.vertexAttribIPointer(C,G,ot,pt,mt):r.vertexAttribPointer(C,G,ot,at,pt,mt)}function T(C,G,ot,at){E();const pt=at.attributes,mt=ot.getAttributes(),F=G.defaultAttributeValues;for(const K in mt){const Y=mt[K];if(Y.location>=0){let xt=pt[K];if(xt===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(xt=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(xt=C.instanceColor)),xt!==void 0){const bt=xt.normalized,B=xt.itemSize,et=t.get(xt);if(et===void 0)continue;const St=et.buffer,Q=et.type,ut=et.bytesPerElement,Et=Q===r.INT||Q===r.UNSIGNED_INT||xt.gpuType===Rd;if(xt.isInterleavedBufferAttribute){const yt=xt.data,Ht=yt.stride,Ft=xt.offset;if(yt.isInstancedInterleavedBuffer){for(let ne=0;ne<Y.locationSize;ne++)v(Y.location+ne,yt.meshPerAttribute);C.isInstancedMesh!==!0&&at._maxInstanceCount===void 0&&(at._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let ne=0;ne<Y.locationSize;ne++)S(Y.location+ne);r.bindBuffer(r.ARRAY_BUFFER,St);for(let ne=0;ne<Y.locationSize;ne++)U(Y.location+ne,B/Y.locationSize,Q,bt,Ht*ut,(Ft+B/Y.locationSize*ne)*ut,Et)}else{if(xt.isInstancedBufferAttribute){for(let yt=0;yt<Y.locationSize;yt++)v(Y.location+yt,xt.meshPerAttribute);C.isInstancedMesh!==!0&&at._maxInstanceCount===void 0&&(at._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let yt=0;yt<Y.locationSize;yt++)S(Y.location+yt);r.bindBuffer(r.ARRAY_BUFFER,St);for(let yt=0;yt<Y.locationSize;yt++)U(Y.location+yt,B/Y.locationSize,Q,bt,B*ut,B/Y.locationSize*yt*ut,Et)}}else if(F!==void 0){const bt=F[K];if(bt!==void 0)switch(bt.length){case 2:r.vertexAttrib2fv(Y.location,bt);break;case 3:r.vertexAttrib3fv(Y.location,bt);break;case 4:r.vertexAttrib4fv(Y.location,bt);break;default:r.vertexAttrib1fv(Y.location,bt)}}}}N()}function I(){V();for(const C in s){const G=s[C];for(const ot in G){const at=G[ot];for(const pt in at)g(at[pt].object),delete at[pt];delete G[ot]}delete s[C]}}function P(C){if(s[C.id]===void 0)return;const G=s[C.id];for(const ot in G){const at=G[ot];for(const pt in at)g(at[pt].object),delete at[pt];delete G[ot]}delete s[C.id]}function L(C){for(const G in s){const ot=s[G];if(ot[C.id]===void 0)continue;const at=ot[C.id];for(const pt in at)g(at[pt].object),delete at[pt];delete ot[C.id]}}function V(){w(),f=!0,c!==l&&(c=l,m(c.object))}function w(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:V,resetDefaultState:w,dispose:I,releaseStatesOfGeometry:P,releaseStatesOfProgram:L,initAttributes:E,enableAttribute:S,disableUnusedAttributes:N}}function MT(r,t,i){let s;function l(m){s=m}function c(m,g){r.drawArrays(s,m,g),i.update(g,s,1)}function f(m,g,_){_!==0&&(r.drawArraysInstanced(s,m,g,_),i.update(g,s,_))}function h(m,g,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,g,0,_);let y=0;for(let b=0;b<_;b++)y+=g[b];i.update(y,s,1)}function p(m,g,_,x){if(_===0)return;const y=t.get("WEBGL_multi_draw");if(y===null)for(let b=0;b<m.length;b++)f(m[b],g[b],x[b]);else{y.multiDrawArraysInstancedWEBGL(s,m,0,g,0,x,0,_);let b=0;for(let E=0;E<_;E++)b+=g[E]*x[E];i.update(b,s,1)}}this.setMode=l,this.render=c,this.renderInstances=f,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function ET(r,t,i,s){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");l=r.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(L){return!(L!==bi&&s.convert(L)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(L){const V=L===Fo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==ua&&s.convert(L)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==ra&&!V)}function p(L){if(L==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const g=p(m);g!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const _=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),y=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),b=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_TEXTURE_SIZE),S=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),v=r.getParameter(r.MAX_VERTEX_ATTRIBS),N=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),U=r.getParameter(r.MAX_VARYING_VECTORS),T=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),I=b>0,P=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:f,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:_,reverseDepthBuffer:x,maxTextures:y,maxVertexTextures:b,maxTextureSize:E,maxCubemapSize:S,maxAttributes:v,maxVertexUniforms:N,maxVaryings:U,maxFragmentUniforms:T,vertexTextures:I,maxSamples:P}}function bT(r){const t=this;let i=null,s=0,l=!1,c=!1;const f=new ka,h=new oe,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,x){const y=_.length!==0||x||s!==0||l;return l=x,s=_.length,y},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(_,x){i=g(_,x,0)},this.setState=function(_,x,y){const b=_.clippingPlanes,E=_.clipIntersection,S=_.clipShadows,v=r.get(_);if(!l||b===null||b.length===0||c&&!S)c?g(null):m();else{const N=c?0:s,U=N*4;let T=v.clippingState||null;p.value=T,T=g(b,x,U,y);for(let I=0;I!==U;++I)T[I]=i[I];v.clippingState=T,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=N}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function g(_,x,y,b){const E=_!==null?_.length:0;let S=null;if(E!==0){if(S=p.value,b!==!0||S===null){const v=y+E*4,N=x.matrixWorldInverse;h.getNormalMatrix(N),(S===null||S.length<v)&&(S=new Float32Array(v));for(let U=0,T=y;U!==E;++U,T+=4)f.copy(_[U]).applyMatrix4(N,h),f.normal.toArray(S,T),S[T+3]=f.constant}p.value=S,p.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,S}}function TT(r){let t=new WeakMap;function i(f,h){return h===Wh?f.mapping=Cr:h===qh&&(f.mapping=wr),f}function s(f){if(f&&f.isTexture){const h=f.mapping;if(h===Wh||h===qh)if(t.has(f)){const p=t.get(f).texture;return i(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const m=new zM(p.height);return m.fromEquirectangularTexture(r,f),t.set(f,m),f.addEventListener("dispose",l),i(m.texture,f.mapping)}else return null}}return f}function l(f){const h=f.target;h.removeEventListener("dispose",l);const p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function c(){t=new WeakMap}return{get:s,dispose:c}}class dv extends uv{constructor(t=-1,i=1,s=1,l=-1,c=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=f,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,c,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-t,f=s+t,h=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,f=c+m*this.view.width,h-=g*this.view.offsetY,p=h-g*this.view.height}this.projectionMatrix.makeOrthographic(c,f,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const Mr=4,a0=[.125,.215,.35,.446,.526,.582],Ss=20,Rh=new dv,s0=new Se;let Ch=null,wh=0,Dh=0,Uh=!1;const xs=(1+Math.sqrt(5))/2,yr=1/xs,r0=[new tt(-xs,yr,0),new tt(xs,yr,0),new tt(-yr,0,xs),new tt(yr,0,xs),new tt(0,xs,-yr),new tt(0,xs,yr),new tt(-1,1,-1),new tt(1,1,-1),new tt(-1,1,1),new tt(1,1,1)];class o0{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,s=.1,l=100){Ch=this._renderer.getRenderTarget(),wh=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel(),Uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,s,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=u0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=c0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ch,wh,Dh),this._renderer.xr.enabled=Uh,t.scissorTest=!1,vc(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===Cr||t.mapping===wr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ch=this._renderer.getRenderTarget(),wh=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel(),Uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:Fo,format:bi,colorSpace:Lr,depthBuffer:!1},l=l0(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=l0(t,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=AT(c)),this._blurMaterial=RT(c,t,i)}return l}_compileMaterial(t){const i=new la(this._lodPlanes[0],t);this._renderer.compile(i,Rh)}_sceneToCubeUV(t,i,s,l){const h=new hi(90,1,i,s),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],g=this._renderer,_=g.autoClear,x=g.toneMapping;g.getClearColor(s0),g.toneMapping=Wa,g.autoClear=!1;const y=new rv({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1}),b=new la(new ko,y);let E=!1;const S=t.background;S?S.isColor&&(y.color.copy(S),t.background=null,E=!0):(y.color.copy(s0),E=!0);for(let v=0;v<6;v++){const N=v%3;N===0?(h.up.set(0,p[v],0),h.lookAt(m[v],0,0)):N===1?(h.up.set(0,0,p[v]),h.lookAt(0,m[v],0)):(h.up.set(0,p[v],0),h.lookAt(0,0,m[v]));const U=this._cubeSize;vc(l,N*U,v>2?U:0,U,U),g.setRenderTarget(l),E&&g.render(b,h),g.render(t,h)}b.geometry.dispose(),b.material.dispose(),g.toneMapping=x,g.autoClear=_,t.background=S}_textureToCubeUV(t,i){const s=this._renderer,l=t.mapping===Cr||t.mapping===wr;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=u0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=c0());const c=l?this._cubemapMaterial:this._equirectMaterial,f=new la(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=t;const p=this._cubeSize;vc(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(f,Rh)}_applyPMREM(t){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const f=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),h=r0[(l-c-1)%r0.length];this._blur(t,c-1,c,f,h)}i.autoClear=s}_blur(t,i,s,l,c){const f=this._pingPongRenderTarget;this._halfBlur(t,f,i,s,l,"latitudinal",c),this._halfBlur(f,t,s,s,l,"longitudinal",c)}_halfBlur(t,i,s,l,c,f,h){const p=this._renderer,m=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,_=new la(this._lodPlanes[l],m),x=m.uniforms,y=this._sizeLods[s]-1,b=isFinite(c)?Math.PI/(2*y):2*Math.PI/(2*Ss-1),E=c/b,S=isFinite(c)?1+Math.floor(g*E):Ss;S>Ss&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Ss}`);const v=[];let N=0;for(let L=0;L<Ss;++L){const V=L/E,w=Math.exp(-V*V/2);v.push(w),L===0?N+=w:L<S&&(N+=2*w)}for(let L=0;L<v.length;L++)v[L]=v[L]/N;x.envMap.value=t.texture,x.samples.value=S,x.weights.value=v,x.latitudinal.value=f==="latitudinal",h&&(x.poleAxis.value=h);const{_lodMax:U}=this;x.dTheta.value=b,x.mipInt.value=U-s;const T=this._sizeLods[l],I=3*T*(l>U-Mr?l-U+Mr:0),P=4*(this._cubeSize-T);vc(i,I,P,3*T,2*T),p.setRenderTarget(i),p.render(_,Rh)}}function AT(r){const t=[],i=[],s=[];let l=r;const c=r-Mr+1+a0.length;for(let f=0;f<c;f++){const h=Math.pow(2,l);i.push(h);let p=1/h;f>r-Mr?p=a0[f-r+Mr-1]:f===0&&(p=0),s.push(p);const m=1/(h-2),g=-m,_=1+m,x=[g,g,_,g,_,_,g,g,_,_,g,_],y=6,b=6,E=3,S=2,v=1,N=new Float32Array(E*b*y),U=new Float32Array(S*b*y),T=new Float32Array(v*b*y);for(let P=0;P<y;P++){const L=P%3*2/3-1,V=P>2?0:-1,w=[L,V,0,L+2/3,V,0,L+2/3,V+1,0,L,V,0,L+2/3,V+1,0,L,V+1,0];N.set(w,E*b*P),U.set(x,S*b*P);const C=[P,P,P,P,P,P];T.set(C,v*b*P)}const I=new di;I.setAttribute("position",new Li(N,E)),I.setAttribute("uv",new Li(U,S)),I.setAttribute("faceIndex",new Li(T,v)),t.push(I),l>Mr&&l--}return{lodPlanes:t,sizeLods:i,sigmas:s}}function l0(r,t,i){const s=new Ts(r,t,i);return s.texture.mapping=Fc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function vc(r,t,i,s,l){r.viewport.set(t,i,s,l),r.scissor.set(t,i,s,l)}function RT(r,t,i){const s=new Float32Array(Ss),l=new tt(0,1,0);return new Ya({name:"SphericalGaussianBlur",defines:{n:Ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Od(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ja,depthTest:!1,depthWrite:!1})}function c0(){return new Ya({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Od(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ja,depthTest:!1,depthWrite:!1})}function u0(){return new Ya({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Od(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ja,depthTest:!1,depthWrite:!1})}function Od(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function CT(r){let t=new WeakMap,i=null;function s(h){if(h&&h.isTexture){const p=h.mapping,m=p===Wh||p===qh,g=p===Cr||p===wr;if(m||g){let _=t.get(h);const x=_!==void 0?_.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return i===null&&(i=new o0(r)),_=m?i.fromEquirectangular(h,_):i.fromCubemap(h,_),_.texture.pmremVersion=h.pmremVersion,t.set(h,_),_.texture;if(_!==void 0)return _.texture;{const y=h.image;return m&&y&&y.height>0||g&&y&&l(y)?(i===null&&(i=new o0(r)),_=m?i.fromEquirectangular(h):i.fromCubemap(h),_.texture.pmremVersion=h.pmremVersion,t.set(h,_),h.addEventListener("dispose",c),_.texture):null}}}return h}function l(h){let p=0;const m=6;for(let g=0;g<m;g++)h[g]!==void 0&&p++;return p===m}function c(h){const p=h.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function wT(r){const t={};function i(s){if(t[s]!==void 0)return t[s];let l;switch(s){case"WEBGL_depth_texture":l=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=r.getExtension(s)}return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&zo("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function DT(r,t,i,s){const l={},c=new WeakMap;function f(_){const x=_.target;x.index!==null&&t.remove(x.index);for(const b in x.attributes)t.remove(x.attributes[b]);for(const b in x.morphAttributes){const E=x.morphAttributes[b];for(let S=0,v=E.length;S<v;S++)t.remove(E[S])}x.removeEventListener("dispose",f),delete l[x.id];const y=c.get(x);y&&(t.remove(y),c.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function h(_,x){return l[x.id]===!0||(x.addEventListener("dispose",f),l[x.id]=!0,i.memory.geometries++),x}function p(_){const x=_.attributes;for(const b in x)t.update(x[b],r.ARRAY_BUFFER);const y=_.morphAttributes;for(const b in y){const E=y[b];for(let S=0,v=E.length;S<v;S++)t.update(E[S],r.ARRAY_BUFFER)}}function m(_){const x=[],y=_.index,b=_.attributes.position;let E=0;if(y!==null){const N=y.array;E=y.version;for(let U=0,T=N.length;U<T;U+=3){const I=N[U+0],P=N[U+1],L=N[U+2];x.push(I,P,P,L,L,I)}}else if(b!==void 0){const N=b.array;E=b.version;for(let U=0,T=N.length/3-1;U<T;U+=3){const I=U+0,P=U+1,L=U+2;x.push(I,P,P,L,L,I)}}else return;const S=new(ev(x)?lv:ov)(x,1);S.version=E;const v=c.get(_);v&&t.remove(v),c.set(_,S)}function g(_){const x=c.get(_);if(x){const y=_.index;y!==null&&x.version<y.version&&m(_)}else m(_);return c.get(_)}return{get:h,update:p,getWireframeAttribute:g}}function UT(r,t,i){let s;function l(x){s=x}let c,f;function h(x){c=x.type,f=x.bytesPerElement}function p(x,y){r.drawElements(s,y,c,x*f),i.update(y,s,1)}function m(x,y,b){b!==0&&(r.drawElementsInstanced(s,y,c,x*f,b),i.update(y,s,b))}function g(x,y,b){if(b===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,y,0,c,x,0,b);let S=0;for(let v=0;v<b;v++)S+=y[v];i.update(S,s,1)}function _(x,y,b,E){if(b===0)return;const S=t.get("WEBGL_multi_draw");if(S===null)for(let v=0;v<x.length;v++)m(x[v]/f,y[v],E[v]);else{S.multiDrawElementsInstancedWEBGL(s,y,0,c,x,0,E,0,b);let v=0;for(let N=0;N<b;N++)v+=y[N]*E[N];i.update(v,s,1)}}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=m,this.renderMultiDraw=g,this.renderMultiDrawInstances=_}function NT(r){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,f,h){switch(i.calls++,f){case r.TRIANGLES:i.triangles+=h*(c/3);break;case r.LINES:i.lines+=h*(c/2);break;case r.LINE_STRIP:i.lines+=h*(c-1);break;case r.LINE_LOOP:i.lines+=h*c;break;case r.POINTS:i.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",f);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function LT(r,t,i){const s=new WeakMap,l=new Je;function c(f,h,p){const m=f.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=g!==void 0?g.length:0;let x=s.get(h);if(x===void 0||x.count!==_){let C=function(){V.dispose(),s.delete(h),h.removeEventListener("dispose",C)};var y=C;x!==void 0&&x.texture.dispose();const b=h.morphAttributes.position!==void 0,E=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,v=h.morphAttributes.position||[],N=h.morphAttributes.normal||[],U=h.morphAttributes.color||[];let T=0;b===!0&&(T=1),E===!0&&(T=2),S===!0&&(T=3);let I=h.attributes.position.count*T,P=1;I>t.maxTextureSize&&(P=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);const L=new Float32Array(I*P*4*_),V=new iv(L,I,P,_);V.type=ra,V.needsUpdate=!0;const w=T*4;for(let G=0;G<_;G++){const ot=v[G],at=N[G],pt=U[G],mt=I*P*4*G;for(let F=0;F<ot.count;F++){const K=F*w;b===!0&&(l.fromBufferAttribute(ot,F),L[mt+K+0]=l.x,L[mt+K+1]=l.y,L[mt+K+2]=l.z,L[mt+K+3]=0),E===!0&&(l.fromBufferAttribute(at,F),L[mt+K+4]=l.x,L[mt+K+5]=l.y,L[mt+K+6]=l.z,L[mt+K+7]=0),S===!0&&(l.fromBufferAttribute(pt,F),L[mt+K+8]=l.x,L[mt+K+9]=l.y,L[mt+K+10]=l.z,L[mt+K+11]=pt.itemSize===4?l.w:1)}}x={count:_,texture:V,size:new ce(I,P)},s.set(h,x),h.addEventListener("dispose",C)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)p.getUniforms().setValue(r,"morphTexture",f.morphTexture,i);else{let b=0;for(let S=0;S<m.length;S++)b+=m[S];const E=h.morphTargetsRelative?1:1-b;p.getUniforms().setValue(r,"morphTargetBaseInfluence",E),p.getUniforms().setValue(r,"morphTargetInfluences",m)}p.getUniforms().setValue(r,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(r,"morphTargetsTextureSize",x.size)}return{update:c}}function OT(r,t,i,s){let l=new WeakMap;function c(p){const m=s.render.frame,g=p.geometry,_=t.get(p,g);if(l.get(_)!==m&&(t.update(_),l.set(_,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==m&&(i.update(p.instanceMatrix,r.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,r.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const x=p.skeleton;l.get(x)!==m&&(x.update(),l.set(x,m))}return _}function f(){l=new WeakMap}function h(p){const m=p.target;m.removeEventListener("dispose",h),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:f}}class pv extends Xn{constructor(t,i,s,l,c,f,h,p,m,g=Tr){if(g!==Tr&&g!==Ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&g===Tr&&(s=bs),s===void 0&&g===Ur&&(s=Dr),super(null,l,c,f,h,p,g,s,m),this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=h!==void 0?h:Ti,this.minFilter=p!==void 0?p:Ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const mv=new Xn,f0=new pv(1,1),gv=new iv,_v=new yM,vv=new fv,h0=[],d0=[],p0=new Float32Array(16),m0=new Float32Array(9),g0=new Float32Array(4);function Pr(r,t,i){const s=r[0];if(s<=0||s>0)return r;const l=t*i;let c=h0[l];if(c===void 0&&(c=new Float32Array(l),h0[l]=c),t!==0){s.toArray(c,0);for(let f=1,h=0;f!==t;++f)h+=i,r[f].toArray(c,h)}return c}function fn(r,t){if(r.length!==t.length)return!1;for(let i=0,s=r.length;i<s;i++)if(r[i]!==t[i])return!1;return!0}function hn(r,t){for(let i=0,s=t.length;i<s;i++)r[i]=t[i]}function kc(r,t){let i=d0[t];i===void 0&&(i=new Int32Array(t),d0[t]=i);for(let s=0;s!==t;++s)i[s]=r.allocateTextureUnit();return i}function PT(r,t){const i=this.cache;i[0]!==t&&(r.uniform1f(this.addr,t),i[0]=t)}function zT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(fn(i,t))return;r.uniform2fv(this.addr,t),hn(i,t)}}function BT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(fn(i,t))return;r.uniform3fv(this.addr,t),hn(i,t)}}function IT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(fn(i,t))return;r.uniform4fv(this.addr,t),hn(i,t)}}function FT(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(fn(i,t))return;r.uniformMatrix2fv(this.addr,!1,t),hn(i,t)}else{if(fn(i,s))return;g0.set(s),r.uniformMatrix2fv(this.addr,!1,g0),hn(i,s)}}function HT(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(fn(i,t))return;r.uniformMatrix3fv(this.addr,!1,t),hn(i,t)}else{if(fn(i,s))return;m0.set(s),r.uniformMatrix3fv(this.addr,!1,m0),hn(i,s)}}function GT(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(fn(i,t))return;r.uniformMatrix4fv(this.addr,!1,t),hn(i,t)}else{if(fn(i,s))return;p0.set(s),r.uniformMatrix4fv(this.addr,!1,p0),hn(i,s)}}function VT(r,t){const i=this.cache;i[0]!==t&&(r.uniform1i(this.addr,t),i[0]=t)}function kT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(fn(i,t))return;r.uniform2iv(this.addr,t),hn(i,t)}}function XT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(fn(i,t))return;r.uniform3iv(this.addr,t),hn(i,t)}}function jT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(fn(i,t))return;r.uniform4iv(this.addr,t),hn(i,t)}}function WT(r,t){const i=this.cache;i[0]!==t&&(r.uniform1ui(this.addr,t),i[0]=t)}function qT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(fn(i,t))return;r.uniform2uiv(this.addr,t),hn(i,t)}}function YT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(fn(i,t))return;r.uniform3uiv(this.addr,t),hn(i,t)}}function ZT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(fn(i,t))return;r.uniform4uiv(this.addr,t),hn(i,t)}}function KT(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let c;this.type===r.SAMPLER_2D_SHADOW?(f0.compareFunction=tv,c=f0):c=mv,i.setTexture2D(t||c,l)}function QT(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||_v,l)}function JT(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(t||vv,l)}function $T(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||gv,l)}function t1(r){switch(r){case 5126:return PT;case 35664:return zT;case 35665:return BT;case 35666:return IT;case 35674:return FT;case 35675:return HT;case 35676:return GT;case 5124:case 35670:return VT;case 35667:case 35671:return kT;case 35668:case 35672:return XT;case 35669:case 35673:return jT;case 5125:return WT;case 36294:return qT;case 36295:return YT;case 36296:return ZT;case 35678:case 36198:case 36298:case 36306:case 35682:return KT;case 35679:case 36299:case 36307:return QT;case 35680:case 36300:case 36308:case 36293:return JT;case 36289:case 36303:case 36311:case 36292:return $T}}function e1(r,t){r.uniform1fv(this.addr,t)}function n1(r,t){const i=Pr(t,this.size,2);r.uniform2fv(this.addr,i)}function i1(r,t){const i=Pr(t,this.size,3);r.uniform3fv(this.addr,i)}function a1(r,t){const i=Pr(t,this.size,4);r.uniform4fv(this.addr,i)}function s1(r,t){const i=Pr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function r1(r,t){const i=Pr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function o1(r,t){const i=Pr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function l1(r,t){r.uniform1iv(this.addr,t)}function c1(r,t){r.uniform2iv(this.addr,t)}function u1(r,t){r.uniform3iv(this.addr,t)}function f1(r,t){r.uniform4iv(this.addr,t)}function h1(r,t){r.uniform1uiv(this.addr,t)}function d1(r,t){r.uniform2uiv(this.addr,t)}function p1(r,t){r.uniform3uiv(this.addr,t)}function m1(r,t){r.uniform4uiv(this.addr,t)}function g1(r,t,i){const s=this.cache,l=t.length,c=kc(i,l);fn(s,c)||(r.uniform1iv(this.addr,c),hn(s,c));for(let f=0;f!==l;++f)i.setTexture2D(t[f]||mv,c[f])}function _1(r,t,i){const s=this.cache,l=t.length,c=kc(i,l);fn(s,c)||(r.uniform1iv(this.addr,c),hn(s,c));for(let f=0;f!==l;++f)i.setTexture3D(t[f]||_v,c[f])}function v1(r,t,i){const s=this.cache,l=t.length,c=kc(i,l);fn(s,c)||(r.uniform1iv(this.addr,c),hn(s,c));for(let f=0;f!==l;++f)i.setTextureCube(t[f]||vv,c[f])}function x1(r,t,i){const s=this.cache,l=t.length,c=kc(i,l);fn(s,c)||(r.uniform1iv(this.addr,c),hn(s,c));for(let f=0;f!==l;++f)i.setTexture2DArray(t[f]||gv,c[f])}function y1(r){switch(r){case 5126:return e1;case 35664:return n1;case 35665:return i1;case 35666:return a1;case 35674:return s1;case 35675:return r1;case 35676:return o1;case 5124:case 35670:return l1;case 35667:case 35671:return c1;case 35668:case 35672:return u1;case 35669:case 35673:return f1;case 5125:return h1;case 36294:return d1;case 36295:return p1;case 36296:return m1;case 35678:case 36198:case 36298:case 36306:case 35682:return g1;case 35679:case 36299:case 36307:return _1;case 35680:case 36300:case 36308:case 36293:return v1;case 36289:case 36303:case 36311:case 36292:return x1}}class S1{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=t1(i.type)}}class M1{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=y1(i.type)}}class E1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let c=0,f=l.length;c!==f;++c){const h=l[c];h.setValue(t,i[h.id],s)}}}const Nh=/(\w+)(\])?(\[|\.)?/g;function _0(r,t){r.seq.push(t),r.map[t.id]=t}function b1(r,t,i){const s=r.name,l=s.length;for(Nh.lastIndex=0;;){const c=Nh.exec(s),f=Nh.lastIndex;let h=c[1];const p=c[2]==="]",m=c[3];if(p&&(h=h|0),m===void 0||m==="["&&f+2===l){_0(i,m===void 0?new S1(h,r,t):new M1(h,r,t));break}else{let _=i.map[h];_===void 0&&(_=new E1(h),_0(i,_)),i=_}}}class Lc{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=t.getActiveUniform(i,l),f=t.getUniformLocation(i,c.name);b1(c,f,this)}}setValue(t,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let c=0,f=i.length;c!==f;++c){const h=i[c],p=s[h.id];p.needsUpdate!==!1&&h.setValue(t,p.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,c=t.length;l!==c;++l){const f=t[l];f.id in i&&s.push(f)}return s}}function v0(r,t,i){const s=r.createShader(t);return r.shaderSource(s,i),r.compileShader(s),s}const T1=37297;let A1=0;function R1(r,t){const i=r.split(`
`),s=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let f=l;f<c;f++){const h=f+1;s.push(`${h===t?">":" "} ${h}: ${i[f]}`)}return s.join(`
`)}const x0=new oe;function C1(r){be._getMatrix(x0,be.workingColorSpace,r);const t=`mat3( ${x0.elements.map(i=>i.toFixed(4))} )`;switch(be.getTransfer(r)){case Hc:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function y0(r,t,i){const s=r.getShaderParameter(t,r.COMPILE_STATUS),l=r.getShaderInfoLog(t).trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const f=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+R1(r.getShaderSource(t),f)}else return l}function w1(r,t){const i=C1(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function D1(r,t){let i;switch(t){case jS:i="Linear";break;case WS:i="Reinhard";break;case qS:i="Cineon";break;case YS:i="ACESFilmic";break;case KS:i="AgX";break;case QS:i="Neutral";break;case ZS:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const xc=new tt;function U1(){be.getLuminanceCoefficients(xc);const r=xc.x.toFixed(4),t=xc.y.toFixed(4),i=xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N1(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function L1(r){const t=[];for(const i in r){const s=r[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function O1(r,t){const i={},s=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=r.getActiveAttrib(t,l),f=c.name;let h=1;c.type===r.FLOAT_MAT2&&(h=2),c.type===r.FLOAT_MAT3&&(h=3),c.type===r.FLOAT_MAT4&&(h=4),i[f]={type:c.type,location:r.getAttribLocation(t,f),locationSize:h}}return i}function Bo(r){return r!==""}function S0(r,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function M0(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const P1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ed(r){return r.replace(P1,B1)}const z1=new Map;function B1(r,t){let i=le[t];if(i===void 0){const s=z1.get(t);if(s!==void 0)i=le[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("Can not resolve #include <"+t+">")}return Ed(i)}const I1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function E0(r){return r.replace(I1,F1)}function F1(r,t,i,s){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function b0(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function H1(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===G0?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===bS?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===aa&&(t="SHADOWMAP_TYPE_VSM"),t}function G1(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Cr:case wr:t="ENVMAP_TYPE_CUBE";break;case Fc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function V1(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case wr:t="ENVMAP_MODE_REFRACTION";break}return t}function k1(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case V0:t="ENVMAP_BLENDING_MULTIPLY";break;case kS:t="ENVMAP_BLENDING_MIX";break;case XS:t="ENVMAP_BLENDING_ADD";break}return t}function X1(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function j1(r,t,i,s){const l=r.getContext(),c=i.defines;let f=i.vertexShader,h=i.fragmentShader;const p=H1(i),m=G1(i),g=V1(i),_=k1(i),x=X1(i),y=N1(i),b=L1(c),E=l.createProgram();let S,v,N=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Bo).join(`
`),S.length>0&&(S+=`
`),v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Bo).join(`
`),v.length>0&&(v+=`
`)):(S=[b0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),v=[b0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+g:"",i.envMap?"#define "+_:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Wa?"#define TONE_MAPPING":"",i.toneMapping!==Wa?le.tonemapping_pars_fragment:"",i.toneMapping!==Wa?D1("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,w1("linearToOutputTexel",i.outputColorSpace),U1(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Bo).join(`
`)),f=Ed(f),f=S0(f,i),f=M0(f,i),h=Ed(h),h=S0(h,i),h=M0(h,i),f=E0(f),h=E0(h),i.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,S=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,v=["#define varying in",i.glslVersion===B_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===B_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const U=N+S+f,T=N+v+h,I=v0(l,l.VERTEX_SHADER,U),P=v0(l,l.FRAGMENT_SHADER,T);l.attachShader(E,I),l.attachShader(E,P),i.index0AttributeName!==void 0?l.bindAttribLocation(E,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(E,0,"position"),l.linkProgram(E);function L(G){if(r.debug.checkShaderErrors){const ot=l.getProgramInfoLog(E).trim(),at=l.getShaderInfoLog(I).trim(),pt=l.getShaderInfoLog(P).trim();let mt=!0,F=!0;if(l.getProgramParameter(E,l.LINK_STATUS)===!1)if(mt=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,E,I,P);else{const K=y0(l,I,"vertex"),Y=y0(l,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(E,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+ot+`
`+K+`
`+Y)}else ot!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ot):(at===""||pt==="")&&(F=!1);F&&(G.diagnostics={runnable:mt,programLog:ot,vertexShader:{log:at,prefix:S},fragmentShader:{log:pt,prefix:v}})}l.deleteShader(I),l.deleteShader(P),V=new Lc(l,E),w=O1(l,E)}let V;this.getUniforms=function(){return V===void 0&&L(this),V};let w;this.getAttributes=function(){return w===void 0&&L(this),w};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(E,T1)),C},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(E),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=A1++,this.cacheKey=t,this.usedTimes=1,this.program=E,this.vertexShader=I,this.fragmentShader=P,this}let W1=0;class q1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,s=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),f=this._getShaderCacheForMaterial(t);return f.has(l)===!1&&(f.add(l),l.usedTimes++),f.has(c)===!1&&(f.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new Y1(t),i.set(t,s)),s}}class Y1{constructor(t){this.id=W1++,this.code=t,this.usedTimes=0}}function Z1(r,t,i,s,l,c,f){const h=new av,p=new q1,m=new Set,g=[],_=l.logarithmicDepthBuffer,x=l.vertexTextures;let y=l.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(w){return m.add(w),w===0?"uv":`uv${w}`}function S(w,C,G,ot,at){const pt=ot.fog,mt=at.geometry,F=w.isMeshStandardMaterial?ot.environment:null,K=(w.isMeshStandardMaterial?i:t).get(w.envMap||F),Y=K&&K.mapping===Fc?K.image.height:null,xt=b[w.type];w.precision!==null&&(y=l.getMaxPrecision(w.precision),y!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",y,"instead."));const bt=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,B=bt!==void 0?bt.length:0;let et=0;mt.morphAttributes.position!==void 0&&(et=1),mt.morphAttributes.normal!==void 0&&(et=2),mt.morphAttributes.color!==void 0&&(et=3);let St,Q,ut,Et;if(xt){const Ee=Ui[xt];St=Ee.vertexShader,Q=Ee.fragmentShader}else St=w.vertexShader,Q=w.fragmentShader,p.update(w),ut=p.getVertexShaderID(w),Et=p.getFragmentShaderID(w);const yt=r.getRenderTarget(),Ht=r.state.buffers.depth.getReversed(),Ft=at.isInstancedMesh===!0,ne=at.isBatchedMesh===!0,Le=!!w.map,fe=!!w.matcap,Xe=!!K,q=!!w.aoMap,bn=!!w.lightMap,ue=!!w.bumpMap,me=!!w.normalMap,Zt=!!w.displacementMap,we=!!w.emissiveMap,qt=!!w.metalnessMap,z=!!w.roughnessMap,R=w.anisotropy>0,it=w.clearcoat>0,ht=w.dispersion>0,Mt=w.iridescence>0,gt=w.sheen>0,Xt=w.transmission>0,Ut=R&&!!w.anisotropyMap,Pt=it&&!!w.clearcoatMap,ge=it&&!!w.clearcoatNormalMap,At=it&&!!w.clearcoatRoughnessMap,zt=Mt&&!!w.iridescenceMap,Yt=Mt&&!!w.iridescenceThicknessMap,jt=gt&&!!w.sheenColorMap,Ot=gt&&!!w.sheenRoughnessMap,Jt=!!w.specularMap,ae=!!w.specularColorMap,Oe=!!w.specularIntensityMap,X=Xt&&!!w.transmissionMap,Rt=Xt&&!!w.thicknessMap,ct=!!w.gradientMap,vt=!!w.alphaMap,Ct=w.alphaTest>0,Nt=!!w.alphaHash,$t=!!w.extensions;let je=Wa;w.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(je=r.toneMapping);const on={shaderID:xt,shaderType:w.type,shaderName:w.name,vertexShader:St,fragmentShader:Q,defines:w.defines,customVertexShaderID:ut,customFragmentShaderID:Et,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:y,batching:ne,batchingColor:ne&&at._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&at.instanceColor!==null,instancingMorph:Ft&&at.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:yt===null?r.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Lr,alphaToCoverage:!!w.alphaToCoverage,map:Le,matcap:fe,envMap:Xe,envMapMode:Xe&&K.mapping,envMapCubeUVHeight:Y,aoMap:q,lightMap:bn,bumpMap:ue,normalMap:me,displacementMap:x&&Zt,emissiveMap:we,normalMapObjectSpace:me&&w.normalMapType===nM,normalMapTangentSpace:me&&w.normalMapType===eM,metalnessMap:qt,roughnessMap:z,anisotropy:R,anisotropyMap:Ut,clearcoat:it,clearcoatMap:Pt,clearcoatNormalMap:ge,clearcoatRoughnessMap:At,dispersion:ht,iridescence:Mt,iridescenceMap:zt,iridescenceThicknessMap:Yt,sheen:gt,sheenColorMap:jt,sheenRoughnessMap:Ot,specularMap:Jt,specularColorMap:ae,specularIntensityMap:Oe,transmission:Xt,transmissionMap:X,thicknessMap:Rt,gradientMap:ct,opaque:w.transparent===!1&&w.blending===br&&w.alphaToCoverage===!1,alphaMap:vt,alphaTest:Ct,alphaHash:Nt,combine:w.combine,mapUv:Le&&E(w.map.channel),aoMapUv:q&&E(w.aoMap.channel),lightMapUv:bn&&E(w.lightMap.channel),bumpMapUv:ue&&E(w.bumpMap.channel),normalMapUv:me&&E(w.normalMap.channel),displacementMapUv:Zt&&E(w.displacementMap.channel),emissiveMapUv:we&&E(w.emissiveMap.channel),metalnessMapUv:qt&&E(w.metalnessMap.channel),roughnessMapUv:z&&E(w.roughnessMap.channel),anisotropyMapUv:Ut&&E(w.anisotropyMap.channel),clearcoatMapUv:Pt&&E(w.clearcoatMap.channel),clearcoatNormalMapUv:ge&&E(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&E(w.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&E(w.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&E(w.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&E(w.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&E(w.sheenRoughnessMap.channel),specularMapUv:Jt&&E(w.specularMap.channel),specularColorMapUv:ae&&E(w.specularColorMap.channel),specularIntensityMapUv:Oe&&E(w.specularIntensityMap.channel),transmissionMapUv:X&&E(w.transmissionMap.channel),thicknessMapUv:Rt&&E(w.thicknessMap.channel),alphaMapUv:vt&&E(w.alphaMap.channel),vertexTangents:!!mt.attributes.tangent&&(me||R),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,pointsUvs:at.isPoints===!0&&!!mt.attributes.uv&&(Le||vt),fog:!!pt,useFog:w.fog===!0,fogExp2:!!pt&&pt.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:Ht,skinning:at.isSkinnedMesh===!0,morphTargets:mt.morphAttributes.position!==void 0,morphNormals:mt.morphAttributes.normal!==void 0,morphColors:mt.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:et,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&G.length>0,shadowMapType:r.shadowMap.type,toneMapping:je,decodeVideoTexture:Le&&w.map.isVideoTexture===!0&&be.getTransfer(w.map.colorSpace)===Fe,decodeVideoTextureEmissive:we&&w.emissiveMap.isVideoTexture===!0&&be.getTransfer(w.emissiveMap.colorSpace)===Fe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===sa,flipSided:w.side===kn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:$t&&w.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&w.extensions.multiDraw===!0||ne)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return on.vertexUv1s=m.has(1),on.vertexUv2s=m.has(2),on.vertexUv3s=m.has(3),m.clear(),on}function v(w){const C=[];if(w.shaderID?C.push(w.shaderID):(C.push(w.customVertexShaderID),C.push(w.customFragmentShaderID)),w.defines!==void 0)for(const G in w.defines)C.push(G),C.push(w.defines[G]);return w.isRawShaderMaterial===!1&&(N(C,w),U(C,w),C.push(r.outputColorSpace)),C.push(w.customProgramCacheKey),C.join()}function N(w,C){w.push(C.precision),w.push(C.outputColorSpace),w.push(C.envMapMode),w.push(C.envMapCubeUVHeight),w.push(C.mapUv),w.push(C.alphaMapUv),w.push(C.lightMapUv),w.push(C.aoMapUv),w.push(C.bumpMapUv),w.push(C.normalMapUv),w.push(C.displacementMapUv),w.push(C.emissiveMapUv),w.push(C.metalnessMapUv),w.push(C.roughnessMapUv),w.push(C.anisotropyMapUv),w.push(C.clearcoatMapUv),w.push(C.clearcoatNormalMapUv),w.push(C.clearcoatRoughnessMapUv),w.push(C.iridescenceMapUv),w.push(C.iridescenceThicknessMapUv),w.push(C.sheenColorMapUv),w.push(C.sheenRoughnessMapUv),w.push(C.specularMapUv),w.push(C.specularColorMapUv),w.push(C.specularIntensityMapUv),w.push(C.transmissionMapUv),w.push(C.thicknessMapUv),w.push(C.combine),w.push(C.fogExp2),w.push(C.sizeAttenuation),w.push(C.morphTargetsCount),w.push(C.morphAttributeCount),w.push(C.numDirLights),w.push(C.numPointLights),w.push(C.numSpotLights),w.push(C.numSpotLightMaps),w.push(C.numHemiLights),w.push(C.numRectAreaLights),w.push(C.numDirLightShadows),w.push(C.numPointLightShadows),w.push(C.numSpotLightShadows),w.push(C.numSpotLightShadowsWithMaps),w.push(C.numLightProbes),w.push(C.shadowMapType),w.push(C.toneMapping),w.push(C.numClippingPlanes),w.push(C.numClipIntersection),w.push(C.depthPacking)}function U(w,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),w.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reverseDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),w.push(h.mask)}function T(w){const C=b[w.type];let G;if(C){const ot=Ui[C];G=NM.clone(ot.uniforms)}else G=w.uniforms;return G}function I(w,C){let G;for(let ot=0,at=g.length;ot<at;ot++){const pt=g[ot];if(pt.cacheKey===C){G=pt,++G.usedTimes;break}}return G===void 0&&(G=new j1(r,C,w,c),g.push(G)),G}function P(w){if(--w.usedTimes===0){const C=g.indexOf(w);g[C]=g[g.length-1],g.pop(),w.destroy()}}function L(w){p.remove(w)}function V(){p.dispose()}return{getParameters:S,getProgramCacheKey:v,getUniforms:T,acquireProgram:I,releaseProgram:P,releaseShaderCache:L,programs:g,dispose:V}}function K1(){let r=new WeakMap;function t(f){return r.has(f)}function i(f){let h=r.get(f);return h===void 0&&(h={},r.set(f,h)),h}function s(f){r.delete(f)}function l(f,h,p){r.get(f)[h]=p}function c(){r=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:c}}function Q1(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function T0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function A0(){const r=[];let t=0;const i=[],s=[],l=[];function c(){t=0,i.length=0,s.length=0,l.length=0}function f(_,x,y,b,E,S){let v=r[t];return v===void 0?(v={id:_.id,object:_,geometry:x,material:y,groupOrder:b,renderOrder:_.renderOrder,z:E,group:S},r[t]=v):(v.id=_.id,v.object=_,v.geometry=x,v.material=y,v.groupOrder=b,v.renderOrder=_.renderOrder,v.z=E,v.group=S),t++,v}function h(_,x,y,b,E,S){const v=f(_,x,y,b,E,S);y.transmission>0?s.push(v):y.transparent===!0?l.push(v):i.push(v)}function p(_,x,y,b,E,S){const v=f(_,x,y,b,E,S);y.transmission>0?s.unshift(v):y.transparent===!0?l.unshift(v):i.unshift(v)}function m(_,x){i.length>1&&i.sort(_||Q1),s.length>1&&s.sort(x||T0),l.length>1&&l.sort(x||T0)}function g(){for(let _=t,x=r.length;_<x;_++){const y=r[_];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:h,unshift:p,finish:g,sort:m}}function J1(){let r=new WeakMap;function t(s,l){const c=r.get(s);let f;return c===void 0?(f=new A0,r.set(s,[f])):l>=c.length?(f=new A0,c.push(f)):f=c[l],f}function i(){r=new WeakMap}return{get:t,dispose:i}}function $1(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new tt,color:new Se};break;case"SpotLight":i={position:new tt,direction:new tt,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new tt,color:new Se,distance:0,decay:0};break;case"HemisphereLight":i={direction:new tt,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":i={color:new Se,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return r[t.id]=i,i}}}function tA(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=i,i}}}let eA=0;function nA(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function iA(r){const t=new $1,i=tA(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new tt);const l=new tt,c=new qe,f=new qe;function h(m){let g=0,_=0,x=0;for(let w=0;w<9;w++)s.probe[w].set(0,0,0);let y=0,b=0,E=0,S=0,v=0,N=0,U=0,T=0,I=0,P=0,L=0;m.sort(nA);for(let w=0,C=m.length;w<C;w++){const G=m[w],ot=G.color,at=G.intensity,pt=G.distance,mt=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)g+=ot.r*at,_+=ot.g*at,x+=ot.b*at;else if(G.isLightProbe){for(let F=0;F<9;F++)s.probe[F].addScaledVector(G.sh.coefficients[F],at);L++}else if(G.isDirectionalLight){const F=t.get(G);if(F.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const K=G.shadow,Y=i.get(G);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,s.directionalShadow[y]=Y,s.directionalShadowMap[y]=mt,s.directionalShadowMatrix[y]=G.shadow.matrix,N++}s.directional[y]=F,y++}else if(G.isSpotLight){const F=t.get(G);F.position.setFromMatrixPosition(G.matrixWorld),F.color.copy(ot).multiplyScalar(at),F.distance=pt,F.coneCos=Math.cos(G.angle),F.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),F.decay=G.decay,s.spot[E]=F;const K=G.shadow;if(G.map&&(s.spotLightMap[I]=G.map,I++,K.updateMatrices(G),G.castShadow&&P++),s.spotLightMatrix[E]=K.matrix,G.castShadow){const Y=i.get(G);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,s.spotShadow[E]=Y,s.spotShadowMap[E]=mt,T++}E++}else if(G.isRectAreaLight){const F=t.get(G);F.color.copy(ot).multiplyScalar(at),F.halfWidth.set(G.width*.5,0,0),F.halfHeight.set(0,G.height*.5,0),s.rectArea[S]=F,S++}else if(G.isPointLight){const F=t.get(G);if(F.color.copy(G.color).multiplyScalar(G.intensity),F.distance=G.distance,F.decay=G.decay,G.castShadow){const K=G.shadow,Y=i.get(G);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,Y.shadowCameraNear=K.camera.near,Y.shadowCameraFar=K.camera.far,s.pointShadow[b]=Y,s.pointShadowMap[b]=mt,s.pointShadowMatrix[b]=G.shadow.matrix,U++}s.point[b]=F,b++}else if(G.isHemisphereLight){const F=t.get(G);F.skyColor.copy(G.color).multiplyScalar(at),F.groundColor.copy(G.groundColor).multiplyScalar(at),s.hemi[v]=F,v++}}S>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Lt.LTC_FLOAT_1,s.rectAreaLTC2=Lt.LTC_FLOAT_2):(s.rectAreaLTC1=Lt.LTC_HALF_1,s.rectAreaLTC2=Lt.LTC_HALF_2)),s.ambient[0]=g,s.ambient[1]=_,s.ambient[2]=x;const V=s.hash;(V.directionalLength!==y||V.pointLength!==b||V.spotLength!==E||V.rectAreaLength!==S||V.hemiLength!==v||V.numDirectionalShadows!==N||V.numPointShadows!==U||V.numSpotShadows!==T||V.numSpotMaps!==I||V.numLightProbes!==L)&&(s.directional.length=y,s.spot.length=E,s.rectArea.length=S,s.point.length=b,s.hemi.length=v,s.directionalShadow.length=N,s.directionalShadowMap.length=N,s.pointShadow.length=U,s.pointShadowMap.length=U,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=N,s.pointShadowMatrix.length=U,s.spotLightMatrix.length=T+I-P,s.spotLightMap.length=I,s.numSpotLightShadowsWithMaps=P,s.numLightProbes=L,V.directionalLength=y,V.pointLength=b,V.spotLength=E,V.rectAreaLength=S,V.hemiLength=v,V.numDirectionalShadows=N,V.numPointShadows=U,V.numSpotShadows=T,V.numSpotMaps=I,V.numLightProbes=L,s.version=eA++)}function p(m,g){let _=0,x=0,y=0,b=0,E=0;const S=g.matrixWorldInverse;for(let v=0,N=m.length;v<N;v++){const U=m[v];if(U.isDirectionalLight){const T=s.directional[_];T.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),T.direction.sub(l),T.direction.transformDirection(S),_++}else if(U.isSpotLight){const T=s.spot[y];T.position.setFromMatrixPosition(U.matrixWorld),T.position.applyMatrix4(S),T.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),T.direction.sub(l),T.direction.transformDirection(S),y++}else if(U.isRectAreaLight){const T=s.rectArea[b];T.position.setFromMatrixPosition(U.matrixWorld),T.position.applyMatrix4(S),f.identity(),c.copy(U.matrixWorld),c.premultiply(S),f.extractRotation(c),T.halfWidth.set(U.width*.5,0,0),T.halfHeight.set(0,U.height*.5,0),T.halfWidth.applyMatrix4(f),T.halfHeight.applyMatrix4(f),b++}else if(U.isPointLight){const T=s.point[x];T.position.setFromMatrixPosition(U.matrixWorld),T.position.applyMatrix4(S),x++}else if(U.isHemisphereLight){const T=s.hemi[E];T.direction.setFromMatrixPosition(U.matrixWorld),T.direction.transformDirection(S),E++}}}return{setup:h,setupView:p,state:s}}function R0(r){const t=new iA(r),i=[],s=[];function l(g){m.camera=g,i.length=0,s.length=0}function c(g){i.push(g)}function f(g){s.push(g)}function h(){t.setup(i)}function p(g){t.setupView(i,g)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:t,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:h,setupLightsView:p,pushLight:c,pushShadow:f}}function aA(r){let t=new WeakMap;function i(l,c=0){const f=t.get(l);let h;return f===void 0?(h=new R0(r),t.set(l,[h])):c>=f.length?(h=new R0(r),f.push(h)):h=f[c],h}function s(){t=new WeakMap}return{get:i,dispose:s}}class sA extends Or{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=$S,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class rA extends Or{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const oA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function cA(r,t,i){let s=new Ld;const l=new ce,c=new ce,f=new Je,h=new sA({depthPacking:tM}),p=new rA,m={},g=i.maxTextureSize,_={[qa]:kn,[kn]:qa,[sa]:sa},x=new Ya({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:oA,fragmentShader:lA}),y=x.clone();y.defines.HORIZONTAL_PASS=1;const b=new di;b.setAttribute("position",new Li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new la(b,x),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=G0;let v=this.type;this.render=function(P,L,V){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||P.length===0)return;const w=r.getRenderTarget(),C=r.getActiveCubeFace(),G=r.getActiveMipmapLevel(),ot=r.state;ot.setBlending(ja),ot.buffers.color.setClear(1,1,1,1),ot.buffers.depth.setTest(!0),ot.setScissorTest(!1);const at=v!==aa&&this.type===aa,pt=v===aa&&this.type!==aa;for(let mt=0,F=P.length;mt<F;mt++){const K=P[mt],Y=K.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;l.copy(Y.mapSize);const xt=Y.getFrameExtents();if(l.multiply(xt),c.copy(Y.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(c.x=Math.floor(g/xt.x),l.x=c.x*xt.x,Y.mapSize.x=c.x),l.y>g&&(c.y=Math.floor(g/xt.y),l.y=c.y*xt.y,Y.mapSize.y=c.y)),Y.map===null||at===!0||pt===!0){const B=this.type!==aa?{minFilter:Ti,magFilter:Ti}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Ts(l.x,l.y,B),Y.map.texture.name=K.name+".shadowMap",Y.camera.updateProjectionMatrix()}r.setRenderTarget(Y.map),r.clear();const bt=Y.getViewportCount();for(let B=0;B<bt;B++){const et=Y.getViewport(B);f.set(c.x*et.x,c.y*et.y,c.x*et.z,c.y*et.w),ot.viewport(f),Y.updateMatrices(K,B),s=Y.getFrustum(),T(L,V,Y.camera,K,this.type)}Y.isPointLightShadow!==!0&&this.type===aa&&N(Y,V),Y.needsUpdate=!1}v=this.type,S.needsUpdate=!1,r.setRenderTarget(w,C,G)};function N(P,L){const V=t.update(E);x.defines.VSM_SAMPLES!==P.blurSamples&&(x.defines.VSM_SAMPLES=P.blurSamples,y.defines.VSM_SAMPLES=P.blurSamples,x.needsUpdate=!0,y.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Ts(l.x,l.y)),x.uniforms.shadow_pass.value=P.map.texture,x.uniforms.resolution.value=P.mapSize,x.uniforms.radius.value=P.radius,r.setRenderTarget(P.mapPass),r.clear(),r.renderBufferDirect(L,null,V,x,E,null),y.uniforms.shadow_pass.value=P.mapPass.texture,y.uniforms.resolution.value=P.mapSize,y.uniforms.radius.value=P.radius,r.setRenderTarget(P.map),r.clear(),r.renderBufferDirect(L,null,V,y,E,null)}function U(P,L,V,w){let C=null;const G=V.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(G!==void 0)C=G;else if(C=V.isPointLight===!0?p:h,r.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const ot=C.uuid,at=L.uuid;let pt=m[ot];pt===void 0&&(pt={},m[ot]=pt);let mt=pt[at];mt===void 0&&(mt=C.clone(),pt[at]=mt,L.addEventListener("dispose",I)),C=mt}if(C.visible=L.visible,C.wireframe=L.wireframe,w===aa?C.side=L.shadowSide!==null?L.shadowSide:L.side:C.side=L.shadowSide!==null?L.shadowSide:_[L.side],C.alphaMap=L.alphaMap,C.alphaTest=L.alphaTest,C.map=L.map,C.clipShadows=L.clipShadows,C.clippingPlanes=L.clippingPlanes,C.clipIntersection=L.clipIntersection,C.displacementMap=L.displacementMap,C.displacementScale=L.displacementScale,C.displacementBias=L.displacementBias,C.wireframeLinewidth=L.wireframeLinewidth,C.linewidth=L.linewidth,V.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const ot=r.properties.get(C);ot.light=V}return C}function T(P,L,V,w,C){if(P.visible===!1)return;if(P.layers.test(L.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&C===aa)&&(!P.frustumCulled||s.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,P.matrixWorld);const at=t.update(P),pt=P.material;if(Array.isArray(pt)){const mt=at.groups;for(let F=0,K=mt.length;F<K;F++){const Y=mt[F],xt=pt[Y.materialIndex];if(xt&&xt.visible){const bt=U(P,xt,w,C);P.onBeforeShadow(r,P,L,V,at,bt,Y),r.renderBufferDirect(V,null,at,bt,P,Y),P.onAfterShadow(r,P,L,V,at,bt,Y)}}}else if(pt.visible){const mt=U(P,pt,w,C);P.onBeforeShadow(r,P,L,V,at,mt,null),r.renderBufferDirect(V,null,at,mt,P,null),P.onAfterShadow(r,P,L,V,at,mt,null)}}const ot=P.children;for(let at=0,pt=ot.length;at<pt;at++)T(ot[at],L,V,w,C)}function I(P){P.target.removeEventListener("dispose",I);for(const V in m){const w=m[V],C=P.target.uuid;C in w&&(w[C].dispose(),delete w[C])}}}const uA={[Fh]:Hh,[Gh]:Xh,[Vh]:jh,[Rr]:kh,[Hh]:Fh,[Xh]:Gh,[jh]:Vh,[kh]:Rr};function fA(r,t){function i(){let X=!1;const Rt=new Je;let ct=null;const vt=new Je(0,0,0,0);return{setMask:function(Ct){ct!==Ct&&!X&&(r.colorMask(Ct,Ct,Ct,Ct),ct=Ct)},setLocked:function(Ct){X=Ct},setClear:function(Ct,Nt,$t,je,on){on===!0&&(Ct*=je,Nt*=je,$t*=je),Rt.set(Ct,Nt,$t,je),vt.equals(Rt)===!1&&(r.clearColor(Ct,Nt,$t,je),vt.copy(Rt))},reset:function(){X=!1,ct=null,vt.set(-1,0,0,0)}}}function s(){let X=!1,Rt=!1,ct=null,vt=null,Ct=null;return{setReversed:function(Nt){if(Rt!==Nt){const $t=t.get("EXT_clip_control");Rt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const je=Ct;Ct=null,this.setClear(je)}Rt=Nt},getReversed:function(){return Rt},setTest:function(Nt){Nt?yt(r.DEPTH_TEST):Ht(r.DEPTH_TEST)},setMask:function(Nt){ct!==Nt&&!X&&(r.depthMask(Nt),ct=Nt)},setFunc:function(Nt){if(Rt&&(Nt=uA[Nt]),vt!==Nt){switch(Nt){case Fh:r.depthFunc(r.NEVER);break;case Hh:r.depthFunc(r.ALWAYS);break;case Gh:r.depthFunc(r.LESS);break;case Rr:r.depthFunc(r.LEQUAL);break;case Vh:r.depthFunc(r.EQUAL);break;case kh:r.depthFunc(r.GEQUAL);break;case Xh:r.depthFunc(r.GREATER);break;case jh:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}vt=Nt}},setLocked:function(Nt){X=Nt},setClear:function(Nt){Ct!==Nt&&(Rt&&(Nt=1-Nt),r.clearDepth(Nt),Ct=Nt)},reset:function(){X=!1,ct=null,vt=null,Ct=null,Rt=!1}}}function l(){let X=!1,Rt=null,ct=null,vt=null,Ct=null,Nt=null,$t=null,je=null,on=null;return{setTest:function(Ee){X||(Ee?yt(r.STENCIL_TEST):Ht(r.STENCIL_TEST))},setMask:function(Ee){Rt!==Ee&&!X&&(r.stencilMask(Ee),Rt=Ee)},setFunc:function(Ee,_n,pi){(ct!==Ee||vt!==_n||Ct!==pi)&&(r.stencilFunc(Ee,_n,pi),ct=Ee,vt=_n,Ct=pi)},setOp:function(Ee,_n,pi){(Nt!==Ee||$t!==_n||je!==pi)&&(r.stencilOp(Ee,_n,pi),Nt=Ee,$t=_n,je=pi)},setLocked:function(Ee){X=Ee},setClear:function(Ee){on!==Ee&&(r.clearStencil(Ee),on=Ee)},reset:function(){X=!1,Rt=null,ct=null,vt=null,Ct=null,Nt=null,$t=null,je=null,on=null}}}const c=new i,f=new s,h=new l,p=new WeakMap,m=new WeakMap;let g={},_={},x=new WeakMap,y=[],b=null,E=!1,S=null,v=null,N=null,U=null,T=null,I=null,P=null,L=new Se(0,0,0),V=0,w=!1,C=null,G=null,ot=null,at=null,pt=null;const mt=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,K=0;const Y=r.getParameter(r.VERSION);Y.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(Y)[1]),F=K>=1):Y.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),F=K>=2);let xt=null,bt={};const B=r.getParameter(r.SCISSOR_BOX),et=r.getParameter(r.VIEWPORT),St=new Je().fromArray(B),Q=new Je().fromArray(et);function ut(X,Rt,ct,vt){const Ct=new Uint8Array(4),Nt=r.createTexture();r.bindTexture(X,Nt),r.texParameteri(X,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(X,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let $t=0;$t<ct;$t++)X===r.TEXTURE_3D||X===r.TEXTURE_2D_ARRAY?r.texImage3D(Rt,0,r.RGBA,1,1,vt,0,r.RGBA,r.UNSIGNED_BYTE,Ct):r.texImage2D(Rt+$t,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ct);return Nt}const Et={};Et[r.TEXTURE_2D]=ut(r.TEXTURE_2D,r.TEXTURE_2D,1),Et[r.TEXTURE_CUBE_MAP]=ut(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[r.TEXTURE_2D_ARRAY]=ut(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Et[r.TEXTURE_3D]=ut(r.TEXTURE_3D,r.TEXTURE_3D,1,1),c.setClear(0,0,0,1),f.setClear(1),h.setClear(0),yt(r.DEPTH_TEST),f.setFunc(Rr),ue(!1),me(U_),yt(r.CULL_FACE),q(ja);function yt(X){g[X]!==!0&&(r.enable(X),g[X]=!0)}function Ht(X){g[X]!==!1&&(r.disable(X),g[X]=!1)}function Ft(X,Rt){return _[X]!==Rt?(r.bindFramebuffer(X,Rt),_[X]=Rt,X===r.DRAW_FRAMEBUFFER&&(_[r.FRAMEBUFFER]=Rt),X===r.FRAMEBUFFER&&(_[r.DRAW_FRAMEBUFFER]=Rt),!0):!1}function ne(X,Rt){let ct=y,vt=!1;if(X){ct=x.get(Rt),ct===void 0&&(ct=[],x.set(Rt,ct));const Ct=X.textures;if(ct.length!==Ct.length||ct[0]!==r.COLOR_ATTACHMENT0){for(let Nt=0,$t=Ct.length;Nt<$t;Nt++)ct[Nt]=r.COLOR_ATTACHMENT0+Nt;ct.length=Ct.length,vt=!0}}else ct[0]!==r.BACK&&(ct[0]=r.BACK,vt=!0);vt&&r.drawBuffers(ct)}function Le(X){return b!==X?(r.useProgram(X),b=X,!0):!1}const fe={[ys]:r.FUNC_ADD,[AS]:r.FUNC_SUBTRACT,[RS]:r.FUNC_REVERSE_SUBTRACT};fe[CS]=r.MIN,fe[wS]=r.MAX;const Xe={[DS]:r.ZERO,[US]:r.ONE,[NS]:r.SRC_COLOR,[Bh]:r.SRC_ALPHA,[IS]:r.SRC_ALPHA_SATURATE,[zS]:r.DST_COLOR,[OS]:r.DST_ALPHA,[LS]:r.ONE_MINUS_SRC_COLOR,[Ih]:r.ONE_MINUS_SRC_ALPHA,[BS]:r.ONE_MINUS_DST_COLOR,[PS]:r.ONE_MINUS_DST_ALPHA,[FS]:r.CONSTANT_COLOR,[HS]:r.ONE_MINUS_CONSTANT_COLOR,[GS]:r.CONSTANT_ALPHA,[VS]:r.ONE_MINUS_CONSTANT_ALPHA};function q(X,Rt,ct,vt,Ct,Nt,$t,je,on,Ee){if(X===ja){E===!0&&(Ht(r.BLEND),E=!1);return}if(E===!1&&(yt(r.BLEND),E=!0),X!==TS){if(X!==S||Ee!==w){if((v!==ys||T!==ys)&&(r.blendEquation(r.FUNC_ADD),v=ys,T=ys),Ee)switch(X){case br:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case N_:r.blendFunc(r.ONE,r.ONE);break;case L_:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case O_:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case br:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case N_:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case L_:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case O_:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}N=null,U=null,I=null,P=null,L.set(0,0,0),V=0,S=X,w=Ee}return}Ct=Ct||Rt,Nt=Nt||ct,$t=$t||vt,(Rt!==v||Ct!==T)&&(r.blendEquationSeparate(fe[Rt],fe[Ct]),v=Rt,T=Ct),(ct!==N||vt!==U||Nt!==I||$t!==P)&&(r.blendFuncSeparate(Xe[ct],Xe[vt],Xe[Nt],Xe[$t]),N=ct,U=vt,I=Nt,P=$t),(je.equals(L)===!1||on!==V)&&(r.blendColor(je.r,je.g,je.b,on),L.copy(je),V=on),S=X,w=!1}function bn(X,Rt){X.side===sa?Ht(r.CULL_FACE):yt(r.CULL_FACE);let ct=X.side===kn;Rt&&(ct=!ct),ue(ct),X.blending===br&&X.transparent===!1?q(ja):q(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),f.setFunc(X.depthFunc),f.setTest(X.depthTest),f.setMask(X.depthWrite),c.setMask(X.colorWrite);const vt=X.stencilWrite;h.setTest(vt),vt&&(h.setMask(X.stencilWriteMask),h.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),h.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),we(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?yt(r.SAMPLE_ALPHA_TO_COVERAGE):Ht(r.SAMPLE_ALPHA_TO_COVERAGE)}function ue(X){C!==X&&(X?r.frontFace(r.CW):r.frontFace(r.CCW),C=X)}function me(X){X!==MS?(yt(r.CULL_FACE),X!==G&&(X===U_?r.cullFace(r.BACK):X===ES?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ht(r.CULL_FACE),G=X}function Zt(X){X!==ot&&(F&&r.lineWidth(X),ot=X)}function we(X,Rt,ct){X?(yt(r.POLYGON_OFFSET_FILL),(at!==Rt||pt!==ct)&&(r.polygonOffset(Rt,ct),at=Rt,pt=ct)):Ht(r.POLYGON_OFFSET_FILL)}function qt(X){X?yt(r.SCISSOR_TEST):Ht(r.SCISSOR_TEST)}function z(X){X===void 0&&(X=r.TEXTURE0+mt-1),xt!==X&&(r.activeTexture(X),xt=X)}function R(X,Rt,ct){ct===void 0&&(xt===null?ct=r.TEXTURE0+mt-1:ct=xt);let vt=bt[ct];vt===void 0&&(vt={type:void 0,texture:void 0},bt[ct]=vt),(vt.type!==X||vt.texture!==Rt)&&(xt!==ct&&(r.activeTexture(ct),xt=ct),r.bindTexture(X,Rt||Et[X]),vt.type=X,vt.texture=Rt)}function it(){const X=bt[xt];X!==void 0&&X.type!==void 0&&(r.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ht(){try{r.compressedTexImage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Mt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function gt(){try{r.texSubImage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Xt(){try{r.texSubImage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ut(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ge(){try{r.texStorage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function At(){try{r.texStorage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function zt(){try{r.texImage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Yt(){try{r.texImage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function jt(X){St.equals(X)===!1&&(r.scissor(X.x,X.y,X.z,X.w),St.copy(X))}function Ot(X){Q.equals(X)===!1&&(r.viewport(X.x,X.y,X.z,X.w),Q.copy(X))}function Jt(X,Rt){let ct=m.get(Rt);ct===void 0&&(ct=new WeakMap,m.set(Rt,ct));let vt=ct.get(X);vt===void 0&&(vt=r.getUniformBlockIndex(Rt,X.name),ct.set(X,vt))}function ae(X,Rt){const vt=m.get(Rt).get(X);p.get(Rt)!==vt&&(r.uniformBlockBinding(Rt,vt,X.__bindingPointIndex),p.set(Rt,vt))}function Oe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),f.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),g={},xt=null,bt={},_={},x=new WeakMap,y=[],b=null,E=!1,S=null,v=null,N=null,U=null,T=null,I=null,P=null,L=new Se(0,0,0),V=0,w=!1,C=null,G=null,ot=null,at=null,pt=null,St.set(0,0,r.canvas.width,r.canvas.height),Q.set(0,0,r.canvas.width,r.canvas.height),c.reset(),f.reset(),h.reset()}return{buffers:{color:c,depth:f,stencil:h},enable:yt,disable:Ht,bindFramebuffer:Ft,drawBuffers:ne,useProgram:Le,setBlending:q,setMaterial:bn,setFlipSided:ue,setCullFace:me,setLineWidth:Zt,setPolygonOffset:we,setScissorTest:qt,activeTexture:z,bindTexture:R,unbindTexture:it,compressedTexImage2D:ht,compressedTexImage3D:Mt,texImage2D:zt,texImage3D:Yt,updateUBOMapping:Jt,uniformBlockBinding:ae,texStorage2D:ge,texStorage3D:At,texSubImage2D:gt,texSubImage3D:Xt,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Pt,scissor:jt,viewport:Ot,reset:Oe}}function C0(r,t,i,s){const l=hA(s);switch(i){case q0:return r*t;case Z0:return r*t;case K0:return r*t*2;case Q0:return r*t/l.components*l.byteLength;case Dd:return r*t/l.components*l.byteLength;case J0:return r*t*2/l.components*l.byteLength;case Ud:return r*t*2/l.components*l.byteLength;case Y0:return r*t*3/l.components*l.byteLength;case bi:return r*t*4/l.components*l.byteLength;case Nd:return r*t*4/l.components*l.byteLength;case Rc:case Cc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case wc:case Dc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Qh:case $h:return Math.max(r,16)*Math.max(t,8)/4;case Kh:case Jh:return Math.max(r,8)*Math.max(t,8)/2;case td:case ed:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case nd:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case id:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ad:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case sd:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case rd:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case od:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ld:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case cd:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case ud:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case fd:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case hd:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case dd:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case pd:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case md:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case gd:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Uc:case _d:case vd:return Math.ceil(r/4)*Math.ceil(t/4)*16;case $0:case xd:return Math.ceil(r/4)*Math.ceil(t/4)*8;case yd:case Sd:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function hA(r){switch(r){case ua:case X0:return{byteLength:1,components:1};case Io:case j0:case Fo:return{byteLength:2,components:1};case Cd:case wd:return{byteLength:2,components:4};case bs:case Rd:case ra:return{byteLength:4,components:1};case W0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function dA(r,t,i,s,l,c,f){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new ce,g=new WeakMap;let _;const x=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(z,R){return y?new OffscreenCanvas(z,R):Pc("canvas")}function E(z,R,it){let ht=1;const Mt=qt(z);if((Mt.width>it||Mt.height>it)&&(ht=it/Math.max(Mt.width,Mt.height)),ht<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const gt=Math.floor(ht*Mt.width),Xt=Math.floor(ht*Mt.height);_===void 0&&(_=b(gt,Xt));const Ut=R?b(gt,Xt):_;return Ut.width=gt,Ut.height=Xt,Ut.getContext("2d").drawImage(z,0,0,gt,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+gt+"x"+Xt+")."),Ut}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),z;return z}function S(z){return z.generateMipmaps}function v(z){r.generateMipmap(z)}function N(z){return z.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?r.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function U(z,R,it,ht,Mt=!1){if(z!==null){if(r[z]!==void 0)return r[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let gt=R;if(R===r.RED&&(it===r.FLOAT&&(gt=r.R32F),it===r.HALF_FLOAT&&(gt=r.R16F),it===r.UNSIGNED_BYTE&&(gt=r.R8)),R===r.RED_INTEGER&&(it===r.UNSIGNED_BYTE&&(gt=r.R8UI),it===r.UNSIGNED_SHORT&&(gt=r.R16UI),it===r.UNSIGNED_INT&&(gt=r.R32UI),it===r.BYTE&&(gt=r.R8I),it===r.SHORT&&(gt=r.R16I),it===r.INT&&(gt=r.R32I)),R===r.RG&&(it===r.FLOAT&&(gt=r.RG32F),it===r.HALF_FLOAT&&(gt=r.RG16F),it===r.UNSIGNED_BYTE&&(gt=r.RG8)),R===r.RG_INTEGER&&(it===r.UNSIGNED_BYTE&&(gt=r.RG8UI),it===r.UNSIGNED_SHORT&&(gt=r.RG16UI),it===r.UNSIGNED_INT&&(gt=r.RG32UI),it===r.BYTE&&(gt=r.RG8I),it===r.SHORT&&(gt=r.RG16I),it===r.INT&&(gt=r.RG32I)),R===r.RGB_INTEGER&&(it===r.UNSIGNED_BYTE&&(gt=r.RGB8UI),it===r.UNSIGNED_SHORT&&(gt=r.RGB16UI),it===r.UNSIGNED_INT&&(gt=r.RGB32UI),it===r.BYTE&&(gt=r.RGB8I),it===r.SHORT&&(gt=r.RGB16I),it===r.INT&&(gt=r.RGB32I)),R===r.RGBA_INTEGER&&(it===r.UNSIGNED_BYTE&&(gt=r.RGBA8UI),it===r.UNSIGNED_SHORT&&(gt=r.RGBA16UI),it===r.UNSIGNED_INT&&(gt=r.RGBA32UI),it===r.BYTE&&(gt=r.RGBA8I),it===r.SHORT&&(gt=r.RGBA16I),it===r.INT&&(gt=r.RGBA32I)),R===r.RGB&&it===r.UNSIGNED_INT_5_9_9_9_REV&&(gt=r.RGB9_E5),R===r.RGBA){const Xt=Mt?Hc:be.getTransfer(ht);it===r.FLOAT&&(gt=r.RGBA32F),it===r.HALF_FLOAT&&(gt=r.RGBA16F),it===r.UNSIGNED_BYTE&&(gt=Xt===Fe?r.SRGB8_ALPHA8:r.RGBA8),it===r.UNSIGNED_SHORT_4_4_4_4&&(gt=r.RGBA4),it===r.UNSIGNED_SHORT_5_5_5_1&&(gt=r.RGB5_A1)}return(gt===r.R16F||gt===r.R32F||gt===r.RG16F||gt===r.RG32F||gt===r.RGBA16F||gt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function T(z,R){let it;return z?R===null||R===bs||R===Dr?it=r.DEPTH24_STENCIL8:R===ra?it=r.DEPTH32F_STENCIL8:R===Io&&(it=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===bs||R===Dr?it=r.DEPTH_COMPONENT24:R===ra?it=r.DEPTH_COMPONENT32F:R===Io&&(it=r.DEPTH_COMPONENT16),it}function I(z,R){return S(z)===!0||z.isFramebufferTexture&&z.minFilter!==Ti&&z.minFilter!==Ni?Math.log2(Math.max(R.width,R.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?R.mipmaps.length:1}function P(z){const R=z.target;R.removeEventListener("dispose",P),V(R),R.isVideoTexture&&g.delete(R)}function L(z){const R=z.target;R.removeEventListener("dispose",L),C(R)}function V(z){const R=s.get(z);if(R.__webglInit===void 0)return;const it=z.source,ht=x.get(it);if(ht){const Mt=ht[R.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&w(z),Object.keys(ht).length===0&&x.delete(it)}s.remove(z)}function w(z){const R=s.get(z);r.deleteTexture(R.__webglTexture);const it=z.source,ht=x.get(it);delete ht[R.__cacheKey],f.memory.textures--}function C(z){const R=s.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),s.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(R.__webglFramebuffer[ht]))for(let Mt=0;Mt<R.__webglFramebuffer[ht].length;Mt++)r.deleteFramebuffer(R.__webglFramebuffer[ht][Mt]);else r.deleteFramebuffer(R.__webglFramebuffer[ht]);R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer[ht])}else{if(Array.isArray(R.__webglFramebuffer))for(let ht=0;ht<R.__webglFramebuffer.length;ht++)r.deleteFramebuffer(R.__webglFramebuffer[ht]);else r.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&r.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ht=0;ht<R.__webglColorRenderbuffer.length;ht++)R.__webglColorRenderbuffer[ht]&&r.deleteRenderbuffer(R.__webglColorRenderbuffer[ht]);R.__webglDepthRenderbuffer&&r.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const it=z.textures;for(let ht=0,Mt=it.length;ht<Mt;ht++){const gt=s.get(it[ht]);gt.__webglTexture&&(r.deleteTexture(gt.__webglTexture),f.memory.textures--),s.remove(it[ht])}s.remove(z)}let G=0;function ot(){G=0}function at(){const z=G;return z>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+l.maxTextures),G+=1,z}function pt(z){const R=[];return R.push(z.wrapS),R.push(z.wrapT),R.push(z.wrapR||0),R.push(z.magFilter),R.push(z.minFilter),R.push(z.anisotropy),R.push(z.internalFormat),R.push(z.format),R.push(z.type),R.push(z.generateMipmaps),R.push(z.premultiplyAlpha),R.push(z.flipY),R.push(z.unpackAlignment),R.push(z.colorSpace),R.join()}function mt(z,R){const it=s.get(z);if(z.isVideoTexture&&Zt(z),z.isRenderTargetTexture===!1&&z.version>0&&it.__version!==z.version){const ht=z.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(it,z,R);return}}i.bindTexture(r.TEXTURE_2D,it.__webglTexture,r.TEXTURE0+R)}function F(z,R){const it=s.get(z);if(z.version>0&&it.__version!==z.version){Q(it,z,R);return}i.bindTexture(r.TEXTURE_2D_ARRAY,it.__webglTexture,r.TEXTURE0+R)}function K(z,R){const it=s.get(z);if(z.version>0&&it.__version!==z.version){Q(it,z,R);return}i.bindTexture(r.TEXTURE_3D,it.__webglTexture,r.TEXTURE0+R)}function Y(z,R){const it=s.get(z);if(z.version>0&&it.__version!==z.version){ut(it,z,R);return}i.bindTexture(r.TEXTURE_CUBE_MAP,it.__webglTexture,r.TEXTURE0+R)}const xt={[Yh]:r.REPEAT,[Ms]:r.CLAMP_TO_EDGE,[Zh]:r.MIRRORED_REPEAT},bt={[Ti]:r.NEAREST,[JS]:r.NEAREST_MIPMAP_NEAREST,[$l]:r.NEAREST_MIPMAP_LINEAR,[Ni]:r.LINEAR,[sh]:r.LINEAR_MIPMAP_NEAREST,[Es]:r.LINEAR_MIPMAP_LINEAR},B={[iM]:r.NEVER,[cM]:r.ALWAYS,[aM]:r.LESS,[tv]:r.LEQUAL,[sM]:r.EQUAL,[lM]:r.GEQUAL,[rM]:r.GREATER,[oM]:r.NOTEQUAL};function et(z,R){if(R.type===ra&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Ni||R.magFilter===sh||R.magFilter===$l||R.magFilter===Es||R.minFilter===Ni||R.minFilter===sh||R.minFilter===$l||R.minFilter===Es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(z,r.TEXTURE_WRAP_S,xt[R.wrapS]),r.texParameteri(z,r.TEXTURE_WRAP_T,xt[R.wrapT]),(z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY)&&r.texParameteri(z,r.TEXTURE_WRAP_R,xt[R.wrapR]),r.texParameteri(z,r.TEXTURE_MAG_FILTER,bt[R.magFilter]),r.texParameteri(z,r.TEXTURE_MIN_FILTER,bt[R.minFilter]),R.compareFunction&&(r.texParameteri(z,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(z,r.TEXTURE_COMPARE_FUNC,B[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Ti||R.minFilter!==$l&&R.minFilter!==Es||R.type===ra&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||s.get(R).__currentAnisotropy){const it=t.get("EXT_texture_filter_anisotropic");r.texParameterf(z,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,l.getMaxAnisotropy())),s.get(R).__currentAnisotropy=R.anisotropy}}}function St(z,R){let it=!1;z.__webglInit===void 0&&(z.__webglInit=!0,R.addEventListener("dispose",P));const ht=R.source;let Mt=x.get(ht);Mt===void 0&&(Mt={},x.set(ht,Mt));const gt=pt(R);if(gt!==z.__cacheKey){Mt[gt]===void 0&&(Mt[gt]={texture:r.createTexture(),usedTimes:0},f.memory.textures++,it=!0),Mt[gt].usedTimes++;const Xt=Mt[z.__cacheKey];Xt!==void 0&&(Mt[z.__cacheKey].usedTimes--,Xt.usedTimes===0&&w(R)),z.__cacheKey=gt,z.__webglTexture=Mt[gt].texture}return it}function Q(z,R,it){let ht=r.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ht=r.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ht=r.TEXTURE_3D);const Mt=St(z,R),gt=R.source;i.bindTexture(ht,z.__webglTexture,r.TEXTURE0+it);const Xt=s.get(gt);if(gt.version!==Xt.__version||Mt===!0){i.activeTexture(r.TEXTURE0+it);const Ut=be.getPrimaries(be.workingColorSpace),Pt=R.colorSpace===Xa?null:be.getPrimaries(R.colorSpace),ge=R.colorSpace===Xa||Ut===Pt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let At=E(R.image,!1,l.maxTextureSize);At=we(R,At);const zt=c.convert(R.format,R.colorSpace),Yt=c.convert(R.type);let jt=U(R.internalFormat,zt,Yt,R.colorSpace,R.isVideoTexture);et(ht,R);let Ot;const Jt=R.mipmaps,ae=R.isVideoTexture!==!0,Oe=Xt.__version===void 0||Mt===!0,X=gt.dataReady,Rt=I(R,At);if(R.isDepthTexture)jt=T(R.format===Ur,R.type),Oe&&(ae?i.texStorage2D(r.TEXTURE_2D,1,jt,At.width,At.height):i.texImage2D(r.TEXTURE_2D,0,jt,At.width,At.height,0,zt,Yt,null));else if(R.isDataTexture)if(Jt.length>0){ae&&Oe&&i.texStorage2D(r.TEXTURE_2D,Rt,jt,Jt[0].width,Jt[0].height);for(let ct=0,vt=Jt.length;ct<vt;ct++)Ot=Jt[ct],ae?X&&i.texSubImage2D(r.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,zt,Yt,Ot.data):i.texImage2D(r.TEXTURE_2D,ct,jt,Ot.width,Ot.height,0,zt,Yt,Ot.data);R.generateMipmaps=!1}else ae?(Oe&&i.texStorage2D(r.TEXTURE_2D,Rt,jt,At.width,At.height),X&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,At.width,At.height,zt,Yt,At.data)):i.texImage2D(r.TEXTURE_2D,0,jt,At.width,At.height,0,zt,Yt,At.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ae&&Oe&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Rt,jt,Jt[0].width,Jt[0].height,At.depth);for(let ct=0,vt=Jt.length;ct<vt;ct++)if(Ot=Jt[ct],R.format!==bi)if(zt!==null)if(ae){if(X)if(R.layerUpdates.size>0){const Ct=C0(Ot.width,Ot.height,R.format,R.type);for(const Nt of R.layerUpdates){const $t=Ot.data.subarray(Nt*Ct/Ot.data.BYTES_PER_ELEMENT,(Nt+1)*Ct/Ot.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,Nt,Ot.width,Ot.height,1,zt,$t)}R.clearLayerUpdates()}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,0,Ot.width,Ot.height,At.depth,zt,Ot.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ct,jt,Ot.width,Ot.height,At.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?X&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,0,Ot.width,Ot.height,At.depth,zt,Yt,Ot.data):i.texImage3D(r.TEXTURE_2D_ARRAY,ct,jt,Ot.width,Ot.height,At.depth,0,zt,Yt,Ot.data)}else{ae&&Oe&&i.texStorage2D(r.TEXTURE_2D,Rt,jt,Jt[0].width,Jt[0].height);for(let ct=0,vt=Jt.length;ct<vt;ct++)Ot=Jt[ct],R.format!==bi?zt!==null?ae?X&&i.compressedTexSubImage2D(r.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,zt,Ot.data):i.compressedTexImage2D(r.TEXTURE_2D,ct,jt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?X&&i.texSubImage2D(r.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,zt,Yt,Ot.data):i.texImage2D(r.TEXTURE_2D,ct,jt,Ot.width,Ot.height,0,zt,Yt,Ot.data)}else if(R.isDataArrayTexture)if(ae){if(Oe&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Rt,jt,At.width,At.height,At.depth),X)if(R.layerUpdates.size>0){const ct=C0(At.width,At.height,R.format,R.type);for(const vt of R.layerUpdates){const Ct=At.data.subarray(vt*ct/At.data.BYTES_PER_ELEMENT,(vt+1)*ct/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,vt,At.width,At.height,1,zt,Yt,Ct)}R.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,zt,Yt,At.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,jt,At.width,At.height,At.depth,0,zt,Yt,At.data);else if(R.isData3DTexture)ae?(Oe&&i.texStorage3D(r.TEXTURE_3D,Rt,jt,At.width,At.height,At.depth),X&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,zt,Yt,At.data)):i.texImage3D(r.TEXTURE_3D,0,jt,At.width,At.height,At.depth,0,zt,Yt,At.data);else if(R.isFramebufferTexture){if(Oe)if(ae)i.texStorage2D(r.TEXTURE_2D,Rt,jt,At.width,At.height);else{let ct=At.width,vt=At.height;for(let Ct=0;Ct<Rt;Ct++)i.texImage2D(r.TEXTURE_2D,Ct,jt,ct,vt,0,zt,Yt,null),ct>>=1,vt>>=1}}else if(Jt.length>0){if(ae&&Oe){const ct=qt(Jt[0]);i.texStorage2D(r.TEXTURE_2D,Rt,jt,ct.width,ct.height)}for(let ct=0,vt=Jt.length;ct<vt;ct++)Ot=Jt[ct],ae?X&&i.texSubImage2D(r.TEXTURE_2D,ct,0,0,zt,Yt,Ot):i.texImage2D(r.TEXTURE_2D,ct,jt,zt,Yt,Ot);R.generateMipmaps=!1}else if(ae){if(Oe){const ct=qt(At);i.texStorage2D(r.TEXTURE_2D,Rt,jt,ct.width,ct.height)}X&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,zt,Yt,At)}else i.texImage2D(r.TEXTURE_2D,0,jt,zt,Yt,At);S(R)&&v(ht),Xt.__version=gt.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function ut(z,R,it){if(R.image.length!==6)return;const ht=St(z,R),Mt=R.source;i.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+it);const gt=s.get(Mt);if(Mt.version!==gt.__version||ht===!0){i.activeTexture(r.TEXTURE0+it);const Xt=be.getPrimaries(be.workingColorSpace),Ut=R.colorSpace===Xa?null:be.getPrimaries(R.colorSpace),Pt=R.colorSpace===Xa||Xt===Ut?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const ge=R.isCompressedTexture||R.image[0].isCompressedTexture,At=R.image[0]&&R.image[0].isDataTexture,zt=[];for(let vt=0;vt<6;vt++)!ge&&!At?zt[vt]=E(R.image[vt],!0,l.maxCubemapSize):zt[vt]=At?R.image[vt].image:R.image[vt],zt[vt]=we(R,zt[vt]);const Yt=zt[0],jt=c.convert(R.format,R.colorSpace),Ot=c.convert(R.type),Jt=U(R.internalFormat,jt,Ot,R.colorSpace),ae=R.isVideoTexture!==!0,Oe=gt.__version===void 0||ht===!0,X=Mt.dataReady;let Rt=I(R,Yt);et(r.TEXTURE_CUBE_MAP,R);let ct;if(ge){ae&&Oe&&i.texStorage2D(r.TEXTURE_CUBE_MAP,Rt,Jt,Yt.width,Yt.height);for(let vt=0;vt<6;vt++){ct=zt[vt].mipmaps;for(let Ct=0;Ct<ct.length;Ct++){const Nt=ct[Ct];R.format!==bi?jt!==null?ae?X&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,0,0,Nt.width,Nt.height,jt,Nt.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,Jt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?X&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,0,0,Nt.width,Nt.height,jt,Ot,Nt.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,Jt,Nt.width,Nt.height,0,jt,Ot,Nt.data)}}}else{if(ct=R.mipmaps,ae&&Oe){ct.length>0&&Rt++;const vt=qt(zt[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,Rt,Jt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(At){ae?X&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,zt[vt].width,zt[vt].height,jt,Ot,zt[vt].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Jt,zt[vt].width,zt[vt].height,0,jt,Ot,zt[vt].data);for(let Ct=0;Ct<ct.length;Ct++){const $t=ct[Ct].image[vt].image;ae?X&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,0,0,$t.width,$t.height,jt,Ot,$t.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,Jt,$t.width,$t.height,0,jt,Ot,$t.data)}}else{ae?X&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,jt,Ot,zt[vt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Jt,jt,Ot,zt[vt]);for(let Ct=0;Ct<ct.length;Ct++){const Nt=ct[Ct];ae?X&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,0,0,jt,Ot,Nt.image[vt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,Jt,jt,Ot,Nt.image[vt])}}}S(R)&&v(r.TEXTURE_CUBE_MAP),gt.__version=Mt.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function Et(z,R,it,ht,Mt,gt){const Xt=c.convert(it.format,it.colorSpace),Ut=c.convert(it.type),Pt=U(it.internalFormat,Xt,Ut,it.colorSpace),ge=s.get(R),At=s.get(it);if(At.__renderTarget=R,!ge.__hasExternalTextures){const zt=Math.max(1,R.width>>gt),Yt=Math.max(1,R.height>>gt);Mt===r.TEXTURE_3D||Mt===r.TEXTURE_2D_ARRAY?i.texImage3D(Mt,gt,Pt,zt,Yt,R.depth,0,Xt,Ut,null):i.texImage2D(Mt,gt,Pt,zt,Yt,0,Xt,Ut,null)}i.bindFramebuffer(r.FRAMEBUFFER,z),me(R)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ht,Mt,At.__webglTexture,0,ue(R)):(Mt===r.TEXTURE_2D||Mt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ht,Mt,At.__webglTexture,gt),i.bindFramebuffer(r.FRAMEBUFFER,null)}function yt(z,R,it){if(r.bindRenderbuffer(r.RENDERBUFFER,z),R.depthBuffer){const ht=R.depthTexture,Mt=ht&&ht.isDepthTexture?ht.type:null,gt=T(R.stencilBuffer,Mt),Xt=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ut=ue(R);me(R)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ut,gt,R.width,R.height):it?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ut,gt,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,gt,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Xt,r.RENDERBUFFER,z)}else{const ht=R.textures;for(let Mt=0;Mt<ht.length;Mt++){const gt=ht[Mt],Xt=c.convert(gt.format,gt.colorSpace),Ut=c.convert(gt.type),Pt=U(gt.internalFormat,Xt,Ut,gt.colorSpace),ge=ue(R);it&&me(R)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ge,Pt,R.width,R.height):me(R)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ge,Pt,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,Pt,R.width,R.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ht(z,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(r.FRAMEBUFFER,z),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ht=s.get(R.depthTexture);ht.__renderTarget=R,(!ht.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),mt(R.depthTexture,0);const Mt=ht.__webglTexture,gt=ue(R);if(R.depthTexture.format===Tr)me(R)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Mt,0,gt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Mt,0);else if(R.depthTexture.format===Ur)me(R)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Mt,0,gt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function Ft(z){const R=s.get(z),it=z.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==z.depthTexture){const ht=z.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ht){const Mt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ht.removeEventListener("dispose",Mt)};ht.addEventListener("dispose",Mt),R.__depthDisposeCallback=Mt}R.__boundDepthTexture=ht}if(z.depthTexture&&!R.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");Ht(R.__webglFramebuffer,z)}else if(it){R.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(i.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[ht]),R.__webglDepthbuffer[ht]===void 0)R.__webglDepthbuffer[ht]=r.createRenderbuffer(),yt(R.__webglDepthbuffer[ht],z,!1);else{const Mt=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,gt=R.__webglDepthbuffer[ht];r.bindRenderbuffer(r.RENDERBUFFER,gt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Mt,r.RENDERBUFFER,gt)}}else if(i.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=r.createRenderbuffer(),yt(R.__webglDepthbuffer,z,!1);else{const ht=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Mt=R.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Mt),r.framebufferRenderbuffer(r.FRAMEBUFFER,ht,r.RENDERBUFFER,Mt)}i.bindFramebuffer(r.FRAMEBUFFER,null)}function ne(z,R,it){const ht=s.get(z);R!==void 0&&Et(ht.__webglFramebuffer,z,z.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),it!==void 0&&Ft(z)}function Le(z){const R=z.texture,it=s.get(z),ht=s.get(R);z.addEventListener("dispose",L);const Mt=z.textures,gt=z.isWebGLCubeRenderTarget===!0,Xt=Mt.length>1;if(Xt||(ht.__webglTexture===void 0&&(ht.__webglTexture=r.createTexture()),ht.__version=R.version,f.memory.textures++),gt){it.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(R.mipmaps&&R.mipmaps.length>0){it.__webglFramebuffer[Ut]=[];for(let Pt=0;Pt<R.mipmaps.length;Pt++)it.__webglFramebuffer[Ut][Pt]=r.createFramebuffer()}else it.__webglFramebuffer[Ut]=r.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){it.__webglFramebuffer=[];for(let Ut=0;Ut<R.mipmaps.length;Ut++)it.__webglFramebuffer[Ut]=r.createFramebuffer()}else it.__webglFramebuffer=r.createFramebuffer();if(Xt)for(let Ut=0,Pt=Mt.length;Ut<Pt;Ut++){const ge=s.get(Mt[Ut]);ge.__webglTexture===void 0&&(ge.__webglTexture=r.createTexture(),f.memory.textures++)}if(z.samples>0&&me(z)===!1){it.__webglMultisampledFramebuffer=r.createFramebuffer(),it.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Ut=0;Ut<Mt.length;Ut++){const Pt=Mt[Ut];it.__webglColorRenderbuffer[Ut]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,it.__webglColorRenderbuffer[Ut]);const ge=c.convert(Pt.format,Pt.colorSpace),At=c.convert(Pt.type),zt=U(Pt.internalFormat,ge,At,Pt.colorSpace,z.isXRRenderTarget===!0),Yt=ue(z);r.renderbufferStorageMultisample(r.RENDERBUFFER,Yt,zt,z.width,z.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.RENDERBUFFER,it.__webglColorRenderbuffer[Ut])}r.bindRenderbuffer(r.RENDERBUFFER,null),z.depthBuffer&&(it.__webglDepthRenderbuffer=r.createRenderbuffer(),yt(it.__webglDepthRenderbuffer,z,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(gt){i.bindTexture(r.TEXTURE_CUBE_MAP,ht.__webglTexture),et(r.TEXTURE_CUBE_MAP,R);for(let Ut=0;Ut<6;Ut++)if(R.mipmaps&&R.mipmaps.length>0)for(let Pt=0;Pt<R.mipmaps.length;Pt++)Et(it.__webglFramebuffer[Ut][Pt],z,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Pt);else Et(it.__webglFramebuffer[Ut],z,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);S(R)&&v(r.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Xt){for(let Ut=0,Pt=Mt.length;Ut<Pt;Ut++){const ge=Mt[Ut],At=s.get(ge);i.bindTexture(r.TEXTURE_2D,At.__webglTexture),et(r.TEXTURE_2D,ge),Et(it.__webglFramebuffer,z,ge,r.COLOR_ATTACHMENT0+Ut,r.TEXTURE_2D,0),S(ge)&&v(r.TEXTURE_2D)}i.unbindTexture()}else{let Ut=r.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Ut=z.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(Ut,ht.__webglTexture),et(Ut,R),R.mipmaps&&R.mipmaps.length>0)for(let Pt=0;Pt<R.mipmaps.length;Pt++)Et(it.__webglFramebuffer[Pt],z,R,r.COLOR_ATTACHMENT0,Ut,Pt);else Et(it.__webglFramebuffer,z,R,r.COLOR_ATTACHMENT0,Ut,0);S(R)&&v(Ut),i.unbindTexture()}z.depthBuffer&&Ft(z)}function fe(z){const R=z.textures;for(let it=0,ht=R.length;it<ht;it++){const Mt=R[it];if(S(Mt)){const gt=N(z),Xt=s.get(Mt).__webglTexture;i.bindTexture(gt,Xt),v(gt),i.unbindTexture()}}}const Xe=[],q=[];function bn(z){if(z.samples>0){if(me(z)===!1){const R=z.textures,it=z.width,ht=z.height;let Mt=r.COLOR_BUFFER_BIT;const gt=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Xt=s.get(z),Ut=R.length>1;if(Ut)for(let Pt=0;Pt<R.length;Pt++)i.bindFramebuffer(r.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pt,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,Xt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pt,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let Pt=0;Pt<R.length;Pt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(Mt|=r.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(Mt|=r.STENCIL_BUFFER_BIT)),Ut){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Xt.__webglColorRenderbuffer[Pt]);const ge=s.get(R[Pt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ge,0)}r.blitFramebuffer(0,0,it,ht,0,0,it,ht,Mt,r.NEAREST),p===!0&&(Xe.length=0,q.length=0,Xe.push(r.COLOR_ATTACHMENT0+Pt),z.depthBuffer&&z.resolveDepthBuffer===!1&&(Xe.push(gt),q.push(gt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,q)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Xe))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Ut)for(let Pt=0;Pt<R.length;Pt++){i.bindFramebuffer(r.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pt,r.RENDERBUFFER,Xt.__webglColorRenderbuffer[Pt]);const ge=s.get(R[Pt]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,Xt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pt,r.TEXTURE_2D,ge,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&p){const R=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[R])}}}function ue(z){return Math.min(l.maxSamples,z.samples)}function me(z){const R=s.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Zt(z){const R=f.render.frame;g.get(z)!==R&&(g.set(z,R),z.update())}function we(z,R){const it=z.colorSpace,ht=z.format,Mt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||it!==Lr&&it!==Xa&&(be.getTransfer(it)===Fe?(ht!==bi||Mt!==ua)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),R}function qt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(m.width=z.naturalWidth||z.width,m.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(m.width=z.displayWidth,m.height=z.displayHeight):(m.width=z.width,m.height=z.height),m}this.allocateTextureUnit=at,this.resetTextureUnits=ot,this.setTexture2D=mt,this.setTexture2DArray=F,this.setTexture3D=K,this.setTextureCube=Y,this.rebindTextures=ne,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=bn,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=me}function pA(r,t){function i(s,l=Xa){let c;const f=be.getTransfer(l);if(s===ua)return r.UNSIGNED_BYTE;if(s===Cd)return r.UNSIGNED_SHORT_4_4_4_4;if(s===wd)return r.UNSIGNED_SHORT_5_5_5_1;if(s===W0)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===X0)return r.BYTE;if(s===j0)return r.SHORT;if(s===Io)return r.UNSIGNED_SHORT;if(s===Rd)return r.INT;if(s===bs)return r.UNSIGNED_INT;if(s===ra)return r.FLOAT;if(s===Fo)return r.HALF_FLOAT;if(s===q0)return r.ALPHA;if(s===Y0)return r.RGB;if(s===bi)return r.RGBA;if(s===Z0)return r.LUMINANCE;if(s===K0)return r.LUMINANCE_ALPHA;if(s===Tr)return r.DEPTH_COMPONENT;if(s===Ur)return r.DEPTH_STENCIL;if(s===Q0)return r.RED;if(s===Dd)return r.RED_INTEGER;if(s===J0)return r.RG;if(s===Ud)return r.RG_INTEGER;if(s===Nd)return r.RGBA_INTEGER;if(s===Rc||s===Cc||s===wc||s===Dc)if(f===Fe)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Rc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Cc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===wc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Dc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Rc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Cc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===wc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Dc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Kh||s===Qh||s===Jh||s===$h)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===Kh)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Qh)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Jh)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===$h)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===td||s===ed||s===nd)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(s===td||s===ed)return f===Fe?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===nd)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===id||s===ad||s===sd||s===rd||s===od||s===ld||s===cd||s===ud||s===fd||s===hd||s===dd||s===pd||s===md||s===gd)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(s===id)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===ad)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===sd)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===rd)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===od)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===ld)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===cd)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===ud)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===fd)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===hd)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===dd)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===pd)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===md)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===gd)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Uc||s===_d||s===vd)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(s===Uc)return f===Fe?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===_d)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===vd)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===$0||s===xd||s===yd||s===Sd)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(s===Uc)return c.COMPRESSED_RED_RGTC1_EXT;if(s===xd)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===yd)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Sd)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Dr?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:i}}class mA extends hi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class yc extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gA={type:"move"};class Lh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,c=null,f=null;const h=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){f=!0;for(const E of t.hand.values()){const S=i.getJointPose(E,s),v=this._getHandJoint(m,E);S!==null&&(v.matrix.fromArray(S.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=S.radius),v.visible=S!==null}const g=m.joints["index-finger-tip"],_=m.joints["thumb-tip"],x=g.position.distanceTo(_.position),y=.02,b=.005;m.inputState.pinching&&x>y+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&x<=y-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(gA)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=f!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new yc;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const _A=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vA=`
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

}`;class xA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,s){if(this.texture===null){const l=new Xn,c=t.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new Ya({vertexShader:_A,fragmentShader:vA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new la(new Vc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yA extends Rs{constructor(t,i){super();const s=this;let l=null,c=1,f=null,h="local-floor",p=1,m=null,g=null,_=null,x=null,y=null,b=null;const E=new xA,S=i.getContextAttributes();let v=null,N=null;const U=[],T=[],I=new ce;let P=null;const L=new hi;L.viewport=new Je;const V=new hi;V.viewport=new Je;const w=[L,V],C=new mA;let G=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ut=U[Q];return ut===void 0&&(ut=new Lh,U[Q]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(Q){let ut=U[Q];return ut===void 0&&(ut=new Lh,U[Q]=ut),ut.getGripSpace()},this.getHand=function(Q){let ut=U[Q];return ut===void 0&&(ut=new Lh,U[Q]=ut),ut.getHandSpace()};function at(Q){const ut=T.indexOf(Q.inputSource);if(ut===-1)return;const Et=U[ut];Et!==void 0&&(Et.update(Q.inputSource,Q.frame,m||f),Et.dispatchEvent({type:Q.type,data:Q.inputSource}))}function pt(){l.removeEventListener("select",at),l.removeEventListener("selectstart",at),l.removeEventListener("selectend",at),l.removeEventListener("squeeze",at),l.removeEventListener("squeezestart",at),l.removeEventListener("squeezeend",at),l.removeEventListener("end",pt),l.removeEventListener("inputsourceschange",mt);for(let Q=0;Q<U.length;Q++){const ut=T[Q];ut!==null&&(T[Q]=null,U[Q].disconnect(ut))}G=null,ot=null,E.reset(),t.setRenderTarget(v),y=null,x=null,_=null,l=null,N=null,St.stop(),s.isPresenting=!1,t.setPixelRatio(P),t.setSize(I.width,I.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){c=Q,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){h=Q,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||f},this.setReferenceSpace=function(Q){m=Q},this.getBaseLayer=function(){return x!==null?x:y},this.getBinding=function(){return _},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(Q){if(l=Q,l!==null){if(v=t.getRenderTarget(),l.addEventListener("select",at),l.addEventListener("selectstart",at),l.addEventListener("selectend",at),l.addEventListener("squeeze",at),l.addEventListener("squeezestart",at),l.addEventListener("squeezeend",at),l.addEventListener("end",pt),l.addEventListener("inputsourceschange",mt),S.xrCompatible!==!0&&await i.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(I),l.renderState.layers===void 0){const ut={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:c};y=new XRWebGLLayer(l,i,ut),l.updateRenderState({baseLayer:y}),t.setPixelRatio(1),t.setSize(y.framebufferWidth,y.framebufferHeight,!1),N=new Ts(y.framebufferWidth,y.framebufferHeight,{format:bi,type:ua,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil})}else{let ut=null,Et=null,yt=null;S.depth&&(yt=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ut=S.stencil?Ur:Tr,Et=S.stencil?Dr:bs);const Ht={colorFormat:i.RGBA8,depthFormat:yt,scaleFactor:c};_=new XRWebGLBinding(l,i),x=_.createProjectionLayer(Ht),l.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),N=new Ts(x.textureWidth,x.textureHeight,{format:bi,type:ua,depthTexture:new pv(x.textureWidth,x.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(p),m=null,f=await l.requestReferenceSpace(h),St.setContext(l),St.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function mt(Q){for(let ut=0;ut<Q.removed.length;ut++){const Et=Q.removed[ut],yt=T.indexOf(Et);yt>=0&&(T[yt]=null,U[yt].disconnect(Et))}for(let ut=0;ut<Q.added.length;ut++){const Et=Q.added[ut];let yt=T.indexOf(Et);if(yt===-1){for(let Ft=0;Ft<U.length;Ft++)if(Ft>=T.length){T.push(Et),yt=Ft;break}else if(T[Ft]===null){T[Ft]=Et,yt=Ft;break}if(yt===-1)break}const Ht=U[yt];Ht&&Ht.connect(Et)}}const F=new tt,K=new tt;function Y(Q,ut,Et){F.setFromMatrixPosition(ut.matrixWorld),K.setFromMatrixPosition(Et.matrixWorld);const yt=F.distanceTo(K),Ht=ut.projectionMatrix.elements,Ft=Et.projectionMatrix.elements,ne=Ht[14]/(Ht[10]-1),Le=Ht[14]/(Ht[10]+1),fe=(Ht[9]+1)/Ht[5],Xe=(Ht[9]-1)/Ht[5],q=(Ht[8]-1)/Ht[0],bn=(Ft[8]+1)/Ft[0],ue=ne*q,me=ne*bn,Zt=yt/(-q+bn),we=Zt*-q;if(ut.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(we),Q.translateZ(Zt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ht[10]===-1)Q.projectionMatrix.copy(ut.projectionMatrix),Q.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const qt=ne+Zt,z=Le+Zt,R=ue-we,it=me+(yt-we),ht=fe*Le/z*qt,Mt=Xe*Le/z*qt;Q.projectionMatrix.makePerspective(R,it,ht,Mt,qt,z),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function xt(Q,ut){ut===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ut.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(l===null)return;let ut=Q.near,Et=Q.far;E.texture!==null&&(E.depthNear>0&&(ut=E.depthNear),E.depthFar>0&&(Et=E.depthFar)),C.near=V.near=L.near=ut,C.far=V.far=L.far=Et,(G!==C.near||ot!==C.far)&&(l.updateRenderState({depthNear:C.near,depthFar:C.far}),G=C.near,ot=C.far),L.layers.mask=Q.layers.mask|2,V.layers.mask=Q.layers.mask|4,C.layers.mask=L.layers.mask|V.layers.mask;const yt=Q.parent,Ht=C.cameras;xt(C,yt);for(let Ft=0;Ft<Ht.length;Ft++)xt(Ht[Ft],yt);Ht.length===2?Y(C,L,V):C.projectionMatrix.copy(L.projectionMatrix),bt(Q,C,yt)};function bt(Q,ut,Et){Et===null?Q.matrix.copy(ut.matrixWorld):(Q.matrix.copy(Et.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ut.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ut.projectionMatrix),Q.projectionMatrixInverse.copy(ut.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Md*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(x===null&&y===null))return p},this.setFoveation=function(Q){p=Q,x!==null&&(x.fixedFoveation=Q),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=Q)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(C)};let B=null;function et(Q,ut){if(g=ut.getViewerPose(m||f),b=ut,g!==null){const Et=g.views;y!==null&&(t.setRenderTargetFramebuffer(N,y.framebuffer),t.setRenderTarget(N));let yt=!1;Et.length!==C.cameras.length&&(C.cameras.length=0,yt=!0);for(let Ft=0;Ft<Et.length;Ft++){const ne=Et[Ft];let Le=null;if(y!==null)Le=y.getViewport(ne);else{const Xe=_.getViewSubImage(x,ne);Le=Xe.viewport,Ft===0&&(t.setRenderTargetTextures(N,Xe.colorTexture,x.ignoreDepthValues?void 0:Xe.depthStencilTexture),t.setRenderTarget(N))}let fe=w[Ft];fe===void 0&&(fe=new hi,fe.layers.enable(Ft),fe.viewport=new Je,w[Ft]=fe),fe.matrix.fromArray(ne.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(ne.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(Le.x,Le.y,Le.width,Le.height),Ft===0&&(C.matrix.copy(fe.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),yt===!0&&C.cameras.push(fe)}const Ht=l.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){const Ft=_.getDepthInformation(Et[0]);Ft&&Ft.isValid&&Ft.texture&&E.init(t,Ft,l.renderState)}}for(let Et=0;Et<U.length;Et++){const yt=T[Et],Ht=U[Et];yt!==null&&Ht!==void 0&&Ht.update(yt,ut,m||f)}B&&B(Q,ut),ut.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ut}),b=null}const St=new hv;St.setAnimationLoop(et),this.setAnimationLoop=function(Q){B=Q},this.dispose=function(){}}}const vs=new fa,SA=new qe;function MA(r,t){function i(S,v){S.matrixAutoUpdate===!0&&S.updateMatrix(),v.value.copy(S.matrix)}function s(S,v){v.color.getRGB(S.fogColor.value,cv(r)),v.isFog?(S.fogNear.value=v.near,S.fogFar.value=v.far):v.isFogExp2&&(S.fogDensity.value=v.density)}function l(S,v,N,U,T){v.isMeshBasicMaterial||v.isMeshLambertMaterial?c(S,v):v.isMeshToonMaterial?(c(S,v),_(S,v)):v.isMeshPhongMaterial?(c(S,v),g(S,v)):v.isMeshStandardMaterial?(c(S,v),x(S,v),v.isMeshPhysicalMaterial&&y(S,v,T)):v.isMeshMatcapMaterial?(c(S,v),b(S,v)):v.isMeshDepthMaterial?c(S,v):v.isMeshDistanceMaterial?(c(S,v),E(S,v)):v.isMeshNormalMaterial?c(S,v):v.isLineBasicMaterial?(f(S,v),v.isLineDashedMaterial&&h(S,v)):v.isPointsMaterial?p(S,v,N,U):v.isSpriteMaterial?m(S,v):v.isShadowMaterial?(S.color.value.copy(v.color),S.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function c(S,v){S.opacity.value=v.opacity,v.color&&S.diffuse.value.copy(v.color),v.emissive&&S.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(S.map.value=v.map,i(v.map,S.mapTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,i(v.alphaMap,S.alphaMapTransform)),v.bumpMap&&(S.bumpMap.value=v.bumpMap,i(v.bumpMap,S.bumpMapTransform),S.bumpScale.value=v.bumpScale,v.side===kn&&(S.bumpScale.value*=-1)),v.normalMap&&(S.normalMap.value=v.normalMap,i(v.normalMap,S.normalMapTransform),S.normalScale.value.copy(v.normalScale),v.side===kn&&S.normalScale.value.negate()),v.displacementMap&&(S.displacementMap.value=v.displacementMap,i(v.displacementMap,S.displacementMapTransform),S.displacementScale.value=v.displacementScale,S.displacementBias.value=v.displacementBias),v.emissiveMap&&(S.emissiveMap.value=v.emissiveMap,i(v.emissiveMap,S.emissiveMapTransform)),v.specularMap&&(S.specularMap.value=v.specularMap,i(v.specularMap,S.specularMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest);const N=t.get(v),U=N.envMap,T=N.envMapRotation;U&&(S.envMap.value=U,vs.copy(T),vs.x*=-1,vs.y*=-1,vs.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),S.envMapRotation.value.setFromMatrix4(SA.makeRotationFromEuler(vs)),S.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=v.reflectivity,S.ior.value=v.ior,S.refractionRatio.value=v.refractionRatio),v.lightMap&&(S.lightMap.value=v.lightMap,S.lightMapIntensity.value=v.lightMapIntensity,i(v.lightMap,S.lightMapTransform)),v.aoMap&&(S.aoMap.value=v.aoMap,S.aoMapIntensity.value=v.aoMapIntensity,i(v.aoMap,S.aoMapTransform))}function f(S,v){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,v.map&&(S.map.value=v.map,i(v.map,S.mapTransform))}function h(S,v){S.dashSize.value=v.dashSize,S.totalSize.value=v.dashSize+v.gapSize,S.scale.value=v.scale}function p(S,v,N,U){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,S.size.value=v.size*N,S.scale.value=U*.5,v.map&&(S.map.value=v.map,i(v.map,S.uvTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,i(v.alphaMap,S.alphaMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest)}function m(S,v){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,S.rotation.value=v.rotation,v.map&&(S.map.value=v.map,i(v.map,S.mapTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,i(v.alphaMap,S.alphaMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest)}function g(S,v){S.specular.value.copy(v.specular),S.shininess.value=Math.max(v.shininess,1e-4)}function _(S,v){v.gradientMap&&(S.gradientMap.value=v.gradientMap)}function x(S,v){S.metalness.value=v.metalness,v.metalnessMap&&(S.metalnessMap.value=v.metalnessMap,i(v.metalnessMap,S.metalnessMapTransform)),S.roughness.value=v.roughness,v.roughnessMap&&(S.roughnessMap.value=v.roughnessMap,i(v.roughnessMap,S.roughnessMapTransform)),v.envMap&&(S.envMapIntensity.value=v.envMapIntensity)}function y(S,v,N){S.ior.value=v.ior,v.sheen>0&&(S.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),S.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(S.sheenColorMap.value=v.sheenColorMap,i(v.sheenColorMap,S.sheenColorMapTransform)),v.sheenRoughnessMap&&(S.sheenRoughnessMap.value=v.sheenRoughnessMap,i(v.sheenRoughnessMap,S.sheenRoughnessMapTransform))),v.clearcoat>0&&(S.clearcoat.value=v.clearcoat,S.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(S.clearcoatMap.value=v.clearcoatMap,i(v.clearcoatMap,S.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,i(v.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(S.clearcoatNormalMap.value=v.clearcoatNormalMap,i(v.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===kn&&S.clearcoatNormalScale.value.negate())),v.dispersion>0&&(S.dispersion.value=v.dispersion),v.iridescence>0&&(S.iridescence.value=v.iridescence,S.iridescenceIOR.value=v.iridescenceIOR,S.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(S.iridescenceMap.value=v.iridescenceMap,i(v.iridescenceMap,S.iridescenceMapTransform)),v.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=v.iridescenceThicknessMap,i(v.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),v.transmission>0&&(S.transmission.value=v.transmission,S.transmissionSamplerMap.value=N.texture,S.transmissionSamplerSize.value.set(N.width,N.height),v.transmissionMap&&(S.transmissionMap.value=v.transmissionMap,i(v.transmissionMap,S.transmissionMapTransform)),S.thickness.value=v.thickness,v.thicknessMap&&(S.thicknessMap.value=v.thicknessMap,i(v.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=v.attenuationDistance,S.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(S.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(S.anisotropyMap.value=v.anisotropyMap,i(v.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=v.specularIntensity,S.specularColor.value.copy(v.specularColor),v.specularColorMap&&(S.specularColorMap.value=v.specularColorMap,i(v.specularColorMap,S.specularColorMapTransform)),v.specularIntensityMap&&(S.specularIntensityMap.value=v.specularIntensityMap,i(v.specularIntensityMap,S.specularIntensityMapTransform))}function b(S,v){v.matcap&&(S.matcap.value=v.matcap)}function E(S,v){const N=t.get(v).light;S.referencePosition.value.setFromMatrixPosition(N.matrixWorld),S.nearDistance.value=N.shadow.camera.near,S.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function EA(r,t,i,s){let l={},c={},f=[];const h=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function p(N,U){const T=U.program;s.uniformBlockBinding(N,T)}function m(N,U){let T=l[N.id];T===void 0&&(b(N),T=g(N),l[N.id]=T,N.addEventListener("dispose",S));const I=U.program;s.updateUBOMapping(N,I);const P=t.render.frame;c[N.id]!==P&&(x(N),c[N.id]=P)}function g(N){const U=_();N.__bindingPointIndex=U;const T=r.createBuffer(),I=N.__size,P=N.usage;return r.bindBuffer(r.UNIFORM_BUFFER,T),r.bufferData(r.UNIFORM_BUFFER,I,P),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,U,T),T}function _(){for(let N=0;N<h;N++)if(f.indexOf(N)===-1)return f.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(N){const U=l[N.id],T=N.uniforms,I=N.__cache;r.bindBuffer(r.UNIFORM_BUFFER,U);for(let P=0,L=T.length;P<L;P++){const V=Array.isArray(T[P])?T[P]:[T[P]];for(let w=0,C=V.length;w<C;w++){const G=V[w];if(y(G,P,w,I)===!0){const ot=G.__offset,at=Array.isArray(G.value)?G.value:[G.value];let pt=0;for(let mt=0;mt<at.length;mt++){const F=at[mt],K=E(F);typeof F=="number"||typeof F=="boolean"?(G.__data[0]=F,r.bufferSubData(r.UNIFORM_BUFFER,ot+pt,G.__data)):F.isMatrix3?(G.__data[0]=F.elements[0],G.__data[1]=F.elements[1],G.__data[2]=F.elements[2],G.__data[3]=0,G.__data[4]=F.elements[3],G.__data[5]=F.elements[4],G.__data[6]=F.elements[5],G.__data[7]=0,G.__data[8]=F.elements[6],G.__data[9]=F.elements[7],G.__data[10]=F.elements[8],G.__data[11]=0):(F.toArray(G.__data,pt),pt+=K.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,ot,G.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function y(N,U,T,I){const P=N.value,L=U+"_"+T;if(I[L]===void 0)return typeof P=="number"||typeof P=="boolean"?I[L]=P:I[L]=P.clone(),!0;{const V=I[L];if(typeof P=="number"||typeof P=="boolean"){if(V!==P)return I[L]=P,!0}else if(V.equals(P)===!1)return V.copy(P),!0}return!1}function b(N){const U=N.uniforms;let T=0;const I=16;for(let L=0,V=U.length;L<V;L++){const w=Array.isArray(U[L])?U[L]:[U[L]];for(let C=0,G=w.length;C<G;C++){const ot=w[C],at=Array.isArray(ot.value)?ot.value:[ot.value];for(let pt=0,mt=at.length;pt<mt;pt++){const F=at[pt],K=E(F),Y=T%I,xt=Y%K.boundary,bt=Y+xt;T+=xt,bt!==0&&I-bt<K.storage&&(T+=I-bt),ot.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),ot.__offset=T,T+=K.storage}}}const P=T%I;return P>0&&(T+=I-P),N.__size=T,N.__cache={},this}function E(N){const U={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(U.boundary=4,U.storage=4):N.isVector2?(U.boundary=8,U.storage=8):N.isVector3||N.isColor?(U.boundary=16,U.storage=12):N.isVector4?(U.boundary=16,U.storage=16):N.isMatrix3?(U.boundary=48,U.storage=48):N.isMatrix4?(U.boundary=64,U.storage=64):N.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",N),U}function S(N){const U=N.target;U.removeEventListener("dispose",S);const T=f.indexOf(U.__bindingPointIndex);f.splice(T,1),r.deleteBuffer(l[U.id]),delete l[U.id],delete c[U.id]}function v(){for(const N in l)r.deleteBuffer(l[N]);f=[],l={},c={}}return{bind:p,update:m,dispose:v}}class bA{constructor(t={}){const{canvas:i=hM(),context:s=null,depth:l=!0,stencil:c=!1,alpha:f=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:x=!1}=t;this.isWebGLRenderer=!0;let y;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=s.getContextAttributes().alpha}else y=f;const b=new Uint32Array(4),E=new Int32Array(4);let S=null,v=null;const N=[],U=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fi,this.toneMapping=Wa,this.toneMappingExposure=1;const T=this;let I=!1,P=0,L=0,V=null,w=-1,C=null;const G=new Je,ot=new Je;let at=null;const pt=new Se(0);let mt=0,F=i.width,K=i.height,Y=1,xt=null,bt=null;const B=new Je(0,0,F,K),et=new Je(0,0,F,K);let St=!1;const Q=new Ld;let ut=!1,Et=!1;const yt=new qe,Ht=new qe,Ft=new tt,ne=new Je,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let fe=!1;function Xe(){return V===null?Y:1}let q=s;function bn(D,j){return i.getContext(D,j)}try{const D={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Ad}`),i.addEventListener("webglcontextlost",vt,!1),i.addEventListener("webglcontextrestored",Ct,!1),i.addEventListener("webglcontextcreationerror",Nt,!1),q===null){const j="webgl2";if(q=bn(j,D),q===null)throw bn(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let ue,me,Zt,we,qt,z,R,it,ht,Mt,gt,Xt,Ut,Pt,ge,At,zt,Yt,jt,Ot,Jt,ae,Oe,X;function Rt(){ue=new wT(q),ue.init(),ae=new pA(q,ue),me=new ET(q,ue,t,ae),Zt=new fA(q,ue),me.reverseDepthBuffer&&x&&Zt.buffers.depth.setReversed(!0),we=new NT(q),qt=new K1,z=new dA(q,ue,Zt,qt,me,ae,we),R=new TT(T),it=new CT(T),ht=new FM(q),Oe=new ST(q,ht),Mt=new DT(q,ht,we,Oe),gt=new OT(q,Mt,ht,we),jt=new LT(q,me,z),At=new bT(qt),Xt=new Z1(T,R,it,ue,me,Oe,At),Ut=new MA(T,qt),Pt=new J1,ge=new aA(ue),Yt=new yT(T,R,it,Zt,gt,y,p),zt=new cA(T,gt,me),X=new EA(q,we,me,Zt),Ot=new MT(q,ue,we),Jt=new UT(q,ue,we),we.programs=Xt.programs,T.capabilities=me,T.extensions=ue,T.properties=qt,T.renderLists=Pt,T.shadowMap=zt,T.state=Zt,T.info=we}Rt();const ct=new yA(T,q);this.xr=ct,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const D=ue.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=ue.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(D){D!==void 0&&(Y=D,this.setSize(F,K,!1))},this.getSize=function(D){return D.set(F,K)},this.setSize=function(D,j,rt=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=D,K=j,i.width=Math.floor(D*Y),i.height=Math.floor(j*Y),rt===!0&&(i.style.width=D+"px",i.style.height=j+"px"),this.setViewport(0,0,D,j)},this.getDrawingBufferSize=function(D){return D.set(F*Y,K*Y).floor()},this.setDrawingBufferSize=function(D,j,rt){F=D,K=j,Y=rt,i.width=Math.floor(D*rt),i.height=Math.floor(j*rt),this.setViewport(0,0,D,j)},this.getCurrentViewport=function(D){return D.copy(G)},this.getViewport=function(D){return D.copy(B)},this.setViewport=function(D,j,rt,st){D.isVector4?B.set(D.x,D.y,D.z,D.w):B.set(D,j,rt,st),Zt.viewport(G.copy(B).multiplyScalar(Y).round())},this.getScissor=function(D){return D.copy(et)},this.setScissor=function(D,j,rt,st){D.isVector4?et.set(D.x,D.y,D.z,D.w):et.set(D,j,rt,st),Zt.scissor(ot.copy(et).multiplyScalar(Y).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(D){Zt.setScissorTest(St=D)},this.setOpaqueSort=function(D){xt=D},this.setTransparentSort=function(D){bt=D},this.getClearColor=function(D){return D.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(D=!0,j=!0,rt=!0){let st=0;if(D){let W=!1;if(V!==null){const Tt=V.texture.format;W=Tt===Nd||Tt===Ud||Tt===Dd}if(W){const Tt=V.texture.type,wt=Tt===ua||Tt===bs||Tt===Io||Tt===Dr||Tt===Cd||Tt===wd,Dt=Yt.getClearColor(),Gt=Yt.getClearAlpha(),te=Dt.r,Qt=Dt.g,Bt=Dt.b;wt?(b[0]=te,b[1]=Qt,b[2]=Bt,b[3]=Gt,q.clearBufferuiv(q.COLOR,0,b)):(E[0]=te,E[1]=Qt,E[2]=Bt,E[3]=Gt,q.clearBufferiv(q.COLOR,0,E))}else st|=q.COLOR_BUFFER_BIT}j&&(st|=q.DEPTH_BUFFER_BIT),rt&&(st|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",vt,!1),i.removeEventListener("webglcontextrestored",Ct,!1),i.removeEventListener("webglcontextcreationerror",Nt,!1),Pt.dispose(),ge.dispose(),qt.dispose(),R.dispose(),it.dispose(),gt.dispose(),Oe.dispose(),X.dispose(),Xt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",zr),ct.removeEventListener("sessionend",Br),Ai.stop()};function vt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const D=we.autoReset,j=zt.enabled,rt=zt.autoUpdate,st=zt.needsUpdate,W=zt.type;Rt(),we.autoReset=D,zt.enabled=j,zt.autoUpdate=rt,zt.needsUpdate=st,zt.type=W}function Nt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function $t(D){const j=D.target;j.removeEventListener("dispose",$t),je(j)}function je(D){on(D),qt.remove(D)}function on(D){const j=qt.get(D).programs;j!==void 0&&(j.forEach(function(rt){Xt.releaseProgram(rt)}),D.isShaderMaterial&&Xt.releaseShaderCache(D))}this.renderBufferDirect=function(D,j,rt,st,W,Tt){j===null&&(j=Le);const wt=W.isMesh&&W.matrixWorld.determinant()<0,Dt=Fr(D,j,rt,st,W);Zt.setMaterial(st,wt);let Gt=rt.index,te=1;if(st.wireframe===!0){if(Gt=Mt.getWireframeAttribute(rt),Gt===void 0)return;te=2}const Qt=rt.drawRange,Bt=rt.attributes.position;let Me=Qt.start*te,De=(Qt.start+Qt.count)*te;Tt!==null&&(Me=Math.max(Me,Tt.start*te),De=Math.min(De,(Tt.start+Tt.count)*te)),Gt!==null?(Me=Math.max(Me,0),De=Math.min(De,Gt.count)):Bt!=null&&(Me=Math.max(Me,0),De=Math.min(De,Bt.count));const Pe=De-Me;if(Pe<0||Pe===1/0)return;Oe.setup(W,st,Dt,rt,Gt);let Tn,xe=Ot;if(Gt!==null&&(Tn=ht.get(Gt),xe=Jt,xe.setIndex(Tn)),W.isMesh)st.wireframe===!0?(Zt.setLineWidth(st.wireframeLinewidth*Xe()),xe.setMode(q.LINES)):xe.setMode(q.TRIANGLES);else if(W.isLine){let Vt=st.linewidth;Vt===void 0&&(Vt=1),Zt.setLineWidth(Vt*Xe()),W.isLineSegments?xe.setMode(q.LINES):W.isLineLoop?xe.setMode(q.LINE_LOOP):xe.setMode(q.LINE_STRIP)}else W.isPoints?xe.setMode(q.POINTS):W.isSprite&&xe.setMode(q.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)xe.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))xe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Vt=W._multiDrawStarts,ln=W._multiDrawCounts,ie=W._multiDrawCount,On=Gt?ht.get(Gt).bytesPerElement:1,ha=qt.get(st).currentProgram.getUniforms();for(let xn=0;xn<ie;xn++)ha.setValue(q,"_gl_DrawID",xn),xe.render(Vt[xn]/On,ln[xn])}else if(W.isInstancedMesh)xe.renderInstances(Me,Pe,W.count);else if(rt.isInstancedBufferGeometry){const Vt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,ln=Math.min(rt.instanceCount,Vt);xe.renderInstances(Me,Pe,ln)}else xe.render(Me,Pe)};function Ee(D,j,rt){D.transparent===!0&&D.side===sa&&D.forceSinglePass===!1?(D.side=kn,D.needsUpdate=!0,Ye(D,j,rt),D.side=qa,D.needsUpdate=!0,Ye(D,j,rt),D.side=sa):Ye(D,j,rt)}this.compile=function(D,j,rt=null){rt===null&&(rt=D),v=ge.get(rt),v.init(j),U.push(v),rt.traverseVisible(function(W){W.isLight&&W.layers.test(j.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),D!==rt&&D.traverseVisible(function(W){W.isLight&&W.layers.test(j.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),v.setupLights();const st=new Set;return D.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const Tt=W.material;if(Tt)if(Array.isArray(Tt))for(let wt=0;wt<Tt.length;wt++){const Dt=Tt[wt];Ee(Dt,rt,W),st.add(Dt)}else Ee(Tt,rt,W),st.add(Tt)}),U.pop(),v=null,st},this.compileAsync=function(D,j,rt=null){const st=this.compile(D,j,rt);return new Promise(W=>{function Tt(){if(st.forEach(function(wt){qt.get(wt).currentProgram.isReady()&&st.delete(wt)}),st.size===0){W(D);return}setTimeout(Tt,10)}ue.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let _n=null;function pi(D){_n&&_n(D)}function zr(){Ai.stop()}function Br(){Ai.start()}const Ai=new hv;Ai.setAnimationLoop(pi),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(D){_n=D,ct.setAnimationLoop(D),D===null?Ai.stop():Ai.start()},ct.addEventListener("sessionstart",zr),ct.addEventListener("sessionend",Br),this.render=function(D,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(j),j=ct.getCamera()),D.isScene===!0&&D.onBeforeRender(T,D,j,V),v=ge.get(D,U.length),v.init(j),U.push(v),Ht.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Q.setFromProjectionMatrix(Ht),Et=this.localClippingEnabled,ut=At.init(this.clippingPlanes,Et),S=Pt.get(D,N.length),S.init(),N.push(S),ct.enabled===!0&&ct.isPresenting===!0){const Tt=T.xr.getDepthSensingMesh();Tt!==null&&Za(Tt,j,-1/0,T.sortObjects)}Za(D,j,0,T.sortObjects),S.finish(),T.sortObjects===!0&&S.sort(xt,bt),fe=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,fe&&Yt.addToRenderList(S,D),this.info.render.frame++,ut===!0&&At.beginShadows();const rt=v.state.shadowsArray;zt.render(rt,D,j),ut===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=S.opaque,W=S.transmissive;if(v.setupLights(),j.isArrayCamera){const Tt=j.cameras;if(W.length>0)for(let wt=0,Dt=Tt.length;wt<Dt;wt++){const Gt=Tt[wt];Ir(st,W,D,Gt)}fe&&Yt.render(D);for(let wt=0,Dt=Tt.length;wt<Dt;wt++){const Gt=Tt[wt];Cs(S,D,Gt,Gt.viewport)}}else W.length>0&&Ir(st,W,D,j),fe&&Yt.render(D),Cs(S,D,j);V!==null&&(z.updateMultisampleRenderTarget(V),z.updateRenderTargetMipmap(V)),D.isScene===!0&&D.onAfterRender(T,D,j),Oe.resetDefaultState(),w=-1,C=null,U.pop(),U.length>0?(v=U[U.length-1],ut===!0&&At.setGlobalState(T.clippingPlanes,v.state.camera)):v=null,N.pop(),N.length>0?S=N[N.length-1]:S=null};function Za(D,j,rt,st){if(D.visible===!1)return;if(D.layers.test(j.layers)){if(D.isGroup)rt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(j);else if(D.isLight)v.pushLight(D),D.castShadow&&v.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Q.intersectsSprite(D)){st&&ne.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Ht);const wt=gt.update(D),Dt=D.material;Dt.visible&&S.push(D,wt,Dt,rt,ne.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Q.intersectsObject(D))){const wt=gt.update(D),Dt=D.material;if(st&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),ne.copy(D.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ne.copy(wt.boundingSphere.center)),ne.applyMatrix4(D.matrixWorld).applyMatrix4(Ht)),Array.isArray(Dt)){const Gt=wt.groups;for(let te=0,Qt=Gt.length;te<Qt;te++){const Bt=Gt[te],Me=Dt[Bt.materialIndex];Me&&Me.visible&&S.push(D,wt,Me,rt,ne.z,Bt)}}else Dt.visible&&S.push(D,wt,Dt,rt,ne.z,null)}}const Tt=D.children;for(let wt=0,Dt=Tt.length;wt<Dt;wt++)Za(Tt[wt],j,rt,st)}function Cs(D,j,rt,st){const W=D.opaque,Tt=D.transmissive,wt=D.transparent;v.setupLightsView(rt),ut===!0&&At.setGlobalState(T.clippingPlanes,rt),st&&Zt.viewport(G.copy(st)),W.length>0&&Ka(W,j,rt),Tt.length>0&&Ka(Tt,j,rt),wt.length>0&&Ka(wt,j,rt),Zt.buffers.depth.setTest(!0),Zt.buffers.depth.setMask(!0),Zt.buffers.color.setMask(!0),Zt.setPolygonOffset(!1)}function Ir(D,j,rt,st){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[st.id]===void 0&&(v.state.transmissionRenderTarget[st.id]=new Ts(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?Fo:ua,minFilter:Es,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:be.workingColorSpace}));const Tt=v.state.transmissionRenderTarget[st.id],wt=st.viewport||G;Tt.setSize(wt.z,wt.w);const Dt=T.getRenderTarget();T.setRenderTarget(Tt),T.getClearColor(pt),mt=T.getClearAlpha(),mt<1&&T.setClearColor(16777215,.5),T.clear(),fe&&Yt.render(rt);const Gt=T.toneMapping;T.toneMapping=Wa;const te=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),v.setupLightsView(st),ut===!0&&At.setGlobalState(T.clippingPlanes,st),Ka(D,rt,st),z.updateMultisampleRenderTarget(Tt),z.updateRenderTargetMipmap(Tt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Bt=0,Me=j.length;Bt<Me;Bt++){const De=j[Bt],Pe=De.object,Tn=De.geometry,xe=De.material,Vt=De.group;if(xe.side===sa&&Pe.layers.test(st.layers)){const ln=xe.side;xe.side=kn,xe.needsUpdate=!0,mi(Pe,rt,st,Tn,xe,Vt),xe.side=ln,xe.needsUpdate=!0,Qt=!0}}Qt===!0&&(z.updateMultisampleRenderTarget(Tt),z.updateRenderTargetMipmap(Tt))}T.setRenderTarget(Dt),T.setClearColor(pt,mt),te!==void 0&&(st.viewport=te),T.toneMapping=Gt}function Ka(D,j,rt){const st=j.isScene===!0?j.overrideMaterial:null;for(let W=0,Tt=D.length;W<Tt;W++){const wt=D[W],Dt=wt.object,Gt=wt.geometry,te=st===null?wt.material:st,Qt=wt.group;Dt.layers.test(rt.layers)&&mi(Dt,j,rt,Gt,te,Qt)}}function mi(D,j,rt,st,W,Tt){D.onBeforeRender(T,j,rt,st,W,Tt),D.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),W.onBeforeRender(T,j,rt,st,D,Tt),W.transparent===!0&&W.side===sa&&W.forceSinglePass===!1?(W.side=kn,W.needsUpdate=!0,T.renderBufferDirect(rt,j,st,W,D,Tt),W.side=qa,W.needsUpdate=!0,T.renderBufferDirect(rt,j,st,W,D,Tt),W.side=sa):T.renderBufferDirect(rt,j,st,W,D,Tt),D.onAfterRender(T,j,rt,st,W,Tt)}function Ye(D,j,rt){j.isScene!==!0&&(j=Le);const st=qt.get(D),W=v.state.lights,Tt=v.state.shadowsArray,wt=W.state.version,Dt=Xt.getParameters(D,W.state,Tt,j,rt),Gt=Xt.getProgramCacheKey(Dt);let te=st.programs;st.environment=D.isMeshStandardMaterial?j.environment:null,st.fog=j.fog,st.envMap=(D.isMeshStandardMaterial?it:R).get(D.envMap||st.environment),st.envMapRotation=st.environment!==null&&D.envMap===null?j.environmentRotation:D.envMapRotation,te===void 0&&(D.addEventListener("dispose",$t),te=new Map,st.programs=te);let Qt=te.get(Gt);if(Qt!==void 0){if(st.currentProgram===Qt&&st.lightsStateVersion===wt)return Oi(D,Dt),Qt}else Dt.uniforms=Xt.getUniforms(D),D.onBeforeCompile(Dt,T),Qt=Xt.acquireProgram(Dt,Gt),te.set(Gt,Qt),st.uniforms=Dt.uniforms;const Bt=st.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Bt.clippingPlanes=At.uniform),Oi(D,Dt),st.needsLights=jc(D),st.lightsStateVersion=wt,st.needsLights&&(Bt.ambientLightColor.value=W.state.ambient,Bt.lightProbe.value=W.state.probe,Bt.directionalLights.value=W.state.directional,Bt.directionalLightShadows.value=W.state.directionalShadow,Bt.spotLights.value=W.state.spot,Bt.spotLightShadows.value=W.state.spotShadow,Bt.rectAreaLights.value=W.state.rectArea,Bt.ltc_1.value=W.state.rectAreaLTC1,Bt.ltc_2.value=W.state.rectAreaLTC2,Bt.pointLights.value=W.state.point,Bt.pointLightShadows.value=W.state.pointShadow,Bt.hemisphereLights.value=W.state.hemi,Bt.directionalShadowMap.value=W.state.directionalShadowMap,Bt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Bt.spotShadowMap.value=W.state.spotShadowMap,Bt.spotLightMatrix.value=W.state.spotLightMatrix,Bt.spotLightMap.value=W.state.spotLightMap,Bt.pointShadowMap.value=W.state.pointShadowMap,Bt.pointShadowMatrix.value=W.state.pointShadowMatrix),st.currentProgram=Qt,st.uniformsList=null,Qt}function vn(D){if(D.uniformsList===null){const j=D.currentProgram.getUniforms();D.uniformsList=Lc.seqWithValue(j.seq,D.uniforms)}return D.uniformsList}function Oi(D,j){const rt=qt.get(D);rt.outputColorSpace=j.outputColorSpace,rt.batching=j.batching,rt.batchingColor=j.batchingColor,rt.instancing=j.instancing,rt.instancingColor=j.instancingColor,rt.instancingMorph=j.instancingMorph,rt.skinning=j.skinning,rt.morphTargets=j.morphTargets,rt.morphNormals=j.morphNormals,rt.morphColors=j.morphColors,rt.morphTargetsCount=j.morphTargetsCount,rt.numClippingPlanes=j.numClippingPlanes,rt.numIntersection=j.numClipIntersection,rt.vertexAlphas=j.vertexAlphas,rt.vertexTangents=j.vertexTangents,rt.toneMapping=j.toneMapping}function Fr(D,j,rt,st,W){j.isScene!==!0&&(j=Le),z.resetTextureUnits();const Tt=j.fog,wt=st.isMeshStandardMaterial?j.environment:null,Dt=V===null?T.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Lr,Gt=(st.isMeshStandardMaterial?it:R).get(st.envMap||wt),te=st.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Qt=!!rt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Bt=!!rt.morphAttributes.position,Me=!!rt.morphAttributes.normal,De=!!rt.morphAttributes.color;let Pe=Wa;st.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Pe=T.toneMapping);const Tn=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,xe=Tn!==void 0?Tn.length:0,Vt=qt.get(st),ln=v.state.lights;if(ut===!0&&(Et===!0||D!==C)){const An=D===C&&st.id===w;At.setState(st,D,An)}let ie=!1;st.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==ln.state.version||Vt.outputColorSpace!==Dt||W.isBatchedMesh&&Vt.batching===!1||!W.isBatchedMesh&&Vt.batching===!0||W.isBatchedMesh&&Vt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Vt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Vt.instancing===!1||!W.isInstancedMesh&&Vt.instancing===!0||W.isSkinnedMesh&&Vt.skinning===!1||!W.isSkinnedMesh&&Vt.skinning===!0||W.isInstancedMesh&&Vt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Vt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Vt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Vt.instancingMorph===!1&&W.morphTexture!==null||Vt.envMap!==Gt||st.fog===!0&&Vt.fog!==Tt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==At.numPlanes||Vt.numIntersection!==At.numIntersection)||Vt.vertexAlphas!==te||Vt.vertexTangents!==Qt||Vt.morphTargets!==Bt||Vt.morphNormals!==Me||Vt.morphColors!==De||Vt.toneMapping!==Pe||Vt.morphTargetsCount!==xe)&&(ie=!0):(ie=!0,Vt.__version=st.version);let On=Vt.currentProgram;ie===!0&&(On=Ye(st,j,W));let ha=!1,xn=!1,da=!1;const Ce=On.getUniforms(),ti=Vt.uniforms;if(Zt.useProgram(On.program)&&(ha=!0,xn=!0,da=!0),st.id!==w&&(w=st.id,xn=!0),ha||C!==D){Zt.buffers.depth.getReversed()?(yt.copy(D.projectionMatrix),pM(yt),mM(yt),Ce.setValue(q,"projectionMatrix",yt)):Ce.setValue(q,"projectionMatrix",D.projectionMatrix),Ce.setValue(q,"viewMatrix",D.matrixWorldInverse);const gi=Ce.map.cameraPosition;gi!==void 0&&gi.setValue(q,Ft.setFromMatrixPosition(D.matrixWorld)),me.logarithmicDepthBuffer&&Ce.setValue(q,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Ce.setValue(q,"isOrthographic",D.isOrthographicCamera===!0),C!==D&&(C=D,xn=!0,da=!0)}if(W.isSkinnedMesh){Ce.setOptional(q,W,"bindMatrix"),Ce.setOptional(q,W,"bindMatrixInverse");const An=W.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),Ce.setValue(q,"boneTexture",An.boneTexture,z))}W.isBatchedMesh&&(Ce.setOptional(q,W,"batchingTexture"),Ce.setValue(q,"batchingTexture",W._matricesTexture,z),Ce.setOptional(q,W,"batchingIdTexture"),Ce.setValue(q,"batchingIdTexture",W._indirectTexture,z),Ce.setOptional(q,W,"batchingColorTexture"),W._colorsTexture!==null&&Ce.setValue(q,"batchingColorTexture",W._colorsTexture,z));const dn=rt.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&jt.update(W,rt,On),(xn||Vt.receiveShadow!==W.receiveShadow)&&(Vt.receiveShadow=W.receiveShadow,Ce.setValue(q,"receiveShadow",W.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(ti.envMap.value=Gt,ti.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&j.environment!==null&&(ti.envMapIntensity.value=j.environmentIntensity),xn&&(Ce.setValue(q,"toneMappingExposure",T.toneMappingExposure),Vt.needsLights&&Xc(ti,da),Tt&&st.fog===!0&&Ut.refreshFogUniforms(ti,Tt),Ut.refreshMaterialUniforms(ti,st,Y,K,v.state.transmissionRenderTarget[D.id]),Lc.upload(q,vn(Vt),ti,z)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Lc.upload(q,vn(Vt),ti,z),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Ce.setValue(q,"center",W.center),Ce.setValue(q,"modelViewMatrix",W.modelViewMatrix),Ce.setValue(q,"normalMatrix",W.normalMatrix),Ce.setValue(q,"modelMatrix",W.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const An=st.uniformsGroups;for(let gi=0,ei=An.length;gi<ei;gi++){const Pi=An[gi];X.update(Pi,On),X.bind(Pi,On)}}return On}function Xc(D,j){D.ambientLightColor.needsUpdate=j,D.lightProbe.needsUpdate=j,D.directionalLights.needsUpdate=j,D.directionalLightShadows.needsUpdate=j,D.pointLights.needsUpdate=j,D.pointLightShadows.needsUpdate=j,D.spotLights.needsUpdate=j,D.spotLightShadows.needsUpdate=j,D.rectAreaLights.needsUpdate=j,D.hemisphereLights.needsUpdate=j}function jc(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(D,j,rt){qt.get(D.texture).__webglTexture=j,qt.get(D.depthTexture).__webglTexture=rt;const st=qt.get(D);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=rt===void 0,st.__autoAllocateDepthBuffer||ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,j){const rt=qt.get(D);rt.__webglFramebuffer=j,rt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(D,j=0,rt=0){V=D,P=j,L=rt;let st=!0,W=null,Tt=!1,wt=!1;if(D){const Gt=qt.get(D);if(Gt.__useDefaultFramebuffer!==void 0)Zt.bindFramebuffer(q.FRAMEBUFFER,null),st=!1;else if(Gt.__webglFramebuffer===void 0)z.setupRenderTarget(D);else if(Gt.__hasExternalTextures)z.rebindTextures(D,qt.get(D.texture).__webglTexture,qt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Bt=D.depthTexture;if(Gt.__boundDepthTexture!==Bt){if(Bt!==null&&qt.has(Bt)&&(D.width!==Bt.image.width||D.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(D)}}const te=D.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(wt=!0);const Qt=qt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Qt[j])?W=Qt[j][rt]:W=Qt[j],Tt=!0):D.samples>0&&z.useMultisampledRTT(D)===!1?W=qt.get(D).__webglMultisampledFramebuffer:Array.isArray(Qt)?W=Qt[rt]:W=Qt,G.copy(D.viewport),ot.copy(D.scissor),at=D.scissorTest}else G.copy(B).multiplyScalar(Y).floor(),ot.copy(et).multiplyScalar(Y).floor(),at=St;if(Zt.bindFramebuffer(q.FRAMEBUFFER,W)&&st&&Zt.drawBuffers(D,W),Zt.viewport(G),Zt.scissor(ot),Zt.setScissorTest(at),Tt){const Gt=qt.get(D.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+j,Gt.__webglTexture,rt)}else if(wt){const Gt=qt.get(D.texture),te=j||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Gt.__webglTexture,rt||0,te)}w=-1},this.readRenderTargetPixels=function(D,j,rt,st,W,Tt,wt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=qt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){Zt.bindFramebuffer(q.FRAMEBUFFER,Dt);try{const Gt=D.texture,te=Gt.format,Qt=Gt.type;if(!me.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=D.width-st&&rt>=0&&rt<=D.height-W&&q.readPixels(j,rt,st,W,ae.convert(te),ae.convert(Qt),Tt)}finally{const Gt=V!==null?qt.get(V).__webglFramebuffer:null;Zt.bindFramebuffer(q.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(D,j,rt,st,W,Tt,wt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=qt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){const Gt=D.texture,te=Gt.format,Qt=Gt.type;if(!me.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=D.width-st&&rt>=0&&rt<=D.height-W){Zt.bindFramebuffer(q.FRAMEBUFFER,Dt);const Bt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Bt),q.bufferData(q.PIXEL_PACK_BUFFER,Tt.byteLength,q.STREAM_READ),q.readPixels(j,rt,st,W,ae.convert(te),ae.convert(Qt),0);const Me=V!==null?qt.get(V).__webglFramebuffer:null;Zt.bindFramebuffer(q.FRAMEBUFFER,Me);const De=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await dM(q,De,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Bt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Tt),q.deleteBuffer(Bt),q.deleteSync(De),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,j=null,rt=0){D.isTexture!==!0&&(zo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,D=arguments[1]);const st=Math.pow(2,-rt),W=Math.floor(D.image.width*st),Tt=Math.floor(D.image.height*st),wt=j!==null?j.x:0,Dt=j!==null?j.y:0;z.setTexture2D(D,0),q.copyTexSubImage2D(q.TEXTURE_2D,rt,0,0,wt,Dt,W,Tt),Zt.unbindTexture()},this.copyTextureToTexture=function(D,j,rt=null,st=null,W=0){D.isTexture!==!0&&(zo("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,D=arguments[1],j=arguments[2],W=arguments[3]||0,rt=null);let Tt,wt,Dt,Gt,te,Qt,Bt,Me,De;const Pe=D.isCompressedTexture?D.mipmaps[W]:D.image;rt!==null?(Tt=rt.max.x-rt.min.x,wt=rt.max.y-rt.min.y,Dt=rt.isBox3?rt.max.z-rt.min.z:1,Gt=rt.min.x,te=rt.min.y,Qt=rt.isBox3?rt.min.z:0):(Tt=Pe.width,wt=Pe.height,Dt=Pe.depth||1,Gt=0,te=0,Qt=0),st!==null?(Bt=st.x,Me=st.y,De=st.z):(Bt=0,Me=0,De=0);const Tn=ae.convert(j.format),xe=ae.convert(j.type);let Vt;j.isData3DTexture?(z.setTexture3D(j,0),Vt=q.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(z.setTexture2DArray(j,0),Vt=q.TEXTURE_2D_ARRAY):(z.setTexture2D(j,0),Vt=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,j.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,j.unpackAlignment);const ln=q.getParameter(q.UNPACK_ROW_LENGTH),ie=q.getParameter(q.UNPACK_IMAGE_HEIGHT),On=q.getParameter(q.UNPACK_SKIP_PIXELS),ha=q.getParameter(q.UNPACK_SKIP_ROWS),xn=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,Pe.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Pe.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Gt),q.pixelStorei(q.UNPACK_SKIP_ROWS,te),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Qt);const da=D.isDataArrayTexture||D.isData3DTexture,Ce=j.isDataArrayTexture||j.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){const ti=qt.get(D),dn=qt.get(j),An=qt.get(ti.__renderTarget),gi=qt.get(dn.__renderTarget);Zt.bindFramebuffer(q.READ_FRAMEBUFFER,An.__webglFramebuffer),Zt.bindFramebuffer(q.DRAW_FRAMEBUFFER,gi.__webglFramebuffer);for(let ei=0;ei<Dt;ei++)da&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,qt.get(D).__webglTexture,W,Qt+ei),D.isDepthTexture?(Ce&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,qt.get(j).__webglTexture,W,De+ei),q.blitFramebuffer(Gt,te,Tt,wt,Bt,Me,Tt,wt,q.DEPTH_BUFFER_BIT,q.NEAREST)):Ce?q.copyTexSubImage3D(Vt,W,Bt,Me,De+ei,Gt,te,Tt,wt):q.copyTexSubImage2D(Vt,W,Bt,Me,De+ei,Gt,te,Tt,wt);Zt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Zt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Ce?D.isDataTexture||D.isData3DTexture?q.texSubImage3D(Vt,W,Bt,Me,De,Tt,wt,Dt,Tn,xe,Pe.data):j.isCompressedArrayTexture?q.compressedTexSubImage3D(Vt,W,Bt,Me,De,Tt,wt,Dt,Tn,Pe.data):q.texSubImage3D(Vt,W,Bt,Me,De,Tt,wt,Dt,Tn,xe,Pe):D.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,W,Bt,Me,Tt,wt,Tn,xe,Pe.data):D.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,W,Bt,Me,Pe.width,Pe.height,Tn,Pe.data):q.texSubImage2D(q.TEXTURE_2D,W,Bt,Me,Tt,wt,Tn,xe,Pe);q.pixelStorei(q.UNPACK_ROW_LENGTH,ln),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ie),q.pixelStorei(q.UNPACK_SKIP_PIXELS,On),q.pixelStorei(q.UNPACK_SKIP_ROWS,ha),q.pixelStorei(q.UNPACK_SKIP_IMAGES,xn),W===0&&j.generateMipmaps&&q.generateMipmap(Vt),Zt.unbindTexture()},this.copyTextureToTexture3D=function(D,j,rt=null,st=null,W=0){return D.isTexture!==!0&&(zo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),rt=arguments[0]||null,st=arguments[1]||null,D=arguments[2],j=arguments[3],W=arguments[4]||0),zo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,j,rt,st,W)},this.initRenderTarget=function(D){qt.get(D).__webglFramebuffer===void 0&&z.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?z.setTextureCube(D,0):D.isData3DTexture?z.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?z.setTexture2DArray(D,0):z.setTexture2D(D,0),Zt.unbindTexture()},this.resetState=function(){P=0,L=0,V=null,Zt.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorspace=be._getDrawingBufferColorSpace(t),i.unpackColorSpace=be._getUnpackColorSpace()}}class TA extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fa,this.environmentIntensity=1,this.environmentRotation=new fa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class Pd extends Or{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const zc=new tt,Bc=new tt,w0=new qe,Po=new Gc,Sc=new Vo,Oh=new tt,D0=new tt;class AA extends gn{constructor(t=new di,i=new Pd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[0];for(let l=1,c=i.count;l<c;l++)zc.fromBufferAttribute(i,l-1),Bc.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=zc.distanceTo(Bc);t.setAttribute("lineDistance",new Ln(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Line.threshold,f=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Sc.copy(s.boundingSphere),Sc.applyMatrix4(l),Sc.radius+=c,t.ray.intersectsSphere(Sc)===!1)return;w0.copy(l).invert(),Po.copy(t.ray).applyMatrix4(w0);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,m=this.isLineSegments?2:1,g=s.index,x=s.attributes.position;if(g!==null){const y=Math.max(0,f.start),b=Math.min(g.count,f.start+f.count);for(let E=y,S=b-1;E<S;E+=m){const v=g.getX(E),N=g.getX(E+1),U=Mc(this,t,Po,p,v,N);U&&i.push(U)}if(this.isLineLoop){const E=g.getX(b-1),S=g.getX(y),v=Mc(this,t,Po,p,E,S);v&&i.push(v)}}else{const y=Math.max(0,f.start),b=Math.min(x.count,f.start+f.count);for(let E=y,S=b-1;E<S;E+=m){const v=Mc(this,t,Po,p,E,E+1);v&&i.push(v)}if(this.isLineLoop){const E=Mc(this,t,Po,p,b-1,y);E&&i.push(E)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function Mc(r,t,i,s,l,c){const f=r.geometry.attributes.position;if(zc.fromBufferAttribute(f,l),Bc.fromBufferAttribute(f,c),i.distanceSqToSegment(zc,Bc,Oh,D0)>s)return;Oh.applyMatrix4(r.matrixWorld);const p=t.ray.origin.distanceTo(Oh);if(!(p<t.near||p>t.far))return{distance:p,point:D0.clone().applyMatrix4(r.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:r}}const U0=new tt,N0=new tt;class xv extends AA{constructor(t,i){super(t,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[];for(let l=0,c=i.count;l<c;l+=2)U0.fromBufferAttribute(i,l),N0.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+U0.distanceTo(N0);t.setAttribute("lineDistance",new Ln(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class yv extends Or{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const L0=new qe,bd=new Gc,Ec=new Vo,bc=new tt;class RA extends gn{constructor(t=new di,i=new yv){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Points.threshold,f=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Ec.copy(s.boundingSphere),Ec.applyMatrix4(l),Ec.radius+=c,t.ray.intersectsSphere(Ec)===!1)return;L0.copy(l).invert(),bd.copy(t.ray).applyMatrix4(L0);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,m=s.index,_=s.attributes.position;if(m!==null){const x=Math.max(0,f.start),y=Math.min(m.count,f.start+f.count);for(let b=x,E=y;b<E;b++){const S=m.getX(b);bc.fromBufferAttribute(_,S),O0(bc,S,p,l,t,i,this)}}else{const x=Math.max(0,f.start),y=Math.min(_.count,f.start+f.count);for(let b=x,E=y;b<E;b++)bc.fromBufferAttribute(_,b),O0(bc,b,p,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function O0(r,t,i,s,l,c,f){const h=bd.distanceSqToPoint(r);if(h<i){const p=new tt;bd.closestPointToPoint(r,p),p.applyMatrix4(s);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;c.push({distance:m,distanceToRay:Math.sqrt(h),point:p,index:t,face:null,faceIndex:null,barycoord:null,object:f})}}class Sv extends gn{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const Ph=new qe,P0=new tt,z0=new tt;class CA{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ld,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera,s=this.matrix;P0.setFromMatrixPosition(t.matrixWorld),i.position.copy(P0),z0.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(z0),i.updateMatrixWorld(),Ph.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ph),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Ph)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class wA extends CA{constructor(){super(new dv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class DA extends Sv{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new wA}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class UA extends Sv{constructor(t,i){super(t,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class B0{constructor(t=1,i=0,s=0){return this.radius=t,this.phi=i,this.theta=s,this}set(t,i,s){return this.radius=t,this.phi=i,this.theta=s,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,i,s){return this.radius=Math.sqrt(t*t+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,s),this.phi=Math.acos(Nn(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class NA extends xv{constructor(t=10,i=10,s=4473924,l=8947848){s=new Se(s),l=new Se(l);const c=i/2,f=t/i,h=t/2,p=[],m=[];for(let x=0,y=0,b=-h;x<=i;x++,b+=f){p.push(-h,0,b,h,0,b),p.push(b,0,-h,b,0,h);const E=x===c?s:l;E.toArray(m,y),y+=3,E.toArray(m,y),y+=3,E.toArray(m,y),y+=3,E.toArray(m,y),y+=3}const g=new di;g.setAttribute("position",new Ln(p,3)),g.setAttribute("color",new Ln(m,3));const _=new Pd({vertexColors:!0,toneMapped:!1});super(g,_),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class LA extends xv{constructor(t=1){const i=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],s=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],l=new di;l.setAttribute("position",new Ln(i,3)),l.setAttribute("color",new Ln(s,3));const c=new Pd({vertexColors:!0,toneMapped:!1});super(l,c),this.type="AxesHelper"}setColors(t,i,s){const l=new Se,c=this.geometry.attributes.color.array;return l.set(t),l.toArray(c,0),l.toArray(c,3),l.set(i),l.toArray(c,6),l.toArray(c,9),l.set(s),l.toArray(c,12),l.toArray(c,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class OA extends Rs{constructor(t,i=null){super(),this.object=t,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ad}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ad);const I0={type:"change"},zd={type:"start"},Mv={type:"end"},Tc=new Gc,F0=new ka,PA=Math.cos(70*fM.DEG2RAD),un=new tt,Vn=2*Math.PI,He={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},zh=1e-6;class zA extends OA{constructor(t,i=null){super(t,i),this.state=He.NONE,this.enabled=!0,this.target=new tt,this.cursor=new tt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Er.ROTATE,MIDDLE:Er.DOLLY,RIGHT:Er.PAN},this.touches={ONE:Sr.ROTATE,TWO:Sr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new tt,this._lastQuaternion=new As,this._lastTargetPosition=new tt,this._quat=new As().setFromUnitVectors(t.up,new tt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new B0,this._sphericalDelta=new B0,this._scale=1,this._panOffset=new tt,this._rotateStart=new ce,this._rotateEnd=new ce,this._rotateDelta=new ce,this._panStart=new ce,this._panEnd=new ce,this._panDelta=new ce,this._dollyStart=new ce,this._dollyEnd=new ce,this._dollyDelta=new ce,this._dollyDirection=new tt,this._mouse=new ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=IA.bind(this),this._onPointerDown=BA.bind(this),this._onPointerUp=FA.bind(this),this._onContextMenu=WA.bind(this),this._onMouseWheel=VA.bind(this),this._onKeyDown=kA.bind(this),this._onTouchStart=XA.bind(this),this._onTouchMove=jA.bind(this),this._onMouseDown=HA.bind(this),this._onMouseMove=GA.bind(this),this._interceptControlDown=qA.bind(this),this._interceptControlUp=YA.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(I0),this.update(),this.state=He.NONE}update(t=null){const i=this.object.position;un.copy(i).sub(this.target),un.applyQuaternion(this._quat),this._spherical.setFromVector3(un),this.autoRotate&&this.state===He.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=Vn:s>Math.PI&&(s-=Vn),l<-Math.PI?l+=Vn:l>Math.PI&&(l-=Vn),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let c=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const f=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),c=f!=this._spherical.radius}if(un.setFromSpherical(this._spherical),un.applyQuaternion(this._quatInverse),i.copy(this.target).add(un),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let f=null;if(this.object.isPerspectiveCamera){const h=un.length();f=this._clampDistance(h*this._scale);const p=h-f;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),c=!!p}else if(this.object.isOrthographicCamera){const h=new tt(this._mouse.x,this._mouse.y,0);h.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),c=p!==this.object.zoom;const m=new tt(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(h),this.object.updateMatrixWorld(),f=un.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;f!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(f).add(this.object.position):(Tc.origin.copy(this.object.position),Tc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Tc.direction))<PA?this.object.lookAt(this.target):(F0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Tc.intersectPlane(F0,this.target))))}else if(this.object.isOrthographicCamera){const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),f!==this.object.zoom&&(this.object.updateProjectionMatrix(),c=!0)}return this._scale=1,this._performCursorZoom=!1,c||this._lastPosition.distanceToSquared(this.object.position)>zh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>zh||this._lastTargetPosition.distanceToSquared(this.target)>zh?(this.dispatchEvent(I0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Vn/60*this.autoRotateSpeed*t:Vn/60/60*this.autoRotateSpeed}_getZoomScale(t){const i=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,i){un.setFromMatrixColumn(i,0),un.multiplyScalar(-t),this._panOffset.add(un)}_panUp(t,i){this.screenSpacePanning===!0?un.setFromMatrixColumn(i,1):(un.setFromMatrixColumn(i,0),un.crossVectors(this.object.up,un)),un.multiplyScalar(t),this._panOffset.add(un)}_pan(t,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;un.copy(l).sub(this.target);let c=un.length();c*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*c/s.clientHeight,this.object.matrix),this._panUp(2*i*c/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=t-s.left,c=i-s.top,f=s.width,h=s.height;this._mouse.x=l/f*2-1,this._mouse.y=-(c/h)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let i=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(t){const i=this._getSecondPointerPosition(t),s=t.pageX-i.x,l=t.pageY-i.y,c=Math.sqrt(s*s+l*l);this._dollyStart.set(0,c)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const s=this._getSecondPointerPosition(t),l=.5*(t.pageX+s.x),c=.5*(t.pageY+s.y);this._rotateEnd.set(l,c)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const i=this._getSecondPointerPosition(t),s=t.pageX-i.x,l=t.pageY-i.y,c=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,c),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const f=(t.pageX+i.x)*.5,h=(t.pageY+i.y)*.5;this._updateZoomParameters(f,h)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==t.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(t){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==t.pointerId)return!0;return!1}_trackPointer(t){let i=this._pointerPositions[t.pointerId];i===void 0&&(i=new ce,this._pointerPositions[t.pointerId]=i),i.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const i=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(t){const i=t.deltaMode,s={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function BA(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r)))}function IA(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function FA(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Mv),this.state=He.NONE;break;case 1:const t=this._pointers[0],i=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:i.x,pageY:i.y});break}}function HA(r){let t;switch(r.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Er.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=He.DOLLY;break;case Er.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=He.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=He.ROTATE}break;case Er.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=He.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=He.PAN}break;default:this.state=He.NONE}this.state!==He.NONE&&this.dispatchEvent(zd)}function GA(r){switch(this.state){case He.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case He.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case He.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function VA(r){this.enabled===!1||this.enableZoom===!1||this.state!==He.NONE||(r.preventDefault(),this.dispatchEvent(zd),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(Mv))}function kA(r){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(r)}function XA(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case Sr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=He.TOUCH_ROTATE;break;case Sr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=He.TOUCH_PAN;break;default:this.state=He.NONE}break;case 2:switch(this.touches.TWO){case Sr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=He.TOUCH_DOLLY_PAN;break;case Sr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=He.TOUCH_DOLLY_ROTATE;break;default:this.state=He.NONE}break;default:this.state=He.NONE}this.state!==He.NONE&&this.dispatchEvent(zd)}function jA(r){switch(this._trackPointer(r),this.state){case He.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case He.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case He.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case He.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=He.NONE}}function WA(r){this.enabled!==!1&&r.preventDefault()}function qA(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function YA(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ZA({sensorData:r}){const t=pe.useRef(null),i=pe.useRef(null),s=pe.useRef(null),l=pe.useRef(null),c=pe.useRef(null),f=pe.useRef(null),[h,p]=pe.useState("rgb"),[m,g]=pe.useState(2),[_,x]=pe.useState(50);pe.useEffect(()=>(y(),()=>{s.current&&s.current.dispose()}),[]),pe.useEffect(()=>{r&&i.current&&b()},[r,h,m,_]);const y=()=>{if(!t.current)return;const E=new TA;E.background=new Se(658970),i.current=E;const S=new hi(75,t.current.clientWidth/t.current.clientHeight,.1,1e3);S.position.set(0,10,30),l.current=S;const v=new bA({antialias:!0});v.setSize(t.current.clientWidth,t.current.clientHeight),v.setPixelRatio(window.devicePixelRatio),t.current.appendChild(v.domElement),s.current=v;const N=new zA(S,v.domElement);N.enableDamping=!0,N.dampingFactor=.05,N.minDistance=5,N.maxDistance=100,c.current=N;const U=new UA(16777215,.6);E.add(U);const T=new DA(16777215,.8);T.position.set(10,10,10),E.add(T);const I=new NA(60,30,43263,4473924);E.add(I);const P=new LA(10);E.add(P);const L=()=>{requestAnimationFrame(L),N.update(),v.render(E,S)};L();const V=()=>{t.current&&(S.aspect=t.current.clientWidth/t.current.clientHeight,S.updateProjectionMatrix(),v.setSize(t.current.clientWidth,t.current.clientHeight))};return window.addEventListener("resize",V),()=>window.removeEventListener("resize",V)},b=()=>{if(!r||!i.current)return;f.current&&(i.current.remove(f.current),f.current.geometry.dispose(),f.current.material.dispose());const{gtDepth:E,rgb:S}=r,{width:v,height:N,data:U}=E,{data:T}=S,I=[],P=[],L=2;for(let G=0;G<N;G+=L)for(let ot=0;ot<v;ot+=L){const at=G*v+ot,pt=U[at];if(pt>0&&pt<_){const mt=(ot/v-.5)*60,F=-(G/N-.5)*45,K=-pt;I.push(mt,F,K);const Y=at*4,xt=(T[Y]||0)/255,bt=(T[Y+1]||0)/255,B=(T[Y+2]||0)/255;if(h==="rgb")P.push(xt,bt,B);else if(h==="depth"){const et=pt/_;P.push(et,1-et*.5,1-et)}else if(h==="height"){const et=(F+22.5)/45;P.push(et,.5,1-et)}}}const V=new di;V.setAttribute("position",new Ln(I,3)),V.setAttribute("color",new Ln(P,3));const w=new yv({size:m,vertexColors:!0,sizeAttenuation:!0}),C=new RA(V,w);f.current=C,i.current.add(C)};return O.jsxs("div",{className:"depth-visualization",children:[O.jsxs("div",{className:"viz-header",children:[O.jsx("h2",{children:"3D Point Cloud Visualization"}),O.jsx("p",{children:"Interactive depth reconstruction from Delby sensor data"})]}),O.jsxs("div",{className:"viz-container",children:[O.jsx("div",{className:"viz-canvas",ref:t}),O.jsx("div",{className:"viz-controls",children:O.jsxs("div",{className:"control-panel-3d",children:[O.jsx("h3",{children:"Display Settings"}),O.jsxs("div",{className:"control-group",children:[O.jsx("label",{className:"label",children:"Color Mode"}),O.jsxs("div",{className:"button-group",children:[O.jsx("button",{className:`btn ${h==="rgb"?"btn-primary":"btn-secondary"} btn-small`,onClick:()=>p("rgb"),children:"RGB"}),O.jsx("button",{className:`btn ${h==="depth"?"btn-primary":"btn-secondary"} btn-small`,onClick:()=>p("depth"),children:"Depth"}),O.jsx("button",{className:`btn ${h==="height"?"btn-primary":"btn-secondary"} btn-small`,onClick:()=>p("height"),children:"Height"})]})]}),O.jsxs("div",{className:"control-group",children:[O.jsxs("label",{className:"label",children:["Point Size: ",m.toFixed(1)]}),O.jsx("input",{type:"range",min:"0.5",max:"5",step:"0.5",value:m,onChange:E=>g(parseFloat(E.target.value)),className:"slider"})]}),O.jsxs("div",{className:"control-group",children:[O.jsxs("label",{className:"label",children:["Max Depth: ",_,"m"]}),O.jsx("input",{type:"range",min:"10",max:"100",step:"5",value:_,onChange:E=>x(parseInt(E.target.value)),className:"slider"})]}),O.jsx("div",{className:"divider"}),O.jsxs("div",{className:"stats-box",children:[O.jsx("h4",{children:"Scene Stats"}),O.jsxs("div",{className:"stat-row",children:[O.jsx("span",{children:"Resolution:"}),O.jsxs("span",{children:[r==null?void 0:r.gtDepth.width," × ",r==null?void 0:r.gtDepth.height]})]}),O.jsxs("div",{className:"stat-row",children:[O.jsx("span",{children:"Points:"}),O.jsx("span",{children:f.current?Math.floor(f.current.geometry.attributes.position.count).toLocaleString():"0"})]}),O.jsxs("div",{className:"stat-row",children:[O.jsx("span",{children:"Sensor:"}),O.jsx("span",{children:"Delby Multi-Sensor Rig"})]})]}),O.jsxs("div",{className:"controls-hint",children:[O.jsxs("div",{className:"hint-item",children:[O.jsx("strong",{children:"🖱️ Left Click + Drag:"})," Rotate"]}),O.jsxs("div",{className:"hint-item",children:[O.jsx("strong",{children:"🖱️ Right Click + Drag:"})," Pan"]}),O.jsxs("div",{className:"hint-item",children:[O.jsx("strong",{children:"🖱️ Scroll:"})," Zoom"]})]})]})})]})]})}function KA({currentView:r,setCurrentView:t,onGenerateNewScene:i}){return O.jsx("header",{className:"header",children:O.jsxs("div",{className:"header-content",children:[O.jsx("div",{className:"header-left",children:O.jsxs("div",{className:"logo",children:[O.jsx("div",{className:"logo-icon",children:O.jsxs("svg",{width:"32",height:"32",viewBox:"0 0 32 32",fill:"none",children:[O.jsx("rect",{x:"4",y:"4",width:"24",height:"24",rx:"4",fill:"url(#gradient)"}),O.jsx("path",{d:"M12 16l4 4 8-8",stroke:"white",strokeWidth:"2",strokeLinecap:"round"}),O.jsx("defs",{children:O.jsxs("linearGradient",{id:"gradient",x1:"4",y1:"4",x2:"28",y2:"28",children:[O.jsx("stop",{offset:"0%",stopColor:"#00a8ff"}),O.jsx("stop",{offset:"100%",stopColor:"#00ffff"})]})})]})}),O.jsxs("div",{className:"logo-text",children:[O.jsx("h1",{children:"Delby DepthStitch"}),O.jsx("p",{children:"Sensor Data Platform for Autonomous Vehicles"})]})]})}),O.jsxs("nav",{className:"header-nav",children:[O.jsxs("button",{className:`nav-btn ${r==="benchmark"?"active":""}`,onClick:()=>t("benchmark"),children:[O.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",children:[O.jsx("rect",{x:"3",y:"3",width:"7",height:"7",strokeWidth:"2"}),O.jsx("rect",{x:"14",y:"3",width:"7",height:"7",strokeWidth:"2"}),O.jsx("rect",{x:"3",y:"14",width:"7",height:"7",strokeWidth:"2"}),O.jsx("rect",{x:"14",y:"14",width:"7",height:"7",strokeWidth:"2"})]}),"Benchmark"]}),O.jsxs("button",{className:`nav-btn ${r==="3d"?"active":""}`,onClick:()=>t("3d"),children:[O.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",children:[O.jsx("path",{d:"M12 2L2 7l10 5 10-5-10-5z",strokeWidth:"2"}),O.jsx("path",{d:"M2 17l10 5 10-5",strokeWidth:"2"}),O.jsx("path",{d:"M2 12l10 5 10-5",strokeWidth:"2"})]}),"3D View"]})]}),O.jsxs("div",{className:"header-right",children:[O.jsx("div",{className:"scene-selector",children:O.jsxs("select",{className:"input",onChange:s=>i(s.target.value),defaultValue:"urban",children:[O.jsx("option",{value:"urban",children:"Urban Scene"}),O.jsx("option",{value:"highway",children:"Highway"}),O.jsx("option",{value:"parking",children:"Parking Lot"}),O.jsx("option",{value:"intersection",children:"Intersection"})]})}),O.jsxs("div",{className:"status-badge",children:[O.jsx("div",{className:"status-indicator active"}),"Live Processing"]})]})]})})}function QA(){return O.jsx("div",{className:"loading-screen",children:O.jsxs("div",{className:"loading-content",children:[O.jsx("div",{className:"loading-logo",children:O.jsxs("svg",{width:"80",height:"80",viewBox:"0 0 32 32",fill:"none",children:[O.jsx("rect",{x:"4",y:"4",width:"24",height:"24",rx:"4",fill:"url(#gradient)"}),O.jsx("path",{d:"M12 16l4 4 8-8",stroke:"white",strokeWidth:"2",strokeLinecap:"round"}),O.jsx("defs",{children:O.jsxs("linearGradient",{id:"gradient",x1:"4",y1:"4",x2:"28",y2:"28",children:[O.jsx("stop",{offset:"0%",stopColor:"#00a8ff"}),O.jsx("stop",{offset:"100%",stopColor:"#00ffff"})]})})]})}),O.jsx("h2",{children:"Delby DepthStitch"}),O.jsx("p",{children:"Initializing semantic-aware depth super-resolution..."}),O.jsx("div",{className:"loading-progress",children:O.jsx("div",{className:"progress-bar",children:O.jsx("div",{className:"progress-fill"})})}),O.jsxs("div",{className:"loading-steps",children:[O.jsxs("div",{className:"step",children:[O.jsx("div",{className:"step-icon pulse",children:"⚡"}),O.jsx("span",{children:"Loading fleet sensor data"})]}),O.jsxs("div",{className:"step",children:[O.jsx("div",{className:"step-icon",children:"🧠"}),O.jsx("span",{children:"Initializing NAIMA network"})]}),O.jsxs("div",{className:"step",children:[O.jsx("div",{className:"step-icon",children:"🎯"}),O.jsx("span",{children:"Preparing benchmarks"})]})]})]})})}function JA(){const[r,t]=pe.useState(!0),[i,s]=pe.useState("benchmark"),[l,c]=pe.useState(null);pe.useEffect(()=>{setTimeout(()=>{const h=D_("urban");c(h),t(!1)},1500)},[]);const f=h=>{t(!0),setTimeout(()=>{const p=D_(h);c(p),t(!1)},500)};return r?O.jsx(QA,{}):O.jsxs("div",{className:"app",children:[O.jsx(KA,{currentView:i,setCurrentView:s,onGenerateNewScene:f}),O.jsxs("main",{className:"main-content",children:[i==="benchmark"&&O.jsx(SS,{sensorData:l}),i==="3d"&&O.jsx(ZA,{sensorData:l})]})]})}Fy.createRoot(document.getElementById("root")).render(O.jsx(Uy.StrictMode,{children:O.jsx(JA,{})}));
//# sourceMappingURL=index-CnUJG-YR.js.map
