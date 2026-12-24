(function(){const u=document.createElement("link").relList;if(u&&u.supports&&u.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))c(d);new MutationObserver(d=>{for(const h of d)if(h.type==="childList")for(const y of h.addedNodes)y.tagName==="LINK"&&y.rel==="modulepreload"&&c(y)}).observe(document,{childList:!0,subtree:!0});function f(d){const h={};return d.integrity&&(h.integrity=d.integrity),d.referrerPolicy&&(h.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?h.credentials="include":d.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function c(d){if(d.ep)return;d.ep=!0;const h=f(d);fetch(d.href,h)}})();var Qu={exports:{}},yr={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wh;function z0(){if(Wh)return yr;Wh=1;var i=Symbol.for("react.transitional.element"),u=Symbol.for("react.fragment");function f(c,d,h){var y=null;if(h!==void 0&&(y=""+h),d.key!==void 0&&(y=""+d.key),"key"in d){h={};for(var N in d)N!=="key"&&(h[N]=d[N])}else h=d;return d=h.ref,{$$typeof:i,type:c,key:y,ref:d!==void 0?d:null,props:h}}return yr.Fragment=u,yr.jsx=f,yr.jsxs=f,yr}var Gh;function O0(){return Gh||(Gh=1,Qu.exports=z0()),Qu.exports}var m=O0(),Xu={exports:{}},ee={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jh;function D0(){if(Jh)return ee;Jh=1;var i=Symbol.for("react.transitional.element"),u=Symbol.for("react.portal"),f=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),h=Symbol.for("react.consumer"),y=Symbol.for("react.context"),N=Symbol.for("react.forward_ref"),R=Symbol.for("react.suspense"),O=Symbol.for("react.memo"),j=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),D=Symbol.for("react.view_transition"),q=Symbol.iterator;function J(v){return v===null||typeof v!="object"?null:(v=q&&v[q]||v["@@iterator"],typeof v=="function"?v:null)}var Y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},L=Object.assign,P={};function k(v,M,V){this.props=v,this.context=M,this.refs=P,this.updater=V||Y}k.prototype.isReactComponent={},k.prototype.setState=function(v,M){if(typeof v!="object"&&typeof v!="function"&&v!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,v,M,"setState")},k.prototype.forceUpdate=function(v){this.updater.enqueueForceUpdate(this,v,"forceUpdate")};function le(){}le.prototype=k.prototype;function Ce(v,M,V){this.props=v,this.context=M,this.refs=P,this.updater=V||Y}var ve=Ce.prototype=new le;ve.constructor=Ce,L(ve,k.prototype),ve.isPureReactComponent=!0;var Ae=Array.isArray;function $(){}var re={H:null,A:null,T:null,S:null},tt=Object.prototype.hasOwnProperty;function nt(v,M,V){var Q=V.ref;return{$$typeof:i,type:v,key:M,ref:Q!==void 0?Q:null,props:V}}function ut(v,M){return nt(v.type,M,v.props)}function at(v){return typeof v=="object"&&v!==null&&v.$$typeof===i}function Pt(v){var M={"=":"=0",":":"=2"};return"$"+v.replace(/[=:]/g,function(V){return M[V]})}var Qt=/\/+/g;function Le(v,M){return typeof v=="object"&&v!==null&&v.key!=null?Pt(""+v.key):M.toString(36)}function U(v){switch(v.status){case"fulfilled":return v.value;case"rejected":throw v.reason;default:switch(typeof v.status=="string"?v.then($,$):(v.status="pending",v.then(function(M){v.status==="pending"&&(v.status="fulfilled",v.value=M)},function(M){v.status==="pending"&&(v.status="rejected",v.reason=M)})),v.status){case"fulfilled":return v.value;case"rejected":throw v.reason}}throw v}function K(v,M,V,Q,fe){var de=typeof v;(de==="undefined"||de==="boolean")&&(v=null);var he=!1;if(v===null)he=!0;else switch(de){case"bigint":case"string":case"number":he=!0;break;case"object":switch(v.$$typeof){case i:case u:he=!0;break;case j:return he=v._init,K(he(v._payload),M,V,Q,fe)}}if(he)return fe=fe(v),he=Q===""?"."+Le(v,0):Q,Ae(fe)?(V="",he!=null&&(V=he.replace(Qt,"$&/")+"/"),K(fe,M,V,"",function(fn){return fn})):fe!=null&&(at(fe)&&(fe=ut(fe,V+(fe.key==null||v&&v.key===fe.key?"":(""+fe.key).replace(Qt,"$&/")+"/")+he)),M.push(fe)),1;he=0;var W=Q===""?".":Q+":";if(Ae(v))for(var I=0;I<v.length;I++)Q=v[I],de=W+Le(Q,I),he+=K(Q,M,V,de,fe);else if(I=J(v),typeof I=="function")for(v=I.call(v),I=0;!(Q=v.next()).done;)Q=Q.value,de=W+Le(Q,I++),he+=K(Q,M,V,de,fe);else if(de==="object"){if(typeof v.then=="function")return K(U(v),M,V,Q,fe);throw M=String(v),Error("Objects are not valid as a React child (found: "+(M==="[object Object]"?"object with keys {"+Object.keys(v).join(", ")+"}":M)+"). If you meant to render a collection of children, use an array instead.")}return he}function F(v,M,V){if(v==null)return v;var Q=[],fe=0;return K(v,Q,"","",function(de){return M.call(V,de,fe++)}),Q}function xe(v){if(v._status===-1){var M=v._result,V=M();V.then(function(Q){(v._status===0||v._status===-1)&&(v._status=1,v._result=Q,V.status===void 0&&(V.status="fulfilled",V.value=Q))},function(Q){(v._status===0||v._status===-1)&&(v._status=2,v._result=Q,V.status===void 0&&(V.status="rejected",V.reason=Q))}),v._status===-1&&(v._status=0,v._result=V)}if(v._status===1)return v._result.default;throw v._result}var pe=typeof reportError=="function"?reportError:function(v){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var M=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof v=="object"&&v!==null&&typeof v.message=="string"?String(v.message):String(v),error:v});if(!window.dispatchEvent(M))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",v);return}console.error(v)};function Bt(v){var M=re.T,V={};V.types=M!==null?M.types:null,re.T=V;try{var Q=v(),fe=re.S;fe!==null&&fe(V,Q),typeof Q=="object"&&Q!==null&&typeof Q.then=="function"&&Q.then($,pe)}catch(de){pe(de)}finally{M!==null&&V.types!==null&&(M.types=V.types),re.T=M}}function sn(v){var M=re.T;if(M!==null){var V=M.types;V===null?M.types=[v]:V.indexOf(v)===-1&&V.push(v)}else Bt(sn.bind(null,v))}var rl={map:F,forEach:function(v,M,V){F(v,function(){M.apply(this,arguments)},V)},count:function(v){var M=0;return F(v,function(){M++}),M},toArray:function(v){return F(v,function(M){return M})||[]},only:function(v){if(!at(v))throw Error("React.Children.only expected to receive a single React element child.");return v}};return ee.Activity=p,ee.Children=rl,ee.Component=k,ee.Fragment=f,ee.Profiler=d,ee.PureComponent=Ce,ee.StrictMode=c,ee.Suspense=R,ee.ViewTransition=D,ee.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=re,ee.__COMPILER_RUNTIME={__proto__:null,c:function(v){return re.H.useMemoCache(v)}},ee.addTransitionType=sn,ee.cache=function(v){return function(){return v.apply(null,arguments)}},ee.cacheSignal=function(){return null},ee.cloneElement=function(v,M,V){if(v==null)throw Error("The argument must be a React element, but you passed "+v+".");var Q=L({},v.props),fe=v.key;if(M!=null)for(de in M.key!==void 0&&(fe=""+M.key),M)!tt.call(M,de)||de==="key"||de==="__self"||de==="__source"||de==="ref"&&M.ref===void 0||(Q[de]=M[de]);var de=arguments.length-2;if(de===1)Q.children=V;else if(1<de){for(var he=Array(de),W=0;W<de;W++)he[W]=arguments[W+2];Q.children=he}return nt(v.type,fe,Q)},ee.createContext=function(v){return v={$$typeof:y,_currentValue:v,_currentValue2:v,_threadCount:0,Provider:null,Consumer:null},v.Provider=v,v.Consumer={$$typeof:h,_context:v},v},ee.createElement=function(v,M,V){var Q,fe={},de=null;if(M!=null)for(Q in M.key!==void 0&&(de=""+M.key),M)tt.call(M,Q)&&Q!=="key"&&Q!=="__self"&&Q!=="__source"&&(fe[Q]=M[Q]);var he=arguments.length-2;if(he===1)fe.children=V;else if(1<he){for(var W=Array(he),I=0;I<he;I++)W[I]=arguments[I+2];fe.children=W}if(v&&v.defaultProps)for(Q in he=v.defaultProps,he)fe[Q]===void 0&&(fe[Q]=he[Q]);return nt(v,de,fe)},ee.createRef=function(){return{current:null}},ee.forwardRef=function(v){return{$$typeof:N,render:v}},ee.isValidElement=at,ee.lazy=function(v){return{$$typeof:j,_payload:{_status:-1,_result:v},_init:xe}},ee.memo=function(v,M){return{$$typeof:O,type:v,compare:M===void 0?null:M}},ee.startTransition=Bt,ee.unstable_useCacheRefresh=function(){return re.H.useCacheRefresh()},ee.use=function(v){return re.H.use(v)},ee.useActionState=function(v,M,V){return re.H.useActionState(v,M,V)},ee.useCallback=function(v,M){return re.H.useCallback(v,M)},ee.useContext=function(v){return re.H.useContext(v)},ee.useDebugValue=function(){},ee.useDeferredValue=function(v,M){return re.H.useDeferredValue(v,M)},ee.useEffect=function(v,M){return re.H.useEffect(v,M)},ee.useEffectEvent=function(v){return re.H.useEffectEvent(v)},ee.useId=function(){return re.H.useId()},ee.useImperativeHandle=function(v,M,V){return re.H.useImperativeHandle(v,M,V)},ee.useInsertionEffect=function(v,M){return re.H.useInsertionEffect(v,M)},ee.useLayoutEffect=function(v,M){return re.H.useLayoutEffect(v,M)},ee.useMemo=function(v,M){return re.H.useMemo(v,M)},ee.useOptimistic=function(v,M){return re.H.useOptimistic(v,M)},ee.useReducer=function(v,M,V){return re.H.useReducer(v,M,V)},ee.useRef=function(v){return re.H.useRef(v)},ee.useState=function(v){return re.H.useState(v)},ee.useSyncExternalStore=function(v,M,V){return re.H.useSyncExternalStore(v,M,V)},ee.useTransition=function(){return re.H.useTransition()},ee.version="19.3.1",ee}var Vh;function us(){return Vh||(Vh=1,Xu.exports=D0()),Xu.exports}var A=us(),Ku={exports:{}},Sr={},ku={exports:{}},Fu={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qh;function M0(){return Qh||(Qh=1,(function(i){function u(U,K){var F=U.length;U.push(K);e:for(;0<F;){var xe=F-1>>>1,pe=U[xe];if(0<d(pe,K))U[xe]=K,U[F]=pe,F=xe;else break e}}function f(U){return U.length===0?null:U[0]}function c(U){if(U.length===0)return null;var K=U[0],F=U.pop();if(F!==K){U[0]=F;e:for(var xe=0,pe=U.length,Bt=pe>>>1;xe<Bt;){var sn=2*(xe+1)-1,rl=U[sn],v=sn+1,M=U[v];if(0>d(rl,F))v<pe&&0>d(M,rl)?(U[xe]=M,U[v]=F,xe=v):(U[xe]=rl,U[sn]=F,xe=sn);else if(v<pe&&0>d(M,F))U[xe]=M,U[v]=F,xe=v;else break e}}return K}function d(U,K){var F=U.sortIndex-K.sortIndex;return F!==0?F:U.id-K.id}if(i.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var h=performance;i.unstable_now=function(){return h.now()}}else{var y=Date,N=y.now();i.unstable_now=function(){return y.now()-N}}var R=[],O=[],j=1,p=null,D=3,q=!1,J=!1,Y=!1,L=!1,P=typeof setTimeout=="function"?setTimeout:null,k=typeof clearTimeout=="function"?clearTimeout:null,le=typeof setImmediate<"u"?setImmediate:null;function Ce(U){for(var K=f(O);K!==null;){if(K.callback===null)c(O);else if(K.startTime<=U)c(O),K.sortIndex=K.expirationTime,u(R,K);else break;K=f(O)}}function ve(U){if(Y=!1,Ce(U),!J)if(f(R)!==null)J=!0,Ae||(Ae=!0,at());else{var K=f(O);K!==null&&Le(ve,K.startTime-U)}}var Ae=!1,$=-1,re=5,tt=-1;function nt(){return L?!0:!(i.unstable_now()-tt<re)}function ut(){if(L=!1,Ae){var U=i.unstable_now();tt=U;var K=!0;try{e:{J=!1,Y&&(Y=!1,k($),$=-1),q=!0;var F=D;try{t:{for(Ce(U),p=f(R);p!==null&&!(p.expirationTime>U&&nt());){var xe=p.callback;if(typeof xe=="function"){p.callback=null,D=p.priorityLevel;var pe=xe(p.expirationTime<=U);if(U=i.unstable_now(),typeof pe=="function"){p.callback=pe,Ce(U),K=!0;break t}p===f(R)&&c(R),Ce(U)}else c(R);p=f(R)}if(p!==null)K=!0;else{var Bt=f(O);Bt!==null&&Le(ve,Bt.startTime-U),K=!1}}break e}finally{p=null,D=F,q=!1}K=void 0}}finally{K?at():Ae=!1}}}var at;if(typeof le=="function")at=function(){le(ut)};else if(typeof MessageChannel<"u"){var Pt=new MessageChannel,Qt=Pt.port2;Pt.port1.onmessage=ut,at=function(){Qt.postMessage(null)}}else at=function(){P(ut,0)};function Le(U,K){$=P(function(){U(i.unstable_now())},K)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(U){U.callback=null},i.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):re=0<U?Math.floor(1e3/U):5},i.unstable_getCurrentPriorityLevel=function(){return D},i.unstable_next=function(U){switch(D){case 1:case 2:case 3:var K=3;break;default:K=D}var F=D;D=K;try{return U()}finally{D=F}},i.unstable_requestPaint=function(){L=!0},i.unstable_runWithPriority=function(U,K){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var F=D;D=U;try{return K()}finally{D=F}},i.unstable_scheduleCallback=function(U,K,F){var xe=i.unstable_now();switch(typeof F=="object"&&F!==null?(F=F.delay,F=typeof F=="number"&&0<F?xe+F:xe):F=xe,U){case 1:var pe=-1;break;case 2:pe=250;break;case 5:pe=1073741823;break;case 4:pe=1e4;break;default:pe=5e3}return pe=F+pe,U={id:j++,callback:K,priorityLevel:U,startTime:F,expirationTime:pe,sortIndex:-1},F>xe?(U.sortIndex=F,u(O,U),f(R)===null&&U===f(O)&&(Y?(k($),$=-1):Y=!0,Le(ve,F-xe))):(U.sortIndex=pe,u(R,U),J||q||(J=!0,Ae||(Ae=!0,at()))),U},i.unstable_shouldYield=nt,i.unstable_wrapCallback=function(U){var K=D;return function(){var F=D;D=K;try{return U.apply(this,arguments)}finally{D=F}}}})(Fu)),Fu}var Xh;function L0(){return Xh||(Xh=1,ku.exports=M0()),ku.exports}var $u={exports:{}},et={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kh;function U0(){if(Kh)return et;Kh=1;var i=us();function u(j){var p="https://react.dev/errors/"+j;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var D=2;D<arguments.length;D++)p+="&args[]="+encodeURIComponent(arguments[D])}return"Minified React error #"+j+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(){}var c={d:{f,r:function(){throw Error(u(522))},D:f,C:f,L:f,m:f,X:f,S:f,M:f},p:0,findDOMNode:null},d=Symbol.for("react.portal"),h=Symbol.for("react.recoverable"),y=Symbol.for("react.optimistic_key");function N(j,p,D){var q=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:d,key:q==null?null:q===y?y:""+q,children:j,containerInfo:p,implementation:D}}var R=i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function O(j,p){if(j==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return et.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=c,et.browser=function(j){return{$$typeof:h,_reason:j}},et.createPortal=function(j,p){var D=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(u(299));return N(j,p,null,D)},et.flushSync=function(j){var p=R.T,D=c.p;try{if(R.T=null,c.p=2,j)return j()}finally{R.T=p,c.p=D,c.d.f()}},et.preconnect=function(j,p){typeof j=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,c.d.C(j,p))},et.prefetchDNS=function(j){typeof j=="string"&&c.d.D(j)},et.preinit=function(j,p){if(typeof j=="string"&&p&&typeof p.as=="string"){var D=p.as,q=O(D,p.crossOrigin),J=typeof p.integrity=="string"?p.integrity:void 0,Y=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;D==="style"?c.d.S(j,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:q,integrity:J,fetchPriority:Y}):D==="script"&&c.d.X(j,{crossOrigin:q,integrity:J,fetchPriority:Y,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},et.preinitModule=function(j,p){if(typeof j=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var D=O(p.as,p.crossOrigin);c.d.M(j,{crossOrigin:D,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&c.d.M(j)},et.preload=function(j,p){if(typeof j=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var D=p.as,q=O(D,p.crossOrigin);c.d.L(j,D,{crossOrigin:q,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},et.preloadModule=function(j,p){if(typeof j=="string")if(p){var D=O(p.as,p.crossOrigin);c.d.m(j,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:D,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else c.d.m(j)},et.requestFormReset=function(j){c.d.r(j)},et.unstable_batchedUpdates=function(j,p){return j(p)},et.useFormState=function(j,p,D){return R.H.useFormState(j,p,D)},et.useFormStatus=function(){return R.H.useHostTransitionStatus()},et.version="19.3.1",et}var kh;function H0(){if(kh)return $u.exports;kh=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(u){console.error(u)}}return i(),$u.exports=U0(),$u.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fh;function P0(){if(Fh)return Sr;Fh=1;var i=L0(),u=us(),f=H0();function c(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function h(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function y(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function N(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function R(e){if(h(e)!==e)throw Error(c(188))}function O(e){var t=e.alternate;if(!t){if(t=h(e),t===null)throw Error(c(188));return t!==e?null:e}for(var n=e,l=t;;){var a=n.return;if(a===null)break;var r=a.alternate;if(r===null){if(l=a.return,l!==null){n=l;continue}break}if(a.child===r.child){for(r=a.child;r;){if(r===n)return R(a),e;if(r===l)return R(a),t;r=r.sibling}throw Error(c(188))}if(n.return!==l.return)n=a,l=r;else{for(var o=!1,s=a.child;s;){if(s===n){o=!0,n=a,l=r;break}if(s===l){o=!0,l=a,n=r;break}s=s.sibling}if(!o){for(s=r.child;s;){if(s===n){o=!0,n=r,l=a;break}if(s===l){o=!0,l=r,n=a;break}s=s.sibling}if(!o)throw Error(c(189))}}if(n.alternate!==l)throw Error(c(190))}if(n.tag!==3)throw Error(c(188));return n.stateNode.current===n?e:t}function j(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=j(e),t!==null)return t;e=e.sibling}return null}function p(e,t,n,l,a,r){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,l,a,r)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&p(e.child,t,n,l,a,r))return!0;e=e.sibling}return!1}function D(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function q(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function J(e){var t=[null,null],n=D(e);return n===null||Y(t,e,n.child,{foundSelf:!1}),t}function Y(e,t,n,l){for(;n!==null;){if(n===t)l.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(l.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&Y(e,t,n.child,l))return!0;n=n.sibling}return!1}function L(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(c(559))}}var P=null,k=null;function le(e,t,n){return e===n?!0:e===t?(P=e,!0):!1}function Ce(e,t,n){return e===n?(k=e,!1):e===t?(k!==null&&(P=e),!0):!1}function ve(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Ae(e,t,n){for(var l=0,a=e;a;a=n(a))l++;a=0;for(var r=t;r;r=n(r))a++;for(;0<l-a;)e=n(e),l--;for(;0<a-l;)t=n(t),a--;for(;l--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var $=Object.assign,re=Symbol.for("react.element"),tt=Symbol.for("react.transitional.element"),nt=Symbol.for("react.portal"),ut=Symbol.for("react.fragment"),at=Symbol.for("react.strict_mode"),Pt=Symbol.for("react.profiler"),Qt=Symbol.for("react.consumer"),Le=Symbol.for("react.context"),U=Symbol.for("react.forward_ref"),K=Symbol.for("react.suspense"),F=Symbol.for("react.suspense_list"),xe=Symbol.for("react.memo"),pe=Symbol.for("react.lazy"),Bt=Symbol.for("react.activity"),sn=Symbol.for("react.legacy_hidden"),rl=Symbol.for("react.memo_cache_sentinel"),v=Symbol.for("react.view_transition"),M=Symbol.for("react.recoverable"),V=Symbol.iterator;function Q(e){return e===null||typeof e!="object"?null:(e=V&&e[V]||e["@@iterator"],typeof e=="function"?e:null)}var fe=Symbol.for("react.client.reference");function de(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===fe?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ut:return"Fragment";case Pt:return"Profiler";case at:return"StrictMode";case K:return"Suspense";case F:return"SuspenseList";case Bt:return"Activity";case v:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case nt:return"Portal";case Le:return e.displayName||"Context";case Qt:return(e._context.displayName||"Context")+".Consumer";case U:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case xe:return t=e.displayName||null,t!==null?t:de(e.type)||"Memo";case pe:t=e._payload,e=e._init;try{return de(e(t))}catch{}}return null}var he=Array.isArray,W=u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,I=f.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,fn={pending:!1,data:null,method:null,action:null},fo=[],Al=-1;function Xt(e){return{current:e}}function Qe(e){0>Al||(e.current=fo[Al],fo[Al]=null,Al--)}function Re(e,t){Al++,fo[Al]=e.current,e.current=t}var Kt=Xt(null),Ca=Xt(null),wn=Xt(null),Rr=Xt(null);function jr(e,t){switch(Re(wn,t),Re(Ca,e),Re(Kt,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?$m(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=$m(t),e=Im(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Qe(Kt),Re(Kt,e)}function wl(){Qe(Kt),Qe(Ca),Qe(wn)}function mo(e){var t=e.memoizedState;t!==null&&(ba._currentValue=t.memoizedState,Re(Rr,e)),t=Kt.current;var n=Im(t,e.type);t!==n&&(Re(Ca,e),Re(Kt,n))}function Nr(e){Ca.current===e&&(Qe(Kt),Qe(Ca)),Rr.current===e&&(Qe(Rr),ba._currentValue=fn)}var ho,vs;function zn(e){if(ho===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);ho=t&&t[1]||"",vs=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ho+e+vs}var go=!1;function po(e,t){if(!e||go)return"";go=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(t){var z=function(){throw Error()};if(Object.defineProperty(z.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(z,[])}catch(H){var S=H}Reflect.construct(e,[],z)}else{try{z.call()}catch(H){S=H}z=!1;try{var E=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),z=!0,new e}finally{z&&(E!==void 0?Object.defineProperty(e.prototype,"props",E):delete e.prototype.props)}}}else{try{throw Error()}catch(H){S=H}(z=e())&&typeof z.catch=="function"&&z.catch(function(){})}}catch(H){if(H&&S&&typeof H.stack=="string")return[H.stack,S.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=l.DetermineComponentFrameRoot(),o=r[0],s=r[1];if(o&&s){var g=o.split(`
`),T=s.split(`
`);for(a=l=0;l<g.length&&!g[l].includes("DetermineComponentFrameRoot");)l++;for(;a<T.length&&!T[a].includes("DetermineComponentFrameRoot");)a++;if(l===g.length||a===T.length)for(l=g.length-1,a=T.length-1;1<=l&&0<=a&&g[l]!==T[a];)a--;for(;1<=l&&0<=a;l--,a--)if(g[l]!==T[a]){if(l!==1||a!==1)do if(l--,a--,0>a||g[l]!==T[a]){var C=`
`+g[l].replace(" at new "," at ");return e.displayName&&C.includes("<anonymous>")&&(C=C.replace("<anonymous>",e.displayName)),C}while(1<=l&&0<=a);break}}}finally{go=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?zn(n):""}function Lg(e,t){switch(e.tag){case 26:case 27:case 5:return zn(e.type);case 16:return zn("Lazy");case 13:return e.child!==t&&t!==null?zn("Suspense Fallback"):zn("Suspense");case 19:return zn("SuspenseList");case 0:case 15:return po(e.type,!1);case 11:return po(e.type.render,!1);case 1:return po(e.type,!0);case 31:return zn("Activity");case 30:return zn("ViewTransition");default:return""}}function ys(e){try{var t="",n=null;do t+=Lg(e,n),n=e,e=e.return;while(e);return t}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var bo=Object.prototype.hasOwnProperty,vo=i.unstable_scheduleCallback,yo=i.unstable_cancelCallback,Ug=i.unstable_shouldYield,Hg=i.unstable_requestPaint,pt=i.unstable_now,Pg=i.unstable_getCurrentPriorityLevel,Ss=i.unstable_ImmediatePriority,_s=i.unstable_UserBlockingPriority,Ar=i.unstable_NormalPriority,Bg=i.unstable_LowPriority,Ts=i.unstable_IdlePriority,qg=i.log,Yg=i.unstable_setDisableYieldValue,Ra=null,bt=null;function On(e){if(typeof qg=="function"&&Yg(e),bt&&typeof bt.setStrictMode=="function")try{bt.setStrictMode(Ra,e)}catch{}}var vt=Math.clz32?Math.clz32:Gg,Zg=Math.log,Wg=Math.LN2;function Gg(e){return e>>>=0,e===0?32:31-(Zg(e)/Wg|0)|0}var wr=256,zr=262144,Or=4194304;function il(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Dr(e,t,n){var l=e.pendingLanes;if(l===0)return 0;var a=0,r=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=l&134217727;return s!==0?(l=s&~r,l!==0?a=il(l):(o&=s,o!==0?a=il(o):n||(n=s&~e,n!==0&&(a=il(n))))):(s=l&~r,s!==0?a=il(s):o!==0?a=il(o):n||(n=l&~e,n!==0&&(a=il(n)))),a===0?0:t!==0&&t!==a&&(t&r)===0&&(r=a&-a,n=t&-t,r>=n||r===32&&(n&4194048)!==0)?t:a}function ja(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function xs(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var l=31-vt(n),a=1<<l;t|=e[l],n&=~a}return t}function Jg(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Es(){var e=Or;return Or<<=1,(Or&62914560)===0&&(Or=4194304),e}function So(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Na(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Vg(e,t,n,l,a,r){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,g=e.expirationTimes,T=e.hiddenUpdates;for(n=o&~n;0<n;){var C=31-vt(n),z=1<<C;s[C]=0,g[C]=-1;var S=T[C];if(S!==null)for(T[C]=null,C=0;C<S.length;C++){var E=S[C];E!==null&&(E.lane&=-536870913)}n&=~z}l!==0&&Cs(e,l,0),r!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=r&~(o&~t))}function Cs(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var l=31-vt(t);e.entangledLanes|=t,e.entanglements[l]=e.entanglements[l]|1073741824|n&261930}function Rs(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var l=31-vt(n),a=1<<l;a&t|e[l]&t&&(e[l]|=t),n&=~a}}function js(e,t){var n=t&-t;return n=(n&42)!==0?1:_o(n),(n&(e.suspendedLanes|t))!==0?0:n}function _o(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function To(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Ns(){var e=I.p;return e!==0?e:(e=window.event,e===void 0?32:Uh(e.type))}function As(e,t){var n=I.p;try{return I.p=e,t()}finally{I.p=n}}var dn=Math.random().toString(36).slice(2),Xe="__reactFiber$"+dn,st="__reactProps$"+dn,zl="__reactContainer$"+dn,ws="__reactEvents$"+dn,Qg="__reactListeners$"+dn,Xg="__reactHandles$"+dn,zs="__reactResources$"+dn,Aa="__reactMarker$"+dn,Mr="__reactLoad$"+dn;function Lr(e){delete e[Xe],delete e[st],delete e[Qg],delete e[Xg]}function ol(e){var t;if(t=e[Xe])return t;for(var n=e.parentNode;n;){if(t=n[zl]||n[Xe]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ph(e);e!==null;){if(n=e[Xe])return n;e=ph(e)}return t}e=n,n=e.parentNode}return null}function Ol(e){if(e=e[Xe]||e[zl]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function wa(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(c(33))}function Dl(e){var t=e[zs];return t||(t=e[zs]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function We(e){e[Aa]=!0}function Os(e){e[Mr]=void 0}var Ds=new Set,Ms={};function cl(e,t){Ml(e,t),Ml(e+"Capture",t)}function Ml(e,t){for(Ms[e]=t,e=0;e<t.length;e++)Ds.add(t[e])}var Kg=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ls={},Us={};function kg(e){return bo.call(Us,e)?!0:bo.call(Ls,e)?!1:Kg.test(e)?Us[e]=!0:(Ls[e]=!0,!1)}var me=!1;function Hs(){var e=me;return me=!1,e}function Ur(e,t,n){if(kg(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var l=t.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Hr(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function mn(e,t,n,l){if(l===null)e.removeAttribute(n);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,l)}}function yt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ps(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Fg(e,t,n){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var a=l.get,r=l.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(o){n=""+o,r.call(this,o)}}),Object.defineProperty(e,t,{enumerable:l.enumerable}),{getValue:function(){return n},setValue:function(o){n=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function xo(e){if(!e._valueTracker){var t=Ps(e)?"checked":"value";e._valueTracker=Fg(e,t,""+e[t])}}function Bs(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),l="";return e&&(l=Ps(e)?e.checked?"true":"false":e.value),e=l,e!==n?(t.setValue(e),!0):!1}var $g=/[\n"\\]/g;function jt(e){return e.replace($g,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Eo(e,t,n,l,a,r,o,s){e.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.type=o:e.removeAttribute("type"),t!=null?o==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+yt(t)):e.value!==""+yt(t)&&(e.value=""+yt(t)):o!=="submit"&&o!=="reset"||e.removeAttribute("value"),t!=null?o==="number"&&e.value==t?Co(e,yt(e.value)):Co(e,yt(t)):n!=null?Co(e,yt(n)):l!=null&&e.removeAttribute("value"),a==null&&r!=null&&(e.defaultChecked=!!r),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.name=""+yt(s):e.removeAttribute("name")}function qs(e,t,n,l,a,r,o,s){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||n!=null){if(!(r!=="submit"&&r!=="reset"||t!=null)){xo(e);return}n=n!=null?""+yt(n):"",t=t!=null?""+yt(t):n,s||t===e.value||(e.value=t),e.defaultValue=t}l=l??a,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=s?e.checked:!!l,e.defaultChecked=!!l,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.name=o),xo(e)}function Co(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Ll(e,t,n,l){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&l&&(e[n].defaultSelected=!0)}else{for(n=""+yt(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,l&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function Ys(e,t,n){if(t!=null&&(t=""+yt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+yt(n):""}function Zs(e,t,n,l){if(t==null){if(l!=null){if(n!=null)throw Error(c(92));if(he(l)){if(1<l.length)throw Error(c(93));l=l[0]}n=l}n==null&&(n=""),t=n}n=yt(t),e.defaultValue=n,l=e.textContent,l===n&&l!==""&&l!==null&&(e.value=l),xo(e)}function Ul(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Ig=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ws(e,t,n){var l=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?l?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":l?e.setProperty(t,n):typeof n!="number"||n===0||Ig.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Gs(e,t,n){if(t!=null&&typeof t!="object")throw Error(c(62));if(e=e.style,n!=null){for(var l in n)!n.hasOwnProperty(l)||t!=null&&t.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",me=!0);for(var a in t)l=t[a],t.hasOwnProperty(a)&&n[a]!==l&&(Ws(e,a,l),me=!0)}else for(var r in t)t.hasOwnProperty(r)&&Ws(e,r,t[r])}function Ro(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ep=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),tp=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Pr(e){return tp.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function kt(){}var jo=null;function No(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Hl=null,Pl=null;function Js(e){var t=Ol(e);if(t&&(e=t.stateNode)){var n=e[st]||null;e:switch(e=t.stateNode,t.type){case"input":if(Eo(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+jt(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var l=n[t];if(l!==e&&l.form===e.form){var a=l[st]||null;if(!a)throw Error(c(90));Eo(l,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)l=n[t],l.form===e.form&&Bs(l)}break e;case"textarea":Ys(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Ll(e,!!n.multiple,t,!1)}}}var Ao=!1;function Vs(e,t,n){if(Ao)return e(t,n);Ao=!0;try{var l=e(t);return l}finally{if(Ao=!1,(Hl!==null||Pl!==null)&&(Pi(),Hl&&(t=Hl,e=Pl,Pl=Hl=null,Js(t),e)))for(t=0;t<e.length;t++)Js(e[t])}}function za(e,t){var n=e.stateNode;if(n===null)return null;var l=n[st]||null;if(l===null)return null;n=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(c(231,t,typeof n));return n}var hn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),wo=!1;if(hn)try{var Oa={};Object.defineProperty(Oa,"passive",{get:function(){wo=!0}}),window.addEventListener("test",Oa,Oa),window.removeEventListener("test",Oa,Oa)}catch{wo=!1}var Dn=null,zo=null,Br=null;function Qs(){if(Br)return Br;var e,t=zo,n=t.length,l,a="value"in Dn?Dn.value:Dn.textContent,r=a.length;for(e=0;e<n&&t[e]===a[e];e++);var o=n-e;for(l=1;l<=o&&t[n-l]===a[r-l];l++);return Br=a.slice(e,1<l?1-l:void 0)}function qr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Yr(){return!0}function Xs(){return!1}function rt(e){function t(n,l,a,r,o){this._reactName=n,this._targetInst=a,this.type=l,this.nativeEvent=r,this.target=o,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(r):r[s]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Yr:Xs,this.isPropagationStopped=Xs,this}return $(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Yr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Yr)},persist:function(){},isPersistent:Yr}),t}var Mn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Zr=rt(Mn),Da=$({},Mn,{view:0,detail:0}),np=rt(Da),Oo,Do,Ma,Wr=$({},Da,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Lo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ma&&(Ma&&e.type==="mousemove"?(Oo=e.screenX-Ma.screenX,Do=e.screenY-Ma.screenY):Do=Oo=0,Ma=e),Oo)},movementY:function(e){return"movementY"in e?e.movementY:Do}}),Ks=rt(Wr),lp=$({},Wr,{dataTransfer:0}),ap=rt(lp),rp=$({},Da,{relatedTarget:0}),Mo=rt(rp),ip=$({},Mn,{animationName:0,elapsedTime:0,pseudoElement:0}),op=rt(ip),cp=$({},Mn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),up=rt(cp),sp=$({},Mn,{data:0}),ks=rt(sp),fp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},dp={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},mp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function hp(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=mp[e])?!!t[e]:!1}function Lo(){return hp}var gp=$({},Da,{key:function(e){if(e.key){var t=fp[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=qr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?dp[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Lo,charCode:function(e){return e.type==="keypress"?qr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?qr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),pp=rt(gp),bp=$({},Wr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Fs=rt(bp),vp=$({},Mn,{submitter:0}),yp=rt(vp),Sp=$({},Da,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Lo}),_p=rt(Sp),Tp=$({},Mn,{propertyName:0,elapsedTime:0,pseudoElement:0}),xp=rt(Tp),Ep=$({},Wr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Cp=rt(Ep),Rp=$({},Mn,{newState:0,oldState:0,source:0}),jp=rt(Rp),Np=[9,13,27,32],Uo=hn&&"CompositionEvent"in window,La=null;hn&&"documentMode"in document&&(La=document.documentMode);var Ap=hn&&"TextEvent"in window&&!La,$s=hn&&(!Uo||La&&8<La&&11>=La),Is=" ",ef=!1;function tf(e,t){switch(e){case"keyup":return Np.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function nf(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Bl=!1;function wp(e,t){switch(e){case"compositionend":return nf(t);case"keypress":return t.which!==32?null:(ef=!0,Is);case"textInput":return e=t.data,e===Is&&ef?null:e;default:return null}}function zp(e,t){if(Bl)return e==="compositionend"||!Uo&&tf(e,t)?(e=Qs(),Br=zo=Dn=null,Bl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return $s&&t.locale!=="ko"?null:t.data;default:return null}}var Op={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function lf(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Op[e.type]:t==="textarea"}function af(e,t,n,l){Hl?Pl?Pl.push(l):Pl=[l]:Hl=l,t=Gi(t,"onChange"),0<t.length&&(n=new Zr("onChange","change",null,n,l),e.push({event:n,listeners:t}))}var Ua=null,Ha=null;function Dp(e){Vm(e,0)}function Gr(e){var t=wa(e);if(Bs(t))return e}function rf(e,t){if(e==="change")return t}var of=!1;if(hn){var Ho;if(hn){var Po="oninput"in document;if(!Po){var cf=document.createElement("div");cf.setAttribute("oninput","return;"),Po=typeof cf.oninput=="function"}Ho=Po}else Ho=!1;of=Ho&&(!document.documentMode||9<document.documentMode)}function uf(){Ua&&(Ua.detachEvent("onpropertychange",sf),Ha=Ua=null)}function sf(e){if(e.propertyName==="value"&&Gr(Ha)){var t=[];af(t,Ha,e,No(e)),Vs(Dp,t)}}function Mp(e,t,n){e==="focusin"?(uf(),Ua=t,Ha=n,Ua.attachEvent("onpropertychange",sf)):e==="focusout"&&uf()}function Lp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Gr(Ha)}function Up(e,t){if(e==="click")return Gr(t)}function Hp(e,t){if(e==="input"||e==="change")return Gr(t)}function Pp(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var St=typeof Object.is=="function"?Object.is:Pp;function Pa(e,t){if(St(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),l=Object.keys(t);if(n.length!==l.length)return!1;for(l=0;l<n.length;l++){var a=n[l];if(!bo.call(t,a)||!St(e[a],t[a]))return!1}return!0}function Bo(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ff(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function df(e,t){var n=ff(e);e=0;for(var l;n;){if(n.nodeType===3){if(l=e+n.textContent.length,e<=t&&l>=t)return{node:n,offset:t-e};e=l}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ff(n)}}function mf(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?mf(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function hf(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Bo(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Bo(e.document)}return t}function qo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Bp=hn&&"documentMode"in document&&11>=document.documentMode,ql=null,Yo=null,Ba=null,Zo=!1;function gf(e,t,n){var l=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Zo||ql==null||ql!==Bo(l)||(l=ql,"selectionStart"in l&&qo(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Ba&&Pa(Ba,l)||(Ba=l,l=Gi(Yo,"onSelect"),0<l.length&&(t=new Zr("onSelect","select",null,t,n),e.push({event:t,listeners:l}),t.target=ql)))}function ul(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Yl={animationend:ul("Animation","AnimationEnd"),animationiteration:ul("Animation","AnimationIteration"),animationstart:ul("Animation","AnimationStart"),transitionrun:ul("Transition","TransitionRun"),transitionstart:ul("Transition","TransitionStart"),transitioncancel:ul("Transition","TransitionCancel"),transitionend:ul("Transition","TransitionEnd")},Wo={},pf={};hn&&(pf=document.createElement("div").style,"AnimationEvent"in window||(delete Yl.animationend.animation,delete Yl.animationiteration.animation,delete Yl.animationstart.animation),"TransitionEvent"in window||delete Yl.transitionend.transition);function sl(e){if(Wo[e])return Wo[e];if(!Yl[e])return e;var t=Yl[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in pf)return Wo[e]=t[n];return e}var bf=sl("animationend"),vf=sl("animationiteration"),yf=sl("animationstart"),qp=sl("transitionrun"),Yp=sl("transitionstart"),Zp=sl("transitioncancel"),Sf=sl("transitionend"),_f=new Map,Go="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Go.push("scrollEnd");function qt(e,t){_f.set(e,t),cl(t,[e])}var Wp=0;function gn(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Gt.identifierPrefix;var n=Wp++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function Tf(e){if(e==null||typeof e=="string")return e;var t=null,n=oa;if(n!==null)for(var l=0;l<n.length;l++){var a=e[n[l]];if(a!=null){if(a==="none")return"none";t=t==null?a:t+(" "+a)}}return t??e.default}function pn(e,t){return e=Tf(e),t=Tf(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Jr=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Nt=[],Zl=0,Jo=0;function Vr(){for(var e=Zl,t=Jo=Zl=0;t<e;){var n=Nt[t];Nt[t++]=null;var l=Nt[t];Nt[t++]=null;var a=Nt[t];Nt[t++]=null;var r=Nt[t];if(Nt[t++]=null,l!==null&&a!==null){var o=l.pending;o===null?a.next=a:(a.next=o.next,o.next=a),l.pending=a}r!==0&&xf(n,a,r)}}function Qr(e,t,n,l){Nt[Zl++]=e,Nt[Zl++]=t,Nt[Zl++]=n,Nt[Zl++]=l,Jo|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function Vo(e,t,n,l){return Qr(e,t,n,l),Xr(e)}function fl(e,t){return Qr(e,null,null,t),Xr(e)}function xf(e,t,n){e.lanes|=n;var l=e.alternate;l!==null&&(l.lanes|=n);for(var a=!1,r=e.return;r!==null;)r.childLanes|=n,l=r.alternate,l!==null&&(l.childLanes|=n),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(a=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,a&&t!==null&&(a=31-vt(n),e=r.hiddenUpdates,l=e[a],l===null?e[a]=[t]:l.push(t),t.lane=n|536870912),r):null}function Xr(e){if(50<or)throw or=0,Hi=null,Error(c(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Wl={};function Gp(e,t,n,l){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ft(e,t,n,l){return new Gp(e,t,n,l)}function Qo(e){return e=e.prototype,!(!e||!e.isReactComponent)}function bn(e,t){var n=e.alternate;return n===null?(n=ft(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ef(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Kr(e,t,n,l,a,r){var o=0;if(l=e,typeof l=="function")Qo(l)&&(o=1);else if(typeof l=="string")o=v0(e,n,Kt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case Bt:return e=ft(31,n,t,a),e.elementType=Bt,e.lanes=r,e;case ut:return dl(n.children,a,r,t);case at:o=8,a|=24;break;case Pt:return e=ft(12,n,t,a|2),e.elementType=Pt,e.lanes=r,e;case K:return e=ft(13,n,t,a),e.elementType=K,e.lanes=r,e;case F:return e=ft(19,n,t,a),e.elementType=F,e.lanes=r,e;case sn:case v:return e=a|32,e=ft(30,n,t,e),e.elementType=v,e.lanes=r,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case Le:o=10;break e;case Qt:o=9;break e;case U:o=11;break e;case xe:o=14;break e;case pe:o=16,l=null;break e}o=29,n=Error(c(130,e===null?"null":typeof e,"")),l=null}return t=ft(o,n,t,a),t.elementType=e,t.type=l,t.lanes=r,t}function dl(e,t,n,l){return e=ft(7,e,l,t),e.lanes=n,e}function Xo(e,t,n){return e=ft(6,e,null,t),e.lanes=n,e}function Cf(e){var t=ft(18,null,null,0);return t.stateNode=e,t}function Ko(e,t,n){return t=ft(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Rf=new WeakMap;function At(e,t){if(typeof e=="object"&&e!==null){var n=Rf.get(e);return n!==void 0?n:(t={value:e,source:t,stack:ys(t)},Rf.set(e,t),t)}return{value:e,source:t,stack:ys(t)}}var Gl=[],Jl=0,kr=null,qa=0,wt=[],zt=0,Ln=null,Ft=1,$t="";function vn(e,t){Gl[Jl++]=qa,Gl[Jl++]=kr,kr=e,qa=t}function jf(e,t,n){wt[zt++]=Ft,wt[zt++]=$t,wt[zt++]=Ln,Ln=e;var l=Ft;e=$t;var a=32-vt(l)-1;l&=~(1<<a),n+=1;var r=32-vt(t)+a;if(30<r){var o=a-a%5;r=(l&(1<<o)-1).toString(32),l>>=o,a-=o,Ft=1<<32-vt(t)+a|n<<a|l,$t=r+e}else Ft=1<<r|n<<a|l,$t=e}function Fr(e){e.return!==null&&(vn(e,1),jf(e,1,0))}function ko(e){for(;e===kr;)kr=Gl[--Jl],Gl[Jl]=null,qa=Gl[--Jl],Gl[Jl]=null;for(;e===Ln;)Ln=wt[--zt],wt[zt]=null,$t=wt[--zt],wt[zt]=null,Ft=wt[--zt],wt[zt]=null}function Nf(e,t){wt[zt++]=Ft,wt[zt++]=$t,wt[zt++]=Ln,Ft=t.id,$t=t.overflow,Ln=e}var Ge=null,je=null,ae=!1,Un=null,Ot=!1,Fo=Error(c(519));function Hn(e){var t=Error(c(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ya(At(t,e)),Fo}function Af(e){var t=e.stateNode,n=e.type,l=e.memoizedProps;switch(t[Xe]=e,t[st]=l,n){case"dialog":oe("cancel",t),oe("close",t);break;case"iframe":case"object":case"embed":oe("load",t);break;case"video":case"audio":for(n=0;n<ur.length;n++)oe(ur[n],t);break;case"source":oe("error",t);break;case"img":case"image":case"link":oe("error",t),oe("load",t);break;case"details":oe("toggle",t);break;case"input":oe("invalid",t),qs(t,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":oe("invalid",t);break;case"textarea":oe("invalid",t),Zs(t,l.value,l.defaultValue,l.children)}n=l.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||l.suppressHydrationWarning===!0||km(t.textContent,n)?(l.popover!=null&&(oe("beforetoggle",t),oe("toggle",t)),l.onScroll!=null&&oe("scroll",t),l.onScrollEnd!=null&&oe("scrollend",t),l.onClick!=null&&(t.onclick=kt),t=!0):t=!1,t||Hn(e,!0)}function $r(e){for(Ge=e.return;Ge;)switch(Ge.tag){case 5:case 31:case 13:Ot=!1;return;case 27:case 3:Ot=!0;return;default:Ge=Ge.return}}function Vl(e){if(e!==Ge)return!1;if(!ae)return $r(e),ae=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||ju(e.type,e.memoizedProps)),n=!n),n&&je&&Hn(e),$r(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));je=gh(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));je=gh(e)}else t===27?(t=je,In(e.type)?(e=Uu,Uu=null,je=e):je=t):je=Ge?Mt(e.stateNode.nextSibling):null;return!0}function ml(){je=Ge=null,ae=!1}function $o(){var e=Un;return e!==null&&(ht===null?ht=e:ht.push.apply(ht,e),Un=null),e}function Ya(e){Un===null?Un=[e]:Un.push(e)}var Io=Xt(null),hl=null,yn=null;function Pn(e,t,n){Re(Io,t._currentValue),t._currentValue=n}function Sn(e){e._currentValue=Io.current,Qe(Io)}function Ir(e,t,n){for(;e!==null;){var l=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),e===n)break;e=e.return}}function ec(e,t,n,l){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var r=a.dependencies;if(r!==null){var o=a.child;r=r.firstContext;e:for(;r!==null;){var s=r;r=a;for(var g=0;g<t.length;g++)if(s.context===t[g]){r.lanes|=n,s=r.alternate,s!==null&&(s.lanes|=n),Ir(r.return,n,e),l||(o=null);break e}r=s.next}}else if(a.tag===18){if(o=a.return,o===null)throw Error(c(341));o.lanes|=n,r=o.alternate,r!==null&&(r.lanes|=n),Ir(o,n,e),o=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),Ir(a.return,n,e),o=a.child,o=o!==null?o.sibling:null):o=a.child;if(o!==null)o.return=a;else for(o=a;o!==null;){if(o===e){o=null;break}if(a=o.sibling,a!==null){a.return=o.return,o=a;break}o=o.return}a=o}}function gl(e,t,n,l){e=null;for(var a=t,r=!1;a!==null;){if(!r){if((a.flags&524288)!==0)r=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var o=a.alternate;if(o===null)throw Error(c(387));if(o=o.memoizedProps,o!==null){var s=a.type;St(a.pendingProps.value,o.value)||(e!==null?e.push(s):e=[s])}}else if(a===Rr.current){if(o=a.alternate,o===null)throw Error(c(387));o.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(ba):e=[ba])}a=a.return}return e!==null&&ec(t,e,n,l),t.flags|=262144,e!==null}function ei(e){for(e=e.firstContext;e!==null;){if(!St(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function pl(e){hl=e,yn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ke(e){return wf(hl,e)}function ti(e,t){return hl===null&&pl(e),wf(e,t)}function wf(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},yn===null){if(e===null)throw Error(c(308));yn=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else yn=yn.next=t;return n}var Jp=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,l){e.push(l)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},Vp=i.unstable_scheduleCallback,Qp=i.unstable_NormalPriority,He={$$typeof:Le,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function tc(){return{controller:new Jp,data:new Map,refCount:0}}function Za(e){e.refCount--,e.refCount===0&&Vp(Qp,function(){e.controller.abort()})}function zf(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var l=t[e];n.indexOf(l)===-1&&n.push(l)}}}var Wa=null;function Xp(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ga=null,nc=0,bl=0,Ql=null;function Kp(e,t){if(Ga===null){var n=Ga=[];nc=0,bl=vu(),Ql={status:"pending",value:void 0,then:function(l){n.push(l)}}}return nc++,t.then(Of,Of),t}function Of(){if(--nc===0&&(Wa=null,Ga!==null)){Ql!==null&&(Ql.status="fulfilled");var e=Ga;Ga=null,bl=0,Ql=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function kp(e,t){var n=[],l={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return e.then(function(){l.status="fulfilled",l.value=t;for(var a=0;a<n.length;a++)(0,n[a])(t)},function(a){for(l.status="rejected",l.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),l}var Df=W.S;W.S=function(e,t){if(Cm=pt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Kp(e,t),Wa!==null)for(var n=fa;n!==null;)zf(n,Wa),n=n.next;if(n=e.types,n!==null){for(var l=fa;l!==null;)zf(l,n),l=l.next;if(bl!==0){l=Wa,l===null&&(l=Wa=[]);for(var a=0;a<n.length;a++){var r=n[a];l.indexOf(r)===-1&&l.push(r)}}}Df!==null&&Df(e,t)};var vl=Xt(null);function lc(){var e=vl.current;return e!==null?e:Ee.pooledCache}function ni(e,t){t===null?Re(vl,vl.current):Re(vl,t.pool)}function Mf(){var e=lc();return e===null?null:{parent:He._currentValue,pool:e}}var Xl=Error(c(460)),ac=Error(c(474)),li=Error(c(542)),ai={then:function(){}};function Lf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Uf(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(kt,kt),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Pf(e),e===void 0&&!("reason"in t)?Error(c(600)):e;default:if(typeof t.status=="string")t.then(kt,kt);else{if(e=Ee,e!==null&&100<e.shellSuspendCounter)throw Error(c(482));e=t,e.status="pending",e.then(function(l){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=l}},function(l){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=l}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Pf(e),e}throw Sl=t,Xl}}function yl(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Sl=n,Xl):n}}var Sl=null;function Hf(){if(Sl===null)throw Error(c(459));var e=Sl;return Sl=null,e}function Pf(e){if(e===Xl||e===li)throw Error(c(483))}var Kl=null,Ja=0;function ri(e){var t=Ja;return Ja+=1,Kl===null&&(Kl=[]),Uf(Kl,e,t)}function Bn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function ii(e,t){throw t.$$typeof===re?Error(c(525)):(e=Object.prototype.toString.call(t),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Bf(e){function t(_,b){if(e){var x=_.deletions;x===null?(_.deletions=[b],_.flags|=16):x.push(b)}}function n(_,b){if(!e)return null;for(;b!==null;)t(_,b),b=b.sibling;return null}function l(_){for(var b=new Map;_!==null;)_.key===null?b.set(_.index,_):b.set(_.key,_),_=_.sibling;return b}function a(_,b){return _=bn(_,b),_.index=0,_.sibling=null,_}function r(_,b,x){return _.index=x,e?(x=_.alternate,x!==null?(x=x.index,x<b?(_.flags|=2,b):x):(_.flags|=134217730,b)):(_.flags|=1048576,b)}function o(_){return e&&_.alternate===null&&(_.flags|=134217730),_}function s(_,b,x,w){return b===null||b.tag!==6?(b=Xo(x,_.mode,w),b.return=_,b):(b=a(b,x),b.return=_,b)}function g(_,b,x,w){var B=x.type;return B===ut?(_=C(_,b,x.props.children,w,x.key),Bn(_,x),_):b!==null&&(b.elementType===B||typeof B=="object"&&B!==null&&B.$$typeof===pe&&yl(B)===b.type)?(b=a(b,x.props),Bn(b,x),b.return=_,b):(b=Kr(x.type,x.key,x.props,null,_.mode,w),Bn(b,x),b.return=_,b)}function T(_,b,x,w){return b===null||b.tag!==4||b.stateNode.containerInfo!==x.containerInfo||b.stateNode.implementation!==x.implementation?(b=Ko(x,_.mode,w),b.return=_,b):(b=a(b,x.children||[]),b.return=_,b)}function C(_,b,x,w,B){return b===null||b.tag!==7?(b=dl(x,_.mode,w,B),b.return=_,b):(b=a(b,x),b.return=_,b)}function z(_,b,x){if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return b=Xo(""+b,_.mode,x),b.return=_,b;if(typeof b=="object"&&b!==null){switch(b.$$typeof){case tt:return x=Kr(b.type,b.key,b.props,null,_.mode,x),Bn(x,b),x.return=_,x;case nt:return b=Ko(b,_.mode,x),b.return=_,b;case pe:return b=yl(b),z(_,b,x)}if(he(b)||Q(b))return b=dl(b,_.mode,x,null),b.return=_,b;if(typeof b.then=="function")return z(_,ri(b),x);if(b.$$typeof===Le)return z(_,ti(_,b),x);ii(_,b)}return null}function S(_,b,x,w){var B=b!==null?b.key:null;if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return B!==null?null:s(_,b,""+x,w);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case tt:return x.key===B?g(_,b,x,w):null;case nt:return x.key===B?T(_,b,x,w):null;case pe:return x=yl(x),S(_,b,x,w)}if(he(x)||Q(x))return B!==null?null:C(_,b,x,w,null);if(typeof x.then=="function")return S(_,b,ri(x),w);if(x.$$typeof===Le)return S(_,b,ti(_,x),w);ii(_,x)}return null}function E(_,b,x,w,B){if(typeof w=="string"&&w!==""||typeof w=="number"||typeof w=="bigint")return _=_.get(x)||null,s(b,_,""+w,B);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case tt:return _=_.get(w.key===null?x:w.key)||null,g(b,_,w,B);case nt:return _=_.get(w.key===null?x:w.key)||null,T(b,_,w,B);case pe:return w=yl(w),E(_,b,x,w,B)}if(he(w)||Q(w))return _=_.get(x)||null,C(b,_,w,B,null);if(typeof w.then=="function")return E(_,b,x,ri(w),B);if(w.$$typeof===Le)return E(_,b,x,ti(b,w),B);ii(b,w)}return null}function H(_,b,x,w){for(var B=null,ue=null,G=b,X=b=0,qe=null;G!==null&&X<x.length;X++){G.index>X?(qe=G,G=null):qe=G.sibling;var se=S(_,G,x[X],w);if(se===null){G===null&&(G=qe);break}e&&G&&se.alternate===null&&t(_,G),b=r(se,b,X),ue===null?B=se:ue.sibling=se,ue=se,G=qe}if(X===x.length)return n(_,G),ae&&vn(_,X),B;if(G===null){for(;X<x.length;X++)G=z(_,x[X],w),G!==null&&(b=r(G,b,X),ue===null?B=G:ue.sibling=G,ue=G);return ae&&vn(_,X),B}for(G=l(G);X<x.length;X++)qe=E(G,_,X,x[X],w),qe!==null&&(e&&(se=qe.alternate,se!==null&&G.delete(se.key===null?X:se.key)),b=r(qe,b,X),ue===null?B=qe:ue.sibling=qe,ue=qe);return e&&G.forEach(function(al){return t(_,al)}),ae&&vn(_,X),B}function Z(_,b,x,w){if(x==null)throw Error(c(151));for(var B=null,ue=null,G=b,X=b=0,qe=null,se=x.next();G!==null&&!se.done;X++,se=x.next()){G.index>X?(qe=G,G=null):qe=G.sibling;var al=S(_,G,se.value,w);if(al===null){G===null&&(G=qe);break}e&&G&&al.alternate===null&&t(_,G),b=r(al,b,X),ue===null?B=al:ue.sibling=al,ue=al,G=qe}if(se.done)return n(_,G),ae&&vn(_,X),B;if(G===null){for(;!se.done;X++,se=x.next())se=z(_,se.value,w),se!==null&&(b=r(se,b,X),ue===null?B=se:ue.sibling=se,ue=se);return ae&&vn(_,X),B}for(G=l(G);!se.done;X++,se=x.next())se=E(G,_,X,se.value,w),se!==null&&(e&&(qe=se.alternate,qe!==null&&G.delete(qe.key===null?X:qe.key)),b=r(se,b,X),ue===null?B=se:ue.sibling=se,ue=se);return e&&G.forEach(function(w0){return t(_,w0)}),ae&&vn(_,X),B}function ne(_,b,x,w){if(typeof x=="object"&&x!==null&&x.type===ut&&x.key===null&&x.props.ref===void 0&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case tt:e:{for(var B=x.key;b!==null;){if(b.key===B){if(B=x.type,B===ut){if(b.tag===7){n(_,b.sibling),w=a(b,x.props.children),Bn(w,x),w.return=_,_=w;break e}}else if(b.elementType===B||typeof B=="object"&&B!==null&&B.$$typeof===pe&&yl(B)===b.type){n(_,b.sibling),w=a(b,x.props),Bn(w,x),w.return=_,_=w;break e}n(_,b);break}else t(_,b);b=b.sibling}x.type===ut?(w=dl(x.props.children,_.mode,w,x.key),Bn(w,x),w.return=_,_=w):(w=Kr(x.type,x.key,x.props,null,_.mode,w),Bn(w,x),w.return=_,_=w)}return o(_);case nt:e:{for(B=x.key;b!==null;){if(b.key===B)if(b.tag===4&&b.stateNode.containerInfo===x.containerInfo&&b.stateNode.implementation===x.implementation){n(_,b.sibling),w=a(b,x.children||[]),w.return=_,_=w;break e}else{n(_,b);break}else t(_,b);b=b.sibling}w=Ko(x,_.mode,w),w.return=_,_=w}return o(_);case pe:return x=yl(x),ne(_,b,x,w)}if(he(x))return H(_,b,x,w);if(Q(x)){if(B=Q(x),typeof B!="function")throw Error(c(150));return x=B.call(x),Z(_,b,x,w)}if(typeof x.then=="function")return ne(_,b,ri(x),w);if(x.$$typeof===Le)return ne(_,b,ti(_,x),w);ii(_,x)}return typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint"?(x=""+x,b!==null&&b.tag===6?(n(_,b.sibling),w=a(b,x),w.return=_,_=w):(n(_,b),w=Xo(x,_.mode,w),w.return=_,_=w),o(_)):n(_,b)}return function(_,b,x,w){try{Ja=0;var B=ne(_,b,x,w);return Kl=null,B}catch(G){if(G===Xl||G===li)throw G;var ue=ft(29,G,null,_.mode);return ue.lanes=w,ue.return=_,ue}finally{}}}var _l=Bf(!0),qf=Bf(!1),qn=!1;function rc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ic(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Yn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Zn(e,t,n){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(ge&2)!==0){var a=l.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),l.pending=t,t=Xr(e),xf(e,null,n),t}return Qr(e,l,t,n),Xr(e)}function Va(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var l=t.lanes;l&=e.pendingLanes,n|=l,t.lanes=n,Rs(e,n)}}function oc(e,t){var n=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,n===l)){var a=null,r=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};r===null?a=r=o:r=r.next=o,n=n.next}while(n!==null);r===null?a=r=t:r=r.next=t}else a=r=t;n={baseState:l.baseState,firstBaseUpdate:a,lastBaseUpdate:r,shared:l.shared,callbacks:l.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var cc=!1;function Qa(){if(cc){var e=Ql;if(e!==null)throw e}}function Xa(e,t,n,l){cc=!1;var a=e.updateQueue;qn=!1;var r=a.firstBaseUpdate,o=a.lastBaseUpdate,s=a.shared.pending;if(s!==null){a.shared.pending=null;var g=s,T=g.next;g.next=null,o===null?r=T:o.next=T,o=g;var C=e.alternate;C!==null&&(C=C.updateQueue,s=C.lastBaseUpdate,s!==o&&(s===null?C.firstBaseUpdate=T:s.next=T,C.lastBaseUpdate=g))}if(r!==null){var z=a.baseState;o=0,C=T=g=null,s=r;do{var S=s.lane&-536870913,E=S!==s.lane;if(E?(ce&S)===S:(l&S)===S){S!==0&&S===bl&&(cc=!0),C!==null&&(C=C.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var H=e,Z=s;S=t;var ne=n;switch(Z.tag){case 1:if(H=Z.payload,typeof H=="function"){z=H.call(ne,z,S);break e}z=H;break e;case 3:H.flags=H.flags&-65537|128;case 0:if(H=Z.payload,S=typeof H=="function"?H.call(ne,z,S):H,S==null)break e;z=$({},z,S);break e;case 2:qn=!0}}S=s.callback,S!==null&&(e.flags|=64,E&&(e.flags|=8192),E=a.callbacks,E===null?a.callbacks=[S]:E.push(S))}else E={lane:S,tag:s.tag,payload:s.payload,callback:s.callback,next:null},C===null?(T=C=E,g=z):C=C.next=E,o|=S;if(s=s.next,s===null){if(s=a.shared.pending,s===null)break;E=s,s=E.next,E.next=null,a.lastBaseUpdate=E,a.shared.pending=null}}while(!0);C===null&&(g=z),a.baseState=g,a.firstBaseUpdate=T,a.lastBaseUpdate=C,r===null&&(a.shared.lanes=0),Kn|=o,e.lanes=o,e.memoizedState=z}}function Yf(e,t){if(typeof e!="function")throw Error(c(191,e));e.call(t)}function Zf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Yf(n[e],t)}var Wn=Xt(null),oi=Xt(0);function Wf(e,t){e=Cn,Re(oi,e),Re(Wn,t),Cn=e|t.baseLanes}function uc(){Re(oi,Cn),Re(Wn,Wn.current)}function sc(){Cn=oi.current,Qe(Wn),Qe(oi)}var ke=Xt(null),lt=null;function Gn(e){var t=e.alternate;Re(Fe,Fe.current&1),Re(ke,e),lt===null&&(t===null||Wn.current!==null||t.memoizedState!==null)&&(lt=e)}function fc(e){Re(Fe,Fe.current),Re(ke,e),lt===null&&(lt=e)}function Gf(e){e.tag===22?(Re(Fe,Fe.current),Re(ke,e),lt===null&&(lt=e)):Jn()}function Jn(){Re(Fe,Fe.current),Re(ke,ke.current)}function _t(e){Qe(ke),lt===e&&(lt=null),Qe(Fe)}var Fe=Xt(0);function Ka(e,t){Re(ke,ke.current),Re(Fe,t)}function dc(e){Qe(Fe),Qe(ke),lt===e&&(lt=null)}function ci(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Mu(n)||Lu(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var _n=0,te=null,Te=null,Pe=null,ui=!1,kl=!1,Tl=!1,si=0,ka=0,Fl=null,Fp=0;function De(){throw Error(c(321))}function mc(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!St(e[n],t[n]))return!1;return!0}function hc(e,t,n,l,a,r){return _n=r,te=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,W.H=e===null||e.memoizedState===null?jd:Nd,Tl=!1,r=n(l,a),Tl=!1,kl&&(r=Vf(t,n,l,a)),Jf(e),r}function Jf(e){W.H=bi;var t=Te!==null&&Te.next!==null;if(_n=0,Pe=Te=te=null,ui=!1,ka=0,Fl=null,t)throw Error(c(300));e===null||Be||(e=e.dependencies,e!==null&&ei(e)&&(Be=!0))}function Vf(e,t,n,l){te=e;var a=0;do{if(kl&&(Fl=null),ka=0,kl=!1,25<=a)throw Error(c(301));if(a+=1,Pe=Te=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}W.H=rb,r=t(n,l)}while(kl);return r}function $p(){var e=W.H,t=e.useState()[0];return t=typeof t.then=="function"?Fa(t):t,e=e.useState()[0],(Te!==null?Te.memoizedState:null)!==e&&(te.flags|=1024),t}function gc(){var e=si!==0;return si=0,e}function pc(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function bc(e){if(ui){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}ui=!1}_n=0,Pe=Te=te=null,kl=!1,ka=si=0,Fl=null}function it(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Pe===null?te.memoizedState=Pe=e:Pe=Pe.next=e,Pe}function Ue(){if(Te===null){var e=te.alternate;e=e!==null?e.memoizedState:null}else e=Te.next;var t=Pe===null?te.memoizedState:Pe.next;if(t!==null)Pe=t,Te=e;else{if(e===null)throw te.alternate===null?Error(c(467)):Error(c(310));Te=e,e={memoizedState:Te.memoizedState,baseState:Te.baseState,baseQueue:Te.baseQueue,queue:Te.queue,next:null},Pe===null?te.memoizedState=Pe=e:Pe=Pe.next=e}return Pe}function fi(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Fa(e){var t=ka;return ka+=1,Fl===null&&(Fl=[]),e=Uf(Fl,e,t),t=te,(Pe===null?t.memoizedState:Pe.next)===null&&(t=t.alternate,W.H=t===null||t.memoizedState===null?jd:Nd),e}function di(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Fa(e);if(e.$$typeof===M)return;if(e.$$typeof===Le)return Ke(e)}throw Error(c(438,String(e)))}function vc(e){var t=null,n=te.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var l=te.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(t={data:l.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=fi(),te.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),l=0;l<e;l++)n[l]=rl;return t.index++,n}function Tn(e,t){return typeof t=="function"?t(e):t}function mi(e){var t=Ue();return yc(t,Te,e)}function yc(e,t,n){var l=e.queue;if(l===null)throw Error(c(311));l.lastRenderedReducer=n;var a=e.baseQueue,r=l.pending;if(r!==null){if(a!==null){var o=a.next;a.next=r.next,r.next=o}t.baseQueue=a=r,l.pending=null}if(r=e.baseState,a===null)e.memoizedState=r;else{t=a.next;var s=o=null,g=null,T=t,C=!1;do{var z=T.lane&-536870913;if(z!==T.lane?(ce&z)===z:(_n&z)===z){var S=T.revertLane;if(S===0)g!==null&&(g=g.next={lane:0,revertLane:0,gesture:null,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null}),z===bl&&(C=!0);else if((_n&S)===S){T=T.next,S===bl&&(C=!0);continue}else z={lane:0,revertLane:T.revertLane,gesture:null,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null},g===null?(s=g=z,o=r):g=g.next=z,te.lanes|=S,Kn|=S;z=T.action,Tl&&n(r,z),r=T.hasEagerState?T.eagerState:n(r,z)}else S={lane:z,revertLane:T.revertLane,gesture:T.gesture,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null},g===null?(s=g=S,o=r):g=g.next=S,te.lanes|=z,Kn|=z;T=T.next}while(T!==null&&T!==t);if(g===null?o=r:g.next=s,!St(r,e.memoizedState)&&(Be=!0,C&&(n=Ql,n!==null)))throw n;e.memoizedState=r,e.baseState=o,e.baseQueue=g,l.lastRenderedState=r}return a===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Sc(e){var t=Ue(),n=t.queue;if(n===null)throw Error(c(311));n.lastRenderedReducer=e;var l=n.dispatch,a=n.pending,r=t.memoizedState;if(a!==null){n.pending=null;var o=a=a.next;do r=e(r,o.action),o=o.next;while(o!==a);St(r,t.memoizedState)||(Be=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),n.lastRenderedState=r}return[r,l]}function Qf(e,t,n){var l=te,a=Ue(),r=ae;if(r){if(n===void 0)throw Error(c(407));n=n()}else n=t();var o=!St((Te||a).memoizedState,n);if(o&&(a.memoizedState=n,Be=!0),a=a.queue,xc(kf.bind(null,l,a,e),[e]),e=a.getSnapshot!==t||o||Pe!==null&&(Pe.memoizedState.tag&1)!==0,$l(e?9:8,{destroy:void 0},Kf.bind(null,l,a,n,t),null),e){if(l.flags|=2048,Ee===null)throw Error(c(349));r||(_n&127)!==0||Xf(l,t,n)}return n}function Xf(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=te.updateQueue,t===null?(t=fi(),te.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Kf(e,t,n,l){t.value=n,t.getSnapshot=l,Ff(t)&&$f(e)}function kf(e,t,n){return n(function(){Ff(t)&&$f(e)})}function Ff(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!St(e,n)}catch{return!0}}function $f(e){var t=fl(e,2);t!==null&&gt(t,e,2)}function _c(e){var t=it();if(typeof e=="function"){var n=e;if(e=n(),Tl){On(!0);try{n()}finally{On(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Tn,lastRenderedState:e},t}function If(e,t,n,l){return e.baseState=n,yc(e,Te,typeof l=="function"?l:Tn)}function Ip(e,t,n,l,a){if(pi(e))throw Error(c(485));if(e=t.action,e!==null){var r={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){r.listeners.push(o)}};W.T!==null?n(!0):r.isTransition=!1,l(r),n=t.pending,n===null?(r.next=t.pending=r,ed(t,r)):(r.next=n.next,t.pending=n.next=r)}}function ed(e,t){var n=t.action,l=t.payload,a=e.state;if(t.isTransition){var r=W.T,o={};o.types=r!==null?r.types:null,W.T=o;try{var s=n(a,l),g=W.S;g!==null&&g(o,s),td(e,t,s)}catch(T){Tc(e,t,T)}finally{r!==null&&o.types!==null&&(r.types=o.types),W.T=r}}else try{r=n(a,l),td(e,t,r)}catch(T){Tc(e,t,T)}}function td(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(l){nd(e,t,l)},function(l){return Tc(e,t,l)}):nd(e,t,n)}function nd(e,t,n){t.status="fulfilled",t.value=n,ld(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,ed(e,n)))}function Tc(e,t,n){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do t.status="rejected",t.reason=n,ld(t),t=t.next;while(t!==l)}e.action=null}function ld(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function ad(e,t){return t}function rd(e,t){if(ae){var n=Ee.formState;if(n!==null){e:{var l=te;if(ae){if(je){t:{for(var a=je,r=Ot;a.nodeType!==8;){if(!r){a=null;break t}if(a=Mt(a.nextSibling),a===null){a=null;break t}}r=a.data,a=r==="F!"||r==="F"?a:null}if(a){je=Mt(a.nextSibling),l=a.data==="F!";break e}}Hn(l)}l=!1}l&&(t=n[0])}}return n=it(),n.memoizedState=n.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ad,lastRenderedState:t},n.queue=l,n=Ed.bind(null,te,l),l.dispatch=n,l=_c(!1),r=Nc.bind(null,te,!1,l.queue),l=it(),a={state:t,dispatch:null,action:e,pending:null},l.queue=a,n=Ip.bind(null,te,a,r,n),a.dispatch=n,l.memoizedState=e,[t,n,!1]}function id(e){var t=Ue();return od(t,Te,e)}function od(e,t,n){if(t=yc(e,t,ad)[0],e=mi(Tn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var l=Fa(t)}catch(o){throw o===Xl?li:o}else l=t;t=Ue();var a=t.queue,r=a.dispatch;return n!==t.memoizedState&&(te.flags|=2048,$l(9,{destroy:void 0},eb.bind(null,a,n),null)),[l,r,e]}function eb(e,t){e.action=t}function cd(e){var t=Ue(),n=Te;if(n!==null)return od(t,n,e);Ue(),t=t.memoizedState,n=Ue();var l=n.queue.dispatch;return n.memoizedState=e,[t,l,!1]}function $l(e,t,n,l){return e={tag:e,create:n,deps:l,inst:t,next:null},t=te.updateQueue,t===null&&(t=fi(),te.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(l=n.next,n.next=e,e.next=l,t.lastEffect=e),e}function ud(){return Ue().memoizedState}function hi(e,t,n,l){var a=it();te.flags|=e,a.memoizedState=$l(1|t,{destroy:void 0},n,l===void 0?null:l)}function gi(e,t,n,l){var a=Ue();l=l===void 0?null:l;var r=a.memoizedState.inst;Te!==null&&l!==null&&mc(l,Te.memoizedState.deps)?a.memoizedState=$l(t,r,n,l):(te.flags|=e,a.memoizedState=$l(1|t,r,n,l))}function sd(e,t){hi(8390656,8,e,t)}function xc(e,t){gi(2048,8,e,t)}function tb(e){te.flags|=4;var t=te.updateQueue;if(t===null)t=fi(),te.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function fd(e){var t=Ue().memoizedState;return tb({ref:t,nextImpl:e}),function(){if((ge&2)!==0)throw Error(c(440));return t.impl.apply(void 0,arguments)}}function dd(e,t){return gi(4,2,e,t)}function md(e,t){return gi(4,4,e,t)}function hd(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function gd(e,t,n){n=n!=null?n.concat([e]):null,gi(4,4,hd.bind(null,t,e),n)}function Ec(){}function pd(e,t){var n=Ue();t=t===void 0?null:t;var l=n.memoizedState;return t!==null&&mc(t,l[1])?l[0]:(n.memoizedState=[e,t],e)}function bd(e,t){var n=Ue();t=t===void 0?null:t;var l=n.memoizedState;if(t!==null&&mc(t,l[1]))return l[0];if(l=e(),Tl){On(!0);try{e()}finally{On(!1)}}return n.memoizedState=[l,t],l}function Cc(e,t,n){return n===void 0||(_n&1073741824)!==0&&(ce&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=jm(),te.lanes|=e,Kn|=e,n)}function vd(e,t,n,l){return St(n,t)?n:Wn.current!==null?(e=Cc(e,n,l),St(e,t)||(Be=!0),e):(_n&106)===0||(_n&1073741824)!==0&&(ce&261930)===0?(Be=!0,e.memoizedState=n):(e=jm(),te.lanes|=e,Kn|=e,t)}function yd(e,t,n,l,a){var r=I.p;I.p=r!==0&&8>r?r:8;var o=W.T,s={};s.types=o!==null?o.types:null,W.T=s,Nc(e,!1,t,n);try{var g=a(),T=W.S;if(T!==null&&T(s,g),g!==null&&typeof g=="object"&&typeof g.then=="function"){var C=kp(g,l);$a(e,t,C,Ct(e))}else $a(e,t,l,Ct(e))}catch(z){$a(e,t,{then:function(){},status:"rejected",reason:z},Ct())}finally{I.p=r,o!==null&&s.types!==null&&(o.types=s.types),W.T=o}}function nb(){}function Rc(e,t,n,l){if(e.tag!==5)throw Error(c(476));var a=Sd(e).queue;yd(e,a,t,fn,n===null?nb:function(){return _d(e),n(l)})}function Sd(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:fn,baseState:fn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Tn,lastRenderedState:fn},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Tn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function _d(e){var t=Sd(e);t.next===null&&(t=e.alternate.memoizedState),$a(e,t.next.queue,{},Ct())}function jc(){return Ke(ba)}function Td(){return Ue().memoizedState}function xd(){return Ue().memoizedState}function lb(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Ct();e=Yn(n);var l=Zn(t,e,n);l!==null&&(gt(l,t,n),Va(l,t,n)),t={cache:tc()},e.payload=t;return}t=t.return}}function ab(e,t,n){var l=Ct();n={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},pi(e)?Cd(t,n):(n=Vo(e,t,n,l),n!==null&&(gt(n,e,l),Rd(n,t,l)))}function Ed(e,t,n){var l=Ct();$a(e,t,n,l)}function $a(e,t,n,l){var a={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(pi(e))Cd(t,a);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var o=t.lastRenderedState,s=r(o,n);if(a.hasEagerState=!0,a.eagerState=s,St(s,o))return Qr(e,t,a,0),Ee===null&&Vr(),!1}catch{}finally{}if(n=Vo(e,t,a,l),n!==null)return gt(n,e,l),Rd(n,t,l),!0}return!1}function Nc(e,t,n,l){if(l={lane:2,revertLane:vu(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},pi(e)){if(t)throw Error(c(479))}else t=Vo(e,n,l,2),t!==null&&gt(t,e,2)}function pi(e){var t=e.alternate;return e===te||t!==null&&t===te}function Cd(e,t){kl=ui=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Rd(e,t,n){if((n&4194048)!==0){var l=t.lanes;l&=e.pendingLanes,n|=l,t.lanes=n,Rs(e,n)}}var bi={readContext:Ke,use:di,useCallback:De,useContext:De,useEffect:De,useImperativeHandle:De,useLayoutEffect:De,useInsertionEffect:De,useMemo:De,useReducer:De,useRef:De,useState:De,useDebugValue:De,useDeferredValue:De,useTransition:De,useSyncExternalStore:De,useId:De,useHostTransitionStatus:De,useFormState:De,useActionState:De,useOptimistic:De,useMemoCache:De,useCacheRefresh:De,useEffectEvent:De},jd={readContext:Ke,use:di,useCallback:function(e,t){return it().memoizedState=[e,t===void 0?null:t],e},useContext:Ke,useEffect:sd,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,hi(4194308,4,hd.bind(null,t,e),n)},useLayoutEffect:function(e,t){return hi(4194308,4,e,t)},useInsertionEffect:function(e,t){hi(4,2,e,t)},useMemo:function(e,t){var n=it();t=t===void 0?null:t;var l=e();if(Tl){On(!0);try{e()}finally{On(!1)}}return n.memoizedState=[l,t],l},useReducer:function(e,t,n){var l=it();if(n!==void 0){var a=n(t);if(Tl){On(!0);try{n(t)}finally{On(!1)}}}else a=t;return l.memoizedState=l.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},l.queue=e,e=e.dispatch=ab.bind(null,te,e),[l.memoizedState,e]},useRef:function(e){var t=it();return e={current:e},t.memoizedState=e},useState:function(e){e=_c(e);var t=e.queue,n=Ed.bind(null,te,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Ec,useDeferredValue:function(e,t){var n=it();return Cc(n,e,t)},useTransition:function(){var e=_c(!1);return e=yd.bind(null,te,e.queue,!0,!1),it().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var l=te,a=it();if(ae){if(n===void 0)throw Error(c(407));n=n()}else{if(n=t(),Ee===null)throw Error(c(349));(ce&127)!==0||Xf(l,t,n)}a.memoizedState=n;var r={value:n,getSnapshot:t};return a.queue=r,sd(kf.bind(null,l,r,e),[e]),l.flags|=2048,$l(9,{destroy:void 0},Kf.bind(null,l,r,n,t),null),n},useId:function(){var e=it(),t=Ee.identifierPrefix;if(ae){var n=$t,l=Ft;n=(l&~(1<<32-vt(l)-1)).toString(32)+n,t="_"+t+"R_"+n,n=si++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=Fp++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:jc,useFormState:rd,useActionState:rd,useOptimistic:function(e){var t=it();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Nc.bind(null,te,!0,n),n.dispatch=t,[e,t]},useMemoCache:vc,useCacheRefresh:function(){return it().memoizedState=lb.bind(null,te)},useEffectEvent:function(e){var t=it(),n={impl:e};return t.memoizedState=n,function(){if((ge&2)!==0)throw Error(c(440));return n.impl.apply(void 0,arguments)}}},Nd={readContext:Ke,use:di,useCallback:pd,useContext:Ke,useEffect:xc,useImperativeHandle:gd,useInsertionEffect:dd,useLayoutEffect:md,useMemo:bd,useReducer:mi,useRef:ud,useState:function(){return mi(Tn)},useDebugValue:Ec,useDeferredValue:function(e,t){var n=Ue();return vd(n,Te.memoizedState,e,t)},useTransition:function(){var e=mi(Tn)[0],t=Ue().memoizedState;return[typeof e=="boolean"?e:Fa(e),t]},useSyncExternalStore:Qf,useId:Td,useHostTransitionStatus:jc,useFormState:id,useActionState:id,useOptimistic:function(e,t){var n=Ue();return If(n,Te,e,t)},useMemoCache:vc,useCacheRefresh:xd,useEffectEvent:fd},rb={readContext:Ke,use:di,useCallback:pd,useContext:Ke,useEffect:xc,useImperativeHandle:gd,useInsertionEffect:dd,useLayoutEffect:md,useMemo:bd,useReducer:Sc,useRef:ud,useState:function(){return Sc(Tn)},useDebugValue:Ec,useDeferredValue:function(e,t){var n=Ue();return Te===null?Cc(n,e,t):vd(n,Te.memoizedState,e,t)},useTransition:function(){var e=Sc(Tn)[0],t=Ue().memoizedState;return[typeof e=="boolean"?e:Fa(e),t]},useSyncExternalStore:Qf,useId:Td,useHostTransitionStatus:jc,useFormState:cd,useActionState:cd,useOptimistic:function(e,t){var n=Ue();return Te!==null?If(n,Te,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:vc,useCacheRefresh:xd,useEffectEvent:fd};function Ac(e,t,n,l){t=e.memoizedState,n=n(l,t),n=n==null?t:$({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var wc={enqueueSetState:function(e,t,n){e=e._reactInternals;var l=Ct(),a=Yn(l);a.payload=t,n!=null&&(a.callback=n),t=Zn(e,a,l),t!==null&&(gt(t,e,l),Va(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var l=Ct(),a=Yn(l);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=Zn(e,a,l),t!==null&&(gt(t,e,l),Va(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ct(),l=Yn(n);l.tag=2,t!=null&&(l.callback=t),t=Zn(e,l,n),t!==null&&(gt(t,e,n),Va(t,e,n))}};function Ad(e,t,n,l,a,r,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,r,o):t.prototype&&t.prototype.isPureReactComponent?!Pa(n,l)||!Pa(a,r):!0}function wd(e,t,n,l){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,l),t.state!==e&&wc.enqueueReplaceState(t,t.state,null)}function xl(e,t){var n=t;if("ref"in t){n={};for(var l in t)l!=="ref"&&(n[l]=t[l])}if(e=e.defaultProps){n===t&&(n=$({},n));for(var a in e)n[a]===void 0&&(n[a]=e[a])}return n}function zd(e){Jr(e)}function Od(e){console.error(e)}function Dd(e){Jr(e)}function vi(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(l){setTimeout(function(){throw l})}}function Md(e,t,n){try{var l=e.onCaughtError;l(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function zc(e,t,n){return n=Yn(n),n.tag=3,n.payload={element:null},n.callback=function(){vi(e,t)},n}function Ld(e){return e=Yn(e),e.tag=3,e}function Ud(e,t,n,l){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var r=l.value;e.payload=function(){return a(r)},e.callback=function(){Md(t,n,l)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(e.callback=function(){Md(t,n,l),typeof a!="function"&&(kn===null?kn=new Set([this]):kn.add(this));var s=l.stack;this.componentDidCatch(l.value,{componentStack:s!==null?s:""})})}function ib(e,t,n,l,a){if(n.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(t=n.alternate,t!==null&&gl(t,n,a,!0),n=ke.current,n!==null){switch(n.tag){case 31:case 13:case 19:return lt===null?Bi():n.alternate===null&&Me===0&&(Me=3),n.flags&=-257,n.flags|=65536,n.lanes=a,l===ai?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([l]):t.add(l),gu(e,l,a)),!1;case 22:return n.flags|=65536,l===ai?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([l])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([l]):n.add(l)),gu(e,l,a)),!1}throw Error(c(435,n.tag))}return gu(e,l,a),Bi(),!1}if(ae)return t=ke.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,l!==Fo&&(e=Error(c(422),{cause:l}),Ya(At(e,n)))):(l!==Fo&&(t=Error(c(423),{cause:l}),Ya(At(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,l=At(l,n),a=zc(e.stateNode,l,a),oc(e,a),Me!==4&&(Me=2)),!1;var r=Error(c(520),{cause:l});if(r=At(r,n),ir===null?ir=[r]:ir.push(r),Me!==4&&(Me=2),t===null)return!0;l=At(l,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=zc(n.stateNode,l,e),oc(n,e),!1;case 1:if(t=n.type,r=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(kn===null||!kn.has(r))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Ld(a),Ud(a,e,n,l),oc(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Oc=Error(c(461)),Be=!1;function Ye(e,t,n,l){t.child=e===null?qf(t,null,n,l):_l(t,e.child,n,l)}function Hd(e,t,n,l,a){n=n.render;var r=t.ref;if("ref"in l){var o={};for(var s in l)s!=="ref"&&(o[s]=l[s])}else o=l;return pl(t),l=hc(e,t,n,o,r,a),s=gc(),e!==null&&!Be?(pc(e,t,a),xn(e,t,a)):(ae&&s&&Fr(t),t.flags|=1,Ye(e,t,l,a),t.child)}function Pd(e,t,n,l,a){if(e===null){var r=n.type;return typeof r=="function"&&!Qo(r)&&r.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=r,Bd(e,t,r,l,a)):(e=Kr(n.type,null,l,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!qc(e,a)){var o=r.memoizedProps;if(n=n.compare,n=n!==null?n:Pa,n(o,l)&&e.ref===t.ref)return xn(e,t,a)}return t.flags|=1,e=bn(r,l),e.ref=t.ref,e.return=t,t.child=e}function Bd(e,t,n,l,a){if(e!==null){var r=e.memoizedProps;if(Pa(r,l)&&e.ref===t.ref)if(Be=!1,t.pendingProps=l=r,qc(e,a))(e.flags&131072)!==0&&(Be=!0);else return t.lanes=e.lanes,xn(e,t,a)}return Dc(e,t,n,l,a)}function qd(e,t,n,l){var a=l.children,r=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((t.flags&128)!==0){if(r=r!==null?r.baseLanes|n:n,e!==null){for(l=t.child=e.child,a=0;l!==null;)a=a|l.lanes|l.childLanes,l=l.sibling;l=a&~r}else l=0,t.child=null;return Yd(e,t,r,n,l)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&ni(t,r!==null?r.cachePool:null),r!==null?Wf(t,r):uc(),Gf(t);else return l=t.lanes=536870912,Yd(e,t,r!==null?r.baseLanes|n:n,n,l)}else r!==null?(ni(t,r.cachePool),Wf(t,r),Jn(),t.memoizedState=null):(e!==null&&ni(t,null),uc(),Jn());return Ye(e,t,a,n),t.child}function Ia(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Yd(e,t,n,l,a){var r=lc();return r=r===null?null:{parent:He._currentValue,pool:r},t.memoizedState={baseLanes:n,cachePool:r},e!==null&&ni(t,null),uc(),Gf(t),e!==null&&gl(e,t,l,!0),t.childLanes=a,null}function yi(e,t){return t=Si({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Zd(e,t,n){return _l(t,e.child,null,n),e=yi(t,t.pendingProps),e.flags|=2,_t(t),t.memoizedState=null,e}function ob(e,t,n){var l=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ae){if(l.mode==="hidden")return e=yi(t,l),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Ia(null,e);if(fc(t),(e=je)?(e=hh(e,Ot),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ln!==null?{id:Ft,overflow:$t}:null,retryLane:536870912,hydrationErrors:null},n=Cf(e),n.return=t,t.child=n,Ge=t,je=null)):e=null,e===null)throw Hn(t);return t.lanes=536870912,null}return yi(t,l)}var r=e.memoizedState;if(r!==null){var o=r.dehydrated;if(fc(t),a)if(t.flags&256)t.flags&=-257,t=Zd(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(c(558));else if(Be||gl(e,t,n,!1),a=(n&e.childLanes)!==0,Be||a){if(Wn.current===null){if(l=Ee,l!==null&&(o=js(l,n),o!==0&&o!==r.retryLane))throw r.retryLane=o,fl(e,o),gt(l,e,o),Oc;Bi()}t=Zd(e,t,n)}else e=r.treeContext,je=Mt(o.nextSibling),Ge=t,ae=!0,Un=null,Ot=!1,e!==null&&Nf(t,e),t=yi(t,l),t.flags|=134221824;return t}return e=bn(e.child,{mode:l.mode,children:l.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Il(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(c(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Dc(e,t,n,l,a){return pl(t),n=hc(e,t,n,l,void 0,a),l=gc(),e!==null&&!Be?(pc(e,t,a),xn(e,t,a)):(ae&&l&&Fr(t),t.flags|=1,Ye(e,t,n,a),t.child)}function Wd(e,t,n,l,a,r){return pl(t),t.updateQueue=null,n=Vf(t,l,n,a),Jf(e),l=gc(),e!==null&&!Be?(pc(e,t,r),xn(e,t,r)):(ae&&l&&Fr(t),t.flags|=1,Ye(e,t,n,r),t.child)}function Gd(e,t,n,l,a){if(pl(t),t.stateNode===null){var r=Wl,o=n.contextType;typeof o=="object"&&o!==null&&(r=Ke(o)),r=new n(l,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=wc,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=l,r.state=t.memoizedState,r.refs={},rc(t),o=n.contextType,r.context=typeof o=="object"&&o!==null?Ke(o):Wl,r.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o=="function"&&(Ac(t,n,o,l),r.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(o=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),o!==r.state&&wc.enqueueReplaceState(r,r.state,null),Xa(t,l,r,a),Qa(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),l=!0}else if(e===null){r=t.stateNode;var s=t.memoizedProps,g=xl(n,s);r.props=g;var T=r.context,C=n.contextType;o=Wl,typeof C=="object"&&C!==null&&(o=Ke(C));var z=n.getDerivedStateFromProps;C=typeof z=="function"||typeof r.getSnapshotBeforeUpdate=="function",s=t.pendingProps!==s,C||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(s||T!==o)&&wd(t,r,l,o),qn=!1;var S=t.memoizedState;r.state=S,Xa(t,l,r,a),Qa(),T=t.memoizedState,s||S!==T||qn?(typeof z=="function"&&(Ac(t,n,z,l),T=t.memoizedState),(g=qn||Ad(t,n,g,l,S,T,o))?(C||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=T),r.props=l,r.state=T,r.context=o,l=g):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{r=t.stateNode,ic(e,t),o=t.memoizedProps,C=xl(n,o),r.props=C,z=t.pendingProps,S=r.context,T=n.contextType,g=Wl,typeof T=="object"&&T!==null&&(g=Ke(T)),s=n.getDerivedStateFromProps,(T=typeof s=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(o!==z||S!==g)&&wd(t,r,l,g),qn=!1,S=t.memoizedState,r.state=S,Xa(t,l,r,a),Qa();var E=t.memoizedState;o!==z||S!==E||qn||e!==null&&e.dependencies!==null&&ei(e.dependencies)?(typeof s=="function"&&(Ac(t,n,s,l),E=t.memoizedState),(C=qn||Ad(t,n,C,l,S,E,g)||e!==null&&e.dependencies!==null&&ei(e.dependencies))?(T||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(l,E,g),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(l,E,g)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||o===e.memoizedProps&&S===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&S===e.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=E),r.props=l,r.state=E,r.context=g,l=C):(typeof r.componentDidUpdate!="function"||o===e.memoizedProps&&S===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&S===e.memoizedState||(t.flags|=1024),l=!1)}return r=l,Il(e,t),l=(t.flags&128)!==0,r||l?(r=t.stateNode,n=l&&typeof n.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&l?(t.child=_l(t,e.child,null,a),t.child=_l(t,null,n,a)):Ye(e,t,n,a),t.memoizedState=r.state,e=t.child):e=xn(e,t,a),e}function Jd(e,t,n,l){return ml(),t.flags|=256,Ye(e,t,n,l),t.child}var Mc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Lc(e){return{baseLanes:e,cachePool:Mf()}}function Uc(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Et),e}function Vd(e,t,n){var l=t.pendingProps,a=!1,r=(t.flags&128)!==0,o;if((o=r)||(o=e!==null&&e.memoizedState===null?!1:(Fe.current&2)!==0),o&&(a=!0,t.flags&=-129),o=(t.flags&32)!==0,t.flags&=-33,e===null){if(ae){if(a?Gn(t):Jn(),(e=je)?(e=hh(e,Ot),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ln!==null?{id:Ft,overflow:$t}:null,retryLane:536870912,hydrationErrors:null},n=Cf(e),n.return=t,t.child=n,Ge=t,je=null)):e=null,e===null)throw Hn(t);return Lu(e)?t.lanes=32:t.lanes=536870912,null}return r=l.children,l=l.fallback,a?(Jn(),a=t.mode,r=Si({mode:"hidden",children:r},a),l=dl(l,a,n,null),r.return=t,l.return=t,r.sibling=l,t.child=r,l=t.child,l.memoizedState=Lc(n),l.childLanes=Uc(e,o,n),t.memoizedState=Mc,Ia(null,l)):(Gn(t),Hc(t,r))}var s=e.memoizedState;if(s!==null){var g=s.dehydrated;if(g!==null)return cb(e,t,r,o,l,g,s,n)}return a?(Jn(),a=l.fallback,r=t.mode,s=e.child,g=s.sibling,l=bn(s,{mode:"hidden",children:l.children}),l.subtreeFlags=s.subtreeFlags&1206910976,g!==null?a=bn(g,a):(a=dl(a,r,n,null),a.flags|=2),a.return=t,l.return=t,l.sibling=a,t.child=l,Ia(null,l),l=t.child,a=e.child.memoizedState,a===null?a=Lc(n):(r=a.cachePool,r!==null?(s=He._currentValue,r=r.parent!==s?{parent:s,pool:s}:r):r=Mf(),a={baseLanes:a.baseLanes|n,cachePool:r}),l.memoizedState=a,l.childLanes=Uc(e,o,n),t.memoizedState=Mc,Ia(e.child,l)):(Gn(t),n=e.child,e=n.sibling,n=bn(n,{mode:"visible",children:l.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function Hc(e,t){return t=Si({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Si(e,t){return e=ft(22,e,null,t),e.lanes=0,e}function _i(e,t,n){return _l(t,e.child,null,n),e=Hc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function cb(e,t,n,l,a,r,o,s){if(n)return t.flags&256?(Gn(t),t.flags&=-257,_i(e,t,s)):t.memoizedState!==null?(Jn(),t.child=e.child,t.flags|=128,null):(Jn(),r=a.fallback,o=t.mode,a=Si({mode:"visible",children:a.children},o),r=dl(r,o,s,null),r.flags|=2,a.return=t,r.return=t,a.sibling=r,t.child=a,_l(t,e.child,null,s),a=t.child,a.memoizedState=Lc(s),a.childLanes=Uc(e,l,s),t.memoizedState=Mc,Ia(null,a));if(Gn(t),Lu(r)){if(l=r.nextSibling&&r.nextSibling.dataset,l)var g=l.dgst;return l=g,l!==""&&(a=Error(c(419)),a.stack="",a.digest=l,Ya({value:a,source:null,stack:null})),_i(e,t,s)}if(Be||gl(e,t,s,!1),l=(s&e.childLanes)!==0,Be||l){if(Wn.current!==null)return _i(e,t,s);if(l=Ee,l!==null&&(a=js(l,s),a!==0&&a!==o.retryLane))throw o.retryLane=a,fl(e,a),gt(l,e,a),Oc;return Mu(r)||Bi(),_i(e,t,s)}return Mu(r)?(t.flags|=192,t.child=e.child,null):(e=o.treeContext,je=Mt(r.nextSibling),Ge=t,ae=!0,Un=null,Ot=!1,e!==null&&Nf(t,e),t=Hc(t,a.children),t.flags|=134221824,t)}function Qd(e,t,n){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t),Ir(e.return,t,n)}function Xd(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&ci(n)===null&&(t=e),e=e.sibling}return t}function Ti(e,t,n,l,a,r){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:n,tailMode:a,treeForkCount:r}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=l,o.tail=n,o.tailMode=a,o.treeForkCount=r)}function Pc(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Bc(e,t,n){var l=t.pendingProps,a=l.revealOrder,r=l.tail;l=l.children;var o=Fe.current;if(t.flags&128)return Ka(t,o),null;var s=(o&2)!==0;if(s?(o=o&1|2,t.flags|=128):o&=1,Ka(t,o),a==="backwards"&&e!==null?(Pc(e),Ye(e,t,l,n),Pc(e)):Ye(e,t,l,n),l=ae?qa:0,!s&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Qd(e,n,t);else if(e.tag===19)Qd(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"backwards":n=Xd(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null,Pc(t)),Ti(t,!0,a,null,r,l);break;case"unstable_legacy-backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&ci(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}Ti(t,!0,n,null,r,l);break;case"together":Ti(t,!1,null,null,void 0,l);break;case"independent":t.memoizedState=null;break;default:n=Xd(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),Ti(t,!1,a,n,r,l)}return t.child}function Kd(e,t,n){var l=t.pendingProps;return Pn(t,t.type,l.value),Ye(e,t,l.children,n),t.child}function xn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Kn|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(gl(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(c(153));if(t.child!==null){for(e=t.child,n=bn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=bn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function qc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&ei(e)))}function ub(e,t,n){switch(t.tag){case 3:jr(t,t.stateNode.containerInfo),Pn(t,He,e.memoizedState.cache),ml();break;case 27:case 5:mo(t);break;case 4:jr(t,t.stateNode.containerInfo);break;case 10:Pn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,fc(t),null;break;case 13:var l=t.memoizedState;if(l!==null){if(l.dehydrated!==null)return Gn(t),t.flags|=128,null;l=gl(e,t,n,!1);var a=t.child.childLanes;return l||(n&a)!==0?Vd(e,t,n):(Gn(t),e=xn(e,t,n),e!==null?e.sibling:null)}Gn(t);break;case 19:if(t.flags&128)return Bc(e,t,n);if(a=(e.flags&128)!==0,l=(n&t.childLanes)!==0,l||(gl(e,t,n,!1),l=(n&t.childLanes)!==0),a){if(l)return Bc(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Ka(t,Fe.current),l)break;return null;case 22:return t.lanes=0,qd(e,t,n,t.pendingProps);case 24:Pn(t,He,e.memoizedState.cache)}return xn(e,t,n)}function kd(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Be=!0;else{if(!qc(e,n)&&(t.flags&128)===0)return Be=!1,ub(e,t,n);Be=(e.flags&131072)!==0}else Be=!1,ae&&(t.flags&1048576)!==0&&jf(t,qa,t.index);switch(t.lanes=0,t.tag){case 16:e:{var l=t.pendingProps;if(e=yl(t.elementType),t.type=e,typeof e=="function")Qo(e)?(l=xl(e,l),t.tag=1,t=Gd(null,t,e,l,n)):(t.tag=0,t=Dc(null,t,e,l,n));else{if(e!=null){var a=e.$$typeof;if(a===U){t.tag=11,t=Hd(null,t,e,l,n);break e}else if(a===xe){t.tag=14,t=Pd(null,t,e,l,n);break e}else if(a===Le){t.tag=10,t.type=e,t=Kd(null,t,n);break e}}throw t=de(e)||e,Error(c(306,t,""))}}return t;case 0:return Dc(e,t,t.type,t.pendingProps,n);case 1:return l=t.type,a=xl(l,t.pendingProps),Gd(e,t,l,a,n);case 3:e:{if(jr(t,t.stateNode.containerInfo),e===null)throw Error(c(387));l=t.pendingProps;var r=t.memoizedState;a=r.element,ic(e,t),Xa(t,l,null,n);var o=t.memoizedState;if(l=o.cache,Pn(t,He,l),l!==r.cache&&ec(t,[He],n,!0),Qa(),l=o.element,r.isDehydrated)if(r={element:l,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=Jd(e,t,l,n);break e}else if(l!==a){a=At(Error(c(424)),t),Ya(a),t=Jd(e,t,l,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(je=Mt(e.firstChild),Ge=t,ae=!0,Un=null,Ot=!0,n=qf(t,null,l,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(ml(),l===a){t=xn(e,t,n);break e}Ye(e,t,l,n)}t=t.child}return t;case 26:return Il(e,t),e===null?(n=_h(t.type,null,t.pendingProps,null))?t.memoizedState=n:ae||(t.stateNode=eh(t.type,t.pendingProps,wn.current,t)):t.memoizedState=_h(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return mo(t),e===null&&ae&&(l=t.stateNode=bh(t.type,t.pendingProps,wn.current),Ge=t,Ot=!0,a=je,In(t.type)?(Uu=a,je=Mt(l.firstChild)):je=a),Ye(e,t,t.pendingProps.children,n),Il(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ae&&((a=l=je)&&(l=l0(l,t.type,t.pendingProps,Ot),l!==null?(t.stateNode=l,Ge=t,je=Mt(l.firstChild),Ot=!1,a=!0):a=!1),a||Hn(t)),mo(t),a=t.type,r=t.pendingProps,o=e!==null?e.memoizedProps:null,l=r.children,ju(a,r)?l=null:o!==null&&ju(a,o)&&(t.flags|=32),t.memoizedState!==null&&(a=hc(e,t,$p,null,null,n),ba._currentValue=a),Il(e,t),Ye(e,t,l,n),t.child;case 6:return e===null&&ae&&((e=n=je)&&(n=a0(n,t.pendingProps,Ot),n!==null?(t.stateNode=n,Ge=t,je=null,e=!0):e=!1),e||Hn(t)),null;case 13:return Vd(e,t,n);case 4:return jr(t,t.stateNode.containerInfo),l=t.pendingProps,e===null?t.child=_l(t,null,l,n):Ye(e,t,l,n),t.child;case 11:return Hd(e,t,t.type,t.pendingProps,n);case 7:return l=t.pendingProps,Il(e,t),Ye(e,t,l,n),t.child;case 8:return Ye(e,t,t.pendingProps.children,n),t.child;case 12:return Ye(e,t,t.pendingProps.children,n),t.child;case 10:return Kd(e,t,n);case 9:return a=t.type._context,l=t.pendingProps.children,pl(t),a=Ke(a),l=l(a),t.flags|=1,Ye(e,t,l,n),t.child;case 14:return Pd(e,t,t.type,t.pendingProps,n);case 15:return Bd(e,t,t.type,t.pendingProps,n);case 19:return Bc(e,t,n);case 31:return ob(e,t,n);case 22:return qd(e,t,n,t.pendingProps);case 24:return pl(t),l=Ke(He),e===null?(a=lc(),a===null&&(a=Ee,r=tc(),a.pooledCache=r,r.refCount++,r!==null&&(a.pooledCacheLanes|=n),a=r),t.memoizedState={parent:l,cache:a},rc(t),Pn(t,He,a)):((e.lanes&n)!==0&&(ic(e,t),Xa(t,null,null,n),Qa()),a=e.memoizedState,r=t.memoizedState,a.parent!==l?(a={parent:l,cache:l},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Pn(t,He,l)):(l=r.cache,Pn(t,He,l),l!==a.cache&&ec(t,[He],n,!0))),Ye(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=t.pendingProps,l.name!=null&&l.name!=="auto"?t.flags|=e===null?18882560:18874368:ae&&Fr(t),e!==null&&e.memoizedProps.name!==l.name?t.flags|=4194816:Il(e,t),Ye(e,t,l.children,n),t.child;case 29:throw t.pendingProps}throw Error(c(156,t.tag))}function En(e){e.flags|=4}function Yc(e,t,n,l,a){var r;if((r=(e.mode&32)!==0)&&(r=n===null?Ch(t,l):Ch(t,l)&&(l.src!==n.src||l.srcSet!==n.srcSet)),r){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(zm())e.flags|=8192;else throw Sl=ai,ac}else e.flags&=-16777217}function Fd(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Rh(t))if(zm())e.flags|=8192;else throw Sl=ai,ac}function xi(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Es():536870912,e.lanes|=t,aa|=t)}function er(e,t){if(!ae)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,l=null;n!==null;)n.alternate!==null&&(l=n),n=n.sibling;l===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Ne(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,l=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,l|=a.subtreeFlags&1206910976,l|=a.flags&1206910976,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,l|=a.subtreeFlags,l|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=l,e.childLanes=n,t}function sb(e,t,n){var l=t.pendingProps;switch(ko(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ne(t),null;case 1:return Ne(t),null;case 3:return n=t.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),Sn(He),wl(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Vl(t)?En(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,$o())),Ne(t),null;case 26:var a=t.type,r=t.memoizedState;return e===null?(En(t),r!==null?(Ne(t),Fd(t,r)):(Ne(t),Yc(t,a,null,l,n))):r?r!==e.memoizedState?(En(t),Ne(t),Fd(t,r)):(Ne(t),t.flags&=-16777217):(e=e.memoizedProps,e!==l&&En(t),Ne(t),Yc(t,a,e,l,n)),null;case 27:if(Nr(t),n=wn.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&En(t);else{if(!l){if(t.stateNode===null)throw Error(c(166));return Ne(t),t.subtreeFlags&=-33554433,null}e=Kt.current,Vl(t)?Af(t):(e=bh(a,l,n),t.stateNode=e,En(t))}return Ne(t),t.subtreeFlags&=-33554433,null;case 5:if(Nr(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&En(t);else{if(!l){if(t.stateNode===null)throw Error(c(166));return Ne(t),t.subtreeFlags&=-33554433,null}if(r=Kt.current,Vl(t))Af(t);else{var o=fr(wn.current);switch(r){case 1:r=o.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:r=o.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":r=o.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":r=o.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":r=o.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof l.is=="string"?o.createElement("select",{is:l.is}):o.createElement("select"),l.multiple?r.multiple=!0:l.size&&(r.size=l.size);break;default:r=typeof l.is=="string"?o.createElement(a,{is:l.is}):o.createElement(a)}}r[Xe]=t,r[st]=l;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)r.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break e;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}t.stateNode=r;e:switch(Ie(r,a,l),a){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&En(t)}}return Ne(t),t.subtreeFlags&=-33554433,Yc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==l&&En(t);else{if(typeof l!="string"&&t.stateNode===null)throw Error(c(166));if(e=wn.current,Vl(t)){if(e=t.stateNode,n=t.memoizedProps,l=null,a=Ge,a!==null)switch(a.tag){case 27:case 5:l=a.memoizedProps}e[Xe]=t,e=!!(e.nodeValue===n||l!==null&&l.suppressHydrationWarning===!0||km(e.nodeValue,n)),e||Hn(t,!0)}else e=fr(e).createTextNode(l),e[Xe]=t,t.stateNode=e}return Ne(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(l=Vl(t),n!==null){if(e===null){if(!l)throw Error(c(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(557));e[Xe]=t}else ml(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ne(t),e=!1}else n=$o(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(_t(t),t):(_t(t),null);if((t.flags&128)!==0)throw Error(c(558))}return Ne(t),null;case 13:if(l=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Vl(t),l!==null&&l.dehydrated!==null){if(e===null){if(!a)throw Error(c(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(c(317));a[Xe]=t}else ml(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ne(t),a=!1}else a=$o(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(_t(t),t):(_t(t),null)}return _t(t),(t.flags&128)!==0?(t.lanes=n,t):(n=l!==null,e=e!==null&&e.memoizedState!==null,n&&(l=t.child,a=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(a=l.alternate.memoizedState.cachePool.pool),r=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(r=l.memoizedState.cachePool.pool),r!==a&&(l.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),xi(t,t.updateQueue),Ne(t),null);case 4:return wl(),e===null&&Tu(t.stateNode.containerInfo),t.flags|=67108864,Ne(t),null;case 10:return Sn(t.type),Ne(t),null;case 19:if(dc(t),l=t.memoizedState,l===null)return Ne(t),null;if(a=(t.flags&128)!==0,r=l.rendering,r===null)if(a)er(l,!1);else{if(Me!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(r=ci(e),r!==null){for(t.flags|=128,er(l,!1),e=r.updateQueue,t.updateQueue=e,xi(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Ef(n,e),n=n.sibling;return Ka(t,Fe.current&1|2),ae&&vn(t,l.treeForkCount),t.child}e=e.sibling}l.tail!==null&&pt()>Li&&(t.flags|=128,a=!0,er(l,!1),t.lanes=4194304)}else{if(!a)if(e=ci(r),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,xi(t,e),er(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!r.alternate&&!ae)return Ne(t),null}else 2*pt()-l.renderingStartTime>Li&&n!==536870912&&(t.flags|=128,a=!0,er(l,!1),t.lanes=4194304);l.isBackwards?(r.sibling=t.child,t.child=r):(e=l.last,e!==null?e.sibling=r:t.child=r,l.last=r)}if(l.tail!==null){e=l.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=pt(),e.sibling=null,r=Fe.current,r=a?r&1|2:r&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!n||ae?Ka(t,r):(n=r,Re(ke,t),Re(Fe,n),lt===null&&(lt=t)),ae&&vn(t,l.treeForkCount),e}return Ne(t),null;case 22:case 23:return _t(t),sc(),l=t.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(t.flags|=8192):l&&(t.flags|=8192),l?(n&536870912)!==0&&(t.flags&128)===0&&(Ne(t),t.subtreeFlags&6&&(t.flags|=8192)):Ne(t),n=t.updateQueue,n!==null&&xi(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==n&&(t.flags|=2048),e!==null&&Qe(vl),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Sn(He),Ne(t),null;case 25:return null;case 30:return t.flags|=33554432,Ne(t),null}throw Error(c(156,t.tag))}function fb(e,t){switch(ko(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Sn(He),wl(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Nr(t),null;case 31:if(t.memoizedState!==null){if(_t(t),t.alternate===null)throw Error(c(340));ml()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(_t(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(c(340));ml()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return dc(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return wl(),null;case 10:return Sn(t.type),null;case 22:case 23:return _t(t),sc(),e!==null&&Qe(vl),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Sn(He),null;case 25:return null;default:return null}}function $d(e,t){switch(ko(t),t.tag){case 3:Sn(He),wl();break;case 26:case 27:case 5:Nr(t);break;case 4:wl();break;case 31:t.memoizedState!==null&&_t(t);break;case 13:_t(t);break;case 19:dc(t);break;case 10:Sn(t.type);break;case 22:case 23:_t(t),sc(),e!==null&&Qe(vl);break;case 24:Sn(He)}}function tr(e,t){try{var n=t.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var a=l.next;n=a;do{if((n.tag&e)===e){l=void 0;var r=n.create,o=n.inst;l=r(),o.destroy=l}n=n.next}while(n!==a)}}catch(s){Se(t,t.return,s)}}function Vn(e,t,n){try{var l=t.updateQueue,a=l!==null?l.lastEffect:null;if(a!==null){var r=a.next;l=r;do{if((l.tag&e)===e){var o=l.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,a=t;var g=n,T=s;try{T()}catch(C){Se(a,g,C)}}}l=l.next}while(l!==r)}}catch(C){Se(t,t.return,C)}}function Id(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Zf(t,n)}catch(l){Se(e,e.return,l)}}}function em(e,t,n){n.props=xl(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(l){Se(e,t,l)}}function It(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var a=e.stateNode,r=gn(e.memoizedProps,a);(a.ref===null||a.ref.name!==r)&&(a.ref=oh(r)),l=a.ref;break;case 7:if(e.stateNode===null){var o=new Rt(e);p(e.child,!1,t0,o,void 0,void 0),e.stateNode=o}l=e.stateNode;break;default:l=e.stateNode}typeof n=="function"?e.refCleanup=n(l):n.current=l}}catch(s){Se(e,t,s)}}function $e(e,t){var n=e.ref,l=e.refCleanup;if(n!==null)if(typeof l=="function")try{l()}catch(a){Se(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){Se(e,t,a)}else n.current=null}function Ei(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)mh(e.stateNode,t[n])}function tm(e){for(var t=e.return;t!==null&&(Wc(t)&&mh(e.stateNode,t.stateNode),!Zc(t));)t=t.return}function nr(e){for(var t=e.return;t!==null&&(Wc(t)&&n0(e.stateNode,t.stateNode),!Zc(t));)t=t.return}function Zc(e){return e.tag===5||e.tag===3||e.tag===27}function Wc(e){return e&&e.tag===7&&e.stateNode!==null}function Gc(e){var t=e.type,n=e.memoizedProps,l=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&l.focus();break e;case"img":n.src?l.src=n.src:n.srcSet&&(l.srcset=n.srcSet)}}catch(a){Se(e,e.return,a)}}function Jc(e,t,n){try{var l=e.stateNode;Hb(l,e.type,n,t),l[st]=t}catch(a){Se(e,e.return,a)}}function nm(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&In(e.type)||e.tag===4}function Vc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||nm(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&In(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Qc(e,t,n,l){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(a,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(a),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=kt)),Ei(e,l),me=!0;else if(a!==4&&(a===27&&(Ei(e,l),l=null,In(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Qc(e,t,n,l),e=e.sibling;e!==null;)Qc(e,t,n,l),e=e.sibling}function Ci(e,t,n,l){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?n.insertBefore(a,t):n.appendChild(a),Ei(e,l),me=!0;else if(a!==4&&(a===27&&(Ei(e,l),l=null,In(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Ci(e,t,n,l),e=e.sibling;e!==null;)Ci(e,t,n,l),e=e.sibling}function lm(e){var t=e.stateNode,n=e.memoizedProps;try{for(var l=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);Ie(t,l,n),t[Xe]=e,t[st]=n}catch(r){Se(e,e.return,r)}}var Ri=!1,Tt=null;function am(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Ri=!0)}var en=null;function rm(){var e=en;return en=null,e}var dt=0;function ea(e,t,n,l,a){return dt=0,im(e.child,t,n,l,a)}function im(e,t,n,l,a){for(var r=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(l!==null){var s=wu(o);l.push(s),s.view&&(r=!0)}else r||wu(o).view&&(r=!0);Ri=!0,rh(o,dt===0?t:t+"_"+dt,n),dt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||im(e.child,t,n,l,a)&&(r=!0));e=e.sibling}return r}function tn(e,t){for(;e!==null;)e.tag===5?ih(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||tn(e.child,t)),e=e.sibling}function ji(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(ji(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(c(544));var n=t.name;t=pn(t.default,t.share),t!=="none"&&(ea(e,n,t,null,!1)||tn(e.child,!1))}e=e.sibling}}function Xc(e,t){if(e.tag===30){var n=e.stateNode,l=e.memoizedProps,a=gn(l,n),r=pn(l.default,n.paired?l.share:l.enter);r!=="none"?ea(e,a,r,null,!1)?(ji(e),n.paired||t||ca(e,l.onEnter)):tn(e.child,!1):ji(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Xc(e,t),e=e.sibling;else ji(e)}function Kc(e){if(Tt!==null&&Tt.size!==0){var t=Tt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,l=n.name;if(l!=null&&l!=="auto"){var a=t.get(l);if(a!==void 0){var r=pn(n.default,n.share);if(r!=="none"&&(ea(e,l,r,null,!1)?(r=e.stateNode,a.paired=r,r.paired=a,ca(e,n.onShare)):tn(e.child,!1)),t.delete(l),t.size===0)break}}}Kc(e)}e=e.sibling}}}function kc(e){if(e.tag===30){var t=e.memoizedProps,n=gn(t,e.stateNode),l=Tt!==null?Tt.get(n):void 0,a=pn(t.default,l!==void 0?t.share:t.exit);a!=="none"&&(ea(e,n,a,null,!1)?l!==void 0?(a=e.stateNode,l.paired=a,a.paired=l,Tt.delete(n),ca(e,t.onShare)):ca(e,t.onExit):tn(e.child,!1)),Tt!==null&&Kc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)kc(e),e=e.sibling;else Tt!==null&&Kc(e)}function om(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=gn(t,e.stateNode);t=pn(t.default,t.update),e.flags&=-5,t!=="none"&&ea(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&om(e);e=e.sibling}}function Fc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,tn(e.child,!1))}Fc(e)}e=e.sibling}}function Ni(e){if(e.tag===30)e.stateNode.paired=null,tn(e.child,!1),Fc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ni(e),e=e.sibling;else Fc(e)}function cm(e){for(e=e.child;e!==null;)e.tag===30?tn(e.child,!1):(e.subtreeFlags&33554432)!==0&&cm(e),e=e.sibling}function $c(e,t,n,l,a,r,o){for(var s=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(r!==null&&dt<r.length){var T=r[dt],C=wu(g);(T.view||C.view)&&(s=!0);var z;if(z=(e.flags&4)===0)if(C.clip)z=!0;else{z=T.rect;var S=C.rect;z=z.y!==S.y||z.x!==S.x||z.height!==S.height||z.width!==S.width}z&&(e.flags|=4),C.abs?C=!T.abs:(T=T.rect,C=C.rect,C=T.height!==C.height||T.width!==C.width),C&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&rh(g,dt===0?n:n+"_"+dt,a),s&&(e.flags&4)!==0||(en===null&&(en=[]),en.push(g,dt===0?l:l+"_"+dt,t.memoizedProps)),dt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:$c(e,t.child,n,l,a,r,o)&&(s=!0));t=t.sibling}return s}function um(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,l=e.stateNode,a=gn(n,l),r=pn(n.default,n.update),o;o=e.memoizedState,e.memoizedState=null,l=e;var s=e.child;dt=0,a=$c(l,s,a,a,r,o,!1),(e.flags&4)!==0&&a&&ca(e,n.onUpdate)}else(e.subtreeFlags&33554432)!==0&&um(e);e=e.sibling}}var Je=!1,be=!1,nn=!1,Ic=!1,sm=typeof WeakSet=="function"?WeakSet:Set,Ve=null,ln=!1,lr=!1,Ai=!1,eu=!1;function db(e,t,n){if(e=e.containerInfo,Cu=va,e=hf(e),qo(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var a=l.getSelection&&l.getSelection();if(a&&a.rangeCount!==0){l=a.anchorNode;var r=a.anchorOffset,o=a.focusNode;a=a.focusOffset;try{l.nodeType,o.nodeType}catch{l=null;break e}var s=0,g=-1,T=-1,C=0,z=0,S=e,E=null;t:for(;;){for(var H;S!==l||r!==0&&S.nodeType!==3||(g=s+r),S!==o||a!==0&&S.nodeType!==3||(T=s+a),S.nodeType===3&&(s+=S.nodeValue.length),(H=S.firstChild)!==null;)E=S,S=H;for(;;){if(S===e)break t;if(E===l&&++C===r&&(g=s),E===o&&++z===a&&(T=s),(H=S.nextSibling)!==null)break;S=E,E=S.parentNode}S=H}l=g===-1||T===-1?null:{start:g,end:T}}else l=null}l=l||{start:0,end:0}}else l=null;for(Ru={focusedElem:e,selectionRange:l},va=!1,n=(n&335544064)===n,Ve=t,t=n?9270:1024;Ve!==null;){if(e=Ve,n&&(l=e.deletions,l!==null))for(r=0;r<l.length;r++)n&&kc(l[r]);if(e.alternate===null&&(e.flags&2)!==0)n&&am(e),wi(n);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&n&&kc(l),wi(n);continue}else if(l!==null&&l.memoizedState!==null){n&&am(e),wi(n);continue}}l=e.child,(e.subtreeFlags&t)!==0&&l!==null?(l.return=e,Ve=l):(n&&om(e),wi(n))}}Tt=null}function wi(e){for(;Ve!==null;){var t=Ve,n=e,l=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((a&1024)!==0&&l!==null){n=void 0,a=l.memoizedProps,l=l.memoizedState;var r=t.stateNode;try{var o=xl(t.type,a);n=r.getSnapshotBeforeUpdate(o,l),r.__reactInternalSnapshotBeforeUpdate=n}catch(s){Se(t,t.return,s)}}break;case 3:if((a&1024)!==0){if(l=t.stateNode.containerInfo,n=l.nodeType,n===9)Du(l);else if(n===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":Du(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&l!==null&&(n=gn(l.memoizedProps,l.stateNode),a=t.memoizedProps,a=pn(a.default,a.update),a!=="none"&&ea(l,n,a,l.memoizedState=[],!0));break;default:if((a&1024)!==0)throw Error(c(163))}if(l=t.sibling,l!==null){l.return=t.return,Ve=l;break}Ve=t.return}}function fm(e,t,n){var l=n.flags;switch(n.tag){case 0:case 11:case 15:an(e,n),l&4&&tr(5,n);break;case 1:if(an(e,n),l&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(o){Se(n,n.return,o)}else{var a=xl(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(o){Se(n,n.return,o)}}l&64&&Id(n),l&512&&It(n,n.return);break;case 3:if(an(e,n),l&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Zf(e,t)}catch(o){Se(n,n.return,o)}}break;case 27:t===null&&l&4&&lm(n);case 26:case 5:an(e,n),t===null&&l&4&&Gc(n),l&512&&It(n,n.return);break;case 12:an(e,n);break;case 31:an(e,n),l&4&&gm(e,n);break;case 13:an(e,n),l&4&&pm(e,n),l&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Eb.bind(null,n),r0(e,n))));break;case 22:if(l=n.memoizedState!==null||Je,!l){var r=t!==null&&t.memoizedState!==null||be;t=Je,a=be,Je=l,(be=r)&&!a?(l=2,(n.subtreeFlags&8772)!==0&&(l|=1),Wt(e,n,l)):an(e,n),Je=t,be=a}break;case 30:an(e,n),l&512&&It(n,n.return);break;case 7:l&512&&It(n,n.return);default:an(e,n)}}function tu(e,t){for(e=e.child;e!==null;)dm(e,t),e=e.sibling}function dm(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var l=n.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var a=e.stateNode,r=e.memoizedProps.style,o=r!=null&&r.hasOwnProperty("display")?r.display:null;a.style.display=o==null||typeof o=="boolean"?"":(""+o).trim()}}catch(g){Se(e,e.return,g)}nu(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,me=!0}catch(g){Se(e,e.return,g)}break;case 18:try{var s=e.stateNode;t?ah(s,!0):ah(e.stateNode,!1)}catch(g){Se(e,e.return,g)}break;case 22:case 23:e.memoizedState===null&&tu(e,t);break;default:tu(e,t)}}function nu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,l=t;switch(n.tag){case 4:dm(n,l);break e;case 22:n.memoizedState===null&&nu(n,l);break e;default:nu(n,l)}}e=e.sibling}}function mm(e){var t=e.alternate;t!==null&&(e.alternate=null,mm(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Lr(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var we=null,mt=!1;function Yt(e,t,n){for(n=n.child;n!==null;)hm(e,t,n),n=n.sibling}function hm(e,t,n){if(bt&&typeof bt.onCommitFiberUnmount=="function")try{bt.onCommitFiberUnmount(Ra,n)}catch{}switch(n.tag){case 26:be||$e(n,t),Yt(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!be&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:be||$e(n,t),nr(n);var l=we,a=mt;In(n.type)&&(we=n.stateNode,mt=!1),Yt(e,t,n),vh(n.stateNode,n.type,n.memoizedProps),we=l,mt=a;break;case 5:be||$e(n,t),nr(n);case 6:if(n.tag===6&&nr(n),l=we,a=mt,we=null,Yt(e,t,n),we=l,mt=a,we!==null)if(mt)try{(we.nodeType===9?we.body:we.nodeName==="HTML"?we.ownerDocument.body:we).removeChild(n.stateNode),me=!0}catch(r){Se(n,t,r)}else try{we.removeChild(n.stateNode),me=!0}catch(r){Se(n,t,r)}break;case 18:we!==null&&(mt?(e=we,lh(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),ya(e)):lh(we,n.stateNode));break;case 4:l=we,a=mt,we=n.stateNode.containerInfo,mt=!0,Yt(e,t,n),we=l,mt=a;break;case 0:case 11:case 14:case 15:Vn(2,n,t),be||Vn(4,n,t),Yt(e,t,n);break;case 1:be||($e(n,t),l=n.stateNode,typeof l.componentWillUnmount=="function"&&em(n,t,l)),Yt(e,t,n);break;case 21:Yt(e,t,n);break;case 22:be=(l=be)||n.memoizedState!==null,Yt(e,t,n),be=l;break;case 30:$e(n,t),Yt(e,t,n);break;case 7:be||$e(n,t),Yt(e,t,n);break;default:Yt(e,t,n)}}function gm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ya(e)}catch(n){Se(t,t.return,n)}}}function pm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ya(e)}catch(n){Se(t,t.return,n)}}function mb(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new sm),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new sm),t;default:throw Error(c(435,e.tag))}}function zi(e,t){var n=mb(e);t.forEach(function(l){if(!n.has(l)){n.add(l);var a=Cb.bind(null,e,l);l.then(a,a)}})}function ot(e,t,n){var l=t.deletions;if(l!==null)for(var a=0;a<l.length;a++){var r=l[a],o=e,s=t,g=s;e:for(;g!==null;){switch(g.tag){case 27:if(In(g.type)){we=g.stateNode,mt=!1;break e}break;case 5:we=g.stateNode,mt=!1;break e;case 3:case 4:we=g.stateNode.containerInfo,mt=!0;break e}g=g.return}if(we===null)throw Error(c(160));hm(o,s,r),we=null,mt=!1,o=r.alternate,o!==null&&(o.return=null),r.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)bm(t,e,n),t=t.sibling}var Zt=null;function bm(e,t,n){var l=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var r=0;r<l.length;r++){var o=l[r];o.ref.impl=o.nextImpl}ot(t,e,n),ct(e),a&4&&(Vn(3,e,e.return),tr(3,e),Vn(5,e,e.return));break;case 1:ot(t,e,n),ct(e),a&512&&(be||l===null||$e(l,l.return)),a&64&&Je&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(r=Zt,ot(t,e,n),ct(e),a&512&&(be||l===null||$e(l,l.return)),a&4)if(a=l!==null?l.memoizedState:null,n=e.memoizedState,l===null)if(n===null)if(e.stateNode===null)if(Je)e.stateNode=eh(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=r.ownerDocument||r;t:switch(t){case"title":l=a.getElementsByTagName("title")[0],(!l||l[Aa]||l[Xe]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=a.createElement(t),a.head.insertBefore(l,a.querySelector("head > title"))),Ie(l,t,n),l[Xe]=e,We(l),t=l;break e;case"link":if(r=Eh("link","href",a).get(t+(n.href||""))){for(o=0;o<r.length;o++)if(l=r[o],l.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&l.getAttribute("rel")===(n.rel==null?null:n.rel)&&l.getAttribute("title")===(n.title==null?null:n.title)&&l.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(o,1);break t}}l=a.createElement(t),Ie(l,t,n),a.head.appendChild(l);break;case"meta":if(r=Eh("meta","content",a).get(t+(n.content||""))){for(o=0;o<r.length;o++)if(l=r[o],l.getAttribute("content")===(n.content==null?null:""+n.content)&&l.getAttribute("name")===(n.name==null?null:n.name)&&l.getAttribute("property")===(n.property==null?null:n.property)&&l.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&l.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(o,1);break t}}l=a.createElement(t),Ie(l,t,n),a.head.appendChild(l);break;default:throw Error(c(468,t))}l[Xe]=e,We(l),t=l}e.stateNode=t}else Je||qu(r,e.type,e.stateNode);else e.stateNode=xh(r,n,e.memoizedProps);else a!==n?(a===null?(t=l.stateNode,t===null||be||t.parentNode.removeChild(t)):a.count--,n===null?Je||qu(r,e.type,e.stateNode):xh(r,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Jc(e,e.memoizedProps,l.memoizedProps);break;case 27:ot(t,e,n),ct(e),a&512&&(be||l===null||$e(l,l.return)),l!==null&&a&4&&Jc(e,e.memoizedProps,l.memoizedProps);break;case 5:if(r=nn,nn=!1,ot(t,e,n),nn=r,ct(e),a&512&&(be||l===null||$e(l,l.return)),e.flags&32){t=e.stateNode;try{Ul(t,""),me=!0}catch(C){Se(e,e.return,C)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Jc(e,t,l!==null?l.memoizedProps:t)),a&1024&&(Ic=!0);break;case 6:if(ot(t,e,n),ct(e),a&4){if(e.stateNode===null)throw Error(c(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,me=!0}catch(C){Se(e,e.return,C)}}break;case 3:if(me=!1,Vi=null,r=Zt,Zt=dr(t.containerInfo),ot(t,e,n),Zt=r,ct(e),a&4&&l!==null&&l.memoizedState.isDehydrated)try{ya(t.containerInfo)}catch(C){Se(e,e.return,C)}Ic&&(Ic=!1,vm(e)),me=!1;break;case 4:a=nn,nn=Je,l=Hs(),r=Zt,Zt=dr(e.stateNode.containerInfo),ot(t,e,n),ct(e),Zt=r,me&&lr&&(Ai=!0),me=l,nn=a;break;case 12:ot(t,e,n),ct(e);break;case 31:ot(t,e,n),ct(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,zi(e,t)));break;case 13:ot(t,e,n),ct(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Mi=pt()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,zi(e,t)));break;case 22:r=e.memoizedState!==null,o=l!==null&&l.memoizedState!==null;var s=Je,g=be,T=nn;Je=s||r,nn=T||r,be=g||o,ot(t,e,n),be=g,nn=T,Je=s,ct(e),a&8192&&(t=e.stateNode,t._visibility=r?t._visibility&-2:t._visibility|1,!r||l===null||o||Je||be||(t=o||be,n=Je,l=be,Je=r||Je,be=t,Qn(e,2),Je=n,be=l),!r&&nn||tu(e,r)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,zi(e,n))));break;case 19:ot(t,e,n),ct(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,zi(e,t)));break;case 30:a&512&&(be||l===null||$e(l,l.return)),a=Hs(),r=lr,o=(n&335544064)===n,s=e.memoizedProps,lr=o&&pn(s.default,s.update)!=="none",ot(t,e,n),ct(e),o&&l!==null&&me&&(e.flags|=4),lr=r,me=a;break;case 21:break;case 7:a&512&&(be||l===null||$e(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:ot(t,e,n),ct(e)}}function ct(e){var t=e.flags;if(t&2){try{for(var n,l=e.return;l!==null;){if(nm(l)){n=l;break}l=l.return}l=null;for(var a=e.return;a!==null;){if(Wc(a)){var r=a.stateNode;l===null?l=[r]:l.push(r)}if(Zc(a))break;a=a.return}var o=l;if(n==null)throw Error(c(160));switch(n.tag){case 27:var s=n.stateNode,g=Vc(e);Ci(e,g,s,o);break;case 5:var T=n.stateNode;n.flags&32&&(Ul(T,""),n.flags&=-33);var C=Vc(e);Ci(e,C,T,o);break;case 3:case 4:var z=n.stateNode.containerInfo,S=Vc(e);Qc(e,S,z,o);break;default:throw Error(c(161))}}catch(E){Se(e,e.return,E)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function vm(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;vm(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,va=!0,t.reset(),va=!1),e=e.sibling}}function ta(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)ym(t,e),t=t.sibling;else um(t)}function ym(e,t){var n=e.alternate;if(n===null)Xc(e,!1);else switch(e.tag){case 3:if(eu=ln=!1,rm(),ta(t,e),!ln&&!Ai){if(e=en,e!==null)for(var l=0;l<e.length;l+=3){n=e[l];var a=e[l+1];ih(n,e[l+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),eu=!0}en=null;break;case 5:ta(t,e);break;case 4:l=ln,ln=!1,ta(t,e),ln&&(Ai=!0),ln=l;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Xc(e,!1):ta(t,e));break;case 30:l=ln,a=rm(),ln=!1,ta(t,e),ln&&(e.flags|=4);var r=e.memoizedProps,o=e.stateNode;t=gn(r,o),o=gn(n.memoizedProps,o);var s=pn(r.default,r.update);s==="none"?t=!1:(r=n.memoizedState,n.memoizedState=null,n=e.child,dt=0,t=$c(e,n,t,o,s,r,!0),dt!==(r===null?0:r.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(ca(e,e.memoizedProps.onUpdate),en=a):a!==null&&(a.push.apply(a,en),en=a),ln=(e.flags&32)!==0?!0:l;break;default:ta(t,e)}}function an(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)fm(e,t.alternate,t),t=t.sibling}function Qn(e,t){for(e=e.child;e!==null;){var n=e,l=t;switch(n.tag){case 0:case 11:case 14:case 15:Vn(4,n,n.return),Qn(n,l);break;case 1:$e(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&em(n,n.return,a),Qn(n,l);break;case 27:(l&2)!==0&&vh(n.stateNode,n.type,n.memoizedProps);case 5:$e(n,n.return),n.tag!==5&&n.tag!==27||nr(n),Qn(n,l);break;case 6:nr(n);break;case 26:$e(n,n.return),a=n.stateNode,n.memoizedState!==null||a===null||be||a.parentNode.removeChild(a),Qn(n,l);break;case 22:n.memoizedState===null&&Qn(n,l);break;case 30:$e(n,n.return),Qn(n,l);break;case 7:$e(n,n.return);default:Qn(n,l)}e=e.sibling}}function Wt(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var l=t.alternate,a=e,r=t,o=r.flags,s=(n&1)!==0;switch(r.tag){case 0:case 11:case 15:Wt(a,r,n),tr(4,r);break;case 1:if(Wt(a,r,n),l=r,a=l.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(C){Se(l,l.return,C)}if(l=r,a=l.updateQueue,a!==null){var g=l.stateNode;try{var T=a.shared.hiddenCallbacks;if(T!==null)for(a.shared.hiddenCallbacks=null,a=0;a<T.length;a++)Yf(T[a],g)}catch(C){Se(l,l.return,C)}}s&&o&64&&Id(r),It(r,r.return);break;case 27:(n&2)!==0&&lm(r);case 5:r.tag!==5&&r.tag!==27||tm(r),Wt(a,r,n),s&&l===null&&o&4&&Gc(r),It(r,r.return);break;case 6:tm(r);break;case 26:g=r.stateNode,r.memoizedState!==null||g===null||Je||qu(dr(g.ownerDocument),r.type,g),Wt(a,r,n),s&&l===null&&o&4&&Gc(r),It(r,r.return);break;case 12:Wt(a,r,n);break;case 31:Wt(a,r,n),s&&o&4&&gm(a,r);break;case 13:Wt(a,r,n),s&&o&4&&pm(a,r);break;case 22:r.memoizedState===null&&Wt(a,r,n),It(r,r.return);break;case 30:Wt(a,r,n),It(r,r.return);break;case 7:It(r,r.return);default:Wt(a,r,n)}t=t.sibling}}function lu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Za(n))}function au(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Za(e))}function Dt(e,t,n,l){var a=(n&335544064)===n;if(t.subtreeFlags&(a?10262:10256))for(t=t.child;t!==null;)Sm(e,t,n,l),t=t.sibling;else a&&cm(t)}function Sm(e,t,n,l){var a=(n&335544064)===n;a&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Ni(t);var r=t.flags;switch(t.tag){case 0:case 11:case 15:Dt(e,t,n,l),r&2048&&tr(9,t);break;case 1:Dt(e,t,n,l);break;case 3:Dt(e,t,n,l),a&&eu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),r&2048&&(r=null,t.alternate!==null&&(r=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==r&&(t.refCount++,r!=null&&Za(r)));break;case 12:if(r&2048){Dt(e,t,n,l),r=t.stateNode;try{var o=t.memoizedProps,s=o.id,g=o.onPostCommit;typeof g=="function"&&g(s,t.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(T){Se(t,t.return,T)}}else Dt(e,t,n,l);break;case 31:Dt(e,t,n,l);break;case 13:Dt(e,t,n,l);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState!==null?(a&&s!==null&&s.memoizedState===null&&Ni(s),o._visibility&2?Dt(e,t,n,l):ar(e,t)):(a&&s!==null&&s.memoizedState!==null&&Ni(t),o._visibility&2?Dt(e,t,n,l):(o._visibility|=2,na(e,t,n,l,(t.subtreeFlags&10256)!==0||!1))),r&2048&&lu(s,t);break;case 24:Dt(e,t,n,l),r&2048&&au(t.alternate,t);break;case 30:a&&(r=t.alternate,r!==null&&(tn(r.child,!0),tn(t.child,!0))),Dt(e,t,n,l);break;default:Dt(e,t,n,l)}}function na(e,t,n,l,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var r=e,o=t,s=n,g=l,T=o.flags;switch(o.tag){case 0:case 11:case 15:na(r,o,s,g,a),tr(8,o);break;case 23:break;case 22:var C=o.stateNode;o.memoizedState!==null?C._visibility&2?na(r,o,s,g,a):ar(r,o):(C._visibility|=2,na(r,o,s,g,a)),a&&T&2048&&lu(o.alternate,o);break;case 24:na(r,o,s,g,a),a&&T&2048&&au(o.alternate,o);break;default:na(r,o,s,g,a)}t=t.sibling}}function ar(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,l=t,a=l.flags;switch(l.tag){case 22:ar(n,l),a&2048&&lu(l.alternate,l);break;case 24:ar(n,l),a&2048&&au(l.alternate,l);break;default:ar(n,l)}t=t.sibling}}var El=8192;function Cl(e,t,n){if(e.subtreeFlags&El)for(e=e.child;e!==null;)_m(e,t,n),e=e.sibling}function _m(e,t,n){switch(e.tag){case 26:Cl(e,t,n),e.flags&El&&(e.memoizedState!==null?y0(n,Zt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Nh(n,e)));break;case 5:Cl(e,t,n),e.flags&El&&(e=e.stateNode,(t&335544128)===t&&Nh(n,e));break;case 3:case 4:var l=Zt;Zt=dr(e.stateNode.containerInfo),Cl(e,t,n),Zt=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=El,El=16777216,Cl(e,t,n),El=l):Cl(e,t,n));break;case 30:if((e.flags&El)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var a=e.stateNode;a.paired=null,Tt===null&&(Tt=new Map),Tt.set(l,a)}Cl(e,t,n);break;default:Cl(e,t,n)}}function Tm(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function rr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var l=t[n];Ve=l,Em(l,e)}Tm(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)xm(e),e=e.sibling}function xm(e){switch(e.tag){case 0:case 11:case 15:rr(e),e.flags&2048&&Vn(9,e,e.return);break;case 3:rr(e);break;case 12:rr(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Oi(e)):rr(e);break;default:rr(e)}}function Oi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var l=t[n];Ve=l,Em(l,e)}Tm(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Vn(8,t,t.return),Oi(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Oi(t));break;default:Oi(t)}e=e.sibling}}function Em(e,t){for(;Ve!==null;){var n=Ve;switch(n.tag){case 0:case 11:case 15:Vn(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var l=n.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Za(n.memoizedState.cache)}if(l=n.child,l!==null)l.return=n,Ve=l;else e:for(n=e;Ve!==null;){l=Ve;var a=l.sibling,r=l.return;if(mm(l),l===n){Ve=null;break e}if(a!==null){a.return=r,Ve=a;break e}Ve=r}}}var hb={getCacheForType:function(e){var t=Ke(He),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ke(He).controller.signal}},gb=typeof WeakMap=="function"?WeakMap:Map,ge=0,Ee=null,ie=null,ce=0,ye=0,xt=null,Xn=!1,la=!1,ru=!1,Cn=0,Me=0,Kn=0,Rl=0,Di=0,Et=0,aa=0,ir=null,ht=null,iu=!1,Mi=0,Cm=0,Li=1/0,Ui=null,kn=null,Oe=0,Gt=null,jl=null,rn=0,ou=0,cu=null,Rm=null,ra=null,ia=null,oa=null,or=0,Hi=null;function Ct(){return(ge&2)!==0&&ce!==0?ce&-ce:W.T!==null?vu():Ns()}function jm(){if(Et===0)if((ce&536870912)===0||ae){var e=zr;zr<<=1,(zr&3932160)===0&&(zr=262144),Et=e}else Et=536870912;return e=ke.current,e!==null&&(e.flags|=32),Et}function ca(e,t){if(t!=null){var n=e.stateNode,l=n.ref;l===null&&(l=n.ref=oh(gn(e.memoizedProps,n))),ia===null&&(ia=[]),ia.push(t.bind(null,l))}}function gt(e,t,n){(e===Ee&&(ye===2||ye===9)||e.cancelPendingCommit!==null)&&(ua(e,0),Fn(e,ce,Et,!1)),Na(e,n),((ge&2)===0||e!==Ee)&&(e===Ee&&((ge&2)===0&&(Rl|=n),Me===4&&Fn(e,ce,Et,!1)),on(e))}function Nm(e,t,n){if((ge&6)!==0)throw Error(c(327));var l=!n&&(t&127)===0&&(t&e.expiredLanes)===0||ja(e,t),a=l?vb(e,t):su(e,t,!0),r=l;do{if(a===0){la&&!l&&Fn(e,t,0,!1);break}else{if(n=e.current.alternate,r&&!pb(n)){a=su(e,t,!1),r=!1;continue}if(a===2){if(r=t,e.errorRecoveryDisabledLanes&r)var o=0;else o=e.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){t=o;e:{var s=e;a=ir;var g=s.current.memoizedState.isDehydrated;if(g&&(ua(s,o).flags|=256),o=su(s,o,!1),o!==2&&o!==6){if(ru&&!g){s.errorRecoveryDisabledLanes|=r,Rl|=r,a=4;break e}r=ht,ht=a,r!==null&&(ht===null?ht=r:ht.push.apply(ht,r))}a=o}if(r=!1,a!==2)continue}}if(a===1){ua(e,0),Fn(e,t,0,!0);break}e:{switch(l=e,r=a,r){case 0:case 1:throw Error(c(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Fn(l,t,Et,!Xn);break e;case 2:ht=null;break;case 3:case 5:break;default:throw Error(c(329))}if((t&62914560)===t&&(a=Mi+300-pt(),10<a)){if(Fn(l,t,Et,!Xn),Dr(l,0,!0)!==0)break e;rn=t,l.timeoutHandle=Au(Am.bind(null,l,n,ht,Ui,iu,t,Et,Rl,aa,Xn,r,"Throttled",-0,0),a);break e}Am(l,n,ht,Ui,iu,t,Et,Rl,aa,Xn,r,null,-0,0)}}break}while(!0);on(e)}function Am(e,t,n,l,a,r,o,s,g,T,C,z,S,E){e.timeoutHandle=-1;var H=t.subtreeFlags,Z=(r&335544064)===r;if(z=null,(Z||H&8192||(H&16785408)===16785408)&&(z={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:kt},Tt=null,_m(t,r,z),Z&&(H=z,Z=e.containerInfo,Z=(Z.nodeType===9?Z:Z.ownerDocument).__reactViewTransition,Z!=null&&(H.count++,H.waitingForViewTransition=!0,H=gr.bind(H),Z.finished.then(H,H))),H=(r&62914560)===r?Mi-pt():(r&4194048)===r?Cm-pt():0,H=S0(z,H),H!==null)){rn=r,e.cancelPendingCommit=H(Hm.bind(null,e,t,r,n,l,a,o,s,g,T,C,z,null,S,E)),Fn(e,r,o,!T);return}Hm(e,t,r,n,l,a,o,s,g,T,C,z)}function pb(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var l=0;l<n.length;l++){var a=n[l],r=a.getSnapshot;a=a.value;try{if(!St(r(),a))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Fn(e,t,n,l){t=xs(e,t),t&=~Di,t&=~Rl,e.suspendedLanes|=t,e.pingedLanes&=~t,l&&(e.warmLanes|=t),l=e.expirationTimes;for(var a=t;0<a;){var r=31-vt(a),o=1<<r;l[r]=-1,a&=~o}n!==0&&Cs(e,n,t)}function Pi(){return(ge&6)===0?(cr(0),!1):!0}function uu(){if(ie!==null){if(ye===0)var e=ie.return;else e=ie,yn=hl=null,bc(e),Kl=null,Ja=0,e=ie;for(;e!==null;)$d(e.alternate,e),e=e.return;ie=null}}function ua(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,qb(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),rn=0,uu(),Ee=e,ie=n=bn(e.current,null),ce=t,ye=0,xt=null,Xn=!1,la=ja(e,t),ru=!1,aa=Et=Di=Rl=Kn=Me=0,ht=ir=null,iu=!1,Cn=xs(e,t),Vr(),n}function wm(e,t){te=null,W.H=bi,t===Xl||t===li?(t=Hf(),ye=3):t===ac?(t=Hf(),ye=4):ye=t===Oc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,xt=t,ie===null&&(Me=1,vi(e,At(t,e.current)))}function zm(){var e=ke.current;return e===null?!0:(ce&4194048)===ce?lt===null:(ce&62914560)===ce||(ce&536870912)!==0?e===lt:!1}function Om(){var e=W.H;return W.H=bi,e===null?bi:e}function Dm(){var e=W.A;return W.A=hb,e}function Bi(){Me=4,Xn||(ce&4194048)!==ce&&ke.current!==null||(la=!0),(Kn&134217727)===0&&(Rl&134217727)===0||Ee===null||Fn(Ee,ce,Et,!1)}function su(e,t,n){var l=ge;ge|=2;var a=Om(),r=Dm();(Ee!==e||ce!==t)&&(Ui=null,ua(e,t)),t=!1;var o=Me;e:do try{if(ye!==0&&ie!==null){var s=ie,g=xt;switch(ye){case 8:uu(),o=6;break e;case 3:case 2:case 9:case 6:ke.current===null&&(t=!0);var T=ye;if(ye=0,xt=null,sa(e,s,g,T),n&&la){o=0;break e}break;default:T=ye,ye=0,xt=null,sa(e,s,g,T)}}bb(),o=Me;break}catch(C){wm(e,C)}while(!0);return t&&e.shellSuspendCounter++,yn=hl=null,ge=l,W.H=a,W.A=r,ie===null&&(Ee=null,ce=0,Vr()),o}function bb(){for(;ie!==null;)Mm(ie)}function vb(e,t){var n=ge;ge|=2;var l=Om(),a=Dm();Ee!==e||ce!==t?(Ui=null,Li=pt()+500,ua(e,t)):la=ja(e,t);e:do try{if(ye!==0&&ie!==null){t=ie;var r=xt;t:switch(ye){case 1:ye=0,xt=null,sa(e,t,r,1);break;case 2:case 9:if(Lf(r)){ye=0,xt=null,Lm(t);break}t=function(){ye!==2&&ye!==9||Ee!==e||(ye=7),on(e)},r.then(t,t);break e;case 3:ye=7;break e;case 4:ye=5;break e;case 7:Lf(r)?(ye=0,xt=null,Lm(t)):(ye=0,xt=null,sa(e,t,r,7));break;case 5:var o=null;switch(ie.tag){case 26:o=ie.memoizedState;case 5:case 27:var s=ie;if(o?Rh(o):s.stateNode.complete){ye=0,xt=null;var g=s.sibling;if(g!==null)ie=g;else{var T=s.return;T!==null?(ie=T,qi(T)):ie=null}break t}}ye=0,xt=null,sa(e,t,r,5);break;case 6:ye=0,xt=null,sa(e,t,r,6);break;case 8:uu(),Me=6;break e;default:throw Error(c(462))}}yb();break}catch(C){wm(e,C)}while(!0);return yn=hl=null,W.H=l,W.A=a,ge=n,ie!==null?0:(Ee=null,ce=0,Vr(),Me)}function yb(){for(;ie!==null&&!Ug();)Mm(ie)}function Mm(e){var t=kd(e.alternate,e,Cn);e.memoizedProps=e.pendingProps,t===null?qi(e):ie=t}function Lm(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Wd(n,t,t.pendingProps,t.type,void 0,ce);break;case 11:t=Wd(n,t,t.pendingProps,t.type.render,t.ref,ce);break;case 5:bc(t);var l=t;l===Ge&&(ae?($r(l),l.tag===5&&l.stateNode!=null&&(je=l.stateNode)):($r(l),ae=!0));default:$d(n,t),t=ie=Ef(t,Cn),t=kd(n,t,Cn)}e.memoizedProps=e.pendingProps,t===null?qi(e):ie=t}function sa(e,t,n,l){yn=hl=null,bc(t),Kl=null,Ja=0;var a=t.return;try{if(ib(e,a,t,n,ce)){Me=1,vi(e,At(n,e.current)),ie=null;return}}catch(r){if(a!==null)throw ie=a,r;Me=1,vi(e,At(n,e.current)),ie=null;return}t.flags&32768?(ae||l===1?e=!0:la||(ce&536870912)!==0?e=!1:(Xn=e=!0,(l===2||l===9||l===3||l===6)&&(l=ke.current,l!==null&&l.tag===13&&(l.flags|=16384))),Um(t,e)):qi(t)}function qi(e){var t=e;do{if((t.flags&32768)!==0){Um(t,Xn);return}e=t.return;var n=sb(t.alternate,t,Cn);if(n!==null){ie=n;return}if(t=t.sibling,t!==null){ie=t;return}ie=t=e}while(t!==null);Me===0&&(Me=5)}function Um(e,t){do{var n=fb(e.alternate,e);if(n!==null){n.flags&=32767,ie=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){ie=e;return}ie=e=n}while(e!==null);Me=6,ie=null}function Hm(e,t,n,l,a,r,o,s,g,T,C,z){e.cancelPendingCommit=null;do Yi();while(Oe!==0);if((ge&6)!==0)throw Error(c(327));if(t!==null){if(t===e.current)throw Error(c(177));e===Ee&&(ie=Ee=null,ce=0),jl=t,Gt=e,rn=n,cu=a,Rm=l,Sb(e,t,n,o,s,g,z)}}function Sb(e,t,n,l,a,r,o){var s=t.lanes|t.childLanes;if(ou=s,s|=Jo,Vg(e,n,s,l,a,r),ia=null,(n&335544064)===n?(oa=Xp(e),l=10262):(oa=null,l=10256),(t.subtreeFlags&l)!==0||(t.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,Rb(Ar,function(){return hu(),null})):(e.callbackNode=null,e.callbackPriority=0),Ri=!1,l=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||l){l=W.T,W.T=null,a=I.p,I.p=2,r=ge,ge|=4;try{db(e,t,n)}finally{ge=r,I.p=a,W.T=l}}Oe=1,Ri?ra=Vb(o,e.containerInfo,oa,fu,du,Tb,mu,hu,_b):(fu(),du(),mu())}function _b(e){if(Oe!==0){var t=Gt.onRecoverableError;t(e,{componentStack:null})}}function Tb(){Oe===3&&(Oe=0,ym(jl,Gt),Oe=4)}function fu(){if(Oe===1){Oe=0;var e=Gt,t=jl,n=rn,l=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||l){l=W.T,W.T=null;var a=I.p;I.p=2;var r=ge;ge|=4;try{lr=Ai=!1,bm(t,e,n),n=Ru;var o=hf(e.containerInfo),s=n.focusedElem,g=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&mf(s.ownerDocument.documentElement,s)){if(g!==null&&qo(s)){var T=g.start,C=g.end;if(C===void 0&&(C=T),"selectionStart"in s)s.selectionStart=T,s.selectionEnd=Math.min(C,s.value.length);else{var z=s.ownerDocument||document,S=z&&z.defaultView||window;if(S.getSelection){var E=S.getSelection(),H=s.textContent.length,Z=Math.min(g.start,H),ne=g.end===void 0?Z:Math.min(g.end,H);!E.extend&&Z>ne&&(o=ne,ne=Z,Z=o);var _=df(s,Z),b=df(s,ne);if(_&&b&&(E.rangeCount!==1||E.anchorNode!==_.node||E.anchorOffset!==_.offset||E.focusNode!==b.node||E.focusOffset!==b.offset)){var x=z.createRange();x.setStart(_.node,_.offset),E.removeAllRanges(),Z>ne?(E.addRange(x),E.extend(b.node,b.offset)):(x.setEnd(b.node,b.offset),E.addRange(x))}}}}for(z=[],E=s;E=E.parentNode;)E.nodeType===1&&z.push({element:E,left:E.scrollLeft,top:E.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<z.length;s++){var w=z[s];w.element.scrollLeft=w.left,w.element.scrollTop=w.top}}va=!!Cu,Ru=Cu=null}finally{ge=r,I.p=a,W.T=l}}e.current=t,Oe=2}}function du(){if(Oe===2){Oe=0;var e=Gt,t=jl,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=W.T,W.T=null;var l=I.p;I.p=2;var a=ge;ge|=4;try{fm(e,t.alternate,t)}finally{ge=a,I.p=l,W.T=n}}Oe=3}}function mu(){if(Oe===4||Oe===3){Oe=0;var e=ra;ra=null,Hg();var t=Gt,n=jl,l=rn,a=Rm,r=(l&335544064)===l?10262:10256;if((n.subtreeFlags&r)!==0||(n.flags&r)!==0?Oe=5:(Oe=0,jl=Gt=null,Pm(t,t.pendingLanes)),r=t.pendingLanes,r===0&&(kn=null),To(l),n=n.stateNode,bt&&typeof bt.onCommitFiberRoot=="function")try{bt.onCommitFiberRoot(Ra,n,void 0,(n.current.flags&128)===128)}catch{}if(a!==null){n=W.T,r=I.p,I.p=2,W.T=null;try{for(var o=t.onRecoverableError,s=0;s<a.length;s++){var g=a[s];o(g.value,{componentStack:g.stack})}}finally{W.T=n,I.p=r}}if(a=ia,o=oa,oa=null,a!==null&&(ia=null,o===null&&(o=[]),e!==null))for(g=0;g<a.length;g++)n=(0,a[g])(o),n!==void 0&&e.finished.finally(n);(rn&3)!==0&&Yi(),on(t),r=t.pendingLanes,(l&261930)!==0&&(r&42)!==0?t===Hi?or++:(or=0,Hi=t):(or=0,Hi=null),cr(0)}}function Pm(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Za(t)))}function Yi(){return ra!==null&&(ra.skipTransition(),ra=null),fu(),du(),mu(),hu()}function hu(){if(Oe!==5)return!1;var e=Gt,t=ou;ou=0;var n=To(rn),l=W.T,a=I.p;try{I.p=32>n?32:n,W.T=null,n=cu,cu=null;var r=Gt,o=rn;if(Oe=0,jl=Gt=null,rn=0,(ge&6)!==0)throw Error(c(331));var s=ge;if(ge|=4,xm(r.current),Sm(r,r.current,o,n),ge=s,cr(0,!1),bt&&typeof bt.onPostCommitFiberRoot=="function")try{bt.onPostCommitFiberRoot(Ra,r)}catch{}return!0}finally{I.p=a,W.T=l,Pm(e,t)}}function Bm(e,t,n){t=At(n,t),t=zc(e.stateNode,t,2),e=Zn(e,t,2),e!==null&&(Na(e,2),on(e))}function Se(e,t,n){if(e.tag===3)Bm(e,e,n);else for(;t!==null;){if(t.tag===3){Bm(t,e,n);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(kn===null||!kn.has(l))){e=At(n,e),n=Ld(2),l=Zn(t,n,2),l!==null&&(Ud(n,l,t,e),Na(l,2),on(l));break}}t=t.return}}function gu(e,t,n){var l=e.pingCache;if(l===null){l=e.pingCache=new gb;var a=new Set;l.set(t,a)}else a=l.get(t),a===void 0&&(a=new Set,l.set(t,a));a.has(n)||(ru=!0,a.add(n),e=xb.bind(null,e,t,n),t.then(e,e))}function xb(e,t,n){var l=e.pingCache;l!==null&&l.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ee===e&&(ce&n)===n&&((Me===4||Me===3&&(ce&62914560)===ce&&300>pt()-Mi)&&(ge&2)===0?ua(e,0):Di|=n,aa===ce&&(aa=0)),on(e)}function qm(e,t){t===0&&(t=Es()),e=fl(e,t),e!==null&&(Na(e,t),on(e))}function Eb(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),qm(e,n)}function Cb(e,t){var n=0;switch(e.tag){case 31:case 13:var l=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(c(314))}l!==null&&l.delete(t),qm(e,n)}function Rb(e,t){return vo(e,t)}var fa=null,da=null,pu=!1,Zi=!1,bu=!1,$n=0;function on(e){e!==da&&e.next===null&&(da===null?fa=da=e:da=da.next=e),Zi=!0,pu||(pu=!0,Nb())}function cr(e,t){if(!bu&&Zi){bu=!0;do for(var n=!1,l=fa;l!==null;){if(e!==0){var a=l.pendingLanes;if(a===0)var r=0;else{var o=l.suspendedLanes,s=l.pingedLanes;r=(1<<31-vt(42|e)+1)-1,r&=a&~(o&~s),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(n=!0,Gm(l,r))}else r=ce,r=Dr(l,l===Ee?r:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(r&3)===0||ja(l,r)||(n=!0,Gm(l,r));l=l.next}while(n);bu=!1}}function jb(){Ym()}function Ym(){Zi=pu=!1;var e=0;$n!==0&&Bb()&&(e=$n);for(var t=pt(),n=null,l=fa;l!==null;){var a=l.next,r=Zm(l,t);r===0?(l.next=null,n===null?fa=a:n.next=a,a===null&&(da=n)):(n=l,(e!==0||(r&3)!==0)&&(Zi=!0)),l=a}Oe!==0&&Oe!==5||cr(e),$n!==0&&($n=0)}function Zm(e,t){for(var n=e.suspendedLanes,l=e.pingedLanes,a=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var o=31-vt(r),s=1<<o,g=a[o];g===-1?((s&n)===0||(s&l)!==0)&&(a[o]=Jg(s,t)):g<=t&&(e.expiredLanes|=s),r&=~s}if(t=Ee,n=ce,n=Dr(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,n===0||e===t&&(ye===2||ye===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&yo(l),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||ja(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(l!==null&&yo(l),To(n)){case 2:case 8:n=_s;break;case 32:n=Ar;break;case 268435456:n=Ts;break;default:n=Ar}return l=Wm.bind(null,e),n=vo(n,l),e.callbackPriority=t,e.callbackNode=n,t}return l!==null&&l!==null&&yo(l),e.callbackPriority=2,e.callbackNode=null,2}function Wm(e,t){if(Oe!==0&&Oe!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Yi()&&e.callbackNode!==n)return null;var l=ce;return l=Dr(e,e===Ee?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(Nm(e,l,t),Zm(e,pt()),e.callbackNode!=null&&e.callbackNode===n?Wm.bind(null,e):null)}function Gm(e,t){if(Yi())return null;Nm(e,t,!0)}function Nb(){Yb(function(){(ge&6)!==0?vo(Ss,jb):Ym()})}function vu(){if($n===0){var e=bl;e===0&&(e=wr,wr<<=1,(wr&261888)===0&&(wr=256)),$n=e}return $n}function Jm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Pr(e)}function Ab(e,t,n,l,a){if(t==="submit"&&n&&n.stateNode===a){var r=Jm((a[st]||null).action),o=l.submitter;o&&(t=(t=o[st]||null)?Jm(t.formAction):o.getAttribute("formAction"),t!==null&&(r=t,o=null));var s=new Zr("action","action",null,l,a);e.push({event:s,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if($n!==0){var g=new FormData(a,o);Rc(n,{pending:!0,data:g,method:a.method,action:r},null,g)}}else typeof r=="function"&&(s.preventDefault(),g=new FormData(a,o),Rc(n,{pending:!0,data:g,method:a.method,action:r},r,g))},currentTarget:a}]})}}for(var yu=0;yu<Go.length;yu++){var Su=Go[yu],wb=Su.toLowerCase(),zb=Su[0].toUpperCase()+Su.slice(1);qt(wb,"on"+zb)}qt(bf,"onAnimationEnd"),qt(vf,"onAnimationIteration"),qt(yf,"onAnimationStart"),qt("dblclick","onDoubleClick"),qt("focusin","onFocus"),qt("focusout","onBlur"),qt(qp,"onTransitionRun"),qt(Yp,"onTransitionStart"),qt(Zp,"onTransitionCancel"),qt(Sf,"onTransitionEnd"),Ml("onMouseEnter",["mouseout","mouseover"]),Ml("onMouseLeave",["mouseout","mouseover"]),Ml("onPointerEnter",["pointerout","pointerover"]),Ml("onPointerLeave",["pointerout","pointerover"]),cl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),cl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),cl("onBeforeInput",["compositionend","keypress","textInput","paste"]),cl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),cl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),cl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ur="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ob=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ur));function Vm(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var l=e[n],a=l.event;l=l.listeners;e:{var r=void 0;if(t)for(var o=l.length-1;0<=o;o--){var s=l[o],g=s.instance,T=s.currentTarget;if(s=s.listener,g!==r&&a.isPropagationStopped())break e;r=s,a.currentTarget=T;try{r(a)}catch(C){Jr(C)}a.currentTarget=null,r=g}else for(o=0;o<l.length;o++){if(s=l[o],g=s.instance,T=s.currentTarget,s=s.listener,g!==r&&a.isPropagationStopped())break e;r=s,a.currentTarget=T;try{r(a)}catch(C){Jr(C)}a.currentTarget=null,r=g}}}}function oe(e,t){var n=t[ws];n===void 0&&(n=t[ws]=new Set);var l=e+"__bubble";n.has(l)||(Qm(t,e,2,!1),n.add(l))}function _u(e,t,n){var l=0;t&&(l|=4),Qm(n,e,l,t)}var Wi="_reactListening"+Math.random().toString(36).slice(2);function Tu(e){if(!e[Wi]){e[Wi]=!0,Ds.forEach(function(n){n!=="selectionchange"&&(Ob.has(n)||_u(n,!1,e),_u(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Wi]||(t[Wi]=!0,_u("selectionchange",!1,t))}}function Qm(e,t,n,l){switch(Uh(t)){case 2:var a=E0;break;case 8:a=C0;break;default:a=Zu}n=a.bind(null,t,n,e),a=void 0,!wo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),l?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function xu(e,t,n,l,a){var r=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var o=l.tag;if(o===3||o===4){var s=l.stateNode.containerInfo;if(s===a)break;if(o===4)for(o=l.return;o!==null;){var g=o.tag;if((g===3||g===4)&&o.stateNode.containerInfo===a)return;o=o.return}for(;s!==null;){if(o=ol(s),o===null)return;if(g=o.tag,g===5||g===6||g===26||g===27){l=r=o;continue e}s=s.parentNode}}l=l.return}Vs(function(){var T=r,C=No(n),z=[];e:{var S=_f.get(e);if(S!==void 0){var E=Zr,H=e;switch(e){case"keypress":if(qr(n)===0)break e;case"keydown":case"keyup":E=pp;break;case"focusin":H="focus",E=Mo;break;case"focusout":H="blur",E=Mo;break;case"beforeblur":case"afterblur":E=Mo;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":E=Ks;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":E=ap;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":E=_p;break;case bf:case vf:case yf:E=op;break;case Sf:E=xp;break;case"scroll":case"scrollend":E=np;break;case"wheel":E=Cp;break;case"copy":case"cut":case"paste":E=up;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":E=Fs;break;case"submit":E=yp;break;case"toggle":case"beforetoggle":E=jp}var Z=(t&4)!==0,ne=!Z&&(e==="scroll"||e==="scrollend"),_=Z?S!==null?S+"Capture":null:S;Z=[];for(var b=T,x;b!==null;){var w=b;if(x=w.stateNode,w=w.tag,w!==5&&w!==26&&w!==27||x===null||_===null||(w=za(b,_),w!=null&&Z.push(sr(b,w,x))),ne)break;b=b.return}0<Z.length&&(S=new E(S,H,null,n,C),z.push({event:S,listeners:Z}))}}if((t&7)===0){e:{if(E=e==="mouseover"||e==="pointerover",S=e==="mouseout"||e==="pointerout",E&&n!==jo&&(H=n.relatedTarget||n.fromElement)&&(ol(H)||H[zl]))break e;(S||E)&&(H=C.window===C?C:(E=C.ownerDocument)?E.defaultView||E.parentWindow:window,S?(E=n.relatedTarget||n.toElement,S=T,E=E?ol(E):null,E!==null&&(ne=h(E),Z=E.tag,E!==ne||Z!==5&&Z!==27&&Z!==6)&&(E=null)):(S=null,E=T),S!==E&&(Z=Ks,w="onMouseLeave",_="onMouseEnter",b="mouse",(e==="pointerout"||e==="pointerover")&&(Z=Fs,w="onPointerLeave",_="onPointerEnter",b="pointer"),ne=S==null?H:wa(S),x=E==null?H:wa(E),H=new Z(w,b+"leave",S,n,C),H.target=ne,H.relatedTarget=x,w=null,ol(C)===T&&(Z=new Z(_,b+"enter",E,n,C),Z.target=x,Z.relatedTarget=ne,w=Z),ne=w,Z=S&&E?Ae(S,E,Db):null,S!==null&&Xm(z,H,S,Z,!1),E!==null&&ne!==null&&Xm(z,ne,E,Z,!0)))}e:{if(S=T?wa(T):window,E=S.nodeName&&S.nodeName.toLowerCase(),E==="select"||E==="input"&&S.type==="file")var B=rf;else if(lf(S))if(of)B=Hp;else{B=Lp;var ue=Mp}else E=S.nodeName,!E||E.toLowerCase()!=="input"||S.type!=="checkbox"&&S.type!=="radio"?T&&Ro(T.elementType)&&(B=rf):B=Up;if(B&&(B=B(e,T))){af(z,B,n,C);break e}ue&&ue(e,S,T)}switch(ue=T?wa(T):window,e){case"focusin":(lf(ue)||ue.contentEditable==="true")&&(ql=ue,Yo=T,Ba=null);break;case"focusout":Ba=Yo=ql=null;break;case"mousedown":Zo=!0;break;case"contextmenu":case"mouseup":case"dragend":Zo=!1,gf(z,n,C);break;case"selectionchange":if(Bp)break;case"keydown":case"keyup":gf(z,n,C)}var G;if(Uo)e:{switch(e){case"compositionstart":var X="onCompositionStart";break e;case"compositionend":X="onCompositionEnd";break e;case"compositionupdate":X="onCompositionUpdate";break e}X=void 0}else Bl?tf(e,n)&&(X="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(X="onCompositionStart");X&&($s&&n.locale!=="ko"&&(Bl||X!=="onCompositionStart"?X==="onCompositionEnd"&&Bl&&(G=Qs()):(Dn=C,zo="value"in Dn?Dn.value:Dn.textContent,Bl=!0)),ue=Gi(T,X),0<ue.length&&(X=new ks(X,e,null,n,C),z.push({event:X,listeners:ue}),G?X.data=G:(G=nf(n),G!==null&&(X.data=G)))),(G=Ap?wp(e,n):zp(e,n))&&(X=Gi(T,"onBeforeInput"),0<X.length&&(ue=new ks("onBeforeInput","beforeinput",null,n,C),z.push({event:ue,listeners:X}),ue.data=G)),Ab(z,e,T,n,C)}Vm(z,t)})}function sr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Gi(e,t){for(var n=t+"Capture",l=[];e!==null;){var a=e,r=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||r===null||(a=za(e,n),a!=null&&l.unshift(sr(e,a,r)),a=za(e,t),a!=null&&l.push(sr(e,a,r))),e.tag===3)return l;e=e.return}return[]}function Db(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xm(e,t,n,l,a){for(var r=t._reactName,o=[];n!==null&&n!==l;){var s=n,g=s.alternate,T=s.stateNode;if(s=s.tag,g!==null&&g===l)break;s!==5&&s!==26&&s!==27||T===null||(g=T,a?(T=za(n,r),T!=null&&o.unshift(sr(n,T,g))):a||(T=za(n,r),T!=null&&o.push(sr(n,T,g)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Mb=/\r\n?/g,Lb=/\u0000|\uFFFD/g;function Km(e){return(typeof e=="string"?e:""+e).replace(Mb,`
`).replace(Lb,"")}function km(e,t){return t=Km(t),Km(e)===t}function _e(e,t,n,l,a,r){switch(n){case"children":if(typeof l=="string")t==="body"||t==="textarea"&&l===""||Ul(e,l);else if(typeof l=="number"||typeof l=="bigint")t!=="body"&&Ul(e,""+l);else return;break;case"className":Hr(e,"class",l);break;case"tabIndex":Hr(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Hr(e,n,l);break;case"style":Gs(e,l,r);return;case"data":if(t!=="object"){Hr(e,"data",l);break}case"src":case"href":if(l===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(n);break}l=Pr(l),e.setAttribute(n,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(n==="formAction"?(t!=="input"&&_e(e,t,"name",a.name,a,null),_e(e,t,"formEncType",a.formEncType,a,null),_e(e,t,"formMethod",a.formMethod,a,null),_e(e,t,"formTarget",a.formTarget,a,null)):(_e(e,t,"encType",a.encType,a,null),_e(e,t,"method",a.method,a,null),_e(e,t,"target",a.target,a,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(n);break}l=Pr(l),e.setAttribute(n,l);break;case"onClick":l!=null&&(e.onclick=kt);return;case"onScroll":l!=null&&oe("scroll",e);return;case"onScrollEnd":l!=null&&oe("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(c(61));if(n=l.__html,n!=null){if(a.children!=null)throw Error(c(60));(r!=null?r.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}n=Pr(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,l):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":l===!0?e.setAttribute(n,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,l):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(n,l):e.removeAttribute(n);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(n):e.setAttribute(n,l);break;case"popover":oe("beforetoggle",e),oe("toggle",e),Ur(e,"popover",l);break;case"xlinkActuate":mn(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":mn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":mn(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":mn(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":mn(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":mn(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":mn(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":mn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":mn(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Ur(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=ep.get(n)||n,Ur(e,n,l);else return}me=!0}function Eu(e,t,n,l,a,r){switch(n){case"style":Gs(e,l,r);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(c(61));if(n=l.__html,n!=null){if(a.children!=null)throw Error(c(60));(r!=null?r.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"children":if(typeof l=="string")Ul(e,l);else if(typeof l=="number"||typeof l=="bigint")Ul(e,""+l);else return;break;case"onScroll":l!=null&&oe("scroll",e);return;case"onScrollEnd":l!=null&&oe("scrollend",e);return;case"onClick":l!=null&&(e.onclick=kt);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ms.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),r=n.slice(2,a?n.length-7:void 0),t=e[st]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(r,t,a),typeof l=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(r,l,a);break e}me=!0,n in e?e[n]=l:l===!0?e.setAttribute(n,""):Ur(e,n,l)}return}me=!0}function Ie(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":oe("error",e),oe("load",e);var l=!1,a=!1,r;for(r in n)if(n.hasOwnProperty(r)){var o=n[r];if(o!=null)switch(r){case"src":l=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:_e(e,t,r,o,n,null)}}a&&_e(e,t,"srcSet",n.srcSet,n,null),l&&_e(e,t,"src",n.src,n,null);return;case"input":oe("invalid",e);var s=r=o=a=null,g=null,T=null;for(l in n)if(n.hasOwnProperty(l)){var C=n[l];if(C!=null)switch(l){case"name":a=C;break;case"type":o=C;break;case"checked":g=C;break;case"defaultChecked":T=C;break;case"value":r=C;break;case"defaultValue":s=C;break;case"children":case"dangerouslySetInnerHTML":if(C!=null)throw Error(c(137,t));break;default:_e(e,t,l,C,n,null)}}qs(e,r,s,g,T,o,a,!1);return;case"select":oe("invalid",e),l=o=r=null;for(a in n)if(n.hasOwnProperty(a)&&(s=n[a],s!=null))switch(a){case"value":r=s;break;case"defaultValue":o=s;break;case"multiple":l=s;default:_e(e,t,a,s,n,null)}t=r,n=o,e.multiple=!!l,t!=null?Ll(e,!!l,t,!1):n!=null&&Ll(e,!!l,n,!0);return;case"textarea":oe("invalid",e),r=a=l=null;for(o in n)if(n.hasOwnProperty(o)&&(s=n[o],s!=null))switch(o){case"value":l=s;break;case"defaultValue":a=s;break;case"children":r=s;break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(c(91));break;default:_e(e,t,o,s,n,null)}Zs(e,l,a,r);return;case"option":for(g in n)if(n.hasOwnProperty(g)&&(l=n[g],l!=null))switch(g){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:_e(e,t,g,l,n,null)}return;case"dialog":oe("beforetoggle",e),oe("toggle",e),oe("cancel",e),oe("close",e);break;case"iframe":case"object":oe("load",e);break;case"video":case"audio":for(l=0;l<ur.length;l++)oe(ur[l],e);break;case"image":oe("error",e),oe("load",e);break;case"details":oe("toggle",e);break;case"embed":case"source":case"link":oe("error",e),oe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(T in n)if(n.hasOwnProperty(T)&&(l=n[T],l!=null))switch(T){case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:_e(e,t,T,l,n,null)}return;default:if(Ro(t)){for(C in n)n.hasOwnProperty(C)&&(l=n[C],l!==void 0&&Eu(e,t,C,l,n,void 0));return}}for(s in n)n.hasOwnProperty(s)&&(l=n[s],l!=null&&_e(e,t,s,l,n,null))}var Ub={};function Hb(e,t,n,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,r=null,o=null,s=null,g=null,T=null,C=null;for(E in n){var z=n[E];if(n.hasOwnProperty(E)&&z!=null)switch(E){case"checked":break;case"value":break;case"defaultValue":g=z;default:l.hasOwnProperty(E)||_e(e,t,E,null,l,z)}}for(var S in l){var E=l[S];if(z=n[S],l.hasOwnProperty(S)&&(E!=null||z!=null))switch(S){case"type":E!==z&&(me=!0),r=E;break;case"name":E!==z&&(me=!0),a=E;break;case"checked":E!==z&&(me=!0),T=E;break;case"defaultChecked":E!==z&&(me=!0),C=E;break;case"value":E!==z&&(me=!0),o=E;break;case"defaultValue":E!==z&&(me=!0),s=E;break;case"children":case"dangerouslySetInnerHTML":if(E!=null)throw Error(c(137,t));break;default:E!==z&&_e(e,t,S,E,l,z)}}Eo(e,o,s,g,T,C,r,a);return;case"select":E=o=s=S=null;for(r in n)if(g=n[r],n.hasOwnProperty(r)&&g!=null)switch(r){case"value":break;case"multiple":E=g;default:l.hasOwnProperty(r)||_e(e,t,r,null,l,g)}for(a in l)if(r=l[a],g=n[a],l.hasOwnProperty(a)&&(r!=null||g!=null))switch(a){case"value":r!==g&&(me=!0),S=r;break;case"defaultValue":r!==g&&(me=!0),s=r;break;case"multiple":r!==g&&(me=!0),o=r;default:r!==g&&_e(e,t,a,r,l,g)}t=s,n=o,l=E,S!=null?Ll(e,!!n,S,!1):!!l!=!!n&&(t!=null?Ll(e,!!n,t,!0):Ll(e,!!n,n?[]:"",!1));return;case"textarea":E=S=null;for(s in n)if(a=n[s],n.hasOwnProperty(s)&&a!=null&&!l.hasOwnProperty(s))switch(s){case"value":break;case"children":break;default:_e(e,t,s,null,l,a)}for(o in l)if(a=l[o],r=n[o],l.hasOwnProperty(o)&&(a!=null||r!=null))switch(o){case"value":a!==r&&(me=!0),S=a;break;case"defaultValue":a!==r&&(me=!0),E=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(c(91));break;default:a!==r&&_e(e,t,o,a,l,r)}Ys(e,S,E);return;case"option":for(var H in n)if(S=n[H],n.hasOwnProperty(H)&&S!=null&&!l.hasOwnProperty(H))switch(H){case"selected":e.selected=!1;break;default:_e(e,t,H,null,l,S)}for(g in l)if(S=l[g],E=n[g],l.hasOwnProperty(g)&&S!==E&&(S!=null||E!=null))switch(g){case"selected":S!==E&&(me=!0),e.selected=S&&typeof S!="function"&&typeof S!="symbol";break;default:_e(e,t,g,S,l,E)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Z in n)S=n[Z],n.hasOwnProperty(Z)&&S!=null&&!l.hasOwnProperty(Z)&&_e(e,t,Z,null,l,S);for(T in l)if(S=l[T],E=n[T],l.hasOwnProperty(T)&&S!==E&&(S!=null||E!=null))switch(T){case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(c(137,t));break;default:_e(e,t,T,S,l,E)}return;default:if(Ro(t)){for(var ne in n)S=n[ne],n.hasOwnProperty(ne)&&S!==void 0&&!l.hasOwnProperty(ne)&&Eu(e,t,ne,void 0,l,S);for(C in l)S=l[C],E=n[C],!l.hasOwnProperty(C)||S===E||S===void 0&&E===void 0||Eu(e,t,C,S,l,E);return}}for(var _ in n)S=n[_],n.hasOwnProperty(_)&&S!=null&&!l.hasOwnProperty(_)&&_e(e,t,_,null,l,S);for(z in l)S=l[z],E=n[z],!l.hasOwnProperty(z)||S===E||S==null&&E==null||_e(e,t,z,S,l,E)}function Fm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Pb(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),l=0;l<n.length;l++){var a=n[l],r=a.transferSize,o=a.initiatorType,s=a.duration;if(r&&s&&Fm(o)){for(o=0,s=a.responseEnd,l+=1;l<n.length;l++){var g=n[l],T=g.startTime;if(T>s)break;var C=g.transferSize,z=g.initiatorType;C&&Fm(z)&&(g=g.responseEnd,o+=C*(g<s?1:(s-T)/(g-T)))}if(--l,t+=8*(r+o)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Cu=null,Ru=null;function fr(e){return e.nodeType===9?e:e.ownerDocument}function $m(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Im(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function eh(e,t,n,l){return n=fr(n).createElement(e),n[Xe]=l,n[st]=t,Ie(n,e,t),We(n),n}function ju(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Nu=null;function Bb(){var e=window.event;return e&&e.type==="popstate"?e===Nu?!1:(Nu=e,!0):(Nu=null,!1)}var Au=typeof setTimeout=="function"?setTimeout:void 0,qb=typeof clearTimeout=="function"?clearTimeout:void 0,th=typeof Promise=="function"?Promise:void 0,nh=typeof requestAnimationFrame=="function"?requestAnimationFrame:Au,Yb=typeof queueMicrotask=="function"?queueMicrotask:typeof th<"u"?function(e){return th.resolve(null).then(e).catch(Zb)}:Au;function Zb(e){setTimeout(function(){throw e})}function In(e){return e==="head"}function lh(e,t){var n=t,l=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(l===0){e.removeChild(a),ya(t);return}l--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")l++;else if(n==="html")Hu(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Hu(n);for(var r=n.firstChild;r;){var o=r.nextSibling,s=r.nodeName;r[Aa]||s==="SCRIPT"||s==="STYLE"||s==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=o}}else n==="body"&&Hu(e.ownerDocument.body);n=a}while(n);ya(t)}function ah(e,t){var n=e;e=0;do{var l=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=l}while(n)}function rh(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var l=1;else for(var a=l=0;a<t.length;a++){var r=t[a];0<r.width&&0<r.height&&l++}l===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function ih(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Wb(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function wu(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return Wb(t,n,e)}function Gb(e){return e.documentElement.clientHeight}function Jb(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Vb(e,t,n,l,a,r,o,s,g){var T=t.nodeType===9?t:t.ownerDocument;try{var C=T.startViewTransition({update:function(){var S=T.defaultView,E=S.navigation&&S.navigation.transition,H=T.fonts.status;l();var Z=[];if(H==="loaded"&&(Gb(T),T.fonts.status==="loading"&&Z.push(T.fonts.ready)),H=Z.length,e!==null)for(var ne=e.suspenseyImages,_=0,b=0;b<ne.length;b++){var x=ne[b];if(!x.complete){var w=x.getBoundingClientRect();if(0<w.bottom&&0<w.right&&w.top<S.innerHeight&&w.left<S.innerWidth){if(_+=jh(x),_>Qi){Z.length=H;break}x=new Promise(Jb.bind(x)),Z.push(x)}}}if(0<Z.length)return S=Promise.race([Promise.all(Z),new Promise(function(B){return setTimeout(B,500)})]).then(a,a),(E?Promise.allSettled([E.finished,S]):S).then(r,r);if(a(),E)return E.finished.then(r,r);r()},types:n});T.__reactViewTransition=C;var z=[];return C.ready.then(function(){for(var S=T.documentElement.getAnimations({subtree:!0}),E=0;E<S.length;E++){var H=S[E],Z=H.effect,ne=Z.pseudoElement;if(ne!=null&&ne.startsWith("::view-transition")){z.push(H),H=Z.getKeyframes();for(var _=ne=void 0,b=!0,x=0;x<H.length;x++){var w=H[x],B=w.width;if(ne===void 0)ne=B;else if(ne!==B){b=!1;break}if(B=w.height,_===void 0)_=B;else if(_!==B){b=!1;break}delete w.width,delete w.height,w.transform==="none"&&delete w.transform}b&&ne!==void 0&&_!==void 0&&(Z.setKeyframes(H),b=getComputedStyle(Z.target,Z.pseudoElement),b.width!==ne||b.height!==_)&&(b=H[0],b.width=ne,b.height=_,b=H[H.length-1],b.width=ne,b.height=_,Z.setKeyframes(H))}}o()},function(S){T.__reactViewTransition===C&&(T.__reactViewTransition=null);try{if(typeof S=="object"&&S!==null)switch(S.name){case"InvalidStateError":(S.message==="View transition was skipped because document visibility state is hidden."||S.message==="Skipping view transition because document visibility state has become hidden."||S.message==="Skipping view transition because viewport size changed."||S.message==="Transition was aborted because of invalid state")&&(S=null)}S!==null&&g(S)}finally{l(),a(),o()}}),C.finished.finally(function(){for(var S=0;S<z.length;S++)z[S].cancel();T.__reactViewTransition===C&&(T.__reactViewTransition=null),s()}),C}catch{return l(),a(),o(),null}}function Nl(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Nl.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:$({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Nl.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),l=[],a=0;a<n.length;a++){var r=n[a].effect;r!==null&&r.target===e&&r.pseudoElement===t&&l.push(n[a])}return l},Nl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function oh(e){return{name:e,group:new Nl("group",e),imagePair:new Nl("image-pair",e),old:new Nl("old",e),new:new Nl("new",e)}}function Rt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Rt.prototype.addEventListener=function(e,t,n){var l=null,a=null;if(!(n!=null&&typeof n!="boolean"&&(l=n.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(uh(r,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(s=function(g){o.removeEventListener(e,t,n),typeof t=="function"?t.call(this,g):t.handleEvent(g)}),l!==null&&(a=o.removeEventListener.bind(o,e,t,n),l.addEventListener("abort",a,{once:!0}),a=l.removeEventListener.bind(l,"abort",a)),l=ma(n),r.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:a}),p(this._fragmentFiber.child,!1,Qb,e,s,l)}this._eventListeners=r}};function Qb(e,t,n,l){return L(e).addEventListener(t,n,l),!1}Rt.prototype.removeEventListener=function(e,t,n){var l=this._eventListeners;if(l!==null&&(t=uh(l,e,t,n),t!==-1)){var a=l[t];n=a.attachedListener;var r=a.cleanup;a=ma(a.optionsOrUseCapture),p(this._fragmentFiber.child,!1,Xb,e,n,a),l.splice(t,1),r!==null&&r()}};function Xb(e,t,n,l){return L(e).removeEventListener(t,n,l),!1}function ma(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function ch(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function uh(e,t,n,l){if(e.length===0)return-1;l=ch(l);for(var a=0;a<e.length;a++){var r=e[a];if(r.type===t&&r.listener===n&&ch(r.optionsOrUseCapture)===l)return a}return-1}Rt.prototype.dispatchEvent=function(e){var t=D(this._fragmentFiber);if(t===null)return!0;t=L(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var l=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var a=0;a<n.length;a++){var r=n[a];l.addEventListener(r.type,r.attachedListener,ma(r.optionsOrUseCapture))}if(t.appendChild(l),e=l.dispatchEvent(e),n)for(a=0;a<n.length;a++)r=n[a],l.removeEventListener(r.type,r.attachedListener,ma(r.optionsOrUseCapture));return t.removeChild(l),e}return t.dispatchEvent(e)},Rt.prototype.focus=function(e){p(this._fragmentFiber.child,!0,sh,e,void 0,void 0)};function sh(e,t){return e.tag===6?!1:(e=L(e),i0(e,t))}Rt.prototype.focusLast=function(e){var t=[];p(this._fragmentFiber.child,!0,zu,t,void 0,void 0);for(var n=t.length-1;0<=n&&!sh(t[n],e);n--);};function zu(e,t){return t.push(e),!1}Rt.prototype.blur=function(){var e=D(this._fragmentFiber);e!==null&&(e=L(e),e=fr(e).activeElement,e!==null&&p(this._fragmentFiber.child,!1,Kb,e,void 0,void 0))};function Kb(e,t){return e.tag===6?!1:(e=L(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Rt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),p(this._fragmentFiber.child,!1,kb,e,void 0,void 0)};function kb(e,t){return e.tag===6||(e=L(e),t.observe(e)),!1}Rt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),p(this._fragmentFiber.child,!1,Fb,e,void 0,void 0);for(var n=t=0;n<Jt.length;n++){var l=Jt[n];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):Jt[t++]=l}Jt.length=t}};function Fb(e,t){return e.tag===6||(e=L(e),t.unobserve(e)),!1}var Jt=[],Ou=!1;function $b(e,t,n){Jt.push({fragmentInstance:e,observer:t,instance:n}),Ou||(Ou=!0,o0(function(){Ou=!1;var l=Jt;Jt=[];for(var a=0;a<l.length;a++){var r=l[a];r.observer.unobserve(r.instance)}}))}Rt.prototype.getClientRects=function(){var e=[];return p(this._fragmentFiber.child,!1,Ib,e,void 0,void 0),e};function Ib(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=L(e),t.push.apply(t,e.getClientRects());return!1}Rt.prototype.getRootNode=function(e){var t=D(this._fragmentFiber);return t===null?this:L(t).getRootNode(e)},Rt.prototype.compareDocumentPosition=function(e){var t=D(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];p(this._fragmentFiber.child,!1,zu,n,void 0,void 0);var l=L(t);if(n.length===0){if(n=l,q(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var a=l=n.compareDocumentPosition(e);return n===e?a=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=J(t)[1],n===null?a=Node.DOCUMENT_POSITION_PRECEDING:(e=L(n).compareDocumentPosition(e),a=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),a|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=L(n[0]),a=L(n[n.length-1]);var r=q(this._fragmentFiber)?t.parentElement:l;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=r.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=a.compareDocumentPosition(e),g=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=l&&r&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=l&&t===e||r&&a===e||g||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&t===e||!r&&a===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||e0(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function e0(e,t,n,l,a){var r=ol(a);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!r)e:{for(;r!==null;){if(r.tag===7&&(r===t||r.alternate===t)){n=!0;break e}r=r.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=a.ownerDocument,a===r||a===r.documentElement||a===r.body;e:{for(r=t,t=D(t);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==t&&r.alternate!==t)){r=!0;break e}r=r.return}r=!1}return r}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!r)&&!(t=r===n)&&(t=Ae(n,r,ve),t===null?t=!1:(p(t,!0,le,r,n),r=P,P=null,t=r!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!r)&&!(t=r===l)&&(t=Ae(l,r,ve),t===null?t=!1:(p(t,!0,Ce,r,l),r=P,k=P=null,t=r!==null)),t):!1}function fh(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Rt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(c(566));var t=[];p(this._fragmentFiber.child,!1,zu,t,void 0,void 0);var n=e!==!1;if(t.length===0){var l=J(this._fragmentFiber);if(l=n?l[1]||l[0]||D(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=L(l),fh(e,n);return}if(l=L(l),l.nodeType!==9){if(l.nodeType===11){n="host"in l?l.host:null,n!==null&&n.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=n?t.length-1:0;l!==(n?-1:t.length);){var a=t[l];a.tag===6?(a=L(a),fh(a,n)):L(a).scrollIntoView(e),l+=n?-1:1}};function t0(e,t){return e=L(e),dh(e,t),!1}function dh(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function mh(e,t){var n=t._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var a=n[l];e.addEventListener(a.type,a.attachedListener,ma(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(r){for(var o=0,s=0;s<Jt.length;s++){var g=Jt[s];(g.fragmentInstance!==t||g.observer!==r||g.instance!==e)&&(Jt[o++]=g)}Jt.length=o,r.observe(e)}),dh(e,t))}function n0(e,t){var n=t._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var a=n[l];e.removeEventListener(a.type,a.attachedListener,ma(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(r){typeof r.rootMargin=="string"?$b(t,r,e):r.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Du(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Du(n),Lr(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function l0(e,t,n,l){for(;e.nodeType===1;){var a=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[Aa])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=Mt(e.nextSibling),e===null)break}return null}function a0(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Mt(e.nextSibling),e===null))return null;return e}function hh(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Mt(e.nextSibling),e===null))return null;return e}function Mu(e){return e.data==="$?"||e.data==="$~"}function Lu(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function r0(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var l=function(){t(),n.removeEventListener("DOMContentLoaded",l)};n.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Mt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Uu=null;function gh(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Mt(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function ph(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function i0(e,t){function n(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return l}function o0(e){nh(function(){nh(function(t){return e(t)})})}function bh(e,t,n){switch(t=fr(n),e){case"html":if(e=t.documentElement,!e)throw Error(c(452));return e;case"head":if(e=t.head,!e)throw Error(c(453));return e;case"body":if(e=t.body,!e)throw Error(c(454));return e;default:throw Error(c(451))}}function vh(e,t,n){for(var l in n){var a=n[l];n.hasOwnProperty(l)&&a!=null&&_e(e,t,l,null,Ub,a)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===kt&&(e.onclick=null),Lr(e)}function Hu(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Lr(e)}var Lt=new Map,yh=new Set;function dr(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Rn=I.d;I.d={f:c0,r:u0,D:s0,C:f0,L:d0,m:m0,X:g0,S:h0,M:p0};function c0(){var e=Rn.f(),t=Pi();return e||t}function u0(e){var t=Ol(e);t!==null&&t.tag===5&&t.type==="form"?_d(t):Rn.r(e)}var ha=typeof document>"u"?null:document;function Sh(e,t,n){var l=ha;if(l&&typeof t=="string"&&t){var a=jt(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),yh.has(a)||(yh.add(a),e={rel:e,crossOrigin:n,href:t},l.querySelector(a)===null&&(t=l.createElement("link"),Ie(t,"link",e),We(t),l.head.appendChild(t)))}}function s0(e){Rn.D(e),Sh("dns-prefetch",e,null)}function f0(e,t){Rn.C(e,t),Sh("preconnect",e,t)}function d0(e,t,n){Rn.L(e,t,n);var l=ha;if(l&&e&&t){var a='link[rel="preload"][as="'+jt(t)+'"]';t==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+jt(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+jt(n.imageSizes)+'"]')):a+='[href="'+jt(e)+'"]';var r=a;switch(t){case"style":r=ga(e);break;case"script":r=pa(e)}if(!(Lt.has(r)||(e=$({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Lt.set(r,e),l.querySelector(a)!==null||t==="style"&&l.querySelector(mr(r))||t==="script"&&l.querySelector(hr(r))))){var o=l.createElement("link");Ie(o,"link",e),t==="style"&&(o[Mr]=!0,o.onload=o.onerror=function(){Os(o)}),We(o),l.head.appendChild(o)}}}function m0(e,t){Rn.m(e,t);var n=ha;if(n&&e){var l=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+jt(l)+'"][href="'+jt(e)+'"]',r=a;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=pa(e)}if(!Lt.has(r)&&(e=$({rel:"modulepreload",href:e},t),Lt.set(r,e),n.querySelector(a)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(hr(r)))return}l=n.createElement("link"),Ie(l,"link",e),We(l),n.head.appendChild(l)}}}function h0(e,t,n){Rn.S(e,t,n);var l=ha;if(l&&e){var a=Dl(l).hoistableStyles,r=ga(e);t=t||"default";var o=a.get(r);if(!o){var s={loading:0,preload:null};if(o=l.querySelector(mr(r)))s.loading=5;else{e=$({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Lt.get(r))&&Pu(e,n);var g=o=l.createElement("link");We(g),Ie(g,"link",e),g._p=new Promise(function(T,C){g.onload=T,g.onerror=C}),g.addEventListener("load",function(){s.loading|=1}),g.addEventListener("error",function(){s.loading|=2}),s.loading|=4,Ji(o,t,l)}o={type:"stylesheet",instance:o,count:1,state:s},a.set(r,o)}}}function g0(e,t){Rn.X(e,t);var n=ha;if(n&&e){var l=Dl(n).hoistableScripts,a=pa(e),r=l.get(a);r||(r=n.querySelector(hr(a)),r||(e=$({src:e,async:!0},t),(t=Lt.get(a))&&Bu(e,t),r=n.createElement("script"),We(r),Ie(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},l.set(a,r))}}function p0(e,t){Rn.M(e,t);var n=ha;if(n&&e){var l=Dl(n).hoistableScripts,a=pa(e),r=l.get(a);r||(r=n.querySelector(hr(a)),r||(e=$({src:e,async:!0,type:"module"},t),(t=Lt.get(a))&&Bu(e,t),r=n.createElement("script"),We(r),Ie(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},l.set(a,r))}}function _h(e,t,n,l){var a=(a=wn.current)?dr(a):null;if(!a)throw Error(c(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=ga(n.href),t=Dl(a).hoistableStyles,l=t.get(n),l||(l={type:"style",instance:null,count:0,state:null},t.set(n,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=ga(n.href);var r=Dl(a).hoistableStyles,o=r.get(e);if(o||(a=a.ownerDocument||a,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,o),(r=a.querySelector(mr(e)))?r._p||(o.instance=r,o.state.loading=5):(r=Lt.get(e),r||(r={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Lt.set(e,r)),b0(a,e,r,o.state))),t&&l===null)throw Error(c(528,""));return o}if(t&&l!==null)throw Error(c(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=pa(n),t=Dl(a).hoistableScripts,l=t.get(n),l||(l={type:"script",instance:null,count:0,state:null},t.set(n,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(c(444,e))}}function ga(e){return'href="'+jt(e)+'"'}function mr(e){return'link[rel="stylesheet"]['+e+"]"}function Th(e){return $({},e,{"data-precedence":e.precedence,precedence:null})}function b0(e,t,n,l){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Mr]!==!0){l.loading=1;return}}else t=e.createElement("link"),t[Mr]=!0,t.onload=t.onerror=Os.bind(null,t),Ie(t,"link",n),We(t),e.head.appendChild(t);l.preload=t,t.addEventListener("load",function(){return l.loading|=1}),t.addEventListener("error",function(){return l.loading|=2})}function pa(e){return'[src="'+jt(e)+'"]'}function hr(e){return"script[async]"+e}function xh(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var l=e.querySelector('style[data-href~="'+jt(n.href)+'"]');if(l)return t.instance=l,We(l),l;var a=$({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),We(l),Ie(l,"style",a),Ji(l,n.precedence,e),t.instance=l;case"stylesheet":a=ga(n.href);var r=e.querySelector(mr(a));if(r)return t.state.loading|=4,t.instance=r,We(r),r;l=Th(n),(a=Lt.get(a))&&Pu(l,a),r=(e.ownerDocument||e).createElement("link"),We(r);var o=r;return o._p=new Promise(function(s,g){o.onload=s,o.onerror=g}),Ie(r,"link",l),t.state.loading|=4,Ji(r,n.precedence,e),t.instance=r;case"script":return r=pa(n.src),(a=e.querySelector(hr(r)))?(t.instance=a,We(a),a):(l=n,(a=Lt.get(r))&&(l=$({},n),Bu(l,a)),e=e.ownerDocument||e,a=e.createElement("script"),We(a),Ie(a,"link",l),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(c(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(l=t.instance,t.state.loading|=4,Ji(l,n.precedence,e));return t.instance}function Ji(e,t,n){for(var l=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=l.length?l[l.length-1]:null,r=a,o=0;o<l.length;o++){var s=l[o];if(s.dataset.precedence===t)r=s;else if(r!==a)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Pu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Bu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Vi=null;function Eh(e,t,n){if(Vi===null){var l=new Map,a=Vi=new Map;a.set(n,l)}else a=Vi,l=a.get(n),l||(l=new Map,a.set(n,l));if(l.has(e))return l;for(l.set(e,null),n=n.getElementsByTagName(e),a=0;a<n.length;a++){var r=n[a];if(!(r[Aa]||r[Xe]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var o=r.getAttribute(t)||"";o=e+o;var s=l.get(o);s?s.push(r):l.set(o,[r])}}return l}function qu(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function v0(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Ch(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Rh(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function jh(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Nh(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=jh(t),e.suspenseyImages.push(t)),e=_0.bind(e),t.decode().then(e,e))}function y0(e,t,n,l){if(n.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var a=ga(l.href),r=t.querySelector(mr(a));if(r){t=r._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=gr.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=r,We(r);return}r=t.ownerDocument||t,l=Th(l),(a=Lt.get(a))&&Pu(l,a),r=r.createElement("link"),We(r);var o=r;o._p=new Promise(function(s,g){o.onload=s,o.onerror=g}),Ie(r,"link",l),n.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=gr.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Qi=0;function S0(e,t){return e.stylesheets&&e.count===0&&Ki(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var l=setTimeout(function(){if(e.stylesheets&&Ki(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+t);0<e.imgBytes&&Qi===0&&(Qi=62500*Pb());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Ki(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>Qi?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(a)}}:null}function Ah(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Ki(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function gr(){this.count--,Ah(this)}function _0(){this.imgCount--,Ah(this)}var Xi=null;function Ki(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Xi=new Map,t.forEach(T0,e),Xi=null,gr.call(e))}function T0(e,t){if(!(t.state.loading&4)){var n=Xi.get(e);if(n)var l=n.get(null);else{n=new Map,Xi.set(e,n);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<a.length;r++){var o=a[r];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(n.set(o.dataset.precedence,o),l=o)}l&&n.set(null,l)}a=t.instance,o=a.getAttribute("data-precedence"),r=n.get(o)||l,r===l&&n.set(null,a),n.set(o,a),this.count++,l=gr.bind(this),a.addEventListener("load",l),a.addEventListener("error",l),r?r.parentNode.insertBefore(a,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var ba={$$typeof:Le,Provider:null,Consumer:null,_currentValue:fn,_currentValue2:fn,_threadCount:0};function x0(e,t,n,l,a,r,o,s,g){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=So(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=So(0),this.hiddenUpdates=So(null),this.identifierPrefix=l,this.onUncaughtError=a,this.onCaughtError=r,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=g,this.transitionTypes=null,this.incompleteTransitions=new Map}function wh(e,t,n,l,a,r,o,s,g,T,C,z){return e=new x0(e,t,n,o,g,T,C,z,s),t=1,r===!0&&(t|=24),r=ft(3,null,null,t),e.current=r,r.stateNode=e,t=tc(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:l,isDehydrated:n,cache:t},rc(r),e}function zh(e){return e?(e=Wl,e):Wl}function Oh(e,t,n,l,a,r){a=zh(a),l.context===null?l.context=a:l.pendingContext=a,l=Yn(t),l.payload={element:n},r=r===void 0?null:r,r!==null&&(l.callback=r),n=Zn(e,l,t),n!==null&&(gt(n,e,t),Va(n,e,t))}function Dh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Yu(e,t){Dh(e,t),(e=e.alternate)&&Dh(e,t)}function Mh(e){if(e.tag===13||e.tag===31){var t=fl(e,67108864);t!==null&&gt(t,e,67108864),Yu(e,67108864)}}function Lh(e){if(e.tag===13||e.tag===31){var t=Ct();t=_o(t);var n=fl(e,t);n!==null&&gt(n,e,t),Yu(e,t)}}var va=!0;function E0(e,t,n,l){var a=W.T;W.T=null;var r=I.p;try{I.p=2,Zu(e,t,n,l)}finally{I.p=r,W.T=a}}function C0(e,t,n,l){var a=W.T;W.T=null;var r=I.p;try{I.p=8,Zu(e,t,n,l)}finally{I.p=r,W.T=a}}function Zu(e,t,n,l){if(va){var a=Wu(l);if(a===null)xu(e,t,l,ki,n),Hh(e,l);else if(j0(a,e,t,n,l))l.stopPropagation();else if(Hh(e,l),t&4&&-1<R0.indexOf(e)){for(;a!==null;){var r=Ol(a);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var o=il(r.pendingLanes);if(o!==0){var s=r;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var g=1<<31-vt(o);s.entanglements[1]|=g,o&=~g}on(r),(ge&6)===0&&(Li=pt()+500,cr(0))}}break;case 31:case 13:s=fl(r,2),s!==null&&gt(s,r,2),Pi(),Yu(r,2)}if(r=Wu(l),r===null&&xu(e,t,l,ki,n),r===a)break;a=r}a!==null&&l.stopPropagation()}else xu(e,t,l,null,n)}}function Wu(e){return e=No(e),Gu(e)}var ki=null;function Gu(e){if(ki=null,e=ol(e),e!==null){var t=h(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=y(t),e!==null)return e;e=null}else if(n===31){if(e=N(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return ki=e,null}function Uh(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Pg()){case Ss:return 2;case _s:return 8;case Ar:case Bg:return 32;case Ts:return 268435456;default:return 32}default:return 32}}var Ju=!1,el=null,tl=null,nl=null,pr=new Map,br=new Map,ll=[],R0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Hh(e,t){switch(e){case"focusin":case"focusout":el=null;break;case"dragenter":case"dragleave":tl=null;break;case"mouseover":case"mouseout":nl=null;break;case"pointerover":case"pointerout":pr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":br.delete(t.pointerId)}}function vr(e,t,n,l,a,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:n,eventSystemFlags:l,nativeEvent:r,targetContainers:[a]},t!==null&&(t=Ol(t),t!==null&&Mh(t)),e):(e.eventSystemFlags|=l,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function j0(e,t,n,l,a){switch(t){case"focusin":return el=vr(el,e,t,n,l,a),!0;case"dragenter":return tl=vr(tl,e,t,n,l,a),!0;case"mouseover":return nl=vr(nl,e,t,n,l,a),!0;case"pointerover":var r=a.pointerId;return pr.set(r,vr(pr.get(r)||null,e,t,n,l,a)),!0;case"gotpointercapture":return r=a.pointerId,br.set(r,vr(br.get(r)||null,e,t,n,l,a)),!0}return!1}function Ph(e){var t=ol(e.target);if(t!==null){var n=h(t);if(n!==null){if(t=n.tag,t===13){if(t=y(n),t!==null){e.blockedOn=t,As(e.priority,function(){Lh(n)});return}}else if(t===31){if(t=N(n),t!==null){e.blockedOn=t,As(e.priority,function(){Lh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Fi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Wu(e.nativeEvent);if(n===null){n=e.nativeEvent;var l=new n.constructor(n.type,n);jo=l,n.target.dispatchEvent(l),jo=null}else return t=Ol(n),t!==null&&Mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Bh(e,t,n){Fi(e)&&n.delete(t)}function N0(){Ju=!1,el!==null&&Fi(el)&&(el=null),tl!==null&&Fi(tl)&&(tl=null),nl!==null&&Fi(nl)&&(nl=null),pr.forEach(Bh),br.forEach(Bh)}function $i(e,t){e.blockedOn===t&&(e.blockedOn=null,Ju||(Ju=!0,i.unstable_scheduleCallback(i.unstable_NormalPriority,N0)))}var Ii=null;function qh(e){Ii!==e&&(Ii=e,i.unstable_scheduleCallback(i.unstable_NormalPriority,function(){Ii===e&&(Ii=null);for(var t=0;t<e.length;t+=3){var n=e[t],l=e[t+1],a=e[t+2];if(typeof l!="function"){if(Gu(l||n)===null)continue;break}var r=Ol(n);r!==null&&(e.splice(t,3),t-=3,Rc(r,{pending:!0,data:a,method:n.method,action:l},l,a))}}))}function ya(e){function t(g){return $i(g,e)}el!==null&&$i(el,e),tl!==null&&$i(tl,e),nl!==null&&$i(nl,e),pr.forEach(t),br.forEach(t);for(var n=0;n<ll.length;n++){var l=ll[n];l.blockedOn===e&&(l.blockedOn=null)}for(;0<ll.length&&(n=ll[0],n.blockedOn===null);)Ph(n),n.blockedOn===null&&ll.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(l=0;l<n.length;l+=3){var a=n[l],r=n[l+1],o=a[st]||null;if(typeof r=="function")o||qh(n);else if(o){var s=null;if(r&&r.hasAttribute("formAction")){if(a=r,o=r[st]||null)s=o.formAction;else if(Gu(a)!==null)continue}else s=o.action;typeof s=="function"?n[l+1]=s:(n.splice(l,3),l-=3),qh(n)}}}function Yh(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(o){return a=o})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),l||setTimeout(n,20)}function n(){if(!l&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function Vu(e){this._internalRoot=e}eo.prototype.render=Vu.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(c(409));var n=t.current,l=Ct();Oh(n,l,e,t,null,null)},eo.prototype.unmount=Vu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Oh(e.current,2,null,e,null,null),Pi(),t[zl]=null}};function eo(e){this._internalRoot=e}eo.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ns();e={blockedOn:null,target:e,priority:t};for(var n=0;n<ll.length&&t!==0&&t<ll[n].priority;n++);ll.splice(n,0,e),n===0&&Ph(e)}};var Zh=u.version;if(Zh!=="19.3.1")throw Error(c(527,Zh,"19.3.1"));I.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=O(t),e=e!==null?j(e):null,e=e===null?null:e.stateNode,e};var A0={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:W,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var to=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!to.isDisabled&&to.supportsFiber)try{Ra=to.inject(A0),bt=to}catch{}}return Sr.createRoot=function(e,t){if(!d(e))throw Error(c(299));var n=!1,l="",a=zd,r=Od,o=Dd;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=wh(e,1,!1,null,null,n,l,null,a,r,o,Yh),e[zl]=t.current,Tu(e),new Vu(t)},Sr.hydrateRoot=function(e,t,n){if(!d(e))throw Error(c(299));var l=!1,a="",r=zd,o=Od,s=Dd,g=null;return n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(o=n.onCaughtError),n.onRecoverableError!==void 0&&(s=n.onRecoverableError),n.formState!==void 0&&(g=n.formState)),t=wh(e,1,!0,t,n??null,l,a,g,r,o,s,Yh),t.context=zh(null),n=t.current,l=Ct(),l=_o(l),a=Yn(l),a.callback=null,Zn(n,a,l),n=l,t.current.lanes=n,Na(t,n),on(t),e[zl]=t.current,Tu(e),new eo(t)},Sr.version="19.3.1",Sr}var $h;function B0(){if($h)return Ku.exports;$h=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(u){console.error(u)}}return i(),Ku.exports=P0(),Ku.exports}var q0=B0();/**
 * react-router v7.18.8
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var oo=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,cg=/^[\\/]{2}/;function Y0(i,u){return u+i.replace(/\\/g,"/")}var Ih="popstate";function eg(i){return typeof i=="object"&&i!=null&&"pathname"in i&&"search"in i&&"hash"in i&&"state"in i&&"key"in i}function Z0(i={}){function u(c,d){var O;let h=(O=d.state)==null?void 0:O.masked,{pathname:y,search:N,hash:R}=h||c.location;return ls("",{pathname:y,search:N,hash:R},d.state&&d.state.usr||null,d.state&&d.state.key||"default",h?{pathname:c.location.pathname,search:c.location.search,hash:c.location.hash}:void 0)}function f(c,d){return typeof d=="string"?d:_a(d)}return G0(u,f,null,i)}function ze(i,u){if(i===!1||i===null||typeof i>"u")throw new Error(u)}function cn(i,u){if(!i){typeof console<"u"&&console.warn(u);try{throw new Error(u)}catch{}}}function W0(){return Math.random().toString(36).substring(2,10)}function tg(i,u){return{usr:i.state,key:i.key,idx:u,masked:i.mask?{pathname:i.pathname,search:i.search,hash:i.hash}:void 0}}function ls(i,u,f=null,c,d){return{pathname:typeof i=="string"?i:i.pathname,search:"",hash:"",...typeof u=="string"?xa(u):u,state:f,key:u&&u.key||c||W0(),mask:d}}function _a({pathname:i="/",search:u="",hash:f=""}){return u&&u!=="?"&&(i+=u.charAt(0)==="?"?u:"?"+u),f&&f!=="#"&&(i+=f.charAt(0)==="#"?f:"#"+f),i}function xa(i){let u={};if(i){let f=i.indexOf("#");f>=0&&(u.hash=i.substring(f),i=i.substring(0,f));let c=i.indexOf("?");c>=0&&(u.search=i.substring(c),i=i.substring(0,c)),i&&(u.pathname=i)}return u}function G0(i,u,f,c={}){let{window:d=document.defaultView,v5Compat:h=!1}=c,y=d.history,N="POP",R=null,O=j();O==null&&(O=0,y.replaceState({...y.state,idx:O},""));function j(){return(y.state||{idx:null}).idx}function p(){N="POP";let L=j(),P=L==null?null:L-O;O=L,R&&R({action:N,location:Y.location,delta:P})}function D(L,P){N="PUSH";let k=eg(L)?L:ls(Y.location,L,P);O=j()+1;let le=tg(k,O),Ce=Y.createHref(k.mask||k);try{y.pushState(le,"",Ce)}catch(ve){if(ve instanceof DOMException&&ve.name==="DataCloneError")throw ve;d.location.assign(Ce)}h&&R&&R({action:N,location:Y.location,delta:1})}function q(L,P){N="REPLACE";let k=eg(L)?L:ls(Y.location,L,P);O=j();let le=tg(k,O),Ce=Y.createHref(k.mask||k);y.replaceState(le,"",Ce),h&&R&&R({action:N,location:Y.location,delta:0})}function J(L){return J0(d,L)}let Y={get action(){return N},get location(){return i(d,y)},listen(L){if(R)throw new Error("A history only accepts one active listener");return d.addEventListener(Ih,p),R=L,()=>{d.removeEventListener(Ih,p),R=null}},createHref(L){return u(d,L)},createURL:J,encodeLocation(L){let P=J(L);return{pathname:P.pathname,search:P.search,hash:P.hash}},push:D,replace:q,go(L){return y.go(L)}};return Y}function J0(i,u,f=!1){let c="http://localhost";i&&(c=i.location.origin!=="null"?i.location.origin:i.location.href),ze(c,"No window.location.(origin|href) available to create URL");let d=typeof u=="string"?u:_a(u);return d=d.replace(/ $/,"%20"),!f&&cg.test(d)&&(d=c+d),new URL(d,c)}var as=new URL("http://localhost");function ug(i){if(i.createURL)return i.createURL("/");try{return new URL(i.createHref("/"),as)}catch{return as}}function Iu(i,u){return i.origin===u.origin&&(i.origin!=="null"||i.protocol===u.protocol&&i.host===u.host)}var V0=/^\/\/[^\\/]/;function ng(i){return V0.test(i.replace(/[\t\n\r]/g,""))}function sg(i,u){if(i.startsWith("//"))return ng(i);let f=u.protocol.toLowerCase();if(!i.toLowerCase().startsWith(f))return!1;let c=i.slice(f.length);return u.host===""||c.startsWith("//")&&ng(c)}function fg(i){let u=i.replace(/[\t\n\r]/g,""),f=0;for(;u.charCodeAt(f)<=32;)f++;if(u=u.slice(f),!oo.test(u))return;let c;try{c=new URL(i,as)}catch{return}if(!sg(i,c))throw new Error("External navigation is not allowed")}function dg(i,u,f,c){let d=null;try{d=i==null?null:new URL(i,f)}catch{}let h=new URL(u,f),y=d!=null&&!Iu(d,f),N=!Iu(h,f);if(c==="reject"){if(y||N)throw new Error("External navigation is not allowed")}else if(N&&(d==null||!sg(i,d)||!Iu(d,h)))throw new Error("External navigation is not allowed")}function mg(i,u,f="/"){return Q0(i,u,f,!1)}function Q0(i,u,f,c,d){let h=typeof u=="string"?xa(u):u,y=Nn(h.pathname||"/",f);if(y==null)return null;let N=X0(i),R=null,O=iv(y);for(let j=0;R==null&&j<N.length;++j)R=av(N[j],O,c);return R}function X0(i){let u=hg(i);return K0(u),u}function hg(i,u=[],f=[],c="",d=!1){let h=(y,N,R=d,O)=>{let j={relativePath:O===void 0?y.path||"":O,caseSensitive:y.caseSensitive===!0,childrenIndex:N,route:y};if(j.relativePath.startsWith("/")){if(!j.relativePath.startsWith(c)&&R)return;ze(j.relativePath.startsWith(c),`Absolute route path "${j.relativePath}" nested under path "${c}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),j.relativePath=j.relativePath.slice(c.length)}let p=Vt([c,j.relativePath]),D=f.concat(j);y.children&&y.children.length>0&&(ze(y.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${p}".`),hg(y.children,u,D,p,R)),!(y.path==null&&!y.index)&&u.push({path:p,score:nv(p,y.index),routesMeta:D.map((q,J)=>{let[Y,L]=bg(q.relativePath,q.caseSensitive,J===D.length-1);return{...q,matcher:Y,compiledParams:L}})})};return i.forEach((y,N)=>{var R;if(rv(y,f),y.path===""||!((R=y.path)!=null&&R.includes("?")))h(y,N);else for(let O of gg(y.path))h(y,N,!0,O)}),u}function gg(i){let u=i.split("/");if(u.length===0)return[];let[f,...c]=u,d=f.endsWith("?"),h=f.replace(/\?$/,"");if(c.length===0)return d?[h,""]:[h];let y=gg(c.join("/")),N=[];return N.push(...y.map(R=>R===""?h:[h,R].join("/"))),d&&N.push(...y),N.map(R=>i.startsWith("/")&&R===""?"/":R)}function K0(i){i.sort((u,f)=>u.score!==f.score?f.score-u.score:lv(u.routesMeta.map(c=>c.childrenIndex),f.routesMeta.map(c=>c.childrenIndex)))}var k0=/^:[\w-]+$/,F0=3,$0=2,I0=1,ev=10,tv=-2,lg=i=>i==="*";function nv(i,u){let f=i.split("/"),c=f.length;return f.some(lg)&&(c+=tv),u&&(c+=$0),f.filter(d=>!lg(d)).reduce((d,h)=>d+(k0.test(h)?F0:h===""?I0:ev),c)}function lv(i,u){return i.length===u.length&&i.slice(0,-1).every((c,d)=>c===u[d])?i[i.length-1]-u[u.length-1]:0}function av(i,u,f=!1){let{routesMeta:c}=i,d={},h="/",y=[];for(let N=0;N<c.length;++N){let R=c[N],O=N===c.length-1,j=h==="/"?u:u.slice(h.length)||"/",p={path:R.relativePath,caseSensitive:R.caseSensitive,end:O},D=R.matcher&&R.compiledParams?pg(p,j,R.matcher,R.compiledParams):io(p,j),q=R.route;if(!D&&O&&f&&!c[c.length-1].route.index&&(D=io({path:R.relativePath,caseSensitive:R.caseSensitive,end:!1},j)),!D)return null;Object.assign(d,D.params),y.push({params:d,pathname:Vt([h,D.pathname]),pathnameBase:uv(Vt([h,D.pathnameBase])),route:q}),D.pathnameBase!=="/"&&(h=Vt([h,D.pathnameBase]))}return y}var ro=12;function rv(i,u){let f=rs(i.path);for(let c of u)f+=rs(c.route.path);ze(f<=ro,`Route path ${JSON.stringify(i.path)} exceeds the limit of ${ro} optional segments, counting its parent routes.`)}function rs(i){return i?i.split("?").length-1:0}function io(i,u){typeof i=="string"&&(i={path:i,caseSensitive:!1,end:!0});let{path:f}=i;if(rs(f)>ro)throw new Error(`Path pattern ${JSON.stringify(f)} exceeds the limit of ${ro} optional segments.`);let[c,d]=bg(f,i.caseSensitive,i.end);return pg(i,u,c,d)}function pg(i,u,f,c){let d=u.match(f);if(!d)return null;let h=d[0],y=Ta(h,1),N=d.slice(1);return{params:c.reduce((O,{paramName:j,isOptional:p},D)=>{if(j==="*"){let J=N[D]||"";y=Ta(h.slice(0,h.length-J.length),1)}const q=N[D];return p&&!q?O[j]=void 0:O[j]=(q||"").replace(/%2F/g,"/"),O},{}),pathname:h,pathnameBase:y,pattern:i}}function bg(i,u=!1,f=!0){cn(i==="*"||!i.endsWith("*")||i.endsWith("/*"),`Route path "${i}" will be treated as if it were "${i.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${i.replace(/\*$/,"/*")}".`);let c=[],d="^"+i.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(y,N,R,O,j)=>{if(c.push({paramName:N,isOptional:R!=null}),R){let p=j.charAt(O+y.length);return p&&p!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return i.endsWith("*")?(c.push({paramName:"*"}),d+=i==="*"||i==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):f?d+="\\/*$":i!==""&&i!=="/"&&(d+="(?:(?=\\/|$))"),[new RegExp(d,u?void 0:"i"),c]}function iv(i){try{return i.split("/").map(u=>decodeURIComponent(u).replace(/\//g,"%2F")).join("/")}catch(u){return cn(!1,`The URL path "${i}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${u}).`),i}}function Nn(i,u){if(u==="/")return i;if(!i.toLowerCase().startsWith(u.toLowerCase()))return null;let f=u.endsWith("/")?u.length-1:u.length,c=i.charAt(f);return c&&c!=="/"?null:i.slice(f)||"/"}function ov(i,u="/"){let{pathname:f,search:c="",hash:d=""}=typeof i=="string"?xa(i):i,h;return f?(f=yg(f),f.startsWith("/")||f.startsWith("\\")?h=ag(f.substring(1),"/"):h=ag(f,u)):h=u,{pathname:h,search:sv(c),hash:fv(d)}}function ag(i,u){let f=Ta(u).split("/");return i.split("/").forEach(d=>{d===".."?f.length>1&&f.pop():d!=="."&&f.push(d)}),f.length>1?f.join("/"):"/"}function es(i,u,f,c){return`Cannot include a '${i}' character in a manually specified \`to.${u}\` field [${JSON.stringify(c)}].  Please separate it out to the \`to.${f}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function cv(i){return i.filter((u,f)=>f===0||u.route.path&&u.route.path.length>0)}function vg(i){let u=cv(i);return u.map((f,c)=>c===u.length-1?f.pathname:f.pathnameBase)}function ss(i,u,f,c=!1){let d;typeof i=="string"?d=xa(i):(d={...i},ze(!d.pathname||!d.pathname.includes("?"),es("?","pathname","search",d)),ze(!d.pathname||!d.pathname.includes("#"),es("#","pathname","hash",d)),ze(!d.search||!d.search.includes("#"),es("#","search","hash",d)));let h=i===""||d.pathname==="",y=h?"/":d.pathname,N;if(y==null)N=f;else{let p=u.length-1;if(!c&&y.startsWith("..")){let D=y.split("/");for(;D[0]==="..";)D.shift(),p-=1;d.pathname=D.join("/")}N=p>=0?u[p]:"/"}let R=ov(d,N),O=y&&y!=="/"&&y.endsWith("/"),j=(h||y===".")&&f.endsWith("/");return!R.pathname.endsWith("/")&&(O||j)&&(R.pathname+="/"),R}var yg=i=>i.replace(/[\\/]{2,}/g,"/"),Vt=i=>yg(i.join("/"));function Ta(i,u=0){let f=i.length;for(;f>u&&i.charCodeAt(f-1)===47;)f--;return f===i.length?i:i.slice(0,f)}var uv=i=>Ta(i).replace(/^\/*/,"/"),sv=i=>!i||i==="?"?"":i.startsWith("?")?i:"?"+i,fv=i=>!i||i==="#"?"":i.startsWith("#")?i:"#"+i,dv=class{constructor(i,u,f,c=!1){this.status=i,this.statusText=u||"",this.internal=c,f instanceof Error?(this.data=f.toString(),this.error=f):this.data=f}};function mv(i){return i!=null&&typeof i.status=="number"&&typeof i.statusText=="string"&&typeof i.internal=="boolean"&&"data"in i}function hv(i){let u=i.map(f=>f.route.path).filter(Boolean);return Vt(u)||"/"}var Sg=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function _g(i,u){let f=i;if(typeof f!="string"||!oo.test(f))return{absoluteURL:void 0,isExternal:!1,to:f};let c=f,d=!1;if(Sg)try{let h=new URL(window.location.href),y=cg.test(f)?new URL(Y0(f,h.protocol)):new URL(f),N=Nn(y.pathname,u);y.origin===h.origin&&N!=null?f=N+y.search+y.hash:d=!0}catch{cn(!1,`<Link to="${f}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:c,isExternal:d,to:f}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var Tg=["POST","PUT","PATCH","DELETE"];new Set(Tg);var gv=["GET",...Tg];new Set(gv);var pv=["about:","blob:","chrome:","chrome-untrusted:","content:","data:","devtools:","file:","filesystem:","javascript:"];function bv(i){try{return pv.includes(new URL(i).protocol)}catch{return!1}}var Ea=A.createContext(null);Ea.displayName="DataRouter";var co=A.createContext(null);co.displayName="DataRouterState";var xg=A.createContext(!1);function vv(){return A.useContext(xg)}var Eg=A.createContext({isTransitioning:!1});Eg.displayName="ViewTransition";var yv=A.createContext(new Map);yv.displayName="Fetchers";var Sv=A.createContext(null);Sv.displayName="Await";var Ht=A.createContext(null);Ht.displayName="Navigation";var xr=A.createContext(null);xr.displayName="Location";var un=A.createContext({outlet:null,matches:[],isDataRoute:!1});un.displayName="Route";var fs=A.createContext(null);fs.displayName="RouteError";var Cg="REACT_ROUTER_ERROR",_v="REDIRECT",Tv="ROUTE_ERROR_RESPONSE";function xv(i){if(i.startsWith(`${Cg}:${_v}:{`))try{let u=JSON.parse(i.slice(28));if(typeof u=="object"&&u&&typeof u.status=="number"&&typeof u.statusText=="string"&&typeof u.location=="string"&&typeof u.reloadDocument=="boolean"&&typeof u.replace=="boolean")return u}catch{}}function Ev(i){if(i.startsWith(`${Cg}:${Tv}:{`))try{let u=JSON.parse(i.slice(40));if(typeof u=="object"&&u&&typeof u.status=="number"&&typeof u.statusText=="string")return new dv(u.status,u.statusText,u.data)}catch{}}function Cv(i,{relative:u}={}){ze(Er(),"useHref() may be used only in the context of a <Router> component.");let{basename:f,navigator:c}=A.useContext(Ht),{hash:d,pathname:h,search:y}=Cr(i,{relative:u}),N=h;return f!=="/"&&(N=h==="/"?f:Vt([f,h])),c.createHref({pathname:N,search:y,hash:d})}function Er(){return A.useContext(xr)!=null}function An(){return ze(Er(),"useLocation() may be used only in the context of a <Router> component."),A.useContext(xr).location}var Rg="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function jg(i){A.useContext(Ht).static||A.useLayoutEffect(i)}function Rv(){let{isDataRoute:i}=A.useContext(un);return i?Bv():jv()}function jv(){ze(Er(),"useNavigate() may be used only in the context of a <Router> component.");let i=A.useContext(Ea),{basename:u,navigator:f}=A.useContext(Ht),{matches:c}=A.useContext(un),{pathname:d}=An(),h=JSON.stringify(vg(c)),y=A.useRef(!1);return jg(()=>{y.current=!0}),A.useCallback((R,O={})=>{if(cn(y.current,Rg),!y.current)return;if(typeof R=="number"){f.go(R);return}let j=ss(R,JSON.parse(h),d,O.relative==="path");i==null&&u!=="/"&&(j.pathname=j.pathname==="/"?u:Vt([u,j.pathname])),dg(typeof R=="string"?R:_a(R),f.createHref(j),ug(f),"reject"),(O.replace?f.replace:f.push)(j,O.state,O)},[u,f,h,d,i])}A.createContext(null);function ds(){let{matches:i}=A.useContext(un),u=i[i.length-1];return(u==null?void 0:u.params)??{}}function Cr(i,{relative:u}={}){let{matches:f}=A.useContext(un),{pathname:c}=An(),d=JSON.stringify(vg(f));return A.useMemo(()=>ss(i,JSON.parse(d),c,u==="path"),[i,d,c,u])}function Nv(i,u){return Ng(i,u)}function Ng(i,u,f){var L;ze(Er(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:c}=A.useContext(Ht),{matches:d}=A.useContext(un),h=d[d.length-1],y=h?h.params:{},N=h?h.pathname:"/",R=h?h.pathnameBase:"/",O=h&&h.route;{let P=O&&O.path||"";wg(N,!O||P.endsWith("*")||P.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${N}" (under <Route path="${P}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${P}"> to <Route path="${P==="/"?"*":`${P}/*`}">.`)}let j=An(),p;if(u){let P=typeof u=="string"?xa(u):u;ze(R==="/"||((L=P.pathname)==null?void 0:L.startsWith(R)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${R}" but pathname "${P.pathname}" was given in the \`location\` prop.`),p=P}else p=j;let D=p.pathname||"/",q=D;if(R!=="/"){let P=R.replace(/^\//,"").split("/");q="/"+D.replace(/^\//,"").split("/").slice(P.length).join("/")}let J=f&&f.state.matches.length?f.state.matches.map(P=>Object.assign(P,{route:f.manifest[P.route.id]||P.route})):mg(i,{pathname:q});cn(O||J!=null,`No routes matched location "${p.pathname}${p.search}${p.hash}" `),cn(J==null||J[J.length-1].route.element!==void 0||J[J.length-1].route.Component!==void 0||J[J.length-1].route.lazy!==void 0,`Matched leaf route at location "${p.pathname}${p.search}${p.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let Y=Dv(J&&J.map(P=>Object.assign({},P,{params:Object.assign({},y,P.params),pathname:Vt([R,c.encodeLocation?c.encodeLocation(P.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:P.pathname]),pathnameBase:P.pathnameBase==="/"?R:Vt([R,c.encodeLocation?c.encodeLocation(P.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:P.pathnameBase])})),d,f);return u&&Y?A.createElement(xr.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",mask:void 0,...p},navigationType:"POP"}},Y):Y}function Av(){let i=Pv(),u=mv(i)?`${i.status} ${i.statusText}`:i instanceof Error?i.message:JSON.stringify(i),f=i instanceof Error?i.stack:null,c="rgba(200,200,200, 0.5)",d={padding:"0.5rem",backgroundColor:c},h={padding:"2px 4px",backgroundColor:c},y=null;return console.error("Error handled by React Router default ErrorBoundary:",i),y=A.createElement(A.Fragment,null,A.createElement("p",null,"💿 Hey developer 👋"),A.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",A.createElement("code",{style:h},"ErrorBoundary")," or"," ",A.createElement("code",{style:h},"errorElement")," prop on your route.")),A.createElement(A.Fragment,null,A.createElement("h2",null,"Unexpected Application Error!"),A.createElement("h3",{style:{fontStyle:"italic"}},u),f?A.createElement("pre",{style:d},f):null,y)}var wv=A.createElement(Av,null),Ag=class extends A.Component{constructor(i){super(i),this.state={location:i.location,revalidation:i.revalidation,error:i.error}}static getDerivedStateFromError(i){return{error:i}}static getDerivedStateFromProps(i,u){return u.location!==i.location||u.revalidation!=="idle"&&i.revalidation==="idle"?{error:i.error,location:i.location,revalidation:i.revalidation}:{error:i.error!==void 0?i.error:u.error,location:u.location,revalidation:i.revalidation||u.revalidation}}componentDidCatch(i,u){this.props.onError?this.props.onError(i,u):console.error("React Router caught the following error during render",i)}render(){let i=this.state.error;if(this.context&&typeof i=="object"&&i&&"digest"in i&&typeof i.digest=="string"){const f=Ev(i.digest);f&&(i=f)}let u=i!==void 0?A.createElement(un.Provider,{value:this.props.routeContext},A.createElement(fs.Provider,{value:i,children:this.props.component})):this.props.children;return this.context?A.createElement(zv,{error:i},u):u}};Ag.contextType=xg;var ts=new WeakMap;function zv({children:i,error:u}){let{basename:f,navigator:c}=A.useContext(Ht);if(typeof u=="object"&&u&&"digest"in u&&typeof u.digest=="string"){let d=xv(u.digest);if(d){let h=ts.get(u);if(h)throw h;let y=_g(d.location,f),N=y.absoluteURL||y.to;if(dg(d.location,N,ug(c),"allow-explicit"),bv(N))throw new Error("Invalid redirect location");if(Sg&&!ts.get(u))if(y.isExternal||d.reloadDocument)window.location.href=N;else{const R=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(y.to,{replace:d.replace}));throw ts.set(u,R),R}return A.createElement("meta",{httpEquiv:"refresh",content:`0;url=${N}`})}}return i}function Ov({routeContext:i,match:u,children:f}){let c=A.useContext(Ea);return c&&c.static&&c.staticContext&&(u.route.errorElement||u.route.ErrorBoundary)&&(c.staticContext._deepestRenderedBoundaryId=u.route.id),A.createElement(un.Provider,{value:i},f)}function Dv(i,u=[],f){let c=f==null?void 0:f.state;if(i==null){if(!c)return null;if(c.errors)i=c.matches;else if(u.length===0&&!c.initialized&&c.matches.length>0)i=c.matches;else return null}let d=i,h=c==null?void 0:c.errors;if(h!=null){let j=d.findIndex(p=>p.route.id&&(h==null?void 0:h[p.route.id])!==void 0);ze(j>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(h).join(",")}`),d=d.slice(0,Math.min(d.length,j+1))}let y=!1,N=-1;if(f&&c){y=c.renderFallback;for(let j=0;j<d.length;j++){let p=d[j];if((p.route.HydrateFallback||p.route.hydrateFallbackElement)&&(N=j),p.route.id){let{loaderData:D,errors:q}=c,J=p.route.loader&&!D.hasOwnProperty(p.route.id)&&(!q||q[p.route.id]===void 0);if(p.route.lazy||J){f.isStatic&&(y=!0),N>=0?d=d.slice(0,N+1):d=[d[0]];break}}}}let R=f==null?void 0:f.onError,O=c&&R?(j,p)=>{var D,q;R(j,{location:c.location,params:((q=(D=c.matches)==null?void 0:D[0])==null?void 0:q.params)??{},pattern:hv(c.matches),errorInfo:p})}:void 0;return d.reduceRight((j,p,D)=>{let q,J=!1,Y=null,L=null;c&&(q=h&&p.route.id?h[p.route.id]:void 0,Y=p.route.errorElement||wv,y&&(N<0&&D===0?(wg("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),J=!0,L=null):N===D&&(J=!0,L=p.route.hydrateFallbackElement||null)));let P=u.concat(d.slice(0,D+1)),k=()=>{let le;return q?le=Y:J?le=L:p.route.Component?le=A.createElement(p.route.Component,null):p.route.element?le=p.route.element:le=j,A.createElement(Ov,{match:p,routeContext:{outlet:j,matches:P,isDataRoute:c!=null},children:le})};return c&&(p.route.ErrorBoundary||p.route.errorElement||D===0)?A.createElement(Ag,{location:c.location,revalidation:c.revalidation,component:Y,error:q,children:k(),routeContext:{outlet:null,matches:P,isDataRoute:!0},onError:O}):k()},null)}function ms(i){return`${i} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Mv(i){let u=A.useContext(Ea);return ze(u,ms(i)),u}function Lv(i){let u=A.useContext(co);return ze(u,ms(i)),u}function Uv(i){let u=A.useContext(un);return ze(u,ms(i)),u}function hs(i){let u=Uv(i),f=u.matches[u.matches.length-1];return ze(f.route.id,`${i} can only be used on routes that contain a unique "id"`),f.route.id}function Hv(){return hs("useRouteId")}function Pv(){var c;let i=A.useContext(fs),u=Lv("useRouteError"),f=hs("useRouteError");return i!==void 0?i:(c=u.errors)==null?void 0:c[f]}function Bv(){let{router:i}=Mv("useNavigate"),u=hs("useNavigate"),f=A.useRef(!1);return jg(()=>{f.current=!0}),A.useCallback(async(d,h={})=>{cn(f.current,Rg),f.current&&(typeof d=="number"?await i.navigate(d):await i.navigate(d,{fromRouteId:u,...h}))},[i,u])}var rg={};function wg(i,u,f){!u&&!rg[i]&&(rg[i]=!0,cn(!1,f))}A.memo(qv);function qv({routes:i,manifest:u,future:f,state:c,isStatic:d,onError:h}){return Ng(i,void 0,{manifest:u,state:c,isStatic:d,onError:h})}function Ut(i){ze(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function Yv({basename:i="/",children:u=null,location:f,navigationType:c="POP",navigator:d,static:h=!1,useTransitions:y}){ze(!Er(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let N=i.replace(/^\/*/,"/"),R=A.useMemo(()=>({basename:N,navigator:d,static:h,useTransitions:y,future:{}}),[N,d,h,y]);typeof f=="string"&&(f=xa(f));let{pathname:O="/",search:j="",hash:p="",state:D=null,key:q="default",mask:J}=f,Y=A.useMemo(()=>{let L=Nn(O,N);return L==null?null:{location:{pathname:L,search:j,hash:p,state:D,key:q,mask:J},navigationType:c}},[N,O,j,p,D,q,c,J]);return cn(Y!=null,`<Router basename="${N}"> is not able to match the URL "${O}${j}${p}" because it does not start with the basename, so the <Router> won't render anything.`),Y==null?null:A.createElement(Ht.Provider,{value:R},A.createElement(xr.Provider,{children:u,value:Y}))}function Zv({children:i,location:u}){return Nv(is(i),u)}function is(i,u=[]){let f=[];return A.Children.forEach(i,(c,d)=>{if(!A.isValidElement(c))return;let h=[...u,d];if(c.type===A.Fragment){f.push.apply(f,is(c.props.children,h));return}ze(c.type===Ut,`[${typeof c.type=="string"?c.type:c.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),ze(!c.props.index||!c.props.children,"An index route cannot have child routes.");let y={id:c.props.id||h.join("-"),caseSensitive:c.props.caseSensitive,element:c.props.element,Component:c.props.Component,index:c.props.index,path:c.props.path,middleware:c.props.middleware,loader:c.props.loader,action:c.props.action,hydrateFallbackElement:c.props.hydrateFallbackElement,HydrateFallback:c.props.HydrateFallback,errorElement:c.props.errorElement,ErrorBoundary:c.props.ErrorBoundary,hasErrorBoundary:c.props.hasErrorBoundary===!0||c.props.ErrorBoundary!=null||c.props.errorElement!=null,shouldRevalidate:c.props.shouldRevalidate,handle:c.props.handle,lazy:c.props.lazy};c.props.children&&(y.children=is(c.props.children,h)),f.push(y)}),f}var lo="get",ao="application/x-www-form-urlencoded";function uo(i){return typeof HTMLElement<"u"&&i instanceof HTMLElement}function Wv(i){return uo(i)&&i.tagName.toLowerCase()==="button"}function Gv(i){return uo(i)&&i.tagName.toLowerCase()==="form"}function Jv(i){return uo(i)&&i.tagName.toLowerCase()==="input"}function Vv(i){return!!(i.metaKey||i.altKey||i.ctrlKey||i.shiftKey)}function Qv(i,u){return i.button===0&&(!u||u==="_self")&&!Vv(i)}var no=null;function Xv(){if(no===null)try{new FormData(document.createElement("form"),0),no=!1}catch{no=!0}return no}var Kv=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function ns(i){return i!=null&&!Kv.has(i)?(cn(!1,`"${i}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${ao}"`),null):i}function kv(i,u){let f,c,d,h,y;if(Gv(i)){let N=i.getAttribute("action");c=N?Nn(N,u):null,f=i.getAttribute("method")||lo,d=ns(i.getAttribute("enctype"))||ao,h=new FormData(i)}else if(Wv(i)||Jv(i)&&(i.type==="submit"||i.type==="image")){let N=i.form;if(N==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let R=i.getAttribute("formaction")||N.getAttribute("action");if(c=R?Nn(R,u):null,f=i.getAttribute("formmethod")||N.getAttribute("method")||lo,d=ns(i.getAttribute("formenctype"))||ns(N.getAttribute("enctype"))||ao,h=new FormData(N,i),!Xv()){let{name:O,type:j,value:p}=i;if(j==="image"){let D=O?`${O}.`:"";h.append(`${D}x`,"0"),h.append(`${D}y`,"0")}else O&&h.append(O,p)}}else{if(uo(i))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');f=lo,c=null,d=ao,y=i}return h&&d==="text/plain"&&(y=h,h=void 0),{action:c,method:f.toLowerCase(),encType:d,formData:h,body:y}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function gs(i,u){if(i===!1||i===null||typeof i>"u")throw new Error(u)}function zg(i,u,f,c){let d=typeof i=="string"?new URL(i,typeof window>"u"?"server://singlefetch/":window.location.origin):i;return f?d.pathname.endsWith("/")?d.pathname=`${d.pathname}_.${c}`:d.pathname=`${d.pathname}.${c}`:d.pathname==="/"?d.pathname=`_root.${c}`:u&&Nn(d.pathname,u)==="/"?d.pathname=`${Ta(u)}/_root.${c}`:d.pathname=`${Ta(d.pathname)}.${c}`,d}async function Fv(i,u){if(i.id in u)return u[i.id];try{let f=await import(i.module);return u[i.id]=f,f}catch(f){return console.error(`Error loading route module \`${i.module}\`, reloading page...`),console.error(f),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function $v(i){return i==null?!1:i.href==null?i.rel==="preload"&&typeof i.imageSrcSet=="string"&&typeof i.imageSizes=="string":typeof i.rel=="string"&&typeof i.href=="string"}async function Iv(i,u,f){let c=await Promise.all(i.map(async d=>{let h=u.routes[d.route.id];if(h){let y=await Fv(h,f);return y.links?y.links():[]}return[]}));return ly(c.flat(1).filter($v).filter(d=>d.rel==="stylesheet"||d.rel==="preload").map(d=>d.rel==="stylesheet"?{...d,rel:"prefetch",as:"style"}:{...d,rel:"prefetch"}))}function ig(i,u,f,c,d,h){let y=(R,O)=>f[O]?R.route.id!==f[O].route.id:!0,N=(R,O)=>{var j;return f[O].pathname!==R.pathname||((j=f[O].route.path)==null?void 0:j.endsWith("*"))&&f[O].params["*"]!==R.params["*"]};return h==="assets"?u.filter((R,O)=>y(R,O)||N(R,O)):h==="data"?u.filter((R,O)=>{var p;let j=c.routes[R.route.id];if(!j||!j.hasLoader)return!1;if(y(R,O)||N(R,O))return!0;if(R.route.shouldRevalidate){let D=R.route.shouldRevalidate({currentUrl:new URL(d.pathname+d.search+d.hash,window.origin),currentParams:((p=f[0])==null?void 0:p.params)||{},nextUrl:new URL(i,window.origin),nextParams:R.params,defaultShouldRevalidate:!0});if(typeof D=="boolean")return D}return!0}):[]}function ey(i,u,{includeHydrateFallback:f}={}){return ty(i.map(c=>{let d=u.routes[c.route.id];if(!d)return[];let h=[d.module];return d.clientActionModule&&(h=h.concat(d.clientActionModule)),d.clientLoaderModule&&(h=h.concat(d.clientLoaderModule)),f&&d.hydrateFallbackModule&&(h=h.concat(d.hydrateFallbackModule)),d.imports&&(h=h.concat(d.imports)),h}).flat(1))}function ty(i){return[...new Set(i)]}function ny(i){let u={},f=Object.keys(i).sort();for(let c of f)u[c]=i[c];return u}function ly(i,u){let f=new Set;return new Set(u),i.reduce((c,d)=>{let h=JSON.stringify(ny(d));return f.has(h)||(f.add(h),c.push({key:h,link:d})),c},[])}function ps(){let i=A.useContext(Ea);return gs(i,"You must render this element inside a <DataRouterContext.Provider> element"),i}function ay(){let i=A.useContext(co);return gs(i,"You must render this element inside a <DataRouterStateContext.Provider> element"),i}var bs=A.createContext(void 0);bs.displayName="FrameworkContext";function so(){let i=A.useContext(bs);return gs(i,"You must render this element inside a <HydratedRouter> element"),i}function ry(i,u){let f=A.useContext(bs),[c,d]=A.useState(!1),[h,y]=A.useState(!1),{onFocus:N,onBlur:R,onMouseEnter:O,onMouseLeave:j,onTouchStart:p}=u,D=A.useRef(null);A.useEffect(()=>{if(i==="render"&&y(!0),i==="viewport"){let Y=P=>{P.forEach(k=>{y(k.isIntersecting)})},L=new IntersectionObserver(Y,{threshold:.5});return D.current&&L.observe(D.current),()=>{L.disconnect()}}},[i]),A.useEffect(()=>{if(c){let Y=setTimeout(()=>{y(!0)},100);return()=>{clearTimeout(Y)}}},[c]);let q=()=>{d(!0)},J=()=>{d(!1),y(!1)};return f?i!=="intent"?[h,D,{}]:[h,D,{onFocus:_r(N,q),onBlur:_r(R,J),onMouseEnter:_r(O,q),onMouseLeave:_r(j,J),onTouchStart:_r(p,q)}]:[!1,D,{}]}function _r(i,u){return f=>{i&&i(f),f.defaultPrevented||u(f)}}function iy({page:i,...u}){let f=vv(),{nonce:c}=so(),{router:d}=ps(),h=A.useMemo(()=>mg(d.routes,i,d.basename),[d.routes,i,d.basename]);return h?(u.nonce==null&&c&&(u={...u,nonce:c}),f?A.createElement(cy,{page:i,matches:h,...u}):A.createElement(uy,{page:i,matches:h,...u})):null}function oy(i){let{manifest:u,routeModules:f}=so(),[c,d]=A.useState([]);return A.useEffect(()=>{let h=!1;return Iv(i,u,f).then(y=>{h||d(y)}),()=>{h=!0}},[i,u,f]),c}function cy({page:i,matches:u,...f}){let c=An(),{future:d}=so(),{basename:h}=ps(),y=A.useMemo(()=>{if(i===c.pathname+c.search+c.hash)return[];let N=zg(i,h,d.v8_trailingSlashAwareDataRequests,"rsc"),R=!1,O=[];for(let j of u)typeof j.route.shouldRevalidate=="function"?R=!0:O.push(j.route.id);return R&&O.length>0&&N.searchParams.set("_routes",O.join(",")),[N.pathname+N.search]},[h,d.v8_trailingSlashAwareDataRequests,i,c,u]);return A.createElement(A.Fragment,null,y.map(N=>A.createElement("link",{key:N,rel:"prefetch",as:"fetch",href:N,...f})))}function uy({page:i,matches:u,...f}){let c=An(),{future:d,manifest:h,routeModules:y}=so(),{basename:N}=ps(),{loaderData:R,matches:O}=ay(),j=A.useMemo(()=>ig(i,u,O,h,c,"data"),[i,u,O,h,c]),p=A.useMemo(()=>ig(i,u,O,h,c,"assets"),[i,u,O,h,c]),D=A.useMemo(()=>{if(i===c.pathname+c.search+c.hash)return[];let Y=new Set,L=!1;if(u.forEach(k=>{var Ce;let le=h.routes[k.route.id];!le||!le.hasLoader||(!j.some(ve=>ve.route.id===k.route.id)&&k.route.id in R&&((Ce=y[k.route.id])!=null&&Ce.shouldRevalidate)||le.hasClientLoader?L=!0:Y.add(k.route.id))}),Y.size===0)return[];let P=zg(i,N,d.v8_trailingSlashAwareDataRequests,"data");return L&&Y.size>0&&P.searchParams.set("_routes",u.filter(k=>Y.has(k.route.id)).map(k=>k.route.id).join(",")),[P.pathname+P.search]},[N,d.v8_trailingSlashAwareDataRequests,R,c,h,j,u,i,y]),q=A.useMemo(()=>ey(p,h),[p,h]),J=oy(p);return A.createElement(A.Fragment,null,D.map(Y=>A.createElement("link",{key:Y,rel:"prefetch",as:"fetch",href:Y,...f})),q.map(Y=>A.createElement("link",{key:Y,rel:"modulepreload",href:Y,...f})),J.map(({key:Y,link:L})=>A.createElement("link",{key:Y,nonce:f.nonce,...L,crossOrigin:L.crossOrigin??f.crossOrigin})))}function sy(...i){return u=>{i.forEach(f=>{typeof f=="function"?f(u):f!=null&&(f.current=u)})}}var fy=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{fy&&(window.__reactRouterVersion="7.18.8")}catch{}function dy({basename:i,children:u,useTransitions:f,window:c}){let d=A.useRef();d.current==null&&(d.current=Z0({window:c,v5Compat:!0}));let h=d.current,[y,N]=A.useState({action:h.action,location:h.location}),R=A.useCallback(O=>{f===!1?N(O):A.startTransition(()=>N(O))},[f]);return A.useLayoutEffect(()=>h.listen(R),[h,R]),A.createElement(Yv,{basename:i,children:u,location:y.location,navigationType:y.action,navigator:h,useTransitions:f})}var Ze=A.forwardRef(function({onClick:u,discover:f="render",prefetch:c="none",relative:d,reloadDocument:h,replace:y,mask:N,state:R,target:O,to:j,preventScrollReset:p,viewTransition:D,defaultShouldRevalidate:q,...J},Y){let{basename:L,navigator:P,useTransitions:k}=A.useContext(Ht),le=typeof j=="string"&&oo.test(j),Ce=_g(j,L);j=Ce.to;let ve=Cv(j,{relative:d}),Ae=An(),$=null;if(N){let U=ss(N,[],Ae.mask?Ae.mask.pathname:"/",!0);L!=="/"&&(U.pathname=U.pathname==="/"?L:Vt([L,U.pathname])),$=P.createHref(U)}let[re,tt,nt]=ry(c,J),ut=gy(j,{replace:y,mask:N,state:R,target:O,preventScrollReset:p,relative:d,viewTransition:D,defaultShouldRevalidate:q,useTransitions:k});function at(U){u&&u(U),U.defaultPrevented||ut(U)}let Pt=!(Ce.isExternal||h),Qt=(Pt?$:void 0)||Ce.absoluteURL||ve;fg(Qt);let Le=A.createElement("a",{...J,...nt,href:Qt,onClick:Pt?at:u,ref:sy(Y,tt),target:O,"data-discover":!le&&f==="render"?"true":void 0});return re&&!le?A.createElement(A.Fragment,null,Le,A.createElement(iy,{page:ve})):Le});Ze.displayName="Link";var os=A.forwardRef(function({"aria-current":u="page",caseSensitive:f=!1,className:c="",end:d=!1,style:h,to:y,viewTransition:N,children:R,...O},j){let p=Cr(y,{relative:O.relative}),D=An(),q=A.useContext(co),{navigator:J,basename:Y}=A.useContext(Ht),L=q!=null&&Sy(p)&&N===!0,P=J.encodeLocation?J.encodeLocation(p).pathname:p.pathname,k=D.pathname,le=q&&q.navigation&&q.navigation.location?q.navigation.location.pathname:null;f||(k=k.toLowerCase(),le=le?le.toLowerCase():null,P=P.toLowerCase()),le&&Y&&(le=Nn(le,Y)||le);const Ce=P!=="/"&&P.endsWith("/")?P.length-1:P.length;let ve=k===P||!d&&k.startsWith(P)&&k.charAt(Ce)==="/",Ae=le!=null&&(le===P||!d&&le.startsWith(P)&&le.charAt(P.length)==="/"),$={isActive:ve,isPending:Ae,isTransitioning:L},re=ve?u:void 0,tt;typeof c=="function"?tt=c($):tt=[c,ve?"active":null,Ae?"pending":null,L?"transitioning":null].filter(Boolean).join(" ");let nt=typeof h=="function"?h($):h;return A.createElement(Ze,{...O,"aria-current":re,className:tt,ref:j,style:nt,to:y,viewTransition:N},typeof R=="function"?R($):R)});os.displayName="NavLink";var my=A.forwardRef(({discover:i="render",fetcherKey:u,navigate:f,reloadDocument:c,replace:d,state:h,method:y=lo,action:N,onSubmit:R,relative:O,preventScrollReset:j,viewTransition:p,defaultShouldRevalidate:D,...q},J)=>{let{useTransitions:Y}=A.useContext(Ht),L=vy(),P=yy(N,{relative:O}),k=y.toLowerCase()==="get"?"get":"post",le=typeof N=="string"&&oo.test(N),Ce=ve=>{if(R&&R(ve),ve.defaultPrevented)return;ve.preventDefault();let Ae=ve.nativeEvent.submitter,$=(Ae==null?void 0:Ae.getAttribute("formmethod"))||y,re=()=>L(Ae||ve.currentTarget,{fetcherKey:u,method:$,navigate:f,replace:d,state:h,relative:O,preventScrollReset:j,viewTransition:p,defaultShouldRevalidate:D});Y&&f!==!1?A.startTransition(()=>re()):re()};return A.createElement("form",{ref:J,method:k,action:P,onSubmit:c?R:Ce,...q,"data-discover":!le&&i==="render"?"true":void 0})});my.displayName="Form";function hy(i){return`${i} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Og(i){let u=A.useContext(Ea);return ze(u,hy(i)),u}function gy(i,{target:u,replace:f,mask:c,state:d,preventScrollReset:h,relative:y,viewTransition:N,defaultShouldRevalidate:R,useTransitions:O}={}){let j=Rv(),p=An(),D=Cr(i,{relative:y});return A.useCallback(q=>{if(Qv(q,u)){q.preventDefault();let J=f!==void 0?f:_a(p)===_a(D),Y=()=>j(i,{replace:J,mask:c,state:d,preventScrollReset:h,relative:y,viewTransition:N,defaultShouldRevalidate:R});O?A.startTransition(()=>Y()):Y()}},[p,j,D,f,c,d,u,i,h,y,N,R,O])}var py=0,by=()=>`__${String(++py)}__`;function vy(){let{router:i}=Og("useSubmit"),{basename:u}=A.useContext(Ht),f=Hv(),c=i.fetch,d=i.navigate;return A.useCallback(async(h,y={})=>{let{action:N,method:R,encType:O,formData:j,body:p}=kv(h,u);if(y.navigate===!1){let D=y.fetcherKey||by();await c(D,f,y.action||N,{defaultShouldRevalidate:y.defaultShouldRevalidate,preventScrollReset:y.preventScrollReset,formData:j,body:p,formMethod:y.method||R,formEncType:y.encType||O,flushSync:y.flushSync})}else await d(y.action||N,{defaultShouldRevalidate:y.defaultShouldRevalidate,preventScrollReset:y.preventScrollReset,formData:j,body:p,formMethod:y.method||R,formEncType:y.encType||O,replace:y.replace,state:y.state,fromRouteId:f,flushSync:y.flushSync,viewTransition:y.viewTransition})},[c,d,u,f])}function yy(i,{relative:u}={}){let{basename:f}=A.useContext(Ht),c=A.useContext(un);ze(c,"useFormAction must be used inside a RouteContext");let[d]=c.matches.slice(-1),h={...Cr(i||".",{relative:u})},y=An();if(i==null){h.search=y.search;let R=new URLSearchParams(h.search),O=R.getAll("index");if(O.some(p=>p==="")){R.delete("index"),O.filter(D=>D).forEach(D=>R.append("index",D));let p=R.toString();h.search=p?`?${p}`:""}}(!i||i===".")&&d.route.index&&(h.search=h.search?h.search.replace(/^\?/,"?index&"):"?index"),f!=="/"&&(h.pathname=h.pathname==="/"?f:Vt([f,h.pathname]));let N=_a(h);return fg(N),N}function Sy(i,{relative:u}={}){let f=A.useContext(Eg);ze(f!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:c}=Og("useViewTransitionState"),d=Cr(i,{relative:u});if(!f.isTransitioning)return!1;let h=Nn(f.currentLocation.pathname,c)||f.currentLocation.pathname,y=Nn(f.nextLocation.pathname,c)||f.nextLocation.pathname;return io(d.pathname,y)!=null||io(d.pathname,h)!=null}const _y=[{to:"/",label:"Home"},{to:"/about",label:"About"},{to:"/learnings",label:"Learnings"},{to:"/assignments",label:"Assignments"},{to:"/projects",label:"Projects"},{to:"/devops",label:"DevOps"},{to:"/certificates",label:"Certificates"},{to:"/contact",label:"Contact"}];function Ty(){const[i,u]=A.useState(!1);return m.jsx("header",{className:"navbar",children:m.jsxs("div",{className:"container navbar-inner",children:[m.jsxs(os,{to:"/",className:"brand",onClick:()=>u(!1),children:[m.jsx("span",{className:"brand-dot","aria-hidden":"true"}),m.jsx("span",{children:"Thirta.dev"})]}),m.jsx("button",{type:"button",className:"nav-toggle","aria-expanded":i,"aria-label":"Toggle navigation menu",onClick:()=>u(f=>!f),children:i?"Close":"Menu"}),m.jsx("ul",{className:`nav-links ${i?"open":""}`,children:_y.map(f=>m.jsx("li",{children:m.jsx(os,{to:f.to,end:f.to==="/",className:({isActive:c})=>`nav-link ${c?"active":""}`,onClick:()=>u(!1),children:f.label})},f.to))})]})})}function xy(){return m.jsx("footer",{className:"footer",children:m.jsxs("div",{className:"container footer-inner",children:[m.jsxs("div",{children:[m.jsx("strong",{children:"T. Thirta Chandra"})," · KLE Technological University · 3rd Semester, CSE (Div F, Roll 629)"]}),m.jsxs("div",{className:"footer-links",children:[m.jsx("a",{href:"mailto:teluguthirta@gmail.com",children:"teluguthirta@gmail.com"}),m.jsx("a",{href:"https://github.com/Chandu337coder",target:"_blank",rel:"noreferrer",children:"GitHub"})]})]})})}function Ey({children:i}){return m.jsxs("div",{className:"app-shell",children:[m.jsx(Ty,{}),m.jsx("main",{className:"main-content",children:m.jsx("div",{className:"container",children:i})}),m.jsx(xy,{})]})}const Cy=[{to:"/learnings",title:"Learnings",desc:"HTML, CSS, JavaScript, Node.js, and React.js concepts & programs."},{to:"/assignments",title:"Assignments",desc:"Complete Web Technology lab programs with source code and previews."},{to:"/projects",title:"Projects",desc:"PILLPOINT, CivicFix, MLFQ Simulator, and Hospital Management System."},{to:"/devops",title:"DevOps",desc:"Git, GitHub workflow, Vite build pipeline, and deployment notes."},{to:"/certificates",title:"Certificates",desc:"Verified academic certificates and achievements."},{to:"/about",title:"About Me",desc:"Academic background, technical interests, and career goals."}];function Ry(){return m.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--space-xl)"},children:[m.jsxs("section",{className:"card",style:{padding:"clamp(1.75rem, 4vw, 3rem)"},children:[m.jsx("span",{className:"badge",children:"KLE Technological University · 3rd Semester, CSE"}),m.jsx("h1",{style:{fontSize:"clamp(2rem, 4.5vw, 3.25rem)",lineHeight:1.15,margin:"1rem 0 0.75rem"},children:"T. Thirta Chandra"}),m.jsx("p",{style:{fontSize:"1.2rem",color:"var(--accent-bright)",fontWeight:600,margin:"0 0 1rem"},children:"Aspiring Full Stack Developer"}),m.jsx("p",{style:{color:"var(--text-secondary)",maxWidth:"68ch",margin:"0 0 1.75rem"},children:"Welcome to my Web Technology academic portfolio (Division F, Roll No. 629). This platform documents my coursework across HTML5, CSS3, JavaScript, Node.js, Express, and React, alongside full-stack projects."}),m.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.75rem"},children:[m.jsx(Ze,{to:"/assignments",className:"btn btn-primary",children:"Explore Assignments"}),m.jsx(Ze,{to:"/projects",className:"btn btn-secondary",children:"View Projects"}),m.jsx("a",{href:"https://github.com/Chandu337coder",target:"_blank",rel:"noreferrer",className:"btn btn-secondary",children:"GitHub Profile"}),m.jsx("a",{href:"mailto:teluguthirta@gmail.com",className:"btn btn-secondary",children:"Email Me"})]})]}),m.jsxs("section",{children:[m.jsx("h2",{style:{fontSize:"1.4rem",marginBottom:"var(--space-md)"},children:"Portfolio Sections"}),m.jsx("div",{className:"grid-cards",children:Cy.map(i=>m.jsxs(Ze,{to:i.to,className:"card",children:[m.jsx("h3",{style:{margin:"0 0 0.5rem",color:"var(--accent-bright)",fontSize:"1.1rem"},children:i.title}),m.jsx("p",{style:{margin:0,color:"var(--text-secondary)",fontSize:"0.92rem"},children:i.desc})]},i.to))})]})]})}function jy(){return m.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--space-lg)"},children:[m.jsxs("section",{className:"card",style:{display:"flex",flexWrap:"wrap",gap:"var(--space-lg)",alignItems:"center"},children:[m.jsx("div",{"aria-label":"Profile image placeholder",style:{width:"112px",height:"112px",borderRadius:"50%",border:"2px solid var(--border-accent)",background:"var(--bg-elevated)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"2rem",fontWeight:700,color:"var(--accent-bright)",boxShadow:"var(--accent-glow)",flexShrink:0},children:"TC"}),m.jsxs("div",{style:{flex:1,minWidth:"240px"},children:[m.jsx("span",{className:"badge",children:"Aspiring Full Stack Developer"}),m.jsx("h1",{style:{margin:"0.75rem 0 0.35rem",fontSize:"clamp(1.75rem, 3vw, 2.25rem)"},children:"T. Thirta Chandra"}),m.jsx("p",{style:{margin:0,color:"var(--text-secondary)"},children:"KLE Technological University · School of Computer Science and Engineering · 3rd Semester, Division F · Roll Number: 629"})]})]}),m.jsxs("section",{className:"grid-cards",children:[m.jsxs("article",{className:"card",children:[m.jsx("h2",{style:{margin:"0 0 0.75rem",fontSize:"1.15rem",color:"var(--accent-bright)"},children:"Academic Profile"}),m.jsx("p",{style:{margin:0,color:"var(--text-secondary)",fontSize:"0.95rem"},children:"I am a 3rd Semester Computer Science and Engineering student at KLE Technological University (Division F, Roll No. 629), building a strong foundation in web technologies and full-stack software development."})]}),m.jsxs("article",{className:"card",children:[m.jsx("h2",{style:{margin:"0 0 0.75rem",fontSize:"1.15rem",color:"var(--accent-bright)"},children:"Technical Interests"}),m.jsx("p",{style:{margin:0,color:"var(--text-secondary)",fontSize:"0.95rem"},children:"Frontend interfaces with HTML5, CSS3, JavaScript, and React; backend APIs with Node.js and Express; and relational database integration with SQLite and SQL."})]}),m.jsxs("article",{className:"card",children:[m.jsx("h2",{style:{margin:"0 0 0.75rem",fontSize:"1.15rem",color:"var(--accent-bright)"},children:"Learning Journey"}),m.jsxs("p",{style:{margin:0,color:"var(--text-secondary)",fontSize:"0.95rem"},children:["Alongside university Web Technology lab coursework, I have completed"," ",m.jsx("strong",{style:{color:"var(--text-primary)"},children:"freeCodeCamp Responsive Web Design"})," and"," ",m.jsx("strong",{style:{color:"var(--text-primary)"},children:"The Odin Project Foundations"}),"."]})]})]})]})}function Ny(){return m.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--space-lg)"},children:[m.jsxs("section",{className:"card",children:[m.jsx("span",{className:"badge",children:"DevOps & Tooling"}),m.jsx("h1",{style:{margin:"0.75rem 0 0.5rem"},children:"DevOps"}),m.jsx("p",{style:{margin:0,color:"var(--text-secondary)",maxWidth:"68ch"},children:"Version control, build tooling, and deployment practices used across my Web Technology coursework and projects."})]}),m.jsxs("section",{className:"grid-cards",children:[m.jsxs("article",{className:"card",children:[m.jsx("h2",{style:{margin:"0 0 0.5rem",fontSize:"1.1rem",color:"var(--accent-bright)"},children:"Git & GitHub Workflow"}),m.jsxs("p",{style:{margin:0,color:"var(--text-secondary)",fontSize:"0.92rem"},children:["Source code is versioned and hosted on GitHub (",m.jsx("a",{href:"https://github.com/Chandu337coder",target:"_blank",rel:"noreferrer",style:{color:"var(--accent-bright)",textDecoration:"underline"},children:"Chandu337coder"}),") across repositories including ",m.jsx("code",{children:"mlfq-sim"}),", ",m.jsx("code",{children:"mlfq-simulation"}),", and"," ",m.jsx("code",{children:"dbm-connectivity"}),"."]})]}),m.jsxs("article",{className:"card",children:[m.jsx("h2",{style:{margin:"0 0 0.5rem",fontSize:"1.1rem",color:"var(--accent-bright)"},children:"Build & Deployment"}),m.jsxs("p",{style:{margin:0,color:"var(--text-secondary)",fontSize:"0.92rem"},children:["React + Vite applications are bundled for production with TypeScript type-checking (",m.jsx("code",{children:"tsc -b && vite build"}),"). Live deployments include CivicFix on Vercel with an Express API on Render."]})]}),m.jsxs("article",{className:"card",children:[m.jsx("h2",{style:{margin:"0 0 0.5rem",fontSize:"1.1rem",color:"var(--accent-bright)"},children:"DevOps Certificates"}),m.jsx("p",{style:{margin:"0 0 1rem",color:"var(--text-secondary)",fontSize:"0.92rem"},children:"No DevOps certificate files or terminal evidence were included in the supplied coursework archive. Verified DevOps certificates will be added here if supplied later."}),m.jsx(Ze,{to:"/certificates",className:"btn btn-secondary",children:"View Certificates"})]})]})]})}function Ay(){return m.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--space-lg)"},children:[m.jsxs("section",{className:"card",children:[m.jsx("span",{className:"badge",children:"Verified Achievements"}),m.jsx("h1",{style:{margin:"0.75rem 0 0.5rem"},children:"Certificates & Achievements"}),m.jsx("p",{style:{margin:0,color:"var(--text-secondary)",maxWidth:"68ch"},children:"Completed learning milestones. Original certificate PDFs/images are not present in the local workspace, so these are listed as text-based achievement entries without fabricated IDs or dates."})]}),m.jsxs("section",{className:"grid-cards",children:[m.jsxs("article",{className:"card",children:[m.jsx("span",{className:"badge",children:"Completed"}),m.jsx("h2",{style:{margin:"0.75rem 0 0.5rem",fontSize:"1.15rem",color:"var(--accent-bright)"},children:"freeCodeCamp — Responsive Web Design"}),m.jsx("p",{style:{margin:0,color:"var(--text-secondary)",fontSize:"0.92rem"},children:"Core curriculum covering semantic HTML5, CSS3 layout techniques, Flexbox, CSS Grid, and responsive principles."})]}),m.jsxs("article",{className:"card",children:[m.jsx("span",{className:"badge",children:"Completed"}),m.jsx("h2",{style:{margin:"0.75rem 0 0.5rem",fontSize:"1.15rem",color:"var(--accent-bright)"},children:"The Odin Project — Foundations"}),m.jsx("p",{style:{margin:0,color:"var(--text-secondary)",fontSize:"0.92rem"},children:"Foundational web development track covering Git, HTML, CSS, JavaScript fundamentals, and problem-solving."})]})]})]})}function wy(){return m.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--space-lg)"},children:[m.jsxs("section",{className:"card",children:[m.jsx("span",{className:"badge",children:"Get in Touch"}),m.jsx("h1",{style:{margin:"0.75rem 0 0.5rem"},children:"Contact"}),m.jsx("p",{style:{margin:0,color:"var(--text-secondary)",maxWidth:"68ch"},children:"Reach out directly via email or explore my repositories on GitHub."})]}),m.jsxs("section",{className:"grid-cards",children:[m.jsxs("article",{className:"card",children:[m.jsx("h2",{style:{margin:"0 0 0.5rem",fontSize:"1.15rem",color:"var(--accent-bright)"},children:"Email"}),m.jsx("p",{style:{margin:"0 0 1rem",color:"var(--text-secondary)",fontSize:"0.95rem"},children:"teluguthirta@gmail.com"}),m.jsx("a",{href:"mailto:teluguthirta@gmail.com",className:"btn btn-primary",children:"Send Email"})]}),m.jsxs("article",{className:"card",children:[m.jsx("h2",{style:{margin:"0 0 0.5rem",fontSize:"1.15rem",color:"var(--accent-bright)"},children:"GitHub"}),m.jsx("p",{style:{margin:"0 0 1rem",color:"var(--text-secondary)",fontSize:"0.95rem"},children:"github.com/Chandu337coder"}),m.jsx("a",{href:"https://github.com/Chandu337coder",target:"_blank",rel:"noreferrer",className:"btn btn-secondary",children:"Visit GitHub Profile"})]}),m.jsxs("article",{className:"card",children:[m.jsx("h2",{style:{margin:"0 0 0.5rem",fontSize:"1.15rem",color:"var(--accent-bright)"},children:"Academic Details"}),m.jsx("p",{style:{margin:0,color:"var(--text-secondary)",fontSize:"0.95rem"},children:"T. Thirta Chandra · KLE Technological University · School of Computer Science and Engineering · 3rd Semester, Division F · Roll No. 629"})]})]})]})}const zy=`<!DOCTYPE html>\r
<html>\r
<head>\r
    <title>Web Technologies Lab</title>\r
</head>\r
<body>\r
    Welcome to Web Technologies Lab\r
</body>\r
</html>\r
`,Oy=`<div id="definitions">\r
    <h2>Web Technology Terminology</h2>\r
    <dl>\r
        <dt>HTML</dt>\r
        <dd>HyperText Markup Language used to structure webpages.</dd>\r
\r
        <dt>CSS</dt>\r
        <dd>Cascading Style Sheets used to style webpages.</dd>\r
\r
        <dt>JavaScript</dt>\r
        <dd>Programming language used to make webpages interactive.</dd>\r
\r
        <dt>Node.js</dt>\r
        <dd>JavaScript runtime used for server-side development.</dd>\r
    </dl>\r
</div>\r
`,Dy=`<div id="schedule">\r
    <h2>Web Technologies Lab Schedule</h2>\r
    <table border="1">\r
        <tr>\r
            <th>Sl. No.</th>\r
            <th>Technology</th>\r
            <th>Activity</th>\r
        </tr>\r
        <tr>\r
            <td>1</td>\r
            <td>HTML, CSS, JavaScript</td>\r
            <td>Demonstration and Exercise</td>\r
        </tr>\r
        <tr>\r
            <td>2</td>\r
            <td>Node.js</td>\r
            <td>Backend Development</td>\r
        </tr>\r
        <tr>\r
            <td>3</td>\r
            <td>React</td>\r
            <td>Frontend Development</td>\r
        </tr>\r
        <tr>\r
            <td>4</td>\r
            <td>MERN</td>\r
            <td>Open-Ended Project</td>\r
        </tr>\r
    </table>\r
</div>\r
`,My=`<!DOCTYPE html>\r
<html>\r
<head>\r
    <title>Web Technologies Lab</title>\r
</head>\r
<body>\r
<header>\r
    <h1>Web Technologies Laboratory</h1>\r
    <nav>\r
        <a href="#about">About</a> |\r
        <a href="#technologies">Technologies</a> |\r
        <a href="#schedule">Schedule</a>\r
    </nav>\r
</header>\r
\r
<main>\r
    <section id="about">\r
        <h2>About the Lab</h2>\r
        <p>The Web Technologies Laboratory provides hands-on experience in frontend, backend and full-stack development.</p>\r
    </section>\r
\r
    <section id="technologies">\r
        <h2>Technologies Covered</h2>\r
        <ul>\r
            <li>HTML</li>\r
            <li>CSS</li>\r
            <li>JavaScript</li>\r
            <li>Node.js</li>\r
            <li>React</li>\r
        </ul>\r
    </section>\r
\r
    <article>\r
        <h2>Why Learn Web Development?</h2>\r
        <p>Web development skills allow engineers to build applications accessible through browsers across multiple platforms.</p>\r
    </article>\r
</main>\r
\r
<footer>\r
    <p>Web Technologies Lab - Department of CSE</p>\r
</footer>\r
</body>\r
</html>\r
`,Ly=`<section id="external-resource">\r
    <h2>External Web Resource</h2>\r
    <iframe\r
        src="https://www.example.com"\r
        width="700"\r
        height="350"\r
        title="Example Website">\r
    </iframe>\r
</section>\r
`,Uy=`<section id="registration">\r
    <h2>Student Registration</h2>\r
    <form>\r
        <label for="name">Student Name:</label>\r
        <input type="text" id="name" name="studentName">\r
        <br><br>\r
\r
        <label for="email">Email:</label>\r
        <input type="email" id="email" name="email">\r
        <br><br>\r
\r
        <label for="password">Password:</label>\r
        <input type="password" id="password" name="password">\r
    </form>\r
</section>\r
`,Hy=`<section id="registration">\r
<h2>Student Registration Form</h2>\r
<form>\r
    <label for="name">Student Name:</label>\r
    <input type="text" id="name" name="studentName">\r
    <br><br>\r
\r
    <label for="email">Email:</label>\r
    <input type="email" id="email" name="email">\r
    <br><br>\r
\r
    <p>Select Semester:</p>\r
    <input type="radio" id="sem3" name="semester" value="3">\r
    <label for="sem3">Semester III</label>\r
    <input type="radio" id="sem4" name="semester" value="4">\r
    <label for="sem4">Semester IV</label>\r
\r
    <p>Select Technologies Known:</p>\r
    <input type="checkbox" id="html" name="technology" value="HTML">\r
    <label for="html">HTML</label>\r
    <input type="checkbox" id="css" name="technology" value="CSS">\r
    <label for="css">CSS</label>\r
    <input type="checkbox" id="javascript" name="technology" value="JavaScript">\r
    <label for="javascript">JavaScript</label>\r
    <br><br>\r
\r
    <input type="submit" value="Register">\r
</form>\r
</section>\r
`,Py=`<form action="/register" method="post" target="_self" autocomplete="on">\r
    <label for="name">Student Name:</label>\r
    <input type="text" id="name" name="studentName" required>\r
    <br><br>\r
\r
    <label for="email">Email:</label>\r
    <input type="email" id="email" name="email" required>\r
    <br><br>\r
\r
    <input type="submit" value="Register">\r
</form>\r
`,By=`<!DOCTYPE html>\r
<html>\r
<head>\r
    <title>Web Technologies Lab</title>\r
</head>\r
<body>\r
    <h1>Web Technologies Laboratory</h1>\r
    <h2>HTML</h2>\r
    <h3>Introduction to Web Development</h3>\r
    <h4>Frontend Technologies</h4>\r
    <h5>Semester III</h5>\r
    <h6>Department of CSE</h6>\r
</body>\r
</html>\r
`,qy=`\r
<!DOCTYPE html>\r
<html>\r
<head>\r
    <title>Web Technologies Lab</title>\r
</head>\r
<body>\r
    <h1>Web Technologies Laboratory</h1>\r
    <h2>About the Laboratory</h2>\r
    <p>Web Technologies Lab introduces students to frontend and backend web development.</p>\r
    <p>\r
        Technologies covered:<br>\r
        HTML<br>\r
        CSS<br>\r
        JavaScript<br>\r
        Node.js<br>\r
        React\r
    </p>\r
</body>\r
</html>\r
`,Yy=`<!DOCTYPE html>\r
<html>\r
<head>\r
    <title>Web Technologies Lab</title>\r
</head>\r
<body>\r
    <h1>Web Technologies Laboratory</h1>\r
    <h2>About the Laboratory</h2>\r
    <p><strong>HTML</strong> is used to create the structure of a webpage.</p>\r
    <p><b>CSS</b> is used for styling and <i>JavaScript</i> provides interactivity.</p>\r
    <p>This laboratory focuses on <mark>Full-Stack Web Development</mark>.</p>\r
    <p>Example of superscript: 2<sup>3</sup> = 8</p>\r
    <p>Example of subscript: H<sub>2</sub>O</p>\r
</body>\r
</html>\r
`,Zy=`<!DOCTYPE html>\r
<html>\r
<head>\r
    <title>Web Technologies Lab</title>\r
</head>\r
<body>\r
    <h1 id="main-title" title="Web Technologies Laboratory">Web Technologies Laboratory</h1>\r
    <h2>About the Laboratory</h2>\r
    <p id="introduction"><strong>HTML</strong> creates the structure of webpages.</p>\r
    <p style="color:blue;">CSS controls the presentation of webpages.</p>\r
    <p style="font-size:20px;">JavaScript adds interactivity.</p>\r
</body>\r
</html>\r
`,Wy=`<!DOCTYPE html>\r
<html>\r
<head>\r
    <title>Web Technologies Lab</title>\r
</head>\r
<body>\r
    <h1 id="main-title">Web Technologies Laboratory</h1>\r
    <h2>About the Laboratory</h2>\r
    <p>HTML creates the structure of webpages.</p>\r
    <h2>Useful Links</h2>\r
    <p>\r
        Visit the <a href="https://www.kletech.ac.in" target="_blank">KLE Technological University Website</a>\r
    </p>\r
</body>\r
</html>\r
`,Gy=`<!DOCTYPE html>\r
<html>\r
<head>\r
    <title>Web Technologies Lab</title>\r
</head>\r
<body>\r
    <h1>Web Technologies Laboratory</h1>\r
    <p>HTML creates the structure of webpages.</p>\r
    <h2>Web Development</h2>\r
    <img src="webtechnology.jpg" alt="Web Technologies illustration" width="400" height="250">\r
    <h2>Useful Links</h2>\r
    <a href="https://www.kletech.ac.in">University Website</a>\r
</body>\r
</html>\r
`,Jy=`<!DOCTYPE html>\r
<html>\r
<head>\r
    <title>Web Technologies Lab</title>\r
</head>\r
<body>\r
    <div id="header">\r
        <h1>Web Technologies Laboratory</h1>\r
        <p>Semester III Engineering</p>\r
    </div>\r
\r
    <div id="about">\r
        <h2>About the Lab</h2>\r
        <p>The laboratory introduces students to full-stack web development.</p>\r
        <img src="webtechnology.jpg" alt="Web Technologies" width="350">\r
    </div>\r
\r
    <div id="resources">\r
        <h2>Useful Resources</h2>\r
        <a href="https://www.kletech.ac.in">University Website</a>\r
    </div>\r
</body>\r
</html>\r
`,Vy=`<div id="technologies">\r
    <h2>Technologies Covered</h2>\r
    <ul>\r
        <li>HTML</li>\r
        <li>CSS</li>\r
        <li>JavaScript</li>\r
        <li>TypeScript</li>\r
        <li>Node.js</li>\r
        <li>React</li>\r
    </ul>\r
\r
    <h2>Learning Sequence</h2>\r
    <ol>\r
        <li>Learn HTML</li>\r
        <li>Apply CSS</li>\r
        <li>Add JavaScript</li>\r
        <li>Develop Node.js Backend</li>\r
        <li>Build React Frontend</li>\r
        <li>Integrate Full-Stack Application</li>\r
    </ol>\r
</div>\r
`,Qy=`<!DOCTYPE html>\r
<html>\r
<head>\r
    <title>Web Technologies Lab Portal</title>\r
</head>\r
<body>\r
\r
<header>\r
    <h1 id="main-title" title="Web Technologies Laboratory">Web Technologies Laboratory</h1>\r
    <p><strong>Semester III Engineering</strong></p>\r
    <nav>\r
        <a href="#about">About</a> |\r
        <a href="#technologies">Technologies</a> |\r
        <a href="#schedule">Schedule</a> |\r
        <a href="#registration">Registration</a>\r
    </nav>\r
</header>\r
\r
<hr>\r
\r
<main>\r
<section id="about">\r
    <h2>About the Laboratory</h2>\r
    <p>\r
        The <strong>Web Technologies Lab</strong> introduces students to frontend,\r
        backend and <mark>full-stack web development</mark>.\r
    </p>\r
    <img src="webtechnology.jpg" alt="Web Technologies" width="400" title="Web Development">\r
</section>\r
\r
<section id="technologies">\r
    <h2>Technologies Covered</h2>\r
    <ul>\r
        <li>HTML</li>\r
        <li>CSS</li>\r
        <li>JavaScript</li>\r
        <li>TypeScript</li>\r
        <li>Node.js</li>\r
        <li>React</li>\r
    </ul>\r
\r
    <h3>Learning Sequence</h3>\r
    <ol>\r
        <li>HTML</li>\r
        <li>CSS</li>\r
        <li>JavaScript</li>\r
        <li>Node.js</li>\r
        <li>React</li>\r
        <li>MERN Application</li>\r
    </ol>\r
</section>\r
\r
<section>\r
    <h2>Terminology</h2>\r
    <dl>\r
        <dt>HTML</dt>\r
        <dd>Defines the structure of webpages.</dd>\r
        <dt>CSS</dt>\r
        <dd>Defines the presentation of webpages.</dd>\r
        <dt>JavaScript</dt>\r
        <dd>Adds behavior and interaction.</dd>\r
    </dl>\r
</section>\r
\r
<section id="schedule">\r
    <h2>Laboratory Schedule</h2>\r
    <table border="1">\r
        <tr>\r
            <th>Sl. No.</th>\r
            <th>Technology</th>\r
            <th>Activity</th>\r
        </tr>\r
        <tr>\r
            <td>1</td>\r
            <td>HTML / CSS / JavaScript</td>\r
            <td>Frontend Development</td>\r
        </tr>\r
        <tr>\r
            <td>2</td>\r
            <td>Node.js</td>\r
            <td>Backend Development</td>\r
        </tr>\r
        <tr>\r
            <td>3</td>\r
            <td>React</td>\r
            <td>Frontend Framework</td>\r
        </tr>\r
        <tr>\r
            <td>4</td>\r
            <td>MERN</td>\r
            <td>Full-Stack Project</td>\r
        </tr>\r
    </table>\r
</section>\r
\r
<section>\r
    <h2>External Resource</h2>\r
    <iframe src="https://www.example.com" width="600" height="300" title="External Web Resource"></iframe>\r
</section>\r
\r
<section id="registration">\r
    <h2>Student Registration</h2>\r
    <form action="/register" method="post" autocomplete="on">\r
        <label for="name">Student Name:</label>\r
        <input type="text" id="name" name="studentName" required>\r
        <br><br>\r
\r
        <label for="email">Email:</label>\r
        <input type="email" id="email" name="email" required>\r
        <br><br>\r
\r
        <p>Select Semester:</p>\r
        <input type="radio" id="sem3" name="semester" value="3">\r
        <label for="sem3">Semester III</label>\r
        <input type="radio" id="sem4" name="semester" value="4">\r
        <label for="sem4">Semester IV</label>\r
\r
        <p>Technologies Known:</p>\r
        <input type="checkbox" id="html" name="technology" value="HTML">\r
        <label for="html">HTML</label>\r
        <input type="checkbox" id="css" name="technology" value="CSS">\r
        <label for="css">CSS</label>\r
        <input type="checkbox" id="js" name="technology" value="JavaScript">\r
        <label for="js">JavaScript</label>\r
        <br><br>\r
\r
        <input type="submit" value="Register">\r
    </form>\r
</section>\r
</main>\r
\r
<hr>\r
<footer>\r
    <p>Web Technologies Laboratory<br>Department of Computer Science & Engineering</p>\r
</footer>\r
\r
</body>\r
</html>\r
`,Xy=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1">\r
    <title>Bootstrap Student Portal</title>\r
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">\r
</head>\r
<body>\r
    <h1>Hello Bootstrap</h1>\r
\r
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"><\/script>\r
</body>\r
</html>`,Ky=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Web Technologies Laboratory</title>\r
</head>\r
\r
<body>\r
\r
    <div class="container-fluid">\r
        <h1>Web Technologies Laboratory</h1>\r
        <p>Semester III Engineering</p>\r
    </div>\r
\r
</body>\r
</html>\r
`,ky=`<!DOCTYPE html>\r
<html>\r
<head>\r
    <title>CSS Laboratory</title>\r
</head>\r
<body>\r
    <h1 style="color: blue;">Web Technologies Laboratory</h1>\r
    <p style="color: green;">Welcome to CSS Programming.</p>\r
</body>\r
</html>\r
`,Fy=`<style>\r
body {\r
    font-family: Arial, sans-serif;\r
}\r
h1 {\r
    font-size: 36px;\r
    font-weight: bold;\r
    text-align: center;\r
}\r
h2 {\r
    font-size: 26px;\r
}\r
.description {\r
    font-size: 18px;\r
    font-style: italic;\r
    line-height: 1.5;\r
}\r
a {\r
    text-decoration: none;\r
}\r
</style>\r
\r
<p class="description">\r
    CSS provides complete control over the presentation of a webpage.\r
</p>\r
`,$y=`<style>\r
.card {\r
    width: 300px;\r
    padding: 20px;\r
    border: 2px solid navy;\r
    margin: 20px;\r
}\r
</style>\r
\r
<div class="card">\r
    <h2>HTML</h2>\r
    <p>HTML creates the structure of webpages.</p>\r
</div>`,Iy=`<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Card Box Model</title>\r
\r
    <style>\r
        * {\r
            box-sizing: border-box;\r
        }\r
\r
        .card {\r
            width: 300px;\r
            height: 180px;\r
            padding: 20px;\r
            margin: 20px;\r
            border: 2px solid navy;\r
            border-radius: 10px;\r
            background-color: white;\r
        }\r
    </style>\r
</head>\r
\r
<body>\r
\r
    <div class="card">\r
        <h2>My Card</h2>\r
        <p>\r
            This card demonstrates the CSS box model with padding,\r
            margin, borders, and rounded corners.\r
        </p>\r
    </div>\r
\r
</body>\r
</html>`,e1=`<!DOCTYPE html>\r
<html>\r
<head>\r
<title>Display Property</title>\r
<style>\r
.technology {\r
    display: inline-block;\r
    width: 150px;\r
    padding: 20px;\r
    margin: 10px;\r
    border: 1px solid gray;\r
    text-align: center;\r
}\r
</style>\r
</head>\r
<body>\r
<div class="technology">HTML</div>\r
<div class="technology">CSS</div>\r
<div class="technology">JavaScript</div>\r
</body>\r
</html>`,t1=`<style>\r
a {\r
    color: blue;\r
    text-decoration: none;\r
}\r
a:hover {\r
    color: red;\r
    text-decoration: underline;\r
}\r
</style>\r
\r
<a href="https://www.kletech.ac.in/">University Website</a>`,n1=`<!DOCTYPE html>\r
<html>\r
<head>\r
<title>Styled Form</title>\r
<style>\r
.form-container {\r
    width: 400px;\r
    padding: 20px;\r
    border: 1px solid #ccc;\r
    margin: 30px auto;\r
}\r
label {\r
    display: block;\r
    margin-top: 10px;\r
    font-weight: bold;\r
}\r
input[type="text"],\r
input[type="email"] {\r
    width: 100%;\r
    padding: 10px;\r
    margin-top: 5px;\r
    border: 1px solid #ccc;\r
}\r
button {\r
    margin-top: 15px;\r
    padding: 10px 20px;\r
    background-color: navy;\r
    color: white;\r
    border: none;\r
}\r
</style>\r
</head>\r
<body>\r
<div class="form-container">\r
<h2>Student Registration</h2>\r
<form>\r
    <label for="name">Name</label>\r
    <input type="text" id="name" name="name">\r
\r
    <label for="email">Email</label>\r
    <input type="email" id="email" name="email">\r
\r
    <button type="submit">Register</button>\r
</form>\r
</div>\r
</body>\r
</html>\r
`,l1=`<style>\r
button:hover {\r
    background-color: blue;\r
}\r
input:focus {\r
    border: 2px solid blue;\r
    outline: none;\r
}\r
button:disabled {\r
    background-color: gray;\r
    cursor: not-allowed;\r
}\r
</style>\r
\r
<input type="text" placeholder="Click here and type">\r
<button type="submit">Register</button>\r
<button disabled>Registration Closed</button>\r
`,a1=`<!DOCTYPE html>\r
<html>\r
<head>\r
    <title>Web Technologies Laboratory</title>\r
    <link rel="stylesheet" href="style.css">\r
</head>\r
<body>\r
    <h1>Web Technologies Laboratory</h1>\r
    <h2>CSS Laboratory</h2>\r
    <p class="highlight">Learning external CSS.</p>\r
</body>\r
</html>\r
`,r1=`<!DOCTYPE html>\r
<html>\r
<head>\r
    <title>Web Technologies Lab Portal</title>\r
    <link rel="stylesheet" href="style1.css">\r
</head>\r
<body>\r
\r
<header id="main-header">\r
    <h1>Web Technologies Laboratory</h1>\r
    <p>Semester III Engineering</p>\r
</header>\r
\r
<nav>\r
    <a href="#about">About</a>\r
    <a href="#technologies">Technologies</a>\r
    <a href="#registration">Registration</a>\r
</nav>\r
\r
<main>\r
\r
<section id="about" class="card">\r
    <h2>About the Laboratory</h2>\r
    <p>\r
        Web Technologies Laboratory introduces students to\r
        <strong>frontend and backend development.</strong>\r
    </p>\r
</section>\r
\r
<section id="technologies">\r
    <h2>Technologies Covered</h2>\r
\r
    <div class="technology">\r
        <h3>HTML</h3>\r
        <p>Page Structure</p>\r
    </div>\r
\r
    <div class="technology">\r
        <h3>CSS</h3>\r
        <p>Presentation</p>\r
    </div>\r
\r
    <div class="technology">\r
        <h3>JavaScript</h3>\r
        <p>Interactivity</p>\r
    </div>\r
</section>\r
\r
<section class="card">\r
    <h2>Useful Resources</h2>\r
    <a href="https://www.kletech.ac.in/">KLE Technological University</a><br><br>\r
    <a href="https://www.google.com">Google</a>\r
</section>\r
\r
<section id="registration" class="card">\r
    <h2>Student Registration</h2>\r
\r
    <form>\r
        <label for="name">Student Name</label>\r
        <input type="text" id="name" name="studentName" placeholder="Enter your name">\r
\r
        <label for="email">Email</label>\r
        <input type="email" id="email" name="email" placeholder="Enter your email">\r
\r
        <label>Semester</label>\r
        <input type="radio" name="semester" value="3"> Semester III\r
        <input type="radio" name="semester" value="4"> Semester IV\r
\r
        <label>Technologies Known</label>\r
        <input type="checkbox" name="technology" value="HTML"> HTML\r
        <input type="checkbox" name="technology" value="CSS"> CSS\r
\r
        <br><br>\r
        <button type="submit">Register</button>\r
        <button disabled>Registration Closed</button>\r
    </form>\r
</section>\r
\r
</main>\r
\r
<footer>\r
    <p>Web Technologies Laboratory</p>\r
</footer>\r
\r
</body>\r
</html>\r
`,i1=`<!DOCTYPE html>\r
<html>\r
<head>\r
    <title>CSS Laboratory</title>\r
    <style>\r
        h1 {\r
            color: blue;\r
        }\r
        p {\r
            color: green;\r
        }\r
    </style>\r
</head>\r
<body>\r
    <h1>Web Technologies Laboratory</h1>\r
    <p>Welcome to CSS Programming.</p>\r
</body>\r
</html>\r
`,o1=`<!DOCTYPE html>\r
<html>\r
<head>\r
<title>CSS Laboratory</title>\r
<style>\r
h1 {\r
    color: blue;\r
    text-align: center;\r
}\r
h2 {\r
    color: green;\r
}\r
p {\r
    color: black;\r
    font-size: 18px;\r
}\r
</style>\r
</head>\r
<body>\r
<h1>Web Technologies Laboratory</h1>\r
<h2>Introduction to CSS</h2>\r
<p>CSS is used to style and format webpages.</p>\r
<p>CSS controls colors, fonts, spacing, positioning and layout.</p>\r
</body>\r
</html>\r
`,c1=`<!DOCTYPE html>\r
<html>\r
<head>\r
<title>CSS Laboratory</title>\r
<style>\r
* {\r
    font-family: Arial;\r
}\r
h1 {\r
    color: blue;\r
    text-align: center;\r
}\r
h2 {\r
    color: green;\r
}\r
p {\r
    color: black;\r
    font-size: 18px;\r
}\r
</style>\r
</head>\r
<body>\r
<h1>Web Technologies Laboratory</h1>\r
<h2>Introduction to CSS</h2>\r
<p>CSS is used to style and format webpages.</p>\r
<p>CSS controls colors, fonts, spacing, positioning and layout.</p>\r
</body>\r
</html>`,u1=`<!DOCTYPE html>\r
<html>\r
<head>\r
<title>CSS Selectors</title>\r
<style>\r
* {\r
    font-family: Arial;\r
}\r
#main-title {\r
    color: navy;\r
    text-align: center;\r
}\r
#important {\r
    color: red;\r
    font-weight: bold;\r
}\r
</style>\r
</head>\r
<body>\r
<h1 id="main-title">Web Technologies Laboratory</h1>\r
<h2>Introduction to CSS</h2>\r
<p>CSS is used to style webpages.</p>\r
<p id="important">CSS separates presentation from HTML structure.</p>\r
</body>\r
</html>\r
`,s1=`<!DOCTYPE html>\r
<html>\r
<head>\r
<title>Class Selector</title>\r
<style>\r
* {\r
    font-family: Arial;\r
}\r
#main-title {\r
    color: navy;\r
    text-align: center;\r
}\r
.highlight {\r
    color: darkgreen;\r
    background-color: lightyellow;\r
}\r
</style>\r
</head>\r
<body>\r
<h1 id="main-title">Web Technologies Laboratory</h1>\r
<p class="highlight">HTML creates structure.</p>\r
<p class="highlight">CSS creates presentation.</p>\r
<p>JavaScript provides behaviour.</p>\r
</body>\r
</html>\r
`,f1=`\r
<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>CSS Example</title>\r
\r
    <style>\r
        h1, h2 {\r
            text-align: center;\r
            color: navy;\r
        }\r
\r
        p, li {\r
            font-size: 18px;\r
        }\r
    </style>\r
</head>\r
\r
<body>\r
\r
    <h1>Welcome to My Website</h1>\r
\r
    <h2>About Us</h2>\r
\r
    <p>\r
        This is a sample paragraph demonstrating the CSS styling.\r
    </p>\r
\r
    <h2>Features</h2>\r
\r
    <ul>\r
        <li>Easy to use</li>\r
        <li>Simple design</li>\r
        <li>Responsive layout</li>\r
    </ul>\r
\r
</body>\r
</html>`,d1=`<!DOCTYPE html>\r
<html>\r
<head>\r
<title>Attribute Selectors</title>\r
<style>\r
a[href="https://www.kletech.ac.in/"] {\r
    color: blue;\r
    text-decoration: underline;\r
}\r
\r
a[href="https://www.google.com"] {\r
    color: red;\r
    text-decoration: underline;\r
}\r
\r
button[disabled] {\r
    background-color: gray;\r
    color: white;\r
    cursor: not-allowed;\r
}\r
\r
input[type="text"] {\r
    border: 1px solid #ccc;\r
    padding: 5px;\r
}\r
\r
input[type="email"] {\r
    border: 2px solid blue;\r
    padding: 5px;\r
}\r
</style>\r
</head>\r
<body>\r
<h2>Useful Links</h2>\r
<a href="https://www.kletech.ac.in/">KLE Technological University</a><br><br>\r
<a href="https://www.google.com">Google</a>\r
\r
<h2>Student Details</h2>\r
<input type="text" placeholder="Enter your name"><br><br>\r
<input type="email" placeholder="Enter your email"><br><br>\r
<button disabled>Registration Closed</button>\r
</body>\r
</html>`,m1=`<style>\r
body {\r
    background-color: #f5f5f5;\r
}\r
h1 {\r
    color: navy;\r
}\r
.intro {\r
    background-color: lightblue;\r
    padding: 15px;\r
}\r
</style>\r
\r
<div class="intro">\r
    <h2>About CSS</h2>\r
    <p>CSS improves the presentation of webpages.</p>\r
</div>\r
`,h1=`* {\r
    font-family: Arial;\r
}\r
body {\r
    background-color: #f5f5f5;\r
}\r
h1 {\r
    color: navy;\r
    text-align: center;\r
}\r
h2 {\r
    color: green;\r
}\r
.highlight {\r
    background-color: lightyellow;\r
    padding: 15px;\r
    border: 1px solid orange;\r
}\r
\r
`,g1=`/* Universal Selector */\r
* {\r
    box-sizing: border-box;\r
    font-family: Arial, sans-serif;\r
}\r
\r
/* Element Selector */\r
body {\r
    margin: 0;\r
    background-color: #f4f6f8;\r
    color: #222;\r
}\r
\r
/* ID Selector */\r
#main-header {\r
    background-color: navy;\r
    color: white;\r
    text-align: center;\r
    padding: 25px;\r
}\r
\r
/* Grouping Selector */\r
h1, h2, h3 {\r
    margin-top: 0;\r
}\r
\r
/* Navigation */\r
nav {\r
    background-color: #eeeeee;\r
    text-align: center;\r
    padding: 15px;\r
}\r
\r
nav a {\r
    margin: 15px;\r
    color: navy;\r
    text-decoration: none;\r
    font-weight: bold;\r
}\r
\r
nav a:hover {\r
    color: red;\r
    text-decoration: underline;\r
}\r
\r
/* Main Content */\r
main {\r
    width: 90%;\r
    margin: auto;\r
}\r
\r
/* Class Selector */\r
.card {\r
    background-color: white;\r
    padding: 20px;\r
    margin: 20px 0;\r
    border: 1px solid #cccccc;\r
    border-radius: 8px;\r
}\r
\r
/* Technology Boxes */\r
.technology {\r
    display: inline-block;\r
    width: 30%;\r
    padding: 20px;\r
    margin: 1%;\r
    background-color: white;\r
    border: 1px solid #cccccc;\r
    text-align: center;\r
}\r
\r
/* Exact Attribute Selectors */\r
a[href="https://www.kletech.ac.in/"] {\r
    color: blue;\r
    text-decoration: underline;\r
}\r
\r
a[href="https://www.google.com"] {\r
    color: red;\r
    text-decoration: underline;\r
}\r
\r
/* Input Attribute Selectors */\r
input[type="text"],\r
input[type="email"] {\r
    display: block;\r
    width: 100%;\r
    padding: 10px;\r
    margin-top: 5px;\r
    margin-bottom: 15px;\r
    border: 1px solid #cccccc;\r
}\r
\r
/* Focus State */\r
input:focus {\r
    border: 2px solid navy;\r
    outline: none;\r
}\r
\r
/* Form Labels */\r
label {\r
    display: block;\r
    margin-top: 10px;\r
    margin-bottom: 5px;\r
    font-weight: bold;\r
}\r
\r
/* Button */\r
button {\r
    padding: 10px 20px;\r
    background-color: navy;\r
    color: white;\r
    border: none;\r
    cursor: pointer;\r
}\r
\r
/* Hover State */\r
button:hover {\r
    background-color: blue;\r
}\r
\r
/* Disabled Attribute Selector */\r
button[disabled] {\r
    background-color: gray;\r
    color: white;\r
    cursor: not-allowed;\r
}\r
\r
/* Footer */\r
footer {\r
    background-color: navy;\r
    color: white;\r
    text-align: center;\r
    padding: 15px;\r
    margin-top: 30px;\r
}\r
`,p1=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JavaScript Laboratory</title>
</head>
<body>
    <h1>Web Technologies Laboratory</h1>
<script src="script.js"><\/script>
</body>
</html>`,b1=`console.log("JavaScript is working");
`,v1=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JavaScript Output</title>
</head>
<body>
    <h1>Web Technologies Laboratory</h1>
<script src="script.js"><\/script>
</body>
</html>`,y1=`console.log("Welcome to JavaScript");
    document.write("<h2>Semester III Engineering</h2>");
`,S1=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JavaScript Comments</title>
</head>
<body>
    <h1>Web Technologies Laboratory</h1>
<script src="script.js"><\/script>
</body>
</html>`,_1=`// Display the course name
    document.write("<h2>Web Technologies</h2>");

    /* Display the semester
       of the student */
    document.write("<p>Semester III</p>");
`,T1=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JavaScript Variables</title>
</head>
<body>
    <h1>Student Information</h1>
    <p id="output"></p>
<script src="script.js"><\/script>
</body>
</html>`,x1=`var department = "Computer Science";
    let studentName = "Ananya";
    let semester = 3;
    const course = "Web Technologies";

    document.getElementById("output").textContent =
        studentName + " - Semester " + semester + " - " + course;

    console.log(department);
`,E1=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JavaScript Data Types</title>
</head>
<body>
    <h1>JavaScript Data Types</h1>
    <pre id="output"></pre>
<script src="script.js"><\/script>
</body>
</html>`,C1=`let studentName = "Rahul";
    let marks = 85;
    let passed = true;
    let technologies = ["HTML", "CSS", "JavaScript"];
    let student = { name: "Rahul", semester: 3 };
    let result = null;
    let attendance;

    document.getElementById("output").textContent =
        "studentName: " + typeof studentName + "\\n" +
        "marks: " + typeof marks + "\\n" +
        "passed: " + typeof passed + "\\n" +
        "technologies: " + typeof technologies + "\\n" +
        "student: " + typeof student + "\\n" +
        "attendance: " + attendance;
`,R1=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Number Operations</title>
</head>
<body>
    <h1>Marks Calculator</h1>
    <p id="output"></p>
<script src="script.js"><\/script>
</body>
</html>`,j1=`let htmlMarks = 80;
    let cssMarks = 85;
    let jsMarks = 90;

    let total = htmlMarks + cssMarks + jsMarks;
    let average = total / 3;
    let converted = Number("95");
    let integerValue = parseInt("42.7");
    let floatValue = parseFloat("42.7");

    document.getElementById("output").innerHTML =
        "Total = " + total + "<br>" +
        "Average = " + average.toFixed(2) + "<br>" +
        'Number("95") = ' + converted + "<br>" +
        'parseInt("42.7") = ' + integerValue + "<br>" +
        'parseFloat("42.7") = ' + floatValue;
`,N1=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Math Object</title>
</head>
<body>
    <h1>Math Object Demonstration</h1>
    <pre id="output"></pre>
<script src="script.js"><\/script>
</body>
</html>`,A1=`let marks = 84.7;
    let randomNumber = Math.floor(Math.random() * 10) + 1;

    document.getElementById("output").textContent =
        "round = " + Math.round(marks) + "\\n" +
        "floor = " + Math.floor(marks) + "\\n" +
        "ceil = " + Math.ceil(marks) + "\\n" +
        "max = " + Math.max(78, 90, 85) + "\\n" +
        "min = " + Math.min(78, 90, 85) + "\\n" +
        "random 1-10 = " + randomNumber + "\\n" +
        "sqrt(16) = " + Math.sqrt(16) + "\\n" +
        "pow(2,3) = " + Math.pow(2, 3) + "\\n" +
        "PI = " + Math.PI;
`,w1=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Special Values</title>
</head>
<body>
    <h1>Special JavaScript Values</h1>
    <pre id="output"></pre>
<script src="script.js"><\/script>
</body>
</html>`,z1=`let guide = null;
    let projectTitle;
    let invalidResult = "abc" / 2;

    document.getElementById("output").textContent =
        "guide = " + guide + "\\n" +
        "projectTitle = " + projectTitle + "\\n" +
        "invalidResult = " + invalidResult;
`,O1=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Operators</title>
</head>
<body>
    <h1>Eligibility Check</h1>
    <p id="output"></p>
<script src="script.js"><\/script>
</body>
</html>`,D1=`let marks = 75;
    let attendance = 80;
    let eligible = marks >= 40 && attendance >= 75;

    document.getElementById("output").innerHTML =
        "marks > 40 : " + (marks > 40) + "<br>" +
        '75 == "75" : ' + (marks == "75") + "<br>" +
        '75 === "75" : ' + (marks === "75") + "<br>" +
        "Eligible : " + eligible;
`,M1=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Decision Making</title>
</head>
<body>
    <h1>Grade Calculator</h1>
    <p id="result"></p>
<script src="script.js"><\/script>
</body>
</html>`,L1=`let marks = 82;
    let grade;

    if (marks >= 90) grade = "A+";
    else if (marks >= 75) grade = "A";
    else if (marks >= 60) grade = "B";
    else if (marks >= 40) grade = "Pass";
    else grade = "Needs Improvement";

    document.getElementById("result").textContent =
        "Marks: " + marks + " | Result: " + grade;
`,U1=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JavaScript Loops</title>
</head>
<body>
    <h1>Loop Demonstration</h1>
    <pre id="output"></pre>
<script src="script.js"><\/script>
</body>
</html>`,H1=`let text = "for loop:\\n";
    for (let i = 1; i <= 5; i++) {
        text += "Program " + i + "\\n";
    }

    text += "\\nwhile loop:\\n";
    let count = 1;
    while (count <= 5) {
        text += count + " ";
        count++;
    }

    document.getElementById("output").textContent = text;
`,P1=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JavaScript Arrays</title>
</head>
<body>
    <h1>Technologies</h1>
    <ul id="list"></ul>
<script src="script.js"><\/script>
</body>
</html>`,B1=`let technologies = ["HTML", "CSS", "Bootstrap", "JavaScript"];
    technologies.push("Node.js");

    let list = document.getElementById("list");
    for (let i = 0; i < technologies.length; i++) {
        let item = document.createElement("li");
        item.textContent = technologies[i];
        list.appendChild(item);
    }
`,q1=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JavaScript Strings</title>
</head>
<body>
    <h1>String Methods</h1>
    <pre id="output"></pre>
<script src="script.js"><\/script>
</body>
</html>`,Y1=`let course = "Web Technologies";
    let firstName = "Asha";
    let lastName = "Patil";

    document.getElementById("output").textContent =
        "length = " + course.length + "\\n" +
        "charAt(0) = " + course.charAt(0) + "\\n" +
        "indexOf(space) = " + course.indexOf(" ") + "\\n" +
        "substring = " + course.substring(0, 3) + "\\n" +
        "upper = " + course.toUpperCase() + "\\n" +
        "lower = " + course.toLowerCase() + "\\n" +
        "full name = " + firstName + " " + lastName;
`,Z1=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Split and Join</title>
</head>
<body>
    <h1>String Split and Join</h1>
    <p id="output"></p>
<script src="script.js"><\/script>
</body>
</html>`,W1=`let technologies = "HTML CSS Bootstrap JavaScript";
    let technologyArray = technologies.split(" ");
    technologyArray.reverse();
    let result = technologyArray.join(" | ");

    document.getElementById("output").textContent = result;
`,G1=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JavaScript Functions</title>
</head>
<body>
    <h1>Function Demonstration</h1>
    <p id="output"></p>
<script src="script.js"><\/script>
</body>
</html>`,J1=`function calculateTotal(html, css, javascript) {
        return html + css + javascript;
    }

    let total = calculateTotal(80, 85, 90);
    document.getElementById("output").textContent = "Total = " + total;
`,V1=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Popup Boxes</title>
</head>
<body>
    <h1>JavaScript Popup Boxes</h1>
    <button onclick="runPopups()">Run Example</button>
    <p id="output"></p>
<script src="script.js"><\/script>
</body>
</html>`,Q1=`function runPopups() {
        alert("Welcome to Web Technologies Lab");
        let continueValue = confirm("Do you want to continue?");
        let studentName = prompt("Enter your name");
        document.getElementById("output").textContent =
            "Confirm returned: " + continueValue +
            " | Name: " + studentName;
    }
`,X1=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JavaScript Events</title>
</head>
<body>
    <h1>Web Technologies Laboratory</h1>
    <button onclick="showMessage()">Click Me</button>
<script src="script.js"><\/script>
</body>
</html>`,K1=`function showMessage() {
        alert("Welcome to JavaScript Events");
    }
`,k1=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>getElementById</title>
</head>
<body>
    <h1 id="title">Web Technologies</h1>
    <button onclick="changeTitle()">Change Title</button>
<script src="script.js"><\/script>
</body>
</html>`,F1=`function changeTitle() {
        let heading = document.getElementById("title");
        heading.textContent = "JavaScript and DOM";
    }
`,$1=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DOM Properties</title>
</head>
<body>
    <h1>DOM Properties</h1>
    <input type="text" id="studentName" placeholder="Enter your name">
    <button onclick="displayName()">Display</button>
    <p id="output">Waiting for input...</p>
<script src="script.js"><\/script>
</body>
</html>`,I1=`function displayName() {
        let name = document.getElementById("studentName").value;
        let output = document.getElementById("output");
        output.innerHTML = "<b>Welcome " + name + "</b>";
        output.style.color = "green";
    }
`,e2=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>getElementsByName</title>
</head>
<body>
    <h1>Select Semester</h1>
    <input type="radio" name="semester" value="III"> Semester III
    <input type="radio" name="semester" value="IV"> Semester IV
    <button onclick="showSemester()">Show Semester</button>
    <p id="result"></p>
<script src="script.js"><\/script>
</body>
</html>`,t2=`function showSemester() {
        let semesters = document.getElementsByName("semester");
        let selected = "Not selected";
        for (let i = 0; i < semesters.length; i++) {
            if (semesters[i].checked) selected = semesters[i].value;
        }
        document.getElementById("result").textContent = "Semester: " + selected;
    }
`,n2=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>getElementsByClassName</title>
</head>
<body>
    <h1>Courses</h1>
    <p class="course">HTML</p>
    <p class="course">CSS</p>
    <p class="course">JavaScript</p>
    <button onclick="highlightCourses()">Highlight</button>
<script src="script.js"><\/script>
</body>
</html>`,l2=`function highlightCourses() {
        let courses = document.getElementsByClassName("course");
        for (let i = 0; i < courses.length; i++) {
            courses[i].style.backgroundColor = "lightyellow";
            courses[i].style.fontWeight = "bold";
        }
    }
`,a2=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>getElementsByTagName</title>
</head>
<body>
    <h1>KLE TECH</h1>
    <h2>Computer Science</h2>
    <p>School of Computer Science.</p>
    <p>Web Technologies Laboratory.</p>
    <button onclick="highlightPage()">Try It</button>
<script src="script.js"><\/script>
</body>
</html>`,r2=`function highlightPage() {
        let paragraphs = document.getElementsByTagName("p");
        for (let i = 0; i < paragraphs.length; i++) {
            paragraphs[i].style.backgroundColor = "green";
            paragraphs[i].style.color = "white";
        }

        let headings = document.getElementsByTagName("h1");
        headings[0].style.backgroundColor = "red";
        headings[0].style.color = "white";
    }
`,i2=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>querySelector</title>
</head>
<body>
    <h1 id="title">Modern DOM Selection</h1>
    <p class="course">HTML</p>
    <p class="course">CSS</p>
    <p class="course">JavaScript</p>
    <button onclick="changeCourses()">Change</button>
<script src="script.js"><\/script>
</body>
</html>`,o2=`function changeCourses() {
        document.querySelector("#title").style.color = "navy";
        let courses = document.querySelectorAll(".course");
        courses.forEach(function(course) {
            course.style.color = "blue";
        });
    }
`,c2=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>classList</title>
    <style>
    .highlight {
        background-color: yellow;
        color: darkblue;
        font-weight: bold;
        padding: 10px;
    }
    </style>
</head>
<body>
    <p id="message">Web Technologies Laboratory</p>
    <button onclick="highlight()">Toggle Highlight</button>
<script src="script.js"><\/script>
</body>
</html>`,u2=`function highlight() {
        document.getElementById("message").classList.toggle("highlight");
    }
`,s2=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Create and Remove Elements</title>
</head>
<body>
    <h1>Technology List</h1>
    <ul id="technologyList">
        <li>HTML</li>
        <li>CSS</li>
    </ul>
    <button onclick="addTechnology()">Add Technology</button>
    <button onclick="removeTechnology()">Remove Last</button>
<script src="script.js"><\/script>
</body>
</html>`,f2=`function addTechnology() {
        let item = document.createElement("li");
        item.textContent = "JavaScript";
        document.getElementById("technologyList").appendChild(item);
    }

    function removeTechnology() {
        let list = document.getElementById("technologyList");
        if (list.lastElementChild) {
            list.removeChild(list.lastElementChild);
        }
    }
`,d2=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Student Sign Up</title>
    <style>
    body { width: 60%; margin: auto; font-family: Arial; text-align: center; }
    input { width: 95%; height: 30px; margin-bottom: 10px; }
    button { background-color: blue; color: white; border: none; border-radius: 5px; padding: 8px 15px; }
    #error { color: red; font-weight: bold; }
    #success { color: green; font-weight: bold; }
    </style>
</head>
<body>
    <h1>KLE TECH</h1>
    <h2>Student Sign Up Form</h2>

    <form id="signupForm">
        <label for="email">Email</label><br>
        <input type="text" id="email" placeholder="Enter Email"><br>

        <label for="username">Username</label><br>
        <input type="text" id="username" placeholder="Username"><br>

        <label for="password">Password</label><br>
        <input type="password" id="password" placeholder="Enter Password"><br>

        <button type="submit">Register</button>
    </form>

    <p id="error"></p>
    <p id="success"></p>
<script src="script.js"><\/script>
</body>
</html>`,m2=`document.getElementById("signupForm").addEventListener("submit", function(event) {
        event.preventDefault();

        let email = document.getElementById("email").value.trim();
        let username = document.getElementById("username").value.trim();
        let password = document.getElementById("password").value;
        let error = document.getElementById("error");
        let success = document.getElementById("success");

        error.textContent = "";
        success.textContent = "";

        if (email === "" || username === "" || password === "") {
            error.textContent = "All fields are required.";
        } else if (!email.includes("@")) {
            error.textContent = "Enter a valid email address.";
        } else if (password.length < 6) {
            error.textContent = "Password must contain at least 6 characters.";
        } else {
            success.textContent = "Registration successful. Welcome " + username + "!";
        }
    });
`,h2=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>addEventListener</title>
</head>
<body>
    <h1>Web Technologies Laboratory</h1>
    <button id="messageButton">Show Message</button>
    <p id="message"></p>
<script src="script.js"><\/script>
</body>
</html>`,g2=`let button = document.getElementById("messageButton");
    button.addEventListener("click", showMessage);

    function showMessage() {
        document.getElementById("message").textContent =
            "Welcome to Web Technologies Laboratory";
    }
`,p2=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Web Technologies Student Portal</title>
    <style>
    body { font-family: Arial; margin: 30px; background-color: #f4f6f8; }
    header { background-color: navy; color: white; padding: 20px; text-align: center; }
    section { background-color: white; padding: 20px; margin-top: 20px; border-radius: 8px; }
    input, select { padding: 8px; margin: 5px; width: 250px; }
    input[type="radio"] { width: auto; }
    button { padding: 8px 15px; margin: 5px; cursor: pointer; }
    .course { padding: 10px; margin: 5px; border: 1px solid #cccccc; }
    .highlight { background-color: lightyellow; font-weight: bold; }
    .success { color: green; font-weight: bold; }
    .error { color: red; font-weight: bold; }
    </style>
</head>
<body>
    <header id="mainHeader">
        <h1>Web Technologies Laboratory</h1>
        <p>Semester III Engineering</p>
    </header>

    <section>
        <h2>Welcome</h2>
        <label for="studentName">Enter Student Name:</label>
        <input type="text" id="studentName">
        <button id="welcomeButton">Display Welcome Message</button>
        <p id="welcomeMessage"></p>
    </section>

    <section>
        <h2>Technologies</h2>
        <div id="courseList">
            <p class="course">HTML</p>
            <p class="course">CSS</p>
            <p class="course">Bootstrap</p>
            <p class="course">JavaScript</p>
        </div>
        <button id="highlightButton">Highlight Technologies</button>
        <button id="addCourseButton">Add Node.js</button>
    </section>

    <section>
        <h2>Marks</h2>
        <input type="number" id="htmlMarks" placeholder="HTML Marks">
        <input type="number" id="cssMarks" placeholder="CSS Marks">
        <input type="number" id="jsMarks" placeholder="JavaScript Marks">
        <button id="calculateButton">Calculate Result</button>
        <p id="marksResult"></p>
    </section>

    <section>
        <h2>Student Registration</h2>
        <form id="registrationForm">
            <input type="text" id="email" placeholder="Email"><br>
            <input type="text" id="username" placeholder="Username"><br>
            <input type="password" id="password" placeholder="Password"><br>
            <label>Semester:</label>
            <input type="radio" name="semester" value="III"> III
            <input type="radio" name="semester" value="IV"> IV<br><br>
            <button type="submit">Register</button>
        </form>
        <p id="registrationMessage"></p>
    </section>
<script src="script.js"><\/script>
</body>
</html>`,b2=`const courseName = "Web Technologies";
    let registeredStudents = 0;

    function displayWelcome() {
        let name = document.getElementById("studentName").value.trim();
        let output = document.getElementById("welcomeMessage");
        if (name === "") {
            output.textContent = "Please enter your name.";
            output.className = "error";
        } else {
            output.textContent = "Welcome " + name + " to " + courseName + "!";
            output.className = "success";
        }
    }

    document.getElementById("welcomeButton").addEventListener("click", displayWelcome);

    document.getElementById("highlightButton").addEventListener("click", function() {
        let courses = document.getElementsByClassName("course");
        for (let i = 0; i < courses.length; i++) {
            courses[i].classList.toggle("highlight");
        }
    });

    document.getElementById("addCourseButton").addEventListener("click", function() {
        let newCourse = document.createElement("p");
        newCourse.textContent = "Node.js";
        newCourse.className = "course";
        document.getElementById("courseList").appendChild(newCourse);
    });

    document.getElementById("calculateButton").addEventListener("click", function() {
        let html = Number(document.getElementById("htmlMarks").value);
        let css = Number(document.getElementById("cssMarks").value);
        let js = Number(document.getElementById("jsMarks").value);
        let total = html + css + js;
        let average = Number((total / 3).toFixed(2));
        let result;

        if (average >= 90) result = "Excellent";
        else if (average >= 75) result = "Very Good";
        else if (average >= 60) result = "Good";
        else if (average >= 40) result = "Pass";
        else result = "Needs Improvement";

        document.getElementById("marksResult").innerHTML =
            "<b>Total:</b> " + total + "<br>" +
            "<b>Average:</b> " + average + "<br>" +
            "<b>Result:</b> " + result;
    });

    document.getElementById("registrationForm").addEventListener("submit", function(event) {
        event.preventDefault();

        let email = document.getElementById("email").value.trim();
        let username = document.getElementById("username").value.trim();
        let password = document.getElementById("password").value;
        let output = document.getElementById("registrationMessage");
        let semesters = document.getElementsByName("semester");
        let selectedSemester = null;

        for (let i = 0; i < semesters.length; i++) {
            if (semesters[i].checked) selectedSemester = semesters[i].value;
        }

        if (email === "" || username === "" || password === "") {
            output.textContent = "Please complete all fields.";
            output.className = "error";
        } else if (!email.includes("@")) {
            output.textContent = "Enter a valid email.";
            output.className = "error";
        } else if (password.length < 6) {
            output.textContent = "Password must contain at least 6 characters.";
            output.className = "error";
        } else if (selectedSemester === null) {
            output.textContent = "Select a semester.";
            output.className = "error";
        } else {
            registeredStudents++;
            output.innerHTML =
                "Registration successful!<br>" +
                "Student: " + username + "<br>" +
                "Semester: " + selectedSemester + "<br>" +
                "Registered Students: " + registeredStudents;
            output.className = "success";
        }
    });
`,v2=`var http = require('http');\r
http.createServer(function (req, res) {\r
	 console.log("connecting");\r
    res.writeHead(200, {'Content-Type': 'text/html'});\r
	res.write("<body bgcolor='cyan'>");    \r
    res.write('Hello World!');   \r
    res.write("</body>"); \r
    res.end("<h1> good morning </h1>");    \r
}).listen(8080);`,y2=`var url = require('url');\r
var http = require('http');\r
function add(var1,var2)\r
{\r
	var ans;\r
	ans=var1+var2;\r
	return ans;\r
}\r
http.createServer(function (req, res) {\r
  res.writeHead(200, {'Content-Type': 'text/html'});\r
  var q = url.parse(req.url, true).query;\r
  var a=q.a;\r
  var b=q.b;\r
  a= parseInt(a);\r
  b= parseInt(b);\r
  var ans1 = add(a,b); \r
  res.write("The addition is " +ans1); \r
  res.end();\r
}).listen(8081);`,S2=`var url = require('url');\r
var http = require('http');\r
var dt = require('./mymodule.js');\r
\r
http.createServer(function (req, res) {\r
res.writeHead(200, {'Content-Type': 'text/html'});\r
  var q = url.parse(req.url, true).query;\r
  var a= q.a;\r
  var b= q.b;\r
   a = parseInt(a);\r
   b= parseInt(b);\r
  res.write("the addition is"+dt.add(a,b) +'<br>');\r
  res.write("the addition is" + dt.add(8,9) +'<br>');\r
  res.write("the subtraction is" + dt.sub(a,b) + "<br>");\r
  res.write("the subtraction is"+ dt.sub(8,9) +'<br>');\r
  res.write("the multiplication is " + dt.mul(a,b)+ "<br>");\r
  res.write("the division is"  + dt.div(a,b));\r
res.end();\r
}).listen(8081); \r
   `,_2=`var mysql = require('mysql');\r
var con = mysql.createConnection({\r
  host: "127.0.0.1",\r
  user: "root",\r
  password: ""\r
});\r
con.connect(function(err) {\r
  if (err) throw err;\r
  console.log("Connected!");\r
  con.query("CREATE DATABASE F2",function (err, result)\r
   {\r
    if (err) throw err;\r
    console.log("Database created");\r
  });\r
}); `,T2=`var mysql = require('mysql');\r
var con = mysql.createConnection({\r
  host: "127.0.0.1",\r
  user: "root",\r
  password: "",\r
  database: "f2"\r
});\r
con.connect(function(err) {\r
  if (err) throw err;\r
  console.log("Connected!");\r
  var sql = "CREATE TABLE student (roll int(5),per int(5),name varchar(30))";\r
  con.query(sql, function (err, result) {\r
    if (err) throw err;\r
    console.log("Table created");\r
  });\r
});`,x2=`var mysql = require('mysql');\r
\r
var con = mysql.createConnection({\r
  host: "127.0.0.1",\r
  user: "root",\r
  password: "",\r
  database: "f2"\r
});\r
con.connect(function(err) {\r
  if (err) throw err;\r
  console.log("Connected!");\r
  var sql = "INSERT INTO student (roll,per,name)VALUES (7,77,'susan')";\r
  con.query(sql, function (err, result) {\r
    if (err) throw err;\r
    console.log("1 record inserted");\r
  });\r
});`,E2=`var http = require('http');\r
var express = require('express');\r
var app = express();\r
var bodyParser = require('body-parser');\r
var urlencodedParser = bodyParser.urlencoded({ extended: true });\r
app.get('/values', function (req, res) {\r
var rr="<html>";\r
rr = rr+"<body>";\r
rr= rr+"<form method='post' action='addition' >";\r
rr = rr+"first number"+"<input type='text' name='one' value=' '>";\r
rr = rr+"second number"+"<input type='text' name='two' value=' '>";\r
rr = rr+"<input type='submit' name='t1' value='Add '>";\r
rr = rr+"</form>"\r
rr = rr+"</body>";\r
res.send(rr);\r
})\r
app.post('/addition', urlencodedParser, function (req, res){\r
  var a = req.body.one;\r
  var b= req.body.two;  \r
  a = parseInt(a);\r
  b= parseInt(b);\r
   var c = a+b; \r
  res.send("sum of "+a+" and "+b+" "+"is "+c);\r
 }).listen(9000);\r
 \r
 \r
 \r
 `,C2=`\r
var http = require("http");\r
var mysql = require('mysql');\r
var express = require('express');\r
var app = express();\r
var bodyParser = require('body-parser');\r
var urlencodedParser = bodyParser.urlencoded({ extended: true });\r
//---------------------------------------------//\r
   var con = mysql.createConnection({\r
  host: "127.0.0.1",\r
  user: "root",\r
  password: "",\r
  database: "c2"\r
});\r
\r
//-------------------------------------------//\r
app.get('/send', function (req, res) {\r
var rr="<html>";\r
rr = rr+"<body>";\r
rr=rr+"<form  method='post' action='thank' >";\r
rr = rr+"roll number"+"<input type='number' name='one' value=' '>";\r
rr = rr+"per "+"<input type='number' name='two' value=' '>";\r
rr = rr+"name "+"<input type='text' name='three' value=' '>";\r
rr = rr+"<input type='submit' name='t1' value='send '>";\r
rr = rr+"</form>";\r
rr = rr+"</body>";\r
res.send(rr);\r
\r
  \r
})\r
app.post('/thank', urlencodedParser, function (req, res){\r
  var reply='';\r
   roll = req.body.one;\r
  per=req.body.two;\r
  name=req.body.three;\r
  var sql =" insert into student(roll,per,name) values("+roll+","+per+","+"'"+name+"')";\r
//var sql =" insert into stud5(name,roll,per) values('"+name+"'"+","+roll+","+per+")";\r
//--------------------------------------------------------------------------------------//\r
con.connect(function(err) {\r
  if (err) throw err;\r
  console.log("Connected!");\r
});\r
con.query(sql, function (err, result) {\r
 if (err) throw err; \r
  res.write("rec inserted");\r
 });\r
\r
//------------------------------------------------------------------------------------//\r
 res.write("record inserted");\r
  res.end();\r
 }).listen(9003);`,R2=`var express = require('express');\r
var mysql = require('mysql');\r
var bodyParser = require('body-parser');\r
\r
var app = express(); \r
var urlencodedParser = bodyParser.urlencoded({extended:true});\r
\r
\r
var con = mysql.createConnection({\r
    host: "127.0.0.1",\r
    user: "root",\r
    password: "",\r
    database: "d1"\r
});\r
\r
con.connect(function(err){\r
    if(err) throw err;\r
    console.log("Connected to MySQL");\r
});\r
\r
\r
app.get('/send', function(req, res) {\r
    var rr = "<html>";\r
    rr += "<body>";\r
    rr += "<form method='POST' action='/thank'>";\r
   rr = rr+"name "+"<input type='text' name='one' value=' '>";\r
   rr = rr+"roll number"+"<input type='number' name='two' value=' '>";\r
    rr = rr+"percentage "+"<input type='number' name='three' value=' '>";\r
    rr += "<input type='submit' value='Send'>";\r
    rr += "</form>";\r
    rr += "<br><a href='/students'>View All Students</a>";\r
    rr += "</body></html>";\r
    res.send(rr);\r
});\r
\r
app.post('/thank', urlencodedParser, function(req, res) {\r
    name = req.body.one;\r
  roll=req.body.two;\r
  percentage=req.body.three;\r
  var sql =" insert into student(name,roll,percentage) values('"+name+"',"+roll+","+percentage+")";\r
\r
    con.query(sql, function(err, result) {\r
        if(err) throw err;\r
        console.log("Record inserted");\r
        res.send("Record inserted successfully: " + name + "<br><br><a href='/students'>View All Students</a>");\r
    });\r
});\r
\r
\r
app.get('/students', function(req, res) {\r
    var sql = "SELECT * FROM student";\r
\r
    con.query(sql, function(err, result) {\r
        if(err) throw err;\r
\r
        var html = "<html><body>";\r
        html += "<h2>All Students</h2>";\r
        html += "<table border='1' cellpadding='5'>";\r
        html += "<tr><th>Name</th><th>Roll</th><th>Percentage</th></tr>";\r
\r
        result.forEach(function(row) {\r
            html += "<tr>";\r
            html += "<td>" + row.Name + "</td>";\r
            html += "<td>" + row.roll + "</td>";\r
            html += "<td>" + row.percentage + "</td>";\r
            html += "</tr>";\r
        });\r
\r
        html += "</table><br>";\r
        html += "<a href='/send'>Go Back to Form</a>";\r
        html += "</body></html>";\r
\r
        res.send(html);\r
    });\r
});\r
\r
\r
app.listen(9000, function(){\r
    console.log("Server running at http://localhost:9000/send");\r
});\r
\r
`,j2=`exports.add=function(a,b)\r
{\r
	return a+b;\r
}\r
exports.sub=function(a,b)\r
{\r
	return a-b;\r
}\r
exports.mul = function(a,b)\r
{\r
	return a*b;\r
}\r
exports.div =function(a,b)\r
{\r
	return a/b;\r
}\r
`,N2=`#root {
  max-width: 1280px;
  margin: 0 auto;
  padding: 2rem;
  text-align: center;
}

.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.react:hover {
  filter: drop-shadow(0 0 2em #61dafbaa);
}

@keyframes logo-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: no-preference) {
  a:nth-of-type(2) .logo {
    animation: logo-spin infinite 20s linear;
  }
}

.card {
  padding: 2em;
}

.read-the-docs {
  color: #888;
}
`,A2=`import ConditionalComponent from './Components/ConditionalComponent.jsx'
import Counter from './Components/Counter.jsx'
import Form from './Components/Form.jsx'
import Fruits from './Components/Fruits.jsx'
import Message from './Components/Message.jsx'
import Array from './Components/Array.jsx'
//import ConditionalComponent from './Components/ConditionalComponent.jsx'
function App() {

    return (
      <div className="App">
          <Array/>
          <ConditionalComponent/>
          <Counter/>
          <Form/>
      </div>)
    
}

export default App
`,w2=`import Hello from './Components/Hello.jsx'

function App() {
  
const SeatNumbers=[1,3,5]
  return (
    <div className="App">
        <Hello name="Sindhu" Message="Hello" SeatNum={SeatNumbers}/>
    </div>
  )
}

export default App
`,z2=`:root {
  font-family: Inter, system-ui, Avenir, Helvetica, Arial, sans-serif;
  line-height: 1.5;
  font-weight: 400;

  color-scheme: light dark;
  color: rgba(255, 255, 255, 0.87);
  background-color: #242424;

  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  -webkit-text-size-adjust: 100%;
}

a {
  font-weight: 500;
  color: #646cff;
  text-decoration: inherit;
}
a:hover {
  color: #535bf2;
}

body {
  margin: 0;
  display: flex;
  place-items: center;
  min-width: 320px;
  min-height: 100vh;
}

h1 {
  font-size: 3.2em;
  line-height: 1.1;
}

button {
  border-radius: 8px;
  border: 1px solid transparent;
  padding: 0.6em 1.2em;
  font-size: 1em;
  font-weight: 500;
  font-family: inherit;
  background-color: #1a1a1a;
  cursor: pointer;
  transition: border-color 0.25s;
}
button:hover {
  border-color: #646cff;
}
button:focus,
button:focus-visible {
  outline: 4px auto -webkit-focus-ring-color;
}

@media (prefers-color-scheme: light) {
  :root {
    color: #213547;
    background-color: #ffffff;
  }
  a:hover {
    color: #747bff;
  }
  button {
    background-color: #f9f9f9;
  }
}
`,O2=`import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
`,D2=`.counter {
  font-size: 16px;
  padding: 5px 10px;
  border-radius: 5px;
  color: var(--accent);
  background: var(--accent-bg);
  border: 2px solid transparent;
  transition: border-color 0.3s;
  margin-bottom: 24px;

  &:hover {
    border-color: var(--accent-border);
  }
  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
}

.hero {
  position: relative;

  .base,
  .framework,
  .vite {
    inset-inline: 0;
    margin: 0 auto;
  }

  .base {
    width: 170px;
    position: relative;
    z-index: 0;
  }

  .framework,
  .vite {
    position: absolute;
  }

  .framework {
    z-index: 1;
    top: 34px;
    height: 28px;
    transform: perspective(2000px) rotateZ(300deg) rotateX(44deg) rotateY(39deg)
      scale(1.4);
  }

  .vite {
    z-index: 0;
    top: 107px;
    height: 26px;
    width: auto;
    transform: perspective(2000px) rotateZ(300deg) rotateX(40deg) rotateY(39deg)
      scale(0.8);
  }
}

#center {
  display: flex;
  flex-direction: column;
  gap: 25px;
  place-content: center;
  place-items: center;
  flex-grow: 1;

  @media (max-width: 1024px) {
    padding: 32px 20px 24px;
    gap: 18px;
  }
}

#next-steps {
  display: flex;
  border-top: 1px solid var(--border);
  text-align: left;

  & > div {
    flex: 1 1 0;
    padding: 32px;
    @media (max-width: 1024px) {
      padding: 24px 20px;
    }
  }

  .icon {
    margin-bottom: 16px;
    width: 22px;
    height: 22px;
  }

  @media (max-width: 1024px) {
    flex-direction: column;
    text-align: center;
  }
}

#docs {
  border-right: 1px solid var(--border);

  @media (max-width: 1024px) {
    border-right: none;
    border-bottom: 1px solid var(--border);
  }
}

#next-steps ul {
  list-style: none;
  padding: 0;
  display: flex;
  gap: 8px;
  margin: 32px 0 0;

  .logo {
    height: 18px;
  }

  a {
    color: var(--text-h);
    font-size: 16px;
    border-radius: 6px;
    background: var(--social-bg);
    display: flex;
    padding: 6px 12px;
    align-items: center;
    gap: 8px;
    text-decoration: none;
    transition: box-shadow 0.3s;

    &:hover {
      box-shadow: var(--shadow);
    }
    .button-icon {
      height: 18px;
      width: 18px;
    }
  }

  @media (max-width: 1024px) {
    margin-top: 20px;
    flex-wrap: wrap;
    justify-content: center;

    li {
      flex: 1 1 calc(50% - 8px);
    }

    a {
      width: 100%;
      justify-content: center;
      box-sizing: border-box;
    }
  }
}

#spacer {
  height: 88px;
  border-top: 1px solid var(--border);
  @media (max-width: 1024px) {
    height: 48px;
  }
}

.ticks {
  position: relative;
  width: 100%;

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: -4.5px;
    border: 5px solid transparent;
  }

  &::before {
    left: 0;
    border-left-color: var(--border);
  }
  &::after {
    right: 0;
    border-right-color: var(--border);
  }
}
`,M2=`import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
`,L2=`:root {
  --text: #6b6375;
  --text-h: #08060d;
  --bg: #fff;
  --border: #e5e4e7;
  --code-bg: #f4f3ec;
  --accent: #aa3bff;
  --accent-bg: rgba(170, 59, 255, 0.1);
  --accent-border: rgba(170, 59, 255, 0.5);
  --social-bg: rgba(244, 243, 236, 0.5);
  --shadow:
    rgba(0, 0, 0, 0.1) 0 10px 15px -3px, rgba(0, 0, 0, 0.05) 0 4px 6px -2px;

  --sans: system-ui, 'Segoe UI', Roboto, sans-serif;
  --heading: system-ui, 'Segoe UI', Roboto, sans-serif;
  --mono: ui-monospace, Consolas, monospace;

  font: 18px/145% var(--sans);
  letter-spacing: 0.18px;
  color-scheme: light dark;
  color: var(--text);
  background: var(--bg);
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  @media (max-width: 1024px) {
    font-size: 16px;
  }
}

@media (prefers-color-scheme: dark) {
  :root {
    --text: #9ca3af;
    --text-h: #f3f4f6;
    --bg: #16171d;
    --border: #2e303a;
    --code-bg: #1f2028;
    --accent: #c084fc;
    --accent-bg: rgba(192, 132, 252, 0.15);
    --accent-border: rgba(192, 132, 252, 0.5);
    --social-bg: rgba(47, 48, 58, 0.5);
    --shadow:
      rgba(0, 0, 0, 0.4) 0 10px 15px -3px, rgba(0, 0, 0, 0.25) 0 4px 6px -2px;
  }

  #social .button-icon {
    filter: invert(1) brightness(2);
  }
}

body {
  margin: 0;
}

#root {
  width: 1126px;
  max-width: 100%;
  margin: 0 auto;
  text-align: center;
  border-inline: 1px solid var(--border);
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
}

h1,
h2 {
  font-family: var(--heading);
  font-weight: 500;
  color: var(--text-h);
}

h1 {
  font-size: 56px;
  letter-spacing: -1.68px;
  margin: 32px 0;
  @media (max-width: 1024px) {
    font-size: 36px;
    margin: 20px 0;
  }
}
h2 {
  font-size: 24px;
  line-height: 118%;
  letter-spacing: -0.24px;
  margin: 0 0 8px;
  @media (max-width: 1024px) {
    font-size: 20px;
  }
}
p {
  margin: 0;
}

code,
.counter {
  font-family: var(--mono);
  display: inline-flex;
  border-radius: 4px;
  color: var(--text-h);
}

code {
  font-size: 15px;
  line-height: 135%;
  padding: 4px 8px;
  background: var(--code-bg);
}
`,U2=`import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
`,H2=`import { useState } from 'react';
import Hello from './components/Hello.jsx';
import Cards from './components/Cards.jsx';
import Counter from './components/Counter.jsx';
import Students from './components/Students.jsx';
import Registration from './components/Registration.jsx';
import Users from './components/Users.jsx';
import RouterDemo from './components/RouterDemo.jsx';
import Dashboard from './components/Dashboard.jsx';

const programs = [
  { title: '01 JSX', Component: Hello },
  { title: '02 Components and props', Component: Cards },
  { title: '03 State, events and conditions', Component: Counter },
  { title: '04 Lists and array updates', Component: Students },
  { title: '05 Controlled form and object state', Component: Registration },
  { title: '06 Effect and API fetch', Component: Users },
  { title: '07 React Router', Component: RouterDemo },
  { title: '08 Integrated student dashboard', Component: Dashboard },
];

export default function App() {
  const [selected, setSelected] = useState(0);
  const Demo = programs[selected].Component;
  return <main>
    <header><p className="eyebrow">III SEMESTER • REACT WORKSHOP</p><h1>React workshop</h1><p>Eight programs, one project</p></header>
    <label>Choose program <select value={selected} onChange={e => setSelected(Number(e.target.value))}>
      {programs.map((p, i) => <option key={p.title} value={i}>{p.title}</option>)}
    </select></label>
    <section className="demo"><h2>{programs[selected].title}</h2><Demo key={selected}/></section>
    {selected === 6 && <p><a href="/router/">Open BrowserRouter demonstration</a> to observe actual URL changes.</p>}
  </main>;
}
`,P2=`import StudentCard from './StudentCard.jsx';
export default function Cards() {
  return <><StudentCard name="Ravi" dept="CSE" />
    <StudentCard name="Asha" dept="ECE" /></>;
}
`,B2=`import { useState } from 'react';
export default function Counter() {
  const [count, setCount] = useState(0);
  return <><h2>Count: {count}</h2>
    <button onClick={() => setCount(c => c + 1)}>+</button>
    <button onClick={() => setCount(c => Math.max(0,c - 1))}>-</button>
    <button onClick={() => setCount(0)}>Reset</button>
    <p>{count >= 5 ? 'Target reached' : count === 0 ? 'Start!' : 'Keep going'}</p></>;
}
`,q2=`import { MemoryRouter, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';
import Registration from './Registration';
import StudentCard from './StudentCard.jsx';
export default function Dashboard() {
  const [students,setStudents] = useState([{id:1,name:'Asha',dept:'CSE'}]);
  const [query,setQuery] = useState('');
  const visible = students.filter(s => s.name.toLowerCase().includes(query.toLowerCase()));
  return <MemoryRouter><h2>Student Management Dashboard</h2>
    <nav><Link to="/">Home</Link> | <Link to="/students">Students</Link> | <Link to="/register">Register</Link> | <Link to="/about">About</Link></nav>
    <Routes><Route path="/" element={<p>Total students: {students.length}</p>}/>
    <Route path="/register" element={<Registration onAdd={s => setStudents(a => [...a,s])}/>}/>
    <Route path="/about" element={<p>Third semester engineering student portal</p>}/>
    <Route path="/students" element={<>
    <p>Total students: {students.length}</p>
    <input aria-label="Search students" placeholder="Search" value={query} onChange={e => setQuery(e.target.value)}/>
    {visible.map(s => <div className="record" key={s.id}><StudentCard {...s}/><button onClick={() => setStudents(a => a.filter(x => x.id !== s.id))}>Remove</button></div>)}
    {!visible.length && <p>No matches</p>}</>}/>
    <Route path="*" element={<p>Page not found</p>}/></Routes></MemoryRouter>;
}
`,Y2=`export default function Hello() {
  const name = 'Anita';
  return <><h2>Hello, {name}!</h2><p>Welcome to React.</p></>;
}
`,Z2=`import { BrowserRouter, MemoryRouter, Routes, Route, Link } from 'react-router-dom';
export default function RouterDemo({ standalone = false }) {
  const Router = standalone ? BrowserRouter : MemoryRouter;
  return <Router {...(standalone ? {basename: "/router"} : {})}><nav><Link to="/">Home</Link> | <Link to="/students">Students</Link> | <Link to="/about">About</Link></nav>
    <Routes>
      <Route path="/" element={<h2>Welcome to the student portal</h2>}/>
      <Route path="/students" element={<h2>Student directory</h2>}/>
      <Route path="/about" element={<h2>About our department</h2>}/>
      <Route path="*" element={<p>Page not found</p>}/>
    </Routes></Router>;
}
`,W2=`export default function StudentCard({ name, dept }) {
  return <article className="student-card"><strong>{name}</strong><p>{dept}</p></article>;
}
`,G2=`import { useState } from 'react';
import StudentCard from './StudentCard.jsx';
export default function Students() {
  const [students, setStudents] = useState([
    {id: 1, name: 'Sanjana', dept: 'CSE'},
    {id: 2, name: 'Sami', dept: 'ECE'}]);
  const [query, setQuery] = useState('');
  const visible = students.filter(s => s.name.toLowerCase().includes(query.toLowerCase()));
  return <><input aria-label="Search" value={query} onChange={e => setQuery(e.target.value)} />
    <button onClick={() => setStudents(a => [...a,{id: crypto.randomUUID(),name:'New student',dept:'CSE'}])}>Add sample</button>
    {visible.map(s => <div className="record" key={s.id}><StudentCard {...s}/>
      <button onClick={() => setStudents(a => a.filter(x => x.id !== s.id))}>Remove</button>
      <button onClick={() => setStudents(a => a.map(x => x.id === s.id ? {...x,dept:'CSE'} : x))}>Set CSE</button></div>)}
    {visible.length === 0 && <p>No matches</p>}</>;
}
`,J2=`import { useEffect,useState } from 'react';
export default function Users() {
  const [users,setUsers] = useState([]);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState('');
  const [local,setLocal] = useState(true);
  useEffect(() => {
    const controller = new AbortController();
    fetch(local ? \`\${import.meta.env.BASE_URL}users.json\` : 'https://jsonplaceholder.typicode.com/users', {signal:controller.signal})
      .then(r => {if(!r.ok) throw Error('Request failed'); return r.json();})
      .then(data => {if (!controller.signal.aborted) setUsers(data);}).catch(e => {if(!controller.signal.aborted && e.name !== 'AbortError') setError(e.message);})
      .finally(() => {if(!controller.signal.aborted) setLoading(false);});
    return () => controller.abort();
  },[local]);
  return <><button onClick={() => {setLoading(true); setError(''); setLocal(v => !v);}}>{local ? 'Try live API' : 'Use local JSON'}</button>
    {loading ? <p>Loading...</p> : error ? <p role="alert">{error}</p> : <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>}</>;
}
`,V2="*{box-sizing:border-box}body{margin:0;background:#eef4f7;color:#173047;font:16px/1.6 system-ui,sans-serif}main{max-width:900px;margin:32px auto;padding:24px}header{background:#173047;color:white;padding:24px;border-radius:12px;margin-bottom:24px}h1,h2,p{margin-top:0}.eyebrow{font-size:12px;letter-spacing:2px;color:#9ce5df}.demo{background:white;border:1px solid #d4e0e7;border-radius:12px;padding:24px;margin-top:20px}label{display:block;margin:12px 0}input,select,button{font:inherit;padding:8px 12px;border:1px solid #9cb1bf;border-radius:6px;max-width:100%}input,select{background:white;color:#173047}button{background:#086b70;color:white;cursor:pointer;margin:4px}button:hover{background:#07565a}a{color:#086b70}nav{margin:12px 0 20px}nav a{padding:6px}.student-card,.record{border:1px solid #d4e0e7;padding:12px;border-radius:8px;margin:10px 0}.student-card p{margin:0}.record .student-card{border:0;margin:0;padding:0}form input,form select{display:block;width:100%;max-width:420px}",Q2=`import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import RouterDemo from './components/RouterDemo.jsx';
import './index.css';

const path = window.location.pathname;
const standalone = path === '/router' || path.startsWith('/router/');
createRoot(document.getElementById('root')).render(
  <StrictMode>{standalone ? <main><a href="/">Back to workshop</a><h1>BrowserRouter demo</h1><RouterDemo standalone /></main> : <App />}</StrictMode>
);
`,X2=`.counter {
  font-size: 16px;
  padding: 5px 10px;
  border-radius: 5px;
  color: var(--accent);
  background: var(--accent-bg);
  border: 2px solid transparent;
  transition: border-color 0.3s;
  margin-bottom: 24px;

  &:hover {
    border-color: var(--accent-border);
  }
  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
}

.hero {
  position: relative;

  .base,
  .framework,
  .vite {
    inset-inline: 0;
    margin: 0 auto;
  }

  .base {
    width: 170px;
    position: relative;
    z-index: 0;
  }

  .framework,
  .vite {
    position: absolute;
  }

  .framework {
    z-index: 1;
    top: 34px;
    height: 28px;
    transform: perspective(2000px) rotateZ(300deg) rotateX(44deg) rotateY(39deg)
      scale(1.4);
  }

  .vite {
    z-index: 0;
    top: 107px;
    height: 26px;
    width: auto;
    transform: perspective(2000px) rotateZ(300deg) rotateX(40deg) rotateY(39deg)
      scale(0.8);
  }
}

#center {
  display: flex;
  flex-direction: column;
  gap: 25px;
  place-content: center;
  place-items: center;
  flex-grow: 1;

  @media (max-width: 1024px) {
    padding: 32px 20px 24px;
    gap: 18px;
  }
}

#next-steps {
  display: flex;
  border-top: 1px solid var(--border);
  text-align: left;

  & > div {
    flex: 1 1 0;
    padding: 32px;
    @media (max-width: 1024px) {
      padding: 24px 20px;
    }
  }

  .icon {
    margin-bottom: 16px;
    width: 22px;
    height: 22px;
  }

  @media (max-width: 1024px) {
    flex-direction: column;
    text-align: center;
  }
}

#docs {
  border-right: 1px solid var(--border);

  @media (max-width: 1024px) {
    border-right: none;
    border-bottom: 1px solid var(--border);
  }
}

#next-steps ul {
  list-style: none;
  padding: 0;
  display: flex;
  gap: 8px;
  margin: 32px 0 0;

  .logo {
    height: 18px;
  }

  a {
    color: var(--text-h);
    font-size: 16px;
    border-radius: 6px;
    background: var(--social-bg);
    display: flex;
    padding: 6px 12px;
    align-items: center;
    gap: 8px;
    text-decoration: none;
    transition: box-shadow 0.3s;

    &:hover {
      box-shadow: var(--shadow);
    }
    .button-icon {
      height: 18px;
      width: 18px;
    }
  }

  @media (max-width: 1024px) {
    margin-top: 20px;
    flex-wrap: wrap;
    justify-content: center;

    li {
      flex: 1 1 calc(50% - 8px);
    }

    a {
      width: 100%;
      justify-content: center;
      box-sizing: border-box;
    }
  }
}

#spacer {
  height: 88px;
  border-top: 1px solid var(--border);
  @media (max-width: 1024px) {
    height: 48px;
  }
}

.ticks {
  position: relative;
  width: 100%;

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: -4.5px;
    border: 5px solid transparent;
  }

  &::before {
    left: 0;
    border-left-color: var(--border);
  }
  &::after {
    right: 0;
    border-right-color: var(--border);
  }
}
`,K2=`import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Display from './components/Display'
import Student from './components/Student'
import './App.css'
import Counter from './components/Counter'
import StudentArray from './components/StudentArray'
import StudentForm from './components/StudentForm'
import { BrowserRouter,Routes,Route,Link } from 'react-router-dom'
function App() {
  return (
    <>
     <div>
          <BrowserRouter>
            <h1>React Router Example</h1>
            <nav>
                <Link to="/">Home</Link> | 
                <Link to="/Counter">Counter</Link> | 
                <Link to="/StudentArray">StudentArray</Link>
            </nav>
            <Routes>
                <Route path="/" element={<Display />} />
                <Route path="/Counter" element={<Counter />} />
                <Route path="/StudentArray" element={<StudentArray />} />
            </Routes>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
`,k2=`import {useState} from 'react';\r
\r
function Counter()\r
{   const [count,setCount]=useState(0);\r
    const handleClick=()=>alert('Button Clicked');\r
    return(\r
        <>\r
        <div>\r
         <p>Count:{count}</p>\r
         <button onClick={()=>setCount(count+1)}>+</button>\r
         <button onClick={()=>setCount(count-1)}>-</button>\r
         <button onClick={()=>setCount(0)}>Reset</button>\r
         <button onClick={handleClick}>Click me</button>\r
         <label>Name</label>\r
         <input onChange={(e)=>console.log(e.target.value)}></input>\r
        </div>\r
        </>\r
    )\r
}\r
export default Counter`,F2=`function Display({name,branch}){\r
  \r
    return(\r
    <>\r
      <div>\r
        <p>This is {name} from {branch}</p>\r
      </div>\r
    </>\r
    )\r
}\r
export default Display`,$2=`function Student()\r
{   const name="Raj";\r
    return(\r
        <>\r
        <div>This is {name}</div>\r
        </>\r
    )\r
}\r
\r
export default Student`,I2=`function StudentArray()\r
{  const students=[\r
    { id:1,name:'Raj'},\r
    {id:2,name:'Simran'},\r
    {id:3, name:'Sanjana'}]\r
    return(\r
        <>\r
          <div>\r
           <ul>\r
            {students.map(s=><li key={s.id}>{s.name}</li>)}\r
           </ul>\r
          </div>\r
        </>\r
    )\r
}\r
export default StudentArray`,eS=`import React, { useState } from "react";\r
\r
function StudentForm() {\r
  const [name, setName] = useState("");\r
  const [dbms, setDbms] = useState("");\r
  const [wt, setWt] = useState("");\r
  const [se, setSe] = useState("");\r
  const [total, setTotal] = useState(null);\r
\r
  function calculateTotal() {\r
    let sum = Number(dbms) + Number(wt) + Number(se);\r
    setTotal(sum);\r
  }\r
\r
  return (\r
    <div>\r
      <h2>Student Marks Entry</h2>\r
\r
      <label>Student Name:</label>\r
      <input\r
        type="text"\r
        value={name}\r
        onChange={(e) => setName(e.target.value)}\r
      />\r
\r
      <br /><br />\r
\r
      <label>DBMS:</label>\r
      <input\r
        type="number"\r
        value={dbms}\r
        onChange={(e) => setDbms(e.target.value)}\r
      />\r
\r
      <br /><br />\r
\r
      <label>WT:</label>\r
      <input\r
        type="number"\r
        value={wt}\r
        onChange={(e) => setWt(e.target.value)}\r
      />\r
\r
      <br /><br />\r
\r
      <label>SE:</label>\r
      <input\r
        type="number"\r
        value={se}\r
        onChange={(e) => setSe(e.target.value)}\r
      />\r
\r
      <br /><br />\r
\r
      <button onClick={calculateTotal}>\r
        Calculate Total\r
      </button>\r
\r
      {total !== null && (\r
        <div>\r
          <h3>Student Details</h3>\r
          <p>Name: {name}</p>\r
          <p>Total Marks: {total}</p>\r
        </div>\r
      )}\r
    </div>\r
  );\r
}\r
export default StudentForm;`,tS=`:root {
  --text: #6b6375;
  --text-h: #08060d;
  --bg: #fff;
  --border: #e5e4e7;
  --code-bg: #f4f3ec;
  --accent: #aa3bff;
  --accent-bg: rgba(170, 59, 255, 0.1);
  --accent-border: rgba(170, 59, 255, 0.5);
  --social-bg: rgba(244, 243, 236, 0.5);
  --shadow:
    rgba(0, 0, 0, 0.1) 0 10px 15px -3px, rgba(0, 0, 0, 0.05) 0 4px 6px -2px;

  --sans: system-ui, 'Segoe UI', Roboto, sans-serif;
  --heading: system-ui, 'Segoe UI', Roboto, sans-serif;
  --mono: ui-monospace, Consolas, monospace;

  font: 18px/145% var(--sans);
  letter-spacing: 0.18px;
  color-scheme: light dark;
  color: var(--text);
  background: var(--bg);
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  @media (max-width: 1024px) {
    font-size: 16px;
  }
}

@media (prefers-color-scheme: dark) {
  :root {
    --text: #9ca3af;
    --text-h: #f3f4f6;
    --bg: #16171d;
    --border: #2e303a;
    --code-bg: #1f2028;
    --accent: #c084fc;
    --accent-bg: rgba(192, 132, 252, 0.15);
    --accent-border: rgba(192, 132, 252, 0.5);
    --social-bg: rgba(47, 48, 58, 0.5);
    --shadow:
      rgba(0, 0, 0, 0.4) 0 10px 15px -3px, rgba(0, 0, 0, 0.25) 0 4px 6px -2px;
  }

  #social .button-icon {
    filter: invert(1) brightness(2);
  }
}

body {
  margin: 0;
}

#root {
  width: 1126px;
  max-width: 100%;
  margin: 0 auto;
  text-align: center;
  border-inline: 1px solid var(--border);
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
}

h1,
h2 {
  font-family: var(--heading);
  font-weight: 500;
  color: var(--text-h);
}

h1 {
  font-size: 56px;
  letter-spacing: -1.68px;
  margin: 32px 0;
  @media (max-width: 1024px) {
    font-size: 36px;
    margin: 20px 0;
  }
}
h2 {
  font-size: 24px;
  line-height: 118%;
  letter-spacing: -0.24px;
  margin: 0 0 8px;
  @media (max-width: 1024px) {
    font-size: 20px;
  }
}
p {
  margin: 0;
}

code,
.counter {
  font-family: var(--mono);
  display: inline-flex;
  border-radius: 4px;
  color: var(--text-h);
}

code {
  font-size: 15px;
  line-height: 135%;
  padding: 4px 8px;
  background: var(--code-bg);
}
`,nS=`import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
`,lS=Object.assign({"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/HTML Programs/P1.html":zy,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/HTML Programs/P10.html":Oy,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/HTML Programs/P11.html":Dy,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/HTML Programs/P12.html":My,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/HTML Programs/P13.html":Ly,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/HTML Programs/P14.html":Uy,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/HTML Programs/P15.html":Hy,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/HTML Programs/P16.html":Py,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/HTML Programs/P2.html":By,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/HTML Programs/P3.html":qy,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/HTML Programs/P4.html":Yy,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/HTML Programs/P5.html":Zy,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/HTML Programs/P6.html":Wy,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/HTML Programs/P7.html":Gy,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/HTML Programs/P8.html":Jy,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/HTML Programs/P9.html":Vy,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/HTML Programs/Student_Portal.html":Qy}),aS=Object.assign({"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/CSS Programs/bs_p1.html":Xy,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/CSS Programs/bs_p2.html":Ky,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/CSS Programs/c_p1.html":ky,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/CSS Programs/c_p10.html":Fy,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/CSS Programs/c_p11.html":$y,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/CSS Programs/c_p12.html":Iy,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/CSS Programs/c_p13.html":e1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/CSS Programs/c_p14.html":t1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/CSS Programs/c_p15.html":n1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/CSS Programs/c_p16.html":l1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/CSS Programs/c_p17.html":a1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/CSS Programs/c_p18.html":r1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/CSS Programs/c_p2.html":i1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/CSS Programs/c_p3.html":o1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/CSS Programs/c_p4.html":c1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/CSS Programs/c_p5.html":u1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/CSS Programs/c_p6.html":s1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/CSS Programs/c_p7.html":f1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/CSS Programs/c_p8.html":d1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/CSS Programs/c_p9.html":m1}),rS=Object.assign({"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/CSS Programs/style.css":h1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/CSS Programs/style1.css":g1}),iS=Object.assign({"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_01/index.html":p1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_01/script.js":b1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_02/index.html":v1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_02/script.js":y1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_03/index.html":S1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_03/script.js":_1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_04/index.html":T1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_04/script.js":x1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_05/index.html":E1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_05/script.js":C1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_06/index.html":R1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_06/script.js":j1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_07/index.html":N1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_07/script.js":A1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_08/index.html":w1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_08/script.js":z1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_09/index.html":O1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_09/script.js":D1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_10/index.html":M1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_10/script.js":L1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_11/index.html":U1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_11/script.js":H1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_12/index.html":P1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_12/script.js":B1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_13/index.html":q1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_13/script.js":Y1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_14/index.html":Z1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_14/script.js":W1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_15/index.html":G1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_15/script.js":J1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_16/index.html":V1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_16/script.js":Q1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_17/index.html":X1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_17/script.js":K1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_18/index.html":k1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_18/script.js":F1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_19/index.html":$1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_19/script.js":I1,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_20/index.html":e2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_20/script.js":t2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_21/index.html":n2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_21/script.js":l2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_22/index.html":a2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_22/script.js":r2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_23/index.html":i2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_23/script.js":o2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_24/index.html":c2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_24/script.js":u2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_25/index.html":s2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_25/script.js":f2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_26/index.html":d2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_26/script.js":m2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_27/index.html":h2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_27/script.js":g2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_28/index.html":p2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_28/script.js":b2}),oS=Object.assign({"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/NODEJS/nodejs/1test.js":v2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/NODEJS/nodejs/2test.js":y2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/NODEJS/nodejs/3test.js":S2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/NODEJS/nodejs/4db.js":_2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/NODEJS/nodejs/5db.js":T2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/NODEJS/nodejs/6db.js":x2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/NODEJS/nodejs/express1.js":E2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/NODEJS/nodejs/express2.js":C2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/NODEJS/nodejs/express3.js":R2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/NODEJS/nodejs/mymodule.js":j2}),cS=Object.assign({"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/FirstReactProject-2026/FirstReactProject/vite-project/src/App.css":N2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/FirstReactProject-2026/FirstReactProject/vite-project/src/App.jsx":A2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/FirstReactProject-2026/FirstReactProject/vite-project/src/App_array.jsx":w2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/FirstReactProject-2026/FirstReactProject/vite-project/src/index.css":z2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/FirstReactProject-2026/FirstReactProject/vite-project/src/main.jsx":O2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/ReactProject/Project1/src/App.css":D2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/ReactProject/Project1/src/App.jsx":M2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/ReactProject/Project1/src/index.css":L2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/ReactProject/Project1/src/main.jsx":U2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/ReactProject/Project1_React_8_Components/src/App.jsx":H2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/ReactProject/Project1_React_8_Components/src/components/Cards.jsx":P2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/ReactProject/Project1_React_8_Components/src/components/Counter.jsx":B2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/ReactProject/Project1_React_8_Components/src/components/Dashboard.jsx":q2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/ReactProject/Project1_React_8_Components/src/components/Hello.jsx":Y2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/ReactProject/Project1_React_8_Components/src/components/RouterDemo.jsx":Z2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/ReactProject/Project1_React_8_Components/src/components/StudentCard.jsx":W2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/ReactProject/Project1_React_8_Components/src/components/Students.jsx":G2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/ReactProject/Project1_React_8_Components/src/components/Users.jsx":J2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/ReactProject/Project1_React_8_Components/src/index.css":V2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/ReactProject/Project1_React_8_Components/src/main.jsx":Q2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/Reactf1/reactf1/src/App.css":X2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/Reactf1/reactf1/src/App.jsx":K2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/Reactf1/reactf1/src/components/Counter.jsx":k2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/Reactf1/reactf1/src/components/Display.jsx":F2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/Reactf1/reactf1/src/components/Student.jsx":$2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/Reactf1/reactf1/src/components/StudentArray.jsx":I2,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/Reactf1/reactf1/src/components/StudentForm.jsx":eS,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/Reactf1/reactf1/src/index.css":tS,"../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/Reactf1/reactf1/src/main.jsx":nS});function Tr(i){return i.split("/").pop()??i}function uS(){return Object.entries(lS).sort(([u],[f])=>u.localeCompare(f,void 0,{numeric:!0})).map(([u,f],c)=>{const d=Tr(u),h=d.toLowerCase().includes("student_portal"),y=h?"Portal":d.replace(".html","");return{id:`html-${c+1}`,slug:`html-${d.replace(".html","").toLowerCase()}`,title:h?"HTML Student Portal":`HTML Lab Program ${y}`,category:"HTML",programNumber:y,objective:`Demonstrate ${h?"a multi-section HTML student portal":`HTML5 structure and elements in ${d}`}.`,explanation:`Original HTML5 coursework file (${d}) from the HTML Programs lab folder. Can be previewed directly in the browser.`,sourceFiles:[{filename:d,language:"html",content:f}],previewType:"iframe",relatedAssets:d==="P2.html"?["P2.docx"]:void 0}})}function sS(){const i=Object.entries(rS).map(([f,c])=>({filename:Tr(f),language:"css",content:c}));return Object.entries(aS).sort(([f],[c])=>f.localeCompare(c,void 0,{numeric:!0})).map(([f,c],d)=>{const h=Tr(f),y=h.startsWith("bs_"),N=h.replace(".html","").toUpperCase(),R=[{filename:h,language:"html",content:c}];if(c.includes("style.css")){const O=i.find(j=>j.filename==="style.css");O&&R.push(O)}if(c.includes("style1.css")){const O=i.find(j=>j.filename==="style1.css");O&&R.push(O)}return{id:`css-${d+1}`,slug:`css-${h.replace(".html","").toLowerCase()}`,title:y?`Bootstrap Program ${N}`:`CSS Lab Program ${N}`,category:"CSS & Bootstrap",programNumber:N,objective:y?`Apply Bootstrap layout and components in ${h}.`:`Apply CSS3 styling, selectors, and layout properties in ${h}.`,explanation:`Original ${y?"Bootstrap":"CSS3"} coursework file (${h}) from the CSS Programs lab folder.`,sourceFiles:R,previewType:"iframe",relatedAssets:h==="c_p8.html"?["c_p8.docx"]:void 0}})}function fS(){const i=new Map;for(const[u,f]of Object.entries(iS)){const c=u.match(/program_(\d+)\/([^/]+)$/);if(!c)continue;const d=`program_${c[1]}`,h=c[2],y=h.endsWith(".js")?"javascript":"html",N=i.get(d)??[];N.push({filename:h,language:y,content:f}),i.set(d,N)}return Array.from(i.entries()).sort(([u],[f])=>u.localeCompare(f,void 0,{numeric:!0})).map(([u,f],c)=>{const d=u.replace("program_",""),h=f.sort((y,N)=>y.filename.localeCompare(N.filename));return{id:`js-${c+1}`,slug:`js-${u.replace("_","-")}`,title:`JavaScript Lab Program ${d}`,category:"JavaScript",programNumber:`JS-${d}`,objective:`Execute JavaScript laboratory exercise ${d} with separated HTML and script.js.`,explanation:`Original JavaScript lab program (${u}) from JS_lab_executed_programs, with index.html and script.js.`,sourceFiles:h,previewType:"iframe"}})}function dS(){return Object.entries(oS).sort(([u],[f])=>u.localeCompare(f,void 0,{numeric:!0})).map(([u,f],c)=>{const d=Tr(u),h=d.replace(".js",""),y=d.startsWith("express"),N=d.includes("db");return{id:`node-${c+1}`,slug:`node-${h.toLowerCase()}`,title:y?`Express.js Server (${d})`:N?`Node.js Database Script (${d})`:`Node.js Program (${d})`,category:"Node.js & Express",programNumber:h,objective:`Demonstrate server-side JavaScript using ${d}.`,explanation:`Original Node.js/Express script (${d}) from NODEJS/nodejs. Requires a local Node.js runtime${N?" and database connection":""}.`,sourceFiles:[{filename:d,language:"javascript",content:f}],previewType:"backend-instructions",setupInstructions:`Run locally inside NODEJS/nodejs:
1. npm install
2. node ${d}`}})}function mS(){return[{slug:"react-first-project",title:"First React Project (Vite)",programNumber:"React-1",marker:"FirstReactProject-2026/",objective:"Introduction to React components, JSX, and array rendering in Vite.",explanation:"Vite React starter project with App.jsx and App_array.jsx."},{slug:"react-f1-components",title:"Reactf1 — Components & Forms",programNumber:"React-2",marker:"Reactf1/reactf1/",objective:"Practice state, props, arrays, and controlled forms across multiple components.",explanation:"Includes Counter.jsx, Display.jsx, Student.jsx, StudentArray.jsx, and StudentForm.jsx."},{slug:"react-project-1",title:"ReactProject — Project1",programNumber:"React-3",marker:"ReactProject/Project1/",objective:"Core Vite + React application structure and styling.",explanation:"Foundational ReactProject/Project1 Vite application."},{slug:"react-8-components",title:"ReactProject — 8 Components & Router",programNumber:"React-4",marker:"Project1_React_8_Components/",objective:"Build a multi-component React app with Cards, Counter, Dashboard, Students, Users, and RouterDemo.",explanation:"8-component React project demonstrating component composition, JSON data fetching, and routing."}].map((u,f)=>{const c=Object.entries(cS).filter(([d])=>d.includes(u.marker)).sort(([d],[h])=>d.localeCompare(h)).map(([d,h])=>{const y=Tr(d);return{filename:y,language:y.endsWith(".css")?"css":"jsx",content:h}});return{id:`react-${f+1}`,slug:u.slug,title:u.title,category:"React",programNumber:u.programNumber,objective:u.objective,explanation:u.explanation,sourceFiles:c,previewType:"react-instructions",setupInstructions:`Run locally inside the project folder:
1. npm install
2. npm run dev`}})}const jn=[...uS(),...sS(),...fS(),...dS(),...mS()],hS=["All","HTML","CSS & Bootstrap","JavaScript","Node.js & Express","React"];function gS({selected:i,onSelect:u}){return m.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.5rem"},role:"group","aria-label":"Filter by category",children:hS.map(f=>{const c=i===f;return m.jsx("button",{type:"button",onClick:()=>u(f),className:c?"btn btn-primary":"btn btn-secondary",style:{padding:"0.45rem 0.9rem",fontSize:"0.84rem"},children:f},f)})})}function pS({value:i,onChange:u,placeholder:f="Search by title or program number..."}){return m.jsx("input",{type:"search",value:i,onChange:c=>u(c.target.value),placeholder:f,"aria-label":"Search assignments",style:{width:"100%",maxWidth:"420px",padding:"0.6rem 0.9rem",borderRadius:"var(--radius-md)",border:"1px solid var(--border-subtle)",background:"var(--bg-elevated)",color:"var(--text-primary)",fontFamily:"var(--font-sans)",fontSize:"0.9rem"}})}function bS({assignment:i}){return m.jsxs(Ze,{to:`/assignments/${i.slug}`,className:"card",style:{display:"flex",flexDirection:"column",gap:"0.6rem"},children:[m.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"0.5rem"},children:[m.jsx("span",{className:"badge",children:i.category}),m.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:"0.8rem",color:"var(--text-muted)"},children:i.programNumber})]}),m.jsx("h3",{style:{margin:0,fontSize:"1.05rem",color:"var(--text-primary)"},children:i.title}),m.jsx("p",{style:{margin:0,fontSize:"0.88rem",color:"var(--text-secondary)",flex:1},children:i.objective}),m.jsxs("div",{style:{fontSize:"0.8rem",color:"var(--accent-bright)",fontWeight:600},children:[i.sourceFiles.length," ",i.sourceFiles.length===1?"file":"files"," →"]})]})}function Dg({assignments:i}){return i.length===0?m.jsx("div",{className:"card",children:m.jsx("p",{style:{margin:0,color:"var(--text-secondary)"},children:"No assignments match your current filter or search."})}):m.jsx("div",{className:"grid-cards",children:i.map(u=>m.jsx(bS,{assignment:u},u.id))})}function vS(){const[i,u]=A.useState("All"),[f,c]=A.useState(""),d=A.useMemo(()=>{const h=f.trim().toLowerCase();return jn.filter(y=>{const N=i==="All"||y.category===i,R=!h||y.title.toLowerCase().includes(h)||y.programNumber.toLowerCase().includes(h)||y.sourceFiles.some(O=>O.filename.toLowerCase().includes(h));return N&&R})},[i,f]);return m.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--space-lg)"},children:[m.jsxs("section",{className:"card",children:[m.jsxs("span",{className:"badge",children:["Complete Coursework (",jn.length," items)"]}),m.jsx("h1",{style:{margin:"0.75rem 0 0.5rem"},children:"Assignments & Lab Programs"}),m.jsx("p",{style:{margin:"0 0 1.25rem",color:"var(--text-secondary)",maxWidth:"68ch"},children:"Browse all inventoried HTML, CSS & Bootstrap, JavaScript, Node.js & Express, and React coursework with complete original source code and live previews where supported."}),m.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:[m.jsx(pS,{value:f,onChange:c}),m.jsx(gS,{selected:i,onSelect:u})]})]}),m.jsx(Dg,{assignments:d})]})}function yS({code:i}){const[u,f]=A.useState(!1);async function c(){try{await navigator.clipboard.writeText(i),f(!0),setTimeout(()=>f(!1),1800)}catch{f(!1)}}return m.jsx("button",{type:"button",className:"btn btn-secondary",onClick:c,style:{padding:"0.35rem 0.75rem",fontSize:"0.8rem"},children:u?"Copied!":"Copy Code"})}function SS({files:i}){const[u,f]=A.useState(0),c=i[u]??i[0];return c?m.jsxs("div",{style:{border:"1px solid var(--border-subtle)",borderRadius:"var(--radius-md)",overflow:"hidden",background:"#070709"},children:[m.jsxs("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:"0.5rem",padding:"0.6rem 0.9rem",background:"var(--bg-elevated)",borderBottom:"1px solid var(--border-subtle)"},children:[m.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.4rem"},children:i.map((d,h)=>m.jsx("button",{type:"button",onClick:()=>f(h),style:{padding:"0.3rem 0.7rem",borderRadius:"var(--radius-sm)",border:"1px solid",borderColor:h===u?"var(--border-accent)":"transparent",background:h===u?"rgba(245, 158, 11, 0.14)":"transparent",color:h===u?"var(--accent-bright)":"var(--text-secondary)",fontFamily:"var(--font-mono)",fontSize:"0.8rem",cursor:"pointer"},children:d.filename},d.filename))}),m.jsx(yS,{code:c.content})]}),m.jsx("pre",{style:{margin:0,padding:"1rem",overflowX:"auto",maxHeight:"520px",fontFamily:"var(--font-mono)",fontSize:"0.84rem",lineHeight:1.55,color:"#e4e4e7"},children:m.jsx("code",{children:c.content})})]}):null}function _S(i){const u=i.sourceFiles.find(h=>h.filename.endsWith(".html")),f=i.sourceFiles.filter(h=>h.filename.endsWith(".css")),c=i.sourceFiles.filter(h=>h.filename.endsWith(".js"));let d=(u==null?void 0:u.content)??"<p>No HTML file available for preview.</p>";if(f.length>0){const h=f.map(y=>`<style>${y.content}</style>`).join(`
`);d=d.includes("</head>")?d.replace("</head>",`${h}</head>`):`${h}
${d}`}if(c.length>0){const h=c.map(y=>`<script>${y.content}<\/script>`).join(`
`);d=d.includes("</body>")?d.replace("</body>",`${h}</body>`):`${d}
${h}`}return d}function TS({assignment:i}){return i.previewType!=="iframe"?m.jsxs("div",{className:"card",style:{background:"var(--bg-elevated)"},children:[m.jsx("h3",{style:{margin:"0 0 0.5rem",color:"var(--accent-bright)",fontSize:"1rem"},children:"Execution & Preview Notes"}),m.jsx("p",{style:{margin:"0 0 0.75rem",color:"var(--text-secondary)",fontSize:"0.92rem"},children:i.previewType==="backend-instructions"?"This is a server-side Node.js / Express program and cannot be executed directly inside a static browser.":"This is a multi-file Vite + React project. Run it locally to interact with the full application."}),i.setupInstructions&&m.jsx("pre",{style:{margin:0,padding:"0.75rem",borderRadius:"var(--radius-sm)",background:"#070709",fontFamily:"var(--font-mono)",fontSize:"0.82rem",color:"#e4e4e7",overflowX:"auto"},children:i.setupInstructions})]}):m.jsx("div",{style:{border:"1px solid var(--border-subtle)",borderRadius:"var(--radius-md)",overflow:"hidden",background:"#ffffff"},children:m.jsx("iframe",{title:`Live preview for ${i.title}`,srcDoc:_S(i),sandbox:"allow-scripts",style:{width:"100%",height:"380px",border:"none",display:"block"}})})}function xS(){const{slug:i}=ds(),u=jn.findIndex(h=>h.slug===i),f=u>=0?jn[u]:void 0;if(!f)return m.jsxs("section",{className:"card",children:[m.jsx("h1",{style:{margin:"0 0 0.5rem"},children:"Assignment Not Found"}),m.jsxs("p",{style:{color:"var(--text-secondary)"},children:['No assignment matched "',i,'".']}),m.jsx(Ze,{to:"/assignments",className:"btn btn-secondary",children:"Back to Assignments"})]});const c=u>0?jn[u-1]:null,d=u<jn.length-1?jn[u+1]:null;return m.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--space-lg)"},children:[m.jsxs("section",{className:"card",children:[m.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.5rem",alignItems:"center",marginBottom:"0.75rem"},children:[m.jsx("span",{className:"badge",children:f.category}),m.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:"0.85rem",color:"var(--text-muted)"},children:f.programNumber})]}),m.jsx("h1",{style:{margin:"0 0 0.75rem"},children:f.title}),m.jsxs("p",{style:{margin:"0 0 0.5rem",color:"var(--text-primary)"},children:[m.jsx("strong",{children:"Objective:"})," ",f.objective]}),m.jsx("p",{style:{margin:0,color:"var(--text-secondary)"},children:f.explanation}),f.relatedAssets&&f.relatedAssets.length>0&&m.jsxs("p",{style:{margin:"0.75rem 0 0",fontSize:"0.85rem",color:"var(--text-muted)"},children:["Related document(s) in archive: ",f.relatedAssets.join(", ")]})]}),m.jsxs("section",{style:{display:"flex",flexDirection:"column",gap:"0.75rem"},children:[m.jsx("h2",{style:{margin:0,fontSize:"1.25rem"},children:f.previewType==="iframe"?"Live Preview":"Setup & Execution"}),m.jsx(TS,{assignment:f})]}),m.jsxs("section",{style:{display:"flex",flexDirection:"column",gap:"0.75rem"},children:[m.jsx("h2",{style:{margin:0,fontSize:"1.25rem"},children:"Complete Source Code"}),m.jsx(SS,{files:f.sourceFiles})]}),m.jsxs("nav",{"aria-label":"Assignment navigation",style:{display:"flex",flexWrap:"wrap",justifyContent:"space-between",gap:"0.75rem"},children:[c?m.jsxs(Ze,{to:`/assignments/${c.slug}`,className:"btn btn-secondary",children:["← ",c.programNumber,": ",c.title]}):m.jsx(Ze,{to:"/assignments",className:"btn btn-secondary",children:"← All Assignments"}),d&&m.jsxs(Ze,{to:`/assignments/${d.slug}`,className:"btn btn-secondary",children:[d.programNumber,": ",d.title," →"]})]})]})}const Sa=[{slug:"html",title:"HTML5",category:"HTML",summary:"Semantic document structure, forms, tables, lists, links, media embedding, and student portal layouts.",keyConcepts:["Document structure & semantic elements","Forms, input types, and attributes","Lists, tables, links, and media","Multi-section portal pages"]},{slug:"css",title:"CSS3 & Bootstrap",category:"CSS & Bootstrap",summary:"Selectors, box model, display properties, styled forms, external stylesheets, and Bootstrap grid/components.",keyConcepts:["Element, class, ID, and attribute selectors","Box model, margins, borders, and display properties","Styled forms and external CSS","Bootstrap responsive layouts"]},{slug:"javascript",title:"JavaScript",category:"JavaScript",summary:"28 executed laboratory programs covering variables, control flow, functions, arrays, DOM manipulation, and events.",keyConcepts:["Variables, data types, and operators","Conditionals, loops, and functions","DOM selection and event handling","Interactive browser-based lab exercises"]},{slug:"nodejs",title:"Node.js & Express",category:"Node.js & Express",summary:"Core Node.js modules, custom modules, database connectivity scripts, and Express.js server routing.",keyConcepts:["Node.js runtime and custom modules (mymodule.js)","Database connectivity scripts (4db.js – 6db.js)","Express.js routing and middleware (express1.js – express3.js)","Package management with package.json"]},{slug:"react",title:"React.js",category:"React",summary:"Component-based UI architecture, props, state, hooks, list rendering, forms, and React Router.",keyConcepts:["JSX and functional components","State management and event handling","Rendering arrays and student/user cards","Client-side routing with React Router"]}];function ES(){return m.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--space-lg)"},children:[m.jsxs("section",{className:"card",children:[m.jsx("span",{className:"badge",children:"Web Technology Curriculum"}),m.jsx("h1",{style:{margin:"0.75rem 0 0.5rem"},children:"Learnings"}),m.jsx("p",{style:{margin:0,color:"var(--text-secondary)",maxWidth:"68ch"},children:"Core Web Technology topics studied during 3rd Semester CSE, linked directly to their executed lab programs."})]}),m.jsx("section",{className:"grid-cards",children:Sa.map(i=>{const u=jn.filter(f=>f.category===i.category).length;return m.jsxs(Ze,{to:`/learnings/${i.slug}`,className:"card",style:{display:"flex",flexDirection:"column",gap:"0.6rem"},children:[m.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[m.jsx("span",{className:"badge",children:i.title}),m.jsxs("span",{style:{fontSize:"0.8rem",color:"var(--text-muted)"},children:[u," items"]})]}),m.jsx("p",{style:{margin:0,color:"var(--text-secondary)",fontSize:"0.92rem",flex:1},children:i.summary}),m.jsx("span",{style:{fontSize:"0.82rem",color:"var(--accent-bright)",fontWeight:600},children:"Explore topic →"})]},i.slug)})})]})}function CS(){const{slug:i}=ds(),u=Sa.findIndex(y=>y.slug===i),f=u>=0?Sa[u]:void 0;if(!f)return m.jsxs("section",{className:"card",children:[m.jsx("h1",{style:{margin:"0 0 0.5rem"},children:"Topic Not Found"}),m.jsx(Ze,{to:"/learnings",className:"btn btn-secondary",children:"Back to Learnings"})]});const c=jn.filter(y=>y.category===f.category),d=u>0?Sa[u-1]:null,h=u<Sa.length-1?Sa[u+1]:null;return m.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--space-lg)"},children:[m.jsxs("section",{className:"card",children:[m.jsx("span",{className:"badge",children:"Learning Topic"}),m.jsx("h1",{style:{margin:"0.75rem 0 0.5rem"},children:f.title}),m.jsx("p",{style:{margin:"0 0 1rem",color:"var(--text-secondary)",maxWidth:"68ch"},children:f.summary}),m.jsx("ul",{style:{margin:0,paddingLeft:"1.25rem",color:"var(--text-secondary)",display:"grid",gap:"0.35rem"},children:f.keyConcepts.map(y=>m.jsx("li",{children:y},y))})]}),m.jsxs("section",{style:{display:"flex",flexDirection:"column",gap:"var(--space-md)"},children:[m.jsxs("h2",{style:{margin:0,fontSize:"1.3rem"},children:["Related Programs (",c.length,")"]}),m.jsx(Dg,{assignments:c})]}),m.jsxs("nav",{style:{display:"flex",flexWrap:"wrap",justifyContent:"space-between",gap:"0.75rem"},children:[d?m.jsxs(Ze,{to:`/learnings/${d.slug}`,className:"btn btn-secondary",children:["← ",d.title]}):m.jsx(Ze,{to:"/learnings",className:"btn btn-secondary",children:"← All Topics"}),h&&m.jsxs(Ze,{to:`/learnings/${h.slug}`,className:"btn btn-secondary",children:[h.title," →"]})]})]})}const cs=[{slug:"pillpoint",title:"PILLPOINT",tagline:'Full-Stack Medical Store & Healthcare E-Commerce Platform ("Your Health, Just a Click Away.")',classification:"Web Technology Capstone",overview:"PILLPOINT is a full-stack online pharmacy and healthcare e-commerce web application built with React + Vite + Tailwind CSS on the frontend and Node.js + Express + SQLite on the backend.",problemStatement:"Patients and customers need a structured digital pharmacy workflow to browse healthcare products, upload prescriptions for pharmacist verification before purchasing Rx items, book lab tests, and track orders.",objectives:["Provide a responsive e-commerce storefront for healthcare products, lab tests, and health articles.","Enforce prescription-required (Rx) verification prior to checkout.","Implement JWT-based authentication, cart/wishlist persistence, order tracking, and an admin dashboard."],technologies:["React","Vite","Tailwind CSS","Node.js","Express","SQLite (node:sqlite)","JWT","Multer"],features:["19 frontend pages including Home, Products, ProductDetails, Cart, Wishlist, Checkout, OrderTracking, Prescriptions, LabTests, Articles, StoreLocator, and AdminDashboard.","16 relational SQLite tables initialized and seeded automatically (36 demo products, 14 categories, 8 lab tests, 9 articles, 8 stores).","JWT authentication & admin role guard, plus Multer file upload validation (PNG/JPG/WEBP/PDF, max 5 MB) for prescriptions.","14 Python test scripts (test1.py – test14.py) included in the project root."],architecture:"Monorepo in final_pp/pillpoint-fullstack/ with a React + Vite client (client/) proxying /api requests to an Express + SQLite server (server/) using Node built-in node:sqlite.",setupInstructions:`cd "Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/final_pp/pillpoint-fullstack"
npm run install:all
npm run dev`},{slug:"civicfix",title:"CivicFix",tagline:"Public Issue Reporting System connecting citizens and local authorities.",classification:"Independent Full-Stack Project",overview:"CivicFix is a civic issue reporting platform hosted on Vercel with a separate Node.js + Express backend on Render, enabling citizens to report and track public infrastructure issues.",problemStatement:"Communities need an accessible, transparent way to report local infrastructure issues such as potholes, damaged streetlights, garbage accumulation, and water leakage, and track their resolution.",objectives:["Enable citizens to register, log in, and submit geo-located issue reports with optional photo uploads.","Support live multi-language UI translation (English, ಕನ್ನಡ, हिन्दी).","Provide role-based dashboards for citizens to track reports and admins to manage and update complaint statuses."],technologies:["HTML5","CSS3","JavaScript","Node.js","Express","Vercel","Render"],features:["Live language switcher supporting English, Kannada (ಕನ್ನಡ), and Hindi (हिन्दी).","4 core issue categories: Potholes, Damaged Streetlights, Garbage Accumulation, and Water Leakage.","Citizen flow: Register, Login, Submit Report (title, category, description min 20 chars, location, optional JPG/PNG photo max 5 MB), and Track Status (Pending → In Progress → Resolved).","Role-based navigation & access control separating citizen (dashboard.html, report.html, my-reports.html) and admin (admin.html) views."],architecture:"Static 7-page HTML/CSS/JS frontend (index.html, login.html, register.html, dashboard.html, report.html, my-reports.html, admin.html) hosted on Vercel, communicating via Bearer JWT with a Node.js + Express API hosted on Render.",liveUrl:"https://civicfix-ashy.vercel.app/",liveLabel:"Visit CivicFix"},{slug:"mlfq-simulator",title:"MLFQ CPU Scheduling Simulator",tagline:"Interactive OS Scheduling Lab for Multi-Level Feedback Queue simulation.",classification:"Academic / Systems Project",overview:"A web-based Operating Systems scheduling laboratory featuring an introduction, MLFQ theory, and an interactive CPU scheduling simulator.",problemStatement:"Understanding Multi-Level Feedback Queue (MLFQ) scheduling algorithms requires visualizing how processes move between priority queues and time quanta.",objectives:["Explain MLFQ scheduling theory alongside an interactive browser-based simulation.","Provide a clean multi-page static web interface for OS lab demonstrations."],technologies:["HTML5","CSS3"],features:["Three-page structure: index.html (OS Scheduling Lab – Introduction), about-mlfq.html (MLFQ Theory), and simulator.html (Simulation).","Shared stylesheet (styles.css) for consistent lab presentation."],architecture:"Static multi-page HTML/CSS application hosted on GitHub (Chandu337coder/mlfq-simulation).",githubUrl:"https://github.com/Chandu337coder/mlfq-simulation"},{slug:"hospital-management",title:"Hospital Management System (DBMS-connectivity)",tagline:"Simple Hospital Management System with SQLite database connectivity.",classification:"Academic / Systems Project",overview:"A Node.js and SQLite-backed Hospital Management System demonstrating database connectivity and CRUD operations.",problemStatement:"Demonstrate practical backend database connectivity using JavaScript, Express/Node.js, and a relational SQLite database.",objectives:["Connect a Node.js server (server.js) to a local SQLite database (hospital.db via db.js).","Serve a frontend interface from the public/ directory."],technologies:["JavaScript","Node.js","SQLite"],features:["Modular database layer (db.js) connected to hospital.db.","Server entry point (server.js) with static frontend assets in public/."],architecture:"Node.js backend (server.js, db.js, hospital.db, package.json) paired with static frontend files in public/.",githubUrl:"https://github.com/Chandu337coder/DBMS-connectivity"}];function Mg({technologies:i}){return m.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.45rem"},children:i.map(u=>m.jsx("span",{style:{padding:"0.25rem 0.65rem",borderRadius:"999px",fontSize:"0.78rem",fontFamily:"var(--font-mono)",background:"var(--bg-elevated)",border:"1px solid var(--border-subtle)",color:"var(--text-secondary)"},children:u},u))})}function RS({project:i}){return m.jsxs("article",{className:"card",style:{display:"flex",flexDirection:"column",gap:"0.85rem"},children:[m.jsxs("div",{children:[m.jsx("span",{className:"badge",children:i.classification}),m.jsx("h2",{style:{margin:"0.75rem 0 0.35rem",fontSize:"1.25rem",color:"var(--text-primary)"},children:i.title}),m.jsx("p",{style:{margin:0,color:"var(--text-secondary)",fontSize:"0.92rem"},children:i.tagline})]}),m.jsx(Mg,{technologies:i.technologies}),m.jsxs("div",{style:{marginTop:"auto",display:"flex",flexWrap:"wrap",gap:"0.6rem",paddingTop:"0.5rem"},children:[m.jsx(Ze,{to:`/projects/${i.slug}`,className:"btn btn-secondary",children:"View Case Study"}),i.liveUrl&&m.jsx("a",{href:i.liveUrl,target:"_blank",rel:"noreferrer",className:"btn btn-primary",children:i.liveLabel??"Live Demo"})]})]})}function jS({projects:i}){return m.jsx("div",{className:"grid-cards",style:{gridTemplateColumns:"repeat(auto-fit, minmax(290px, 1fr))"},children:i.map(u=>m.jsx(RS,{project:u},u.slug))})}function NS(){return m.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--space-lg)"},children:[m.jsxs("section",{className:"card",children:[m.jsxs("span",{className:"badge",children:["Projects Showcase (",cs.length,")"]}),m.jsx("h1",{style:{margin:"0.75rem 0 0.5rem"},children:"Projects"}),m.jsx("p",{style:{margin:0,color:"var(--text-secondary)",maxWidth:"68ch"},children:"Full-stack and systems projects, clearly separated from Web Technology lab assignments."})]}),m.jsx(jS,{projects:cs})]})}function og({items:i}){return m.jsx("ul",{style:{margin:0,paddingLeft:"1.25rem",color:"var(--text-secondary)",display:"grid",gap:"0.45rem"},children:i.map(u=>m.jsx("li",{children:u},u))})}function AS({liveUrl:i,liveLabel:u="Live Demo",githubUrl:f}){return!i&&!f?null:m.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.75rem"},children:[i&&m.jsx("a",{href:i,target:"_blank",rel:"noreferrer",className:"btn btn-primary",children:u}),f&&m.jsx("a",{href:f,target:"_blank",rel:"noreferrer",className:"btn btn-secondary",children:"View on GitHub"})]})}function wS(){const{slug:i}=ds(),u=cs.find(f=>f.slug===i);return u?m.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--space-lg)"},children:[m.jsxs("section",{className:"card",style:{display:"flex",flexDirection:"column",gap:"1rem"},children:[m.jsxs("div",{children:[m.jsx("span",{className:"badge",children:u.classification}),m.jsx("h1",{style:{margin:"0.75rem 0 0.4rem"},children:u.title}),m.jsx("p",{style:{margin:0,color:"var(--accent-bright)",fontWeight:500},children:u.tagline})]}),m.jsx("p",{style:{margin:0,color:"var(--text-secondary)"},children:u.overview}),m.jsx(Mg,{technologies:u.technologies}),m.jsx(AS,{liveUrl:u.liveUrl,liveLabel:u.liveLabel,githubUrl:u.githubUrl})]}),m.jsxs("section",{className:"grid-cards",style:{gridTemplateColumns:"repeat(auto-fit, minmax(280px, 1fr))"},children:[m.jsxs("article",{className:"card",children:[m.jsx("h2",{style:{margin:"0 0 0.6rem",fontSize:"1.15rem",color:"var(--accent-bright)"},children:"Problem Statement"}),m.jsx("p",{style:{margin:0,color:"var(--text-secondary)",fontSize:"0.94rem"},children:u.problemStatement})]}),m.jsxs("article",{className:"card",children:[m.jsx("h2",{style:{margin:"0 0 0.6rem",fontSize:"1.15rem",color:"var(--accent-bright)"},children:"Objectives"}),m.jsx(og,{items:u.objectives})]})]}),m.jsxs("section",{className:"card",children:[m.jsx("h2",{style:{margin:"0 0 0.75rem",fontSize:"1.15rem",color:"var(--accent-bright)"},children:"Verified Features"}),m.jsx(og,{items:u.features})]}),m.jsxs("section",{className:"card",children:[m.jsx("h2",{style:{margin:"0 0 0.6rem",fontSize:"1.15rem",color:"var(--accent-bright)"},children:"Implementation & Architecture"}),m.jsx("p",{style:{margin:0,color:"var(--text-secondary)",fontSize:"0.94rem"},children:u.architecture}),u.setupInstructions&&m.jsx("pre",{style:{margin:"1rem 0 0",padding:"0.85rem",borderRadius:"var(--radius-sm)",background:"#070709",fontFamily:"var(--font-mono)",fontSize:"0.82rem",color:"#e4e4e7",overflowX:"auto"},children:u.setupInstructions})]}),m.jsx("div",{children:m.jsx(Ze,{to:"/projects",className:"btn btn-secondary",children:"← Back to Projects"})})]}):m.jsxs("section",{className:"card",children:[m.jsx("h1",{style:{margin:"0 0 0.5rem"},children:"Project Not Found"}),m.jsxs("p",{style:{color:"var(--text-secondary)"},children:['No project matched "',i,'".']}),m.jsx(Ze,{to:"/projects",className:"btn btn-secondary",children:"Back to Projects"})]})}function zS(){return m.jsx(dy,{children:m.jsx(Ey,{children:m.jsxs(Zv,{children:[m.jsx(Ut,{path:"/",element:m.jsx(Ry,{})}),m.jsx(Ut,{path:"/about",element:m.jsx(jy,{})}),m.jsx(Ut,{path:"/learnings",element:m.jsx(ES,{})}),m.jsx(Ut,{path:"/learnings/:slug",element:m.jsx(CS,{})}),m.jsx(Ut,{path:"/assignments",element:m.jsx(vS,{})}),m.jsx(Ut,{path:"/assignments/:slug",element:m.jsx(xS,{})}),m.jsx(Ut,{path:"/projects",element:m.jsx(NS,{})}),m.jsx(Ut,{path:"/projects/:slug",element:m.jsx(wS,{})}),m.jsx(Ut,{path:"/devops",element:m.jsx(Ny,{})}),m.jsx(Ut,{path:"/certificates",element:m.jsx(Ay,{})}),m.jsx(Ut,{path:"/contact",element:m.jsx(wy,{})})]})})})}q0.createRoot(document.getElementById("root")).render(m.jsx(A.StrictMode,{children:m.jsx(zS,{})}));
