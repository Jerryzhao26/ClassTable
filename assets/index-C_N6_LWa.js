(function(){const T=document.createElement("link").relList;if(T&&T.supports&&T.supports("modulepreload"))return;for(const N of document.querySelectorAll('link[rel="modulepreload"]'))u(N);new MutationObserver(N=>{for(const D of N)if(D.type==="childList")for(const Q of D.addedNodes)Q.tagName==="LINK"&&Q.rel==="modulepreload"&&u(Q)}).observe(document,{childList:!0,subtree:!0});function j(N){const D={};return N.integrity&&(D.integrity=N.integrity),N.referrerPolicy&&(D.referrerPolicy=N.referrerPolicy),N.crossOrigin==="use-credentials"?D.credentials="include":N.crossOrigin==="anonymous"?D.credentials="omit":D.credentials="same-origin",D}function u(N){if(N.ep)return;N.ep=!0;const D=j(N);fetch(N.href,D)}})();var Bo={exports:{}},ln={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var W0;function Bh(){if(W0)return ln;W0=1;var r=Symbol.for("react.transitional.element"),T=Symbol.for("react.fragment");function j(u,N,D){var Q=null;if(D!==void 0&&(Q=""+D),N.key!==void 0&&(Q=""+N.key),"key"in N){D={};for(var H in N)H!=="key"&&(D[H]=N[H])}else D=N;return N=D.ref,{$$typeof:r,type:u,key:Q,ref:N!==void 0?N:null,props:D}}return ln.Fragment=T,ln.jsx=j,ln.jsxs=j,ln}var F0;function qh(){return F0||(F0=1,Bo.exports=Bh()),Bo.exports}var s=qh(),qo={exports:{}},we={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var I0;function Gh(){if(I0)return we;I0=1;var r=Symbol.for("react.transitional.element"),T=Symbol.for("react.portal"),j=Symbol.for("react.fragment"),u=Symbol.for("react.strict_mode"),N=Symbol.for("react.profiler"),D=Symbol.for("react.consumer"),Q=Symbol.for("react.context"),H=Symbol.for("react.forward_ref"),R=Symbol.for("react.suspense"),b=Symbol.for("react.memo"),X=Symbol.for("react.lazy"),S=Symbol.for("react.activity"),Z=Symbol.iterator;function V(d){return d===null||typeof d!="object"?null:(d=Z&&d[Z]||d["@@iterator"],typeof d=="function"?d:null)}var ie={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Y=Object.assign,ae={};function J(d,C,$){this.props=d,this.context=C,this.refs=ae,this.updater=$||ie}J.prototype.isReactComponent={},J.prototype.setState=function(d,C){if(typeof d!="object"&&typeof d!="function"&&d!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,d,C,"setState")},J.prototype.forceUpdate=function(d){this.updater.enqueueForceUpdate(this,d,"forceUpdate")};function de(){}de.prototype=J.prototype;function B(d,C,$){this.props=d,this.context=C,this.refs=ae,this.updater=$||ie}var F=B.prototype=new de;F.constructor=B,Y(F,J.prototype),F.isPureReactComponent=!0;var ve=Array.isArray;function xe(){}var I={H:null,A:null,T:null,S:null},me=Object.prototype.hasOwnProperty;function O(d,C,$){var W=$.ref;return{$$typeof:r,type:d,key:C,ref:W!==void 0?W:null,props:$}}function Me(d,C){return O(d.type,C,d.props)}function pe(d){return typeof d=="object"&&d!==null&&d.$$typeof===r}function ye(d){var C={"=":"=0",":":"=2"};return"$"+d.replace(/[=:]/g,function($){return C[$]})}var P=/\/+/g;function se(d,C){return typeof d=="object"&&d!==null&&d.key!=null?ye(""+d.key):C.toString(36)}function _e(d){switch(d.status){case"fulfilled":return d.value;case"rejected":throw d.reason;default:switch(typeof d.status=="string"?d.then(xe,xe):(d.status="pending",d.then(function(C){d.status==="pending"&&(d.status="fulfilled",d.value=C)},function(C){d.status==="pending"&&(d.status="rejected",d.reason=C)})),d.status){case"fulfilled":return d.value;case"rejected":throw d.reason}}throw d}function A(d,C,$,W,G){var he=typeof d;(he==="undefined"||he==="boolean")&&(d=null);var Ne=!1;if(d===null)Ne=!0;else switch(he){case"bigint":case"string":case"number":Ne=!0;break;case"object":switch(d.$$typeof){case r:case T:Ne=!0;break;case X:return Ne=d._init,A(Ne(d._payload),C,$,W,G)}}if(Ne)return G=G(d),Ne=W===""?"."+se(d,0):W,ve(G)?($="",Ne!=null&&($=Ne.replace(P,"$&/")+"/"),A(G,C,$,"",function(Et){return Et})):G!=null&&(pe(G)&&(G=Me(G,$+(G.key==null||d&&d.key===G.key?"":(""+G.key).replace(P,"$&/")+"/")+Ne)),C.push(G)),1;Ne=0;var Ve=W===""?".":W+":";if(ve(d))for(var He=0;He<d.length;He++)W=d[He],he=Ve+se(W,He),Ne+=A(W,C,$,he,G);else if(He=V(d),typeof He=="function")for(d=He.call(d),He=0;!(W=d.next()).done;)W=W.value,he=Ve+se(W,He++),Ne+=A(W,C,$,he,G);else if(he==="object"){if(typeof d.then=="function")return A(_e(d),C,$,W,G);throw C=String(d),Error("Objects are not valid as a React child (found: "+(C==="[object Object]"?"object with keys {"+Object.keys(d).join(", ")+"}":C)+"). If you meant to render a collection of children, use an array instead.")}return Ne}function y(d,C,$){if(d==null)return d;var W=[],G=0;return A(d,W,"","",function(he){return C.call($,he,G++)}),W}function K(d){if(d._status===-1){var C=d._result;C=C(),C.then(function($){(d._status===0||d._status===-1)&&(d._status=1,d._result=$)},function($){(d._status===0||d._status===-1)&&(d._status=2,d._result=$)}),d._status===-1&&(d._status=0,d._result=C)}if(d._status===1)return d._result.default;throw d._result}var ce=typeof reportError=="function"?reportError:function(d){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var C=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof d=="object"&&d!==null&&typeof d.message=="string"?String(d.message):String(d),error:d});if(!window.dispatchEvent(C))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",d);return}console.error(d)},te={map:y,forEach:function(d,C,$){y(d,function(){C.apply(this,arguments)},$)},count:function(d){var C=0;return y(d,function(){C++}),C},toArray:function(d){return y(d,function(C){return C})||[]},only:function(d){if(!pe(d))throw Error("React.Children.only expected to receive a single React element child.");return d}};return we.Activity=S,we.Children=te,we.Component=J,we.Fragment=j,we.Profiler=N,we.PureComponent=B,we.StrictMode=u,we.Suspense=R,we.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I,we.__COMPILER_RUNTIME={__proto__:null,c:function(d){return I.H.useMemoCache(d)}},we.cache=function(d){return function(){return d.apply(null,arguments)}},we.cacheSignal=function(){return null},we.cloneElement=function(d,C,$){if(d==null)throw Error("The argument must be a React element, but you passed "+d+".");var W=Y({},d.props),G=d.key;if(C!=null)for(he in C.key!==void 0&&(G=""+C.key),C)!me.call(C,he)||he==="key"||he==="__self"||he==="__source"||he==="ref"&&C.ref===void 0||(W[he]=C[he]);var he=arguments.length-2;if(he===1)W.children=$;else if(1<he){for(var Ne=Array(he),Ve=0;Ve<he;Ve++)Ne[Ve]=arguments[Ve+2];W.children=Ne}return O(d.type,G,W)},we.createContext=function(d){return d={$$typeof:Q,_currentValue:d,_currentValue2:d,_threadCount:0,Provider:null,Consumer:null},d.Provider=d,d.Consumer={$$typeof:D,_context:d},d},we.createElement=function(d,C,$){var W,G={},he=null;if(C!=null)for(W in C.key!==void 0&&(he=""+C.key),C)me.call(C,W)&&W!=="key"&&W!=="__self"&&W!=="__source"&&(G[W]=C[W]);var Ne=arguments.length-2;if(Ne===1)G.children=$;else if(1<Ne){for(var Ve=Array(Ne),He=0;He<Ne;He++)Ve[He]=arguments[He+2];G.children=Ve}if(d&&d.defaultProps)for(W in Ne=d.defaultProps,Ne)G[W]===void 0&&(G[W]=Ne[W]);return O(d,he,G)},we.createRef=function(){return{current:null}},we.forwardRef=function(d){return{$$typeof:H,render:d}},we.isValidElement=pe,we.lazy=function(d){return{$$typeof:X,_payload:{_status:-1,_result:d},_init:K}},we.memo=function(d,C){return{$$typeof:b,type:d,compare:C===void 0?null:C}},we.startTransition=function(d){var C=I.T,$={};I.T=$;try{var W=d(),G=I.S;G!==null&&G($,W),typeof W=="object"&&W!==null&&typeof W.then=="function"&&W.then(xe,ce)}catch(he){ce(he)}finally{C!==null&&$.types!==null&&(C.types=$.types),I.T=C}},we.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()},we.use=function(d){return I.H.use(d)},we.useActionState=function(d,C,$){return I.H.useActionState(d,C,$)},we.useCallback=function(d,C){return I.H.useCallback(d,C)},we.useContext=function(d){return I.H.useContext(d)},we.useDebugValue=function(){},we.useDeferredValue=function(d,C){return I.H.useDeferredValue(d,C)},we.useEffect=function(d,C){return I.H.useEffect(d,C)},we.useEffectEvent=function(d){return I.H.useEffectEvent(d)},we.useId=function(){return I.H.useId()},we.useImperativeHandle=function(d,C,$){return I.H.useImperativeHandle(d,C,$)},we.useInsertionEffect=function(d,C){return I.H.useInsertionEffect(d,C)},we.useLayoutEffect=function(d,C){return I.H.useLayoutEffect(d,C)},we.useMemo=function(d,C){return I.H.useMemo(d,C)},we.useOptimistic=function(d,C){return I.H.useOptimistic(d,C)},we.useReducer=function(d,C,$){return I.H.useReducer(d,C,$)},we.useRef=function(d){return I.H.useRef(d)},we.useState=function(d){return I.H.useState(d)},we.useSyncExternalStore=function(d,C,$){return I.H.useSyncExternalStore(d,C,$)},we.useTransition=function(){return I.H.useTransition()},we.version="19.2.8",we}var P0;function Jo(){return P0||(P0=1,qo.exports=Gh()),qo.exports}var _=Jo(),Go={exports:{}},an={},Yo={exports:{}},Qo={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ef;function Yh(){return ef||(ef=1,(function(r){function T(A,y){var K=A.length;A.push(y);e:for(;0<K;){var ce=K-1>>>1,te=A[ce];if(0<N(te,y))A[ce]=y,A[K]=te,K=ce;else break e}}function j(A){return A.length===0?null:A[0]}function u(A){if(A.length===0)return null;var y=A[0],K=A.pop();if(K!==y){A[0]=K;e:for(var ce=0,te=A.length,d=te>>>1;ce<d;){var C=2*(ce+1)-1,$=A[C],W=C+1,G=A[W];if(0>N($,K))W<te&&0>N(G,$)?(A[ce]=G,A[W]=K,ce=W):(A[ce]=$,A[C]=K,ce=C);else if(W<te&&0>N(G,K))A[ce]=G,A[W]=K,ce=W;else break e}}return y}function N(A,y){var K=A.sortIndex-y.sortIndex;return K!==0?K:A.id-y.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var D=performance;r.unstable_now=function(){return D.now()}}else{var Q=Date,H=Q.now();r.unstable_now=function(){return Q.now()-H}}var R=[],b=[],X=1,S=null,Z=3,V=!1,ie=!1,Y=!1,ae=!1,J=typeof setTimeout=="function"?setTimeout:null,de=typeof clearTimeout=="function"?clearTimeout:null,B=typeof setImmediate<"u"?setImmediate:null;function F(A){for(var y=j(b);y!==null;){if(y.callback===null)u(b);else if(y.startTime<=A)u(b),y.sortIndex=y.expirationTime,T(R,y);else break;y=j(b)}}function ve(A){if(Y=!1,F(A),!ie)if(j(R)!==null)ie=!0,xe||(xe=!0,ye());else{var y=j(b);y!==null&&_e(ve,y.startTime-A)}}var xe=!1,I=-1,me=5,O=-1;function Me(){return ae?!0:!(r.unstable_now()-O<me)}function pe(){if(ae=!1,xe){var A=r.unstable_now();O=A;var y=!0;try{e:{ie=!1,Y&&(Y=!1,de(I),I=-1),V=!0;var K=Z;try{t:{for(F(A),S=j(R);S!==null&&!(S.expirationTime>A&&Me());){var ce=S.callback;if(typeof ce=="function"){S.callback=null,Z=S.priorityLevel;var te=ce(S.expirationTime<=A);if(A=r.unstable_now(),typeof te=="function"){S.callback=te,F(A),y=!0;break t}S===j(R)&&u(R),F(A)}else u(R);S=j(R)}if(S!==null)y=!0;else{var d=j(b);d!==null&&_e(ve,d.startTime-A),y=!1}}break e}finally{S=null,Z=K,V=!1}y=void 0}}finally{y?ye():xe=!1}}}var ye;if(typeof B=="function")ye=function(){B(pe)};else if(typeof MessageChannel<"u"){var P=new MessageChannel,se=P.port2;P.port1.onmessage=pe,ye=function(){se.postMessage(null)}}else ye=function(){J(pe,0)};function _e(A,y){I=J(function(){A(r.unstable_now())},y)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(A){A.callback=null},r.unstable_forceFrameRate=function(A){0>A||125<A?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):me=0<A?Math.floor(1e3/A):5},r.unstable_getCurrentPriorityLevel=function(){return Z},r.unstable_next=function(A){switch(Z){case 1:case 2:case 3:var y=3;break;default:y=Z}var K=Z;Z=y;try{return A()}finally{Z=K}},r.unstable_requestPaint=function(){ae=!0},r.unstable_runWithPriority=function(A,y){switch(A){case 1:case 2:case 3:case 4:case 5:break;default:A=3}var K=Z;Z=A;try{return y()}finally{Z=K}},r.unstable_scheduleCallback=function(A,y,K){var ce=r.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?ce+K:ce):K=ce,A){case 1:var te=-1;break;case 2:te=250;break;case 5:te=1073741823;break;case 4:te=1e4;break;default:te=5e3}return te=K+te,A={id:X++,callback:y,priorityLevel:A,startTime:K,expirationTime:te,sortIndex:-1},K>ce?(A.sortIndex=K,T(b,A),j(R)===null&&A===j(b)&&(Y?(de(I),I=-1):Y=!0,_e(ve,K-ce))):(A.sortIndex=te,T(R,A),ie||V||(ie=!0,xe||(xe=!0,ye()))),A},r.unstable_shouldYield=Me,r.unstable_wrapCallback=function(A){var y=Z;return function(){var K=Z;Z=y;try{return A.apply(this,arguments)}finally{Z=K}}}})(Qo)),Qo}var tf;function Qh(){return tf||(tf=1,Yo.exports=Yh()),Yo.exports}var Xo={exports:{}},_t={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lf;function Xh(){if(lf)return _t;lf=1;var r=Jo();function T(R){var b="https://react.dev/errors/"+R;if(1<arguments.length){b+="?args[]="+encodeURIComponent(arguments[1]);for(var X=2;X<arguments.length;X++)b+="&args[]="+encodeURIComponent(arguments[X])}return"Minified React error #"+R+"; visit "+b+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function j(){}var u={d:{f:j,r:function(){throw Error(T(522))},D:j,C:j,L:j,m:j,X:j,S:j,M:j},p:0,findDOMNode:null},N=Symbol.for("react.portal");function D(R,b,X){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:N,key:S==null?null:""+S,children:R,containerInfo:b,implementation:X}}var Q=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function H(R,b){if(R==="font")return"";if(typeof b=="string")return b==="use-credentials"?b:""}return _t.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=u,_t.createPortal=function(R,b){var X=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!b||b.nodeType!==1&&b.nodeType!==9&&b.nodeType!==11)throw Error(T(299));return D(R,b,null,X)},_t.flushSync=function(R){var b=Q.T,X=u.p;try{if(Q.T=null,u.p=2,R)return R()}finally{Q.T=b,u.p=X,u.d.f()}},_t.preconnect=function(R,b){typeof R=="string"&&(b?(b=b.crossOrigin,b=typeof b=="string"?b==="use-credentials"?b:"":void 0):b=null,u.d.C(R,b))},_t.prefetchDNS=function(R){typeof R=="string"&&u.d.D(R)},_t.preinit=function(R,b){if(typeof R=="string"&&b&&typeof b.as=="string"){var X=b.as,S=H(X,b.crossOrigin),Z=typeof b.integrity=="string"?b.integrity:void 0,V=typeof b.fetchPriority=="string"?b.fetchPriority:void 0;X==="style"?u.d.S(R,typeof b.precedence=="string"?b.precedence:void 0,{crossOrigin:S,integrity:Z,fetchPriority:V}):X==="script"&&u.d.X(R,{crossOrigin:S,integrity:Z,fetchPriority:V,nonce:typeof b.nonce=="string"?b.nonce:void 0})}},_t.preinitModule=function(R,b){if(typeof R=="string")if(typeof b=="object"&&b!==null){if(b.as==null||b.as==="script"){var X=H(b.as,b.crossOrigin);u.d.M(R,{crossOrigin:X,integrity:typeof b.integrity=="string"?b.integrity:void 0,nonce:typeof b.nonce=="string"?b.nonce:void 0})}}else b==null&&u.d.M(R)},_t.preload=function(R,b){if(typeof R=="string"&&typeof b=="object"&&b!==null&&typeof b.as=="string"){var X=b.as,S=H(X,b.crossOrigin);u.d.L(R,X,{crossOrigin:S,integrity:typeof b.integrity=="string"?b.integrity:void 0,nonce:typeof b.nonce=="string"?b.nonce:void 0,type:typeof b.type=="string"?b.type:void 0,fetchPriority:typeof b.fetchPriority=="string"?b.fetchPriority:void 0,referrerPolicy:typeof b.referrerPolicy=="string"?b.referrerPolicy:void 0,imageSrcSet:typeof b.imageSrcSet=="string"?b.imageSrcSet:void 0,imageSizes:typeof b.imageSizes=="string"?b.imageSizes:void 0,media:typeof b.media=="string"?b.media:void 0})}},_t.preloadModule=function(R,b){if(typeof R=="string")if(b){var X=H(b.as,b.crossOrigin);u.d.m(R,{as:typeof b.as=="string"&&b.as!=="script"?b.as:void 0,crossOrigin:X,integrity:typeof b.integrity=="string"?b.integrity:void 0})}else u.d.m(R)},_t.requestFormReset=function(R){u.d.r(R)},_t.unstable_batchedUpdates=function(R,b){return R(b)},_t.useFormState=function(R,b,X){return Q.H.useFormState(R,b,X)},_t.useFormStatus=function(){return Q.H.useHostTransitionStatus()},_t.version="19.2.8",_t}var af;function Zh(){if(af)return Xo.exports;af=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(T){console.error(T)}}return r(),Xo.exports=Xh(),Xo.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sf;function Vh(){if(sf)return an;sf=1;var r=Qh(),T=Jo(),j=Zh();function u(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)t+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function N(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function D(e){var t=e,l=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(l=t.return),e=t.return;while(e)}return t.tag===3?l:null}function Q(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function H(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function R(e){if(D(e)!==e)throw Error(u(188))}function b(e){var t=e.alternate;if(!t){if(t=D(e),t===null)throw Error(u(188));return t!==e?null:e}for(var l=e,a=t;;){var n=l.return;if(n===null)break;var i=n.alternate;if(i===null){if(a=n.return,a!==null){l=a;continue}break}if(n.child===i.child){for(i=n.child;i;){if(i===l)return R(n),e;if(i===a)return R(n),t;i=i.sibling}throw Error(u(188))}if(l.return!==a.return)l=n,a=i;else{for(var c=!1,o=n.child;o;){if(o===l){c=!0,l=n,a=i;break}if(o===a){c=!0,a=n,l=i;break}o=o.sibling}if(!c){for(o=i.child;o;){if(o===l){c=!0,l=i,a=n;break}if(o===a){c=!0,a=i,l=n;break}o=o.sibling}if(!c)throw Error(u(189))}}if(l.alternate!==a)throw Error(u(190))}if(l.tag!==3)throw Error(u(188));return l.stateNode.current===l?e:t}function X(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=X(e),t!==null)return t;e=e.sibling}return null}var S=Object.assign,Z=Symbol.for("react.element"),V=Symbol.for("react.transitional.element"),ie=Symbol.for("react.portal"),Y=Symbol.for("react.fragment"),ae=Symbol.for("react.strict_mode"),J=Symbol.for("react.profiler"),de=Symbol.for("react.consumer"),B=Symbol.for("react.context"),F=Symbol.for("react.forward_ref"),ve=Symbol.for("react.suspense"),xe=Symbol.for("react.suspense_list"),I=Symbol.for("react.memo"),me=Symbol.for("react.lazy"),O=Symbol.for("react.activity"),Me=Symbol.for("react.memo_cache_sentinel"),pe=Symbol.iterator;function ye(e){return e===null||typeof e!="object"?null:(e=pe&&e[pe]||e["@@iterator"],typeof e=="function"?e:null)}var P=Symbol.for("react.client.reference");function se(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===P?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Y:return"Fragment";case J:return"Profiler";case ae:return"StrictMode";case ve:return"Suspense";case xe:return"SuspenseList";case O:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case ie:return"Portal";case B:return e.displayName||"Context";case de:return(e._context.displayName||"Context")+".Consumer";case F:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case I:return t=e.displayName||null,t!==null?t:se(e.type)||"Memo";case me:t=e._payload,e=e._init;try{return se(e(t))}catch{}}return null}var _e=Array.isArray,A=T.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,y=j.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,K={pending:!1,data:null,method:null,action:null},ce=[],te=-1;function d(e){return{current:e}}function C(e){0>te||(e.current=ce[te],ce[te]=null,te--)}function $(e,t){te++,ce[te]=e.current,e.current=t}var W=d(null),G=d(null),he=d(null),Ne=d(null);function Ve(e,t){switch($(he,t),$(G,e),$(W,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?v0(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=v0(t),e=y0(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}C(W),$(W,e)}function He(){C(W),C(G),C(he)}function Et(e){e.memoizedState!==null&&$(Ne,e);var t=W.current,l=y0(t,e.type);t!==l&&($(G,e),$(W,l))}function At(e){G.current===e&&(C(W),C(G)),Ne.current===e&&(C(Ne),Is._currentValue=K)}var L,Se;function re(e){if(L===void 0)try{throw Error()}catch(l){var t=l.stack.trim().match(/\n( *(at )?)/);L=t&&t[1]||"",Se=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+L+e+Se}var nt=!1;function Qe(e,t){if(!e||nt)return"";nt=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var k=function(){throw Error()};if(Object.defineProperty(k.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(k,[])}catch(E){var v=E}Reflect.construct(e,[],k)}else{try{k.call()}catch(E){v=E}e.call(k.prototype)}}else{try{throw Error()}catch(E){v=E}(k=e())&&typeof k.catch=="function"&&k.catch(function(){})}}catch(E){if(E&&v&&typeof E.stack=="string")return[E.stack,v.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),c=i[0],o=i[1];if(c&&o){var f=c.split(`
`),g=o.split(`
`);for(n=a=0;a<f.length&&!f[a].includes("DetermineComponentFrameRoot");)a++;for(;n<g.length&&!g[n].includes("DetermineComponentFrameRoot");)n++;if(a===f.length||n===g.length)for(a=f.length-1,n=g.length-1;1<=a&&0<=n&&f[a]!==g[n];)n--;for(;1<=a&&0<=n;a--,n--)if(f[a]!==g[n]){if(a!==1||n!==1)do if(a--,n--,0>n||f[a]!==g[n]){var z=`
`+f[a].replace(" at new "," at ");return e.displayName&&z.includes("<anonymous>")&&(z=z.replace("<anonymous>",e.displayName)),z}while(1<=a&&0<=n);break}}}finally{nt=!1,Error.prepareStackTrace=l}return(l=e?e.displayName||e.name:"")?re(l):""}function Mt(e,t){switch(e.tag){case 26:case 27:case 5:return re(e.type);case 16:return re("Lazy");case 13:return e.child!==t&&t!==null?re("Suspense Fallback"):re("Suspense");case 19:return re("SuspenseList");case 0:case 15:return Qe(e.type,!1);case 11:return Qe(e.type.render,!1);case 1:return Qe(e.type,!0);case 31:return re("Activity");default:return""}}function bt(e){try{var t="",l=null;do t+=Mt(e,l),l=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var ft=Object.prototype.hasOwnProperty,Vt=r.unstable_scheduleCallback,M=r.unstable_cancelCallback,ze=r.unstable_shouldYield,Fe=r.unstable_requestPaint,h=r.unstable_now,q=r.unstable_getCurrentPriorityLevel,ee=r.unstable_ImmediatePriority,ue=r.unstable_UserBlockingPriority,oe=r.unstable_NormalPriority,ge=r.unstable_LowPriority,et=r.unstable_IdlePriority,Re=r.log,zt=r.unstable_setDisableYieldValue,Dl=null,St=null;function nl(e){if(typeof Re=="function"&&zt(e),St&&typeof St.setStrictMode=="function")try{St.setStrictMode(Dl,e)}catch{}}var wt=Math.clz32?Math.clz32:Te,nn=Math.log,w=Math.LN2;function Te(e){return e>>>=0,e===0?32:31-(nn(e)/w|0)|0}var Ge=256,lt=262144,wa=4194304;function sa(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function cn(e,t,l){var a=e.pendingLanes;if(a===0)return 0;var n=0,i=e.suspendedLanes,c=e.pingedLanes;e=e.warmLanes;var o=a&134217727;return o!==0?(a=o&~i,a!==0?n=sa(a):(c&=o,c!==0?n=sa(c):l||(l=o&~e,l!==0&&(n=sa(l))))):(o=a&~i,o!==0?n=sa(o):c!==0?n=sa(c):l||(l=a&~e,l!==0&&(n=sa(l)))),n===0?0:t!==0&&t!==n&&(t&i)===0&&(i=n&-n,l=t&-t,i>=l||i===32&&(l&4194048)!==0)?t:n}function ds(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Tf(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function er(){var e=wa;return wa<<=1,(wa&62914560)===0&&(wa=4194304),e}function Ti(e){for(var t=[],l=0;31>l;l++)t.push(e);return t}function fs(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Cf(e,t,l,a,n,i){var c=e.pendingLanes;e.pendingLanes=l,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=l,e.entangledLanes&=l,e.errorRecoveryDisabledLanes&=l,e.shellSuspendCounter=0;var o=e.entanglements,f=e.expirationTimes,g=e.hiddenUpdates;for(l=c&~l;0<l;){var z=31-wt(l),k=1<<z;o[z]=0,f[z]=-1;var v=g[z];if(v!==null)for(g[z]=null,z=0;z<v.length;z++){var E=v[z];E!==null&&(E.lane&=-536870913)}l&=~k}a!==0&&tr(e,a,0),i!==0&&n===0&&e.tag!==0&&(e.suspendedLanes|=i&~(c&~t))}function tr(e,t,l){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-wt(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|l&261930}function lr(e,t){var l=e.entangledLanes|=t;for(e=e.entanglements;l;){var a=31-wt(l),n=1<<a;n&t|e[a]&t&&(e[a]|=t),l&=~n}}function ar(e,t){var l=t&-t;return l=(l&42)!==0?1:Ci(l),(l&(e.suspendedLanes|t))!==0?0:l}function Ci(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Ei(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function sr(){var e=y.p;return e!==0?e:(e=window.event,e===void 0?32:Q0(e.type))}function nr(e,t){var l=y.p;try{return y.p=e,t()}finally{y.p=l}}var Ul=Math.random().toString(36).slice(2),pt="__reactFiber$"+Ul,Dt="__reactProps$"+Ul,_a="__reactContainer$"+Ul,Ai="__reactEvents$"+Ul,Ef="__reactListeners$"+Ul,Af="__reactHandles$"+Ul,ir="__reactResources$"+Ul,xs="__reactMarker$"+Ul;function Mi(e){delete e[pt],delete e[Dt],delete e[Ai],delete e[Ef],delete e[Af]}function Ta(e){var t=e[pt];if(t)return t;for(var l=e.parentNode;l;){if(t=l[_a]||l[pt]){if(l=t.alternate,t.child!==null||l!==null&&l.child!==null)for(e=C0(e);e!==null;){if(l=e[pt])return l;e=C0(e)}return t}e=l,l=e.parentNode}return null}function Ca(e){if(e=e[pt]||e[_a]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function hs(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(u(33))}function Ea(e){var t=e[ir];return t||(t=e[ir]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function ht(e){e[xs]=!0}var cr=new Set,or={};function na(e,t){Aa(e,t),Aa(e+"Capture",t)}function Aa(e,t){for(or[e]=t,e=0;e<t.length;e++)cr.add(t[e])}var Mf=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),rr={},ur={};function zf(e){return ft.call(ur,e)?!0:ft.call(rr,e)?!1:Mf.test(e)?ur[e]=!0:(rr[e]=!0,!1)}function on(e,t,l){if(zf(t))if(l===null)e.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+l)}}function rn(e,t,l){if(l===null)e.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+l)}}function xl(e,t,l,a){if(a===null)e.removeAttribute(l);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(l);return}e.setAttributeNS(t,l,""+a)}}function $t(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function dr(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Df(e,t,l){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var n=a.get,i=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return n.call(this)},set:function(c){l=""+c,i.call(this,c)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return l},setValue:function(c){l=""+c},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function zi(e){if(!e._valueTracker){var t=dr(e)?"checked":"value";e._valueTracker=Df(e,t,""+e[t])}}function fr(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var l=t.getValue(),a="";return e&&(a=dr(e)?e.checked?"true":"false":e.value),e=a,e!==l?(t.setValue(e),!0):!1}function un(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Uf=/[\n"\\]/g;function Kt(e){return e.replace(Uf,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Di(e,t,l,a,n,i,c,o){e.name="",c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.type=c:e.removeAttribute("type"),t!=null?c==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+$t(t)):e.value!==""+$t(t)&&(e.value=""+$t(t)):c!=="submit"&&c!=="reset"||e.removeAttribute("value"),t!=null?Ui(e,c,$t(t)):l!=null?Ui(e,c,$t(l)):a!=null&&e.removeAttribute("value"),n==null&&i!=null&&(e.defaultChecked=!!i),n!=null&&(e.checked=n&&typeof n!="function"&&typeof n!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+$t(o):e.removeAttribute("name")}function xr(e,t,l,a,n,i,c,o){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||l!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){zi(e);return}l=l!=null?""+$t(l):"",t=t!=null?""+$t(t):l,o||t===e.value||(e.value=t),e.defaultValue=t}a=a??n,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=o?e.checked:!!a,e.defaultChecked=!!a,c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(e.name=c),zi(e)}function Ui(e,t,l){t==="number"&&un(e.ownerDocument)===e||e.defaultValue===""+l||(e.defaultValue=""+l)}function Ma(e,t,l,a){if(e=e.options,t){t={};for(var n=0;n<l.length;n++)t["$"+l[n]]=!0;for(l=0;l<e.length;l++)n=t.hasOwnProperty("$"+e[l].value),e[l].selected!==n&&(e[l].selected=n),n&&a&&(e[l].defaultSelected=!0)}else{for(l=""+$t(l),t=null,n=0;n<e.length;n++){if(e[n].value===l){e[n].selected=!0,a&&(e[n].defaultSelected=!0);return}t!==null||e[n].disabled||(t=e[n])}t!==null&&(t.selected=!0)}}function hr(e,t,l){if(t!=null&&(t=""+$t(t),t!==e.value&&(e.value=t),l==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=l!=null?""+$t(l):""}function mr(e,t,l,a){if(t==null){if(a!=null){if(l!=null)throw Error(u(92));if(_e(a)){if(1<a.length)throw Error(u(93));a=a[0]}l=a}l==null&&(l=""),t=l}l=$t(t),e.defaultValue=l,a=e.textContent,a===l&&a!==""&&a!==null&&(e.value=a),zi(e)}function za(e,t){if(t){var l=e.firstChild;if(l&&l===e.lastChild&&l.nodeType===3){l.nodeValue=t;return}}e.textContent=t}var Of=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function br(e,t,l){var a=t.indexOf("--")===0;l==null||typeof l=="boolean"||l===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,l):typeof l!="number"||l===0||Of.has(t)?t==="float"?e.cssFloat=l:e[t]=(""+l).trim():e[t]=l+"px"}function pr(e,t,l){if(t!=null&&typeof t!="object")throw Error(u(62));if(e=e.style,l!=null){for(var a in l)!l.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="");for(var n in t)a=t[n],t.hasOwnProperty(n)&&l[n]!==a&&br(e,n,a)}else for(var i in t)t.hasOwnProperty(i)&&br(e,i,t[i])}function Oi(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var kf=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Lf=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function dn(e){return Lf.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function hl(){}var ki=null;function Li(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Da=null,Ua=null;function gr(e){var t=Ca(e);if(t&&(e=t.stateNode)){var l=e[Dt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Di(e,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name),t=l.name,l.type==="radio"&&t!=null){for(l=e;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll('input[name="'+Kt(""+t)+'"][type="radio"]'),t=0;t<l.length;t++){var a=l[t];if(a!==e&&a.form===e.form){var n=a[Dt]||null;if(!n)throw Error(u(90));Di(a,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<l.length;t++)a=l[t],a.form===e.form&&fr(a)}break e;case"textarea":hr(e,l.value,l.defaultValue);break e;case"select":t=l.value,t!=null&&Ma(e,!!l.multiple,t,!1)}}}var Ri=!1;function vr(e,t,l){if(Ri)return e(t,l);Ri=!0;try{var a=e(t);return a}finally{if(Ri=!1,(Da!==null||Ua!==null)&&(In(),Da&&(t=Da,e=Ua,Ua=Da=null,gr(t),e)))for(t=0;t<e.length;t++)gr(e[t])}}function ms(e,t){var l=e.stateNode;if(l===null)return null;var a=l[Dt]||null;if(a===null)return null;l=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(l&&typeof l!="function")throw Error(u(231,t,typeof l));return l}var ml=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Hi=!1;if(ml)try{var bs={};Object.defineProperty(bs,"passive",{get:function(){Hi=!0}}),window.addEventListener("test",bs,bs),window.removeEventListener("test",bs,bs)}catch{Hi=!1}var Ol=null,Bi=null,fn=null;function yr(){if(fn)return fn;var e,t=Bi,l=t.length,a,n="value"in Ol?Ol.value:Ol.textContent,i=n.length;for(e=0;e<l&&t[e]===n[e];e++);var c=l-e;for(a=1;a<=c&&t[l-a]===n[i-a];a++);return fn=n.slice(e,1<a?1-a:void 0)}function xn(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function hn(){return!0}function jr(){return!1}function Ut(e){function t(l,a,n,i,c){this._reactName=l,this._targetInst=n,this.type=a,this.nativeEvent=i,this.target=c,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(l=e[o],this[o]=l?l(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?hn:jr,this.isPropagationStopped=jr,this}return S(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=hn)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=hn)},persist:function(){},isPersistent:hn}),t}var ia={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},mn=Ut(ia),ps=S({},ia,{view:0,detail:0}),Rf=Ut(ps),qi,Gi,gs,bn=S({},ps,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Qi,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==gs&&(gs&&e.type==="mousemove"?(qi=e.screenX-gs.screenX,Gi=e.screenY-gs.screenY):Gi=qi=0,gs=e),qi)},movementY:function(e){return"movementY"in e?e.movementY:Gi}}),Nr=Ut(bn),Hf=S({},bn,{dataTransfer:0}),Bf=Ut(Hf),qf=S({},ps,{relatedTarget:0}),Yi=Ut(qf),Gf=S({},ia,{animationName:0,elapsedTime:0,pseudoElement:0}),Yf=Ut(Gf),Qf=S({},ia,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Xf=Ut(Qf),Zf=S({},ia,{data:0}),Sr=Ut(Zf),Vf={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},$f={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Kf={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Jf(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Kf[e])?!!t[e]:!1}function Qi(){return Jf}var Wf=S({},ps,{key:function(e){if(e.key){var t=Vf[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=xn(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?$f[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Qi,charCode:function(e){return e.type==="keypress"?xn(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?xn(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Ff=Ut(Wf),If=S({},bn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),wr=Ut(If),Pf=S({},ps,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Qi}),ex=Ut(Pf),tx=S({},ia,{propertyName:0,elapsedTime:0,pseudoElement:0}),lx=Ut(tx),ax=S({},bn,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),sx=Ut(ax),nx=S({},ia,{newState:0,oldState:0}),ix=Ut(nx),cx=[9,13,27,32],Xi=ml&&"CompositionEvent"in window,vs=null;ml&&"documentMode"in document&&(vs=document.documentMode);var ox=ml&&"TextEvent"in window&&!vs,_r=ml&&(!Xi||vs&&8<vs&&11>=vs),Tr=" ",Cr=!1;function Er(e,t){switch(e){case"keyup":return cx.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ar(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Oa=!1;function rx(e,t){switch(e){case"compositionend":return Ar(t);case"keypress":return t.which!==32?null:(Cr=!0,Tr);case"textInput":return e=t.data,e===Tr&&Cr?null:e;default:return null}}function ux(e,t){if(Oa)return e==="compositionend"||!Xi&&Er(e,t)?(e=yr(),fn=Bi=Ol=null,Oa=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return _r&&t.locale!=="ko"?null:t.data;default:return null}}var dx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Mr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!dx[e.type]:t==="textarea"}function zr(e,t,l,a){Da?Ua?Ua.push(a):Ua=[a]:Da=a,t=ni(t,"onChange"),0<t.length&&(l=new mn("onChange","change",null,l,a),e.push({event:l,listeners:t}))}var ys=null,js=null;function fx(e){x0(e,0)}function pn(e){var t=hs(e);if(fr(t))return e}function Dr(e,t){if(e==="change")return t}var Ur=!1;if(ml){var Zi;if(ml){var Vi="oninput"in document;if(!Vi){var Or=document.createElement("div");Or.setAttribute("oninput","return;"),Vi=typeof Or.oninput=="function"}Zi=Vi}else Zi=!1;Ur=Zi&&(!document.documentMode||9<document.documentMode)}function kr(){ys&&(ys.detachEvent("onpropertychange",Lr),js=ys=null)}function Lr(e){if(e.propertyName==="value"&&pn(js)){var t=[];zr(t,js,e,Li(e)),vr(fx,t)}}function xx(e,t,l){e==="focusin"?(kr(),ys=t,js=l,ys.attachEvent("onpropertychange",Lr)):e==="focusout"&&kr()}function hx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return pn(js)}function mx(e,t){if(e==="click")return pn(t)}function bx(e,t){if(e==="input"||e==="change")return pn(t)}function px(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Bt=typeof Object.is=="function"?Object.is:px;function Ns(e,t){if(Bt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var l=Object.keys(e),a=Object.keys(t);if(l.length!==a.length)return!1;for(a=0;a<l.length;a++){var n=l[a];if(!ft.call(t,n)||!Bt(e[n],t[n]))return!1}return!0}function Rr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Hr(e,t){var l=Rr(e);e=0;for(var a;l;){if(l.nodeType===3){if(a=e+l.textContent.length,e<=t&&a>=t)return{node:l,offset:t-e};e=a}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=Rr(l)}}function Br(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Br(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function qr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=un(e.document);t instanceof e.HTMLIFrameElement;){try{var l=typeof t.contentWindow.location.href=="string"}catch{l=!1}if(l)e=t.contentWindow;else break;t=un(e.document)}return t}function $i(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var gx=ml&&"documentMode"in document&&11>=document.documentMode,ka=null,Ki=null,Ss=null,Ji=!1;function Gr(e,t,l){var a=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;Ji||ka==null||ka!==un(a)||(a=ka,"selectionStart"in a&&$i(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Ss&&Ns(Ss,a)||(Ss=a,a=ni(Ki,"onSelect"),0<a.length&&(t=new mn("onSelect","select",null,t,l),e.push({event:t,listeners:a}),t.target=ka)))}function ca(e,t){var l={};return l[e.toLowerCase()]=t.toLowerCase(),l["Webkit"+e]="webkit"+t,l["Moz"+e]="moz"+t,l}var La={animationend:ca("Animation","AnimationEnd"),animationiteration:ca("Animation","AnimationIteration"),animationstart:ca("Animation","AnimationStart"),transitionrun:ca("Transition","TransitionRun"),transitionstart:ca("Transition","TransitionStart"),transitioncancel:ca("Transition","TransitionCancel"),transitionend:ca("Transition","TransitionEnd")},Wi={},Yr={};ml&&(Yr=document.createElement("div").style,"AnimationEvent"in window||(delete La.animationend.animation,delete La.animationiteration.animation,delete La.animationstart.animation),"TransitionEvent"in window||delete La.transitionend.transition);function oa(e){if(Wi[e])return Wi[e];if(!La[e])return e;var t=La[e],l;for(l in t)if(t.hasOwnProperty(l)&&l in Yr)return Wi[e]=t[l];return e}var Qr=oa("animationend"),Xr=oa("animationiteration"),Zr=oa("animationstart"),vx=oa("transitionrun"),yx=oa("transitionstart"),jx=oa("transitioncancel"),Vr=oa("transitionend"),$r=new Map,Fi="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Fi.push("scrollEnd");function il(e,t){$r.set(e,t),na(t,[e])}var gn=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Jt=[],Ra=0,Ii=0;function vn(){for(var e=Ra,t=Ii=Ra=0;t<e;){var l=Jt[t];Jt[t++]=null;var a=Jt[t];Jt[t++]=null;var n=Jt[t];Jt[t++]=null;var i=Jt[t];if(Jt[t++]=null,a!==null&&n!==null){var c=a.pending;c===null?n.next=n:(n.next=c.next,c.next=n),a.pending=n}i!==0&&Kr(l,n,i)}}function yn(e,t,l,a){Jt[Ra++]=e,Jt[Ra++]=t,Jt[Ra++]=l,Jt[Ra++]=a,Ii|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Pi(e,t,l,a){return yn(e,t,l,a),jn(e)}function ra(e,t){return yn(e,null,null,t),jn(e)}function Kr(e,t,l){e.lanes|=l;var a=e.alternate;a!==null&&(a.lanes|=l);for(var n=!1,i=e.return;i!==null;)i.childLanes|=l,a=i.alternate,a!==null&&(a.childLanes|=l),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(n=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,n&&t!==null&&(n=31-wt(l),e=i.hiddenUpdates,a=e[n],a===null?e[n]=[t]:a.push(t),t.lane=l|536870912),i):null}function jn(e){if(50<Zs)throw Zs=0,oo=null,Error(u(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ha={};function Nx(e,t,l,a){this.tag=e,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qt(e,t,l,a){return new Nx(e,t,l,a)}function ec(e){return e=e.prototype,!(!e||!e.isReactComponent)}function bl(e,t){var l=e.alternate;return l===null?(l=qt(e.tag,t,e.key,e.mode),l.elementType=e.elementType,l.type=e.type,l.stateNode=e.stateNode,l.alternate=e,e.alternate=l):(l.pendingProps=t,l.type=e.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=e.flags&65011712,l.childLanes=e.childLanes,l.lanes=e.lanes,l.child=e.child,l.memoizedProps=e.memoizedProps,l.memoizedState=e.memoizedState,l.updateQueue=e.updateQueue,t=e.dependencies,l.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},l.sibling=e.sibling,l.index=e.index,l.ref=e.ref,l.refCleanup=e.refCleanup,l}function Jr(e,t){e.flags&=65011714;var l=e.alternate;return l===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=l.childLanes,e.lanes=l.lanes,e.child=l.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=l.memoizedProps,e.memoizedState=l.memoizedState,e.updateQueue=l.updateQueue,e.type=l.type,t=l.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Nn(e,t,l,a,n,i){var c=0;if(a=e,typeof e=="function")ec(e)&&(c=1);else if(typeof e=="string")c=Ch(e,l,W.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case O:return e=qt(31,l,t,n),e.elementType=O,e.lanes=i,e;case Y:return ua(l.children,n,i,t);case ae:c=8,n|=24;break;case J:return e=qt(12,l,t,n|2),e.elementType=J,e.lanes=i,e;case ve:return e=qt(13,l,t,n),e.elementType=ve,e.lanes=i,e;case xe:return e=qt(19,l,t,n),e.elementType=xe,e.lanes=i,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case B:c=10;break e;case de:c=9;break e;case F:c=11;break e;case I:c=14;break e;case me:c=16,a=null;break e}c=29,l=Error(u(130,e===null?"null":typeof e,"")),a=null}return t=qt(c,l,t,n),t.elementType=e,t.type=a,t.lanes=i,t}function ua(e,t,l,a){return e=qt(7,e,a,t),e.lanes=l,e}function tc(e,t,l){return e=qt(6,e,null,t),e.lanes=l,e}function Wr(e){var t=qt(18,null,null,0);return t.stateNode=e,t}function lc(e,t,l){return t=qt(4,e.children!==null?e.children:[],e.key,t),t.lanes=l,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Fr=new WeakMap;function Wt(e,t){if(typeof e=="object"&&e!==null){var l=Fr.get(e);return l!==void 0?l:(t={value:e,source:t,stack:bt(t)},Fr.set(e,t),t)}return{value:e,source:t,stack:bt(t)}}var Ba=[],qa=0,Sn=null,ws=0,Ft=[],It=0,kl=null,rl=1,ul="";function pl(e,t){Ba[qa++]=ws,Ba[qa++]=Sn,Sn=e,ws=t}function Ir(e,t,l){Ft[It++]=rl,Ft[It++]=ul,Ft[It++]=kl,kl=e;var a=rl;e=ul;var n=32-wt(a)-1;a&=~(1<<n),l+=1;var i=32-wt(t)+n;if(30<i){var c=n-n%5;i=(a&(1<<c)-1).toString(32),a>>=c,n-=c,rl=1<<32-wt(t)+n|l<<n|a,ul=i+e}else rl=1<<i|l<<n|a,ul=e}function ac(e){e.return!==null&&(pl(e,1),Ir(e,1,0))}function sc(e){for(;e===Sn;)Sn=Ba[--qa],Ba[qa]=null,ws=Ba[--qa],Ba[qa]=null;for(;e===kl;)kl=Ft[--It],Ft[It]=null,ul=Ft[--It],Ft[It]=null,rl=Ft[--It],Ft[It]=null}function Pr(e,t){Ft[It++]=rl,Ft[It++]=ul,Ft[It++]=kl,rl=t.id,ul=t.overflow,kl=e}var gt=null,Ie=null,Le=!1,Ll=null,Pt=!1,nc=Error(u(519));function Rl(e){var t=Error(u(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw _s(Wt(t,e)),nc}function eu(e){var t=e.stateNode,l=e.type,a=e.memoizedProps;switch(t[pt]=e,t[Dt]=a,l){case"dialog":Ue("cancel",t),Ue("close",t);break;case"iframe":case"object":case"embed":Ue("load",t);break;case"video":case"audio":for(l=0;l<$s.length;l++)Ue($s[l],t);break;case"source":Ue("error",t);break;case"img":case"image":case"link":Ue("error",t),Ue("load",t);break;case"details":Ue("toggle",t);break;case"input":Ue("invalid",t),xr(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Ue("invalid",t);break;case"textarea":Ue("invalid",t),mr(t,a.value,a.defaultValue,a.children)}l=a.children,typeof l!="string"&&typeof l!="number"&&typeof l!="bigint"||t.textContent===""+l||a.suppressHydrationWarning===!0||p0(t.textContent,l)?(a.popover!=null&&(Ue("beforetoggle",t),Ue("toggle",t)),a.onScroll!=null&&Ue("scroll",t),a.onScrollEnd!=null&&Ue("scrollend",t),a.onClick!=null&&(t.onclick=hl),t=!0):t=!1,t||Rl(e,!0)}function tu(e){for(gt=e.return;gt;)switch(gt.tag){case 5:case 31:case 13:Pt=!1;return;case 27:case 3:Pt=!0;return;default:gt=gt.return}}function Ga(e){if(e!==gt)return!1;if(!Le)return tu(e),Le=!0,!1;var t=e.tag,l;if((l=t!==3&&t!==27)&&((l=t===5)&&(l=e.type,l=!(l!=="form"&&l!=="button")||wo(e.type,e.memoizedProps)),l=!l),l&&Ie&&Rl(e),tu(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));Ie=T0(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));Ie=T0(e)}else t===27?(t=Ie,Fl(e.type)?(e=Ao,Ao=null,Ie=e):Ie=t):Ie=gt?tl(e.stateNode.nextSibling):null;return!0}function da(){Ie=gt=null,Le=!1}function ic(){var e=Ll;return e!==null&&(Rt===null?Rt=e:Rt.push.apply(Rt,e),Ll=null),e}function _s(e){Ll===null?Ll=[e]:Ll.push(e)}var cc=d(null),fa=null,gl=null;function Hl(e,t,l){$(cc,t._currentValue),t._currentValue=l}function vl(e){e._currentValue=cc.current,C(cc)}function oc(e,t,l){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===l)break;e=e.return}}function rc(e,t,l,a){var n=e.child;for(n!==null&&(n.return=e);n!==null;){var i=n.dependencies;if(i!==null){var c=n.child;i=i.firstContext;e:for(;i!==null;){var o=i;i=n;for(var f=0;f<t.length;f++)if(o.context===t[f]){i.lanes|=l,o=i.alternate,o!==null&&(o.lanes|=l),oc(i.return,l,e),a||(c=null);break e}i=o.next}}else if(n.tag===18){if(c=n.return,c===null)throw Error(u(341));c.lanes|=l,i=c.alternate,i!==null&&(i.lanes|=l),oc(c,l,e),c=null}else c=n.child;if(c!==null)c.return=n;else for(c=n;c!==null;){if(c===e){c=null;break}if(n=c.sibling,n!==null){n.return=c.return,c=n;break}c=c.return}n=c}}function Ya(e,t,l,a){e=null;for(var n=t,i=!1;n!==null;){if(!i){if((n.flags&524288)!==0)i=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var c=n.alternate;if(c===null)throw Error(u(387));if(c=c.memoizedProps,c!==null){var o=n.type;Bt(n.pendingProps.value,c.value)||(e!==null?e.push(o):e=[o])}}else if(n===Ne.current){if(c=n.alternate,c===null)throw Error(u(387));c.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(e!==null?e.push(Is):e=[Is])}n=n.return}e!==null&&rc(t,e,l,a),t.flags|=262144}function wn(e){for(e=e.firstContext;e!==null;){if(!Bt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function xa(e){fa=e,gl=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function vt(e){return lu(fa,e)}function _n(e,t){return fa===null&&xa(e),lu(e,t)}function lu(e,t){var l=t._currentValue;if(t={context:t,memoizedValue:l,next:null},gl===null){if(e===null)throw Error(u(308));gl=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else gl=gl.next=t;return l}var Sx=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(l,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(l){return l()})}},wx=r.unstable_scheduleCallback,_x=r.unstable_NormalPriority,ot={$$typeof:B,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function uc(){return{controller:new Sx,data:new Map,refCount:0}}function Ts(e){e.refCount--,e.refCount===0&&wx(_x,function(){e.controller.abort()})}var Cs=null,dc=0,Qa=0,Xa=null;function Tx(e,t){if(Cs===null){var l=Cs=[];dc=0,Qa=mo(),Xa={status:"pending",value:void 0,then:function(a){l.push(a)}}}return dc++,t.then(au,au),t}function au(){if(--dc===0&&Cs!==null){Xa!==null&&(Xa.status="fulfilled");var e=Cs;Cs=null,Qa=0,Xa=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Cx(e,t){var l=[],a={status:"pending",value:null,reason:null,then:function(n){l.push(n)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var n=0;n<l.length;n++)(0,l[n])(t)},function(n){for(a.status="rejected",a.reason=n,n=0;n<l.length;n++)(0,l[n])(void 0)}),a}var su=A.S;A.S=function(e,t){Gd=h(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Tx(e,t),su!==null&&su(e,t)};var ha=d(null);function fc(){var e=ha.current;return e!==null?e:We.pooledCache}function Tn(e,t){t===null?$(ha,ha.current):$(ha,t.pool)}function nu(){var e=fc();return e===null?null:{parent:ot._currentValue,pool:e}}var Za=Error(u(460)),xc=Error(u(474)),Cn=Error(u(542)),En={then:function(){}};function iu(e){return e=e.status,e==="fulfilled"||e==="rejected"}function cu(e,t,l){switch(l=e[l],l===void 0?e.push(t):l!==t&&(t.then(hl,hl),t=l),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,ru(e),e;default:if(typeof t.status=="string")t.then(hl,hl);else{if(e=We,e!==null&&100<e.shellSuspendCounter)throw Error(u(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=a}},function(a){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,ru(e),e}throw ba=t,Za}}function ma(e){try{var t=e._init;return t(e._payload)}catch(l){throw l!==null&&typeof l=="object"&&typeof l.then=="function"?(ba=l,Za):l}}var ba=null;function ou(){if(ba===null)throw Error(u(459));var e=ba;return ba=null,e}function ru(e){if(e===Za||e===Cn)throw Error(u(483))}var Va=null,Es=0;function An(e){var t=Es;return Es+=1,Va===null&&(Va=[]),cu(Va,e,t)}function As(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Mn(e,t){throw t.$$typeof===Z?Error(u(525)):(e=Object.prototype.toString.call(t),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function uu(e){function t(m,x){if(e){var p=m.deletions;p===null?(m.deletions=[x],m.flags|=16):p.push(x)}}function l(m,x){if(!e)return null;for(;x!==null;)t(m,x),x=x.sibling;return null}function a(m){for(var x=new Map;m!==null;)m.key!==null?x.set(m.key,m):x.set(m.index,m),m=m.sibling;return x}function n(m,x){return m=bl(m,x),m.index=0,m.sibling=null,m}function i(m,x,p){return m.index=p,e?(p=m.alternate,p!==null?(p=p.index,p<x?(m.flags|=67108866,x):p):(m.flags|=67108866,x)):(m.flags|=1048576,x)}function c(m){return e&&m.alternate===null&&(m.flags|=67108866),m}function o(m,x,p,U){return x===null||x.tag!==6?(x=tc(p,m.mode,U),x.return=m,x):(x=n(x,p),x.return=m,x)}function f(m,x,p,U){var fe=p.type;return fe===Y?z(m,x,p.props.children,U,p.key):x!==null&&(x.elementType===fe||typeof fe=="object"&&fe!==null&&fe.$$typeof===me&&ma(fe)===x.type)?(x=n(x,p.props),As(x,p),x.return=m,x):(x=Nn(p.type,p.key,p.props,null,m.mode,U),As(x,p),x.return=m,x)}function g(m,x,p,U){return x===null||x.tag!==4||x.stateNode.containerInfo!==p.containerInfo||x.stateNode.implementation!==p.implementation?(x=lc(p,m.mode,U),x.return=m,x):(x=n(x,p.children||[]),x.return=m,x)}function z(m,x,p,U,fe){return x===null||x.tag!==7?(x=ua(p,m.mode,U,fe),x.return=m,x):(x=n(x,p),x.return=m,x)}function k(m,x,p){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return x=tc(""+x,m.mode,p),x.return=m,x;if(typeof x=="object"&&x!==null){switch(x.$$typeof){case V:return p=Nn(x.type,x.key,x.props,null,m.mode,p),As(p,x),p.return=m,p;case ie:return x=lc(x,m.mode,p),x.return=m,x;case me:return x=ma(x),k(m,x,p)}if(_e(x)||ye(x))return x=ua(x,m.mode,p,null),x.return=m,x;if(typeof x.then=="function")return k(m,An(x),p);if(x.$$typeof===B)return k(m,_n(m,x),p);Mn(m,x)}return null}function v(m,x,p,U){var fe=x!==null?x.key:null;if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return fe!==null?null:o(m,x,""+p,U);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case V:return p.key===fe?f(m,x,p,U):null;case ie:return p.key===fe?g(m,x,p,U):null;case me:return p=ma(p),v(m,x,p,U)}if(_e(p)||ye(p))return fe!==null?null:z(m,x,p,U,null);if(typeof p.then=="function")return v(m,x,An(p),U);if(p.$$typeof===B)return v(m,x,_n(m,p),U);Mn(m,p)}return null}function E(m,x,p,U,fe){if(typeof U=="string"&&U!==""||typeof U=="number"||typeof U=="bigint")return m=m.get(p)||null,o(x,m,""+U,fe);if(typeof U=="object"&&U!==null){switch(U.$$typeof){case V:return m=m.get(U.key===null?p:U.key)||null,f(x,m,U,fe);case ie:return m=m.get(U.key===null?p:U.key)||null,g(x,m,U,fe);case me:return U=ma(U),E(m,x,p,U,fe)}if(_e(U)||ye(U))return m=m.get(p)||null,z(x,m,U,fe,null);if(typeof U.then=="function")return E(m,x,p,An(U),fe);if(U.$$typeof===B)return E(m,x,p,_n(x,U),fe);Mn(x,U)}return null}function le(m,x,p,U){for(var fe=null,Be=null,ne=x,Ae=x=0,ke=null;ne!==null&&Ae<p.length;Ae++){ne.index>Ae?(ke=ne,ne=null):ke=ne.sibling;var qe=v(m,ne,p[Ae],U);if(qe===null){ne===null&&(ne=ke);break}e&&ne&&qe.alternate===null&&t(m,ne),x=i(qe,x,Ae),Be===null?fe=qe:Be.sibling=qe,Be=qe,ne=ke}if(Ae===p.length)return l(m,ne),Le&&pl(m,Ae),fe;if(ne===null){for(;Ae<p.length;Ae++)ne=k(m,p[Ae],U),ne!==null&&(x=i(ne,x,Ae),Be===null?fe=ne:Be.sibling=ne,Be=ne);return Le&&pl(m,Ae),fe}for(ne=a(ne);Ae<p.length;Ae++)ke=E(ne,m,Ae,p[Ae],U),ke!==null&&(e&&ke.alternate!==null&&ne.delete(ke.key===null?Ae:ke.key),x=i(ke,x,Ae),Be===null?fe=ke:Be.sibling=ke,Be=ke);return e&&ne.forEach(function(la){return t(m,la)}),Le&&pl(m,Ae),fe}function be(m,x,p,U){if(p==null)throw Error(u(151));for(var fe=null,Be=null,ne=x,Ae=x=0,ke=null,qe=p.next();ne!==null&&!qe.done;Ae++,qe=p.next()){ne.index>Ae?(ke=ne,ne=null):ke=ne.sibling;var la=v(m,ne,qe.value,U);if(la===null){ne===null&&(ne=ke);break}e&&ne&&la.alternate===null&&t(m,ne),x=i(la,x,Ae),Be===null?fe=la:Be.sibling=la,Be=la,ne=ke}if(qe.done)return l(m,ne),Le&&pl(m,Ae),fe;if(ne===null){for(;!qe.done;Ae++,qe=p.next())qe=k(m,qe.value,U),qe!==null&&(x=i(qe,x,Ae),Be===null?fe=qe:Be.sibling=qe,Be=qe);return Le&&pl(m,Ae),fe}for(ne=a(ne);!qe.done;Ae++,qe=p.next())qe=E(ne,m,Ae,qe.value,U),qe!==null&&(e&&qe.alternate!==null&&ne.delete(qe.key===null?Ae:qe.key),x=i(qe,x,Ae),Be===null?fe=qe:Be.sibling=qe,Be=qe);return e&&ne.forEach(function(Hh){return t(m,Hh)}),Le&&pl(m,Ae),fe}function Je(m,x,p,U){if(typeof p=="object"&&p!==null&&p.type===Y&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case V:e:{for(var fe=p.key;x!==null;){if(x.key===fe){if(fe=p.type,fe===Y){if(x.tag===7){l(m,x.sibling),U=n(x,p.props.children),U.return=m,m=U;break e}}else if(x.elementType===fe||typeof fe=="object"&&fe!==null&&fe.$$typeof===me&&ma(fe)===x.type){l(m,x.sibling),U=n(x,p.props),As(U,p),U.return=m,m=U;break e}l(m,x);break}else t(m,x);x=x.sibling}p.type===Y?(U=ua(p.props.children,m.mode,U,p.key),U.return=m,m=U):(U=Nn(p.type,p.key,p.props,null,m.mode,U),As(U,p),U.return=m,m=U)}return c(m);case ie:e:{for(fe=p.key;x!==null;){if(x.key===fe)if(x.tag===4&&x.stateNode.containerInfo===p.containerInfo&&x.stateNode.implementation===p.implementation){l(m,x.sibling),U=n(x,p.children||[]),U.return=m,m=U;break e}else{l(m,x);break}else t(m,x);x=x.sibling}U=lc(p,m.mode,U),U.return=m,m=U}return c(m);case me:return p=ma(p),Je(m,x,p,U)}if(_e(p))return le(m,x,p,U);if(ye(p)){if(fe=ye(p),typeof fe!="function")throw Error(u(150));return p=fe.call(p),be(m,x,p,U)}if(typeof p.then=="function")return Je(m,x,An(p),U);if(p.$$typeof===B)return Je(m,x,_n(m,p),U);Mn(m,p)}return typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint"?(p=""+p,x!==null&&x.tag===6?(l(m,x.sibling),U=n(x,p),U.return=m,m=U):(l(m,x),U=tc(p,m.mode,U),U.return=m,m=U),c(m)):l(m,x)}return function(m,x,p,U){try{Es=0;var fe=Je(m,x,p,U);return Va=null,fe}catch(ne){if(ne===Za||ne===Cn)throw ne;var Be=qt(29,ne,null,m.mode);return Be.lanes=U,Be.return=m,Be}finally{}}}var pa=uu(!0),du=uu(!1),Bl=!1;function hc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function mc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ql(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Gl(e,t,l){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(Ye&2)!==0){var n=a.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),a.pending=t,t=jn(e),Kr(e,null,l),t}return yn(e,a,t,l),jn(e)}function Ms(e,t,l){if(t=t.updateQueue,t!==null&&(t=t.shared,(l&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,l|=a,t.lanes=l,lr(e,l)}}function bc(e,t){var l=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,l===a)){var n=null,i=null;if(l=l.firstBaseUpdate,l!==null){do{var c={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};i===null?n=i=c:i=i.next=c,l=l.next}while(l!==null);i===null?n=i=t:i=i.next=t}else n=i=t;l={baseState:a.baseState,firstBaseUpdate:n,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=l;return}e=l.lastBaseUpdate,e===null?l.firstBaseUpdate=t:e.next=t,l.lastBaseUpdate=t}var pc=!1;function zs(){if(pc){var e=Xa;if(e!==null)throw e}}function Ds(e,t,l,a){pc=!1;var n=e.updateQueue;Bl=!1;var i=n.firstBaseUpdate,c=n.lastBaseUpdate,o=n.shared.pending;if(o!==null){n.shared.pending=null;var f=o,g=f.next;f.next=null,c===null?i=g:c.next=g,c=f;var z=e.alternate;z!==null&&(z=z.updateQueue,o=z.lastBaseUpdate,o!==c&&(o===null?z.firstBaseUpdate=g:o.next=g,z.lastBaseUpdate=f))}if(i!==null){var k=n.baseState;c=0,z=g=f=null,o=i;do{var v=o.lane&-536870913,E=v!==o.lane;if(E?(Oe&v)===v:(a&v)===v){v!==0&&v===Qa&&(pc=!0),z!==null&&(z=z.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var le=e,be=o;v=t;var Je=l;switch(be.tag){case 1:if(le=be.payload,typeof le=="function"){k=le.call(Je,k,v);break e}k=le;break e;case 3:le.flags=le.flags&-65537|128;case 0:if(le=be.payload,v=typeof le=="function"?le.call(Je,k,v):le,v==null)break e;k=S({},k,v);break e;case 2:Bl=!0}}v=o.callback,v!==null&&(e.flags|=64,E&&(e.flags|=8192),E=n.callbacks,E===null?n.callbacks=[v]:E.push(v))}else E={lane:v,tag:o.tag,payload:o.payload,callback:o.callback,next:null},z===null?(g=z=E,f=k):z=z.next=E,c|=v;if(o=o.next,o===null){if(o=n.shared.pending,o===null)break;E=o,o=E.next,E.next=null,n.lastBaseUpdate=E,n.shared.pending=null}}while(!0);z===null&&(f=k),n.baseState=f,n.firstBaseUpdate=g,n.lastBaseUpdate=z,i===null&&(n.shared.lanes=0),Vl|=c,e.lanes=c,e.memoizedState=k}}function fu(e,t){if(typeof e!="function")throw Error(u(191,e));e.call(t)}function xu(e,t){var l=e.callbacks;if(l!==null)for(e.callbacks=null,e=0;e<l.length;e++)fu(l[e],t)}var $a=d(null),zn=d(0);function hu(e,t){e=El,$(zn,e),$($a,t),El=e|t.baseLanes}function gc(){$(zn,El),$($a,$a.current)}function vc(){El=zn.current,C($a),C(zn)}var Gt=d(null),el=null;function Yl(e){var t=e.alternate;$(it,it.current&1),$(Gt,e),el===null&&(t===null||$a.current!==null||t.memoizedState!==null)&&(el=e)}function yc(e){$(it,it.current),$(Gt,e),el===null&&(el=e)}function mu(e){e.tag===22?($(it,it.current),$(Gt,e),el===null&&(el=e)):Ql()}function Ql(){$(it,it.current),$(Gt,Gt.current)}function Yt(e){C(Gt),el===e&&(el=null),C(it)}var it=d(0);function Dn(e){for(var t=e;t!==null;){if(t.tag===13){var l=t.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||Co(l)||Eo(l)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var yl=0,Ce=null,$e=null,rt=null,Un=!1,Ka=!1,ga=!1,On=0,Us=0,Ja=null,Ex=0;function at(){throw Error(u(321))}function jc(e,t){if(t===null)return!1;for(var l=0;l<t.length&&l<e.length;l++)if(!Bt(e[l],t[l]))return!1;return!0}function Nc(e,t,l,a,n,i){return yl=i,Ce=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,A.H=e===null||e.memoizedState===null?Iu:Rc,ga=!1,i=l(a,n),ga=!1,Ka&&(i=pu(t,l,a,n)),bu(e),i}function bu(e){A.H=Ls;var t=$e!==null&&$e.next!==null;if(yl=0,rt=$e=Ce=null,Un=!1,Us=0,Ja=null,t)throw Error(u(300));e===null||ut||(e=e.dependencies,e!==null&&wn(e)&&(ut=!0))}function pu(e,t,l,a){Ce=e;var n=0;do{if(Ka&&(Ja=null),Us=0,Ka=!1,25<=n)throw Error(u(301));if(n+=1,rt=$e=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}A.H=Pu,i=t(l,a)}while(Ka);return i}function Ax(){var e=A.H,t=e.useState()[0];return t=typeof t.then=="function"?Os(t):t,e=e.useState()[0],($e!==null?$e.memoizedState:null)!==e&&(Ce.flags|=1024),t}function Sc(){var e=On!==0;return On=0,e}function wc(e,t,l){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l}function _c(e){if(Un){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Un=!1}yl=0,rt=$e=Ce=null,Ka=!1,Us=On=0,Ja=null}function Ct(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rt===null?Ce.memoizedState=rt=e:rt=rt.next=e,rt}function ct(){if($e===null){var e=Ce.alternate;e=e!==null?e.memoizedState:null}else e=$e.next;var t=rt===null?Ce.memoizedState:rt.next;if(t!==null)rt=t,$e=e;else{if(e===null)throw Ce.alternate===null?Error(u(467)):Error(u(310));$e=e,e={memoizedState:$e.memoizedState,baseState:$e.baseState,baseQueue:$e.baseQueue,queue:$e.queue,next:null},rt===null?Ce.memoizedState=rt=e:rt=rt.next=e}return rt}function kn(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Os(e){var t=Us;return Us+=1,Ja===null&&(Ja=[]),e=cu(Ja,e,t),t=Ce,(rt===null?t.memoizedState:rt.next)===null&&(t=t.alternate,A.H=t===null||t.memoizedState===null?Iu:Rc),e}function Ln(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Os(e);if(e.$$typeof===B)return vt(e)}throw Error(u(438,String(e)))}function Tc(e){var t=null,l=Ce.updateQueue;if(l!==null&&(t=l.memoCache),t==null){var a=Ce.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),l===null&&(l=kn(),Ce.updateQueue=l),l.memoCache=t,l=t.data[t.index],l===void 0)for(l=t.data[t.index]=Array(e),a=0;a<e;a++)l[a]=Me;return t.index++,l}function jl(e,t){return typeof t=="function"?t(e):t}function Rn(e){var t=ct();return Cc(t,$e,e)}function Cc(e,t,l){var a=e.queue;if(a===null)throw Error(u(311));a.lastRenderedReducer=l;var n=e.baseQueue,i=a.pending;if(i!==null){if(n!==null){var c=n.next;n.next=i.next,i.next=c}t.baseQueue=n=i,a.pending=null}if(i=e.baseState,n===null)e.memoizedState=i;else{t=n.next;var o=c=null,f=null,g=t,z=!1;do{var k=g.lane&-536870913;if(k!==g.lane?(Oe&k)===k:(yl&k)===k){var v=g.revertLane;if(v===0)f!==null&&(f=f.next={lane:0,revertLane:0,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null}),k===Qa&&(z=!0);else if((yl&v)===v){g=g.next,v===Qa&&(z=!0);continue}else k={lane:0,revertLane:g.revertLane,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},f===null?(o=f=k,c=i):f=f.next=k,Ce.lanes|=v,Vl|=v;k=g.action,ga&&l(i,k),i=g.hasEagerState?g.eagerState:l(i,k)}else v={lane:k,revertLane:g.revertLane,gesture:g.gesture,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},f===null?(o=f=v,c=i):f=f.next=v,Ce.lanes|=k,Vl|=k;g=g.next}while(g!==null&&g!==t);if(f===null?c=i:f.next=o,!Bt(i,e.memoizedState)&&(ut=!0,z&&(l=Xa,l!==null)))throw l;e.memoizedState=i,e.baseState=c,e.baseQueue=f,a.lastRenderedState=i}return n===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Ec(e){var t=ct(),l=t.queue;if(l===null)throw Error(u(311));l.lastRenderedReducer=e;var a=l.dispatch,n=l.pending,i=t.memoizedState;if(n!==null){l.pending=null;var c=n=n.next;do i=e(i,c.action),c=c.next;while(c!==n);Bt(i,t.memoizedState)||(ut=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),l.lastRenderedState=i}return[i,a]}function gu(e,t,l){var a=Ce,n=ct(),i=Le;if(i){if(l===void 0)throw Error(u(407));l=l()}else l=t();var c=!Bt(($e||n).memoizedState,l);if(c&&(n.memoizedState=l,ut=!0),n=n.queue,zc(ju.bind(null,a,n,e),[e]),n.getSnapshot!==t||c||rt!==null&&rt.memoizedState.tag&1){if(a.flags|=2048,Wa(9,{destroy:void 0},yu.bind(null,a,n,l,t),null),We===null)throw Error(u(349));i||(yl&127)!==0||vu(a,t,l)}return l}function vu(e,t,l){e.flags|=16384,e={getSnapshot:t,value:l},t=Ce.updateQueue,t===null?(t=kn(),Ce.updateQueue=t,t.stores=[e]):(l=t.stores,l===null?t.stores=[e]:l.push(e))}function yu(e,t,l,a){t.value=l,t.getSnapshot=a,Nu(t)&&Su(e)}function ju(e,t,l){return l(function(){Nu(t)&&Su(e)})}function Nu(e){var t=e.getSnapshot;e=e.value;try{var l=t();return!Bt(e,l)}catch{return!0}}function Su(e){var t=ra(e,2);t!==null&&Ht(t,e,2)}function Ac(e){var t=Ct();if(typeof e=="function"){var l=e;if(e=l(),ga){nl(!0);try{l()}finally{nl(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:jl,lastRenderedState:e},t}function wu(e,t,l,a){return e.baseState=l,Cc(e,$e,typeof a=="function"?a:jl)}function Mx(e,t,l,a,n){if(qn(e))throw Error(u(485));if(e=t.action,e!==null){var i={payload:n,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(c){i.listeners.push(c)}};A.T!==null?l(!0):i.isTransition=!1,a(i),l=t.pending,l===null?(i.next=t.pending=i,_u(t,i)):(i.next=l.next,t.pending=l.next=i)}}function _u(e,t){var l=t.action,a=t.payload,n=e.state;if(t.isTransition){var i=A.T,c={};A.T=c;try{var o=l(n,a),f=A.S;f!==null&&f(c,o),Tu(e,t,o)}catch(g){Mc(e,t,g)}finally{i!==null&&c.types!==null&&(i.types=c.types),A.T=i}}else try{i=l(n,a),Tu(e,t,i)}catch(g){Mc(e,t,g)}}function Tu(e,t,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(a){Cu(e,t,a)},function(a){return Mc(e,t,a)}):Cu(e,t,l)}function Cu(e,t,l){t.status="fulfilled",t.value=l,Eu(t),e.state=l,t=e.pending,t!==null&&(l=t.next,l===t?e.pending=null:(l=l.next,t.next=l,_u(e,l)))}function Mc(e,t,l){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=l,Eu(t),t=t.next;while(t!==a)}e.action=null}function Eu(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Au(e,t){return t}function Mu(e,t){if(Le){var l=We.formState;if(l!==null){e:{var a=Ce;if(Le){if(Ie){t:{for(var n=Ie,i=Pt;n.nodeType!==8;){if(!i){n=null;break t}if(n=tl(n.nextSibling),n===null){n=null;break t}}i=n.data,n=i==="F!"||i==="F"?n:null}if(n){Ie=tl(n.nextSibling),a=n.data==="F!";break e}}Rl(a)}a=!1}a&&(t=l[0])}}return l=Ct(),l.memoizedState=l.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Au,lastRenderedState:t},l.queue=a,l=Ju.bind(null,Ce,a),a.dispatch=l,a=Ac(!1),i=Lc.bind(null,Ce,!1,a.queue),a=Ct(),n={state:t,dispatch:null,action:e,pending:null},a.queue=n,l=Mx.bind(null,Ce,n,i,l),n.dispatch=l,a.memoizedState=e,[t,l,!1]}function zu(e){var t=ct();return Du(t,$e,e)}function Du(e,t,l){if(t=Cc(e,t,Au)[0],e=Rn(jl)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=Os(t)}catch(c){throw c===Za?Cn:c}else a=t;t=ct();var n=t.queue,i=n.dispatch;return l!==t.memoizedState&&(Ce.flags|=2048,Wa(9,{destroy:void 0},zx.bind(null,n,l),null)),[a,i,e]}function zx(e,t){e.action=t}function Uu(e){var t=ct(),l=$e;if(l!==null)return Du(t,l,e);ct(),t=t.memoizedState,l=ct();var a=l.queue.dispatch;return l.memoizedState=e,[t,a,!1]}function Wa(e,t,l,a){return e={tag:e,create:l,deps:a,inst:t,next:null},t=Ce.updateQueue,t===null&&(t=kn(),Ce.updateQueue=t),l=t.lastEffect,l===null?t.lastEffect=e.next=e:(a=l.next,l.next=e,e.next=a,t.lastEffect=e),e}function Ou(){return ct().memoizedState}function Hn(e,t,l,a){var n=Ct();Ce.flags|=e,n.memoizedState=Wa(1|t,{destroy:void 0},l,a===void 0?null:a)}function Bn(e,t,l,a){var n=ct();a=a===void 0?null:a;var i=n.memoizedState.inst;$e!==null&&a!==null&&jc(a,$e.memoizedState.deps)?n.memoizedState=Wa(t,i,l,a):(Ce.flags|=e,n.memoizedState=Wa(1|t,i,l,a))}function ku(e,t){Hn(8390656,8,e,t)}function zc(e,t){Bn(2048,8,e,t)}function Dx(e){Ce.flags|=4;var t=Ce.updateQueue;if(t===null)t=kn(),Ce.updateQueue=t,t.events=[e];else{var l=t.events;l===null?t.events=[e]:l.push(e)}}function Lu(e){var t=ct().memoizedState;return Dx({ref:t,nextImpl:e}),function(){if((Ye&2)!==0)throw Error(u(440));return t.impl.apply(void 0,arguments)}}function Ru(e,t){return Bn(4,2,e,t)}function Hu(e,t){return Bn(4,4,e,t)}function Bu(e,t){if(typeof t=="function"){e=e();var l=t(e);return function(){typeof l=="function"?l():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function qu(e,t,l){l=l!=null?l.concat([e]):null,Bn(4,4,Bu.bind(null,t,e),l)}function Dc(){}function Gu(e,t){var l=ct();t=t===void 0?null:t;var a=l.memoizedState;return t!==null&&jc(t,a[1])?a[0]:(l.memoizedState=[e,t],e)}function Yu(e,t){var l=ct();t=t===void 0?null:t;var a=l.memoizedState;if(t!==null&&jc(t,a[1]))return a[0];if(a=e(),ga){nl(!0);try{e()}finally{nl(!1)}}return l.memoizedState=[a,t],a}function Uc(e,t,l){return l===void 0||(yl&1073741824)!==0&&(Oe&261930)===0?e.memoizedState=t:(e.memoizedState=l,e=Qd(),Ce.lanes|=e,Vl|=e,l)}function Qu(e,t,l,a){return Bt(l,t)?l:$a.current!==null?(e=Uc(e,l,a),Bt(e,t)||(ut=!0),e):(yl&42)===0||(yl&1073741824)!==0&&(Oe&261930)===0?(ut=!0,e.memoizedState=l):(e=Qd(),Ce.lanes|=e,Vl|=e,t)}function Xu(e,t,l,a,n){var i=y.p;y.p=i!==0&&8>i?i:8;var c=A.T,o={};A.T=o,Lc(e,!1,t,l);try{var f=n(),g=A.S;if(g!==null&&g(o,f),f!==null&&typeof f=="object"&&typeof f.then=="function"){var z=Cx(f,a);ks(e,t,z,Zt(e))}else ks(e,t,a,Zt(e))}catch(k){ks(e,t,{then:function(){},status:"rejected",reason:k},Zt())}finally{y.p=i,c!==null&&o.types!==null&&(c.types=o.types),A.T=c}}function Ux(){}function Oc(e,t,l,a){if(e.tag!==5)throw Error(u(476));var n=Zu(e).queue;Xu(e,n,t,K,l===null?Ux:function(){return Vu(e),l(a)})}function Zu(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:K,baseState:K,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:jl,lastRenderedState:K},next:null};var l={};return t.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:jl,lastRenderedState:l},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Vu(e){var t=Zu(e);t.next===null&&(t=e.alternate.memoizedState),ks(e,t.next.queue,{},Zt())}function kc(){return vt(Is)}function $u(){return ct().memoizedState}function Ku(){return ct().memoizedState}function Ox(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var l=Zt();e=ql(l);var a=Gl(t,e,l);a!==null&&(Ht(a,t,l),Ms(a,t,l)),t={cache:uc()},e.payload=t;return}t=t.return}}function kx(e,t,l){var a=Zt();l={lane:a,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},qn(e)?Wu(t,l):(l=Pi(e,t,l,a),l!==null&&(Ht(l,e,a),Fu(l,t,a)))}function Ju(e,t,l){var a=Zt();ks(e,t,l,a)}function ks(e,t,l,a){var n={lane:a,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null};if(qn(e))Wu(t,n);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var c=t.lastRenderedState,o=i(c,l);if(n.hasEagerState=!0,n.eagerState=o,Bt(o,c))return yn(e,t,n,0),We===null&&vn(),!1}catch{}finally{}if(l=Pi(e,t,n,a),l!==null)return Ht(l,e,a),Fu(l,t,a),!0}return!1}function Lc(e,t,l,a){if(a={lane:2,revertLane:mo(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},qn(e)){if(t)throw Error(u(479))}else t=Pi(e,l,a,2),t!==null&&Ht(t,e,2)}function qn(e){var t=e.alternate;return e===Ce||t!==null&&t===Ce}function Wu(e,t){Ka=Un=!0;var l=e.pending;l===null?t.next=t:(t.next=l.next,l.next=t),e.pending=t}function Fu(e,t,l){if((l&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,l|=a,t.lanes=l,lr(e,l)}}var Ls={readContext:vt,use:Ln,useCallback:at,useContext:at,useEffect:at,useImperativeHandle:at,useLayoutEffect:at,useInsertionEffect:at,useMemo:at,useReducer:at,useRef:at,useState:at,useDebugValue:at,useDeferredValue:at,useTransition:at,useSyncExternalStore:at,useId:at,useHostTransitionStatus:at,useFormState:at,useActionState:at,useOptimistic:at,useMemoCache:at,useCacheRefresh:at};Ls.useEffectEvent=at;var Iu={readContext:vt,use:Ln,useCallback:function(e,t){return Ct().memoizedState=[e,t===void 0?null:t],e},useContext:vt,useEffect:ku,useImperativeHandle:function(e,t,l){l=l!=null?l.concat([e]):null,Hn(4194308,4,Bu.bind(null,t,e),l)},useLayoutEffect:function(e,t){return Hn(4194308,4,e,t)},useInsertionEffect:function(e,t){Hn(4,2,e,t)},useMemo:function(e,t){var l=Ct();t=t===void 0?null:t;var a=e();if(ga){nl(!0);try{e()}finally{nl(!1)}}return l.memoizedState=[a,t],a},useReducer:function(e,t,l){var a=Ct();if(l!==void 0){var n=l(t);if(ga){nl(!0);try{l(t)}finally{nl(!1)}}}else n=t;return a.memoizedState=a.baseState=n,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},a.queue=e,e=e.dispatch=kx.bind(null,Ce,e),[a.memoizedState,e]},useRef:function(e){var t=Ct();return e={current:e},t.memoizedState=e},useState:function(e){e=Ac(e);var t=e.queue,l=Ju.bind(null,Ce,t);return t.dispatch=l,[e.memoizedState,l]},useDebugValue:Dc,useDeferredValue:function(e,t){var l=Ct();return Uc(l,e,t)},useTransition:function(){var e=Ac(!1);return e=Xu.bind(null,Ce,e.queue,!0,!1),Ct().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,l){var a=Ce,n=Ct();if(Le){if(l===void 0)throw Error(u(407));l=l()}else{if(l=t(),We===null)throw Error(u(349));(Oe&127)!==0||vu(a,t,l)}n.memoizedState=l;var i={value:l,getSnapshot:t};return n.queue=i,ku(ju.bind(null,a,i,e),[e]),a.flags|=2048,Wa(9,{destroy:void 0},yu.bind(null,a,i,l,t),null),l},useId:function(){var e=Ct(),t=We.identifierPrefix;if(Le){var l=ul,a=rl;l=(a&~(1<<32-wt(a)-1)).toString(32)+l,t="_"+t+"R_"+l,l=On++,0<l&&(t+="H"+l.toString(32)),t+="_"}else l=Ex++,t="_"+t+"r_"+l.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:kc,useFormState:Mu,useActionState:Mu,useOptimistic:function(e){var t=Ct();t.memoizedState=t.baseState=e;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=l,t=Lc.bind(null,Ce,!0,l),l.dispatch=t,[e,t]},useMemoCache:Tc,useCacheRefresh:function(){return Ct().memoizedState=Ox.bind(null,Ce)},useEffectEvent:function(e){var t=Ct(),l={impl:e};return t.memoizedState=l,function(){if((Ye&2)!==0)throw Error(u(440));return l.impl.apply(void 0,arguments)}}},Rc={readContext:vt,use:Ln,useCallback:Gu,useContext:vt,useEffect:zc,useImperativeHandle:qu,useInsertionEffect:Ru,useLayoutEffect:Hu,useMemo:Yu,useReducer:Rn,useRef:Ou,useState:function(){return Rn(jl)},useDebugValue:Dc,useDeferredValue:function(e,t){var l=ct();return Qu(l,$e.memoizedState,e,t)},useTransition:function(){var e=Rn(jl)[0],t=ct().memoizedState;return[typeof e=="boolean"?e:Os(e),t]},useSyncExternalStore:gu,useId:$u,useHostTransitionStatus:kc,useFormState:zu,useActionState:zu,useOptimistic:function(e,t){var l=ct();return wu(l,$e,e,t)},useMemoCache:Tc,useCacheRefresh:Ku};Rc.useEffectEvent=Lu;var Pu={readContext:vt,use:Ln,useCallback:Gu,useContext:vt,useEffect:zc,useImperativeHandle:qu,useInsertionEffect:Ru,useLayoutEffect:Hu,useMemo:Yu,useReducer:Ec,useRef:Ou,useState:function(){return Ec(jl)},useDebugValue:Dc,useDeferredValue:function(e,t){var l=ct();return $e===null?Uc(l,e,t):Qu(l,$e.memoizedState,e,t)},useTransition:function(){var e=Ec(jl)[0],t=ct().memoizedState;return[typeof e=="boolean"?e:Os(e),t]},useSyncExternalStore:gu,useId:$u,useHostTransitionStatus:kc,useFormState:Uu,useActionState:Uu,useOptimistic:function(e,t){var l=ct();return $e!==null?wu(l,$e,e,t):(l.baseState=e,[e,l.queue.dispatch])},useMemoCache:Tc,useCacheRefresh:Ku};Pu.useEffectEvent=Lu;function Hc(e,t,l,a){t=e.memoizedState,l=l(a,t),l=l==null?t:S({},t,l),e.memoizedState=l,e.lanes===0&&(e.updateQueue.baseState=l)}var Bc={enqueueSetState:function(e,t,l){e=e._reactInternals;var a=Zt(),n=ql(a);n.payload=t,l!=null&&(n.callback=l),t=Gl(e,n,a),t!==null&&(Ht(t,e,a),Ms(t,e,a))},enqueueReplaceState:function(e,t,l){e=e._reactInternals;var a=Zt(),n=ql(a);n.tag=1,n.payload=t,l!=null&&(n.callback=l),t=Gl(e,n,a),t!==null&&(Ht(t,e,a),Ms(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var l=Zt(),a=ql(l);a.tag=2,t!=null&&(a.callback=t),t=Gl(e,a,l),t!==null&&(Ht(t,e,l),Ms(t,e,l))}};function ed(e,t,l,a,n,i,c){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,c):t.prototype&&t.prototype.isPureReactComponent?!Ns(l,a)||!Ns(n,i):!0}function td(e,t,l,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(l,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(l,a),t.state!==e&&Bc.enqueueReplaceState(t,t.state,null)}function va(e,t){var l=t;if("ref"in t){l={};for(var a in t)a!=="ref"&&(l[a]=t[a])}if(e=e.defaultProps){l===t&&(l=S({},l));for(var n in e)l[n]===void 0&&(l[n]=e[n])}return l}function ld(e){gn(e)}function ad(e){console.error(e)}function sd(e){gn(e)}function Gn(e,t){try{var l=e.onUncaughtError;l(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function nd(e,t,l){try{var a=e.onCaughtError;a(l.value,{componentStack:l.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function qc(e,t,l){return l=ql(l),l.tag=3,l.payload={element:null},l.callback=function(){Gn(e,t)},l}function id(e){return e=ql(e),e.tag=3,e}function cd(e,t,l,a){var n=l.type.getDerivedStateFromError;if(typeof n=="function"){var i=a.value;e.payload=function(){return n(i)},e.callback=function(){nd(t,l,a)}}var c=l.stateNode;c!==null&&typeof c.componentDidCatch=="function"&&(e.callback=function(){nd(t,l,a),typeof n!="function"&&($l===null?$l=new Set([this]):$l.add(this));var o=a.stack;this.componentDidCatch(a.value,{componentStack:o!==null?o:""})})}function Lx(e,t,l,a,n){if(l.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=l.alternate,t!==null&&Ya(t,l,n,!0),l=Gt.current,l!==null){switch(l.tag){case 31:case 13:return el===null?Pn():l.alternate===null&&st===0&&(st=3),l.flags&=-257,l.flags|=65536,l.lanes=n,a===En?l.flags|=16384:(t=l.updateQueue,t===null?l.updateQueue=new Set([a]):t.add(a),fo(e,a,n)),!1;case 22:return l.flags|=65536,a===En?l.flags|=16384:(t=l.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},l.updateQueue=t):(l=t.retryQueue,l===null?t.retryQueue=new Set([a]):l.add(a)),fo(e,a,n)),!1}throw Error(u(435,l.tag))}return fo(e,a,n),Pn(),!1}if(Le)return t=Gt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=n,a!==nc&&(e=Error(u(422),{cause:a}),_s(Wt(e,l)))):(a!==nc&&(t=Error(u(423),{cause:a}),_s(Wt(t,l))),e=e.current.alternate,e.flags|=65536,n&=-n,e.lanes|=n,a=Wt(a,l),n=qc(e.stateNode,a,n),bc(e,n),st!==4&&(st=2)),!1;var i=Error(u(520),{cause:a});if(i=Wt(i,l),Xs===null?Xs=[i]:Xs.push(i),st!==4&&(st=2),t===null)return!0;a=Wt(a,l),l=t;do{switch(l.tag){case 3:return l.flags|=65536,e=n&-n,l.lanes|=e,e=qc(l.stateNode,a,e),bc(l,e),!1;case 1:if(t=l.type,i=l.stateNode,(l.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&($l===null||!$l.has(i))))return l.flags|=65536,n&=-n,l.lanes|=n,n=id(n),cd(n,e,l,a),bc(l,n),!1}l=l.return}while(l!==null);return!1}var Gc=Error(u(461)),ut=!1;function yt(e,t,l,a){t.child=e===null?du(t,null,l,a):pa(t,e.child,l,a)}function od(e,t,l,a,n){l=l.render;var i=t.ref;if("ref"in a){var c={};for(var o in a)o!=="ref"&&(c[o]=a[o])}else c=a;return xa(t),a=Nc(e,t,l,c,i,n),o=Sc(),e!==null&&!ut?(wc(e,t,n),Nl(e,t,n)):(Le&&o&&ac(t),t.flags|=1,yt(e,t,a,n),t.child)}function rd(e,t,l,a,n){if(e===null){var i=l.type;return typeof i=="function"&&!ec(i)&&i.defaultProps===void 0&&l.compare===null?(t.tag=15,t.type=i,ud(e,t,i,a,n)):(e=Nn(l.type,null,a,t,t.mode,n),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!Jc(e,n)){var c=i.memoizedProps;if(l=l.compare,l=l!==null?l:Ns,l(c,a)&&e.ref===t.ref)return Nl(e,t,n)}return t.flags|=1,e=bl(i,a),e.ref=t.ref,e.return=t,t.child=e}function ud(e,t,l,a,n){if(e!==null){var i=e.memoizedProps;if(Ns(i,a)&&e.ref===t.ref)if(ut=!1,t.pendingProps=a=i,Jc(e,n))(e.flags&131072)!==0&&(ut=!0);else return t.lanes=e.lanes,Nl(e,t,n)}return Yc(e,t,l,a,n)}function dd(e,t,l,a){var n=a.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|l:l,e!==null){for(a=t.child=e.child,n=0;a!==null;)n=n|a.lanes|a.childLanes,a=a.sibling;a=n&~i}else a=0,t.child=null;return fd(e,t,i,l,a)}if((l&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Tn(t,i!==null?i.cachePool:null),i!==null?hu(t,i):gc(),mu(t);else return a=t.lanes=536870912,fd(e,t,i!==null?i.baseLanes|l:l,l,a)}else i!==null?(Tn(t,i.cachePool),hu(t,i),Ql(),t.memoizedState=null):(e!==null&&Tn(t,null),gc(),Ql());return yt(e,t,n,l),t.child}function Rs(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function fd(e,t,l,a,n){var i=fc();return i=i===null?null:{parent:ot._currentValue,pool:i},t.memoizedState={baseLanes:l,cachePool:i},e!==null&&Tn(t,null),gc(),mu(t),e!==null&&Ya(e,t,a,!0),t.childLanes=n,null}function Yn(e,t){return t=Xn({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function xd(e,t,l){return pa(t,e.child,null,l),e=Yn(t,t.pendingProps),e.flags|=2,Yt(t),t.memoizedState=null,e}function Rx(e,t,l){var a=t.pendingProps,n=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Le){if(a.mode==="hidden")return e=Yn(t,a),t.lanes=536870912,Rs(null,e);if(yc(t),(e=Ie)?(e=_0(e,Pt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:kl!==null?{id:rl,overflow:ul}:null,retryLane:536870912,hydrationErrors:null},l=Wr(e),l.return=t,t.child=l,gt=t,Ie=null)):e=null,e===null)throw Rl(t);return t.lanes=536870912,null}return Yn(t,a)}var i=e.memoizedState;if(i!==null){var c=i.dehydrated;if(yc(t),n)if(t.flags&256)t.flags&=-257,t=xd(e,t,l);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(u(558));else if(ut||Ya(e,t,l,!1),n=(l&e.childLanes)!==0,ut||n){if(a=We,a!==null&&(c=ar(a,l),c!==0&&c!==i.retryLane))throw i.retryLane=c,ra(e,c),Ht(a,e,c),Gc;Pn(),t=xd(e,t,l)}else e=i.treeContext,Ie=tl(c.nextSibling),gt=t,Le=!0,Ll=null,Pt=!1,e!==null&&Pr(t,e),t=Yn(t,a),t.flags|=4096;return t}return e=bl(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Qn(e,t){var l=t.ref;if(l===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(u(284));(e===null||e.ref!==l)&&(t.flags|=4194816)}}function Yc(e,t,l,a,n){return xa(t),l=Nc(e,t,l,a,void 0,n),a=Sc(),e!==null&&!ut?(wc(e,t,n),Nl(e,t,n)):(Le&&a&&ac(t),t.flags|=1,yt(e,t,l,n),t.child)}function hd(e,t,l,a,n,i){return xa(t),t.updateQueue=null,l=pu(t,a,l,n),bu(e),a=Sc(),e!==null&&!ut?(wc(e,t,i),Nl(e,t,i)):(Le&&a&&ac(t),t.flags|=1,yt(e,t,l,i),t.child)}function md(e,t,l,a,n){if(xa(t),t.stateNode===null){var i=Ha,c=l.contextType;typeof c=="object"&&c!==null&&(i=vt(c)),i=new l(a,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Bc,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=a,i.state=t.memoizedState,i.refs={},hc(t),c=l.contextType,i.context=typeof c=="object"&&c!==null?vt(c):Ha,i.state=t.memoizedState,c=l.getDerivedStateFromProps,typeof c=="function"&&(Hc(t,l,c,a),i.state=t.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(c=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),c!==i.state&&Bc.enqueueReplaceState(i,i.state,null),Ds(t,a,i,n),zs(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){i=t.stateNode;var o=t.memoizedProps,f=va(l,o);i.props=f;var g=i.context,z=l.contextType;c=Ha,typeof z=="object"&&z!==null&&(c=vt(z));var k=l.getDerivedStateFromProps;z=typeof k=="function"||typeof i.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,z||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o||g!==c)&&td(t,i,a,c),Bl=!1;var v=t.memoizedState;i.state=v,Ds(t,a,i,n),zs(),g=t.memoizedState,o||v!==g||Bl?(typeof k=="function"&&(Hc(t,l,k,a),g=t.memoizedState),(f=Bl||ed(t,l,f,a,v,g,c))?(z||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=g),i.props=a,i.state=g,i.context=c,a=f):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{i=t.stateNode,mc(e,t),c=t.memoizedProps,z=va(l,c),i.props=z,k=t.pendingProps,v=i.context,g=l.contextType,f=Ha,typeof g=="object"&&g!==null&&(f=vt(g)),o=l.getDerivedStateFromProps,(g=typeof o=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c!==k||v!==f)&&td(t,i,a,f),Bl=!1,v=t.memoizedState,i.state=v,Ds(t,a,i,n),zs();var E=t.memoizedState;c!==k||v!==E||Bl||e!==null&&e.dependencies!==null&&wn(e.dependencies)?(typeof o=="function"&&(Hc(t,l,o,a),E=t.memoizedState),(z=Bl||ed(t,l,z,a,v,E,f)||e!==null&&e.dependencies!==null&&wn(e.dependencies))?(g||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,E,f),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,E,f)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||c===e.memoizedProps&&v===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&v===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=E),i.props=a,i.state=E,i.context=f,a=z):(typeof i.componentDidUpdate!="function"||c===e.memoizedProps&&v===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&v===e.memoizedState||(t.flags|=1024),a=!1)}return i=a,Qn(e,t),a=(t.flags&128)!==0,i||a?(i=t.stateNode,l=a&&typeof l.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&a?(t.child=pa(t,e.child,null,n),t.child=pa(t,null,l,n)):yt(e,t,l,n),t.memoizedState=i.state,e=t.child):e=Nl(e,t,n),e}function bd(e,t,l,a){return da(),t.flags|=256,yt(e,t,l,a),t.child}var Qc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Xc(e){return{baseLanes:e,cachePool:nu()}}function Zc(e,t,l){return e=e!==null?e.childLanes&~l:0,t&&(e|=Xt),e}function pd(e,t,l){var a=t.pendingProps,n=!1,i=(t.flags&128)!==0,c;if((c=i)||(c=e!==null&&e.memoizedState===null?!1:(it.current&2)!==0),c&&(n=!0,t.flags&=-129),c=(t.flags&32)!==0,t.flags&=-33,e===null){if(Le){if(n?Yl(t):Ql(),(e=Ie)?(e=_0(e,Pt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:kl!==null?{id:rl,overflow:ul}:null,retryLane:536870912,hydrationErrors:null},l=Wr(e),l.return=t,t.child=l,gt=t,Ie=null)):e=null,e===null)throw Rl(t);return Eo(e)?t.lanes=32:t.lanes=536870912,null}var o=a.children;return a=a.fallback,n?(Ql(),n=t.mode,o=Xn({mode:"hidden",children:o},n),a=ua(a,n,l,null),o.return=t,a.return=t,o.sibling=a,t.child=o,a=t.child,a.memoizedState=Xc(l),a.childLanes=Zc(e,c,l),t.memoizedState=Qc,Rs(null,a)):(Yl(t),Vc(t,o))}var f=e.memoizedState;if(f!==null&&(o=f.dehydrated,o!==null)){if(i)t.flags&256?(Yl(t),t.flags&=-257,t=$c(e,t,l)):t.memoizedState!==null?(Ql(),t.child=e.child,t.flags|=128,t=null):(Ql(),o=a.fallback,n=t.mode,a=Xn({mode:"visible",children:a.children},n),o=ua(o,n,l,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,pa(t,e.child,null,l),a=t.child,a.memoizedState=Xc(l),a.childLanes=Zc(e,c,l),t.memoizedState=Qc,t=Rs(null,a));else if(Yl(t),Eo(o)){if(c=o.nextSibling&&o.nextSibling.dataset,c)var g=c.dgst;c=g,a=Error(u(419)),a.stack="",a.digest=c,_s({value:a,source:null,stack:null}),t=$c(e,t,l)}else if(ut||Ya(e,t,l,!1),c=(l&e.childLanes)!==0,ut||c){if(c=We,c!==null&&(a=ar(c,l),a!==0&&a!==f.retryLane))throw f.retryLane=a,ra(e,a),Ht(c,e,a),Gc;Co(o)||Pn(),t=$c(e,t,l)}else Co(o)?(t.flags|=192,t.child=e.child,t=null):(e=f.treeContext,Ie=tl(o.nextSibling),gt=t,Le=!0,Ll=null,Pt=!1,e!==null&&Pr(t,e),t=Vc(t,a.children),t.flags|=4096);return t}return n?(Ql(),o=a.fallback,n=t.mode,f=e.child,g=f.sibling,a=bl(f,{mode:"hidden",children:a.children}),a.subtreeFlags=f.subtreeFlags&65011712,g!==null?o=bl(g,o):(o=ua(o,n,l,null),o.flags|=2),o.return=t,a.return=t,a.sibling=o,t.child=a,Rs(null,a),a=t.child,o=e.child.memoizedState,o===null?o=Xc(l):(n=o.cachePool,n!==null?(f=ot._currentValue,n=n.parent!==f?{parent:f,pool:f}:n):n=nu(),o={baseLanes:o.baseLanes|l,cachePool:n}),a.memoizedState=o,a.childLanes=Zc(e,c,l),t.memoizedState=Qc,Rs(e.child,a)):(Yl(t),l=e.child,e=l.sibling,l=bl(l,{mode:"visible",children:a.children}),l.return=t,l.sibling=null,e!==null&&(c=t.deletions,c===null?(t.deletions=[e],t.flags|=16):c.push(e)),t.child=l,t.memoizedState=null,l)}function Vc(e,t){return t=Xn({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Xn(e,t){return e=qt(22,e,null,t),e.lanes=0,e}function $c(e,t,l){return pa(t,e.child,null,l),e=Vc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function gd(e,t,l){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),oc(e.return,t,l)}function Kc(e,t,l,a,n,i){var c=e.memoizedState;c===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:l,tailMode:n,treeForkCount:i}:(c.isBackwards=t,c.rendering=null,c.renderingStartTime=0,c.last=a,c.tail=l,c.tailMode=n,c.treeForkCount=i)}function vd(e,t,l){var a=t.pendingProps,n=a.revealOrder,i=a.tail;a=a.children;var c=it.current,o=(c&2)!==0;if(o?(c=c&1|2,t.flags|=128):c&=1,$(it,c),yt(e,t,a,l),a=Le?ws:0,!o&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&gd(e,l,t);else if(e.tag===19)gd(e,l,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(n){case"forwards":for(l=t.child,n=null;l!==null;)e=l.alternate,e!==null&&Dn(e)===null&&(n=l),l=l.sibling;l=n,l===null?(n=t.child,t.child=null):(n=l.sibling,l.sibling=null),Kc(t,!1,n,l,i,a);break;case"backwards":case"unstable_legacy-backwards":for(l=null,n=t.child,t.child=null;n!==null;){if(e=n.alternate,e!==null&&Dn(e)===null){t.child=n;break}e=n.sibling,n.sibling=l,l=n,n=e}Kc(t,!0,l,null,i,a);break;case"together":Kc(t,!1,null,null,void 0,a);break;default:t.memoizedState=null}return t.child}function Nl(e,t,l){if(e!==null&&(t.dependencies=e.dependencies),Vl|=t.lanes,(l&t.childLanes)===0)if(e!==null){if(Ya(e,t,l,!1),(l&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(u(153));if(t.child!==null){for(e=t.child,l=bl(e,e.pendingProps),t.child=l,l.return=t;e.sibling!==null;)e=e.sibling,l=l.sibling=bl(e,e.pendingProps),l.return=t;l.sibling=null}return t.child}function Jc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&wn(e)))}function Hx(e,t,l){switch(t.tag){case 3:Ve(t,t.stateNode.containerInfo),Hl(t,ot,e.memoizedState.cache),da();break;case 27:case 5:Et(t);break;case 4:Ve(t,t.stateNode.containerInfo);break;case 10:Hl(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,yc(t),null;break;case 13:var a=t.memoizedState;if(a!==null)return a.dehydrated!==null?(Yl(t),t.flags|=128,null):(l&t.child.childLanes)!==0?pd(e,t,l):(Yl(t),e=Nl(e,t,l),e!==null?e.sibling:null);Yl(t);break;case 19:var n=(e.flags&128)!==0;if(a=(l&t.childLanes)!==0,a||(Ya(e,t,l,!1),a=(l&t.childLanes)!==0),n){if(a)return vd(e,t,l);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),$(it,it.current),a)break;return null;case 22:return t.lanes=0,dd(e,t,l,t.pendingProps);case 24:Hl(t,ot,e.memoizedState.cache)}return Nl(e,t,l)}function yd(e,t,l){if(e!==null)if(e.memoizedProps!==t.pendingProps)ut=!0;else{if(!Jc(e,l)&&(t.flags&128)===0)return ut=!1,Hx(e,t,l);ut=(e.flags&131072)!==0}else ut=!1,Le&&(t.flags&1048576)!==0&&Ir(t,ws,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=ma(t.elementType),t.type=e,typeof e=="function")ec(e)?(a=va(e,a),t.tag=1,t=md(null,t,e,a,l)):(t.tag=0,t=Yc(null,t,e,a,l));else{if(e!=null){var n=e.$$typeof;if(n===F){t.tag=11,t=od(null,t,e,a,l);break e}else if(n===I){t.tag=14,t=rd(null,t,e,a,l);break e}}throw t=se(e)||e,Error(u(306,t,""))}}return t;case 0:return Yc(e,t,t.type,t.pendingProps,l);case 1:return a=t.type,n=va(a,t.pendingProps),md(e,t,a,n,l);case 3:e:{if(Ve(t,t.stateNode.containerInfo),e===null)throw Error(u(387));a=t.pendingProps;var i=t.memoizedState;n=i.element,mc(e,t),Ds(t,a,null,l);var c=t.memoizedState;if(a=c.cache,Hl(t,ot,a),a!==i.cache&&rc(t,[ot],l,!0),zs(),a=c.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:c.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=bd(e,t,a,l);break e}else if(a!==n){n=Wt(Error(u(424)),t),_s(n),t=bd(e,t,a,l);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ie=tl(e.firstChild),gt=t,Le=!0,Ll=null,Pt=!0,l=du(t,null,a,l),t.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling}else{if(da(),a===n){t=Nl(e,t,l);break e}yt(e,t,a,l)}t=t.child}return t;case 26:return Qn(e,t),e===null?(l=z0(t.type,null,t.pendingProps,null))?t.memoizedState=l:Le||(l=t.type,e=t.pendingProps,a=ii(he.current).createElement(l),a[pt]=t,a[Dt]=e,jt(a,l,e),ht(a),t.stateNode=a):t.memoizedState=z0(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Et(t),e===null&&Le&&(a=t.stateNode=E0(t.type,t.pendingProps,he.current),gt=t,Pt=!0,n=Ie,Fl(t.type)?(Ao=n,Ie=tl(a.firstChild)):Ie=n),yt(e,t,t.pendingProps.children,l),Qn(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Le&&((n=a=Ie)&&(a=hh(a,t.type,t.pendingProps,Pt),a!==null?(t.stateNode=a,gt=t,Ie=tl(a.firstChild),Pt=!1,n=!0):n=!1),n||Rl(t)),Et(t),n=t.type,i=t.pendingProps,c=e!==null?e.memoizedProps:null,a=i.children,wo(n,i)?a=null:c!==null&&wo(n,c)&&(t.flags|=32),t.memoizedState!==null&&(n=Nc(e,t,Ax,null,null,l),Is._currentValue=n),Qn(e,t),yt(e,t,a,l),t.child;case 6:return e===null&&Le&&((e=l=Ie)&&(l=mh(l,t.pendingProps,Pt),l!==null?(t.stateNode=l,gt=t,Ie=null,e=!0):e=!1),e||Rl(t)),null;case 13:return pd(e,t,l);case 4:return Ve(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=pa(t,null,a,l):yt(e,t,a,l),t.child;case 11:return od(e,t,t.type,t.pendingProps,l);case 7:return yt(e,t,t.pendingProps,l),t.child;case 8:return yt(e,t,t.pendingProps.children,l),t.child;case 12:return yt(e,t,t.pendingProps.children,l),t.child;case 10:return a=t.pendingProps,Hl(t,t.type,a.value),yt(e,t,a.children,l),t.child;case 9:return n=t.type._context,a=t.pendingProps.children,xa(t),n=vt(n),a=a(n),t.flags|=1,yt(e,t,a,l),t.child;case 14:return rd(e,t,t.type,t.pendingProps,l);case 15:return ud(e,t,t.type,t.pendingProps,l);case 19:return vd(e,t,l);case 31:return Rx(e,t,l);case 22:return dd(e,t,l,t.pendingProps);case 24:return xa(t),a=vt(ot),e===null?(n=fc(),n===null&&(n=We,i=uc(),n.pooledCache=i,i.refCount++,i!==null&&(n.pooledCacheLanes|=l),n=i),t.memoizedState={parent:a,cache:n},hc(t),Hl(t,ot,n)):((e.lanes&l)!==0&&(mc(e,t),Ds(t,null,null,l),zs()),n=e.memoizedState,i=t.memoizedState,n.parent!==a?(n={parent:a,cache:a},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),Hl(t,ot,a)):(a=i.cache,Hl(t,ot,a),a!==n.cache&&rc(t,[ot],l,!0))),yt(e,t,t.pendingProps.children,l),t.child;case 29:throw t.pendingProps}throw Error(u(156,t.tag))}function Sl(e){e.flags|=4}function Wc(e,t,l,a,n){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(n&335544128)===n)if(e.stateNode.complete)e.flags|=8192;else if($d())e.flags|=8192;else throw ba=En,xc}else e.flags&=-16777217}function jd(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!L0(t))if($d())e.flags|=8192;else throw ba=En,xc}function Zn(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?er():536870912,e.lanes|=t,es|=t)}function Hs(e,t){if(!Le)switch(e.tailMode){case"hidden":t=e.tail;for(var l=null;t!==null;)t.alternate!==null&&(l=t),t=t.sibling;l===null?e.tail=null:l.sibling=null;break;case"collapsed":l=e.tail;for(var a=null;l!==null;)l.alternate!==null&&(a=l),l=l.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null}}function Pe(e){var t=e.alternate!==null&&e.alternate.child===e.child,l=0,a=0;if(t)for(var n=e.child;n!==null;)l|=n.lanes|n.childLanes,a|=n.subtreeFlags&65011712,a|=n.flags&65011712,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)l|=n.lanes|n.childLanes,a|=n.subtreeFlags,a|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=a,e.childLanes=l,t}function Bx(e,t,l){var a=t.pendingProps;switch(sc(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Pe(t),null;case 1:return Pe(t),null;case 3:return l=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),vl(ot),He(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(e===null||e.child===null)&&(Ga(t)?Sl(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,ic())),Pe(t),null;case 26:var n=t.type,i=t.memoizedState;return e===null?(Sl(t),i!==null?(Pe(t),jd(t,i)):(Pe(t),Wc(t,n,null,a,l))):i?i!==e.memoizedState?(Sl(t),Pe(t),jd(t,i)):(Pe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&Sl(t),Pe(t),Wc(t,n,e,a,l)),null;case 27:if(At(t),l=he.current,n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Sl(t);else{if(!a){if(t.stateNode===null)throw Error(u(166));return Pe(t),null}e=W.current,Ga(t)?eu(t):(e=E0(n,a,l),t.stateNode=e,Sl(t))}return Pe(t),null;case 5:if(At(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Sl(t);else{if(!a){if(t.stateNode===null)throw Error(u(166));return Pe(t),null}if(i=W.current,Ga(t))eu(t);else{var c=ii(he.current);switch(i){case 1:i=c.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:i=c.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":i=c.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":i=c.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":i=c.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?c.createElement("select",{is:a.is}):c.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?c.createElement(n,{is:a.is}):c.createElement(n)}}i[pt]=t,i[Dt]=a;e:for(c=t.child;c!==null;){if(c.tag===5||c.tag===6)i.appendChild(c.stateNode);else if(c.tag!==4&&c.tag!==27&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===t)break e;for(;c.sibling===null;){if(c.return===null||c.return===t)break e;c=c.return}c.sibling.return=c.return,c=c.sibling}t.stateNode=i;e:switch(jt(i,n,a),n){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Sl(t)}}return Pe(t),Wc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,l),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&Sl(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(u(166));if(e=he.current,Ga(t)){if(e=t.stateNode,l=t.memoizedProps,a=null,n=gt,n!==null)switch(n.tag){case 27:case 5:a=n.memoizedProps}e[pt]=t,e=!!(e.nodeValue===l||a!==null&&a.suppressHydrationWarning===!0||p0(e.nodeValue,l)),e||Rl(t,!0)}else e=ii(e).createTextNode(a),e[pt]=t,t.stateNode=e}return Pe(t),null;case 31:if(l=t.memoizedState,e===null||e.memoizedState!==null){if(a=Ga(t),l!==null){if(e===null){if(!a)throw Error(u(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(557));e[pt]=t}else da(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Pe(t),e=!1}else l=ic(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),e=!0;if(!e)return t.flags&256?(Yt(t),t):(Yt(t),null);if((t.flags&128)!==0)throw Error(u(558))}return Pe(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(n=Ga(t),a!==null&&a.dehydrated!==null){if(e===null){if(!n)throw Error(u(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(u(317));n[pt]=t}else da(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Pe(t),n=!1}else n=ic(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(Yt(t),t):(Yt(t),null)}return Yt(t),(t.flags&128)!==0?(t.lanes=l,t):(l=a!==null,e=e!==null&&e.memoizedState!==null,l&&(a=t.child,n=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(n=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==n&&(a.flags|=2048)),l!==e&&l&&(t.child.flags|=8192),Zn(t,t.updateQueue),Pe(t),null);case 4:return He(),e===null&&vo(t.stateNode.containerInfo),Pe(t),null;case 10:return vl(t.type),Pe(t),null;case 19:if(C(it),a=t.memoizedState,a===null)return Pe(t),null;if(n=(t.flags&128)!==0,i=a.rendering,i===null)if(n)Hs(a,!1);else{if(st!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Dn(e),i!==null){for(t.flags|=128,Hs(a,!1),e=i.updateQueue,t.updateQueue=e,Zn(t,e),t.subtreeFlags=0,e=l,l=t.child;l!==null;)Jr(l,e),l=l.sibling;return $(it,it.current&1|2),Le&&pl(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&h()>Wn&&(t.flags|=128,n=!0,Hs(a,!1),t.lanes=4194304)}else{if(!n)if(e=Dn(i),e!==null){if(t.flags|=128,n=!0,e=e.updateQueue,t.updateQueue=e,Zn(t,e),Hs(a,!0),a.tail===null&&a.tailMode==="hidden"&&!i.alternate&&!Le)return Pe(t),null}else 2*h()-a.renderingStartTime>Wn&&l!==536870912&&(t.flags|=128,n=!0,Hs(a,!1),t.lanes=4194304);a.isBackwards?(i.sibling=t.child,t.child=i):(e=a.last,e!==null?e.sibling=i:t.child=i,a.last=i)}return a.tail!==null?(e=a.tail,a.rendering=e,a.tail=e.sibling,a.renderingStartTime=h(),e.sibling=null,l=it.current,$(it,n?l&1|2:l&1),Le&&pl(t,a.treeForkCount),e):(Pe(t),null);case 22:case 23:return Yt(t),vc(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(l&536870912)!==0&&(t.flags&128)===0&&(Pe(t),t.subtreeFlags&6&&(t.flags|=8192)):Pe(t),l=t.updateQueue,l!==null&&Zn(t,l.retryQueue),l=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==l&&(t.flags|=2048),e!==null&&C(ha),null;case 24:return l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),vl(ot),Pe(t),null;case 25:return null;case 30:return null}throw Error(u(156,t.tag))}function qx(e,t){switch(sc(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return vl(ot),He(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return At(t),null;case 31:if(t.memoizedState!==null){if(Yt(t),t.alternate===null)throw Error(u(340));da()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Yt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(u(340));da()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return C(it),null;case 4:return He(),null;case 10:return vl(t.type),null;case 22:case 23:return Yt(t),vc(),e!==null&&C(ha),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return vl(ot),null;case 25:return null;default:return null}}function Nd(e,t){switch(sc(t),t.tag){case 3:vl(ot),He();break;case 26:case 27:case 5:At(t);break;case 4:He();break;case 31:t.memoizedState!==null&&Yt(t);break;case 13:Yt(t);break;case 19:C(it);break;case 10:vl(t.type);break;case 22:case 23:Yt(t),vc(),e!==null&&C(ha);break;case 24:vl(ot)}}function Bs(e,t){try{var l=t.updateQueue,a=l!==null?l.lastEffect:null;if(a!==null){var n=a.next;l=n;do{if((l.tag&e)===e){a=void 0;var i=l.create,c=l.inst;a=i(),c.destroy=a}l=l.next}while(l!==n)}}catch(o){Ze(t,t.return,o)}}function Xl(e,t,l){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&e)===e){var c=a.inst,o=c.destroy;if(o!==void 0){c.destroy=void 0,n=t;var f=l,g=o;try{g()}catch(z){Ze(n,f,z)}}}a=a.next}while(a!==i)}}catch(z){Ze(t,t.return,z)}}function Sd(e){var t=e.updateQueue;if(t!==null){var l=e.stateNode;try{xu(t,l)}catch(a){Ze(e,e.return,a)}}}function wd(e,t,l){l.props=va(e.type,e.memoizedProps),l.state=e.memoizedState;try{l.componentWillUnmount()}catch(a){Ze(e,t,a)}}function qs(e,t){try{var l=e.ref;if(l!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:a=e.stateNode;break;default:a=e.stateNode}typeof l=="function"?e.refCleanup=l(a):l.current=a}}catch(n){Ze(e,t,n)}}function dl(e,t){var l=e.ref,a=e.refCleanup;if(l!==null)if(typeof a=="function")try{a()}catch(n){Ze(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(n){Ze(e,t,n)}else l.current=null}function _d(e){var t=e.type,l=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":l.autoFocus&&a.focus();break e;case"img":l.src?a.src=l.src:l.srcSet&&(a.srcset=l.srcSet)}}catch(n){Ze(e,e.return,n)}}function Fc(e,t,l){try{var a=e.stateNode;oh(a,e.type,l,t),a[Dt]=t}catch(n){Ze(e,e.return,n)}}function Td(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Fl(e.type)||e.tag===4}function Ic(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Td(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Fl(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Pc(e,t,l){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l).insertBefore(e,t):(t=l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,t.appendChild(e),l=l._reactRootContainer,l!=null||t.onclick!==null||(t.onclick=hl));else if(a!==4&&(a===27&&Fl(e.type)&&(l=e.stateNode,t=null),e=e.child,e!==null))for(Pc(e,t,l),e=e.sibling;e!==null;)Pc(e,t,l),e=e.sibling}function Vn(e,t,l){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?l.insertBefore(e,t):l.appendChild(e);else if(a!==4&&(a===27&&Fl(e.type)&&(l=e.stateNode),e=e.child,e!==null))for(Vn(e,t,l),e=e.sibling;e!==null;)Vn(e,t,l),e=e.sibling}function Cd(e){var t=e.stateNode,l=e.memoizedProps;try{for(var a=e.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);jt(t,a,l),t[pt]=e,t[Dt]=l}catch(i){Ze(e,e.return,i)}}var wl=!1,dt=!1,eo=!1,Ed=typeof WeakSet=="function"?WeakSet:Set,mt=null;function Gx(e,t){if(e=e.containerInfo,No=xi,e=qr(e),$i(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var a=l.getSelection&&l.getSelection();if(a&&a.rangeCount!==0){l=a.anchorNode;var n=a.anchorOffset,i=a.focusNode;a=a.focusOffset;try{l.nodeType,i.nodeType}catch{l=null;break e}var c=0,o=-1,f=-1,g=0,z=0,k=e,v=null;t:for(;;){for(var E;k!==l||n!==0&&k.nodeType!==3||(o=c+n),k!==i||a!==0&&k.nodeType!==3||(f=c+a),k.nodeType===3&&(c+=k.nodeValue.length),(E=k.firstChild)!==null;)v=k,k=E;for(;;){if(k===e)break t;if(v===l&&++g===n&&(o=c),v===i&&++z===a&&(f=c),(E=k.nextSibling)!==null)break;k=v,v=k.parentNode}k=E}l=o===-1||f===-1?null:{start:o,end:f}}else l=null}l=l||{start:0,end:0}}else l=null;for(So={focusedElem:e,selectionRange:l},xi=!1,mt=t;mt!==null;)if(t=mt,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,mt=e;else for(;mt!==null;){switch(t=mt,i=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(l=0;l<e.length;l++)n=e[l],n.ref.impl=n.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&i!==null){e=void 0,l=t,n=i.memoizedProps,i=i.memoizedState,a=l.stateNode;try{var le=va(l.type,n);e=a.getSnapshotBeforeUpdate(le,i),a.__reactInternalSnapshotBeforeUpdate=e}catch(be){Ze(l,l.return,be)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,l=e.nodeType,l===9)To(e);else if(l===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":To(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(u(163))}if(e=t.sibling,e!==null){e.return=t.return,mt=e;break}mt=t.return}}function Ad(e,t,l){var a=l.flags;switch(l.tag){case 0:case 11:case 15:Tl(e,l),a&4&&Bs(5,l);break;case 1:if(Tl(e,l),a&4)if(e=l.stateNode,t===null)try{e.componentDidMount()}catch(c){Ze(l,l.return,c)}else{var n=va(l.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(n,t,e.__reactInternalSnapshotBeforeUpdate)}catch(c){Ze(l,l.return,c)}}a&64&&Sd(l),a&512&&qs(l,l.return);break;case 3:if(Tl(e,l),a&64&&(e=l.updateQueue,e!==null)){if(t=null,l.child!==null)switch(l.child.tag){case 27:case 5:t=l.child.stateNode;break;case 1:t=l.child.stateNode}try{xu(e,t)}catch(c){Ze(l,l.return,c)}}break;case 27:t===null&&a&4&&Cd(l);case 26:case 5:Tl(e,l),t===null&&a&4&&_d(l),a&512&&qs(l,l.return);break;case 12:Tl(e,l);break;case 31:Tl(e,l),a&4&&Dd(e,l);break;case 13:Tl(e,l),a&4&&Ud(e,l),a&64&&(e=l.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(l=Wx.bind(null,l),bh(e,l))));break;case 22:if(a=l.memoizedState!==null||wl,!a){t=t!==null&&t.memoizedState!==null||dt,n=wl;var i=dt;wl=a,(dt=t)&&!i?Cl(e,l,(l.subtreeFlags&8772)!==0):Tl(e,l),wl=n,dt=i}break;case 30:break;default:Tl(e,l)}}function Md(e){var t=e.alternate;t!==null&&(e.alternate=null,Md(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Mi(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var tt=null,Ot=!1;function _l(e,t,l){for(l=l.child;l!==null;)zd(e,t,l),l=l.sibling}function zd(e,t,l){if(St&&typeof St.onCommitFiberUnmount=="function")try{St.onCommitFiberUnmount(Dl,l)}catch{}switch(l.tag){case 26:dt||dl(l,t),_l(e,t,l),l.memoizedState?l.memoizedState.count--:l.stateNode&&(l=l.stateNode,l.parentNode.removeChild(l));break;case 27:dt||dl(l,t);var a=tt,n=Ot;Fl(l.type)&&(tt=l.stateNode,Ot=!1),_l(e,t,l),Js(l.stateNode),tt=a,Ot=n;break;case 5:dt||dl(l,t);case 6:if(a=tt,n=Ot,tt=null,_l(e,t,l),tt=a,Ot=n,tt!==null)if(Ot)try{(tt.nodeType===9?tt.body:tt.nodeName==="HTML"?tt.ownerDocument.body:tt).removeChild(l.stateNode)}catch(i){Ze(l,t,i)}else try{tt.removeChild(l.stateNode)}catch(i){Ze(l,t,i)}break;case 18:tt!==null&&(Ot?(e=tt,S0(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,l.stateNode),os(e)):S0(tt,l.stateNode));break;case 4:a=tt,n=Ot,tt=l.stateNode.containerInfo,Ot=!0,_l(e,t,l),tt=a,Ot=n;break;case 0:case 11:case 14:case 15:Xl(2,l,t),dt||Xl(4,l,t),_l(e,t,l);break;case 1:dt||(dl(l,t),a=l.stateNode,typeof a.componentWillUnmount=="function"&&wd(l,t,a)),_l(e,t,l);break;case 21:_l(e,t,l);break;case 22:dt=(a=dt)||l.memoizedState!==null,_l(e,t,l),dt=a;break;default:_l(e,t,l)}}function Dd(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{os(e)}catch(l){Ze(t,t.return,l)}}}function Ud(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{os(e)}catch(l){Ze(t,t.return,l)}}function Yx(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Ed),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Ed),t;default:throw Error(u(435,e.tag))}}function $n(e,t){var l=Yx(e);t.forEach(function(a){if(!l.has(a)){l.add(a);var n=Fx.bind(null,e,a);a.then(n,n)}})}function kt(e,t){var l=t.deletions;if(l!==null)for(var a=0;a<l.length;a++){var n=l[a],i=e,c=t,o=c;e:for(;o!==null;){switch(o.tag){case 27:if(Fl(o.type)){tt=o.stateNode,Ot=!1;break e}break;case 5:tt=o.stateNode,Ot=!1;break e;case 3:case 4:tt=o.stateNode.containerInfo,Ot=!0;break e}o=o.return}if(tt===null)throw Error(u(160));zd(i,c,n),tt=null,Ot=!1,i=n.alternate,i!==null&&(i.return=null),n.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Od(t,e),t=t.sibling}var cl=null;function Od(e,t){var l=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:kt(t,e),Lt(e),a&4&&(Xl(3,e,e.return),Bs(3,e),Xl(5,e,e.return));break;case 1:kt(t,e),Lt(e),a&512&&(dt||l===null||dl(l,l.return)),a&64&&wl&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(l=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=l===null?a:l.concat(a))));break;case 26:var n=cl;if(kt(t,e),Lt(e),a&512&&(dt||l===null||dl(l,l.return)),a&4){var i=l!==null?l.memoizedState:null;if(a=e.memoizedState,l===null)if(a===null)if(e.stateNode===null){e:{a=e.type,l=e.memoizedProps,n=n.ownerDocument||n;t:switch(a){case"title":i=n.getElementsByTagName("title")[0],(!i||i[xs]||i[pt]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=n.createElement(a),n.head.insertBefore(i,n.querySelector("head > title"))),jt(i,a,l),i[pt]=e,ht(i),a=i;break e;case"link":var c=O0("link","href",n).get(a+(l.href||""));if(c){for(var o=0;o<c.length;o++)if(i=c[o],i.getAttribute("href")===(l.href==null||l.href===""?null:l.href)&&i.getAttribute("rel")===(l.rel==null?null:l.rel)&&i.getAttribute("title")===(l.title==null?null:l.title)&&i.getAttribute("crossorigin")===(l.crossOrigin==null?null:l.crossOrigin)){c.splice(o,1);break t}}i=n.createElement(a),jt(i,a,l),n.head.appendChild(i);break;case"meta":if(c=O0("meta","content",n).get(a+(l.content||""))){for(o=0;o<c.length;o++)if(i=c[o],i.getAttribute("content")===(l.content==null?null:""+l.content)&&i.getAttribute("name")===(l.name==null?null:l.name)&&i.getAttribute("property")===(l.property==null?null:l.property)&&i.getAttribute("http-equiv")===(l.httpEquiv==null?null:l.httpEquiv)&&i.getAttribute("charset")===(l.charSet==null?null:l.charSet)){c.splice(o,1);break t}}i=n.createElement(a),jt(i,a,l),n.head.appendChild(i);break;default:throw Error(u(468,a))}i[pt]=e,ht(i),a=i}e.stateNode=a}else k0(n,e.type,e.stateNode);else e.stateNode=U0(n,a,e.memoizedProps);else i!==a?(i===null?l.stateNode!==null&&(l=l.stateNode,l.parentNode.removeChild(l)):i.count--,a===null?k0(n,e.type,e.stateNode):U0(n,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Fc(e,e.memoizedProps,l.memoizedProps)}break;case 27:kt(t,e),Lt(e),a&512&&(dt||l===null||dl(l,l.return)),l!==null&&a&4&&Fc(e,e.memoizedProps,l.memoizedProps);break;case 5:if(kt(t,e),Lt(e),a&512&&(dt||l===null||dl(l,l.return)),e.flags&32){n=e.stateNode;try{za(n,"")}catch(le){Ze(e,e.return,le)}}a&4&&e.stateNode!=null&&(n=e.memoizedProps,Fc(e,n,l!==null?l.memoizedProps:n)),a&1024&&(eo=!0);break;case 6:if(kt(t,e),Lt(e),a&4){if(e.stateNode===null)throw Error(u(162));a=e.memoizedProps,l=e.stateNode;try{l.nodeValue=a}catch(le){Ze(e,e.return,le)}}break;case 3:if(ri=null,n=cl,cl=ci(t.containerInfo),kt(t,e),cl=n,Lt(e),a&4&&l!==null&&l.memoizedState.isDehydrated)try{os(t.containerInfo)}catch(le){Ze(e,e.return,le)}eo&&(eo=!1,kd(e));break;case 4:a=cl,cl=ci(e.stateNode.containerInfo),kt(t,e),Lt(e),cl=a;break;case 12:kt(t,e),Lt(e);break;case 31:kt(t,e),Lt(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,$n(e,a)));break;case 13:kt(t,e),Lt(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Jn=h()),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,$n(e,a)));break;case 22:n=e.memoizedState!==null;var f=l!==null&&l.memoizedState!==null,g=wl,z=dt;if(wl=g||n,dt=z||f,kt(t,e),dt=z,wl=g,Lt(e),a&8192)e:for(t=e.stateNode,t._visibility=n?t._visibility&-2:t._visibility|1,n&&(l===null||f||wl||dt||ya(e)),l=null,t=e;;){if(t.tag===5||t.tag===26){if(l===null){f=l=t;try{if(i=f.stateNode,n)c=i.style,typeof c.setProperty=="function"?c.setProperty("display","none","important"):c.display="none";else{o=f.stateNode;var k=f.memoizedProps.style,v=k!=null&&k.hasOwnProperty("display")?k.display:null;o.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(le){Ze(f,f.return,le)}}}else if(t.tag===6){if(l===null){f=t;try{f.stateNode.nodeValue=n?"":f.memoizedProps}catch(le){Ze(f,f.return,le)}}}else if(t.tag===18){if(l===null){f=t;try{var E=f.stateNode;n?w0(E,!0):w0(f.stateNode,!1)}catch(le){Ze(f,f.return,le)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;l===t&&(l=null),t=t.return}l===t&&(l=null),t.sibling.return=t.return,t=t.sibling}a&4&&(a=e.updateQueue,a!==null&&(l=a.retryQueue,l!==null&&(a.retryQueue=null,$n(e,l))));break;case 19:kt(t,e),Lt(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,$n(e,a)));break;case 30:break;case 21:break;default:kt(t,e),Lt(e)}}function Lt(e){var t=e.flags;if(t&2){try{for(var l,a=e.return;a!==null;){if(Td(a)){l=a;break}a=a.return}if(l==null)throw Error(u(160));switch(l.tag){case 27:var n=l.stateNode,i=Ic(e);Vn(e,i,n);break;case 5:var c=l.stateNode;l.flags&32&&(za(c,""),l.flags&=-33);var o=Ic(e);Vn(e,o,c);break;case 3:case 4:var f=l.stateNode.containerInfo,g=Ic(e);Pc(e,g,f);break;default:throw Error(u(161))}}catch(z){Ze(e,e.return,z)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function kd(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;kd(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Tl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Ad(e,t.alternate,t),t=t.sibling}function ya(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Xl(4,t,t.return),ya(t);break;case 1:dl(t,t.return);var l=t.stateNode;typeof l.componentWillUnmount=="function"&&wd(t,t.return,l),ya(t);break;case 27:Js(t.stateNode);case 26:case 5:dl(t,t.return),ya(t);break;case 22:t.memoizedState===null&&ya(t);break;case 30:ya(t);break;default:ya(t)}e=e.sibling}}function Cl(e,t,l){for(l=l&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var a=t.alternate,n=e,i=t,c=i.flags;switch(i.tag){case 0:case 11:case 15:Cl(n,i,l),Bs(4,i);break;case 1:if(Cl(n,i,l),a=i,n=a.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(g){Ze(a,a.return,g)}if(a=i,n=a.updateQueue,n!==null){var o=a.stateNode;try{var f=n.shared.hiddenCallbacks;if(f!==null)for(n.shared.hiddenCallbacks=null,n=0;n<f.length;n++)fu(f[n],o)}catch(g){Ze(a,a.return,g)}}l&&c&64&&Sd(i),qs(i,i.return);break;case 27:Cd(i);case 26:case 5:Cl(n,i,l),l&&a===null&&c&4&&_d(i),qs(i,i.return);break;case 12:Cl(n,i,l);break;case 31:Cl(n,i,l),l&&c&4&&Dd(n,i);break;case 13:Cl(n,i,l),l&&c&4&&Ud(n,i);break;case 22:i.memoizedState===null&&Cl(n,i,l),qs(i,i.return);break;case 30:break;default:Cl(n,i,l)}t=t.sibling}}function to(e,t){var l=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==l&&(e!=null&&e.refCount++,l!=null&&Ts(l))}function lo(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ts(e))}function ol(e,t,l,a){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Ld(e,t,l,a),t=t.sibling}function Ld(e,t,l,a){var n=t.flags;switch(t.tag){case 0:case 11:case 15:ol(e,t,l,a),n&2048&&Bs(9,t);break;case 1:ol(e,t,l,a);break;case 3:ol(e,t,l,a),n&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ts(e)));break;case 12:if(n&2048){ol(e,t,l,a),e=t.stateNode;try{var i=t.memoizedProps,c=i.id,o=i.onPostCommit;typeof o=="function"&&o(c,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(f){Ze(t,t.return,f)}}else ol(e,t,l,a);break;case 31:ol(e,t,l,a);break;case 13:ol(e,t,l,a);break;case 23:break;case 22:i=t.stateNode,c=t.alternate,t.memoizedState!==null?i._visibility&2?ol(e,t,l,a):Gs(e,t):i._visibility&2?ol(e,t,l,a):(i._visibility|=2,Fa(e,t,l,a,(t.subtreeFlags&10256)!==0||!1)),n&2048&&to(c,t);break;case 24:ol(e,t,l,a),n&2048&&lo(t.alternate,t);break;default:ol(e,t,l,a)}}function Fa(e,t,l,a,n){for(n=n&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,c=t,o=l,f=a,g=c.flags;switch(c.tag){case 0:case 11:case 15:Fa(i,c,o,f,n),Bs(8,c);break;case 23:break;case 22:var z=c.stateNode;c.memoizedState!==null?z._visibility&2?Fa(i,c,o,f,n):Gs(i,c):(z._visibility|=2,Fa(i,c,o,f,n)),n&&g&2048&&to(c.alternate,c);break;case 24:Fa(i,c,o,f,n),n&&g&2048&&lo(c.alternate,c);break;default:Fa(i,c,o,f,n)}t=t.sibling}}function Gs(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var l=e,a=t,n=a.flags;switch(a.tag){case 22:Gs(l,a),n&2048&&to(a.alternate,a);break;case 24:Gs(l,a),n&2048&&lo(a.alternate,a);break;default:Gs(l,a)}t=t.sibling}}var Ys=8192;function Ia(e,t,l){if(e.subtreeFlags&Ys)for(e=e.child;e!==null;)Rd(e,t,l),e=e.sibling}function Rd(e,t,l){switch(e.tag){case 26:Ia(e,t,l),e.flags&Ys&&e.memoizedState!==null&&Eh(l,cl,e.memoizedState,e.memoizedProps);break;case 5:Ia(e,t,l);break;case 3:case 4:var a=cl;cl=ci(e.stateNode.containerInfo),Ia(e,t,l),cl=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Ys,Ys=16777216,Ia(e,t,l),Ys=a):Ia(e,t,l));break;default:Ia(e,t,l)}}function Hd(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Qs(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var l=0;l<t.length;l++){var a=t[l];mt=a,qd(a,e)}Hd(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Bd(e),e=e.sibling}function Bd(e){switch(e.tag){case 0:case 11:case 15:Qs(e),e.flags&2048&&Xl(9,e,e.return);break;case 3:Qs(e);break;case 12:Qs(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Kn(e)):Qs(e);break;default:Qs(e)}}function Kn(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var l=0;l<t.length;l++){var a=t[l];mt=a,qd(a,e)}Hd(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Xl(8,t,t.return),Kn(t);break;case 22:l=t.stateNode,l._visibility&2&&(l._visibility&=-3,Kn(t));break;default:Kn(t)}e=e.sibling}}function qd(e,t){for(;mt!==null;){var l=mt;switch(l.tag){case 0:case 11:case 15:Xl(8,l,t);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var a=l.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Ts(l.memoizedState.cache)}if(a=l.child,a!==null)a.return=l,mt=a;else e:for(l=e;mt!==null;){a=mt;var n=a.sibling,i=a.return;if(Md(a),a===l){mt=null;break e}if(n!==null){n.return=i,mt=n;break e}mt=i}}}var Qx={getCacheForType:function(e){var t=vt(ot),l=t.data.get(e);return l===void 0&&(l=e(),t.data.set(e,l)),l},cacheSignal:function(){return vt(ot).controller.signal}},Xx=typeof WeakMap=="function"?WeakMap:Map,Ye=0,We=null,De=null,Oe=0,Xe=0,Qt=null,Zl=!1,Pa=!1,ao=!1,El=0,st=0,Vl=0,ja=0,so=0,Xt=0,es=0,Xs=null,Rt=null,no=!1,Jn=0,Gd=0,Wn=1/0,Fn=null,$l=null,xt=0,Kl=null,ts=null,Al=0,io=0,co=null,Yd=null,Zs=0,oo=null;function Zt(){return(Ye&2)!==0&&Oe!==0?Oe&-Oe:A.T!==null?mo():sr()}function Qd(){if(Xt===0)if((Oe&536870912)===0||Le){var e=lt;lt<<=1,(lt&3932160)===0&&(lt=262144),Xt=e}else Xt=536870912;return e=Gt.current,e!==null&&(e.flags|=32),Xt}function Ht(e,t,l){(e===We&&(Xe===2||Xe===9)||e.cancelPendingCommit!==null)&&(ls(e,0),Jl(e,Oe,Xt,!1)),fs(e,l),((Ye&2)===0||e!==We)&&(e===We&&((Ye&2)===0&&(ja|=l),st===4&&Jl(e,Oe,Xt,!1)),fl(e))}function Xd(e,t,l){if((Ye&6)!==0)throw Error(u(327));var a=!l&&(t&127)===0&&(t&e.expiredLanes)===0||ds(e,t),n=a?$x(e,t):uo(e,t,!0),i=a;do{if(n===0){Pa&&!a&&Jl(e,t,0,!1);break}else{if(l=e.current.alternate,i&&!Zx(l)){n=uo(e,t,!1),i=!1;continue}if(n===2){if(i=t,e.errorRecoveryDisabledLanes&i)var c=0;else c=e.pendingLanes&-536870913,c=c!==0?c:c&536870912?536870912:0;if(c!==0){t=c;e:{var o=e;n=Xs;var f=o.current.memoizedState.isDehydrated;if(f&&(ls(o,c).flags|=256),c=uo(o,c,!1),c!==2){if(ao&&!f){o.errorRecoveryDisabledLanes|=i,ja|=i,n=4;break e}i=Rt,Rt=n,i!==null&&(Rt===null?Rt=i:Rt.push.apply(Rt,i))}n=c}if(i=!1,n!==2)continue}}if(n===1){ls(e,0),Jl(e,t,0,!0);break}e:{switch(a=e,i=n,i){case 0:case 1:throw Error(u(345));case 4:if((t&4194048)!==t)break;case 6:Jl(a,t,Xt,!Zl);break e;case 2:Rt=null;break;case 3:case 5:break;default:throw Error(u(329))}if((t&62914560)===t&&(n=Jn+300-h(),10<n)){if(Jl(a,t,Xt,!Zl),cn(a,0,!0)!==0)break e;Al=t,a.timeoutHandle=j0(Zd.bind(null,a,l,Rt,Fn,no,t,Xt,ja,es,Zl,i,"Throttled",-0,0),n);break e}Zd(a,l,Rt,Fn,no,t,Xt,ja,es,Zl,i,null,-0,0)}}break}while(!0);fl(e)}function Zd(e,t,l,a,n,i,c,o,f,g,z,k,v,E){if(e.timeoutHandle=-1,k=t.subtreeFlags,k&8192||(k&16785408)===16785408){k={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:hl},Rd(t,i,k);var le=(i&62914560)===i?Jn-h():(i&4194048)===i?Gd-h():0;if(le=Ah(k,le),le!==null){Al=i,e.cancelPendingCommit=le(Pd.bind(null,e,t,i,l,a,n,c,o,f,z,k,null,v,E)),Jl(e,i,c,!g);return}}Pd(e,t,i,l,a,n,c,o,f)}function Zx(e){for(var t=e;;){var l=t.tag;if((l===0||l===11||l===15)&&t.flags&16384&&(l=t.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var a=0;a<l.length;a++){var n=l[a],i=n.getSnapshot;n=n.value;try{if(!Bt(i(),n))return!1}catch{return!1}}if(l=t.child,t.subtreeFlags&16384&&l!==null)l.return=t,t=l;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Jl(e,t,l,a){t&=~so,t&=~ja,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var n=t;0<n;){var i=31-wt(n),c=1<<i;a[i]=-1,n&=~c}l!==0&&tr(e,l,t)}function In(){return(Ye&6)===0?(Vs(0),!1):!0}function ro(){if(De!==null){if(Xe===0)var e=De.return;else e=De,gl=fa=null,_c(e),Va=null,Es=0,e=De;for(;e!==null;)Nd(e.alternate,e),e=e.return;De=null}}function ls(e,t){var l=e.timeoutHandle;l!==-1&&(e.timeoutHandle=-1,dh(l)),l=e.cancelPendingCommit,l!==null&&(e.cancelPendingCommit=null,l()),Al=0,ro(),We=e,De=l=bl(e.current,null),Oe=t,Xe=0,Qt=null,Zl=!1,Pa=ds(e,t),ao=!1,es=Xt=so=ja=Vl=st=0,Rt=Xs=null,no=!1,(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var n=31-wt(a),i=1<<n;t|=e[n],a&=~i}return El=t,vn(),l}function Vd(e,t){Ce=null,A.H=Ls,t===Za||t===Cn?(t=ou(),Xe=3):t===xc?(t=ou(),Xe=4):Xe=t===Gc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Qt=t,De===null&&(st=1,Gn(e,Wt(t,e.current)))}function $d(){var e=Gt.current;return e===null?!0:(Oe&4194048)===Oe?el===null:(Oe&62914560)===Oe||(Oe&536870912)!==0?e===el:!1}function Kd(){var e=A.H;return A.H=Ls,e===null?Ls:e}function Jd(){var e=A.A;return A.A=Qx,e}function Pn(){st=4,Zl||(Oe&4194048)!==Oe&&Gt.current!==null||(Pa=!0),(Vl&134217727)===0&&(ja&134217727)===0||We===null||Jl(We,Oe,Xt,!1)}function uo(e,t,l){var a=Ye;Ye|=2;var n=Kd(),i=Jd();(We!==e||Oe!==t)&&(Fn=null,ls(e,t)),t=!1;var c=st;e:do try{if(Xe!==0&&De!==null){var o=De,f=Qt;switch(Xe){case 8:ro(),c=6;break e;case 3:case 2:case 9:case 6:Gt.current===null&&(t=!0);var g=Xe;if(Xe=0,Qt=null,as(e,o,f,g),l&&Pa){c=0;break e}break;default:g=Xe,Xe=0,Qt=null,as(e,o,f,g)}}Vx(),c=st;break}catch(z){Vd(e,z)}while(!0);return t&&e.shellSuspendCounter++,gl=fa=null,Ye=a,A.H=n,A.A=i,De===null&&(We=null,Oe=0,vn()),c}function Vx(){for(;De!==null;)Wd(De)}function $x(e,t){var l=Ye;Ye|=2;var a=Kd(),n=Jd();We!==e||Oe!==t?(Fn=null,Wn=h()+500,ls(e,t)):Pa=ds(e,t);e:do try{if(Xe!==0&&De!==null){t=De;var i=Qt;t:switch(Xe){case 1:Xe=0,Qt=null,as(e,t,i,1);break;case 2:case 9:if(iu(i)){Xe=0,Qt=null,Fd(t);break}t=function(){Xe!==2&&Xe!==9||We!==e||(Xe=7),fl(e)},i.then(t,t);break e;case 3:Xe=7;break e;case 4:Xe=5;break e;case 7:iu(i)?(Xe=0,Qt=null,Fd(t)):(Xe=0,Qt=null,as(e,t,i,7));break;case 5:var c=null;switch(De.tag){case 26:c=De.memoizedState;case 5:case 27:var o=De;if(c?L0(c):o.stateNode.complete){Xe=0,Qt=null;var f=o.sibling;if(f!==null)De=f;else{var g=o.return;g!==null?(De=g,ei(g)):De=null}break t}}Xe=0,Qt=null,as(e,t,i,5);break;case 6:Xe=0,Qt=null,as(e,t,i,6);break;case 8:ro(),st=6;break e;default:throw Error(u(462))}}Kx();break}catch(z){Vd(e,z)}while(!0);return gl=fa=null,A.H=a,A.A=n,Ye=l,De!==null?0:(We=null,Oe=0,vn(),st)}function Kx(){for(;De!==null&&!ze();)Wd(De)}function Wd(e){var t=yd(e.alternate,e,El);e.memoizedProps=e.pendingProps,t===null?ei(e):De=t}function Fd(e){var t=e,l=t.alternate;switch(t.tag){case 15:case 0:t=hd(l,t,t.pendingProps,t.type,void 0,Oe);break;case 11:t=hd(l,t,t.pendingProps,t.type.render,t.ref,Oe);break;case 5:_c(t);default:Nd(l,t),t=De=Jr(t,El),t=yd(l,t,El)}e.memoizedProps=e.pendingProps,t===null?ei(e):De=t}function as(e,t,l,a){gl=fa=null,_c(t),Va=null,Es=0;var n=t.return;try{if(Lx(e,n,t,l,Oe)){st=1,Gn(e,Wt(l,e.current)),De=null;return}}catch(i){if(n!==null)throw De=n,i;st=1,Gn(e,Wt(l,e.current)),De=null;return}t.flags&32768?(Le||a===1?e=!0:Pa||(Oe&536870912)!==0?e=!1:(Zl=e=!0,(a===2||a===9||a===3||a===6)&&(a=Gt.current,a!==null&&a.tag===13&&(a.flags|=16384))),Id(t,e)):ei(t)}function ei(e){var t=e;do{if((t.flags&32768)!==0){Id(t,Zl);return}e=t.return;var l=Bx(t.alternate,t,El);if(l!==null){De=l;return}if(t=t.sibling,t!==null){De=t;return}De=t=e}while(t!==null);st===0&&(st=5)}function Id(e,t){do{var l=qx(e.alternate,e);if(l!==null){l.flags&=32767,De=l;return}if(l=e.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!t&&(e=e.sibling,e!==null)){De=e;return}De=e=l}while(e!==null);st=6,De=null}function Pd(e,t,l,a,n,i,c,o,f){e.cancelPendingCommit=null;do ti();while(xt!==0);if((Ye&6)!==0)throw Error(u(327));if(t!==null){if(t===e.current)throw Error(u(177));if(i=t.lanes|t.childLanes,i|=Ii,Cf(e,l,i,c,o,f),e===We&&(De=We=null,Oe=0),ts=t,Kl=e,Al=l,io=i,co=n,Yd=a,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Ix(oe,function(){return s0(),null})):(e.callbackNode=null,e.callbackPriority=0),a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=A.T,A.T=null,n=y.p,y.p=2,c=Ye,Ye|=4;try{Gx(e,t,l)}finally{Ye=c,y.p=n,A.T=a}}xt=1,e0(),t0(),l0()}}function e0(){if(xt===1){xt=0;var e=Kl,t=ts,l=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||l){l=A.T,A.T=null;var a=y.p;y.p=2;var n=Ye;Ye|=4;try{Od(t,e);var i=So,c=qr(e.containerInfo),o=i.focusedElem,f=i.selectionRange;if(c!==o&&o&&o.ownerDocument&&Br(o.ownerDocument.documentElement,o)){if(f!==null&&$i(o)){var g=f.start,z=f.end;if(z===void 0&&(z=g),"selectionStart"in o)o.selectionStart=g,o.selectionEnd=Math.min(z,o.value.length);else{var k=o.ownerDocument||document,v=k&&k.defaultView||window;if(v.getSelection){var E=v.getSelection(),le=o.textContent.length,be=Math.min(f.start,le),Je=f.end===void 0?be:Math.min(f.end,le);!E.extend&&be>Je&&(c=Je,Je=be,be=c);var m=Hr(o,be),x=Hr(o,Je);if(m&&x&&(E.rangeCount!==1||E.anchorNode!==m.node||E.anchorOffset!==m.offset||E.focusNode!==x.node||E.focusOffset!==x.offset)){var p=k.createRange();p.setStart(m.node,m.offset),E.removeAllRanges(),be>Je?(E.addRange(p),E.extend(x.node,x.offset)):(p.setEnd(x.node,x.offset),E.addRange(p))}}}}for(k=[],E=o;E=E.parentNode;)E.nodeType===1&&k.push({element:E,left:E.scrollLeft,top:E.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<k.length;o++){var U=k[o];U.element.scrollLeft=U.left,U.element.scrollTop=U.top}}xi=!!No,So=No=null}finally{Ye=n,y.p=a,A.T=l}}e.current=t,xt=2}}function t0(){if(xt===2){xt=0;var e=Kl,t=ts,l=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||l){l=A.T,A.T=null;var a=y.p;y.p=2;var n=Ye;Ye|=4;try{Ad(e,t.alternate,t)}finally{Ye=n,y.p=a,A.T=l}}xt=3}}function l0(){if(xt===4||xt===3){xt=0,Fe();var e=Kl,t=ts,l=Al,a=Yd;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?xt=5:(xt=0,ts=Kl=null,a0(e,e.pendingLanes));var n=e.pendingLanes;if(n===0&&($l=null),Ei(l),t=t.stateNode,St&&typeof St.onCommitFiberRoot=="function")try{St.onCommitFiberRoot(Dl,t,void 0,(t.current.flags&128)===128)}catch{}if(a!==null){t=A.T,n=y.p,y.p=2,A.T=null;try{for(var i=e.onRecoverableError,c=0;c<a.length;c++){var o=a[c];i(o.value,{componentStack:o.stack})}}finally{A.T=t,y.p=n}}(Al&3)!==0&&ti(),fl(e),n=e.pendingLanes,(l&261930)!==0&&(n&42)!==0?e===oo?Zs++:(Zs=0,oo=e):Zs=0,Vs(0)}}function a0(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ts(t)))}function ti(){return e0(),t0(),l0(),s0()}function s0(){if(xt!==5)return!1;var e=Kl,t=io;io=0;var l=Ei(Al),a=A.T,n=y.p;try{y.p=32>l?32:l,A.T=null,l=co,co=null;var i=Kl,c=Al;if(xt=0,ts=Kl=null,Al=0,(Ye&6)!==0)throw Error(u(331));var o=Ye;if(Ye|=4,Bd(i.current),Ld(i,i.current,c,l),Ye=o,Vs(0,!1),St&&typeof St.onPostCommitFiberRoot=="function")try{St.onPostCommitFiberRoot(Dl,i)}catch{}return!0}finally{y.p=n,A.T=a,a0(e,t)}}function n0(e,t,l){t=Wt(l,t),t=qc(e.stateNode,t,2),e=Gl(e,t,2),e!==null&&(fs(e,2),fl(e))}function Ze(e,t,l){if(e.tag===3)n0(e,e,l);else for(;t!==null;){if(t.tag===3){n0(t,e,l);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&($l===null||!$l.has(a))){e=Wt(l,e),l=id(2),a=Gl(t,l,2),a!==null&&(cd(l,a,t,e),fs(a,2),fl(a));break}}t=t.return}}function fo(e,t,l){var a=e.pingCache;if(a===null){a=e.pingCache=new Xx;var n=new Set;a.set(t,n)}else n=a.get(t),n===void 0&&(n=new Set,a.set(t,n));n.has(l)||(ao=!0,n.add(l),e=Jx.bind(null,e,t,l),t.then(e,e))}function Jx(e,t,l){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&l,e.warmLanes&=~l,We===e&&(Oe&l)===l&&(st===4||st===3&&(Oe&62914560)===Oe&&300>h()-Jn?(Ye&2)===0&&ls(e,0):so|=l,es===Oe&&(es=0)),fl(e)}function i0(e,t){t===0&&(t=er()),e=ra(e,t),e!==null&&(fs(e,t),fl(e))}function Wx(e){var t=e.memoizedState,l=0;t!==null&&(l=t.retryLane),i0(e,l)}function Fx(e,t){var l=0;switch(e.tag){case 31:case 13:var a=e.stateNode,n=e.memoizedState;n!==null&&(l=n.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(u(314))}a!==null&&a.delete(t),i0(e,l)}function Ix(e,t){return Vt(e,t)}var li=null,ss=null,xo=!1,ai=!1,ho=!1,Wl=0;function fl(e){e!==ss&&e.next===null&&(ss===null?li=ss=e:ss=ss.next=e),ai=!0,xo||(xo=!0,eh())}function Vs(e,t){if(!ho&&ai){ho=!0;do for(var l=!1,a=li;a!==null;){if(e!==0){var n=a.pendingLanes;if(n===0)var i=0;else{var c=a.suspendedLanes,o=a.pingedLanes;i=(1<<31-wt(42|e)+1)-1,i&=n&~(c&~o),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(l=!0,u0(a,i))}else i=Oe,i=cn(a,a===We?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(i&3)===0||ds(a,i)||(l=!0,u0(a,i));a=a.next}while(l);ho=!1}}function Px(){c0()}function c0(){ai=xo=!1;var e=0;Wl!==0&&uh()&&(e=Wl);for(var t=h(),l=null,a=li;a!==null;){var n=a.next,i=o0(a,t);i===0?(a.next=null,l===null?li=n:l.next=n,n===null&&(ss=l)):(l=a,(e!==0||(i&3)!==0)&&(ai=!0)),a=n}xt!==0&&xt!==5||Vs(e),Wl!==0&&(Wl=0)}function o0(e,t){for(var l=e.suspendedLanes,a=e.pingedLanes,n=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var c=31-wt(i),o=1<<c,f=n[c];f===-1?((o&l)===0||(o&a)!==0)&&(n[c]=Tf(o,t)):f<=t&&(e.expiredLanes|=o),i&=~o}if(t=We,l=Oe,l=cn(e,e===t?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,l===0||e===t&&(Xe===2||Xe===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&M(a),e.callbackNode=null,e.callbackPriority=0;if((l&3)===0||ds(e,l)){if(t=l&-l,t===e.callbackPriority)return t;switch(a!==null&&M(a),Ei(l)){case 2:case 8:l=ue;break;case 32:l=oe;break;case 268435456:l=et;break;default:l=oe}return a=r0.bind(null,e),l=Vt(l,a),e.callbackPriority=t,e.callbackNode=l,t}return a!==null&&a!==null&&M(a),e.callbackPriority=2,e.callbackNode=null,2}function r0(e,t){if(xt!==0&&xt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var l=e.callbackNode;if(ti()&&e.callbackNode!==l)return null;var a=Oe;return a=cn(e,e===We?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(Xd(e,a,t),o0(e,h()),e.callbackNode!=null&&e.callbackNode===l?r0.bind(null,e):null)}function u0(e,t){if(ti())return null;Xd(e,t,!0)}function eh(){fh(function(){(Ye&6)!==0?Vt(ee,Px):c0()})}function mo(){if(Wl===0){var e=Qa;e===0&&(e=Ge,Ge<<=1,(Ge&261888)===0&&(Ge=256)),Wl=e}return Wl}function d0(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:dn(""+e)}function f0(e,t){var l=t.ownerDocument.createElement("input");return l.name=t.name,l.value=t.value,e.id&&l.setAttribute("form",e.id),t.parentNode.insertBefore(l,t),e=new FormData(e),l.parentNode.removeChild(l),e}function th(e,t,l,a,n){if(t==="submit"&&l&&l.stateNode===n){var i=d0((n[Dt]||null).action),c=a.submitter;c&&(t=(t=c[Dt]||null)?d0(t.formAction):c.getAttribute("formAction"),t!==null&&(i=t,c=null));var o=new mn("action","action",null,a,n);e.push({event:o,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Wl!==0){var f=c?f0(n,c):new FormData(n);Oc(l,{pending:!0,data:f,method:n.method,action:i},null,f)}}else typeof i=="function"&&(o.preventDefault(),f=c?f0(n,c):new FormData(n),Oc(l,{pending:!0,data:f,method:n.method,action:i},i,f))},currentTarget:n}]})}}for(var bo=0;bo<Fi.length;bo++){var po=Fi[bo],lh=po.toLowerCase(),ah=po[0].toUpperCase()+po.slice(1);il(lh,"on"+ah)}il(Qr,"onAnimationEnd"),il(Xr,"onAnimationIteration"),il(Zr,"onAnimationStart"),il("dblclick","onDoubleClick"),il("focusin","onFocus"),il("focusout","onBlur"),il(vx,"onTransitionRun"),il(yx,"onTransitionStart"),il(jx,"onTransitionCancel"),il(Vr,"onTransitionEnd"),Aa("onMouseEnter",["mouseout","mouseover"]),Aa("onMouseLeave",["mouseout","mouseover"]),Aa("onPointerEnter",["pointerout","pointerover"]),Aa("onPointerLeave",["pointerout","pointerover"]),na("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),na("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),na("onBeforeInput",["compositionend","keypress","textInput","paste"]),na("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),na("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),na("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $s="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),sh=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($s));function x0(e,t){t=(t&4)!==0;for(var l=0;l<e.length;l++){var a=e[l],n=a.event;a=a.listeners;e:{var i=void 0;if(t)for(var c=a.length-1;0<=c;c--){var o=a[c],f=o.instance,g=o.currentTarget;if(o=o.listener,f!==i&&n.isPropagationStopped())break e;i=o,n.currentTarget=g;try{i(n)}catch(z){gn(z)}n.currentTarget=null,i=f}else for(c=0;c<a.length;c++){if(o=a[c],f=o.instance,g=o.currentTarget,o=o.listener,f!==i&&n.isPropagationStopped())break e;i=o,n.currentTarget=g;try{i(n)}catch(z){gn(z)}n.currentTarget=null,i=f}}}}function Ue(e,t){var l=t[Ai];l===void 0&&(l=t[Ai]=new Set);var a=e+"__bubble";l.has(a)||(h0(t,e,2,!1),l.add(a))}function go(e,t,l){var a=0;t&&(a|=4),h0(l,e,a,t)}var si="_reactListening"+Math.random().toString(36).slice(2);function vo(e){if(!e[si]){e[si]=!0,cr.forEach(function(l){l!=="selectionchange"&&(sh.has(l)||go(l,!1,e),go(l,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[si]||(t[si]=!0,go("selectionchange",!1,t))}}function h0(e,t,l,a){switch(Q0(t)){case 2:var n=Dh;break;case 8:n=Uh;break;default:n=Oo}l=n.bind(null,t,l,e),n=void 0,!Hi||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),a?n!==void 0?e.addEventListener(t,l,{capture:!0,passive:n}):e.addEventListener(t,l,!0):n!==void 0?e.addEventListener(t,l,{passive:n}):e.addEventListener(t,l,!1)}function yo(e,t,l,a,n){var i=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var c=a.tag;if(c===3||c===4){var o=a.stateNode.containerInfo;if(o===n)break;if(c===4)for(c=a.return;c!==null;){var f=c.tag;if((f===3||f===4)&&c.stateNode.containerInfo===n)return;c=c.return}for(;o!==null;){if(c=Ta(o),c===null)return;if(f=c.tag,f===5||f===6||f===26||f===27){a=i=c;continue e}o=o.parentNode}}a=a.return}vr(function(){var g=i,z=Li(l),k=[];e:{var v=$r.get(e);if(v!==void 0){var E=mn,le=e;switch(e){case"keypress":if(xn(l)===0)break e;case"keydown":case"keyup":E=Ff;break;case"focusin":le="focus",E=Yi;break;case"focusout":le="blur",E=Yi;break;case"beforeblur":case"afterblur":E=Yi;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":E=Nr;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":E=Bf;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":E=ex;break;case Qr:case Xr:case Zr:E=Yf;break;case Vr:E=lx;break;case"scroll":case"scrollend":E=Rf;break;case"wheel":E=sx;break;case"copy":case"cut":case"paste":E=Xf;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":E=wr;break;case"toggle":case"beforetoggle":E=ix}var be=(t&4)!==0,Je=!be&&(e==="scroll"||e==="scrollend"),m=be?v!==null?v+"Capture":null:v;be=[];for(var x=g,p;x!==null;){var U=x;if(p=U.stateNode,U=U.tag,U!==5&&U!==26&&U!==27||p===null||m===null||(U=ms(x,m),U!=null&&be.push(Ks(x,U,p))),Je)break;x=x.return}0<be.length&&(v=new E(v,le,null,l,z),k.push({event:v,listeners:be}))}}if((t&7)===0){e:{if(v=e==="mouseover"||e==="pointerover",E=e==="mouseout"||e==="pointerout",v&&l!==ki&&(le=l.relatedTarget||l.fromElement)&&(Ta(le)||le[_a]))break e;if((E||v)&&(v=z.window===z?z:(v=z.ownerDocument)?v.defaultView||v.parentWindow:window,E?(le=l.relatedTarget||l.toElement,E=g,le=le?Ta(le):null,le!==null&&(Je=D(le),be=le.tag,le!==Je||be!==5&&be!==27&&be!==6)&&(le=null)):(E=null,le=g),E!==le)){if(be=Nr,U="onMouseLeave",m="onMouseEnter",x="mouse",(e==="pointerout"||e==="pointerover")&&(be=wr,U="onPointerLeave",m="onPointerEnter",x="pointer"),Je=E==null?v:hs(E),p=le==null?v:hs(le),v=new be(U,x+"leave",E,l,z),v.target=Je,v.relatedTarget=p,U=null,Ta(z)===g&&(be=new be(m,x+"enter",le,l,z),be.target=p,be.relatedTarget=Je,U=be),Je=U,E&&le)t:{for(be=nh,m=E,x=le,p=0,U=m;U;U=be(U))p++;U=0;for(var fe=x;fe;fe=be(fe))U++;for(;0<p-U;)m=be(m),p--;for(;0<U-p;)x=be(x),U--;for(;p--;){if(m===x||x!==null&&m===x.alternate){be=m;break t}m=be(m),x=be(x)}be=null}else be=null;E!==null&&m0(k,v,E,be,!1),le!==null&&Je!==null&&m0(k,Je,le,be,!0)}}e:{if(v=g?hs(g):window,E=v.nodeName&&v.nodeName.toLowerCase(),E==="select"||E==="input"&&v.type==="file")var Be=Dr;else if(Mr(v))if(Ur)Be=bx;else{Be=hx;var ne=xx}else E=v.nodeName,!E||E.toLowerCase()!=="input"||v.type!=="checkbox"&&v.type!=="radio"?g&&Oi(g.elementType)&&(Be=Dr):Be=mx;if(Be&&(Be=Be(e,g))){zr(k,Be,l,z);break e}ne&&ne(e,v,g),e==="focusout"&&g&&v.type==="number"&&g.memoizedProps.value!=null&&Ui(v,"number",v.value)}switch(ne=g?hs(g):window,e){case"focusin":(Mr(ne)||ne.contentEditable==="true")&&(ka=ne,Ki=g,Ss=null);break;case"focusout":Ss=Ki=ka=null;break;case"mousedown":Ji=!0;break;case"contextmenu":case"mouseup":case"dragend":Ji=!1,Gr(k,l,z);break;case"selectionchange":if(gx)break;case"keydown":case"keyup":Gr(k,l,z)}var Ae;if(Xi)e:{switch(e){case"compositionstart":var ke="onCompositionStart";break e;case"compositionend":ke="onCompositionEnd";break e;case"compositionupdate":ke="onCompositionUpdate";break e}ke=void 0}else Oa?Er(e,l)&&(ke="onCompositionEnd"):e==="keydown"&&l.keyCode===229&&(ke="onCompositionStart");ke&&(_r&&l.locale!=="ko"&&(Oa||ke!=="onCompositionStart"?ke==="onCompositionEnd"&&Oa&&(Ae=yr()):(Ol=z,Bi="value"in Ol?Ol.value:Ol.textContent,Oa=!0)),ne=ni(g,ke),0<ne.length&&(ke=new Sr(ke,e,null,l,z),k.push({event:ke,listeners:ne}),Ae?ke.data=Ae:(Ae=Ar(l),Ae!==null&&(ke.data=Ae)))),(Ae=ox?rx(e,l):ux(e,l))&&(ke=ni(g,"onBeforeInput"),0<ke.length&&(ne=new Sr("onBeforeInput","beforeinput",null,l,z),k.push({event:ne,listeners:ke}),ne.data=Ae)),th(k,e,g,l,z)}x0(k,t)})}function Ks(e,t,l){return{instance:e,listener:t,currentTarget:l}}function ni(e,t){for(var l=t+"Capture",a=[];e!==null;){var n=e,i=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||i===null||(n=ms(e,l),n!=null&&a.unshift(Ks(e,n,i)),n=ms(e,t),n!=null&&a.push(Ks(e,n,i))),e.tag===3)return a;e=e.return}return[]}function nh(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function m0(e,t,l,a,n){for(var i=t._reactName,c=[];l!==null&&l!==a;){var o=l,f=o.alternate,g=o.stateNode;if(o=o.tag,f!==null&&f===a)break;o!==5&&o!==26&&o!==27||g===null||(f=g,n?(g=ms(l,i),g!=null&&c.unshift(Ks(l,g,f))):n||(g=ms(l,i),g!=null&&c.push(Ks(l,g,f)))),l=l.return}c.length!==0&&e.push({event:t,listeners:c})}var ih=/\r\n?/g,ch=/\u0000|\uFFFD/g;function b0(e){return(typeof e=="string"?e:""+e).replace(ih,`
`).replace(ch,"")}function p0(e,t){return t=b0(t),b0(e)===t}function Ke(e,t,l,a,n,i){switch(l){case"children":typeof a=="string"?t==="body"||t==="textarea"&&a===""||za(e,a):(typeof a=="number"||typeof a=="bigint")&&t!=="body"&&za(e,""+a);break;case"className":rn(e,"class",a);break;case"tabIndex":rn(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":rn(e,l,a);break;case"style":pr(e,a,i);break;case"data":if(t!=="object"){rn(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||l!=="href")){e.removeAttribute(l);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(l);break}a=dn(""+a),e.setAttribute(l,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(l,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(l==="formAction"?(t!=="input"&&Ke(e,t,"name",n.name,n,null),Ke(e,t,"formEncType",n.formEncType,n,null),Ke(e,t,"formMethod",n.formMethod,n,null),Ke(e,t,"formTarget",n.formTarget,n,null)):(Ke(e,t,"encType",n.encType,n,null),Ke(e,t,"method",n.method,n,null),Ke(e,t,"target",n.target,n,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(l);break}a=dn(""+a),e.setAttribute(l,a);break;case"onClick":a!=null&&(e.onclick=hl);break;case"onScroll":a!=null&&Ue("scroll",e);break;case"onScrollEnd":a!=null&&Ue("scrollend",e);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(u(61));if(l=a.__html,l!=null){if(n.children!=null)throw Error(u(60));e.innerHTML=l}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}l=dn(""+a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",l);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(l,""+a):e.removeAttribute(l);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(l,""):e.removeAttribute(l);break;case"capture":case"download":a===!0?e.setAttribute(l,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(l,a):e.removeAttribute(l);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(l,a):e.removeAttribute(l);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(l):e.setAttribute(l,a);break;case"popover":Ue("beforetoggle",e),Ue("toggle",e),on(e,"popover",a);break;case"xlinkActuate":xl(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":xl(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":xl(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":xl(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":xl(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":xl(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":xl(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":xl(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":xl(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":on(e,"is",a);break;case"innerText":case"textContent":break;default:(!(2<l.length)||l[0]!=="o"&&l[0]!=="O"||l[1]!=="n"&&l[1]!=="N")&&(l=kf.get(l)||l,on(e,l,a))}}function jo(e,t,l,a,n,i){switch(l){case"style":pr(e,a,i);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(u(61));if(l=a.__html,l!=null){if(n.children!=null)throw Error(u(60));e.innerHTML=l}}break;case"children":typeof a=="string"?za(e,a):(typeof a=="number"||typeof a=="bigint")&&za(e,""+a);break;case"onScroll":a!=null&&Ue("scroll",e);break;case"onScrollEnd":a!=null&&Ue("scrollend",e);break;case"onClick":a!=null&&(e.onclick=hl);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!or.hasOwnProperty(l))e:{if(l[0]==="o"&&l[1]==="n"&&(n=l.endsWith("Capture"),t=l.slice(2,n?l.length-7:void 0),i=e[Dt]||null,i=i!=null?i[l]:null,typeof i=="function"&&e.removeEventListener(t,i,n),typeof a=="function")){typeof i!="function"&&i!==null&&(l in e?e[l]=null:e.hasAttribute(l)&&e.removeAttribute(l)),e.addEventListener(t,a,n);break e}l in e?e[l]=a:a===!0?e.setAttribute(l,""):on(e,l,a)}}}function jt(e,t,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ue("error",e),Ue("load",e);var a=!1,n=!1,i;for(i in l)if(l.hasOwnProperty(i)){var c=l[i];if(c!=null)switch(i){case"src":a=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:Ke(e,t,i,c,l,null)}}n&&Ke(e,t,"srcSet",l.srcSet,l,null),a&&Ke(e,t,"src",l.src,l,null);return;case"input":Ue("invalid",e);var o=i=c=n=null,f=null,g=null;for(a in l)if(l.hasOwnProperty(a)){var z=l[a];if(z!=null)switch(a){case"name":n=z;break;case"type":c=z;break;case"checked":f=z;break;case"defaultChecked":g=z;break;case"value":i=z;break;case"defaultValue":o=z;break;case"children":case"dangerouslySetInnerHTML":if(z!=null)throw Error(u(137,t));break;default:Ke(e,t,a,z,l,null)}}xr(e,i,o,f,g,c,n,!1);return;case"select":Ue("invalid",e),a=c=i=null;for(n in l)if(l.hasOwnProperty(n)&&(o=l[n],o!=null))switch(n){case"value":i=o;break;case"defaultValue":c=o;break;case"multiple":a=o;default:Ke(e,t,n,o,l,null)}t=i,l=c,e.multiple=!!a,t!=null?Ma(e,!!a,t,!1):l!=null&&Ma(e,!!a,l,!0);return;case"textarea":Ue("invalid",e),i=n=a=null;for(c in l)if(l.hasOwnProperty(c)&&(o=l[c],o!=null))switch(c){case"value":a=o;break;case"defaultValue":n=o;break;case"children":i=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(u(91));break;default:Ke(e,t,c,o,l,null)}mr(e,a,n,i);return;case"option":for(f in l)if(l.hasOwnProperty(f)&&(a=l[f],a!=null))switch(f){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Ke(e,t,f,a,l,null)}return;case"dialog":Ue("beforetoggle",e),Ue("toggle",e),Ue("cancel",e),Ue("close",e);break;case"iframe":case"object":Ue("load",e);break;case"video":case"audio":for(a=0;a<$s.length;a++)Ue($s[a],e);break;case"image":Ue("error",e),Ue("load",e);break;case"details":Ue("toggle",e);break;case"embed":case"source":case"link":Ue("error",e),Ue("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(g in l)if(l.hasOwnProperty(g)&&(a=l[g],a!=null))switch(g){case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:Ke(e,t,g,a,l,null)}return;default:if(Oi(t)){for(z in l)l.hasOwnProperty(z)&&(a=l[z],a!==void 0&&jo(e,t,z,a,l,void 0));return}}for(o in l)l.hasOwnProperty(o)&&(a=l[o],a!=null&&Ke(e,t,o,a,l,null))}function oh(e,t,l,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,i=null,c=null,o=null,f=null,g=null,z=null;for(E in l){var k=l[E];if(l.hasOwnProperty(E)&&k!=null)switch(E){case"checked":break;case"value":break;case"defaultValue":f=k;default:a.hasOwnProperty(E)||Ke(e,t,E,null,a,k)}}for(var v in a){var E=a[v];if(k=l[v],a.hasOwnProperty(v)&&(E!=null||k!=null))switch(v){case"type":i=E;break;case"name":n=E;break;case"checked":g=E;break;case"defaultChecked":z=E;break;case"value":c=E;break;case"defaultValue":o=E;break;case"children":case"dangerouslySetInnerHTML":if(E!=null)throw Error(u(137,t));break;default:E!==k&&Ke(e,t,v,E,a,k)}}Di(e,c,o,f,g,z,i,n);return;case"select":E=c=o=v=null;for(i in l)if(f=l[i],l.hasOwnProperty(i)&&f!=null)switch(i){case"value":break;case"multiple":E=f;default:a.hasOwnProperty(i)||Ke(e,t,i,null,a,f)}for(n in a)if(i=a[n],f=l[n],a.hasOwnProperty(n)&&(i!=null||f!=null))switch(n){case"value":v=i;break;case"defaultValue":o=i;break;case"multiple":c=i;default:i!==f&&Ke(e,t,n,i,a,f)}t=o,l=c,a=E,v!=null?Ma(e,!!l,v,!1):!!a!=!!l&&(t!=null?Ma(e,!!l,t,!0):Ma(e,!!l,l?[]:"",!1));return;case"textarea":E=v=null;for(o in l)if(n=l[o],l.hasOwnProperty(o)&&n!=null&&!a.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Ke(e,t,o,null,a,n)}for(c in a)if(n=a[c],i=l[c],a.hasOwnProperty(c)&&(n!=null||i!=null))switch(c){case"value":v=n;break;case"defaultValue":E=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(u(91));break;default:n!==i&&Ke(e,t,c,n,a,i)}hr(e,v,E);return;case"option":for(var le in l)if(v=l[le],l.hasOwnProperty(le)&&v!=null&&!a.hasOwnProperty(le))switch(le){case"selected":e.selected=!1;break;default:Ke(e,t,le,null,a,v)}for(f in a)if(v=a[f],E=l[f],a.hasOwnProperty(f)&&v!==E&&(v!=null||E!=null))switch(f){case"selected":e.selected=v&&typeof v!="function"&&typeof v!="symbol";break;default:Ke(e,t,f,v,a,E)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var be in l)v=l[be],l.hasOwnProperty(be)&&v!=null&&!a.hasOwnProperty(be)&&Ke(e,t,be,null,a,v);for(g in a)if(v=a[g],E=l[g],a.hasOwnProperty(g)&&v!==E&&(v!=null||E!=null))switch(g){case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(u(137,t));break;default:Ke(e,t,g,v,a,E)}return;default:if(Oi(t)){for(var Je in l)v=l[Je],l.hasOwnProperty(Je)&&v!==void 0&&!a.hasOwnProperty(Je)&&jo(e,t,Je,void 0,a,v);for(z in a)v=a[z],E=l[z],!a.hasOwnProperty(z)||v===E||v===void 0&&E===void 0||jo(e,t,z,v,a,E);return}}for(var m in l)v=l[m],l.hasOwnProperty(m)&&v!=null&&!a.hasOwnProperty(m)&&Ke(e,t,m,null,a,v);for(k in a)v=a[k],E=l[k],!a.hasOwnProperty(k)||v===E||v==null&&E==null||Ke(e,t,k,v,a,E)}function g0(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function rh(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,l=performance.getEntriesByType("resource"),a=0;a<l.length;a++){var n=l[a],i=n.transferSize,c=n.initiatorType,o=n.duration;if(i&&o&&g0(c)){for(c=0,o=n.responseEnd,a+=1;a<l.length;a++){var f=l[a],g=f.startTime;if(g>o)break;var z=f.transferSize,k=f.initiatorType;z&&g0(k)&&(f=f.responseEnd,c+=z*(f<o?1:(o-g)/(f-g)))}if(--a,t+=8*(i+c)/(n.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var No=null,So=null;function ii(e){return e.nodeType===9?e:e.ownerDocument}function v0(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function y0(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function wo(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var _o=null;function uh(){var e=window.event;return e&&e.type==="popstate"?e===_o?!1:(_o=e,!0):(_o=null,!1)}var j0=typeof setTimeout=="function"?setTimeout:void 0,dh=typeof clearTimeout=="function"?clearTimeout:void 0,N0=typeof Promise=="function"?Promise:void 0,fh=typeof queueMicrotask=="function"?queueMicrotask:typeof N0<"u"?function(e){return N0.resolve(null).then(e).catch(xh)}:j0;function xh(e){setTimeout(function(){throw e})}function Fl(e){return e==="head"}function S0(e,t){var l=t,a=0;do{var n=l.nextSibling;if(e.removeChild(l),n&&n.nodeType===8)if(l=n.data,l==="/$"||l==="/&"){if(a===0){e.removeChild(n),os(t);return}a--}else if(l==="$"||l==="$?"||l==="$~"||l==="$!"||l==="&")a++;else if(l==="html")Js(e.ownerDocument.documentElement);else if(l==="head"){l=e.ownerDocument.head,Js(l);for(var i=l.firstChild;i;){var c=i.nextSibling,o=i.nodeName;i[xs]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&i.rel.toLowerCase()==="stylesheet"||l.removeChild(i),i=c}}else l==="body"&&Js(e.ownerDocument.body);l=n}while(l);os(t)}function w0(e,t){var l=e;e=0;do{var a=l.nextSibling;if(l.nodeType===1?t?(l._stashedDisplay=l.style.display,l.style.display="none"):(l.style.display=l._stashedDisplay||"",l.getAttribute("style")===""&&l.removeAttribute("style")):l.nodeType===3&&(t?(l._stashedText=l.nodeValue,l.nodeValue=""):l.nodeValue=l._stashedText||""),a&&a.nodeType===8)if(l=a.data,l==="/$"){if(e===0)break;e--}else l!=="$"&&l!=="$?"&&l!=="$~"&&l!=="$!"||e++;l=a}while(l)}function To(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var l=t;switch(t=t.nextSibling,l.nodeName){case"HTML":case"HEAD":case"BODY":To(l),Mi(l);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(l.rel.toLowerCase()==="stylesheet")continue}e.removeChild(l)}}function hh(e,t,l,a){for(;e.nodeType===1;){var n=l;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[xs])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==n.rel||e.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||e.getAttribute("title")!==(n.title==null?null:n.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(n.src==null?null:n.src)||e.getAttribute("type")!==(n.type==null?null:n.type)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=n.name==null?null:""+n.name;if(n.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=tl(e.nextSibling),e===null)break}return null}function mh(e,t,l){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!l||(e=tl(e.nextSibling),e===null))return null;return e}function _0(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=tl(e.nextSibling),e===null))return null;return e}function Co(e){return e.data==="$?"||e.data==="$~"}function Eo(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function bh(e,t){var l=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||l.readyState!=="loading")t();else{var a=function(){t(),l.removeEventListener("DOMContentLoaded",a)};l.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function tl(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Ao=null;function T0(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var l=e.data;if(l==="/$"||l==="/&"){if(t===0)return tl(e.nextSibling);t--}else l!=="$"&&l!=="$!"&&l!=="$?"&&l!=="$~"&&l!=="&"||t++}e=e.nextSibling}return null}function C0(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var l=e.data;if(l==="$"||l==="$!"||l==="$?"||l==="$~"||l==="&"){if(t===0)return e;t--}else l!=="/$"&&l!=="/&"||t++}e=e.previousSibling}return null}function E0(e,t,l){switch(t=ii(l),e){case"html":if(e=t.documentElement,!e)throw Error(u(452));return e;case"head":if(e=t.head,!e)throw Error(u(453));return e;case"body":if(e=t.body,!e)throw Error(u(454));return e;default:throw Error(u(451))}}function Js(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Mi(e)}var ll=new Map,A0=new Set;function ci(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Ml=y.d;y.d={f:ph,r:gh,D:vh,C:yh,L:jh,m:Nh,X:wh,S:Sh,M:_h};function ph(){var e=Ml.f(),t=In();return e||t}function gh(e){var t=Ca(e);t!==null&&t.tag===5&&t.type==="form"?Vu(t):Ml.r(e)}var ns=typeof document>"u"?null:document;function M0(e,t,l){var a=ns;if(a&&typeof t=="string"&&t){var n=Kt(t);n='link[rel="'+e+'"][href="'+n+'"]',typeof l=="string"&&(n+='[crossorigin="'+l+'"]'),A0.has(n)||(A0.add(n),e={rel:e,crossOrigin:l,href:t},a.querySelector(n)===null&&(t=a.createElement("link"),jt(t,"link",e),ht(t),a.head.appendChild(t)))}}function vh(e){Ml.D(e),M0("dns-prefetch",e,null)}function yh(e,t){Ml.C(e,t),M0("preconnect",e,t)}function jh(e,t,l){Ml.L(e,t,l);var a=ns;if(a&&e&&t){var n='link[rel="preload"][as="'+Kt(t)+'"]';t==="image"&&l&&l.imageSrcSet?(n+='[imagesrcset="'+Kt(l.imageSrcSet)+'"]',typeof l.imageSizes=="string"&&(n+='[imagesizes="'+Kt(l.imageSizes)+'"]')):n+='[href="'+Kt(e)+'"]';var i=n;switch(t){case"style":i=is(e);break;case"script":i=cs(e)}ll.has(i)||(e=S({rel:"preload",href:t==="image"&&l&&l.imageSrcSet?void 0:e,as:t},l),ll.set(i,e),a.querySelector(n)!==null||t==="style"&&a.querySelector(Ws(i))||t==="script"&&a.querySelector(Fs(i))||(t=a.createElement("link"),jt(t,"link",e),ht(t),a.head.appendChild(t)))}}function Nh(e,t){Ml.m(e,t);var l=ns;if(l&&e){var a=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+Kt(a)+'"][href="'+Kt(e)+'"]',i=n;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=cs(e)}if(!ll.has(i)&&(e=S({rel:"modulepreload",href:e},t),ll.set(i,e),l.querySelector(n)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(l.querySelector(Fs(i)))return}a=l.createElement("link"),jt(a,"link",e),ht(a),l.head.appendChild(a)}}}function Sh(e,t,l){Ml.S(e,t,l);var a=ns;if(a&&e){var n=Ea(a).hoistableStyles,i=is(e);t=t||"default";var c=n.get(i);if(!c){var o={loading:0,preload:null};if(c=a.querySelector(Ws(i)))o.loading=5;else{e=S({rel:"stylesheet",href:e,"data-precedence":t},l),(l=ll.get(i))&&Mo(e,l);var f=c=a.createElement("link");ht(f),jt(f,"link",e),f._p=new Promise(function(g,z){f.onload=g,f.onerror=z}),f.addEventListener("load",function(){o.loading|=1}),f.addEventListener("error",function(){o.loading|=2}),o.loading|=4,oi(c,t,a)}c={type:"stylesheet",instance:c,count:1,state:o},n.set(i,c)}}}function wh(e,t){Ml.X(e,t);var l=ns;if(l&&e){var a=Ea(l).hoistableScripts,n=cs(e),i=a.get(n);i||(i=l.querySelector(Fs(n)),i||(e=S({src:e,async:!0},t),(t=ll.get(n))&&zo(e,t),i=l.createElement("script"),ht(i),jt(i,"link",e),l.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(n,i))}}function _h(e,t){Ml.M(e,t);var l=ns;if(l&&e){var a=Ea(l).hoistableScripts,n=cs(e),i=a.get(n);i||(i=l.querySelector(Fs(n)),i||(e=S({src:e,async:!0,type:"module"},t),(t=ll.get(n))&&zo(e,t),i=l.createElement("script"),ht(i),jt(i,"link",e),l.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(n,i))}}function z0(e,t,l,a){var n=(n=he.current)?ci(n):null;if(!n)throw Error(u(446));switch(e){case"meta":case"title":return null;case"style":return typeof l.precedence=="string"&&typeof l.href=="string"?(t=is(l.href),l=Ea(n).hoistableStyles,a=l.get(t),a||(a={type:"style",instance:null,count:0,state:null},l.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(l.rel==="stylesheet"&&typeof l.href=="string"&&typeof l.precedence=="string"){e=is(l.href);var i=Ea(n).hoistableStyles,c=i.get(e);if(c||(n=n.ownerDocument||n,c={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,c),(i=n.querySelector(Ws(e)))&&!i._p&&(c.instance=i,c.state.loading=5),ll.has(e)||(l={rel:"preload",as:"style",href:l.href,crossOrigin:l.crossOrigin,integrity:l.integrity,media:l.media,hrefLang:l.hrefLang,referrerPolicy:l.referrerPolicy},ll.set(e,l),i||Th(n,e,l,c.state))),t&&a===null)throw Error(u(528,""));return c}if(t&&a!==null)throw Error(u(529,""));return null;case"script":return t=l.async,l=l.src,typeof l=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=cs(l),l=Ea(n).hoistableScripts,a=l.get(t),a||(a={type:"script",instance:null,count:0,state:null},l.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(u(444,e))}}function is(e){return'href="'+Kt(e)+'"'}function Ws(e){return'link[rel="stylesheet"]['+e+"]"}function D0(e){return S({},e,{"data-precedence":e.precedence,precedence:null})}function Th(e,t,l,a){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?a.loading=1:(t=e.createElement("link"),a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2}),jt(t,"link",l),ht(t),e.head.appendChild(t))}function cs(e){return'[src="'+Kt(e)+'"]'}function Fs(e){return"script[async]"+e}function U0(e,t,l){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+Kt(l.href)+'"]');if(a)return t.instance=a,ht(a),a;var n=S({},l,{"data-href":l.href,"data-precedence":l.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),ht(a),jt(a,"style",n),oi(a,l.precedence,e),t.instance=a;case"stylesheet":n=is(l.href);var i=e.querySelector(Ws(n));if(i)return t.state.loading|=4,t.instance=i,ht(i),i;a=D0(l),(n=ll.get(n))&&Mo(a,n),i=(e.ownerDocument||e).createElement("link"),ht(i);var c=i;return c._p=new Promise(function(o,f){c.onload=o,c.onerror=f}),jt(i,"link",a),t.state.loading|=4,oi(i,l.precedence,e),t.instance=i;case"script":return i=cs(l.src),(n=e.querySelector(Fs(i)))?(t.instance=n,ht(n),n):(a=l,(n=ll.get(i))&&(a=S({},l),zo(a,n)),e=e.ownerDocument||e,n=e.createElement("script"),ht(n),jt(n,"link",a),e.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(u(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,oi(a,l.precedence,e));return t.instance}function oi(e,t,l){for(var a=l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=a.length?a[a.length-1]:null,i=n,c=0;c<a.length;c++){var o=a[c];if(o.dataset.precedence===t)i=o;else if(i!==n)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=l.nodeType===9?l.head:l,t.insertBefore(e,t.firstChild))}function Mo(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function zo(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var ri=null;function O0(e,t,l){if(ri===null){var a=new Map,n=ri=new Map;n.set(l,a)}else n=ri,a=n.get(l),a||(a=new Map,n.set(l,a));if(a.has(e))return a;for(a.set(e,null),l=l.getElementsByTagName(e),n=0;n<l.length;n++){var i=l[n];if(!(i[xs]||i[pt]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var c=i.getAttribute(t)||"";c=e+c;var o=a.get(c);o?o.push(i):a.set(c,[i])}}return a}function k0(e,t,l){e=e.ownerDocument||e,e.head.insertBefore(l,t==="title"?e.querySelector("head > title"):null)}function Ch(e,t,l){if(l===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function L0(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Eh(e,t,l,a){if(l.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(l.state.loading&4)===0){if(l.instance===null){var n=is(a.href),i=t.querySelector(Ws(n));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=ui.bind(e),t.then(e,e)),l.state.loading|=4,l.instance=i,ht(i);return}i=t.ownerDocument||t,a=D0(a),(n=ll.get(n))&&Mo(a,n),i=i.createElement("link"),ht(i);var c=i;c._p=new Promise(function(o,f){c.onload=o,c.onerror=f}),jt(i,"link",a),l.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(l,t),(t=l.state.preload)&&(l.state.loading&3)===0&&(e.count++,l=ui.bind(e),t.addEventListener("load",l),t.addEventListener("error",l))}}var Do=0;function Ah(e,t){return e.stylesheets&&e.count===0&&fi(e,e.stylesheets),0<e.count||0<e.imgCount?function(l){var a=setTimeout(function(){if(e.stylesheets&&fi(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&Do===0&&(Do=62500*rh());var n=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&fi(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>Do?50:800)+t);return e.unsuspend=l,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(n)}}:null}function ui(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)fi(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var di=null;function fi(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,di=new Map,t.forEach(Mh,e),di=null,ui.call(e))}function Mh(e,t){if(!(t.state.loading&4)){var l=di.get(e);if(l)var a=l.get(null);else{l=new Map,di.set(e,l);for(var n=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<n.length;i++){var c=n[i];(c.nodeName==="LINK"||c.getAttribute("media")!=="not all")&&(l.set(c.dataset.precedence,c),a=c)}a&&l.set(null,a)}n=t.instance,c=n.getAttribute("data-precedence"),i=l.get(c)||a,i===a&&l.set(null,n),l.set(c,n),this.count++,a=ui.bind(this),n.addEventListener("load",a),n.addEventListener("error",a),i?i.parentNode.insertBefore(n,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(n,e.firstChild)),t.state.loading|=4}}var Is={$$typeof:B,Provider:null,Consumer:null,_currentValue:K,_currentValue2:K,_threadCount:0};function zh(e,t,l,a,n,i,c,o,f){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ti(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ti(0),this.hiddenUpdates=Ti(null),this.identifierPrefix=a,this.onUncaughtError=n,this.onCaughtError=i,this.onRecoverableError=c,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=f,this.incompleteTransitions=new Map}function R0(e,t,l,a,n,i,c,o,f,g,z,k){return e=new zh(e,t,l,c,f,g,z,k,o),t=1,i===!0&&(t|=24),i=qt(3,null,null,t),e.current=i,i.stateNode=e,t=uc(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:a,isDehydrated:l,cache:t},hc(i),e}function H0(e){return e?(e=Ha,e):Ha}function B0(e,t,l,a,n,i){n=H0(n),a.context===null?a.context=n:a.pendingContext=n,a=ql(t),a.payload={element:l},i=i===void 0?null:i,i!==null&&(a.callback=i),l=Gl(e,a,t),l!==null&&(Ht(l,e,t),Ms(l,e,t))}function q0(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var l=e.retryLane;e.retryLane=l!==0&&l<t?l:t}}function Uo(e,t){q0(e,t),(e=e.alternate)&&q0(e,t)}function G0(e){if(e.tag===13||e.tag===31){var t=ra(e,67108864);t!==null&&Ht(t,e,67108864),Uo(e,67108864)}}function Y0(e){if(e.tag===13||e.tag===31){var t=Zt();t=Ci(t);var l=ra(e,t);l!==null&&Ht(l,e,t),Uo(e,t)}}var xi=!0;function Dh(e,t,l,a){var n=A.T;A.T=null;var i=y.p;try{y.p=2,Oo(e,t,l,a)}finally{y.p=i,A.T=n}}function Uh(e,t,l,a){var n=A.T;A.T=null;var i=y.p;try{y.p=8,Oo(e,t,l,a)}finally{y.p=i,A.T=n}}function Oo(e,t,l,a){if(xi){var n=ko(a);if(n===null)yo(e,t,a,hi,l),X0(e,a);else if(kh(n,e,t,l,a))a.stopPropagation();else if(X0(e,a),t&4&&-1<Oh.indexOf(e)){for(;n!==null;){var i=Ca(n);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var c=sa(i.pendingLanes);if(c!==0){var o=i;for(o.pendingLanes|=2,o.entangledLanes|=2;c;){var f=1<<31-wt(c);o.entanglements[1]|=f,c&=~f}fl(i),(Ye&6)===0&&(Wn=h()+500,Vs(0))}}break;case 31:case 13:o=ra(i,2),o!==null&&Ht(o,i,2),In(),Uo(i,2)}if(i=ko(a),i===null&&yo(e,t,a,hi,l),i===n)break;n=i}n!==null&&a.stopPropagation()}else yo(e,t,a,null,l)}}function ko(e){return e=Li(e),Lo(e)}var hi=null;function Lo(e){if(hi=null,e=Ta(e),e!==null){var t=D(e);if(t===null)e=null;else{var l=t.tag;if(l===13){if(e=Q(t),e!==null)return e;e=null}else if(l===31){if(e=H(t),e!==null)return e;e=null}else if(l===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return hi=e,null}function Q0(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(q()){case ee:return 2;case ue:return 8;case oe:case ge:return 32;case et:return 268435456;default:return 32}default:return 32}}var Ro=!1,Il=null,Pl=null,ea=null,Ps=new Map,en=new Map,ta=[],Oh="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function X0(e,t){switch(e){case"focusin":case"focusout":Il=null;break;case"dragenter":case"dragleave":Pl=null;break;case"mouseover":case"mouseout":ea=null;break;case"pointerover":case"pointerout":Ps.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":en.delete(t.pointerId)}}function tn(e,t,l,a,n,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:l,eventSystemFlags:a,nativeEvent:i,targetContainers:[n]},t!==null&&(t=Ca(t),t!==null&&G0(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),e)}function kh(e,t,l,a,n){switch(t){case"focusin":return Il=tn(Il,e,t,l,a,n),!0;case"dragenter":return Pl=tn(Pl,e,t,l,a,n),!0;case"mouseover":return ea=tn(ea,e,t,l,a,n),!0;case"pointerover":var i=n.pointerId;return Ps.set(i,tn(Ps.get(i)||null,e,t,l,a,n)),!0;case"gotpointercapture":return i=n.pointerId,en.set(i,tn(en.get(i)||null,e,t,l,a,n)),!0}return!1}function Z0(e){var t=Ta(e.target);if(t!==null){var l=D(t);if(l!==null){if(t=l.tag,t===13){if(t=Q(l),t!==null){e.blockedOn=t,nr(e.priority,function(){Y0(l)});return}}else if(t===31){if(t=H(l),t!==null){e.blockedOn=t,nr(e.priority,function(){Y0(l)});return}}else if(t===3&&l.stateNode.current.memoizedState.isDehydrated){e.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}e.blockedOn=null}function mi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var l=ko(e.nativeEvent);if(l===null){l=e.nativeEvent;var a=new l.constructor(l.type,l);ki=a,l.target.dispatchEvent(a),ki=null}else return t=Ca(l),t!==null&&G0(t),e.blockedOn=l,!1;t.shift()}return!0}function V0(e,t,l){mi(e)&&l.delete(t)}function Lh(){Ro=!1,Il!==null&&mi(Il)&&(Il=null),Pl!==null&&mi(Pl)&&(Pl=null),ea!==null&&mi(ea)&&(ea=null),Ps.forEach(V0),en.forEach(V0)}function bi(e,t){e.blockedOn===t&&(e.blockedOn=null,Ro||(Ro=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,Lh)))}var pi=null;function $0(e){pi!==e&&(pi=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){pi===e&&(pi=null);for(var t=0;t<e.length;t+=3){var l=e[t],a=e[t+1],n=e[t+2];if(typeof a!="function"){if(Lo(a||l)===null)continue;break}var i=Ca(l);i!==null&&(e.splice(t,3),t-=3,Oc(i,{pending:!0,data:n,method:l.method,action:a},a,n))}}))}function os(e){function t(f){return bi(f,e)}Il!==null&&bi(Il,e),Pl!==null&&bi(Pl,e),ea!==null&&bi(ea,e),Ps.forEach(t),en.forEach(t);for(var l=0;l<ta.length;l++){var a=ta[l];a.blockedOn===e&&(a.blockedOn=null)}for(;0<ta.length&&(l=ta[0],l.blockedOn===null);)Z0(l),l.blockedOn===null&&ta.shift();if(l=(e.ownerDocument||e).$$reactFormReplay,l!=null)for(a=0;a<l.length;a+=3){var n=l[a],i=l[a+1],c=n[Dt]||null;if(typeof i=="function")c||$0(l);else if(c){var o=null;if(i&&i.hasAttribute("formAction")){if(n=i,c=i[Dt]||null)o=c.formAction;else if(Lo(n)!==null)continue}else o=c.action;typeof o=="function"?l[a+1]=o:(l.splice(a,3),a-=3),$0(l)}}}function K0(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(c){return n=c})},focusReset:"manual",scroll:"manual"})}function t(){n!==null&&(n(),n=null),a||setTimeout(l,20)}function l(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,n=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(l,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),n!==null&&(n(),n=null)}}}function Ho(e){this._internalRoot=e}gi.prototype.render=Ho.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(u(409));var l=t.current,a=Zt();B0(l,a,e,t,null,null)},gi.prototype.unmount=Ho.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;B0(e.current,2,null,e,null,null),In(),t[_a]=null}};function gi(e){this._internalRoot=e}gi.prototype.unstable_scheduleHydration=function(e){if(e){var t=sr();e={blockedOn:null,target:e,priority:t};for(var l=0;l<ta.length&&t!==0&&t<ta[l].priority;l++);ta.splice(l,0,e),l===0&&Z0(e)}};var J0=T.version;if(J0!=="19.2.8")throw Error(u(527,J0,"19.2.8"));y.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=b(t),e=e!==null?X(e):null,e=e===null?null:e.stateNode,e};var Rh={bundleType:0,version:"19.2.8",rendererPackageName:"react-dom",currentDispatcherRef:A,reconcilerVersion:"19.2.8"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var vi=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!vi.isDisabled&&vi.supportsFiber)try{Dl=vi.inject(Rh),St=vi}catch{}}return an.createRoot=function(e,t){if(!N(e))throw Error(u(299));var l=!1,a="",n=ld,i=ad,c=sd;return t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=R0(e,1,!1,null,null,l,a,null,n,i,c,K0),e[_a]=t.current,vo(e),new Ho(t)},an.hydrateRoot=function(e,t,l){if(!N(e))throw Error(u(299));var a=!1,n="",i=ld,c=ad,o=sd,f=null;return l!=null&&(l.unstable_strictMode===!0&&(a=!0),l.identifierPrefix!==void 0&&(n=l.identifierPrefix),l.onUncaughtError!==void 0&&(i=l.onUncaughtError),l.onCaughtError!==void 0&&(c=l.onCaughtError),l.onRecoverableError!==void 0&&(o=l.onRecoverableError),l.formState!==void 0&&(f=l.formState)),t=R0(e,1,!0,t,l??null,a,n,f,i,c,o,K0),t.context=H0(null),l=t.current,a=Zt(),a=Ci(a),n=ql(a),n.callback=null,Gl(l,n,a),l=a,t.current.lanes=l,fs(t,l),fl(t),e[_a]=t.current,vo(e),new gi(t)},an.version="19.2.8",an}var nf;function $h(){if(nf)return Go.exports;nf=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(T){console.error(T)}}return r(),Go.exports=Vh(),Go.exports}var Kh=$h();const al={0:"周日",1:"周一",2:"周二",3:"周三",4:"周四",5:"周五",6:"周六"};function Jh(r){const T=r.length;return T===1?"1x_week":T===2?"2x_week":T>=3?"3x_week":"custom"}function xf(r,T,j=1,u=1,N){var b;const D=[];if(N&&N.units&&N.units.length>0){const X=[];N.units.forEach(V=>{V.lessons.forEach(ie=>{X.push({unit:V.unitNumber,lessonInUnit:ie.lessonInUnit,code:ie.code,topic:ie.topic,objective:ie.objective})})});const S=X.findIndex(V=>V.unit===j&&V.lessonInUnit===u),Z=S>=0?X.slice(S):X;if(Z.length>=T)return Z.slice(0,T);D.push(...Z)}if(D.length===0&&r.customLessonSequence&&r.customLessonSequence.length>0){let X=[...r.customLessonSequence];const S=X.findIndex(Z=>Z.unit===j&&Z.lessonInUnit===u);return S>0&&(X=X.slice(S)),X.slice(0,T)}let Q=D.length>0?D[D.length-1].unit:j,H=D.length>0?D[D.length-1].lessonInUnit+1:u;const R=((b=N==null?void 0:N.codeRule)==null?void 0:b.prefix)||"U";for(;D.length<T;){const X=r.hasReviewLesson&&H===r.lessonsPerUnit+1,S=r.hasTestLesson&&(r.hasReviewLesson?H===r.lessonsPerUnit+2:H===r.lessonsPerUnit+1);let Z=`${R}${Q}L${H}`,V=`Unit ${Q} Lesson ${H}`;X?(Z=`${R}${Q} Review`,V=`Unit ${Q} 单元复习与成果展示`):S&&(Z=`${R}${Q} Assessment`,V=`Unit ${Q} 单元综合测评`),D.push({unit:Q,lessonInUnit:H,code:Z,topic:V});const ie=r.lessonsPerUnit+(r.hasReviewLesson?1:0)+(r.hasTestLesson?1:0);H>=ie?(Q++,H=1):H++}return D}function Zo(r,T){for(const j of T)if(r>=j.startDate&&r<=j.endDate)return j;return null}function Sa(r){const T=r.getFullYear(),j=String(r.getMonth()+1).padStart(2,"0"),u=String(r.getDate()).padStart(2,"0");return`${T}-${j}-${u}`}function hf(r){const{level:T,teacher:j,classroom:u,slots:N,startDateStr:D,endDateStr:Q,scheduleMode:H=Q?"date_range":"total_lessons",totalLessons:R,startUnit:b=1,startLessonInUnit:X=1,holidays:S,skipHolidays:Z=!0,template:V}=r;if(!N||N.length===0)return[];const ie=[...N].sort((I,me)=>I.dayOfWeek-me.dayOfWeek),Y=H==="date_range"?Math.max(R,300):R,ae=xf(T,Y,b,X,V),J=[];let de=new Date(D),B=0,F=1;const ve=1500;let xe=0;for(;xe<ve;){const I=Sa(de);if(H==="date_range"&&Q){if(I>Q)break}else if(B>=R)break;xe++;const me=de.getDay(),O=ie.find(Me=>Me.dayOfWeek===me);if(O){const Me=Zo(I,S);if(!(Me&&Z)){const pe=ae[B]||{unit:Math.floor(B/8)+1,lessonInUnit:B%8+1,code:`L${B+1}`,topic:`Lesson ${B+1}`},ye=al[me],P=`${O.startTime}-${O.endTime}`;J.push({id:`ls_${I}_${B}`,lessonIndex:F,date:I,dayOfWeekStr:ye,timeSlot:P,unit:pe.unit,lessonInUnit:pe.lessonInUnit,lessonCode:pe.code,topic:pe.topic||`Lesson ${pe.code}`,teacher:j||"未指定教师",classroom:u||"标准教室",status:"scheduled",note:Me?`[节假日休课: ${Me.name}]`:""}),B++,F++}}de.setDate(de.getDate()+1)}return J}function Wh(r,T,j=1,u="休课/请假顺延",N=[],D=!0){if(T<1||T>r.lessons.length)return r;const Q=[...r.slots].sort((Y,ae)=>Y.dayOfWeek-ae.dayOfWeek);if(Q.length===0)return r;const H=T-1,R=r.lessons,b=R.map(Y=>({textbook:Y.textbook,unit:Y.unit,lessonInUnit:Y.lessonInUnit,lessonCode:Y.lessonCode,topic:Y.topic,note:Y.note,teacher:Y.teacher,classroom:Y.classroom})),X=[];for(let Y=0;Y<H;Y++)X.push({...R[Y]});const S=R[H].date;let Z=new Date(S);for(let Y=0;Y<j;Y++){const ae=Sa(Z),J=Z.getDay(),de=Q.find(B=>B.dayOfWeek===J)||Q[0];if(X.push({id:`ls_postponed_${Date.now()}_${Y}`,lessonIndex:X.length+1,date:ae,dayOfWeekStr:al[J]||R[H].dayOfWeekStr,timeSlot:R[H].timeSlot||`${de.startTime}-${de.endTime}`,unit:R[H].unit,lessonInUnit:R[H].lessonInUnit,lessonCode:"休课",topic:`休课/请假顺延 (${u})`,teacher:R[H].teacher,classroom:R[H].classroom,status:"cancelled",note:`[顺延休课: ${u}]`}),Y<j-1){let B=new Date(Z);B.setDate(B.getDate()+1);let F=0;for(;F<1e3;){F++;const ve=B.getDay(),xe=Sa(B);if(Q.find(me=>me.dayOfWeek===ve)&&!(Zo(xe,N)&&D)){Z=B;break}B.setDate(B.getDate()+1)}}}let V=new Date(S);V.setDate(V.getDate()+1);for(let Y=H;Y<b.length;Y++){const ae=b[Y];let J=0,de="",B="",F="";for(;J<1500;){J++;const ve=V.getDay(),xe=Sa(V),I=Q.find(me=>me.dayOfWeek===ve);if(I&&!(Zo(xe,N)&&D)){de=xe,B=al[ve],F=`${I.startTime}-${I.endTime}`,V.setDate(V.getDate()+1);break}V.setDate(V.getDate()+1)}X.push({id:`ls_${de}_${X.length}`,lessonIndex:X.length+1,date:de,dayOfWeekStr:B,timeSlot:F,textbook:ae.textbook,unit:ae.unit,lessonInUnit:ae.lessonInUnit,lessonCode:ae.lessonCode,topic:ae.topic,teacher:ae.teacher,classroom:ae.classroom,status:"scheduled",note:ae.note})}X.forEach((Y,ae)=>{Y.lessonIndex=ae+1});const ie=X[X.length-1].date;return{...r,totalLessons:X.length,endDate:ie,lessons:X,updatedAt:new Date().toISOString().split("T")[0]}}function Fh(r,T,j,u=1,N=1,D){if(T<1||T>r.lessons.length)return r;const Q=T-1,H=r.lessons.length-Q,R={name:j.name,unitsCount:j.unitsCount,lessonsPerUnit:j.lessonsPerUnit,hasReviewLesson:j.hasReviewLesson,hasTestLesson:j.hasTestLesson,defaultTotalLessons:j.defaultTotalLessons,description:j.description},b=xf(R,H,u,N,j),X=r.lessons.map((Z,V)=>{if(V<Q)return {...Z,textbook:Z.textbook||r.textbook||"未设教材"};const ie=b[V-Q];return ie?{...Z,textbook:j.textbook||j.name,unit:ie.unit,lessonInUnit:ie.lessonInUnit,lessonCode:ie.code,topic:ie.topic||`Unit ${ie.unit} Lesson ${ie.lessonInUnit}`,note:V===Q?`[教材升级切换: ${j.name}]`:Z.note}:Z});return{...r,lessons:X,updatedAt:new Date().toISOString().split("T")[0]}}function mf(r){const T=["课次编号","上课日期","星期","时间段","教材","单元","课程代码","教学主题与安排","授课老师","教室","状态","备注"],j=r.lessons.map(H=>[`第${H.lessonIndex}次`,H.date,H.dayOfWeekStr,H.timeSlot,H.textbook||r.textbook||"未设教材",`U${H.unit}`,H.lessonCode,`"${(H.topic||"").replace(/"/g,'""')}"`,H.teacher,H.classroom,H.status==="completed"?"已上课":H.status==="cancelled"?"停课":H.status==="makeup"?"补课":"未上",`"${(H.note||"").replace(/"/g,'""')}"`]),u=`\uFEFFBeavers Education 课程进度表 - ${r.className}
班级名称: ${r.className}, 当前教材: ${window.ClassTableTextbook.current(r).textbook}, 授课老师: ${r.teacher}, 频次: ${r.frequency==="1x_week"?"一周一次":r.frequency==="2x_week"?"一周两次":"多频/自定义"}
开课日期: ${r.startDate} 至 ${r.endDate}, 总课次: ${r.totalLessons}

`+[T.join(","),...j.map(H=>H.join(","))].join(`
`),N=new Blob([u],{type:"text/csv;charset=utf-8;"}),D=URL.createObjectURL(N),Q=document.createElement("a");Q.setAttribute("href",D),Q.setAttribute("download",`Beavers_Progress_${r.className.replace(/\s+/g,"_")}.csv`),document.body.appendChild(Q),Q.click(),document.body.removeChild(Q)}function bf(r){const T=r.lessons.filter(N=>N.status==="completed").length,j=r.lessons.find(N=>N.status==="scheduled");let u=`【Beavers Education 比伯斯教育 - 班级课程进度通知】
`;return u+=`------------------------------------
`,u+=`📌 班级名称：${r.className}
`,u+=`📚 ${window.ClassTableTextbook.current(r).upcoming?"即将使用":"当前教材"}：${window.ClassTableTextbook.current(r).textbook}
`,u+=`👩‍🏫 授课老师：${r.teacher}
`,u+=`⏰ 上课时段：${r.slots.map(N=>`${al[N.dayOfWeek]} ${N.startTime}-${N.endTime}`).join(" / ")}
`,u+=`📊 当前进度：已完成 ${T} / ${r.totalLessons} 课次
`,j&&(u+=`👉 下节课次：${j.date} (${j.dayOfWeekStr}) ${j.timeSlot}【${j.textbook || r.textbook || "未设教材"} · ${j.lessonCode}】
`,u+=`🎯 教学内容：${j.topic}
`),u+=`------------------------------------
`,u+="如有请假或补课需求，请提前与班主任联系。感谢支持！",u}function Ee(r,T,j,u,N,D,Q="U",H,R,b){const X=[];for(let S=1;S<=u;S++){let Z=`${T} - Lesson ${S}: `,V="";S===1?(Z+=`核心词汇与视觉卡片 (${H.slice(0,3).join(", ")})`,V=`能听懂并模仿发音重点词汇：${H.slice(0,3).join(" / ")}`):S===2?(Z+=`常用表达与情境句型 ("${R}")`,V=`能熟练在课堂情境中理解并运用句型：${R}`):S===3?(Z+=`自然拼读与发音律动 (${b})`,V=`感知字母与音素对应关系 (${b})，伴随肢体律动动作`):S===4?(Z+=`大风车绘本故事与互动操 (${T})`,V="理解绘本情节，能进行简单的角色表演与跟读"):S===5?(Z+="主题拓展与手工涂鸦 (Show & Tell)",V="动手完成主题大纲作品，进行简单小组展示"):(Z+="综合情境应用与词汇巩固",V="综合复习本单元核心表达与日常问答"),X.push({lessonInUnit:S,code:`${Q}${r}L${S}`,topic:Z,objective:V,isReview:!1,isTest:!1})}if(X.push({lessonInUnit:u+1,code:`${Q}${r} Review`,topic:`${T} - 单元综合复习与家长展示 (Showcase)`,objective:`复习 Unit ${r} 所有词汇与核心句型，进行阶段学习成果展示与游戏串讲`,isReview:!0,isTest:!1}),D){const S=u+2;X.push({lessonInUnit:S,code:`${Q}${r} Assessment`,topic:`${T} - 单元口语与听力阶段测评 (Check-up)`,objective:`1对1完成 Unit ${r} 听力与口语阶段成长测评，记录学情反馈`,isReview:!1,isTest:!0})}return{unitNumber:r,title:`Unit ${r}: ${T}`,theme:j,lessons:X}}const Ih={id:"tmpl_big_fun_1",name:"Big Fun 1 (幼儿英语启蒙)",category:"Big Fun 启蒙系列",targetAge:"3-4 岁",description:"培生 Big Fun 1 经典启蒙教材。聚焦兴趣引导、自然拼读感知与生活常用词汇，配有丰富的音乐律动与绘本表演。",unitsCount:8,lessonsPerUnit:4,hasReviewLesson:!0,hasTestLesson:!1,defaultTotalLessons:40,codeRule:{prefix:"U",lessonPattern:"U{unit}L{lesson}",reviewPattern:"U{unit} Review",testPattern:"U{unit} Assessment"},units:[Ee(1,"My School 快乐校园","校园设施、教具与问候",4,!0,!1,"U",["crayon","pencil","chair","book"],"Hello! What is your name?","Letter A /a/"),Ee(2,"My Family 温暖的家","家庭成员与爱的表达",4,!0,!1,"U",["mommy","daddy","brother","sister"],"This is my family!","Letter B /b/"),Ee(3,"My Body 小小身体","五官、身体部位与动作",4,!0,!1,"U",["eyes","ears","mouth","nose"],"Touch your nose! Clap your hands!","Letter C /c/"),Ee(4,"My Toys 玩具总动员","常见玩具与分享礼仪",4,!0,!1,"U",["ball","doll","car","bear"],"I have a red ball.","Letter D /d/"),Ee(5,"Food & Drinks 美食屋","日常食物与表达喜好",4,!0,!1,"U",["apple","banana","milk","cake"],"I like apples! Yummy!","Letter E /e/"),Ee(6,"Animals 动物王国","陆地与农场动物",4,!0,!1,"U",["dog","cat","rabbit","duck"],"Look! It is a big dog!","Letter F /f/"),Ee(7,"Clothes 我的穿搭","服装名称与日常穿衣",4,!0,!1,"U",["shirt","pants","shoes","hat"],"Put on your shoes.","Letter G /g/"),Ee(8,"Weather & Colors 奇妙天气","天气变化与多彩世界",4,!0,!1,"U",["sun","rain","red","blue"],"It is sunny today!","Letter H /h/")]},Ph={id:"tmpl_big_fun_2",name:"Big Fun 2 (幼小衔接英语)",category:"Big Fun 启蒙系列",targetAge:"4-5 岁",description:"Big Fun 2 进阶教材。拓展句型长度，强化 CVC 自然拼读发音与简单日常交流，适合中班及幼小衔接学员。",unitsCount:8,lessonsPerUnit:5,hasReviewLesson:!0,hasTestLesson:!1,defaultTotalLessons:48,codeRule:{prefix:"U",lessonPattern:"U{unit}L{lesson}",reviewPattern:"U{unit} Review",testPattern:"U{unit} Assessment"},units:[Ee(1,"Welcome to Class 班级大本营","班级规范与课堂指令",5,!0,!1,"U",["teacher","table","paper","glue"],"Stand up! Open your book.","Short vowel /a/"),Ee(2,"My House 幸福温馨家","房屋房间与家具表达",5,!0,!1,"U",["bedroom","kitchen","living room","sofa"],"Where is mommy? In the kitchen.","Short vowel /e/"),Ee(3,"Feelings & Emotions 情绪小达人","表达心情与同理心",5,!0,!1,"U",["happy","sad","angry","tired"],"How are you? I am happy!","Short vowel /i/"),Ee(4,"Numbers & Shapes 数字与形状","数字 1-10 与几何认知",5,!0,!1,"U",["circle","square","triangle","star"],"How many circles? Three circles!","Short vowel /o/"),Ee(5,"Community Helpers 社区职业","常见职业与社会认知",5,!0,!1,"U",["doctor","firefighter","police","teacher"],"What do you want to be?","Short vowel /u/"),Ee(6,"Transportation 交通工具","出行方式与安全常识",5,!0,!1,"U",["bus","train","plane","bike"],"Let us go by bus!","Consonant blend /st/"),Ee(7,"At the Park 公园大探险","户外游乐设施与活动",5,!0,!1,"U",["slide","swing","tree","flower"],"I am playing on the swing.","Consonant blend /cl/"),Ee(8,"Sea Animals 海洋世界","海洋生物与保护自然",5,!0,!1,"U",["fish","whale","turtle","shark"],"Look at the swimming turtle!","Review All Vowels")]},em={id:"tmpl_big_fun_3",name:"Big Fun 3 (幼小衔接高阶)",category:"Big Fun 启蒙系列",targetAge:"5-6 岁",description:"Big Fun 3 大班与幼小衔接高级教材。全英文情境互动，配有完整单元 Review 与 Assessment 测评流程。",unitsCount:8,lessonsPerUnit:5,hasReviewLesson:!0,hasTestLesson:!0,defaultTotalLessons:56,codeRule:{prefix:"U",lessonPattern:"U{unit}L{lesson}",reviewPattern:"U{unit} Review",testPattern:"U{unit} Assessment"},units:[Ee(1,"All About Me 认识我自己","自我介绍与个人爱好",5,!0,!0,"U",["name","age","hobby","favorite"],"My name is... I like drawing.","CVC word building -at"),Ee(2,"My Neighborhood 快乐街区","周边设施与问路指示",5,!0,!0,"U",["bakery","park","store","hospital"],"Is there a bakery near here?","CVC word building -ig"),Ee(3,"Four Seasons 四季轮转","四季气候与穿衣出行",5,!0,!0,"U",["spring","summer","autumn","winter"],"It is cold in winter. Wear a coat.","CVC word building -op"),Ee(4,"Healthy Food 健康饮食","膳食金字塔与健康生活",5,!0,!0,"U",["vegetables","fruit","water","juice"],"What do you eat for breakfast?","CVC word building -un"),Ee(5,"Fun Activities 丰富余暇","运动项目与周末规划",5,!0,!0,"U",["soccer","swimming","reading","singing"],"What are you doing? I am playing soccer.","Consonant Digraph /sh/"),Ee(6,"Farm Life 农场生活","农场动植物与乡村体验",5,!0,!0,"U",["cow","horse","pig","sheep"],"The cow is eating green grass.","Consonant Digraph /ch/"),Ee(7,"My Birthday Party 生日派对","庆祝活动与社交礼仪",5,!0,!0,"U",["cake","candle","present","balloon"],"Happy Birthday! This is for you.","Consonant Digraph /th/"),Ee(8,"Future Dreams 远大梦想","职业憧憬与结业准备",5,!0,!0,"U",["astronaut","artist","scientist","chef"],"When I grow up, I want to be...","Graduation Phonics Review")]},tm={id:"tmpl_big_english_1",name:"Big English 1 (少儿英语 1 级)",category:"Big English 少儿系列",targetAge:"6-8 岁 (一/二年级)",description:"培生 Big English 1 少儿英语。构建 CLIL 跨学科视角，融汇阅读、写作、自然拼读与能力测评。",unitsCount:6,lessonsPerUnit:6,hasReviewLesson:!0,hasTestLesson:!0,defaultTotalLessons:48,codeRule:{prefix:"U",lessonPattern:"U{unit}L{lesson}",reviewPattern:"U{unit} Review",testPattern:"U{unit} Assessment"},units:[Ee(1,"In My Classroom 我们的教室","校园场景与跨学科科学",6,!0,!0,"U",["desk","backpack","ruler","scissors"],"Whose backpack is this? It is mine.","Phonics: Short A & E"),Ee(2,"My Favorite Toys 我心爱的玩具","形容词比较与玩具描述",6,!0,!0,"U",["robot","puzzle","scooter","fast"],"This robot is bigger than that car.","Phonics: Short I & O"),Ee(3,"At the Supermarket 逛超市","食品类别与数量计量",6,!0,!0,"U",["cart","bread","cheese","juice"],"How much milk do we need?","Phonics: Short U & Magic E"),Ee(4,"Wild Animals 野生动物","栖息地与动物生活习性",6,!0,!0,"U",["lion","elephant","monkey","jungle"],"Lions live in the grassland.","Phonics: Long A (ai, ay)"),Ee(5,"My Busy Day 忙碌的一天","时间表达与日常作息",6,!0,!0,"U",["o clock","morning","dinner","sleep"],"What time is it? It is seven o clock.","Phonics: Long E (ee, ea)"),Ee(6,"Where We Live 宜居家园","社区环境与地理初探",6,!0,!0,"U",["street","bridge","river","park"],"There is a river next to the park.","Phonics: Long O (oa, ow)")]},lm={id:"tmpl_big_english_2",name:"Big English 2 (少儿英语 2 级)",category:"Big English 少儿系列",targetAge:"8-10 岁 (三/四年级)",description:"Big English 2 进阶教材。深化长句语法、阅读能力与 21 世纪核心素养项目，每单元附带标准 Unit Review & Test。",unitsCount:6,lessonsPerUnit:6,hasReviewLesson:!0,hasTestLesson:!0,defaultTotalLessons:48,codeRule:{prefix:"U",lessonPattern:"U{unit}L{lesson}",reviewPattern:"U{unit} Review",testPattern:"U{unit} Assessment"},units:[Ee(1,"All Around the World 地球村","国家、语言与风土人情",6,!0,!0,"U",["China","UK","USA","flag"],"Where are you from? I am from China.","Phonics: R-controlled Vowels (ar, or)"),Ee(2,"Helping Hands 互助小能手","家务劳动与责任心培养",6,!0,!0,"U",["clean","cook","wash","sweep"],"Can you help me clean the room?","Phonics: R-controlled Vowels (er, ir, ur)"),Ee(3,"At the Science Museum 科技馆","发明、历史与科技探索",6,!0,!0,"U",["dinosaur","robot","fossil","space"],"What did you see at the museum?","Phonics: Diphthongs (oi, oy)"),Ee(4,"Awesome Hobbies 酷炫兴趣","特长、俱乐部与团体活动",6,!0,!0,"U",["chess","karate","ballet","photography"],"How often do you practice karate?","Phonics: Diphthongs (ou, ow)"),Ee(5,"Food Around the Globe 世界美食","饮食文化与健康食谱",6,!0,!0,"U",["pizza","sushi","taco","noodle"],"Which dish smells the most delicious?","Phonics: Silent Letters (kn, wr)"),Ee(6,"Our Green Planet 绿色地球","环保、回收与守护家园",6,!0,!0,"U",["recycle","plastic","protect","earth"],"We should reduce plastic waste.","Phonics: Prefixes & Suffixes")]},am={id:"tmpl_beavers_stem_e1",name:"Beavers STEM & Reading (思辨精读)",category:"Primary Focus 高阶系列",targetAge:"9-12 岁 (四-六年级)",description:"Beavers 机构自主定制的高阶学术精读与 STEM 跨学科课程。每单元 8 课次 + 1 综合演说 Review + 1 评估试卷。",unitsCount:6,lessonsPerUnit:8,hasReviewLesson:!0,hasTestLesson:!0,defaultTotalLessons:60,codeRule:{prefix:"U",lessonPattern:"U{unit}L{lesson}",reviewPattern:"U{unit} Review",testPattern:"U{unit} Assessment"},units:[Ee(1,"Ecosystems & Wildlife 生态精读","自然生态平衡与逻辑分析",8,!0,!0,"U",["habitat","predator","food chain","balance"],"How do living organisms depend on each other?","Academic Vocabulary & Mind Mapping"),Ee(2,"Engineering Wonders 工程奇迹","建筑结构与 STEM 动手实验",8,!0,!0,"U",["bridge","skyscraper","arch","force"],"What structural shapes withstand tension?","Scientific Report Writing"),Ee(3,"Inventions That Changed History 伟人发明","历史文脉与论说文逻辑",8,!0,!0,"U",["electricity","printing press","telegraph","impact"],"Analyze cause and effect in major technological breakthroughs.","Argumentative Essay Draft"),Ee(4,"Space Exploration 宇宙星空","天文学与长篇科普小说",8,!0,!0,"U",["gravity","orbit","galaxy","satellite"],"Compare characteristics of terrestrial vs gas giant planets.","Expository Speech Presentation"),Ee(5,"Ocean Odyssey 海洋奥秘","深海探索与非小说类阅读",8,!0,!0,"U",["trench","coral reef","currents","marine"],"Identify main ideas and supporting evidence in academic text.","Context Clues & Inferencing"),Ee(6,"Global Citizenship 环球公民","跨文化沟通与全球倡议",8,!0,!0,"U",["diversity","heritage","cooperation","future"],"Develop solution-oriented proposals for community development.","Capstone Project & Debate")]},Vo=[{"id":"tmpl_1786668835291","name":"BE3","category":"Big English","targetAge":"7-12","description":"BE3一周两次","unitsCount":10,"lessonsPerUnit":8,"hasReviewLesson":false,"hasTestLesson":false,"defaultTotalLessons":48,"codeRule":{"prefix":"U","lessonPattern":"U{unit}L{lesson}","reviewPattern":"U{unit} Review","testPattern":"U{unit} Assessment"},"units":[{"unitNumber":0,"title":"Unit 0: 单元主题 0","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U0L1","topic":"开学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U0L2","topic":"回顾","objective":"","isReview":false,"isTest":false}]},{"unitNumber":1,"title":"Unit 1: 单元主题 1","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U1L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U1L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U1L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U1L4","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U1L5","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U1L6","topic":"外教价值观演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U1L7","topic":"写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U1L8","topic":"复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":2,"title":"Unit 2: 单元主题 2","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U2L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U2L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U2L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U2L4","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U2L5","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U2L6","topic":"外教价值观演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U2L7","topic":"写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U2L8","topic":"复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":3,"title":"Unit 3: 单元主题 3","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U3L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U3L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U3L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U3L4","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U3L5","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U3L6","topic":"外教价值观演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U3L7","topic":"写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U3L8","topic":"复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":4,"title":"Unit 4: 单元主题 4","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U4L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U4L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U4L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U4L4","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U4L5","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U4L6","topic":"外教价值观演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U4L7","topic":"写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U4L8","topic":"复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":5,"title":"Unit 5: 单元主题 5","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U5L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U5L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U5L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U5L4","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U5L5","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U5L6","topic":"外教价值观演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U5L7","topic":"写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U5L8","topic":"复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":6,"title":"Unit 6: 单元主题 6","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U6L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U6L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U6L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U6L4","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U6L5","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U6L6","topic":"外教价值观演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U6L7","topic":"写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U6L8","topic":"复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":7,"title":"Unit 7: 单元主题 7","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U7L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U7L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U7L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U7L4","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U7L5","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U7L6","topic":"外教价值观演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U7L7","topic":"写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U7L8","topic":"复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":8,"title":"Unit 8: 单元主题 8","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U8L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U8L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U8L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U8L4","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U8L5","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U8L6","topic":"外教价值观演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U8L7","topic":"写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U8L8","topic":"复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":9,"title":"Unit 9: 单元主题 9","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U9L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U9L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U9L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U9L4","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U9L5","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U9L6","topic":"外教价值观演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U9L7","topic":"写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U9L8","topic":"复习考试","objective":"","isReview":false,"isTest":false}]}],"textbook":"Big English 3","startUnitNum":0},{"id":"tmpl_1784872847615","name":"NM一周两次","category":"Next Move","targetAge":"6-10 岁","description":"NM桥梁课","unitsCount":5,"lessonsPerUnit":6,"hasReviewLesson":false,"hasTestLesson":false,"defaultTotalLessons":48,"codeRule":{"prefix":"U","lessonPattern":"U{unit}L{lesson}","reviewPattern":"U{unit} Review","testPattern":"U{unit} Assessment"},"units":[{"unitNumber":1,"title":"Unit 1: 单元主题 1","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U1L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U1L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U1L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U1L4","topic":"复习考试","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U1L5","topic":"文本","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U1L6","topic":"简单书写","objective":"","isReview":false,"isTest":false}]},{"unitNumber":2,"title":"Unit 2: 单元主题 2","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U2L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U2L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U2L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U2L4","topic":"复习考试","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U2L5","topic":"文本","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U2L6","topic":"简单书写","objective":"","isReview":false,"isTest":false}]},{"unitNumber":3,"title":"Unit 3: 单元主题 3","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U3L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U3L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U3L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U3L4","topic":"复习考试","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U3L5","topic":"文本","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U3L6","topic":"简单书写","objective":"","isReview":false,"isTest":false}]},{"unitNumber":4,"title":"Unit 4: 单元主题 4","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U4L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U4L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U4L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U4L4","topic":"复习考试","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U4L5","topic":"文本","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U4L6","topic":"简单书写","objective":"","isReview":false,"isTest":false}]},{"unitNumber":5,"title":"Unit 5: 单元主题 5","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U5L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U5L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U5L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U5L4","topic":"复习考试","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U5L5","topic":"文本","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U5L6","topic":"简单书写","objective":"","isReview":false,"isTest":false}]}],"textbook":"Next Move"},{"id":"tmpl_1784864950619","name":"BE4一周一次","category":"Big English","targetAge":"7-12","description":"BE4一周一次","unitsCount":11,"lessonsPerUnit":4,"hasReviewLesson":false,"hasTestLesson":false,"defaultTotalLessons":48,"codeRule":{"prefix":"U","lessonPattern":"U{unit}L{lesson}","reviewPattern":"U{unit} Review","testPattern":"U{unit} Assessment"},"units":[{"unitNumber":0,"title":"Unit 0: 单元主题 0","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U0L1","topic":"词汇句型语法故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U0L2","topic":"语法语用写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U0L3","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U0L4","topic":"外教听力价值观复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":1,"title":"Unit 1: 单元主题 1","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U1L1","topic":"词汇句型语法故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U1L2","topic":"语法语用写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U1L3","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U1L4","topic":"外教听力价值观复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":2,"title":"Unit 2: 单元主题 2","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U2L1","topic":"词汇句型语法故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U2L2","topic":"语法语用写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U2L3","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U2L4","topic":"外教听力价值观复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":3,"title":"Unit 3: 单元主题 3","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U3L1","topic":"词汇句型语法故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U3L2","topic":"语法语用写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U3L3","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U3L4","topic":"外教听力价值观复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":4,"title":"Unit 4: 单元主题 4","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U4L1","topic":"词汇句型语法故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U4L2","topic":"语法语用写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U4L3","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U4L4","topic":"外教听力价值观复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":5,"title":"Unit 5: 单元主题 5","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U5L1","topic":"词汇句型语法故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U5L2","topic":"语法语用写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U5L3","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U5L4","topic":"外教听力价值观复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":6,"title":"Unit 6: 单元主题 6","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U6L1","topic":"词汇句型语法故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U6L2","topic":"语法语用写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U6L3","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U6L4","topic":"外教听力价值观复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":7,"title":"Unit 7: 单元主题 7","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U7L1","topic":"词汇句型语法故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U7L2","topic":"语法语用写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U7L3","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U7L4","topic":"外教听力价值观复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":8,"title":"Unit 8: 单元主题 8","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U8L1","topic":"词汇句型语法故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U8L2","topic":"语法语用写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U8L3","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U8L4","topic":"外教听力价值观复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":9,"title":"Unit 9: 单元主题 9","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U9L1","topic":"词汇句型语法故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U9L2","topic":"语法语用写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U9L3","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U9L4","topic":"外教听力价值观复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":10,"title":"Unit 10: 单元主题 10","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U10L1","topic":"词汇句型语法故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U10L2","topic":"语法语用写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U10L3","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U10L4","topic":"外教听力价值观复习考试","objective":"","isReview":false,"isTest":false}]}],"textbook":"Big English 4","startUnitNum":0},{"id":"tmpl_1784863995326","name":"BE2","category":"Big English","targetAge":"7-12","description":"BE2一周两次","unitsCount":11,"lessonsPerUnit":8,"hasReviewLesson":false,"hasTestLesson":false,"defaultTotalLessons":48,"codeRule":{"prefix":"U","lessonPattern":"U{unit}L{lesson}","reviewPattern":"U{unit} Review","testPattern":"U{unit} Assessment"},"units":[{"unitNumber":0,"title":"Unit 0: 单元主题 0","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U0L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U0L2","topic":"故事","objective":"","isReview":false,"isTest":false}]},{"unitNumber":1,"title":"Unit 1: 单元主题 1","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U1L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U1L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U1L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U1L4","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U1L5","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U1L6","topic":"外教自然拼读价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U1L7","topic":"复习考试","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U1L8","topic":"阅读","objective":"","isReview":false,"isTest":false}]},{"unitNumber":2,"title":"Unit 2: 单元主题 2","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U2L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U2L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U2L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U2L4","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U2L5","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U2L6","topic":"外教自然拼读价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U2L7","topic":"复习考试","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U2L8","topic":"阅读","objective":"","isReview":false,"isTest":false}]},{"unitNumber":3,"title":"Unit 3: 单元主题 3","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U3L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U3L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U3L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U3L4","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U3L5","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U3L6","topic":"外教自然拼读价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U3L7","topic":"复习考试","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U3L8","topic":"阅读","objective":"","isReview":false,"isTest":false}]},{"unitNumber":4,"title":"Unit 4: 单元主题 4","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U4L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U4L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U4L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U4L4","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U4L5","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U4L6","topic":"外教自然拼读价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U4L7","topic":"复习考试","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U4L8","topic":"阅读","objective":"","isReview":false,"isTest":false}]},{"unitNumber":5,"title":"Unit 5: 单元主题 5","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U5L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U5L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U5L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U5L4","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U5L5","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U5L6","topic":"外教自然拼读价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U5L7","topic":"复习考试","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U5L8","topic":"阅读","objective":"","isReview":false,"isTest":false}]},{"unitNumber":6,"title":"Unit 6: 单元主题 6","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U6L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U6L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U6L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U6L4","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U6L5","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U6L6","topic":"外教自然拼读价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U6L7","topic":"复习考试","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U6L8","topic":"阅读","objective":"","isReview":false,"isTest":false}]},{"unitNumber":7,"title":"Unit 7: 单元主题 7","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U7L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U7L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U7L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U7L4","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U7L5","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U7L6","topic":"外教自然拼读价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U7L7","topic":"复习考试","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U7L8","topic":"阅读","objective":"","isReview":false,"isTest":false}]},{"unitNumber":8,"title":"Unit 8: 单元主题 8","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U8L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U8L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U8L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U8L4","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U8L5","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U8L6","topic":"外教自然拼读价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U8L7","topic":"复习考试","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U8L8","topic":"阅读","objective":"","isReview":false,"isTest":false}]},{"unitNumber":9,"title":"Unit 9: 单元主题 9","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U9L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U9L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U9L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U9L4","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U9L5","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U9L6","topic":"外教自然拼读价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U9L7","topic":"复习考试","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U9L8","topic":"阅读","objective":"","isReview":false,"isTest":false}]},{"unitNumber":10,"title":"Unit 10: 单元主题 10","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U10L1","topic":"复习","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U10L2","topic":"展示","objective":"","isReview":false,"isTest":false}]}],"textbook":"Big English 2","startUnitNum":0},{"id":"tmpl_1784863775953","name":"BE1","category":"Big English","targetAge":"7-12","description":"BE1一周两次","unitsCount":11,"lessonsPerUnit":8,"hasReviewLesson":false,"hasTestLesson":false,"defaultTotalLessons":48,"codeRule":{"prefix":"U","lessonPattern":"U{unit}L{lesson}","reviewPattern":"U{unit} Review","testPattern":"U{unit} Assessment"},"units":[{"unitNumber":0,"title":"Unit 0","theme":"Welcome","lessons":[{"lessonInUnit":1,"code":"U0L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U0L2","topic":"故事","objective":"","isReview":false,"isTest":false}]},{"unitNumber":1,"title":"Unit 1: 单元主题 1","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U1L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U1L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U1L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U1L4","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U1L5","topic":"外教自然拼读价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U1L6","topic":"复习考试","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U1L7","topic":"阅读","objective":"","isReview":false,"isTest":false}]},{"unitNumber":2,"title":"Unit 2: 单元主题 2","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U2L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U2L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U2L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U2L4","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U2L5","topic":"外教自然拼读价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U2L6","topic":"复习考试","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U2L7","topic":"阅读","objective":"","isReview":false,"isTest":false}]},{"unitNumber":3,"title":"Unit 3: 单元主题 3","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U3L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U3L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U3L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U3L4","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U3L5","topic":"外教自然拼读价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U3L6","topic":"复习考试","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U3L7","topic":"阅读","objective":"","isReview":false,"isTest":false}]},{"unitNumber":4,"title":"Unit 4: 单元主题 4","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U4L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U4L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U4L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U4L4","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U4L5","topic":"外教自然拼读价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U4L6","topic":"复习考试","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U4L7","topic":"阅读","objective":"","isReview":false,"isTest":false}]},{"unitNumber":5,"title":"Unit 5: 单元主题 5","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U5L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U5L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U5L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U5L4","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U5L5","topic":"外教自然拼读价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U5L6","topic":"复习考试","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U5L7","topic":"阅读","objective":"","isReview":false,"isTest":false}]},{"unitNumber":6,"title":"Unit 6: 单元主题 6","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U6L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U6L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U6L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U6L4","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U6L5","topic":"外教自然拼读价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U6L6","topic":"复习考试","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U6L7","topic":"阅读","objective":"","isReview":false,"isTest":false}]},{"unitNumber":7,"title":"Unit 7: 单元主题 7","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U7L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U7L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U7L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U7L4","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U7L5","topic":"外教自然拼读价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U7L6","topic":"复习考试","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U7L7","topic":"阅读","objective":"","isReview":false,"isTest":false}]},{"unitNumber":8,"title":"Unit 8: 单元主题 8","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U8L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U8L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U8L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U8L4","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U8L5","topic":"外教自然拼读价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U8L6","topic":"复习考试","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U8L7","topic":"阅读","objective":"","isReview":false,"isTest":false}]},{"unitNumber":9,"title":"Unit 9: 单元主题 9","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U9L1","topic":"单词句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U9L2","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U9L3","topic":"语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U9L4","topic":"跨学科","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U9L5","topic":"外教自然拼读价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U9L6","topic":"复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":10,"title":"Unit 10: 单元主题 10","theme":"单元核心词汇与句型","lessons":[{"lessonInUnit":1,"code":"U10L1","topic":"复习","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U10L2","topic":"展示","objective":"","isReview":false,"isTest":false}]}],"textbook":"Big English 1","startUnitNum":0},{"id":"tmpl_1784863630597","name":"NM一周一次","category":"NextMove桥梁课","targetAge":"5-6 岁","description":"桥梁课一周一次","unitsCount":5,"lessonsPerUnit":4,"hasReviewLesson":false,"hasTestLesson":false,"defaultTotalLessons":48,"codeRule":{"prefix":"U","lessonPattern":"U{unit}L{lesson}","reviewPattern":"U{unit} Review","testPattern":"U{unit} Assessment"},"units":[{"unitNumber":1,"title":"Unit 1","theme":"","lessons":[{"lessonInUnit":1,"code":"U1L1","topic":"词汇句型字母","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U1L2","topic":"词汇句型书写","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U1L3","topic":"外教字母拼读复习","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U1L4","topic":"阅读测试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":2,"title":"Unit 2","theme":"","lessons":[{"lessonInUnit":1,"code":"U2L1","topic":"词汇句型字母","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U2L2","topic":"词汇句型书写","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U2L3","topic":"外教字母拼读复习","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U2L4","topic":"阅读测试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":3,"title":"Unit 3","theme":"","lessons":[{"lessonInUnit":1,"code":"U3L1","topic":"词汇句型字母","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U3L2","topic":"词汇句型书写","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U3L3","topic":"外教字母拼读复习","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U3L4","topic":"阅读测试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":4,"title":"Unit 4","theme":"","lessons":[{"lessonInUnit":1,"code":"U4L1","topic":"词汇句型字母","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U4L2","topic":"词汇句型书写","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U4L3","topic":"外教字母拼读复习","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U4L4","topic":"阅读测试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":5,"title":"Unit 5","theme":"","lessons":[{"lessonInUnit":1,"code":"U5L1","topic":"词汇句型字母","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U5L2","topic":"词汇句型书写","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U5L3","topic":"外教字母拼读复习","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U5L4","topic":"阅读测试","objective":"","isReview":false,"isTest":false}]}],"textbook":"Next Move"},{"id":"tmpl_1784863221168","name":"BE3一周一次","category":"Big English","targetAge":"7-12岁","description":"BE3一周一次","unitsCount":11,"lessonsPerUnit":4,"hasReviewLesson":false,"hasTestLesson":false,"defaultTotalLessons":48,"codeRule":{"prefix":"U","lessonPattern":"U{unit}L{lesson}","reviewPattern":"U{unit} Review","testPattern":"U{unit} Assessment"},"units":[{"unitNumber":0,"title":"Unit 0","theme":"Welcome","lessons":[{"lessonInUnit":1,"code":"U0L1","topic":"Welcome","objective":"","isReview":false,"isTest":false}]},{"unitNumber":1,"title":"Unit 1","theme":"Wake Up","lessons":[{"lessonInUnit":1,"code":"U1L1","topic":"词汇句型语法故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U1L2","topic":"语法语用写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U1L3","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U1L4","topic":"外教听力价值观复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":2,"title":"Unit 2","theme":"A Lot of Jobs","lessons":[{"lessonInUnit":1,"code":"U2L1","topic":"词汇句型语法故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U2L2","topic":"语法语用写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U2L3","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U2L4","topic":"外教听力价值观复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":3,"title":"Unit 3","theme":"Working Hard","lessons":[{"lessonInUnit":1,"code":"U3L1","topic":"词汇句型语法故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U3L2","topic":"语法语用写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U3L3","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U3L4","topic":"外教听力价值观复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":4,"title":"Unit 4","theme":"Amazing Animals","lessons":[{"lessonInUnit":1,"code":"U4L1","topic":"词汇句型语法故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U4L2","topic":"语法语用写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U4L3","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U4L4","topic":"外教听力价值观复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":5,"title":"Unit 5","theme":"Wonderful Weather!","lessons":[{"lessonInUnit":1,"code":"U5L1","topic":"词汇句型语法故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U5L2","topic":"语法语用写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U5L3","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U5L4","topic":"外教听力价值观复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":6,"title":"Unit 6","theme":"Smells Good!","lessons":[{"lessonInUnit":1,"code":"U6L1","topic":"词汇句型语法故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U6L2","topic":"语法语用写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U6L3","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U6L4","topic":"外教听力价值观复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":7,"title":"Unit 7","theme":"Fabulous Food","lessons":[{"lessonInUnit":1,"code":"U7L1","topic":"词汇句型语法故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U7L2","topic":"语法语用写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U7L3","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U7L4","topic":"外教听力价值观复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":8,"title":"Unit 8","theme":"Healthy Living","lessons":[{"lessonInUnit":1,"code":"U8L1","topic":"词汇句型语法故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U8L2","topic":"语法语用写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U8L3","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U8L4","topic":"外教听力价值观复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":9,"title":"Unit 9","theme":"School Trips","lessons":[{"lessonInUnit":1,"code":"U9L1","topic":"词汇句型语法故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U9L2","topic":"语法语用写作","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U9L3","topic":"跨学科阅读","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U9L4","topic":"外教听力价值观复习考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":11,"title":"Review","theme":"总复习","lessons":[{"lessonInUnit":1,"code":"RL1","topic":"复习期末考试","objective":"掌握 Unit 11 第 1 课核心词汇与句型","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"RL2","topic":"试卷讲解复习展示","objective":"掌握 Unit 11 第 2 课核心词汇与句型","isReview":false,"isTest":false}]}],"textbook":"Big English 3","startUnitNum":0},{"id":"tmpl_1784862964718","name":"BE2一周一次","category":"Big English","targetAge":"7-12 岁","description":"BE2一周一次","unitsCount":11,"lessonsPerUnit":4,"hasReviewLesson":false,"hasTestLesson":false,"defaultTotalLessons":48,"codeRule":{"prefix":"U","lessonPattern":"U{unit}L{lesson}","reviewPattern":"U{unit} Review","testPattern":"U{unit} Assessment"},"units":[{"unitNumber":0,"title":"Unit 0","theme":"Welcome","lessons":[{"lessonInUnit":1,"code":"U0L1","topic":"Welcome","objective":"","isReview":false,"isTest":false}]},{"unitNumber":1,"title":"Unit 1","theme":"In My Classroom","lessons":[{"lessonInUnit":1,"code":"U1L1","topic":"单词句型语法","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U1L2","topic":"故事语法语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U1L3","topic":"跨学科阅读复习","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U1L4","topic":"外教听力价值观考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":2,"title":"Unit 2","theme":"My Games","lessons":[{"lessonInUnit":1,"code":"U2L1","topic":"单词句型语法","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U2L2","topic":"故事语法语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U2L3","topic":"跨学科阅读复习","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U2L4","topic":"外教听力价值观考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":3,"title":"Unit 3","theme":"In My House","lessons":[{"lessonInUnit":1,"code":"U3L1","topic":"单词句型语法","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U3L2","topic":"故事语法语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U3L3","topic":"跨学科阅读复习","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U3L4","topic":"外教听力价值观考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":4,"title":"Unit 4","theme":"In My Town","lessons":[{"lessonInUnit":1,"code":"U4L1","topic":"单词句型语法","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U4L2","topic":"故事语法语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U4L3","topic":"跨学科阅读复习","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U4L4","topic":"外教听力价值观考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":5,"title":"Unit 5","theme":"My Dream Job","lessons":[{"lessonInUnit":1,"code":"U5L1","topic":"单词句型语法","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U5L2","topic":"故事语法语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U5L3","topic":"跨学科阅读复习","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U5L4","topic":"外教听力价值观考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":6,"title":"Unit 6","theme":"My Day","lessons":[{"lessonInUnit":1,"code":"U6L1","topic":"单词句型语法","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U6L2","topic":"故事语法语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U6L3","topic":"跨学科阅读复习","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U6L4","topic":"外教听力价值观考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":7,"title":"Unit 7","theme":"My Favorite Food","lessons":[{"lessonInUnit":1,"code":"U7L1","topic":"单词句型语法","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U7L2","topic":"故事语法语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U7L3","topic":"跨学科阅读复习","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U7L4","topic":"外教听力价值观考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":8,"title":"Unit 8","theme":"Wild Animals","lessons":[{"lessonInUnit":1,"code":"U8L1","topic":"单词句型语法","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U8L2","topic":"故事语法语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U8L3","topic":"跨学科阅读复习","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U8L4","topic":"外教听力价值观考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":9,"title":"Uni 9","theme":"Fun All Year","lessons":[{"lessonInUnit":1,"code":"U9L1","topic":"单词句型语法","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U9L2","topic":"故事语法语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U9L3","topic":"跨学科阅读复习","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U9L4","topic":"外教听力价值观考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":11,"title":"Review","theme":"总复习","lessons":[{"lessonInUnit":1,"code":"RL1","topic":"复习期末考试","objective":"掌握 Unit 11 第 1 课核心词汇与句型","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"R1L2","topic":"试卷讲解复习展示","objective":"掌握 Unit 11 第 2 课核心词汇与句型","isReview":false,"isTest":false}]}],"textbook":"Big English 2","startUnitNum":0},{"id":"tmpl_1784862721818","name":"BE1一周一次","category":"Big English","targetAge":"7-12 岁","description":"BE1一周一次","unitsCount":11,"lessonsPerUnit":3,"hasReviewLesson":false,"hasTestLesson":false,"defaultTotalLessons":48,"codeRule":{"prefix":"U","lessonPattern":"U{unit}L{lesson}","reviewPattern":"U{unit} Review","testPattern":"U{unit} Assessment"},"units":[{"unitNumber":0,"title":"Unit 0","theme":"Welcome","lessons":[{"lessonInUnit":1,"code":"U0L1","topic":"单词句型语法","objective":"","isReview":false,"isTest":false}]},{"unitNumber":1,"title":"Unit 1","theme":"Good Morning，Class","lessons":[{"lessonInUnit":1,"code":"U1L1","topic":"单词句型语法","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U1L2","topic":"故事语法语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U1L3","topic":"文化跨学科听力外教考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":2,"title":"Unit 2","theme":"My Family","lessons":[{"lessonInUnit":1,"code":"U2L1","topic":"单词句型语法","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U2L2","topic":"故事语法语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U2L3","topic":"文化跨学科听力外教考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":3,"title":"Unit 3","theme":"My Body","lessons":[{"lessonInUnit":1,"code":"U3L1","topic":"单词句型语法","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U3L2","topic":"故事语法语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U3L3","topic":"文化跨学科听力外教考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":4,"title":"Unit 4","theme":"My Favorite Clothes","lessons":[{"lessonInUnit":1,"code":"U4L1","topic":"单词句型语法","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U4L2","topic":"故事语法语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U4L3","topic":"文化跨学科听力外教考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":5,"title":"Unit 5","theme":"Busy at Home","lessons":[{"lessonInUnit":1,"code":"U5L1","topic":"单词句型语法","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U5L2","topic":"故事语法语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U5L3","topic":"文化跨学科听力外教考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":6,"title":"Unit 6","theme":"On the Farm","lessons":[{"lessonInUnit":1,"code":"U6L1","topic":"单词句型语法","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U6L2","topic":"故事语法语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U6L3","topic":"文化跨学科听力外教考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":7,"title":"Unit 7","theme":"Party Time","lessons":[{"lessonInUnit":1,"code":"U7L1","topic":"单词句型语法","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U7L2","topic":"故事语法语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U7L3","topic":"文化跨学科听力外教考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":8,"title":"Unit 8","theme":"Fun and Games","lessons":[{"lessonInUnit":1,"code":"U8L1","topic":"单词句型语法","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U8L2","topic":"故事语法语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U8L3","topic":"文化跨学科听力外教考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":9,"title":"Unit 9","theme":"Play Time","lessons":[{"lessonInUnit":1,"code":"U9L1","topic":"单词句型语法","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U9L2","topic":"故事语法语用","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U9L3","topic":"文化跨学科听力外教考试","objective":"","isReview":false,"isTest":false}]},{"unitNumber":11,"title":"Review","theme":"总复习","lessons":[{"lessonInUnit":1,"code":"RL1","topic":"复习期末考试","objective":"掌握 Unit 11 第 1 课核心词汇与句型","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"RL2","topic":"试卷讲解复习展示","objective":"掌握 Unit 11 第 2 课核心词汇与句型","isReview":false,"isTest":false}]}],"textbook":"Big English 1","startUnitNum":0},{"id":"tmpl_1784862372063","name":"Big Fun 3","category":"Big Fun 启蒙系列","targetAge":"5-6 岁","description":"BF3","unitsCount":9,"lessonsPerUnit":8,"hasReviewLesson":false,"hasTestLesson":false,"defaultTotalLessons":48,"codeRule":{"prefix":"U","lessonPattern":"U{unit}L{lesson}","reviewPattern":"U{unit} Review","testPattern":"U{unit} Assessment"},"units":[{"unitNumber":1,"title":"Unit 1","theme":"At School","lessons":[{"lessonInUnit":1,"code":"U1L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U1L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U1L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U1L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U1L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U1L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U1L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U1L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]},{"unitNumber":2,"title":"Unit 2","theme":"Feelings","lessons":[{"lessonInUnit":1,"code":"U2L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U2L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U2L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U2L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U2L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U2L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U2L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U2L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]},{"unitNumber":3,"title":"Unit 3","theme":"Home","lessons":[{"lessonInUnit":1,"code":"U3L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U3L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U3L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U3L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U3L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U3L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U3L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U3L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]},{"unitNumber":4,"title":"Unit 4","theme":"Recycle","lessons":[{"lessonInUnit":1,"code":"U4L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U4L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U4L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U4L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U4L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U4L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U4L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U4L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]},{"unitNumber":5,"title":"Unit 5","theme":"Eating Out","lessons":[{"lessonInUnit":1,"code":"U5L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U5L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U5L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U5L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U5L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U5L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U5L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U5L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]},{"unitNumber":6,"title":"Unit 6","theme":"Our Things","lessons":[{"lessonInUnit":1,"code":"U6L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U6L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U6L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U6L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U6L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U6L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U6L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U6L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]},{"unitNumber":7,"title":"Unit 7","theme":"Animals","lessons":[{"lessonInUnit":1,"code":"U7L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U7L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U7L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U7L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U7L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U7L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U7L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U7L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]},{"unitNumber":8,"title":"Unit 8","theme":"Places","lessons":[{"lessonInUnit":1,"code":"U8L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U8L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U8L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U8L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U8L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U8L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U8L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U8L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]},{"unitNumber":9,"title":"Unit 9","theme":"Show Time!","lessons":[{"lessonInUnit":1,"code":"U9L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U9L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U9L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U9L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U9L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U9L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U9L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U9L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]}],"textbook":"Big Fun 3"},{"id":"tmpl_1784862216777","name":"Big Fun 2","category":"Big Fun 启蒙系列","targetAge":"5-6 岁","description":"BF 2","unitsCount":9,"lessonsPerUnit":8,"hasReviewLesson":false,"hasTestLesson":false,"defaultTotalLessons":48,"codeRule":{"prefix":"U","lessonPattern":"U{unit}L{lesson}","reviewPattern":"U{unit} Review","testPattern":"U{unit} Assessment"},"units":[{"unitNumber":1,"title":"Unit 1","theme":"My School","lessons":[{"lessonInUnit":1,"code":"U1L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U1L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U1L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U1L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U1L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U1L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U1L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U1L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]},{"unitNumber":2,"title":"Unit 2","theme":"My Senses","lessons":[{"lessonInUnit":1,"code":"U2L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U2L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U2L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U2L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U2L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U2L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U2L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U2L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]},{"unitNumber":3,"title":"Unit 3","theme":"My Family","lessons":[{"lessonInUnit":1,"code":"U3L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U3L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U3L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U3L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U3L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U3L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U3L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U3L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]},{"unitNumber":4,"title":"Unit 4","theme":"My Toys","lessons":[{"lessonInUnit":1,"code":"U4L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U4L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U4L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U4L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U4L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U4L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U4L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U4L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]},{"unitNumber":5,"title":"Unit 5","theme":"Food","lessons":[{"lessonInUnit":1,"code":"U5L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U5L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U5L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U5L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U5L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U5L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U5L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U5L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]},{"unitNumber":6,"title":"Unit 6","theme":"My Clothes","lessons":[{"lessonInUnit":1,"code":"U6L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U6L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U6L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U6L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U6L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U6L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U6L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U6L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]},{"unitNumber":7,"title":"Unit 7","theme":"Animals","lessons":[{"lessonInUnit":1,"code":"U7L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U7L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U7L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U7L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U7L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U7L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U7L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U7L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]},{"unitNumber":8,"title":"Unit 8","theme":"My World","lessons":[{"lessonInUnit":1,"code":"U8L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U8L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U8L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U8L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U8L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U8L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U8L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U8L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]},{"unitNumber":9,"title":"Unit 9","theme":"Show Time!","lessons":[{"lessonInUnit":1,"code":"U9L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U9L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U9L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U9L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U9L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U9L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U9L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U9L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]}],"textbook":"Big Fun 2"},{"id":"tmpl_1784808528730","name":"Big Fun 1","category":"Big Fun 启蒙系列","targetAge":"5-6 岁","description":"全新设计的课程模板，包含完整的课次编号规则与教学点占位符。","unitsCount":9,"lessonsPerUnit":8,"hasReviewLesson":false,"hasTestLesson":false,"defaultTotalLessons":48,"codeRule":{"prefix":"U","lessonPattern":"U{unit}L{lesson}","reviewPattern":"U{unit} Review","testPattern":"U{unit} Assessment"},"units":[{"unitNumber":1,"title":"Unit 1","theme":"My Class","lessons":[{"lessonInUnit":1,"code":"U1L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U1L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U1L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U1L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U1L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U1L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U1L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U1L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]},{"unitNumber":2,"title":"Unit 2","theme":"My Body","lessons":[{"lessonInUnit":1,"code":"U2L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U2L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U2L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U2L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U2L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U2L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U2L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U2L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]},{"unitNumber":3,"title":"Unit 3·","theme":"My Family","lessons":[{"lessonInUnit":1,"code":"U3L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U3L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U3L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U3L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U3L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U3L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U3L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U3L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]},{"unitNumber":4,"title":"Unit 4","theme":"My Toys","lessons":[{"lessonInUnit":1,"code":"U4L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U4L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U4L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U4L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U4L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U4L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U4L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U4L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]},{"unitNumber":5,"title":"Unit 5","theme":"My Lunch","lessons":[{"lessonInUnit":1,"code":"U5L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U5L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U5L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U5L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U5L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U5L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U5L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U5L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]},{"unitNumber":6,"title":"Unit 6","theme":"My Clothes","lessons":[{"lessonInUnit":1,"code":"U6L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U6L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U6L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U6L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U6L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U6L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U6L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U6L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]},{"unitNumber":7,"title":"Unit 7","theme":"Animals","lessons":[{"lessonInUnit":1,"code":"U7L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U7L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U7L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U7L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U7L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U7L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U7L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U7L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]},{"unitNumber":8,"title":"Unit 8","theme":"My World","lessons":[{"lessonInUnit":1,"code":"U8L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U8L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U8L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U8L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U8L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U8L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U8L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U8L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]},{"unitNumber":9,"title":"Unit 9","theme":"Show Time!","lessons":[{"lessonInUnit":1,"code":"U9L1","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":2,"code":"U9L2","topic":"词汇句型","objective":"","isReview":false,"isTest":false},{"lessonInUnit":3,"code":"U9L3","topic":"辨析演练","objective":"","isReview":false,"isTest":false},{"lessonInUnit":4,"code":"U9L4","topic":"数学和艺术","objective":"","isReview":false,"isTest":false},{"lessonInUnit":5,"code":"U9L5","topic":"故事","objective":"","isReview":false,"isTest":false},{"lessonInUnit":6,"code":"U9L6","topic":"外教价值观","objective":"","isReview":false,"isTest":false},{"lessonInUnit":7,"code":"U9L7","topic":"科学","objective":"","isReview":false,"isTest":false},{"lessonInUnit":8,"code":"U9L8","topic":"外教手工/活动","objective":"","isReview":false,"isTest":false}]}],"textbook":"Big Fun 1"}],sm=[{id:"t1",name:"Teacher Sarah",title:"少儿英语高级讲师",phone:"138****1234",color:"#0d9488"},{id:"t2",name:"Teacher David",title:"外籍学术教研主管",phone:"139****5678",color:"#2563eb"},{id:"t3",name:"Teacher Emma",title:"启蒙与拼读专家",phone:"136****8888",color:"#d97706"},{id:"t4",name:"王敏 (Ivy)",title:"综合英语教学组长",phone:"135****6666",color:"#7c3aed"},{id:"t5",name:"陈浩 (Leo)",title:"语法与写作专项教师",phone:"137****9999",color:"#059669"}],pf=[{id:"h1",name:"元旦假期",startDate:"2026-01-01",endDate:"2026-01-03",note:"元旦全校放假休课"},{id:"h2",name:"春节/寒假连休",startDate:"2026-02-12",endDate:"2026-02-25",note:"春节期间停止授课，节后恢复"},{id:"h3",name:"清明节",startDate:"2026-04-04",endDate:"2026-04-06",note:"法定假期"},{id:"h4",name:"劳动节假期",startDate:"2026-05-01",endDate:"2026-05-05",note:"五一假期休课"},{id:"h5",name:"端午节",startDate:"2026-06-19",endDate:"2026-06-21",note:"端午节放假"},{id:"h6",name:"Beavers 暑期教师研讨周",startDate:"2026-07-20",endDate:"2026-07-24",note:"教研培训，暂停排课"},{id:"h7",name:"国庆节与中秋连休",startDate:"2026-10-01",endDate:"2026-10-08",note:"国庆黄金周放假"}],$o=[{id:"lvl_starter",name:"Starter 启蒙级",unitsCount:8,lessonsPerUnit:4,hasReviewLesson:!0,hasTestLesson:!1,defaultTotalLessons:32,description:"适用于3-5岁幼少儿，自然拼读与兴趣启蒙，每单元4课次+1复习",targetAge:"3-5岁"},{id:"lvl_k1",name:"Level K1 幼小衔接基础",unitsCount:6,lessonsPerUnit:6,hasReviewLesson:!0,hasTestLesson:!1,defaultTotalLessons:36,description:"适用于5-6岁，基础绘本阅读与句型累积，每单元6课次+1复习",targetAge:"5-6岁"},{id:"lvl_k2",name:"Level K2 幼小衔接进阶",unitsCount:6,lessonsPerUnit:6,hasReviewLesson:!0,hasTestLesson:!0,defaultTotalLessons:38,description:"适用于6岁，口语表达与高频词累积，每单元6课次+1复习+1测评",targetAge:"6岁"},{id:"lvl_e1",name:"Level E1 小学少儿英语 (一/二年级)",unitsCount:6,lessonsPerUnit:6,hasReviewLesson:!0,hasTestLesson:!0,defaultTotalLessons:48,description:"小学低段精读与听说交流，每单元6课次+1复习+1测评",targetAge:"7-8岁"},{id:"lvl_e2",name:"Level E2 小学少儿英语 (三/四年级)",unitsCount:6,lessonsPerUnit:8,hasReviewLesson:!0,hasTestLesson:!0,defaultTotalLessons:48,description:"小学中段长句阅读与语法启蒙，每单元8课次+1复习+1测评",targetAge:"9-10岁"},{id:"lvl_e3",name:"Level E3 高阶综合应用 (五/六年级)",unitsCount:6,lessonsPerUnit:8,hasReviewLesson:!0,hasTestLesson:!0,defaultTotalLessons:48,description:"小学高段综合写作与思辨表达，每单元8课次+1复习+1测评",targetAge:"11-12岁"}],nm=[{id:"cls_k1_01",className:"2026春-K1双日01班",levelId:"lvl_k1",levelName:"Level K1 幼小衔接基础",textbook:"Big Fun 1",teacher:"Teacher Sarah",classroom:"比伯斯101教室",slots:[{dayOfWeek:3,startTime:"17:00",endTime:"18:30"},{dayOfWeek:6,startTime:"09:30",endTime:"11:00"}],frequency:"2x_week",startDate:"2026-09-02",endDate:"2027-01-20",startUnit:1,startLessonInUnit:1,totalLessons:36,createdAt:"2026-08-15",updatedAt:"2026-08-15",remarks:"一周两次班（周三/周六），前5课次已上完",lessons:[]},{id:"cls_e1_weekend",className:"2026秋-E1周末单日02班",levelId:"lvl_e1",levelName:"Level E1 小学少儿英语 (一/二年级)",textbook:"Pearson Big English 1",teacher:"Teacher David",classroom:"比伯斯202旗舰教室",slots:[{dayOfWeek:0,startTime:"14:00",endTime:"16:00"}],frequency:"1x_week",startDate:"2026-09-06",endDate:"2027-06-15",startUnit:1,startLessonInUnit:1,totalLessons:48,createdAt:"2026-08-20",updatedAt:"2026-08-20",remarks:"一周一次班（周日），连上两课时",lessons:[]},{id:"cls_starter_03",className:"2026秋-Starter启蒙双日03班",levelId:"lvl_starter",levelName:"Starter 启蒙级",textbook:"Oxford Phonics World 1",teacher:"Teacher Emma",classroom:"比伯斯童趣103教室",slots:[{dayOfWeek:2,startTime:"16:30",endTime:"18:00"},{dayOfWeek:5,startTime:"16:30",endTime:"18:00"}],frequency:"2x_week",startDate:"2026-09-01",endDate:"2027-01-15",startUnit:1,startLessonInUnit:1,totalLessons:32,createdAt:"2026-08-22",updatedAt:"2026-08-22",remarks:"一周两次班（周二/周五）",lessons:[]}];function im(){return nm.map((r,T)=>{const j=$o.find(Q=>Q.id===r.levelId)||$o[0],u=Vo[T%Vo.length],N=hf({className:r.className,level:j,teacher:r.teacher,classroom:r.classroom,slots:r.slots,startDateStr:r.startDate,totalLessons:r.totalLessons,startUnit:r.startUnit,startLessonInUnit:r.startLessonInUnit,holidays:pf,skipHolidays:!0,template:u});r.id==="cls_k1_01"&&N.forEach((Q,H)=>{H<6&&(Q.status="completed")});const D=N[N.length-1];return{...r,textbook:r.textbook||(u==null?void 0:u.textbook)||r.levelName,endDate:D?D.date:r.endDate,lessons:N}})}const yi=["Big Fun 1","Big Fun 2","Big Fun 3","Big English 1","Big English 2","Big English 3","Big English 4","Next Move"];/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cm=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),om=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(T,j,u)=>u?u.toUpperCase():j.toLowerCase()),cf=r=>{const T=om(r);return T.charAt(0).toUpperCase()+T.slice(1)},gf=(...r)=>r.filter((T,j,u)=>!!T&&T.trim()!==""&&u.indexOf(T)===j).join(" ").trim(),rm=r=>{for(const T in r)if(T.startsWith("aria-")||T==="role"||T==="title")return!0};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var um={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dm=_.forwardRef(({color:r="currentColor",size:T=24,strokeWidth:j=2,absoluteStrokeWidth:u,className:N="",children:D,iconNode:Q,...H},R)=>_.createElement("svg",{ref:R,...um,width:T,height:T,stroke:r,strokeWidth:u?Number(j)*24/Number(T):j,className:gf("lucide",N),...!D&&!rm(H)&&{"aria-hidden":"true"},...H},[...Q.map(([b,X])=>_.createElement(b,X)),...Array.isArray(D)?D:[D]]));/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const je=(r,T)=>{const j=_.forwardRef(({className:u,...N},D)=>_.createElement(dm,{ref:D,iconNode:T,className:gf(`lucide-${cm(cf(r))}`,`lucide-${r}`,u),...N}));return j.displayName=cf(r),j};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fm=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],xm=je("arrow-left",fm);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hm=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],mm=je("arrow-right",hm);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bm=[["path",{d:"M10 2v8l3-3 3 3V2",key:"sqw3rj"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",key:"k3hazp"}]],pm=je("book-marked",bm);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gm=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],Nt=je("book-open",gm);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vm=[["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M12 6h.01",key:"1vi96p"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M16 6h.01",key:"1x0f13"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M8 6h.01",key:"1dz90k"}],["path",{d:"M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3",key:"cabbwy"}],["rect",{x:"4",y:"2",width:"16",height:"20",rx:"2",key:"1uxh74"}]],Wo=je("building",vm);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ym=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]],jm=je("calendar-days",ym);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nm=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],rs=je("calendar",Nm);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sm=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Ko=je("check",Sm);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wm=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],vf=je("chevron-left",wm);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _m=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Fo=je("chevron-right",_m);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tm=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],yf=je("circle-alert",Tm);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cm=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],us=je("circle-check",Cm);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Em=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M8 12h8",key:"1wcyev"}],["path",{d:"M12 8v8",key:"napkw2"}]],Am=je("circle-plus",Em);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mm=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],zm=je("circle-x",Mm);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dm=[["path",{d:"M12 6v6l4 2",key:"mmk7yg"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Na=je("clock",Dm);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Um=[["path",{d:"M12 13v8l-4-4",key:"1f5nwf"}],["path",{d:"m12 21 4-4",key:"1lfcce"}],["path",{d:"M4.393 15.269A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.436 8.284",key:"ui1hmy"}]],Om=je("cloud-download",Um);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const km=[["path",{d:"M12 13v8",key:"1l5pq0"}],["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",key:"1pljnt"}],["path",{d:"m8 17 4-4 4 4",key:"1quai1"}]],Lm=je("cloud-upload",km);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rm=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z",key:"p7xjir"}]],jf=je("cloud",Rm);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hm=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],wi=je("copy",Hm);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bm=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Nf=je("download",Bm);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qm=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],of=je("external-link",qm);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gm=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"M15 3v18",key:"14nvp0"}]],Ym=je("grid-3x3",Gm);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qm=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],Xm=je("info",Qm);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zm=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]],Vm=je("key-round",Zm);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $m=[["path",{d:"m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4",key:"g0fldk"}],["path",{d:"m21 2-9.6 9.6",key:"1j0ho8"}],["circle",{cx:"7.5",cy:"15.5",r:"5.5",key:"yqb3hr"}]],Km=je("key",$m);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jm=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Wm=je("layers",Jm);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fm=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]],Im=je("layout-grid",Fm);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pm=[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]],eb=je("list",Pm);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tb=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1",key:"1mm8w8"}]],lb=je("lock-open",tb);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ab=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],Sf=je("lock",ab);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sb=[["path",{d:"M13 21h8",key:"1jsn5i"}],["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}]],sn=je("pen-line",sb);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nb=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],aa=je("plus",nb);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]],ji=je("printer",ib);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cb=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],Ni=je("refresh-cw",cb);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ob=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Si=je("rotate-ccw",ob);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],_i=je("search",rb);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ub=[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]],db=je("share-2",ub);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],xb=je("shield-check",fb);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=[["path",{d:"M10 8h4",key:"1sr2af"}],["path",{d:"M12 21v-9",key:"17s77i"}],["path",{d:"M12 8V3",key:"13r4qs"}],["path",{d:"M17 16h4",key:"h1uq16"}],["path",{d:"M19 12V3",key:"o1uvq1"}],["path",{d:"M19 21v-5",key:"qua636"}],["path",{d:"M3 14h4",key:"bcjad9"}],["path",{d:"M5 10V3",key:"cb8scm"}],["path",{d:"M5 21v-7",key:"1w1uti"}]],mb=je("sliders-vertical",hb);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],sl=je("sparkles",bb);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pb=[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]],gb=je("tag",pb);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vb=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],Tt=je("trash-2",vb);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yb=[["path",{d:"m16 11 2 2 4-4",key:"9rsbq5"}],["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],jb=je("user-check",yb);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],Io=je("user",Nb);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sb=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],zl=je("x",Sb);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],rf=je("zap",wb),_b=({activeTab:r,setActiveTab:T,totalClassesCount:j,activeLessonsThisWeekCount:u,onOpenQuickWizard:N,isEditAuthorized:D,onOpenAuthModal:Q,onLockEdit:H,gistId:R,onOpenGistModal:b,onExportBackup:propExportBackup,onRestoreBackup:propRestoreBackup})=>{
  const [headerNotice, setHeaderNotice] = _.useState(null);

  const triggerHeaderNotice = (msg, type = "success") => {
    setHeaderNotice({ msg, type });
    setTimeout(() => setHeaderNotice(null), 3500);
  };

  const handleHeaderRestore = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        if (data) {
          window.ClassTableBackup.validateBackup(data);
          if (typeof propRestoreBackup === "function") {
            propRestoreBackup(data, (applied) => {
              const sCount = (applied.schedules || []).length;
              const tCount = (applied.templates || []).length;
              triggerHeaderNotice(`🎉 成功恢复备份数据！已载入 ${sCount} 个班级排课与 ${tCount} 套课程体系模板。`, "success");
            });
          } else {
            triggerHeaderNotice("恢复功能不可用", "error");
          }
        } else {
          triggerHeaderNotice("所选文件格式不正确：未检测到有效的排课或模板备份数据 (.json)", "error");
        }
      } catch (err) {
        triggerHeaderNotice("读取备份文件失败: " + err.message, "error");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return s.jsxs("header", {
    className: "bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs",
    children: [
      headerNotice && s.jsxs("div", {
        className: `px-4 py-2 text-xs font-bold text-center text-white flex items-center justify-center space-x-2 animate-fadeIn ${
          headerNotice.type === "error" ? "bg-rose-600" : "bg-emerald-600"
        }`,
        children: [
          s.jsx(headerNotice.type === "error" ? yf : Ko, { className: "w-4 h-4 text-white" }),
          s.jsx("span", { children: headerNotice.msg })
        ]
      }),
      s.jsxs("div", {
        className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
        children: [
          s.jsxs("div", {
            className: "flex items-center justify-between h-16",
            children: [
              s.jsxs("div", {
                className: "flex items-center space-x-3 cursor-pointer",
                onClick: () => T("overview"),
                children: [
                  s.jsx("div", {
                    className: "w-10 h-10 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-md shadow-indigo-200",
                    children: "B"
                  }),
                  s.jsxs("div", {
                    children: [
                      s.jsxs("div", {
                        className: "flex items-center space-x-2",
                        children: [
                          s.jsxs("span", {
                            className: "font-extrabold text-lg text-slate-900 tracking-tight",
                            children: ["Beavers ", s.jsx("span", { className: "text-indigo-600", children: "Education" })]
                          }),
                          s.jsx("span", {
                            className: "bg-indigo-50 text-indigo-700 text-xs px-2.5 py-0.5 rounded-full font-semibold border border-indigo-100",
                            children: "比伯斯教育"
                          })
                        ]
                      }),
                      s.jsx("p", {
                        className: "text-xs text-slate-500 hidden sm:block",
                        children: "智能课程进度表与排课效率系统"
                      })
                    ]
                  })
                ]
              }),
              s.jsxs("div", {
                className: "hidden xl:flex items-center space-x-6 text-xs text-slate-600 bg-slate-50 py-1.5 px-3.5 rounded-full border border-slate-200",
                children: [
                  s.jsxs("div", {
                    className: "flex items-center space-x-1.5",
                    children: [
                      s.jsx("span", { className: "w-2 h-2 rounded-full bg-indigo-500 animate-pulse" }),
                      s.jsx("span", { children: "在培班级:" }),
                      s.jsxs("span", { className: "font-bold text-slate-800 text-sm", children: [j, " 个"] })
                    ]
                  }),
                  s.jsx("div", { className: "h-3 w-px bg-slate-300" }),
                  s.jsxs("div", {
                    className: "flex items-center space-x-1.5",
                    children: [
                      s.jsx("span", { children: "本月销课:" }),
                      s.jsxs("span", { className: "font-bold text-indigo-600 text-sm", children: [u, " 节"] })
                    ]
                  })
                ]
              }),
              s.jsxs("div", {
                className: "flex items-center space-x-2 sm:space-x-2.5",
                children: [
                  s.jsxs("button", {
                    onClick: b,
                    className: `inline-flex items-center space-x-1.5 text-xs font-bold px-3 py-1.5 rounded-full border transition-all ${
                      R ? "bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100" : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`,
                    title: "配置 GitHub Gist 云存储与在线共享",
                    children: [
                      s.jsx(jf, { className: `w-3.5 h-3.5 ${R ? "text-emerald-600" : "text-slate-500"}` }),
                      s.jsx("span", { className: "hidden sm:inline", children: R ? "云数据已关联" : "云端 Gist 同步" }),
                      s.jsx("span", { className: "sm:hidden", children: "云同步" })
                    ]
                  }),
                  // 一键导入恢复按钮
                  s.jsxs("label", {
                    className: "inline-flex items-center space-x-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 hover:bg-indigo-100 hover:border-indigo-300 transition-all shadow-2xs cursor-pointer group",
                    title: "选择本地 .json 备份文件一键恢复系统数据",
                    children: [
                      s.jsx(Om, { className: "w-3.5 h-3.5 text-indigo-600 group-hover:scale-110 transition-transform" }),
                      s.jsx("span", { className: "hidden md:inline", children: "一键导入恢复" }),
                      s.jsx("span", { className: "md:hidden", children: "导入" }),
                      s.jsx("input", {
                        type: "file",
                        accept: ".json",
                        className: "hidden",
                        onChange: handleHeaderRestore
                      })
                    ]
                  }),
                  // 一键本地备份按钮
                  s.jsxs("button", {
                    type: "button",
                    onClick: () => {
                      if (typeof propExportBackup === "function") {
                        propExportBackup();
                      } else {
                        try {
                          const payload = {
                            version: "1.0.0",
                            exportedAt: new Date().toLocaleString(),
                            exportTimestamp: new Date().toISOString(),
                            system: "Beavers Education 课程进度表管理系统",
                            schedules: JSON.parse(localStorage.getItem("beavers_schedules") || "[]"),
                            templates: JSON.parse(localStorage.getItem("beavers_templates") || "[]"),
                            levels: JSON.parse(localStorage.getItem("beavers_levels") || "[]"),
                            holidays: JSON.parse(localStorage.getItem("beavers_holidays") || "[]"),
                            teachers: JSON.parse(localStorage.getItem("beavers_teachers") || "[]"),
                            customTextbooks: JSON.parse(localStorage.getItem("beavers_custom_textbooks") || "[]")
                          };
                          const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8;" });
                          const url = URL.createObjectURL(blob);
                          const a = document.createElement("a");
                          const dateStr = new Date().toISOString().split("T")[0];
                          a.setAttribute("href", url);
                          a.setAttribute("download", `Beavers_排课系统全量备份_${dateStr}.json`);
                          document.body.appendChild(a);
                          a.click();
                          document.body.removeChild(a);
                          URL.revokeObjectURL(url);
                        } catch (e) {
                          console.error("Backup failed", e);
                        }
                      }
                    },
                    className: "inline-flex items-center space-x-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100 hover:border-slate-300 transition-all shadow-2xs group",
                    title: "一键导出排课系统全量备份到本地 (.json)",
                    children: [
                      s.jsx(Nf, { className: "w-3.5 h-3.5 text-slate-500 group-hover:text-indigo-600 transition-colors" }),
                      s.jsx("span", { className: "hidden md:inline", children: "一键本地备份" }),
                      s.jsx("span", { className: "md:hidden", children: "备份" })
                    ]
                  }),
                  D ? s.jsxs("button", {
                    onClick: H,
                    className: "inline-flex items-center space-x-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 transition-all group",
                    title: "已解锁修改权限 (点击可重新上锁)",
                    children: [
                      s.jsx(lb, { className: "w-3.5 h-3.5 text-emerald-600 group-hover:text-rose-600" }),
                      s.jsx("span", { className: "hidden sm:inline", children: "编辑已解锁" }),
                      s.jsx("span", { className: "sm:hidden", children: "已解锁" })
                    ]
                  }) : s.jsxs("button", {
                    onClick: Q,
                    className: "inline-flex items-center space-x-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 transition-all shadow-2xs",
                    title: "当前为只读模式，点击解锁编辑权限",
                    children: [
                      s.jsx(Sf, { className: "w-3.5 h-3.5 text-amber-600 animate-pulse" }),
                      s.jsxs("span", {
                        children: ["只读模式 ", s.jsx("span", { className: "text-[10px] underline font-normal ml-0.5", children: "解锁" })]
                      })
                    ]
                  }),
                  s.jsxs("button", {
                    onClick: N,
                    className: "inline-flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold text-xs sm:text-sm px-3.5 sm:px-4 py-2 rounded-full shadow-lg shadow-indigo-200 transition-all focus:ring-2 focus:ring-indigo-500/20",
                    children: [
                      s.jsx(sl, { className: "w-4 h-4 text-amber-300" }),
                      s.jsx("span", { children: "新建班级" })
                    ]
                  })
                ]
              })
            ]
          }),
          s.jsxs("div", {
            className: "flex space-x-1 sm:space-x-3 overflow-x-auto no-scrollbar border-t border-slate-100 pt-2 pb-2 text-sm",
            children: [
              s.jsxs("button", {
                onClick: () => T("overview"),
                className: `flex items-center space-x-2 px-3.5 py-1.5 rounded-full font-semibold transition-colors whitespace-nowrap text-xs ${
                  r === "overview" ? "bg-indigo-600 text-white shadow-xs" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`,
                children: [
                  s.jsx(Im, { className: "w-4 h-4" }),
                  s.jsx("span", { children: "月度班级进度总览" }),
                  s.jsx("span", {
                    className: `text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                      r === "overview" ? "bg-indigo-500 text-white" : "bg-indigo-100 text-indigo-700"
                    }`,
                    children: "首页"
                  })
                ]
              }),
              s.jsxs("button", {
                onClick: () => T("schedules"),
                className: `flex items-center space-x-2 px-3.5 py-1.5 rounded-full font-semibold transition-colors whitespace-nowrap text-xs ${
                  r === "schedules" ? "bg-indigo-50 text-indigo-600 border border-indigo-100" : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                }`,
                children: [
                  s.jsx(Nt, { className: "w-4 h-4" }),
                  s.jsx("span", { children: "班级课表与列表" })
                ]
              }),
              s.jsxs("button", {
                onClick: () => T("exams"),
                className: `flex items-center space-x-2 px-3.5 py-1.5 rounded-full font-semibold transition-colors whitespace-nowrap text-xs ${r === "exams" ? "bg-rose-50 text-rose-700 border border-rose-200" : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"}`,
                children: [s.jsx(rs, { className: "w-4 h-4" }), s.jsx("span", { children: "单元测试安排" })]
              }),
              s.jsxs("button", {
                onClick: () => T("templates"),
                className: `flex items-center space-x-2 px-3.5 py-1.5 rounded-full font-semibold transition-colors whitespace-nowrap text-xs ${
                  r === "templates" ? "bg-indigo-50 text-indigo-600 border border-indigo-100" : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                }`,
                children: [
                  s.jsx(pm, { className: "w-4 h-4 text-indigo-500" }),
                  s.jsx("span", { children: "课程体系与模板库" })
                ]
              }),
              s.jsxs("button", {
                onClick: () => T("wizard"),
                className: `flex items-center space-x-2 px-3.5 py-1.5 rounded-full font-semibold transition-colors whitespace-nowrap text-xs ${
                  r === "wizard" ? "bg-indigo-50 text-indigo-600 border border-indigo-100" : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                }`,
                children: [
                  s.jsx(sl, { className: "w-4 h-4 text-amber-500" }),
                  s.jsx("span", { children: "排课向导 (自动建表)" })
                ]
              }),
              s.jsxs("button", {
                onClick: () => T("calendar"),
                className: `flex items-center space-x-2 px-3.5 py-1.5 rounded-full font-semibold transition-colors whitespace-nowrap text-xs ${
                  r === "calendar" ? "bg-indigo-50 text-indigo-600 border border-indigo-100" : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                }`,
                children: [
                  s.jsx(jm, { className: "w-4 h-4" }),
                  s.jsx("span", { children: "机构全景日历" })
                ]
              }),
              s.jsxs("button", {
                onClick: () => T("holidays"),
                className: `flex items-center space-x-2 px-3.5 py-1.5 rounded-full font-semibold transition-colors whitespace-nowrap text-xs ${
                  r === "holidays" ? "bg-indigo-50 text-indigo-600 border border-indigo-100" : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                }`,
                children: [
                  s.jsx(rs, { className: "w-4 h-4" }),
                  s.jsx("span", { children: "节假日与停课" })
                ]
              }),
              s.jsxs("button", {
                onClick: () => T("teachers"),
                className: `flex items-center space-x-2 px-3.5 py-1.5 rounded-full font-semibold transition-colors whitespace-nowrap text-xs ${
                  r === "teachers" ? "bg-indigo-50 text-indigo-600 border border-indigo-100" : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                }`,
                children: [
                  s.jsx(jb, { className: "w-4 h-4" }),
                  s.jsx("span", { children: "授课教师协同" })
                ]
              })
            ]
          })
        ]
      })
    ]
  });
},Tb=({schedules:r,templates:T,teachers:j,onSelectSchedule:u,onOpenWizard:N,onUpdateLessonStatus:D,onExportBackup:propExportBackup,onRestoreBackup:propRestoreBackup})=>{
  const [hideEmptyMonth, setHideEmptyMonth] = _.useState(true);
  const Q = _.useMemo(() => {
    const y = new Date;
    return { year: y.getFullYear(), month: y.getMonth() };
  }, []);

  const [H, R] = _.useState(Q.year);
  const [b, X] = _.useState(Q.month);
  const [S, Z] = _.useState("all");
  const [selectedTextbook, setSelectedTextbook] = _.useState("all");
  const [V, ie] = _.useState("all");
  const [Y, ae] = _.useState("");
  const [J, de] = _.useState(null);
  const [B, F] = _.useState("");
  const [ve, xe] = _.useState("");
  const [I, me] = _.useState("");

  // Extract all available textbooks from templates and schedules
  const allAvailableTextbooks = _.useMemo(() => {
    const set = new Set();
    if (Array.isArray(T)) {
      T.forEach(t => {
        if (t.textbook && t.textbook.trim()) set.add(t.textbook.trim());
      });
    }
    if (Array.isArray(r)) {
      r.forEach(s => {
        const tb = s.textbook || (T && T.find(t => t.id === s.templateId)?.textbook);
        if (tb && tb.trim()) set.add(tb.trim());
      });
    }
    return Array.from(set).sort();
  }, [T, r]);

  // Notice toast state
  const [notice, setNotice] = _.useState("");
  const [noticeType, setNoticeType] = _.useState("success");

  const showNotice = (msg, type = "success") => {
    setNotice(msg);
    setNoticeType(type);
    setTimeout(() => setNotice(""), 3500);
  };

  // Local Backup Restore State & Handlers
  const [restoreConfirmData, setRestoreConfirmData] = _.useState(null);
  const restoreFileInputRef = _.useRef(null);

  const handleTriggerRestoreFile = () => {
    if (restoreFileInputRef.current) {
      restoreFileInputRef.current.click();
    }
  };

  const handleRestoreFileSelected = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (parsed) {
          window.ClassTableBackup.validateBackup(parsed);
          setRestoreConfirmData(parsed);
        } else {
          showNotice("所选文件格式不正确：未检测到有效的排课或模板备份数据 (.json)", "error");
        }
      } catch (err) {
        showNotice("读取并解析备份文件失败: " + err.message, "error");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleExecuteRestore = () => {
    if (!restoreConfirmData) return;
    try {
      if (typeof propRestoreBackup === "function") {
        propRestoreBackup(restoreConfirmData, (applied) => {
          const sCount = (applied.schedules || []).length;
          const tCount = (applied.templates || []).length;
          showNotice(`🎉 成功从本地备份恢复数据！已载入 ${sCount} 个班级排课与 ${tCount} 套课程体系模板。`, "success");
        });
      } else {
        showNotice("恢复功能不可用", "error");
      }
      setRestoreConfirmData(null);
    } catch (err) {
      showNotice("恢复备份失败: " + err.message, "error");
    }
  };

  // Excel Export with Date Range state
  const [isExportExcelModalOpen, setIsExportExcelModalOpen] = _.useState(false);
  const [exportStartDate, setExportStartDate] = _.useState(() => {
    const mStr = String(Q.month + 1).padStart(2, "0");
    return `${Q.year}-${mStr}-01`;
  });
  const [exportEndDate, setExportEndDate] = _.useState(() => {
    const mStr = String(Q.month + 1).padStart(2, "0");
    const lastDay = new Date(Q.year, Q.month + 1, 0).getDate();
    return `${Q.year}-${mStr}-${String(lastDay).padStart(2, "0")}`;
  });
  const [exportTeacherFilter, setExportTeacherFilter] = _.useState("all");
  const [exportTextbookFilter, setExportTextbookFilter] = _.useState("all");
  const [exportClassScope, setExportClassScope] = _.useState("all");
  const [includeStatus, setIncludeStatus] = _.useState({
    completed: true,
    scheduled: true,
    cancelled: false,
    makeup: true
  });
  const [presetRangeKey, setPresetRangeKey] = _.useState("currentMonth");

  // Keep default export range in sync when user navigates months
  _.useEffect(() => {
    if (presetRangeKey === "currentMonth") {
      const mStr = String(b + 1).padStart(2, "0");
      const lastDay = new Date(H, b + 1, 0).getDate();
      setExportStartDate(`${H}-${mStr}-01`);
      setExportEndDate(`${H}-${mStr}-${String(lastDay).padStart(2, "0")}`);
    }
  }, [H, b, presetRangeKey]);

  const applyPresetRange = (key) => {
    setPresetRangeKey(key);
    if (key === "currentMonth") {
      const mStr = String(b + 1).padStart(2, "0");
      const lastDay = new Date(H, b + 1, 0).getDate();
      setExportStartDate(`${H}-${mStr}-01`);
      setExportEndDate(`${H}-${mStr}-${String(lastDay).padStart(2, "0")}`);
    } else if (key === "nextMonth") {
      const nextYear = b === 11 ? H + 1 : H;
      const nextMonth = b === 11 ? 0 : b + 1;
      const mStr = String(nextMonth + 1).padStart(2, "0");
      const lastDay = new Date(nextYear, nextMonth + 1, 0).getDate();
      setExportStartDate(`${nextYear}-${mStr}-01`);
      setExportEndDate(`${nextYear}-${mStr}-${String(lastDay).padStart(2, "0")}`);
    } else if (key === "quarter") {
      const startMStr = String(b + 1).padStart(2, "0");
      const endYear = (b + 2) >= 12 ? H + 1 : H;
      const endMonth = (b + 2) % 12;
      const endMStr = String(endMonth + 1).padStart(2, "0");
      const lastDay = new Date(endYear, endMonth + 1, 0).getDate();
      setExportStartDate(`${H}-${startMStr}-01`);
      setExportEndDate(`${endYear}-${endMStr}-${String(lastDay).padStart(2, "0")}`);
    } else if (key === "currentYear") {
      setExportStartDate(`${H}-01-01`);
      setExportEndDate(`${H}-12-31`);
    } else if (key === "all") {
      let allDates = [];
      r.forEach(sched => (sched.lessons || []).forEach(l => { if (l.date) allDates.push(l.date); }));
      if (allDates.length > 0) {
        allDates.sort();
        setExportStartDate(allDates[0]);
        setExportEndDate(allDates[allDates.length - 1]);
      } else {
        setExportStartDate(`${H}-01-01`);
        setExportEndDate(`${H}-12-31`);
      }
    }
  };

  const O = () => { b === 0 ? (R(H - 1), X(11)) : X(b - 1); };
  const Me = () => { b === 11 ? (R(H + 1), X(0)) : X(b + 1); };
  const pe = () => { const y = new Date; R(y.getFullYear()); X(y.getMonth()); };

  const ye = _.useMemo(() => {
    const y = new Date(H, b + 1, 0).getDate(),
      K = [],
      ce = new Date().toISOString().split("T")[0],
      te = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
    for (let d = 1; d <= y; d++) {
      const C = new Date(H, b, d),
        $ = C.getFullYear(),
        W = String(C.getMonth() + 1).padStart(2, "0"),
        G = String(d).padStart(2, "0"),
        he = `${$}-${W}-${G}`,
        Ne = C.getDay(),
        Ve = Ne === 0 || Ne === 6;
      K.push({ dayNum: d, dateStr: he, dayOfWeekStr: te[Ne], isWeekend: Ve, isToday: he === ce });
    }
    return K;
  }, [H, b]);

  const P = _.useMemo(() => {
    const currentMonthStr = `${H}-${String(b + 1).padStart(2, "0")}`;
    return r.filter(y => {
      const classTextbook = y.textbook || (T && T.find(t => t.id === y.templateId)?.textbook) || "未设教材";
      const textbookMatch = selectedTextbook === "all" || classTextbook === selectedTextbook;
      const K = S === "all" || y.teacher === S,
        ce = V === "all" || y.levelName.includes(V),
        te = Y === "" || y.className.toLowerCase().includes(Y.toLowerCase()) || y.teacher.toLowerCase().includes(Y.toLowerCase()) || y.classroom.toLowerCase().includes(Y.toLowerCase()) || classTextbook.toLowerCase().includes(Y.toLowerCase()),
        hasLessons = y.lessons && y.lessons.some(d => d.date && d.date.startsWith(currentMonthStr));
      return textbookMatch && K && ce && te && (!hideEmptyMonth || hasLessons);
    });
  }, [r, S, selectedTextbook, V, Y, H, b, hideEmptyMonth, T]);

  const se = _.useMemo(() => {
    const y = `${H}-${String(b + 1).padStart(2, "0")}`;
    let K = 0, ce = 0;
    P.forEach(te => {
      te.lessons.forEach(d => {
        d.date.startsWith(y) && (K++, d.status === "completed" && ce++);
      });
    });
    return { activeClasses: P.length, totalLessonsThisMonth: K, completedLessonsThisMonth: ce, scheduledLessonsThisMonth: K - ce };
  }, [P, H, b]);

  const _e = (y, K) => {
    de({ schedule: y, lesson: K });
    me(K.lessonCode);
    F(K.topic);
    xe(K.note || "");
  };

  const A = () => {
    J && (D(J.schedule.id, J.lesson.id, J.lesson.status, ve, B, I), de(null));
  };

  // Filter lessons for Excel Overview Export
  const exportMatchingLessons = _.useMemo(() => {
    if (!exportStartDate || !exportEndDate) return [];
    const sourceSchedules = exportClassScope === "current" ? P : r;
    const list = [];
    sourceSchedules.forEach(sched => {
      const classTextbook = sched.textbook || (T && T.find(t => t.id === sched.templateId)?.textbook) || "未设教材";
      (sched.lessons || []).forEach(les => {
        if (exportTextbookFilter !== "all" && (les.textbook || classTextbook) !== exportTextbookFilter) return;
        if (!les.date) return;
        if (les.date < exportStartDate || les.date > exportEndDate) return;
        const teacherMatch = exportTeacherFilter === "all" || les.teacher === exportTeacherFilter || sched.teacher === exportTeacherFilter;
        if (!teacherMatch) return;
        if (les.status && includeStatus[les.status] === false) return;
        list.push({
          scheduleId: sched.id,
          className: sched.className,
          levelName: sched.levelName || "",
          textbook: les.textbook || classTextbook,
          classFrequency: sched.frequency === "1x_week" ? "一周一次" : sched.frequency === "2x_week" ? "一周两次" : "多频/自定义",
          lessonId: les.id,
          lessonIndex: les.lessonIndex,
          date: les.date,
          dayOfWeekStr: les.dayOfWeekStr || "",
          timeSlot: les.timeSlot || "",
          unit: les.unit || "",
          lessonCode: les.lessonCode || `第${les.lessonIndex}次`,
          topic: les.topic || "",
          teacher: les.teacher || sched.teacher || "",
          classroom: les.classroom || sched.classroom || "",
          status: les.status || "scheduled",
          note: les.note || ""
        });
      });
    });

    list.sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      if (a.timeSlot !== b.timeSlot) return a.timeSlot.localeCompare(b.timeSlot);
      return a.className.localeCompare(b.className);
    });
    return list;
  }, [r, P, exportClassScope, exportStartDate, exportEndDate, exportTeacherFilter, exportTextbookFilter, includeStatus, T]);

  const exportStats = _.useMemo(() => {
    const totalLessons = exportMatchingLessons.length;
    const uniqueClasses = new Set(exportMatchingLessons.map(x => x.className)).size;
    const uniqueTeachers = new Set(exportMatchingLessons.map(x => x.teacher).filter(Boolean)).size;
    const uniqueTextbooks = new Set(exportMatchingLessons.map(x => x.textbook).filter(Boolean)).size;
    const completed = exportMatchingLessons.filter(x => x.status === "completed").length;
    const scheduled = exportMatchingLessons.filter(x => x.status === "scheduled").length;
    const cancelled = exportMatchingLessons.filter(x => x.status === "cancelled").length;
    const makeup = exportMatchingLessons.filter(x => x.status === "makeup").length;
    return { totalLessons, uniqueClasses, uniqueTeachers, uniqueTextbooks, completed, scheduled, cancelled, makeup };
  }, [exportMatchingLessons]);

  // One-click local backup
  const handleExportBackup = () => {
    try {
      let backupPayload;
      if (typeof propExportBackup === "function") {
        backupPayload = propExportBackup();
      }
      if (!backupPayload) {
        let storedTemplates = T, storedLevels = [], storedHolidays = [], storedCustomTextbooks = [];
        try { storedTemplates = JSON.parse(localStorage.getItem("beavers_templates") || "null") || T; } catch(e){}
        try { storedLevels = JSON.parse(localStorage.getItem("beavers_levels") || "null") || []; } catch(e){}
        try { storedHolidays = JSON.parse(localStorage.getItem("beavers_holidays") || "null") || []; } catch(e){}
        try { storedCustomTextbooks = JSON.parse(localStorage.getItem("beavers_custom_textbooks") || "null") || []; } catch(e){}
        backupPayload = {
          version: "1.0.0",
          exportedAt: new Date().toLocaleString(),
          exportTimestamp: new Date().toISOString(),
          system: "Beavers Education 课程进度表管理系统",
          schedules: r,
          templates: storedTemplates,
          levels: storedLevels,
          holidays: storedHolidays,
          teachers: j,
          customTextbooks: storedCustomTextbooks
        };
        const jsonString = JSON.stringify(backupPayload, null, 2);
        const blob = new Blob([jsonString], { type: "application/json;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        const dateStr = new Date().toISOString().split("T")[0];
        a.setAttribute("href", url);
        a.setAttribute("download", `Beavers_排课系统全量备份_${dateStr}.json`);
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }
      showNotice(`✅ 全量备份已成功导出到本地！已保存 ${r.length} 个班级排课及系统数据的完整 JSON 备份文件。`, "success");
    } catch (err) {
      console.error("Backup export failed:", err);
      showNotice("❌ 导出备份失败: " + err.message, "error");
    }
  };

  // Download Overview Excel CSV
  const handleDownloadOverviewExcel = () => {
    if (exportMatchingLessons.length === 0) {
      showNotice("⚠️ 当前选定时间区间（" + exportStartDate + " 至 " + exportEndDate + "）或筛选条件下暂无课次，请调整起止日期或勾选包含状态后再导出！", "error");
      return;
    }

    const statusLabels = {
      completed: "已上课",
      scheduled: "待上课",
      cancelled: "停课/调休",
      makeup: "补课"
    };

    const escapeCell = (val) => {
      if (val === null || val === undefined) return '""';
      const str = String(val).replace(/"/g, '""');
      return `"${str}"`;
    };

    const metaRows = [
      [`Beavers Education (比伯斯教育) - 班级排课总览表`],
      [`导出时间区间:`, `${exportStartDate} 至 ${exportEndDate}`],
      [`筛选教材版本:`, exportTextbookFilter === "all" ? "全部教材" : exportTextbookFilter],
      [`筛选授课教师:`, exportTeacherFilter === "all" ? "全部教师" : exportTeacherFilter],
      [`导出时间:`, new Date().toLocaleString()],
      [`统计概览:`, `覆盖班级: ${exportStats.uniqueClasses} 个`, `涵盖教材: ${exportStats.uniqueTextbooks} 种`, `总课次: ${exportStats.totalLessons} 节`, `已上课: ${exportStats.completed} 节`, `待上课: ${exportStats.scheduled} 节`, `涉及教师: ${exportStats.uniqueTeachers} 位`],
      []
    ];

    const headers = [
      "序号",
      "上课日期",
      "星期",
      "上课时间段",
      "班级名称",
      "授课教师",
      "教材版本",
      "课次序号",
      "课程代码",
      "教学主题与内容安排",
      "教室",
      "课次状态",
      "课后学情备注"
    ];

    const dataRows = exportMatchingLessons.map((item, idx) => [
      idx + 1,
      item.date,
      item.dayOfWeekStr,
      escapeCell(item.timeSlot),
      escapeCell(item.className),
      escapeCell(item.teacher),
      escapeCell(item.textbook || "未设教材"),
      `第${item.lessonIndex}次`,
      escapeCell(item.lessonCode),
      escapeCell(item.topic),
      escapeCell(item.classroom),
      statusLabels[item.status] || item.status,
      escapeCell(item.note)
    ]);

    const csvContent = "\uFEFF" + [
      ...metaRows.map(row => row.join(",")),
      headers.join(","),
      ...dataRows.map(row => row.join(","))
    ].join("\r\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const downloadUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.setAttribute("href", downloadUrl);
    a.setAttribute("download", `Beavers_排课总览_${exportStartDate}_至_${exportEndDate}.csv`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(downloadUrl);

    setIsExportExcelModalOpen(false);
    showNotice(`🎉 已成功导出排课总览 Excel 表格（${exportStartDate} 至 ${exportEndDate}），共包含 ${exportStats.totalLessons} 节课次数据！`, "success");
  };

  return s.jsxs("div", {
    className: "space-y-5 pb-12",
    children: [
      // Notification banner
      notice && s.jsxs("div", {
        className: `px-4 py-2.5 rounded-xl text-xs font-bold shadow-md flex items-center justify-between animate-fadeIn ${
          noticeType === "error" ? "bg-rose-600 text-white" : "bg-emerald-600 text-white"
        }`,
        children: [
          s.jsxs("div", {
            className: "flex items-center space-x-2",
            children: [
              s.jsx(noticeType === "error" ? yf : Ko, { className: "w-4 h-4 text-white/90" }),
              s.jsx("span", { children: notice })
            ]
          }),
          s.jsx("button", { onClick: () => setNotice(""), className: "text-white/80 hover:text-white font-bold text-sm px-1", children: "✕" })
        ]
      }),

      // Header Banner
      s.jsxs("div", {
        className: "bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4",
        children: [
          s.jsxs("div", {
            children: [
              s.jsxs("div", {
                className: "flex items-center space-x-2 text-xs text-indigo-600 font-bold uppercase tracking-wider mb-1",
                children: [
                  s.jsx(sl, { className: "w-4 h-4 text-amber-500" }),
                  s.jsx("span", { children: "Beavers Education 运营视图" })
                ]
              }),
              s.jsxs("h1", {
                className: "text-xl font-black text-slate-900 tracking-tight flex items-center space-x-3",
                children: [
                  s.jsx("span", { children: "月度班级进度总览矩阵" }),
                  s.jsxs("span", {
                    className: "text-xs bg-indigo-50 text-indigo-700 font-bold px-2.5 py-0.5 rounded-full border border-indigo-100 font-mono",
                    children: [H, "年", b + 1, "月"]
                  })
                ]
              }),
              s.jsx("p", {
                className: "text-xs text-slate-500 mt-1",
                children: "班级纵向横向陈列，展示本月每个班的课次安排、对应教学内容及上课状态，支持自定义时间区间导出 Excel 与一键本地备份。"
              })
            ]
          }),

          // Action Buttons Cluster - Highly Visible Export & Import Tools
          s.jsxs("div", {
            className: "flex flex-wrap items-center gap-3 shrink-0",
            children: [
              // Hidden file input for restore
              s.jsx("input", {
                type: "file",
                ref: restoreFileInputRef,
                accept: ".json",
                className: "hidden",
                onChange: handleRestoreFileSelected
              }),

              // 1. Super Prominent Export Excel Button
              s.jsxs("button", {
                type: "button",
                onClick: () => setIsExportExcelModalOpen(true),
                className: "relative group overflow-hidden bg-gradient-to-r from-emerald-600 via-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 active:scale-[0.98] text-white font-black text-xs px-4 py-2.5 rounded-xl shadow-md shadow-emerald-700/25 ring-2 ring-emerald-400/40 border border-emerald-500 transition-all flex items-center space-x-2.5 cursor-pointer",
                title: "自定义起止时间区间，导出排课总览与明细 Excel 表格",
                children: [
                  s.jsx("div", {
                    className: "w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center text-white shrink-0 shadow-2xs group-hover:scale-105 transition-transform",
                    children: s.jsx(Nf, { className: "w-4 h-4 text-white stroke-[2.5]" })
                  }),
                  s.jsxs("div", {
                    className: "text-left leading-tight",
                    children: [
                      s.jsxs("span", { className: "block text-xs font-black tracking-wide text-white flex items-center space-x-1.5", children: [
                        s.jsx("span", { children: "下载排课总览 Excel" }),
                        s.jsx("span", { className: "bg-white/25 text-emerald-100 text-[10px] px-1.5 py-0.2 rounded font-mono font-bold", children: "XLSX" })
                      ]}),
                      s.jsx("span", { className: "text-[10px] text-emerald-100/90 font-normal mt-0.5 block", children: "自定义区间 · 导出/下载总览表格" })
                    ]
                  })
                ]
              }),

              // 2. Clear One-Click Restore Local Backup Button
              s.jsxs("button", {
                type: "button",
                onClick: handleTriggerRestoreFile,
                className: "bg-indigo-50 hover:bg-indigo-100 text-indigo-950 border border-indigo-200 hover:border-indigo-300 font-bold text-xs px-3.5 py-2.5 rounded-xl shadow-2xs hover:shadow-xs transition-all flex items-center space-x-2 cursor-pointer group",
                title: "选择本地 .json 备份文件一键恢复系统数据",
                children: [
                  s.jsx("div", {
                    className: "w-7 h-7 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 group-hover:bg-indigo-200 transition-colors",
                    children: s.jsx(Om, { className: "w-4 h-4" })
                  }),
                  s.jsxs("div", {
                    className: "text-left leading-tight",
                    children: [
                      s.jsxs("span", { className: "block text-xs font-extrabold text-indigo-900 flex items-center space-x-1", children: [
                        s.jsx("span", { children: "一键导入恢复" }),
                        s.jsx("span", { className: "bg-indigo-200/60 text-indigo-800 text-[9px] px-1 rounded font-mono font-bold", children: "JSON" })
                      ]}),
                      s.jsx("span", { className: "text-[10px] text-indigo-600/80 font-normal mt-0.5 block", children: "读取本地备份覆盖" })
                    ]
                  })
                ]
              }),

              // 3. One-Click Local Backup Button
              s.jsxs("button", {
                type: "button",
                onClick: handleExportBackup,
                className: "bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 hover:border-slate-300 font-bold text-xs px-3.5 py-2.5 rounded-xl shadow-2xs hover:shadow-xs transition-all flex items-center space-x-2 cursor-pointer group",
                title: "一键导出全量排课与系统配置备份到本地 (.json)",
                children: [
                  s.jsx("div", {
                    className: "w-7 h-7 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0 group-hover:bg-slate-200 transition-colors",
                    children: s.jsx(Nf, { className: "w-4 h-4 group-hover:text-indigo-600" })
                  }),
                  s.jsxs("div", {
                    className: "text-left leading-tight",
                    children: [
                      s.jsx("span", { className: "block text-xs font-extrabold text-slate-800", children: "一键本地备份" }),
                      s.jsx("span", { className: "text-[10px] text-slate-500 font-normal mt-0.5 block", children: "下载全量备份数据" })
                    ]
                  })
                ]
              }),

              // 4. New Schedule Wizard Button
              s.jsxs("button", {
                type: "button",
                onClick: N,
                className: "bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md shadow-indigo-200 transition-all flex items-center space-x-2",
                children: [
                  s.jsx(sl, { className: "w-4 h-4 text-amber-300" }),
                  s.jsx("span", { children: "新建班级排课" })
                ]
              })
            ]
          })
        ]
      }),

      // Filters and Stats Bar
      s.jsxs("div", {
        className: "bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4",
        children: [
          s.jsxs("div", {
            className: "flex items-center space-x-3",
            children: [
              s.jsxs("div", {
                className: "flex items-center bg-slate-100 rounded-full p-1 border border-slate-200/80",
                children: [
                  s.jsx("button", {
                    onClick: O,
                    className: "p-1.5 hover:bg-white rounded-full text-slate-700 shadow-2xs transition-all",
                    title: "上一个月",
                    children: s.jsx(vf, { className: "w-4 h-4" })
                  }),
                  s.jsxs("span", {
                    className: "px-4 text-xs font-black text-slate-900 font-mono min-w-[100px] text-center",
                    children: [H, "年 ", b + 1, "月"]
                  }),
                  s.jsx("button", {
                    onClick: Me,
                    className: "p-1.5 hover:bg-white rounded-full text-slate-700 shadow-2xs transition-all",
                    title: "下一个月",
                    children: s.jsx(Fo, { className: "w-4 h-4" })
                  })
                ]
              }),
              s.jsxs("button", {
                onClick: pe,
                className: "px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-full transition-colors flex items-center space-x-1",
                children: [
                  s.jsx(rs, { className: "w-3.5 h-3.5 text-indigo-600" }),
                  s.jsx("span", { children: "回到本月" })
                ]
              })
            ]
          }),

          s.jsxs("div", {
            className: "flex flex-wrap items-center gap-2.5 text-xs",
            children: [
              s.jsxs("div", {
                className: `flex items-center space-x-1.5 px-3 py-1.5 rounded-full border transition-all shadow-2xs ${S !== "all" ? "bg-indigo-50/90 border-indigo-300 text-indigo-900 font-bold" : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300"}`,
                children: [
                  s.jsx(Io, { className: `w-3.5 h-3.5 ${S !== "all" ? "text-indigo-600" : "text-slate-400"}` }),
                  s.jsxs("select", {
                    value: S,
                    onChange: y => Z(y.target.value),
                    className: "bg-transparent font-bold focus:outline-none cursor-pointer",
                    children: [
                      s.jsx("option", { value: "all", children: "全部授课教师" }),
                      j.map(y => s.jsx("option", { value: y.name, children: y.name }, y.id))
                    ]
                  })
                ]
              }),
              s.jsxs("div", {
                className: `flex items-center space-x-1.5 px-3 py-1.5 rounded-full border transition-all shadow-2xs ${selectedTextbook !== "all" ? "bg-amber-50/90 border-amber-300 text-amber-900 font-bold" : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300"}`,
                title: "按教材版本维度筛选班级排课",
                children: [
                  s.jsx(Nt, { className: `w-3.5 h-3.5 ${selectedTextbook !== "all" ? "text-amber-700" : "text-amber-600"} shrink-0` }),
                  s.jsxs("select", {
                    value: selectedTextbook,
                    onChange: y => setSelectedTextbook(y.target.value),
                    className: "bg-transparent font-bold focus:outline-none cursor-pointer",
                    children: [
                      s.jsx("option", { value: "all", children: "全部教材版本" }),
                      allAvailableTextbooks.map(tbName => s.jsx("option", { value: tbName, children: tbName }, tbName))
                    ]
                  })
                ]
              }),
              s.jsxs("div", {
                className: "relative",
                children: [
                  s.jsx(_i, { className: "w-3.5 h-3.5 text-slate-400 absolute left-3 top-2" }),
                  s.jsx("input", {
                    type: "text",
                    value: Y,
                    onChange: y => ae(y.target.value),
                    placeholder: "搜索班级/教师/教材...",
                    className: "pl-8 pr-3 py-1.5 text-xs border border-slate-200 rounded-full bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 w-44"
                  })
                ]
              }),
              s.jsxs("label", {
                className: "flex items-center space-x-1.5 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200 cursor-pointer text-slate-700 font-semibold text-xs hover:bg-slate-100 transition-colors select-none",
                children: [
                  s.jsx("input", {
                    type: "checkbox",
                    checked: hideEmptyMonth,
                    onChange: y => setHideEmptyMonth(y.target.checked),
                    className: "rounded text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5"
                  }),
                  s.jsx("span", { children: "自动隐藏当月无课班级" })
                ]
              }),
              (selectedTextbook !== "all" || S !== "all" || Y !== "") && s.jsx("button", {
                type: "button",
                onClick: () => {
                  setSelectedTextbook("all");
                  Z("all");
                  ae("");
                },
                className: "text-[11px] text-indigo-600 hover:text-indigo-800 underline font-bold cursor-pointer px-1 py-0.5",
                children: "清除筛选"
              })
            ]
          }),

          s.jsxs("div", {
            className: "flex items-center space-x-4 border-t lg:border-t-0 pt-3 lg:pt-0 border-slate-100 text-xs",
            children: [
              s.jsxs("div", {
                className: "text-center",
                children: [
                  s.jsx("span", { className: "text-[10px] text-slate-400 block font-bold", children: "在读班级" }),
                  s.jsxs("span", { className: "font-extrabold text-slate-900", children: [se.activeClasses, " 个"] })
                ]
              }),
              s.jsx("div", { className: "h-6 w-px bg-slate-200" }),
              s.jsxs("div", {
                className: "text-center",
                children: [
                  s.jsx("span", { className: "text-[10px] text-slate-400 block font-bold", children: "本月排课" }),
                  s.jsxs("span", { className: "font-extrabold text-indigo-600", children: [se.totalLessonsThisMonth, " 节"] })
                ]
              }),
              s.jsx("div", { className: "h-6 w-px bg-slate-200" }),
              s.jsxs("button", {
                type: "button",
                onClick: () => setIsExportExcelModalOpen(true),
                className: "px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold text-xs rounded-full transition-all shadow-2xs hover:shadow-xs flex items-center space-x-1.5 cursor-pointer shrink-0",
                title: "打开排课总览 Excel 表格下载与筛选对话框",
                children: [
                  s.jsx(Nf, { className: "w-3.5 h-3.5 text-emerald-600" }),
                  s.jsx("span", { children: "下载排课总览 Excel" })
                ]
              })
            ]
          })
        ]
      }),

      // Schedule Matrix Table
      s.jsx("div", {
        className: "bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden",
        children: P.length === 0 ? s.jsxs("div", {
          className: "p-12 text-center text-slate-400 space-y-2",
          children: [
            s.jsx(rs, { className: "w-10 h-10 mx-auto text-slate-300" }),
            s.jsx("p", { className: "font-bold text-sm text-slate-600", children: "暂无符合条件的班级排课数据" }),
            s.jsx("p", { className: "text-xs", children: "请通过“新建班级排课”创建新班级，或调整筛选条件。" })
          ]
        }) : s.jsx("div", {
          className: "overflow-x-auto relative max-h-[750px] no-scrollbar",
          children: s.jsxs("table", {
            className: "w-full text-left border-collapse border-spacing-0",
            children: [
              s.jsx("thead", {
                className: "bg-slate-50 sticky top-0 z-20 shadow-xs border-b border-slate-200",
                children: s.jsxs("tr", {
                  children: [
                    s.jsx("th", {
                      className: "sticky left-0 z-30 bg-slate-100 p-3 min-w-[210px] w-[210px] border-r border-slate-200 font-bold text-xs text-slate-700 shadow-xs",
                      children: s.jsxs("div", {
                        className: "flex items-center justify-between",
                        children: [
                          s.jsx("span", { children: "班级 / 教师 / 教材" }),
                          s.jsxs("span", { className: "text-[10px] font-mono text-slate-400", children: [b + 1, "月 (共", ye.length, "天)"] })
                        ]
                      })
                    }),
                    ye.map(y => s.jsxs("th", {
                      className: `p-2 min-w-[125px] max-w-[130px] border-r border-slate-200 text-center font-mono ${
                        y.isToday ? "bg-indigo-100/80 text-indigo-900 border-indigo-300" : y.isWeekend ? "bg-slate-100/60 text-slate-700" : "bg-slate-50 text-slate-600"
                      }`,
                      children: [
                        s.jsx("div", { className: "text-[10px] font-bold uppercase tracking-wider", children: y.dayOfWeekStr }),
                        s.jsxs("div", { className: "text-sm font-black mt-0.5", children: [y.dayNum, " 日"] }),
                        y.isToday && s.jsx("span", {
                          className: "inline-block mt-0.5 bg-indigo-600 text-white text-[9px] px-1.5 rounded-full font-sans font-bold",
                          children: "Today"
                        })
                      ]
                    }, y.dateStr))
                  ]
                })
              }),
              s.jsx("tbody", {
                className: "divide-y divide-slate-200",
                children: P.map(y => {
                  const K = y.lessons.filter(te => te.status === "completed").length,
                    ce = y.totalLessons;
                  return s.jsxs("tr", {
                    className: "hover:bg-slate-50/50 transition-colors",
                    children: [
                      s.jsx("td", {
                        className: "sticky left-0 z-10 bg-white border-r border-slate-200 p-3 shadow-xs",
                        children: s.jsxs("div", {
                          className: "space-y-1.5",
                          children: [
                            s.jsxs("div", {
                              className: "flex items-center justify-between cursor-pointer group",
                              onClick: () => u(y),
                              title: `点击查看 ${y.className} 班级排课明细`,
                              children: [
                                s.jsx("span", {
                                  className: "font-black text-xs text-slate-900 group-hover:text-indigo-600 group-hover:underline truncate max-w-[155px]",
                                  children: y.className
                                }),
                                s.jsx(of, { className: "w-3 h-3 text-slate-300 group-hover:text-indigo-600 shrink-0" })
                              ]
                            }),
                            s.jsxs("div", {
                              className: "space-y-1 text-[11px]",
                              children: [
                                s.jsxs("div", {
                                  className: "flex items-center space-x-1.5 text-slate-700 font-semibold truncate",
                                  title: `教师: ${y.teacher}`,
                                  children: [
                                    s.jsx(Io, { className: "w-3 h-3 text-indigo-500 shrink-0" }),
                                    s.jsxs("span", { className: "truncate", children: ["教师: ", y.teacher] })
                                  ]
                                }),
                                s.jsxs("div", {
                                  className: "flex items-center space-x-1.5 text-amber-900 bg-amber-50/90 border border-amber-200/80 px-1.5 py-0.5 rounded text-[10px] font-bold truncate max-w-[195px]",
                                  title: window.ClassTableTextbook.current(y).textbook,
                                  children: [
                                    s.jsx(Nt, { className: "w-3 h-3 text-amber-600 shrink-0" }),
                                    s.jsxs("span", { className: "truncate", children: [window.ClassTableTextbook.current(y).upcoming ? "即将使用: " : "当前教材: ", window.ClassTableTextbook.current(y).textbook] })
                                  ]
                                })
                              ]
                            }),
                            s.jsxs("div", {
                              className: "flex items-center justify-between text-[10px] text-slate-400 font-mono pt-1 border-t border-slate-100",
                              children: [
                                s.jsx("span", { children: "进度:" }),
                                s.jsxs("span", { className: "font-bold text-slate-700", children: [K, "/", ce] }),
                                s.jsxs("span", { className: "text-indigo-600 font-bold", children: [Math.round(ce > 0 ? (K / ce) * 100 : 0), "%"] })
                              ]
                            })
                          ]
                        })
                      }),
                      ye.map(te => {
                        const d = y.lessons.find(C => C.date === te.dateStr);
                        return s.jsx("td", {
                          className: `p-1.5 border-r border-slate-200 text-center align-top min-w-[125px] max-w-[130px] transition-colors ${
                            te.isToday ? "bg-indigo-50/20" : te.isWeekend ? "bg-slate-50/40" : ""
                          }`,
                          children: d ? s.jsxs("div", {
                            onClick: () => _e(y, d),
                            style: examLessonStyle(d),
                            className: `p-2 rounded-xl text-left cursor-pointer transition-all hover:scale-[1.02] shadow-2xs border text-[11px] ${
                              d.status === "completed" ? "bg-emerald-50 border-emerald-200 text-emerald-950" :
                              d.status === "cancelled" ? "bg-rose-50 border-rose-200 text-rose-800 opacity-60 line-through" :
                              d.status === "makeup" ? "bg-amber-50 border-amber-200 text-amber-950" :
                              "bg-indigo-50/70 border-indigo-200 text-indigo-950 hover:bg-indigo-50"
                            }`,
                            children: [
                              s.jsxs("div", {
                                className: "flex items-center justify-between font-mono text-[10px] font-bold pb-1 border-b border-black/5",
                                children: [
                                  s.jsx("span", { children: (d.textbook || y.textbook || "未设教材") + " · " + d.lessonCode }),
                                  s.jsx("span", { className: "opacity-75 font-normal", children: d.timeSlot ? d.timeSlot.split("-")[0] : "" })
                                ]
                              }),
                              s.jsx("div", {
                                className: "font-bold mt-1 line-clamp-1 text-slate-800 leading-tight",
                                title: d.topic,
                                children: d.topic || "常规授课"
                              }),
                              d.note && s.jsx("div", {
                                className: "text-[10px] text-slate-500 line-clamp-1 italic mt-0.5",
                                children: d.note
                              })
                            ]
                          }) : s.jsx("div", {
                            className: "h-12 flex items-center justify-center",
                            children: s.jsx("span", { className: "text-[10px] text-slate-300", children: "—" })
                          })
                        }, te.dateStr);
                      })
                    ]
                  }, y.id);
                })
              })
            ]
          })
        })
      }),

      // Single Lesson Edit Modal
      J && s.jsx("div", {
        className: "fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4",
        children: s.jsxs("div", {
          className: "bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4",
          children: [
            s.jsxs("div", {
              className: "flex items-center justify-between border-b border-slate-100 pb-3",
              children: [
                s.jsxs("div", {
                  children: [
                    s.jsx("span", {
                      className: "text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100",
                      children: J.schedule.className
                    }),
                    s.jsxs("h3", {
                      className: "font-extrabold text-slate-900 text-base mt-1 flex items-center space-x-2",
                      children: [
                        s.jsxs("span", { children: ["课次详情: ", J.lesson.textbook || J.schedule.textbook || "未设教材", " · ", J.lesson.lessonCode] }),
                        s.jsxs("span", { className: "text-xs text-slate-500 font-mono font-normal", children: ["(", J.lesson.date, " ", J.lesson.dayOfWeekStr, ")"] })
                      ]
                    })
                  ]
                }),
                s.jsx("button", { onClick: () => de(null), className: "text-slate-400 hover:text-slate-600 p-1 rounded-full", children: s.jsx(zl, { className: "w-5 h-5" }) })
              ]
            }),
            s.jsxs("div", {
              className: "space-y-3 text-xs",
              children: [
                s.jsxs("div", {
                  className: "bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1",
                  children: [
                    s.jsxs("div", {
                      className: "flex items-center justify-between text-slate-600",
                      children: [
                        s.jsxs("span", { children: ["授课教师: ", s.jsx("strong", { className: "text-slate-800", children: J.lesson.teacher })] }),
                        s.jsxs("span", { children: ["教室: ", s.jsx("strong", { className: "text-slate-800", children: J.lesson.classroom })] })
                      ]
                    }),
                    s.jsxs("div", {
                      className: "flex items-center justify-between text-slate-500 pt-1 border-t border-slate-200/60 font-mono",
                      children: [
                        s.jsxs("span", {
                          className: "flex items-center space-x-1 font-sans text-amber-800 font-bold",
                          children: [
                            s.jsx(Nt, { className: "w-3 h-3 text-amber-600" }),
                            s.jsxs("span", { children: ["教材: ", J.lesson.textbook || J.schedule.textbook || "未设教材"] })
                          ]
                        }),
                        s.jsxs("span", { children: ["时段: ", J.lesson.timeSlot] })
                      ]
                    })
                  ]
                }),
                s.jsxs("div", {
                  className: "grid grid-cols-3 gap-2",
                  children: [
                    s.jsxs("div", {
                      className: "col-span-1",
                      children: [
                        s.jsx("label", { className: "font-bold text-slate-700 block mb-1", children: "课次编号" }),
                        s.jsx("input", {
                          type: "text",
                          value: I,
                          onChange: y => me(y.target.value),
                          className: "w-full px-2.5 py-1.5 border border-indigo-200 rounded-md bg-indigo-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-mono font-bold text-indigo-700 text-xs",
                          placeholder: "如 U1L1"
                        })
                      ]
                    }),
                    s.jsxs("div", {
                      className: "col-span-2",
                      children: [
                        s.jsx("label", { className: "font-bold text-slate-700 block mb-1", children: "课堂内容" }),
                        s.jsx("input", {
                          type: "text",
                          value: B,
                          onChange: y => F(y.target.value),
                          className: "w-full px-2.5 py-1.5 border border-slate-200 rounded-md bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-medium text-xs text-slate-800"
                        })
                      ]
                    })
                  ]
                }),
                s.jsxs("div", {
                  children: [
                    s.jsx("label", { className: "font-bold text-slate-700 block mb-1", children: "课后教学备注 / 学情反馈" }),
                    s.jsx("input", {
                      type: "text",
                      value: ve,
                      onChange: y => xe(y.target.value),
                      placeholder: "可记录学生出勤或作业布置...",
                      className: "w-full px-3 py-2 border border-slate-200 rounded-md bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    })
                  ]
                })
              ]
            }),
            s.jsxs("div", {
              className: "flex justify-between items-center pt-2 border-t border-slate-100",
              children: [
                s.jsxs("button", {
                  onClick: () => { u(J.schedule); de(null); },
                  className: "text-indigo-600 font-bold text-xs hover:underline flex items-center space-x-1",
                  children: [
                    s.jsx("span", { children: "进入完整班级课表" }),
                    s.jsx(of, { className: "w-3.5 h-3.5" })
                  ]
                }),
                s.jsxs("div", {
                  className: "flex space-x-2",
                  children: [
                    s.jsx("button", { onClick: () => de(null), className: "px-3 py-1.5 bg-slate-100 text-slate-600 font-bold text-xs rounded-full", children: "取消" }),
                    s.jsx("button", { onClick: A, className: "px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-full shadow-xs", children: "保存修改" })
                  ]
                })
              ]
            })
          ]
        })
      }),

      // Export Overview Excel with Custom Date Range Modal
      isExportExcelModalOpen && s.jsx("div", {
        className: "fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-fadeIn",
        children: s.jsxs("div", {
          className: "bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col",
          children: [
            // Modal Header
            s.jsxs("div", {
              className: "p-4 sm:p-5 border-b border-slate-200 bg-slate-50/90 flex items-center justify-between shrink-0 gap-3",
              children: [
                s.jsxs("div", {
                  className: "flex items-center space-x-3 min-w-0",
                  children: [
                    s.jsx("div", {
                      className: "w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200",
                      children: s.jsx(Nf, { className: "w-5 h-5" })
                    }),
                    s.jsxs("div", {
                      className: "min-w-0",
                      children: [
                        s.jsx("h3", { className: "text-base font-black text-slate-900 truncate", children: "导出排课总览 (Excel 表格)" }),
                        s.jsx("p", { className: "text-xs text-slate-500 mt-0.5 truncate hidden sm:block", children: "自定义时间区间与多维度筛选，生成标准 Excel 课程进度总览并导出为本地表格" })
                      ]
                    })
                  ]
                }),
                s.jsxs("div", {
                  className: "flex items-center space-x-2 shrink-0",
                  children: [
                    s.jsxs("button", {
                      type: "button",
                      onClick: handleDownloadOverviewExcel,
                      className: "px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 active:scale-95 text-white font-black rounded-xl shadow-md shadow-emerald-700/25 ring-2 ring-emerald-400/30 transition-all flex items-center space-x-1.5 text-xs cursor-pointer",
                      title: "立即下载当前筛选的排课总览 Excel 表格",
                      children: [
                        s.jsx(Nf, { className: "w-4 h-4 text-emerald-100 stroke-[2.5]" }),
                        s.jsxs("span", { children: ["立即下载 Excel (", exportStats.totalLessons, "节)"] })
                      ]
                    }),
                    s.jsx("button", {
                      type: "button",
                      onClick: () => setIsExportExcelModalOpen(false),
                      className: "p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer",
                      title: "关闭对话框",
                      children: s.jsx(zl, { className: "w-5 h-5" })
                    })
                  ]
                })
              ]
            }),

            // Modal Body
            s.jsxs("div", {
              className: "p-5 overflow-y-auto space-y-4 text-xs flex-1 min-h-0",
              children: [
                // Quick Date Range Presets
                s.jsxs("div", {
                  className: "space-y-2",
                  children: [
                    s.jsxs("label", {
                      className: "block font-extrabold text-slate-800 text-xs flex items-center justify-between",
                      children: [
                        s.jsx("span", { children: "1. 快捷选择时间区间" }),
                        s.jsx("span", { className: "font-normal text-slate-400 text-[11px]", children: "点击一键填入常用周期" })
                      ]
                    }),
                    s.jsxs("div", {
                      className: "flex flex-wrap gap-2",
                      children: [
                        [
                          { key: "currentMonth", label: `本月全部 (${H}年${b + 1}月)` },
                          { key: "nextMonth", label: "次月排课" },
                          { key: "quarter", label: "近3个月 (本季度)" },
                          { key: "currentYear", label: `${H}全年度` },
                          { key: "all", label: "系统全量排课" }
                        ].map(item => s.jsx("button", {
                          key: item.key,
                          type: "button",
                          onClick: () => applyPresetRange(item.key),
                          className: `px-3 py-1.5 rounded-full font-bold transition-all text-xs border ${
                            presetRangeKey === item.key
                              ? "bg-indigo-600 text-white border-indigo-600 shadow-xs"
                              : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:border-slate-300"
                          }`,
                          children: item.label
                        }))
                      ]
                    })
                  ]
                }),

                // Custom Date Range Inputs
                s.jsxs("div", {
                  className: "grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200",
                  children: [
                    s.jsxs("div", {
                      children: [
                        s.jsx("label", { className: "block font-bold text-slate-700 mb-1", children: "开始日期 (起始)" }),
                        s.jsx("input", {
                          type: "date",
                          value: exportStartDate,
                          onChange: e => {
                            setExportStartDate(e.target.value);
                            setPresetRangeKey("custom");
                          },
                          className: "w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg font-mono text-slate-800 font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                        })
                      ]
                    }),
                    s.jsxs("div", {
                      children: [
                        s.jsx("label", { className: "block font-bold text-slate-700 mb-1", children: "结束日期 (截止)" }),
                        s.jsx("input", {
                          type: "date",
                          value: exportEndDate,
                          onChange: e => {
                            setExportEndDate(e.target.value);
                            setPresetRangeKey("custom");
                          },
                          className: "w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg font-mono text-slate-800 font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                        })
                      ]
                    })
                  ]
                }),

                // Filter controls
                s.jsxs("div", {
                  className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
                  children: [
                    s.jsxs("div", {
                      children: [
                        s.jsx("label", { className: "block font-bold text-slate-700 mb-1", children: "2. 教材版本筛选" }),
                        s.jsxs("select", {
                          value: exportTextbookFilter,
                          onChange: e => setExportTextbookFilter(e.target.value),
                          className: "w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:bg-white focus:outline-none focus:border-indigo-600 cursor-pointer",
                          children: [
                            s.jsx("option", { value: "all", children: "全部教材版本 (不限)" }),
                            allAvailableTextbooks.map(tbName => s.jsx("option", { value: tbName, children: tbName }, tbName))
                          ]
                        })
                      ]
                    }),
                    s.jsxs("div", {
                      children: [
                        s.jsx("label", { className: "block font-bold text-slate-700 mb-1", children: "3. 授课教师筛选" }),
                        s.jsxs("select", {
                          value: exportTeacherFilter,
                          onChange: e => setExportTeacherFilter(e.target.value),
                          className: "w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:bg-white focus:outline-none focus:border-indigo-600 cursor-pointer",
                          children: [
                            s.jsx("option", { value: "all", children: "全部授课教师 (不限)" }),
                            j.map(teach => s.jsx("option", { value: teach.name, children: teach.name }, teach.id))
                          ]
                        })
                      ]
                    }),
                    s.jsxs("div", {
                      children: [
                        s.jsx("label", { className: "block font-bold text-slate-700 mb-1", children: "4. 班级范围" }),
                        s.jsxs("select", {
                          value: exportClassScope,
                          onChange: e => setExportClassScope(e.target.value),
                          className: "w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:bg-white focus:outline-none focus:border-indigo-600 cursor-pointer",
                          children: [
                            s.jsxs("option", { value: "all", children: ["全部在读班级 (共 ", r.length, " 个班)"] }),
                            s.jsxs("option", { value: "current", children: ["当前总览筛选班级 (共 ", P.length, " 个班)"] })
                          ]
                        })
                      ]
                    })
                  ]
                }),

                // Status Checkboxes
                s.jsxs("div", {
                  className: "space-y-1.5",
                  children: [
                    s.jsx("label", { className: "block font-bold text-slate-700", children: "5. 导出课次状态包含" }),
                    s.jsxs("div", {
                      className: "flex flex-wrap gap-4 pt-1",
                      children: [
                        s.jsxs("label", {
                          className: "inline-flex items-center space-x-1.5 cursor-pointer text-slate-700 select-none",
                          children: [
                            s.jsx("input", {
                              type: "checkbox",
                              checked: includeStatus.completed,
                              onChange: e => setIncludeStatus(prev => ({ ...prev, completed: e.target.checked })),
                              className: "rounded text-emerald-600 focus:ring-emerald-500 w-3.5 h-3.5"
                            }),
                            s.jsx("span", { children: "已上课 (completed)" })
                          ]
                        }),
                        s.jsxs("label", {
                          className: "inline-flex items-center space-x-1.5 cursor-pointer text-slate-700 select-none",
                          children: [
                            s.jsx("input", {
                              type: "checkbox",
                              checked: includeStatus.scheduled,
                              onChange: e => setIncludeStatus(prev => ({ ...prev, scheduled: e.target.checked })),
                              className: "rounded text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5"
                            }),
                            s.jsx("span", { children: "待上课 (scheduled)" })
                          ]
                        }),
                        s.jsxs("label", {
                          className: "inline-flex items-center space-x-1.5 cursor-pointer text-slate-700 select-none",
                          children: [
                            s.jsx("input", {
                              type: "checkbox",
                              checked: includeStatus.cancelled,
                              onChange: e => setIncludeStatus(prev => ({ ...prev, cancelled: e.target.checked })),
                              className: "rounded text-rose-600 focus:ring-rose-500 w-3.5 h-3.5"
                            }),
                            s.jsx("span", { children: "停课/节假日 (cancelled)" })
                          ]
                        }),
                        s.jsxs("label", {
                          className: "inline-flex items-center space-x-1.5 cursor-pointer text-slate-700 select-none",
                          children: [
                            s.jsx("input", {
                              type: "checkbox",
                              checked: includeStatus.makeup,
                              onChange: e => setIncludeStatus(prev => ({ ...prev, makeup: e.target.checked })),
                              className: "rounded text-amber-600 focus:ring-amber-500 w-3.5 h-3.5"
                            }),
                            s.jsx("span", { children: "补课 (makeup)" })
                          ]
                        })
                      ]
                    })
                  ]
                }),

                // Live Stats & Preview Box
                s.jsxs("div", {
                  className: "bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3",
                  children: [
                    s.jsxs("div", {
                      className: "flex items-center justify-between border-b border-slate-200 pb-2",
                      children: [
                        s.jsxs("div", {
                          className: "flex items-center space-x-2",
                          children: [
                            s.jsx("span", { className: "font-extrabold text-slate-900", children: "导出数据统计概览" }),
                            s.jsxs("span", {
                              className: "font-mono font-bold text-[11px] text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded",
                              children: ["匹配总课次: ", exportStats.totalLessons, " 节"]
                            })
                          ]
                        }),
                        s.jsxs("button", {
                          type: "button",
                          onClick: handleDownloadOverviewExcel,
                          className: "px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white rounded-lg font-black text-xs flex items-center space-x-1.5 transition-all cursor-pointer shadow-xs",
                          title: "立即下载当前筛选统计的排课总览数据",
                          children: [
                            s.jsx(Nf, { className: "w-3.5 h-3.5 stroke-[2.5]" }),
                            s.jsx("span", { children: "立即下载此数据" })
                          ]
                        })
                      ]
                    }),
                    s.jsxs("div", {
                      className: "grid grid-cols-2 sm:grid-cols-5 gap-2 text-center",
                      children: [
                        s.jsxs("div", {
                          className: "bg-white p-2 rounded-lg border border-slate-100",
                          children: [
                            s.jsx("span", { className: "text-[10px] text-slate-400 block", children: "覆盖班级" }),
                            s.jsxs("span", { className: "font-black text-slate-800 text-sm", children: [exportStats.uniqueClasses, " 个"] })
                          ]
                        }),
                        s.jsxs("div", {
                          className: "bg-white p-2 rounded-lg border border-slate-100",
                          children: [
                            s.jsx("span", { className: "text-[10px] text-slate-400 block", children: "涵盖教材" }),
                            s.jsxs("span", { className: "font-black text-amber-700 text-sm", children: [exportStats.uniqueTextbooks, " 种"] })
                          ]
                        }),
                        s.jsxs("div", {
                          className: "bg-white p-2 rounded-lg border border-slate-100",
                          children: [
                            s.jsx("span", { className: "text-[10px] text-slate-400 block", children: "涉及教师" }),
                            s.jsxs("span", { className: "font-black text-slate-800 text-sm", children: [exportStats.uniqueTeachers, " 位"] })
                          ]
                        }),
                        s.jsxs("div", {
                          className: "bg-white p-2 rounded-lg border border-slate-100",
                          children: [
                            s.jsx("span", { className: "text-[10px] text-slate-400 block", children: "已上课" }),
                            s.jsxs("span", { className: "font-black text-emerald-600 text-sm", children: [exportStats.completed, " 节"] })
                          ]
                        }),
                        s.jsxs("div", {
                          className: "bg-white p-2 rounded-lg border border-slate-100",
                          children: [
                            s.jsx("span", { className: "text-[10px] text-slate-400 block", children: "待上课" }),
                            s.jsxs("span", { className: "font-black text-indigo-600 text-sm", children: [exportStats.scheduled, " 节"] })
                          ]
                        })
                      ]
                    }),

                    // Preview list (first 4 items)
                    exportMatchingLessons.length > 0 ? s.jsxs("div", {
                      className: "space-y-1.5 pt-1",
                      children: [
                        s.jsx("div", { className: "text-[11px] font-bold text-slate-500", children: "课次抽样预览 (前 4 条):" }),
                        s.jsx("div", {
                          className: "space-y-1 max-h-28 overflow-y-auto no-scrollbar",
                          children: exportMatchingLessons.slice(0, 4).map((item, idx) => s.jsxs("div", {
                            key: idx,
                            className: "flex items-center justify-between text-[11px] bg-white px-2.5 py-1.5 rounded border border-slate-100 font-mono",
                            children: [
                              s.jsxs("div", {
                                className: "flex items-center space-x-2 truncate font-sans",
                                children: [
                                  s.jsx("span", { className: "font-bold text-slate-800", children: item.date }),
                                  s.jsx("span", { className: "text-slate-400", children: item.dayOfWeekStr }),
                                  s.jsx("span", { className: "font-bold text-indigo-600 truncate", children: item.className }),
                                  s.jsx("span", { className: "text-[10px] font-bold bg-amber-50 text-amber-800 px-1.5 py-0.2 rounded border border-amber-200/80 truncate max-w-[120px]", children: item.textbook }),
                                  s.jsx("span", { className: "text-slate-500", children: item.lessonCode })
                                ]
                              }),
                              s.jsxs("div", {
                                className: "flex items-center space-x-1.5 shrink-0 font-sans",
                                children: [
                                  s.jsx("span", { className: "text-slate-500", children: item.teacher }),
                                  s.jsx("span", {
                                    className: `px-1.5 py-0.2 rounded text-[10px] font-bold ${
                                      item.status === "completed" ? "bg-emerald-50 text-emerald-700" :
                                      item.status === "cancelled" ? "bg-rose-50 text-rose-700" :
                                      "bg-indigo-50 text-indigo-700"
                                    }`,
                                    children: item.status === "completed" ? "已上课" : item.status === "cancelled" ? "停课" : "待上课"
                                  })
                                ]
                              })
                            ]
                          }))
                        })
                      ]
                    }) : s.jsx("div", {
                      className: "text-center py-2 text-rose-600 font-bold text-xs",
                      children: "⚠️ 所选时间区间或筛选条件内无课次，请调整起止日期或勾选更多状态。"
                    }),

                    // Prominent Download Callout Box right inside the card!
                    s.jsxs("div", {
                      className: "bg-emerald-50/90 border-2 border-emerald-500/30 rounded-xl p-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 mt-3 shadow-xs",
                      children: [
                        s.jsxs("div", {
                          className: "flex items-center space-x-3 text-left w-full sm:w-auto",
                          children: [
                            s.jsx("div", {
                              className: "w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-emerald-600/30 ring-2 ring-emerald-300/40",
                              children: s.jsx(Nf, { className: "w-5 h-5 stroke-[2.5]" })
                            }),
                            s.jsxs("div", {
                              children: [
                                s.jsxs("div", {
                                  className: "font-black text-sm text-slate-900 flex items-center space-x-2",
                                  children: [
                                    s.jsx("span", { children: "下载排课总览 Excel 表格" }),
                                    s.jsxs("span", { className: "text-xs bg-emerald-200/80 text-emerald-900 font-mono px-2 py-0.5 rounded-full font-extrabold", children: [exportStats.totalLessons, " 节课次"] })
                                  ]
                                }),
                                s.jsx("div", {
                                  className: "text-xs text-slate-500 mt-0.5",
                                  children: "包含完整的班级、授课教师、教材版本、课次序号与进度明细"
                                })
                              ]
                            })
                          ]
                        }),
                        s.jsxs("button", {
                          type: "button",
                          onClick: handleDownloadOverviewExcel,
                          className: "w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 active:scale-95 text-white font-black rounded-xl shadow-lg shadow-emerald-700/25 ring-2 ring-emerald-400/40 transition-all flex items-center justify-center space-x-2 text-xs cursor-pointer shrink-0",
                          title: "立即下载排课总览 Excel 表格 (.csv / .xlsx)",
                          children: [
                            s.jsx(Nf, { className: "w-4 h-4 text-emerald-100 stroke-[2.5]" }),
                            s.jsxs("span", { children: ["立即下载 Excel 表格"] })
                          ]
                        })
                      ]
                    })
                  ]
                })
              ]
            }),

            // Modal Footer Actions
            s.jsxs("div", {
              className: "p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between shrink-0 shadow-xs",
              children: [
                s.jsx("button", {
                  type: "button",
                  onClick: () => setIsExportExcelModalOpen(false),
                  className: "px-4 py-2 bg-white hover:bg-slate-100 text-slate-700 font-bold rounded-xl border border-slate-200 transition-colors text-xs cursor-pointer",
                  children: "取消"
                }),
                s.jsxs("button", {
                  type: "button",
                  onClick: handleDownloadOverviewExcel,
                  className: "px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 active:scale-[0.98] text-white font-black rounded-xl shadow-md shadow-emerald-700/25 ring-2 ring-emerald-400/30 transition-all flex items-center space-x-2 text-xs cursor-pointer",
                  title: "立即下载排课总览 Excel 表格",
                  children: [
                    s.jsx(Nf, { className: "w-4.5 h-4.5 text-emerald-100 stroke-[2.5]" }),
                    s.jsxs("span", { children: ["立即下载排课总览 Excel 表格 (共 ", exportStats.totalLessons, " 节课)"] })
                  ]
                })
              ]
            })
          ]
        })
      })
,
      // Restore Confirmation Modal
      restoreConfirmData && s.jsx("div", {
        className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn",
        children: s.jsxs("div", {
          className: "bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-scaleUp",
          children: [
            // Header
            s.jsxs("div", {
              className: "flex items-center space-x-3 pb-3 border-b border-slate-100",
              children: [
                s.jsx("div", {
                  className: "w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center shrink-0 shadow-2xs",
                  children: s.jsx(Om, { className: "w-5 h-5" })
                }),
                s.jsxs("div", {
                  children: [
                    s.jsx("h3", { className: "text-base font-black text-slate-900", children: "确认导入本地备份数据" }),
                    s.jsx("p", { className: "text-xs text-slate-500", children: "已成功解析 .json 备份文件，请核对下方数据概要" })
                  ]
                })
              ]
            }),

            // Data summary card
            s.jsxs("div", {
              className: "bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-3",
              children: [
                s.jsxs("div", {
                  className: "grid grid-cols-2 gap-3 text-xs",
                  children: [
                    s.jsxs("div", {
                      className: "bg-white p-3 rounded-xl border border-slate-200 shadow-2xs",
                      children: [
                        s.jsx("span", { className: "text-slate-400 block text-[11px]", children: "包含班级排课" }),
                        s.jsxs("span", { className: "text-base font-black text-slate-900", children: [(restoreConfirmData.schedules || []).length, " 个班级"] })
                      ]
                    }),
                    s.jsxs("div", {
                      className: "bg-white p-3 rounded-xl border border-slate-200 shadow-2xs",
                      children: [
                        s.jsx("span", { className: "text-slate-400 block text-[11px]", children: "课程体系模板" }),
                        s.jsxs("span", { className: "text-base font-black text-indigo-600", children: [(restoreConfirmData.templates || []).length, " 套模板"] })
                      ]
                    }),
                    s.jsxs("div", {
                      className: "bg-white p-3 rounded-xl border border-slate-200 shadow-2xs",
                      children: [
                        s.jsx("span", { className: "text-slate-400 block text-[11px]", children: "教师人员档案" }),
                        s.jsxs("span", { className: "text-base font-black text-slate-900", children: [(restoreConfirmData.teachers || []).length, " 位教师"] })
                      ]
                    }),
                    s.jsxs("div", {
                      className: "bg-white p-3 rounded-xl border border-slate-200 shadow-2xs",
                      children: [
                        s.jsx("span", { className: "text-slate-400 block text-[11px]", children: "备份创建时间" }),
                        s.jsx("span", { className: "text-xs font-bold text-slate-700 truncate block mt-1", children: restoreConfirmData.exportedAt || restoreConfirmData.updatedAt || "未知时间" })
                      ]
                    })
                  ]
                }),
                s.jsxs("div", {
                  className: "p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 text-xs flex items-start space-x-2",
                  children: [
                    s.jsx(Sf, { className: "w-4 h-4 text-amber-600 shrink-0 mt-0.5" }),
                    s.jsxs("div", {
                      children: [
                        s.jsx("span", { className: "font-bold", children: "覆盖提示：" }),
                        s.jsx("span", { children: "导入备份将全量更新系统当前的班级排课、模板库及教师配置。若当前有重要未保存的排课，建议先点击“取消”并使用“一键本地备份”。" })
                      ]
                    })
                  ]
                })
              ]
            }),

            // Action buttons
            s.jsxs("div", {
              className: "flex items-center justify-end space-x-3 pt-2",
              children: [
                s.jsx("button", {
                  type: "button",
                  onClick: () => setRestoreConfirmData(null),
                  className: "px-4 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer",
                  children: "取消"
                }),
                s.jsxs("button", {
                  type: "button",
                  onClick: handleExecuteRestore,
                  className: "px-5 py-2.5 text-xs font-black text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-xl shadow-md shadow-indigo-200 transition-all flex items-center space-x-2 cursor-pointer hover:scale-102",
                  children: [
                    s.jsx(Om, { className: "w-4 h-4" }),
                    s.jsx("span", { children: "确认并立即覆盖恢复" })
                  ]
                })
              ]
            })
          ]
        })
      })
    ]
  });
},Cb=({schedules:r,levels:T,teachers:j,onSelectSchedule:u,onOpenQuickWizard:N,onDeleteSchedule:D,onBatchDeleteSchedules:batchDel,onOpenPrintModal:Q,viewState,onViewStateChange})=>{
  // Keep list filters in the app while this page is unmounted for class details or the wizard.
  const { search: H, textbook: b, frequency: S, teacher: V, layout: Y } = viewState;
  const setViewField = (field, value) => onViewStateChange(previous => ({ ...previous, [field]: value }));
  const R = value => setViewField("search", value);
  const X = value => setViewField("textbook", value);
  const Z = value => setViewField("frequency", value);
  const ie = value => setViewField("teacher", value);
  const ae = value => setViewField("layout", value);
  const [J, de] = _.useState(null);
  const [B, F] = _.useState(null);
  const [selectedScheduleIds, setSelectedScheduleIds] = _.useState(new Set());
  const [isBatchDeleteModalOpen, setIsBatchDeleteModalOpen] = _.useState(false);
  const [batchNotice, setBatchNotice] = _.useState("");

  const ve = (O, Me) => {
    Me.stopPropagation();
    const pe = bf(O);
    navigator.clipboard.writeText(pe);
    de(O.id);
    setTimeout(() => de(null), 2500);
  };

  const xe = _.useMemo(() => r.filter(O => {
    const Me = O.className.toLowerCase().includes(H.toLowerCase()) ||
               O.teacher.toLowerCase().includes(H.toLowerCase()) ||
               (O.textbook || "").toLowerCase().includes(H.toLowerCase()) ||
               (O.lessons || []).some(lesson => (lesson.textbook || "").toLowerCase().includes(H.toLowerCase()));
    const pe = b === "all" || (O.lessons || []).some(lesson => (lesson.textbook || O.textbook) === b);
    const ye = S === "all" || O.frequency === S;
    const P = V === "all" || O.teacher === V;
    return Me && pe && ye && P;
  }), [r, H, b, S, V]);

  const I = r.filter(O => O.frequency === "1x_week").length;
  const me = r.filter(O => O.frequency === "2x_week").length;

  const toggleSelectSchedule = (id, e) => {
    if (e) e.stopPropagation();
    setSelectedScheduleIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAllSchedules = () => {
    const allSelected = xe.length > 0 && xe.every(O => selectedScheduleIds.has(O.id));
    if (allSelected) {
      setSelectedScheduleIds(prev => {
        const next = new Set(prev);
        xe.forEach(O => next.delete(O.id));
        return next;
      });
    } else {
      setSelectedScheduleIds(prev => {
        const next = new Set(prev);
        xe.forEach(O => next.add(O.id));
        return next;
      });
    }
  };

  const clearScheduleSelection = () => {
    setSelectedScheduleIds(new Set());
  };

  const selectedSchedulesList = _.useMemo(() => {
    return r.filter(O => selectedScheduleIds.has(O.id));
  }, [r, selectedScheduleIds]);

  const totalLessonsInSelected = _.useMemo(() => {
    return selectedSchedulesList.reduce((acc, cur) => acc + (cur.lessons ? cur.lessons.length : (cur.totalLessons || 0)), 0);
  }, [selectedSchedulesList]);

  const executeBatchDelete = () => {
    const count = selectedScheduleIds.size;
    if (count === 0) return;
    const ids = Array.from(selectedScheduleIds);
    if (!batchDel || batchDel(ids) !== true) {
      setBatchNotice("删除未执行，请先解锁编辑权限。");
      return;
    }
    setSelectedScheduleIds(new Set());
    setIsBatchDeleteModalOpen(false);
    setBatchNotice("已成功批量删除 " + count + " 个已排班级课程！");
    setTimeout(() => setBatchNotice(""), 4000);
  };

  return s.jsxs("div", {
    className: "space-y-6 max-w-7xl mx-auto pb-12",
    children: [
      s.jsxs("div", {
        className: "flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm",
        children: [
          s.jsxs("div", {
            children: [
              s.jsxs("div", {
                className: "flex items-center space-x-2",
                children: [
                  s.jsx("h1", { className: "text-xl font-extrabold text-slate-900 tracking-tight", children: "Beavers 班级课程进度表" }),
                  s.jsxs("span", { className: "bg-indigo-50 text-indigo-700 border border-indigo-100 text-xs px-2.5 py-0.5 rounded-full font-bold", children: ["共 ", r.length, " 个班级"] })
                ]
              }),
              s.jsx("p", { className: "text-xs text-slate-500 mt-1", children: "统一维护各班级别进度、上课时段与教研进度，支持一键推算生成、批量删除已排课程、Excel导出与家校通知文案复制。" })
            ]
          }),
          s.jsxs("div", {
            className: "flex items-center space-x-3",
            children: [
              selectedScheduleIds.size > 0 && s.jsxs("button", {
                onClick: () => setIsBatchDeleteModalOpen(true),
                className: "bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white font-bold text-xs px-4 py-2.5 rounded-full shadow-md shadow-rose-200 transition-all flex items-center space-x-1.5 animate-pulse",
                children: [
                  s.jsx(Tt, { className: "w-4 h-4" }),
                  s.jsxs("span", { children: ["批量删除已选 (", selectedScheduleIds.size, ")"] })
                ]
              }),
              s.jsxs("button", {
                onClick: N,
                className: "bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold text-sm px-4 py-2.5 rounded-full shadow-md shadow-indigo-200 transition-all flex items-center space-x-2",
                children: [
                  s.jsx(sl, { className: "w-4 h-4 text-amber-300" }),
                  s.jsx("span", { children: "智能自动排课" })
                ]
              })
            ]
          })
        ]
      }),
      batchNotice && s.jsxs("div", {
        className: "bg-emerald-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center justify-between border border-emerald-600 animate-fadeIn",
        children: [
          s.jsxs("div", {
            className: "flex items-center space-x-2",
            children: [
              s.jsx(us, { className: "w-4 h-4 text-emerald-100" }),
              s.jsx("span", { children: batchNotice })
            ]
          }),
          s.jsx("button", { onClick: () => setBatchNotice(""), className: "text-white/80 hover:text-white font-bold text-sm px-1", children: "✕" })
        ]
      }),
      s.jsx("div", {
        className: "bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3",
        children: s.jsxs("div", {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center",
          children: [
            s.jsxs("div", {
              className: "lg:col-span-4 relative",
              children: [
                s.jsx(_i, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" }),
                s.jsx("input", {
                  type: "text",
                  value: H,
                  onChange: O => R(O.target.value),
                  placeholder: "搜索班级名称 / 老师 / 教材...",
                  className: "w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-md bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                })
              ]
            }),
            s.jsx("div", {
              className: "lg:col-span-3",
              children: s.jsxs("select", {
                value: b,
                onChange: O => X(O.target.value),
                className: "w-full px-3 py-2 text-xs border border-slate-200 rounded-md bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20",
                children: [
                  s.jsx("option", { value: "all", children: "所有教材 (全部)" }),
                  [...new Set(r.flatMap(O => (O.lessons || []).map(lesson => lesson.textbook || O.textbook).filter(Boolean)))].map(name => s.jsx("option", { value: name, children: name }, name))
                ]
              })
            }),
            s.jsx("div", {
              className: "lg:col-span-2",
              children: s.jsxs("select", {
                value: S,
                onChange: O => Z(O.target.value),
                className: "w-full px-3 py-2 text-xs border border-slate-200 rounded-md bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-semibold text-slate-700",
                children: [
                  s.jsx("option", { value: "all", children: "频次 (全部)" }),
                  s.jsxs("option", { value: "1x_week", children: ["⚡ 一周一次班 (", I, ")"] }),
                  s.jsxs("option", { value: "2x_week", children: ["🔥 一周两次班 (", me, ")"] })
                ]
              })
            }),
            s.jsx("div", {
              className: "lg:col-span-2",
              children: s.jsxs("select", {
                value: V,
                onChange: O => ie(O.target.value),
                className: "w-full px-3 py-2 text-xs border border-slate-200 rounded-md bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20",
                children: [
                  s.jsx("option", { value: "all", children: "所有授课老师" }),
                  j.map(O => s.jsx("option", { value: O.name, children: O.name }, O.id))
                ]
              })
            }),
            s.jsx("div", {
              className: "lg:col-span-1 flex justify-end",
              children: s.jsxs("div", {
                className: "inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-100",
                children: [
                  s.jsx("button", {
                    onClick: () => ae("grid"),
                    className: "p-1.5 rounded-md " + (Y === "grid" ? "bg-white text-indigo-600 shadow-xs font-bold" : "text-slate-500 hover:text-slate-700"),
                    title: "网格卡片视图",
                    children: s.jsx(Im, { className: "w-4 h-4" })
                  }),
                  s.jsx("button", {
                    onClick: () => ae("table"),
                    className: "p-1.5 rounded-md " + (Y === "table" ? "bg-white text-indigo-600 shadow-xs font-bold" : "text-slate-500 hover:text-slate-700"),
                    title: "列表表格视图",
                    children: s.jsx(eb, { className: "w-4 h-4" })
                  })
                ]
              })
            })
          ]
        })
      }),
      selectedScheduleIds.size > 0 && s.jsxs("div", {
        className: "bg-indigo-900 text-white p-4 rounded-2xl shadow-lg flex flex-col sm:flex-row items-center justify-between gap-3 border border-indigo-700 animate-fadeIn",
        children: [
          s.jsxs("div", {
            className: "flex items-center space-x-3",
            children: [
              s.jsx("span", {
                className: "w-8 h-8 rounded-full bg-indigo-500/40 border border-indigo-400 flex items-center justify-center font-bold text-sm text-indigo-100 shrink-0",
                children: selectedScheduleIds.size
              }),
              s.jsxs("div", {
                children: [
                  s.jsxs("h4", { className: "font-bold text-sm flex items-center space-x-2", children: [
                    s.jsx("span", { children: "已勾选 " + selectedScheduleIds.size + " 个已排班级" }),
                    s.jsx("span", { className: "text-[11px] font-normal text-indigo-200", children: "(当前筛选列表共 " + xe.length + " 班)" })
                  ]}),
                  s.jsxs("p", { className: "text-xs text-indigo-200 mt-0.5", children: ["合计包含 ", s.jsx("strong", { className: "text-white", children: totalLessonsInSelected }), " 节排课明细"] })
                ]
              })
            ]
          }),
          s.jsxs("div", {
            className: "flex items-center space-x-2 flex-wrap gap-1.5",
            children: [
              s.jsx("button", {
                type: "button",
                onClick: toggleSelectAllSchedules,
                className: "px-3 py-1.5 bg-indigo-800 hover:bg-indigo-700 text-xs font-semibold rounded-lg transition-colors",
                children: (xe.length > 0 && xe.every(O => selectedScheduleIds.has(O.id))) ? "取消全选" : "全选当前班级"
              }),
              s.jsx("button", {
                type: "button",
                onClick: clearScheduleSelection,
                className: "px-3 py-1.5 bg-indigo-800/70 hover:bg-indigo-700 text-xs font-semibold rounded-lg transition-colors",
                children: "清空勾选"
              }),
              s.jsxs("button", {
                type: "button",
                onClick: () => setIsBatchDeleteModalOpen(true),
                className: "px-4 py-1.5 bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white font-bold text-xs rounded-lg shadow-md flex items-center space-x-1.5 transition-all hover:scale-105 ml-1",
                children: [
                  s.jsx(Tt, { className: "w-4 h-4" }),
                  s.jsxs("span", { children: ["批量删除已选 (", selectedScheduleIds.size, ")"] })
                ]
              })
            ]
          })
        ]
      }),
      xe.length === 0 ? s.jsxs("div", {
        className: "text-center py-16 bg-white rounded-2xl border border-slate-200",
        children: [
          s.jsx("p", { className: "text-slate-500 font-medium text-sm", children: "没有找到符合筛选条件的班级课表" }),
          s.jsxs("button", {
            onClick: N,
            className: "mt-3 text-indigo-600 text-xs font-bold hover:underline inline-flex items-center space-x-1",
            children: [
              s.jsx(sl, { className: "w-3.5 h-3.5" }),
              s.jsx("span", { children: "新建排课表" })
            ]
          })
        ]
      }) : Y === "grid" ? s.jsx("div", {
        className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5",
        children: xe.map(O => {
          const Me = O.lessons.filter(se => se.status === "completed").length;
          const pe = O.totalLessons || O.lessons.length;
          const ye = Math.round(Me / (pe || 1) * 100);
          const P = O.lessons.find(se => se.status === "scheduled");
          const isSelected = selectedScheduleIds.has(O.id);
          return s.jsxs("div", {
            className: "bg-white rounded-2xl border transition-all duration-200 hover:shadow-md flex flex-col justify-between overflow-hidden group " + (isSelected ? "border-indigo-500 ring-2 ring-indigo-500/50 bg-indigo-50/10" : "border-slate-200 hover:border-indigo-300"),
            children: [
              s.jsxs("div", {
                className: "p-5 space-y-3.5",
                children: [
                  s.jsxs("div", {
                    className: "flex items-start justify-between gap-2",
                    children: [
                      s.jsxs("div", {
                        className: "flex items-start space-x-2.5",
                        children: [
                          s.jsx("input", {
                            type: "checkbox",
                            checked: isSelected,
                            onChange: se => toggleSelectSchedule(O.id, se),
                            onClick: se => se.stopPropagation(),
                            className: "w-4 h-4 mt-0.5 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer shrink-0",
                            title: "勾选以批量操作"
                          }),
                          s.jsxs("div", {
                            children: [
                              s.jsx("h3", {
                                onClick: () => u(O),
                                className: "font-extrabold text-base text-slate-900 group-hover:text-indigo-600 transition-colors cursor-pointer",
                                children: O.className
                              }),
                              s.jsxs("div", {
                                className: "flex items-center space-x-1.5 mt-1",
                                children: [
                                  s.jsxs("span", {
                                    className: "font-extrabold text-amber-900 bg-amber-50 border border-amber-200/80 px-2 py-0.5 rounded-md text-[11px] flex items-center space-x-1",
                                    children: [
                                      s.jsx(Nt, { className: "w-3 h-3 text-amber-600" }),
                                      s.jsx("span", { children: (window.ClassTableTextbook.current(O).upcoming ? "即将使用: " : "当前教材: ") + window.ClassTableTextbook.current(O).textbook })
                                    ]
                                  }),
                                  s.jsx("span", {
                                    className: "text-[10px] font-bold px-2 py-0.5 rounded-md uppercase " + (O.frequency === "1x_week" ? "bg-blue-50 text-blue-700 border border-blue-100" : "bg-emerald-50 text-emerald-800 border border-emerald-100"),
                                    children: O.frequency === "1x_week" ? "一周一次" : "一周两次"
                                  })
                                ]
                              })
                            ]
                          })
                        ]
                      }),
                      s.jsxs("span", {
                        className: "bg-slate-100 text-slate-700 text-xs font-bold px-2.5 py-1 rounded-full border border-slate-200 shrink-0 flex items-center space-x-1",
                        children: [
                          s.jsx(Io, { className: "w-3 h-3 text-slate-400" }),
                          s.jsx("span", { children: O.teacher })
                        ]
                      })
                    ]
                  }),
                  s.jsxs("div", {
                    className: "space-y-1.5 text-xs text-slate-500",
                    children: [
                      s.jsxs("div", {
                        className: "flex items-center space-x-2",
                        children: [
                          s.jsx(Io, { className: "w-3.5 h-3.5 text-slate-400" }),
                          s.jsxs("span", { children: ["教师: ", s.jsx("strong", { className: "text-slate-700 font-semibold", children: O.teacher })] })
                        ]
                      }),
                      s.jsxs("div", {
                        className: "flex items-center space-x-2",
                        children: [
                          s.jsx(rs, { className: "w-3.5 h-3.5 text-slate-400" }),
                          s.jsxs("span", { children: [O.startDate, " 至 ", O.endDate] })
                        ]
                      }),
                      s.jsxs("div", {
                        className: "flex items-start space-x-2 text-indigo-700",
                        children: [
                          s.jsx(Na, { className: "w-3.5 h-3.5 text-indigo-500 shrink-0 mt-0.5" }),
                          s.jsx("span", { className: "font-semibold text-[11px]", children: O.slots.map(se => al[se.dayOfWeek] + " " + se.startTime + "-" + se.endTime).join(" / ") })
                        ]
                      })
                    ]
                  }),
                  P && s.jsxs("div", {
                    className: "p-2.5 bg-indigo-50/60 rounded-xl border border-indigo-100/80 text-xs flex items-center justify-between",
                    children: [
                      s.jsxs("div", {
                        children: [
                          s.jsx("span", { className: "text-[10px] text-indigo-700 font-bold uppercase tracking-wider block", children: "下一课次" }),
                          s.jsxs("span", { className: "font-bold text-slate-800", children: [P.date, " (", P.dayOfWeekStr, ")"] })
                        ]
                      }),
                      s.jsxs("div", {
                        className: "text-right",
                        children: [
                          s.jsx("span", { className: "bg-indigo-600 text-white text-xs font-mono font-bold px-2 py-0.5 rounded", children: (P.textbook || O.textbook || "未设教材") + " · " + P.lessonCode }),
                          s.jsx("span", { className: "block text-[10px] text-slate-500 truncate max-w-[120px]", children: P.topic })
                        ]
                      })
                    ]
                  }),
                  s.jsxs("div", {
                    className: "space-y-1 pt-1",
                    children: [
                      s.jsxs("div", {
                        className: "flex items-center justify-between text-xs font-semibold",
                        children: [
                          s.jsx("span", { className: "text-slate-600", children: "已上课次进度:" }),
                          s.jsxs("span", { className: "text-indigo-600 font-bold", children: [Me, " / ", pe, " 课 (", ye, "%)"] })
                        ]
                      }),
                      s.jsx("div", {
                        className: "w-full bg-slate-100 h-2 rounded-full overflow-hidden",
                        children: s.jsx("div", { className: "bg-indigo-600 h-full transition-all duration-300", style: { width: ye + "%" } })
                      })
                    ]
                  })
                ]
              }),
              s.jsxs("div", {
                className: "bg-slate-50 px-4 py-3 border-t border-slate-100 flex items-center justify-between text-xs",
                children: [
                  s.jsx("button", {
                    onClick: se => ve(O, se),
                    className: "font-medium transition-colors flex items-center space-x-1 px-2 py-1 rounded " + (J === O.id ? "bg-emerald-100 text-emerald-800 font-bold" : "text-slate-600 hover:text-indigo-600 hover:bg-slate-200"),
                    title: "复制发给家长的进度通知",
                    children: J === O.id ? s.jsxs(s.Fragment, { children: [s.jsx(us, { className: "w-3.5 h-3.5 text-emerald-600" }), s.jsx("span", { children: "已复制通知文案" })] }) : s.jsxs(s.Fragment, { children: [s.jsx(wi, { className: "w-3.5 h-3.5" }), s.jsx("span", { children: "家校通知" })] })
                  }),
                  s.jsxs("div", {
                    className: "flex items-center space-x-2",
                    children: [
                      s.jsxs("button", {
                        onClick: se => { se.stopPropagation(); N(O.id); },
                        className: "bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200/80 font-bold px-2 py-1 rounded-md transition-colors flex items-center space-x-1 mr-1",
                        title: "为此班追加排课",
                        children: [s.jsx(rs, { className: "w-3 h-3 text-amber-600" }), s.jsx("span", { children: "追加排课" })]
                      }),
                      s.jsx("button", {
                        onClick: se => { se.stopPropagation(); mf(O); },
                        className: "text-slate-500 hover:text-slate-800 p-1 rounded hover:bg-slate-200",
                        title: "导出 Excel / CSV",
                        children: s.jsx(Nf, { className: "w-4 h-4" })
                      }),
                      s.jsx("button", {
                        onClick: se => { se.stopPropagation(); Q(O); },
                        className: "text-slate-500 hover:text-slate-800 p-1 rounded hover:bg-slate-200",
                        title: "打印进度表",
                        children: s.jsx(ji, { className: "w-4 h-4" })
                      }),
                      s.jsx("button", {
                        onClick: se => { se.stopPropagation(); F(O); },
                        className: "text-slate-400 hover:text-rose-600 p-1 rounded hover:bg-rose-50",
                        title: "删除班级",
                        children: s.jsx(Tt, { className: "w-4 h-4" })
                      }),
                      s.jsxs("button", {
                        onClick: () => u(O),
                        className: "bg-indigo-50 text-indigo-700 hover:bg-indigo-100 font-bold px-2.5 py-1 rounded-md transition-colors flex items-center space-x-1 ml-1",
                        children: [s.jsx("span", { children: "管理" }), s.jsx(Fo, { className: "w-3.5 h-3.5" })]
                      })
                    ]
                  })
                ]
              })
            ]
          }, O.id);
        })
      }) : s.jsx("div", {
        className: "bg-white rounded-2xl border border-slate-200 shadow-xs overflow-x-auto",
        children: s.jsxs("table", {
          className: "w-full text-left text-xs",
          children: [
            s.jsx("thead", {
              className: "bg-slate-50 text-slate-400 font-bold uppercase tracking-wider border-b border-slate-200",
              children: s.jsxs("tr", {
                children: [
                  s.jsx("th", {
                    className: "py-3.5 px-3 w-10 text-center text-[11px]",
                    children: s.jsx("input", {
                      type: "checkbox",
                      checked: xe.length > 0 && xe.every(O => selectedScheduleIds.has(O.id)),
                      onChange: toggleSelectAllSchedules,
                      className: "w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer",
                      title: "全选/取消全选"
                    })
                  }),
                  s.jsx("th", { className: "py-3.5 px-4 text-[11px]", children: "班级名称" }),
                  s.jsx("th", { className: "py-3.5 px-4 text-[11px]", children: "关联教材" }),
                  s.jsx("th", { className: "py-3.5 px-4 text-[11px]", children: "频次" }),
                  s.jsx("th", { className: "py-3.5 px-4 text-[11px]", children: "授课老师" }),
                  s.jsx("th", { className: "py-3.5 px-4 text-[11px]", children: "上课时间段" }),
                  s.jsx("th", { className: "py-3.5 px-4 text-[11px]", children: "进度 (已完成/总数)" }),
                  s.jsx("th", { className: "py-3.5 px-4 text-[11px]", children: "首/末课日期" }),
                  s.jsx("th", { className: "py-3.5 px-4 text-right text-[11px]", children: "操作" })
                ]
              })
            }),
            s.jsx("tbody", {
              className: "divide-y divide-slate-100",
              children: xe.map(O => {
                const Me = O.lessons.filter(pe => pe.status === "completed").length;
                const isSelected = selectedScheduleIds.has(O.id);
                return s.jsxs("tr", {
                  className: "transition-colors " + (isSelected ? "bg-indigo-50/60 hover:bg-indigo-50" : "hover:bg-slate-50"),
                  children: [
                    s.jsx("td", {
                      className: "py-3.5 px-3 text-center",
                      onClick: pe => pe.stopPropagation(),
                      children: s.jsx("input", {
                        type: "checkbox",
                        checked: isSelected,
                        onChange: pe => toggleSelectSchedule(O.id, pe),
                        className: "w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                      })
                    }),
                    s.jsx("td", { className: "py-3.5 px-4 font-bold text-slate-900", children: O.className }),
                    s.jsx("td", {
                      className: "py-3.5 px-4",
                      children: s.jsxs("span", {
                        className: "font-extrabold text-amber-900 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-lg text-xs flex items-center space-x-1 w-fit",
                        children: [
                          s.jsx(Nt, { className: "w-3 h-3 text-amber-600" }),
                          s.jsx("span", { children: window.ClassTableTextbook.current(O).textbook })
                        ]
                      })
                    }),
                    s.jsx("td", {
                      className: "py-3.5 px-4",
                      children: s.jsx("span", {
                        className: "px-2 py-0.5 rounded font-bold text-[10px] uppercase " + (O.frequency === "1x_week" ? "bg-blue-50 text-blue-700" : "bg-emerald-50 text-emerald-800"),
                        children: O.frequency === "1x_week" ? "一周一次" : "一周两次"
                      })
                    }),
                    s.jsx("td", { className: "py-3.5 px-4 text-slate-700 font-medium", children: O.teacher }),
                    s.jsx("td", { className: "py-3.5 px-4 text-slate-600", children: O.slots.map(pe => al[pe.dayOfWeek] + " " + pe.startTime).join(", ") }),
                    s.jsx("td", {
                      className: "py-3.5 px-4",
                      children: s.jsxs("span", {
                        className: "font-bold text-slate-800",
                        children: [Me, " / ", O.totalLessons]
                      })
                    }),
                    s.jsxs("td", { className: "py-3.5 px-4 text-slate-500 text-[11px]", children: [O.startDate, " ~ ", O.endDate] }),
                    s.jsxs("td", {
                      className: "py-3.5 px-4 text-right space-x-2",
                      children: [
                        s.jsx("button", { onClick: () => u(O), className: "text-indigo-600 font-bold hover:underline", children: "查看进度表" }),
                        s.jsx("button", { onClick: pe => ve(O, pe), className: "text-slate-600 hover:text-slate-900", children: "通知" }),
                        s.jsx("button", { onClick: pe => { pe.stopPropagation(); F(O); }, className: "text-rose-600 hover:text-rose-800 font-semibold", children: "删除" })
                      ]
                    })
                  ]
                }, O.id);
              })
            })
          ]
        })
      }),
      B && s.jsx("div", {
        className: "fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4",
        children: s.jsxs("div", {
          className: "bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4",
          children: [
            s.jsxs("div", {
              className: "flex items-center space-x-3 text-rose-600",
              children: [
                s.jsx("div", { className: "w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center shrink-0", children: s.jsx(Tt, { className: "w-5 h-5 text-rose-600" }) }),
                s.jsxs("div", {
                  children: [
                    s.jsx("h3", { className: "font-extrabold text-slate-900 text-base", children: "确认彻底删除班级？" }),
                    s.jsx("p", { className: "text-xs text-slate-500", children: "该操作不可撤销，班级进度表数据将清除。" })
                  ]
                })
              ]
            }),
            s.jsxs("div", {
              className: "p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-xs space-y-1",
              children: [
                s.jsxs("div", { className: "flex justify-between", children: [s.jsx("span", { className: "text-slate-500", children: "班级名称：" }), s.jsx("span", { className: "font-bold text-slate-900", children: B.className })] }),
                s.jsxs("div", { className: "flex justify-between", children: [s.jsx("span", { className: "text-slate-500", children: "当前教材：" }), s.jsx("span", { className: "font-semibold text-indigo-600", children: window.ClassTableTextbook.current(B).textbook })] }),
                s.jsxs("div", { className: "flex justify-between", children: [s.jsx("span", { className: "text-slate-500", children: "授课教师：" }), s.jsx("span", { className: "font-medium text-slate-800", children: B.teacher })] })
              ]
            }),
            s.jsxs("div", {
              className: "flex justify-end space-x-2 pt-2",
              children: [
                s.jsx("button", { type: "button", onClick: () => F(null), className: "px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-full transition-colors", children: "取消" }),
                s.jsx("button", { type: "button", onClick: () => { D(B.id); F(null); }, className: "px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-full shadow-sm transition-all", children: "确认彻底删除" })
              ]
            })
          ]
        })
      }),
      isBatchDeleteModalOpen && s.jsx("div", {
        className: "fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4",
        children: s.jsxs("div", {
          className: "bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4 animate-scaleUp",
          children: [
            s.jsxs("div", {
              className: "flex items-center space-x-3 text-rose-600",
              children: [
                s.jsx("div", { className: "w-10 h-10 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center shrink-0", children: s.jsx(Tt, { className: "w-5 h-5 text-rose-600" }) }),
                s.jsxs("div", {
                  children: [
                    s.jsx("h3", { className: "font-extrabold text-slate-900 text-base", children: "确认批量删除已选排课班级？" }),
                    s.jsx("p", { className: "text-xs text-slate-500", children: "此操作不可撤销，所选班级的全部排课明细与进度数据将被彻底清除。" })
                  ]
                })
              ]
            }),
            s.jsxs("div", {
              className: "p-3.5 bg-rose-50/70 rounded-xl border border-rose-100 text-xs text-rose-950 space-y-1.5 font-medium",
              children: [
                s.jsxs("div", {
                  className: "flex justify-between items-center font-bold",
                  children: [
                    s.jsx("span", { children: "待删除班级总数：" }),
                    s.jsxs("span", { className: "text-rose-700 font-mono text-sm", children: [selectedScheduleIds.size, " 个班级"] })
                  ]
                }),
                s.jsxs("div", {
                  className: "flex justify-between items-center font-bold",
                  children: [
                    s.jsx("span", { children: "涉及排课总课次：" }),
                    s.jsxs("span", { className: "text-rose-700 font-mono text-sm", children: [totalLessonsInSelected, " 节排课"] })
                  ]
                })
              ]
            }),
            s.jsxs("div", {
              className: "space-y-1.5 max-h-48 overflow-y-auto pr-1 border border-slate-100 rounded-xl p-2 bg-slate-50/50",
              children: [
                s.jsx("div", { className: "text-[11px] font-bold text-slate-400 px-1 mb-1", children: "即将删除的班级清单：" }),
                selectedSchedulesList.map(O => s.jsxs("div", {
                  className: "p-2 bg-white rounded-lg border border-slate-200 text-xs flex items-center justify-between",
                  children: [
                    s.jsxs("div", {
                      children: [
                        s.jsx("span", { className: "font-bold text-slate-900", children: O.className }),
                        s.jsxs("span", { className: "text-slate-400 ml-2 text-[11px]", children: ["(", window.ClassTableTextbook.current(O).textbook, " · ", O.teacher, ")"] })
                      ]
                    }),
                    s.jsxs("span", { className: "font-mono text-slate-600 text-[11px] bg-slate-100 px-2 py-0.5 rounded font-semibold", children: [O.lessons ? O.lessons.length : O.totalLessons, " 节课"] })
                  ]
                }, O.id))
              ]
            }),
            s.jsxs("div", {
              className: "flex justify-end space-x-2 pt-2 border-t border-slate-100",
              children: [
                s.jsx("button", {
                  type: "button",
                  onClick: () => setIsBatchDeleteModalOpen(false),
                  className: "px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-full transition-colors",
                  children: "取消"
                }),
                s.jsxs("button", {
                  type: "button",
                  onClick: executeBatchDelete,
                  className: "px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-full shadow-sm transition-all flex items-center space-x-1.5",
                  children: [
                    s.jsx(Tt, { className: "w-4 h-4" }),
                    s.jsxs("span", { children: ["确认批量删除 (", selectedScheduleIds.size, " 个班级)"] })
                  ]
                })
              ]
            })
          ]
        })
      })
    ]
  });
},Eb=({schedule:r,templates:T=[],holidays:j=[],onUpdateSchedule:u,onDeleteSchedule:N,onBack:D,onOpenPrintModal:Q,onApplySchedule:applyChange=u,onRequestAuth:requestEdit=callback=>callback()})=>{
  const [H, R] = _.useState("all");
  const [b, X] = _.useState("");
  const [S, Z] = _.useState(null);
  const [V, ie] = _.useState(!1);
  const [Y, ae] = _.useState(!1);
  const [J, de] = _.useState(7);
  const [B, F] = _.useState(!1);
  const [ve, xe] = _.useState(1);
  const [I, me] = _.useState(1);
  const [O, Me] = _.useState("请假/休课顺延");
  const [pe, ye] = _.useState(!1);
  const [P, se] = _.useState(1);
  const [_e, A] = _.useState("");
  const [y, K] = _.useState(1);
  const [ce, te] = _.useState(1);
  const [d, C] = _.useState(!1);
  const [$, W] = _.useState(!1);
  const [G, he] = _.useState(r.className);
  const [Ne, Ve] = _.useState(r.textbook || "Big Fun 1");
  const [He, Et] = _.useState(r.teacher);
  const [At, L] = _.useState(r.classroom);
  const [Se, re] = _.useState([]);
  const [nt, Qe] = _.useState("");

  const [lessonMonth, setLessonMonth] = _.useState("");
  const [isMonthlyReplanOpen, setIsMonthlyReplanOpen] = _.useState(false);
  _.useEffect(() => { setSelectedLessonIds(new Set()); }, [lessonMonth, H, b, r.id]);

  // Batch delete lesson state
  const [selectedLessonIds, setSelectedLessonIds] = _.useState(new Set());
  const [isBatchLessonModalOpen, setIsBatchLessonModalOpen] = _.useState(false);
  const [autoRenumberLessons, setAutoRenumberLessons] = _.useState(true);
  const [singleLessonToDelete, setSingleLessonToDelete] = _.useState(null);

  // Insert lesson state & helpers
  const [isInsertLessonModalOpen, setIsInsertLessonModalOpen] = _.useState(false);
  const [insertTargetPosition, setInsertTargetPosition] = _.useState(1);
  const [insertLessonCode, setInsertLessonCode] = _.useState("Review 1");
  const [insertLessonTopic, setInsertLessonTopic] = _.useState("阶段知识点综合复习与测评");
  const [insertLessonTeacher, setInsertLessonTeacher] = _.useState(r.teacher);
  const [insertLessonClassroom, setInsertLessonClassroom] = _.useState(r.classroom);
  const [insertLessonNote, setInsertLessonNote] = _.useState("特定插入课次");
  const [insertDateMode, setInsertDateMode] = _.useState("slot_shift"); // "slot_shift" | "custom"
  const [insertCustomDate, setInsertCustomDate] = _.useState(r.startDate || "");
  const [insertCustomTimeSlot, setInsertCustomTimeSlot] = _.useState("");
  const [insertAutoShiftSubsequent, setInsertAutoShiftSubsequent] = _.useState(true);

  const insertPresets = [
    { label: "🎯 复习课 (Review)", code: "Review", topic: "阶段知识点综合复习与重点强化", note: "阶段复习加课" },
    { label: "📝 阶段测验 (Quiz)", code: "Quiz", topic: "单元知识点测评与随堂测验", note: "阶段测验" },
    { label: "🏆 期中考 (Midterm)", code: "Midterm", topic: "期中能力综合测评与诊断", note: "期中考试" },
    { label: "🏅 期末总复习 (Final)", code: "Final Exam", topic: "期末全真结课总复习与综合评定", note: "期末总评" },
    { label: "💡 补课答疑 (Makeup)", code: "Makeup", topic: "难点攻坚与个别答疑加练", note: "补课答疑" },
    { label: "🎉 活动拓展 (Activity)", code: "Activity", topic: "阶段性教学成果汇报与实践课", note: "活动拓展课" }
  ];

  const getNextSlotDate = (afterDateStr, slots, holidaysList = []) => {
    let d = new Date(afterDateStr + "T00:00:00");
    d.setDate(d.getDate() + 1);
    const validSlots = slots && slots.length > 0 ? slots : [{ dayOfWeek: 3, startTime: "17:00", endTime: "18:30" }, { dayOfWeek: 6, startTime: "09:30", endTime: "11:00" }];
    const isValid = (dt) => {
      const dow = dt.getDay();
      if (!validSlots.some(s => s.dayOfWeek === dow)) return false;
      const yr = dt.getFullYear();
      const mo = String(dt.getMonth() + 1).padStart(2, "0");
      const dy = String(dt.getDate()).padStart(2, "0");
      const dStr = yr + "-" + mo + "-" + dy;
      if (holidaysList && holidaysList.length) {
        if (holidaysList.some(h => (h.date === dStr) || (h.startDate && h.endDate && dStr >= h.startDate && dStr <= h.endDate))) {
          return false;
        }
      }
      return true;
    };
    let safetyCounter = 0;
    while (!isValid(d) && safetyCounter < 180) {
      d.setDate(d.getDate() + 1);
      safetyCounter++;
    }
    const yr = d.getFullYear();
    const mo = String(d.getMonth() + 1).padStart(2, "0");
    const dy = String(d.getDate()).padStart(2, "0");
    const dow = d.getDay();
    const slot = validSlots.find(s => s.dayOfWeek === dow) || validSlots[0];
    return {
      date: yr + "-" + mo + "-" + dy,
      dayOfWeekStr: al[dow],
      timeSlot: slot ? (slot.startTime + "-" + slot.endTime) : "17:00-18:30"
    };
  };

  const openInsertLessonModal = (afterLessonIndex) => {
    const pos = afterLessonIndex !== undefined ? Math.max(1, Math.min(afterLessonIndex + 1, r.lessons.length + 1)) : r.lessons.length + 1;
    setInsertTargetPosition(pos);
    setInsertLessonCode("Review 1");
    setInsertLessonTopic("阶段知识点综合复习与测评");
    setInsertLessonTeacher(r.teacher);
    setInsertLessonClassroom(r.classroom);
    setInsertLessonNote("特定插入课次");
    setInsertDateMode("slot_shift");
    setInsertAutoShiftSubsequent(true);

    const targetIdx = pos - 1;
    if (targetIdx < r.lessons.length) {
      setInsertCustomDate(r.lessons[targetIdx].date);
      setInsertCustomTimeSlot(r.lessons[targetIdx].timeSlot);
    } else if (r.lessons.length > 0) {
      const nextInfo = getNextSlotDate(r.lessons[r.lessons.length - 1].date, r.slots, j);
      setInsertCustomDate(nextInfo.date);
      setInsertCustomTimeSlot(nextInfo.timeSlot);
    } else {
      setInsertCustomDate(r.startDate || new Date().toISOString().split("T")[0]);
      setInsertCustomTimeSlot("17:00-18:30");
    }
    setIsInsertLessonModalOpen(true);
  };

  const handleConfirmInsertLesson = () => {
    if (!insertLessonCode.trim()) {
      alert("请输入课次编号（例如 Review 1）");
      return;
    }
    re(prev => [...prev, r]);
    const orig = [...r.lessons];
    const targetIdx = Math.max(0, Math.min(insertTargetPosition - 1, orig.length));
    const slots = r.slots && r.slots.length > 0 ? r.slots : [{ dayOfWeek: 3, startTime: "17:00", endTime: "18:30" }, { dayOfWeek: 6, startTime: "09:30", endTime: "11:00" }];

    let newDate = "";
    let newDow = "";
    let newTime = "";

    const shiftedOrig = orig.map(l => ({ ...l }));

    if (insertAutoShiftSubsequent) {
      if (insertDateMode === "slot_shift") {
        if (targetIdx < orig.length) {
          newDate = orig[targetIdx].date;
          newDow = orig[targetIdx].dayOfWeekStr;
          newTime = orig[targetIdx].timeSlot;

          for (let i = targetIdx; i < orig.length; i++) {
            if (i + 1 < orig.length) {
              shiftedOrig[i].date = orig[i + 1].date;
              shiftedOrig[i].dayOfWeekStr = orig[i + 1].dayOfWeekStr;
              shiftedOrig[i].timeSlot = orig[i + 1].timeSlot;
            } else {
              const nextInfo = getNextSlotDate(orig[orig.length - 1].date, slots, j);
              shiftedOrig[i].date = nextInfo.date;
              shiftedOrig[i].dayOfWeekStr = nextInfo.dayOfWeekStr;
              shiftedOrig[i].timeSlot = nextInfo.timeSlot;
            }
          }
        } else {
          const nextInfo = orig.length > 0 ? getNextSlotDate(orig[orig.length - 1].date, slots, j) : { date: r.startDate, dayOfWeekStr: "周一", timeSlot: "17:00-18:30" };
          newDate = nextInfo.date;
          newDow = nextInfo.dayOfWeekStr;
          newTime = nextInfo.timeSlot;
        }
      } else {
        newDate = insertCustomDate;
        const dObj = new Date(insertCustomDate + "T00:00:00");
        newDow = al[dObj.getDay()];
        newTime = insertCustomTimeSlot || (slots[0] ? (slots[0].startTime + "-" + slots[0].endTime) : "17:00-18:30");

        for (let i = targetIdx; i < orig.length; i++) {
          if (i + 1 < orig.length) {
            shiftedOrig[i].date = orig[i + 1].date;
            shiftedOrig[i].dayOfWeekStr = orig[i + 1].dayOfWeekStr;
            shiftedOrig[i].timeSlot = orig[i + 1].timeSlot;
          } else {
            const nextInfo = getNextSlotDate(orig[orig.length - 1].date, slots, j);
            shiftedOrig[i].date = nextInfo.date;
            shiftedOrig[i].dayOfWeekStr = nextInfo.dayOfWeekStr;
            shiftedOrig[i].timeSlot = nextInfo.timeSlot;
          }
        }
      }
    } else {
      newDate = insertCustomDate || (targetIdx < orig.length ? orig[targetIdx].date : r.startDate);
      const dObj = new Date(newDate + "T00:00:00");
      newDow = al[dObj.getDay()];
      newTime = insertCustomTimeSlot || (targetIdx < orig.length ? orig[targetIdx].timeSlot : (slots[0] ? (slots[0].startTime + "-" + slots[0].endTime) : "17:00-18:30"));
    }

    const createdLesson = {
      textbook: (orig[targetIdx] || orig[targetIdx - 1] || {}).textbook || r.textbook || "未设教材",
      id: "les_ins_" + Date.now() + "_" + Math.random().toString(36).substring(2, 7),
      lessonIndex: targetIdx + 1,
      date: newDate,
      dayOfWeekStr: newDow,
      timeSlot: newTime,
      lessonCode: insertLessonCode.trim(),
      topic: insertLessonTopic.trim() || "特定插入课次",
      teacher: insertLessonTeacher.trim() || r.teacher,
      classroom: insertLessonClassroom.trim() || r.classroom,
      status: "scheduled",
      note: insertLessonNote.trim() || "特定插入课次"
    };

    const resultLessons = [
      ...shiftedOrig.slice(0, targetIdx),
      createdLesson,
      ...shiftedOrig.slice(targetIdx)
    ].map((les, idx) => ({ ...les, lessonIndex: idx + 1 }));

    const lastLesson = resultLessons[resultLessons.length - 1];
    const newSchedule = {
      ...r,
      lessons: resultLessons,
      totalLessons: resultLessons.length,
      endDate: lastLesson ? lastLesson.date : r.endDate,
      updatedAt: new Date().toISOString().split("T")[0]
    };

    u(newSchedule);
    setIsInsertLessonModalOpen(false);
    const shiftedCount = insertAutoShiftSubsequent ? Math.max(0, orig.length - targetIdx) : 0;
    Qe("🎉 已成功在第 " + (targetIdx + 1) + " 课插入【" + createdLesson.lessonCode + " - " + createdLesson.topic + "】" + (shiftedCount > 0 ? "，后续 " + shiftedCount + " 节课次已自动往后顺延！" : "！"));
    setTimeout(() => Qe(""), 4500);
  };

  const Mt = r.lessons.filter(M => {
    const ze = H === "all" ||
               (H === "completed" && M.status === "completed") ||
               (H === "scheduled" && M.status === "scheduled") ||
               (H === "cancelled" && (M.status === "cancelled" || M.status === "holiday"));
    const Fe = (M.textbook || r.textbook || "").toLowerCase().includes(b.toLowerCase()) || M.lessonCode.toLowerCase().includes(b.toLowerCase()) ||
               M.topic.toLowerCase().includes(b.toLowerCase()) ||
               M.date.includes(b);
    return ze && Fe && (!lessonMonth || M.date.startsWith(lessonMonth));
  });

  const bt = (M, ze, Fe) => {
    const h = r.lessons.map(q => q.id === M ? { ...q, [ze]: Fe } : q);
    u({ ...r, lessons: h, updatedAt: new Date().toISOString().split("T")[0] });
  };

  const ft = () => {
    if (J <= 0) return;
    const M = r.lessons.map(Fe => {
      if (Fe.status === "scheduled") {
        const h = new Date(Fe.date);
        h.setDate(h.getDate() + J);
        const q = h.toISOString().split("T")[0];
        const ee = h.getDay();
        return {
          ...Fe,
          date: q,
          dayOfWeekStr: al[ee],
          note: Fe.note ? Fe.note + " (延期" + J + "天)" : "[已统一延期" + J + "天]"
        };
      }
      return Fe;
    });
    const ze = M[M.length - 1];
    u({
      ...r,
      endDate: ze ? ze.date : r.endDate,
      lessons: M,
      updatedAt: new Date().toISOString().split("T")[0]
    });
    ae(!1);
    alert("已将后续所有未上课次统一延期 " + J + " 天");
  };

  const Vt = () => {
    const M = bf(r);
    navigator.clipboard.writeText(M);
    ie(!0);
    setTimeout(() => ie(!1), 2500);
  };

  // Batch lesson delete helpers
  const toggleSelectLesson = (id) => {
    setSelectedLessonIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAllFilteredLessons = () => {
    const allSelected = Mt.length > 0 && Mt.every(M => selectedLessonIds.has(M.id));
    if (allSelected) {
      setSelectedLessonIds(prev => {
        const next = new Set(prev);
        Mt.forEach(M => next.delete(M.id));
        return next;
      });
    } else {
      setSelectedLessonIds(prev => {
        const next = new Set(prev);
        Mt.forEach(M => next.add(M.id));
        return next;
      });
    }
  };

  const clearLessonSelection = () => {
    setSelectedLessonIds(new Set());
  };

  const confirmBatchDeleteLessons = () => {
    if (!selectedLessonIds.size) return;
    try {
      const updated = window.ClassTableMonthly.removeLessons(r, [...selectedLessonIds], autoRenumberLessons);
      if (applyChange(updated) !== true) return;
      re(previous => [...previous, r]);
      setSelectedLessonIds(new Set());
      setIsBatchLessonModalOpen(false);
      Qe("已成功批量删除 " + (r.lessons.length - updated.lessons.length) + " 节课次，可撤回本次操作。");
      setTimeout(() => Qe(""), 4000);
    } catch (error) { alert(error.message); }
  };

  const confirmSingleLessonDelete = (lesson) => {
    re(prev => [...prev, r]);
    let remaining = r.lessons.filter(M => M.id !== lesson.id);
    if (autoRenumberLessons) {
      remaining = remaining.map((M, idx) => ({ ...M, lessonIndex: idx + 1 }));
    }
    const lastLesson = remaining[remaining.length - 1];
    const newEndDate = lastLesson ? lastLesson.date : r.startDate;
    u({
      ...r,
      lessons: remaining,
      totalLessons: remaining.length,
      endDate: newEndDate,
      updatedAt: new Date().toISOString().split("T")[0]
    });
    setSingleLessonToDelete(null);
    Qe("已删除第 " + lesson.lessonIndex + " 课【" + lesson.lessonCode + "】！");
    setTimeout(() => Qe(""), 4000);
  };

  return s.jsxs("div", {
    className: "space-y-6 max-w-7xl mx-auto pb-12",
    children: [
      s.jsxs("div", {
        className: "bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4",
        children: [
          s.jsxs("div", {
            className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4",
            children: [
              s.jsxs("div", {
                className: "flex items-center space-x-3",
                children: [
                  s.jsxs("button", {
                    onClick: D,
                    className: "p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full transition-colors",
                    title: "返回班级列表",
                    children: s.jsx(xm, { className: "w-4 h-4" })
                  }),
                  s.jsxs("div", {
                    children: [
                      s.jsxs("div", {
                        className: "flex items-center space-x-2",
                        children: [
                          s.jsx("h1", { className: "text-lg font-extrabold text-slate-900 tracking-tight", children: r.className }),
                          s.jsxs("span", {
                            className: "font-extrabold text-amber-900 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md text-xs flex items-center space-x-1",
                            children: [
                              s.jsx(Nt, { className: "w-3 h-3 text-amber-600" }),
                              s.jsx("span", { children: (window.ClassTableTextbook.current(r).upcoming ? "即将使用: " : "当前教材: ") + window.ClassTableTextbook.current(r).textbook })
                            ]
                          }),
                          s.jsxs("span", {
                            className: "bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold px-2 py-0.5 rounded-md flex items-center space-x-1",
                            children: [
                              s.jsx(Io, { className: "w-3 h-3 text-slate-400" }),
                              s.jsx("span", { children: r.teacher })
                            ]
                          })
                        ]
                      }),
                      s.jsxs("p", { className: "text-xs text-slate-500 mt-0.5", children: ["班级代码: ", r.id, " | 最近更新: ", r.updatedAt || r.startDate] })
                    ]
                  })
                ]
              }),
              s.jsxs("div", {
                className: "flex items-center space-x-2 flex-wrap gap-1",
                children: [
                  s.jsxs("button", {
                    onClick: Vt,
                    className: "px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full text-xs font-bold transition-colors flex items-center space-x-1",
                    children: [
                      V ? s.jsx(us, { className: "w-3.5 h-3.5 text-emerald-600" }) : s.jsx(wi, { className: "w-3.5 h-3.5 text-slate-500" }),
                      s.jsx("span", { children: V ? "已复制通知" : "家校通知" })
                    ]
                  }),
                  s.jsxs("button", {
                    onClick: () => mf(r),
                    className: "px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full text-xs font-bold transition-colors flex items-center space-x-1",
                    children: [
                      s.jsx(Nf, { className: "w-3.5 h-3.5 text-slate-500" }),
                      s.jsx("span", { children: "导出 Excel" })
                    ]
                  }),
                  s.jsxs("button", {
                    onClick: () => Q(r),
                    className: "px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full text-xs font-bold transition-colors flex items-center space-x-1",
                    children: [
                      s.jsx(ji, { className: "w-3.5 h-3.5 text-slate-500" }),
                      s.jsx("span", { children: "打印排课单" })
                    ]
                  }),
                  s.jsxs("button", {
                    onClick: () => W(!0),
                    className: "px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold transition-colors flex items-center space-x-1",
                    children: [
                      s.jsx(sn, { className: "w-3.5 h-3.5 text-indigo-600" }),
                      s.jsx("span", { children: "修改基本信息" })
                    ]
                  }),
                  N && s.jsx("button", {
                    onClick: () => C(!0),
                    className: "p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-full text-xs font-bold transition-colors",
                    title: "删除此班级进度表",
                    children: s.jsx(Tt, { className: "w-3.5 h-3.5" })
                  })
                ]
              })
            ]
          }),
          s.jsxs("div", {
            className: "grid grid-cols-2 md:grid-cols-4 gap-4 text-xs text-slate-600",
            children: [
              s.jsxs("div", {
                className: "space-y-0.5",
                children: [
                  s.jsx("span", { className: "text-slate-400 block", children: "授课教师:" }),
                  s.jsxs("span", {
                    className: "font-bold text-slate-800 flex items-center space-x-1",
                    children: [
                      s.jsx(Io, { className: "w-3.5 h-3.5 text-indigo-600" }),
                      s.jsx("span", { children: r.teacher })
                    ]
                  })
                ]
              }),
              s.jsxs("div", {
                className: "space-y-0.5",
                children: [
                  s.jsx("span", { className: "text-slate-400 block", children: "上课教室:" }),
                  s.jsxs("span", {
                    className: "font-bold text-slate-800 flex items-center space-x-1",
                    children: [
                      s.jsx(Wo, { className: "w-3.5 h-3.5 text-indigo-600" }),
                      s.jsx("span", { children: r.classroom })
                    ]
                  })
                ]
              }),
              s.jsxs("div", {
                className: "space-y-0.5",
                children: [
                  s.jsx("span", { className: "text-slate-400 block", children: "固定排课时段:" }),
                  s.jsxs("span", {
                    className: "font-bold text-slate-800 flex items-center space-x-1",
                    children: [
                      s.jsx(Na, { className: "w-3.5 h-3.5 text-amber-600" }),
                      s.jsx("span", { children: r.slots.map(M => al[M.dayOfWeek] + " " + M.startTime + "-" + M.endTime).join(" / ") })
                    ]
                  })
                ]
              }),
              s.jsxs("div", {
                className: "space-y-0.5",
                children: [
                  s.jsx("span", { className: "text-slate-400 block", children: "开课与预结课日期:" }),
                  s.jsxs("span", {
                    className: "font-bold text-slate-800 flex items-center space-x-1",
                    children: [
                      s.jsx(rs, { className: "w-3.5 h-3.5 text-indigo-600" }),
                      s.jsxs("span", { children: [r.startDate, " 至 ", r.endDate] })
                    ]
                  })
                ]
              })
            ]
          }),
          (() => {
            const M = Sa(new Date);
            const ze = r.lessons.filter(q => q.date <= M).length;
            const Fe = Math.max(0, r.totalLessons - ze);
            const h = Math.round(ze / (r.totalLessons || 1) * 100);
            return s.jsxs("div", {
              className: "bg-gradient-to-r from-indigo-50/90 via-purple-50/70 to-slate-50 border border-indigo-100 p-4 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs shadow-2xs",
              children: [
                s.jsxs("div", {
                  className: "flex items-center space-x-3",
                  children: [
                    s.jsxs("div", { className: "w-11 h-11 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-mono font-bold text-sm shadow-xs shrink-0", children: [h, "%"] }),
                    s.jsxs("div", {
                      children: [
                        s.jsxs("div", { className: "font-bold text-slate-800 flex items-center space-x-2", children: [
                          s.jsxs("span", { children: ["📅 课程完成度自动呈现 (今日: ", M, ")"] }),
                          s.jsx("span", { className: "text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full border border-emerald-200", children: "按时间节点实时判定" })
                        ]}),
                        s.jsxs("div", { className: "text-slate-600 space-x-3 mt-1 font-medium", children: [
                          s.jsxs("span", { children: ["截至今日已上课: ", s.jsx("strong", { className: "text-indigo-700 font-bold", children: ze }), " 节"] }),
                          s.jsx("span", { className: "text-slate-300", children: "|" }),
                          s.jsxs("span", { children: ["剩余待上: ", s.jsx("strong", { className: "text-amber-700 font-bold", children: Fe }), " 节"] }),
                          s.jsx("span", { className: "text-slate-300", children: "|" }),
                          s.jsxs("span", { children: ["全期总排课: ", s.jsx("strong", { className: "text-slate-800 font-bold", children: r.totalLessons }), " 节"] })
                        ]})
                      ]
                    })
                  ]
                }),
                s.jsxs("div", {
                  className: "flex items-center space-x-2 self-start md:self-center flex-wrap gap-2",
                  children: [
                    Se.length > 0 && s.jsxs("button", {
                      type: "button",
                      onClick: () => {
                        const q = Se[Se.length - 1];
                        if (applyChange(q) !== true) return;
                        re(ee => ee.slice(0, ee.length - 1));
                        Qe("已成功撤回上一次操作，课表恢复原样！");
                        setTimeout(() => Qe(""), 4000);
                      },
                      className: "px-3.5 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-lg font-extrabold text-xs shadow-xs flex items-center space-x-1.5 transition-all hover:scale-[1.02] animate-pulse",
                      title: "撤回上一次操作，恢复先前的课表数据",
                      children: [
                        s.jsx(Si, { className: "w-3.5 h-3.5" }),
                        s.jsxs("span", { children: ["↩️ 撤回上一次操作 (", Se.length, ")"] })
                      ]
                    }),
                    s.jsxs("button", {
                      type: "button",
                      onClick: () => {
                        const q = r.lessons.find(ee => ee.date >= M) || r.lessons[0];
                        xe(q ? q.lessonIndex : 1);
                        F(!0);
                      },
                      className: "px-3.5 py-2 bg-white hover:bg-amber-50 text-amber-900 border border-amber-300 rounded-lg font-bold text-xs shadow-2xs flex items-center space-x-1.5 transition-all hover:scale-[1.02]",
                      title: "因请假休课或临时调课，将指定课次及后续课程整体往后顺延",
                      children: [
                        s.jsx(Na, { className: "w-3.5 h-3.5 text-amber-600" }),
                        s.jsx("span", { children: "休课顺延重排" })
                      ]
                    }),
                    s.jsxs("button", {
                      type: "button",
                      onClick: () => {
                        const q = r.lessons.find(ee => ee.date >= M) || r.lessons[0];
                        se(q ? q.lessonIndex : 1);
                        T && T.length > 0 && A(T[0].id);
                        ye(!0);
                      },
                      className: "px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold text-xs shadow-xs flex items-center space-x-1.5 transition-all hover:scale-[1.02]",
                      title: "中途升班、更换教材或调整教学路线",
                      children: [
                        s.jsx(sl, { className: "w-3.5 h-3.5 text-amber-300" }),
                        s.jsx("span", { children: "中途升级/换教材" })
                      ]
                    })
                  ]
                })
              ]
            });
          })(),
          nt && s.jsxs("div", {
            className: "bg-emerald-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center justify-between border border-emerald-600 animate-fadeIn",
            children: [
              s.jsxs("div", {
                className: "flex items-center space-x-2",
                children: [
                  s.jsx(us, { className: "w-4 h-4 text-emerald-100" }),
                  s.jsx("span", { children: nt })
                ]
              }),
              s.jsx("button", { onClick: () => Qe(""), className: "text-white/80 hover:text-white font-bold text-sm px-1", children: "✕" })
            ]
          })
        ]
      }),
      isMonthlyReplanOpen && s.jsx(MonthlyReplanModal, {
        schedule: r, templates: T, holidays: j,
        initialMonth: lessonMonth || Sa(new Date()).slice(0, 7),
        onClose: () => setIsMonthlyReplanOpen(false),
        onApply: updated => {
          if (applyChange(updated) !== true) return;
          re(previous => [...previous, r]);
          setSelectedLessonIds(new Set());
          setIsMonthlyReplanOpen(false);
          Qe("已替换所选月份的排课，可撤回本次操作。");
          setTimeout(() => Qe(""), 4000);
        }
      }),
      s.jsxs("div", {
        className: "bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3",
        children: [
          s.jsxs("div", {
            className: "flex items-center space-x-2 flex-wrap gap-2",
            children: [
              s.jsxs("span", { className: "text-xs font-bold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200", children: ["全部课次 (", r.lessons.length, " 节)"] }),
              selectedLessonIds.size > 0 && s.jsxs("span", { className: "text-xs font-extrabold text-rose-700 bg-rose-50 px-3 py-1.5 rounded-full border border-rose-200", children: ["已勾选 ", selectedLessonIds.size, " 节"] }),
              s.jsx("span", { className: "text-[11px] text-slate-400", children: "选择月份后可全选该月课次批量删除，或预览并重新排课。" }),
              s.jsx("input", {
                type: "month", value: lessonMonth, "aria-label": "筛选课次月份",
                onChange: event => setLessonMonth(event.target.value),
                className: "px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
              }),
              lessonMonth && s.jsx("button", { type: "button", className: "text-xs text-indigo-700 underline", onClick: () => setLessonMonth(""), children: "全部月份" }),
              s.jsx("button", { type: "button", onClick: toggleSelectAllFilteredLessons, disabled: !Mt.length,
                className: "px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-bold disabled:opacity-50",
                children: Mt.length > 0 && Mt.every(lesson => selectedLessonIds.has(lesson.id)) ? "取消全选" : "全选当前课次" }),
              s.jsx("button", { type: "button", disabled: !selectedLessonIds.size, onClick: () => requestEdit(() => setIsBatchLessonModalOpen(true)),
                className: "px-3 py-1.5 bg-rose-600 text-white rounded-lg text-xs font-bold disabled:opacity-50",
                children: "批量删除已选 (" + selectedLessonIds.size + ")" }),
              s.jsx("button", { type: "button", onClick: () => requestEdit(() => setIsMonthlyReplanOpen(true)),
                className: "px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-bold", children: "按月份重新排课" })
            ]
          }),
          s.jsxs("div", {
            className: "flex items-center space-x-2 flex-wrap gap-2",
            children: [
              s.jsxs("div", {
                className: "relative",
                children: [
                  s.jsx(_i, { className: "w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" }),
                  s.jsx("input", {
                    type: "text",
                    value: b,
                    onChange: M => X(M.target.value),
                    placeholder: "搜索课次代码/主题...",
                    className: "pl-8 pr-3 py-1.5 text-xs border border-slate-200 rounded-md bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 w-48"
                  })
                ]
              }),
              s.jsxs("button", {
                type: "button",
                onClick: () => openInsertLessonModal(r.lessons.length),
                className: "px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-xs font-bold transition-all shadow-xs flex items-center space-x-1 hover:scale-[1.02]",
                title: "在已有课表中插入特定课次，并自动将后续课次往后顺延",
                children: [
                  s.jsx("svg", {
                    className: "w-3.5 h-3.5 text-white",
                    fill: "none",
                    viewBox: "0 0 24 24",
                    stroke: "currentColor",
                    strokeWidth: 2.5,
                    children: s.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M12 4.5v15m7.5-7.5h-15" })
                  }),
                  s.jsx("span", { children: "插入特定课次" })
                ]
              }),
              s.jsxs("button", {
                onClick: () => ae(!0),
                className: "px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded-full text-xs font-bold transition-colors flex items-center space-x-1",
                title: "因天气或突发休课，一键顺延后续所有课次",
                children: [
                  s.jsx(Ni, { className: "w-3.5 h-3.5 text-amber-600" }),
                  s.jsx("span", { children: "一键顺延后续课次" })
                ]
              })
            ]
          })
        ]
      }),
      selectedLessonIds.size > 0 && s.jsxs("div", {
        className: "bg-rose-900 text-white p-3.5 rounded-2xl shadow-lg flex flex-col sm:flex-row items-center justify-between gap-3 border border-rose-700 animate-fadeIn",
        children: [
          s.jsxs("div", {
            className: "flex items-center space-x-3",
            children: [
              s.jsx("span", {
                className: "w-7 h-7 rounded-full bg-rose-600 border border-rose-400 flex items-center justify-center font-bold text-xs text-white shrink-0",
                children: selectedLessonIds.size
              }),
              s.jsxs("div", {
                children: [
                  s.jsxs("span", { className: "font-bold text-xs", children: ["已勾选 ", selectedLessonIds.size, " 节排课 (当前列表共 ", Mt.length, " 节)"] }),
                  s.jsx("p", { className: "text-[11px] text-rose-200", children: "支持批量移除指定课次并自动连贯重排序号。" })
                ]
              })
            ]
          }),
          s.jsxs("div", {
            className: "flex items-center space-x-2",
            children: [
              s.jsx("button", {
                type: "button",
                onClick: toggleSelectAllFilteredLessons,
                className: "px-3 py-1.5 bg-rose-800 hover:bg-rose-700 text-xs font-semibold rounded-lg transition-colors",
                children: Mt.length > 0 && Mt.every(M => selectedLessonIds.has(M.id)) ? "取消全选" : "全选当前课次"
              }),
              s.jsx("button", {
                type: "button",
                onClick: clearLessonSelection,
                className: "px-3 py-1.5 bg-rose-800/70 hover:bg-rose-700 text-xs font-semibold rounded-lg transition-colors",
                children: "清空选择"
              }),
              s.jsxs("button", {
                type: "button",
                onClick: () => requestEdit(() => setIsBatchLessonModalOpen(true)),
                className: "px-3.5 py-1.5 bg-white hover:bg-rose-50 text-rose-700 font-bold text-xs rounded-lg shadow-sm flex items-center space-x-1.5 transition-all hover:scale-105",
                children: [
                  s.jsx(Tt, { className: "w-3.5 h-3.5 text-rose-600" }),
                  s.jsxs("span", { children: ["批量删除选中课次 (", selectedLessonIds.size, ")"] })
                ]
              })
            ]
          })
        ]
      }),
      s.jsx("div", {
        className: "bg-white rounded-2xl border border-slate-200 shadow-xs overflow-x-auto",
        children: s.jsxs("table", {
          className: "w-full text-left text-xs",
          children: [
            s.jsx("thead", {
              className: "bg-slate-50 text-slate-400 font-bold uppercase tracking-wider border-b border-slate-200 sticky top-16 z-10",
              children: s.jsxs("tr", {
                children: [
                  s.jsx("th", {
                    className: "py-3 px-2 w-10 text-center text-[11px]",
                    children: s.jsx("input", {
                      type: "checkbox",
                      checked: Mt.length > 0 && Mt.every(M => selectedLessonIds.has(M.id)),
                      onChange: toggleSelectAllFilteredLessons,
                      className: "w-3.5 h-3.5 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer",
                      title: "全选当前列表课次"
                    })
                  }),
                  s.jsx("th", { className: "py-3 px-2 w-12 text-center text-[11px]", children: "课次" }),
                  s.jsx("th", { className: "py-3 px-3 w-28 text-[11px]", children: "上课日期" }),
                  s.jsx("th", { className: "py-3 px-2 w-14 text-[11px]", children: "星期" }),s.jsx("th", { className: "py-3 px-2 w-32 text-[11px]", children: "教材" }),
                  s.jsx("th", { className: "py-3 px-3 w-24 text-[11px]", children: "时间段" }),
                  s.jsx("th", { className: "py-3 px-3 w-28 text-[11px]", children: "课次编号 (可修改)" }),
                  s.jsx("th", { className: "py-3 px-3 text-[11px]", children: "课堂内容" }),
                  s.jsx("th", { className: "py-3 px-3 w-24 text-[11px]", children: "授课老师" }),
                  s.jsx("th", { className: "py-3 px-3 w-20 text-[11px]", children: "教室" }),
                  s.jsx("th", { className: "py-3 px-3 w-32 text-[11px]", children: "备注/休课因由" }),
                  s.jsx("th", { className: "py-3 px-3 w-36 text-center text-[11px]", children: "快捷操作" })
                ]
              })
            }),
            s.jsx("tbody", {
              className: "divide-y divide-slate-100",
              children: Mt.length === 0 ? s.jsx("tr", {
                children: s.jsx("td", { colSpan: 11, className: "text-center py-10 text-slate-400", children: "没有找到符合条件的课次记录" })
              }) : Mt.map(M => {
                const isSelected = selectedLessonIds.has(M.id);
                return s.jsxs("tr", {
                  style: examLessonStyle(M),
                  className: "transition-colors " + (isSelected ? "bg-rose-50/50 hover:bg-rose-50" : "hover:bg-indigo-50/30 odd:bg-white even:bg-slate-50/30"),
                  children: [
                    s.jsx("td", {
                      className: "py-2.5 px-2 text-center",
                      children: s.jsx("input", {
                        type: "checkbox",
                        checked: isSelected,
                        onChange: () => toggleSelectLesson(M.id),
                        className: "w-3.5 h-3.5 rounded text-rose-600 focus:ring-rose-500 cursor-pointer"
                      })
                    }),
                    s.jsx("td", { className: "py-2.5 px-2 text-center text-slate-400 font-mono font-bold", children: M.lessonIndex }),
                    s.jsx("td", {
                      className: "py-2.5 px-3",
                      children: s.jsx("input", {
                        type: "date",
                        value: M.date,
                        onChange: ze => bt(M.id, "date", ze.target.value),
                        className: "bg-transparent hover:bg-white focus:bg-white border border-transparent hover:border-slate-200 focus:border-indigo-500 rounded px-1 py-0.5 text-xs font-semibold text-slate-800"
                      })
                    }),
                    s.jsx("td", { className: "py-2.5 px-2 text-slate-600 font-medium", children: M.dayOfWeekStr }),
                    s.jsx("td", { className: "py-2.5 px-2", children: s.jsx("input", { type: "text", value: M.textbook || r.textbook || "", onChange: ze => bt(M.id, "textbook", ze.target.value), title: "本节课使用的教材", className: "w-32 px-2 py-1 text-xs border border-amber-200 rounded" }) }),
                    s.jsx("td", { className: "py-2.5 px-3 text-slate-500 text-[11px] whitespace-nowrap", children: M.timeSlot }),
                    s.jsx("td", {
                      className: "py-2.5 px-3",
                      children: s.jsx("input", {
                        type: "text",
                        value: M.lessonCode,
                        onChange: ze => bt(M.id, "lessonCode", ze.target.value),
                        className: "w-24 px-2 py-1 font-mono font-bold text-[11px] bg-indigo-50/80 hover:bg-white focus:bg-white border border-indigo-200 hover:border-indigo-400 focus:border-indigo-600 rounded-md text-indigo-800 outline-none transition-all shadow-2xs",
                        title: "可直接编辑修改具体课次编号 (如 U1L1, U2L3, Review1)"
                      })
                    }),
                    s.jsx("td", {
                      className: "py-2.5 px-3",
                      children: s.jsx("input", {
                        type: "text",
                        value: M.topic,
                        onChange: ze => bt(M.id, "topic", ze.target.value),
                        className: "w-full bg-transparent hover:bg-white focus:bg-white border border-transparent hover:border-slate-200 focus:border-indigo-500 rounded px-2 py-1 text-xs text-slate-800 font-medium"
                      })
                    }),
                    s.jsx("td", {
                      className: "py-2.5 px-3",
                      children: s.jsx("input", {
                        type: "text",
                        value: M.teacher,
                        onChange: ze => bt(M.id, "teacher", ze.target.value),
                        className: "w-full bg-transparent hover:bg-white focus:bg-white border border-transparent hover:border-slate-200 focus:border-indigo-500 rounded px-1.5 py-0.5 text-xs text-slate-700"
                      })
                    }),
                    s.jsx("td", { className: "py-2.5 px-3 text-slate-500 text-[11px]", children: M.classroom }),
                    s.jsx("td", {
                      className: "py-2.5 px-3",
                      children: s.jsx("input", {
                        type: "text",
                        value: M.note || "",
                        placeholder: "添加备注...",
                        onChange: ze => bt(M.id, "note", ze.target.value),
                        className: "w-full bg-transparent hover:bg-white focus:bg-white border border-transparent hover:border-slate-200 focus:border-indigo-500 rounded px-1.5 py-0.5 text-slate-500 text-[11px]"
                      })
                    }),
                    s.jsxs("td", {
                      className: "py-2.5 px-3 text-center space-x-1 whitespace-nowrap",
                      children: [
                        s.jsxs("button", {
                          type: "button",
                          onClick: () => openInsertLessonModal(M.lessonIndex),
                          className: "inline-flex items-center space-x-0.5 px-2 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-md text-[10px] font-bold transition-all shadow-2xs",
                          title: "在此课（第 " + M.lessonIndex + " 课）后插入新课次并自动顺延后续课次",
                          children: [
                            s.jsx("svg", {
                              className: "w-2.5 h-2.5 text-emerald-600",
                              fill: "none",
                              viewBox: "0 0 24 24",
                              stroke: "currentColor",
                              strokeWidth: 2.5,
                              children: s.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M12 4.5v15m7.5-7.5h-15" })
                            }),
                            s.jsx("span", { children: "插课" })
                          ]
                        }),
                        s.jsxs("button", {
                          type: "button",
                          onClick: () => { xe(M.lessonIndex); me(1); F(!0); },
                          className: "inline-flex items-center space-x-0.5 px-2 py-1 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded-md text-[10px] font-bold transition-all shadow-2xs",
                          title: "顺延此课：将第 " + M.lessonIndex + " 课及后续所有课程顺延 1 次课",
                          children: [
                            s.jsx(Na, { className: "w-3 h-3 text-amber-600" }),
                            s.jsx("span", { children: "顺延" })
                          ]
                        }),
                        s.jsx("button", {
                          type: "button",
                          onClick: () => setSingleLessonToDelete(M),
                          className: "inline-flex items-center p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors",
                          title: "删除此节课次",
                          children: s.jsx(Tt, { className: "w-3.5 h-3.5" })
                        })
                      ]
                    })
                  ]
                }, M.id);
              })
            })
          ]
        })
      }),
      Y && s.jsx("div", {
        className: "fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4",
        children: s.jsxs("div", {
          className: "bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4",
          children: [
            s.jsxs("div", {
              className: "flex items-center justify-between border-b border-slate-100 pb-3",
              children: [
                s.jsxs("h3", {
                  className: "font-bold text-slate-900 text-base flex items-center space-x-2",
                  children: [
                    s.jsx(Ni, { className: "w-5 h-5 text-amber-600" }),
                    s.jsx("span", { children: "一键批量顺延后续课次" })
                  ]
                }),
                s.jsx("button", { onClick: () => ae(!1), className: "text-slate-400 hover:text-slate-600 text-lg font-bold", children: "✕" })
              ]
            }),
            s.jsxs("div", {
              className: "space-y-4 text-xs",
              children: [
                s.jsxs("div", {
                  className: "p-3 bg-amber-50 border border-amber-200/70 rounded-xl text-amber-900 leading-relaxed",
                  children: [
                    s.jsx("p", { className: "font-bold", children: "适用场景：" }),
                    s.jsx("p", { className: "mt-0.5", children: "全校统一定期放假、因恶劣天气停课等情况。将后续所有未上的课次日期整体向后顺延指定天数。" })
                  ]
                }),
                s.jsxs("div", {
                  children: [
                    s.jsx("label", { className: "block font-bold text-slate-700 mb-1", children: "整体延期天数 (天)" }),
                    s.jsx("input", {
                      type: "number",
                      min: 1,
                      max: 60,
                      value: J,
                      onChange: M => de(parseInt(M.target.value) || 0),
                      className: "w-full px-3 py-2 border border-slate-200 rounded-lg font-bold text-slate-900"
                    })
                  ]
                })
              ]
            }),
            s.jsxs("div", {
              className: "flex justify-end space-x-2 pt-2 border-t border-slate-100",
              children: [
                s.jsx("button", { onClick: () => ae(!1), className: "px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-full", children: "取消" }),
                s.jsx("button", { onClick: ft, className: "px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-full shadow-sm", children: "确认统一顺延" })
              ]
            })
          ]
        })
      }),
      B && s.jsx("div", {
        className: "fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4",
        children: s.jsxs("div", {
          className: "bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4",
          children: [
            s.jsxs("div", {
              className: "flex items-center justify-between border-b border-slate-100 pb-3",
              children: [
                s.jsxs("h3", {
                  className: "font-bold text-slate-900 text-base flex items-center space-x-2",
                  children: [
                    s.jsx(Na, { className: "w-5 h-5 text-amber-600" }),
                    s.jsx("span", { children: "单次请假 / 休课顺延重排" })
                  ]
                }),
                s.jsx("button", { onClick: () => F(!1), className: "text-slate-400 hover:text-slate-600 text-lg font-bold", children: "✕" })
              ]
            }),
            s.jsxs("div", {
              className: "space-y-4 text-xs",
              children: [
                s.jsxs("div", {
                  className: "p-3 bg-indigo-50 border border-indigo-100 rounded-xl text-indigo-900 leading-relaxed",
                  children: [
                    s.jsx("p", { className: "font-bold", children: "顺延规则说明：" }),
                    s.jsx("p", { className: "mt-0.5", children: "将选定课次及其后续所有课程在原固定时间段规则上往后推迟，保持原有的教学大纲与主题序列不变。" })
                  ]
                }),
                s.jsxs("div", {
                  children: [
                    s.jsx("label", { className: "block font-bold text-slate-700 mb-1", children: "从哪一节课开始顺延？" }),
                    s.jsx("select", {
                      value: ve,
                      onChange: M => xe(parseInt(M.target.value) || 1),
                      className: "w-full px-3 py-2 border border-slate-200 rounded-lg bg-slate-50 font-bold text-slate-800",
                      children: r.lessons.map(M => s.jsxs("option", { value: M.lessonIndex, children: ["第 ", M.lessonIndex, " 课 (", M.date, ") - ", M.lessonCode, ": ", M.topic] }, M.id))
                    })
                  ]
                }),
                s.jsxs("div", {
                  children: [
                    s.jsx("label", { className: "block font-bold text-slate-700 mb-1", children: "顺延课次数" }),
                    s.jsx("input", {
                      type: "number",
                      min: 1,
                      max: 20,
                      value: I,
                      onChange: M => me(parseInt(M.target.value) || 1),
                      className: "w-full px-3 py-2 border border-slate-200 rounded-lg font-bold text-slate-900"
                    })
                  ]
                }),
                s.jsxs("div", {
                  children: [
                    s.jsx("label", { className: "block font-bold text-slate-700 mb-1", children: "休课/顺延备注说明" }),
                    s.jsx("input", {
                      type: "text",
                      value: O,
                      onChange: M => Me(M.target.value),
                      placeholder: "例如：五一节假日调课 / 学员请假顺延",
                      className: "w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-800"
                    })
                  ]
                })
              ]
            }),
            s.jsxs("div", {
              className: "flex justify-end space-x-2 pt-2 border-t border-slate-100",
              children: [
                s.jsx("button", { onClick: () => F(!1), className: "px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-full", children: "取消" }),
                s.jsx("button", {
                  onClick: () => {
                    re(M => [...M, r]);
                    const ze = (function(M, ee, Fe, h) {
                      const q = [...M.lessons];
                      const qe = q.findIndex(Ye => Ye.lessonIndex === ee);
                      if (qe === -1) return M;
                      const Ke = M.slots;
                      let We = new Date(q[qe].date + "T00:00:00");
                      for (let Ye = qe; Ye < q.length; Ye++) {
                        for (let ze_step = 0; ze_step < Fe; ze_step++) {
                          We.setDate(We.getDate() + 1);
                          while (!Ke.some(ct => ct.dayOfWeek === We.getDay())) {
                            We.setDate(We.getDate() + 1);
                          }
                        }
                        const yr = We.getFullYear();
                        const mo = String(We.getMonth() + 1).padStart(2, "0");
                        const dy = String(We.getDate()).padStart(2, "0");
                        const nextDate = yr + "-" + mo + "-" + dy;
                        const dow = We.getDay();
                        q[Ye] = {
                          ...q[Ye],
                          date: nextDate,
                          dayOfWeekStr: al[dow],
                          note: q[Ye].note ? q[Ye].note + " | " + h : "[" + h + "]"
                        };
                      }
                      const lastLesson = q[q.length - 1];
                      return {
                        ...M,
                        endDate: lastLesson ? lastLesson.date : M.endDate,
                        lessons: q,
                        updatedAt: new Date().toISOString().split("T")[0]
                      };
                    })(r, ve, I, O);
                    u(ze);
                    F(!1);
                    Qe("已成功完成休课顺延重排！");
                    setTimeout(() => Qe(""), 4000);
                  },
                  className: "px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-full shadow-sm",
                  children: "确认顺延并重排"
                })
              ]
            })
          ]
        })
      }),
      pe && s.jsx("div", {
        className: "fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4",
        children: s.jsxs("div", {
          className: "bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4",
          children: [
            s.jsxs("div", {
              className: "flex items-center space-x-3 text-indigo-600 border-b border-slate-100 pb-3",
              children: [
                s.jsx("div", { className: "w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center shrink-0", children: s.jsx(sl, { className: "w-5 h-5 text-amber-500" }) }),
                s.jsxs("div", {
                  children: [
                    s.jsx("h3", { className: "font-extrabold text-slate-900 text-base", children: "课程中途升级 / 更换教材级别" }),
                    s.jsx("p", { className: "text-xs text-slate-500", children: "在已有班级课表中指定课次起切换为新教材大纲，保持已有开课日期，自动替换后续教学主题。" })
                  ]
                })
              ]
            }),
            s.jsxs("div", {
              className: "space-y-3 text-xs",
              children: [
                s.jsxs("div", {
                  children: [
                    s.jsx("label", { className: "block font-bold text-slate-700 mb-1", children: "选择生效课次 (从此课起开始使用新教材)" }),
                    s.jsx("select", {
                      value: P,
                      onChange: M => se(parseInt(M.target.value) || 1),
                      className: "w-full px-3 py-2 border border-slate-200 rounded-lg bg-slate-50 font-bold text-slate-800",
                      children: r.lessons.map(M => s.jsxs("option", { value: M.lessonIndex, children: ["第 ", M.lessonIndex, " 课 (", M.date, ") - 当前【", M.lessonCode, ": ", M.topic, "】"] }, M.id))
                    })
                  ]
                }),
                s.jsxs("div", {
                  children: [
                    s.jsx("label", { className: "block font-bold text-slate-700 mb-1", children: "目标教材模板" }),
                    s.jsx("select", {
                      value: _e,
                      onChange: M => {
                        A(M.target.value);
                        const ze = T.find(Fe => Fe.id === M.target.value);
                        ze && ze.startUnitNum !== void 0 && K(ze.startUnitNum);
                      },
                      className: "w-full px-3 py-2 border border-slate-200 rounded-lg bg-slate-50 font-bold text-slate-800",
                      children: T.map(M => s.jsxs("option", { value: M.id, children: [M.name, " [", M.category, "] (", M.unitsCount, " 单元 / ", M.lessonsPerUnit, " 课/单元)"] }, M.id))
                    })
                  ]
                }),
                s.jsxs("div", {
                  className: "grid grid-cols-2 gap-3 p-3 bg-indigo-50/60 rounded-xl border border-indigo-100",
                  children: [
                    s.jsxs("div", {
                      children: [
                        s.jsx("label", { className: "block font-bold text-indigo-900 mb-1", children: "新教材起始 Unit 单元" }),
                        s.jsxs("div", {
                          className: "flex items-center space-x-1",
                          children: [
                            s.jsx("span", { className: "font-bold text-indigo-700", children: "Unit" }),
                            s.jsx("input", {
                              type: "number",
                              min: 0,
                              max: 20,
                              value: y,
                              onChange: M => K(parseInt(M.target.value) || 0),
                              className: "w-20 px-2 py-1 bg-white border border-indigo-300 rounded font-bold text-center text-slate-800"
                            })
                          ]
                        }),
                        s.jsx("span", { className: "text-[10px] text-slate-500 mt-0.5 block", children: "支持从 Unit 0 或 Unit 1 开始" })
                      ]
                    }),
                    s.jsxs("div", {
                      children: [
                        s.jsx("label", { className: "block font-bold text-indigo-900 mb-1", children: "新教材起始 Lesson 课次" }),
                        s.jsxs("div", {
                          className: "flex items-center space-x-1",
                          children: [
                            s.jsx("span", { className: "font-bold text-indigo-700", children: "Lesson" }),
                            s.jsx("input", {
                              type: "number",
                              min: 1,
                              max: 20,
                              value: ce,
                              onChange: M => te(parseInt(M.target.value) || 1),
                              className: "w-20 px-2 py-1 bg-white border border-indigo-300 rounded font-bold text-center text-slate-800"
                            })
                          ]
                        })
                      ]
                    })
                  ]
                }),
                (() => {
                  const M = T.find(ze => ze.id === _e);
                  return M ? s.jsxs("div", {
                    className: "p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 space-y-1 text-[11px]",
                    children: [
                      s.jsxs("div", { className: "font-bold text-slate-800 flex items-center justify-between", children: [s.jsxs("span", { children: ["✨ 切换预览 (", M.name, ")："] }), s.jsx("span", { className: "text-indigo-600 font-semibold", children: M.category })] }),
                      s.jsxs("p", { children: ["• 将第 ", s.jsx("strong", { children: P }), " 课至第 ", s.jsx("strong", { children: r.totalLessons }), " 课（共 ", r.totalLessons - P + 1, " 节课）的大纲内容替换为【", M.name, "】从 Unit ", y, " Lesson ", ce, " 开始的教学序列。"] }),
                      s.jsx("p", { className: "text-slate-500", children: "• 各课次原有的上课日期、时间段、授课老师和教室保持全盘不变。" })
                    ]
                  }) : null;
                })()
              ]
            }),
            s.jsxs("div", {
              className: "flex justify-end space-x-2 pt-3 border-t border-slate-100",
              children: [
                s.jsx("button", { type: "button", onClick: () => ye(!1), className: "px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl", children: "取消" }),
                s.jsxs("button", {
                  type: "button",
                  onClick: () => {
                    const M = T.find(Fe => Fe.id === _e);
                    if (!M) return;
                    if (r.lessons.slice(P - 1).some(lesson => lesson.status === "completed")) {
                      alert("所选范围包含已上课次。请从最后一节已上课之后选择生效课次。");
                      return;
                    }
                    const ze = Fh(r, P, M, y, ce);
                    u(ze);
                    ye(!1);
                  },
                  className: "px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-xs flex items-center space-x-1",
                  children: [
                    s.jsx(sl, { className: "w-3.5 h-3.5" }),
                    s.jsx("span", { children: "确认按新教材更新后续课程" })
                  ]
                })
              ]
            })
          ]
        })
      }),
      $ && s.jsx("div", {
        className: "fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4",
        children: s.jsxs("div", {
          className: "bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4",
          children: [
            s.jsxs("div", {
              className: "flex items-center justify-between border-b border-slate-100 pb-3",
              children: [
                s.jsxs("div", { className: "flex items-center space-x-2", children: [s.jsx(sn, { className: "w-5 h-5 text-indigo-600" }), s.jsx("h3", { className: "font-extrabold text-slate-900 text-base", children: "修改班级基本信息与教材" })] }),
                s.jsx("button", { type: "button", onClick: () => W(!1), className: "p-1 text-slate-400 hover:text-slate-600 rounded-full", children: s.jsx(zm, { className: "w-5 h-5" }) })
              ]
            }),
            s.jsxs("div", {
              className: "space-y-3 text-xs",
              children: [
                s.jsxs("div", {
                  children: [
                    s.jsxs("label", { className: "block font-bold text-slate-700 mb-1", children: ["班级名称 ", s.jsx("span", { className: "text-rose-500", children: "*" })] }),
                    s.jsx("input", { type: "text", value: G, onChange: M => he(M.target.value), className: "w-full px-3 py-2 border border-slate-200 rounded-xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20" })
                  ]
                }),
                s.jsxs("div", {
                  children: [
                    s.jsxs("label", { className: "block font-bold text-amber-900 mb-1 flex items-center space-x-1", children: [s.jsx(Nt, { className: "w-3.5 h-3.5 text-amber-600" }), s.jsxs("span", { children: ["教材全称 (Textbook) ", s.jsx("span", { className: "text-rose-500", children: "*" })] })] }),
                    s.jsx("input", {
                      type: "text",
                      value: Ne,
                      onChange: M => Ve(M.target.value),
                      placeholder: "例: Big Fun 1 / Pearson Big English 1",
                      className: "w-full px-3 py-2 border border-amber-300 rounded-xl font-bold text-amber-950 bg-amber-50/50 focus:outline-none focus:ring-2 focus:ring-amber-500/20 shadow-2xs"
                    }),
                    s.jsx("p", { className: "text-[10px] text-slate-400 mt-1", children: "修改后总视图及本班级所有课表中均会同步实时更新此教材名称。" })
                  ]
                }),
                s.jsxs("div", {
                  className: "grid grid-cols-2 gap-3",
                  children: [
                    s.jsxs("div", {
                      children: [
                        s.jsx("label", { className: "block font-bold text-slate-700 mb-1", children: "授课老师" }),
                        s.jsx("input", { type: "text", value: He, onChange: M => Et(M.target.value), className: "w-full px-3 py-2 border border-slate-200 rounded-xl font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20" })
                      ]
                    }),
                    s.jsxs("div", {
                      children: [
                        s.jsx("label", { className: "block font-bold text-slate-700 mb-1", children: "上课教室" }),
                        s.jsx("input", { type: "text", value: At, onChange: M => L(M.target.value), className: "w-full px-3 py-2 border border-slate-200 rounded-xl font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20" })
                      ]
                    })
                  ]
                })
              ]
            }),
            s.jsxs("div", {
              className: "flex justify-end space-x-2 pt-3 border-t border-slate-100",
              children: [
                s.jsx("button", { type: "button", onClick: () => W(!1), className: "px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl", children: "取消" }),
                s.jsx("button", {
                  type: "button",
                  onClick: () => {
                    if (!G.trim()) { alert("请输入班级名称"); return; }
                    u({
                      ...r,
                      className: G.trim(),
                      textbook: Ne.trim() || "未设教材",
                      lessons: r.lessons.map(lesson => ({...lesson, textbook: lesson.textbook || r.textbook || "未设教材"})),
                      teacher: He.trim() || r.teacher,
                      classroom: At.trim() || r.classroom
                    });
                    W(!1);
                  },
                  className: "px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-xs",
                  children: "保存更新信息"
                })
              ]
            })
          ]
        })
      }),
      d && N && s.jsx("div", {
        className: "fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4",
        children: s.jsxs("div", {
          className: "bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4",
          children: [
            s.jsxs("div", {
              className: "flex items-center space-x-3 text-rose-600",
              children: [
                s.jsx("div", { className: "w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center shrink-0", children: s.jsx(Tt, { className: "w-5 h-5 text-rose-600" }) }),
                s.jsxs("div", {
                  children: [
                    s.jsxs("h3", { className: "font-extrabold text-slate-900 text-base", children: ["确认彻底删除班级【", r.className, "】？"] }),
                    s.jsx("p", { className: "text-xs text-slate-500", children: "删除后此班级的课表和进度数据将全盘清空，且不可恢复。" })
                  ]
                })
              ]
            }),
            s.jsxs("div", {
              className: "flex justify-end space-x-2 pt-2",
              children: [
                s.jsx("button", { type: "button", onClick: () => C(!1), className: "px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-full", children: "取消" }),
                s.jsx("button", {
                  type: "button",
                  onClick: () => { N(r.id); C(!1); },
                  className: "px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-full shadow-sm",
                  children: "确认彻底删除"
                })
              ]
            })
          ]
        })
      }),
      singleLessonToDelete && s.jsx("div", {
        className: "fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4",
        children: s.jsxs("div", {
          className: "bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4 animate-scaleUp",
          children: [
            s.jsxs("div", {
              className: "flex items-center space-x-3 text-rose-600",
              children: [
                s.jsx("div", { className: "w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center shrink-0", children: s.jsx(Tt, { className: "w-5 h-5 text-rose-600" }) }),
                s.jsxs("div", {
                  children: [
                    s.jsxs("h3", { className: "font-extrabold text-slate-900 text-base", children: ["确认删除第 ", singleLessonToDelete.lessonIndex, " 课？"] }),
                    s.jsx("p", { className: "text-xs text-slate-500", children: "删除后此课次将被移除，班级排课总数将自动调整。" })
                  ]
                })
              ]
            }),
            s.jsxs("div", {
              className: "p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1",
              children: [
                s.jsxs("div", { className: "flex justify-between", children: [s.jsx("span", { className: "text-slate-500", children: "课次代码与主题：" }), s.jsxs("span", { className: "font-bold text-slate-900", children: [singleLessonToDelete.lessonCode, " - ", singleLessonToDelete.topic] })] }),
                s.jsxs("div", { className: "flex justify-between", children: [s.jsx("span", { className: "text-slate-500", children: "原定上课时间：" }), s.jsxs("span", { className: "font-semibold text-slate-700", children: [singleLessonToDelete.date, " (", singleLessonToDelete.dayOfWeekStr, ") ", singleLessonToDelete.timeSlot] })] })
              ]
            }),
            s.jsxs("div", {
              className: "flex items-center space-x-2 pt-1",
              children: [
                s.jsx("input", {
                  type: "checkbox",
                  id: "autoRenumberSingle",
                  checked: autoRenumberLessons,
                  onChange: e => setAutoRenumberLessons(e.target.checked),
                  className: "w-4 h-4 rounded text-indigo-600"
                }),
                s.jsx("label", { htmlFor: "autoRenumberSingle", className: "text-xs font-semibold text-slate-700 cursor-pointer", children: "自动重新按 1, 2, 3... 连续递增排列后续课次序号" })
              ]
            }),
            s.jsxs("div", {
              className: "flex justify-end space-x-2 pt-2 border-t border-slate-100",
              children: [
                s.jsx("button", { type: "button", onClick: () => setSingleLessonToDelete(null), className: "px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-full", children: "取消" }),
                s.jsx("button", {
                  type: "button",
                  onClick: () => confirmSingleLessonDelete(singleLessonToDelete),
                  className: "px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-full shadow-sm",
                  children: "确认删除此课"
                })
              ]
            })
          ]
        })
      }),
      isBatchLessonModalOpen && s.jsx("div", {
        className: "fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4",
        children: s.jsxs("div", {
          className: "bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4 animate-scaleUp",
          children: [
            s.jsxs("div", {
              className: "flex items-center space-x-3 text-rose-600",
              children: [
                s.jsx("div", { className: "w-10 h-10 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center shrink-0", children: s.jsx(Tt, { className: "w-5 h-5 text-rose-600" }) }),
                s.jsxs("div", {
                  children: [
                    s.jsx("h3", { className: "font-extrabold text-slate-900 text-base", children: "确认批量删除选中的已排课次？" }),
                    s.jsx("p", { className: "text-xs text-slate-500", children: "删除后所选课次将从课表中剔除，班级总课次与结课日期将同步重新计算。" })
                  ]
                })
              ]
            }),
            s.jsxs("div", {
              className: "p-3.5 bg-rose-50/70 rounded-xl border border-rose-100 text-xs text-rose-950 space-y-1 font-medium",
              children: [
                s.jsxs("div", { className: "flex justify-between items-center font-bold", children: [s.jsx("span", { children: "待删除课次总数（含已上课 " + r.lessons.filter(lesson => selectedLessonIds.has(lesson.id) && lesson.status === "completed").length + " 节）：" }), s.jsxs("span", { className: "text-rose-700 font-mono text-sm", children: [selectedLessonIds.size, " 节课"] })] }),
                s.jsxs("div", { className: "flex justify-between items-center", children: [s.jsx("span", { children: "删除后课表总数：" }), s.jsxs("span", { className: "font-bold text-slate-800", children: [r.lessons.length, " 节 ➔ ", r.lessons.length - selectedLessonIds.size, " 节"] })] })
              ]
            }),
            s.jsxs("div", {
              className: "space-y-1.5 max-h-48 overflow-y-auto pr-1 border border-slate-100 rounded-xl p-2 bg-slate-50/50",
              children: [
                s.jsx("div", { className: "text-[11px] font-bold text-slate-400 px-1 mb-1", children: "即将删除的课次明细：" }),
                r.lessons.filter(M => selectedLessonIds.has(M.id)).map(M => s.jsxs("div", {
                  className: "p-2 bg-white rounded-lg border border-slate-200 text-xs flex items-center justify-between",
                  children: [
                    s.jsxs("div", {
                      children: [
                        s.jsxs("span", { className: "font-bold text-slate-900 font-mono", children: ["第 ", M.lessonIndex, " 课 [", M.lessonCode, "]"] }),
                        s.jsx("span", { className: "text-slate-600 ml-2 truncate max-w-[160px] inline-block align-bottom", children: M.topic })
                      ]
                    }),
                    s.jsxs("span", { className: "font-mono text-slate-500 text-[11px] bg-slate-100 px-2 py-0.5 rounded", children: [M.date, " ", M.timeSlot] })
                  ]
                }, M.id))
              ]
            }),
            s.jsxs("div", {
              className: "flex items-center space-x-2 pt-1",
              children: [
                s.jsx("input", {
                  type: "checkbox",
                  id: "autoRenumberBatch",
                  checked: autoRenumberLessons,
                  onChange: e => setAutoRenumberLessons(e.target.checked),
                  className: "w-4 h-4 rounded text-indigo-600 cursor-pointer"
                }),
                s.jsx("label", { htmlFor: "autoRenumberBatch", className: "text-xs font-semibold text-slate-700 cursor-pointer", children: "自动重新连续编号课次序号 (保持 1, 2, 3... 序号连贯递增)" })
              ]
            }),
            s.jsxs("div", {
              className: "flex justify-end space-x-2 pt-2 border-t border-slate-100",
              children: [
                s.jsx("button", { type: "button", onClick: () => setIsBatchLessonModalOpen(false), className: "px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-full", children: "取消" }),
                s.jsxs("button", {
                  type: "button",
                  onClick: confirmBatchDeleteLessons,
                  className: "px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-full shadow-sm flex items-center space-x-1.5",
                  children: [
                    s.jsx(Tt, { className: "w-4 h-4" }),
                    s.jsxs("span", { children: ["确认批量删除 (", selectedLessonIds.size, " 节课)"] })
                  ]
                })
              ]
            })
          ]
        })
      }),
      isInsertLessonModalOpen && s.jsx("div", {
        className: "fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4",
        children: s.jsxs("div", {
          className: "bg-white rounded-2xl p-6 max-w-xl w-full shadow-2xl border border-slate-200 space-y-4 animate-scaleUp max-h-[92vh] overflow-y-auto",
          children: [
            s.jsxs("div", {
              className: "flex items-center justify-between border-b border-slate-100 pb-3",
              children: [
                s.jsxs("div", {
                  className: "flex items-center space-x-3",
                  children: [
                    s.jsx("div", {
                      className: "w-10 h-10 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0",
                      children: s.jsx("svg", {
                        className: "w-5 h-5 text-emerald-600",
                        fill: "none",
                        viewBox: "0 0 24 24",
                        stroke: "currentColor",
                        strokeWidth: 2.5,
                        children: s.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M12 4.5v15m7.5-7.5h-15" })
                      })
                    }),
                    s.jsxs("div", {
                      children: [
                        s.jsx("h3", { className: "font-extrabold text-slate-900 text-base", children: "在班级课表中插入特定课次" }),
                        s.jsx("p", { className: "text-xs text-slate-500", children: "在指定课次处插入新课程，支持将后续课次自动依次往后顺延" })
                      ]
                    })
                  ]
                }),
                s.jsx("button", {
                  type: "button",
                  onClick: () => setIsInsertLessonModalOpen(false),
                  className: "text-slate-400 hover:text-slate-600 text-lg font-bold p-1 rounded-full hover:bg-slate-100 transition-colors",
                  children: "✕"
                })
              ]
            }),
            s.jsxs("div", {
              className: "space-y-4 text-xs",
              children: [
                s.jsxs("div", {
                  children: [
                    s.jsxs("label", {
                      className: "block font-bold text-slate-700 mb-1 flex items-center space-x-1.5",
                      children: [
                        s.jsx(rs, { className: "w-3.5 h-3.5 text-indigo-600" }),
                        s.jsx("span", { children: "1. 插入位置选择" }),
                        s.jsx("span", { className: "text-rose-500", children: "*" })
                      ]
                    }),
                    s.jsxs("select", {
                      value: insertTargetPosition,
                      onChange: e => {
                        const pos = parseInt(e.target.value) || 1;
                        setInsertTargetPosition(pos);
                        const targetIdx = pos - 1;
                        if (targetIdx < r.lessons.length) {
                          setInsertCustomDate(r.lessons[targetIdx].date);
                          setInsertCustomTimeSlot(r.lessons[targetIdx].timeSlot);
                        } else if (r.lessons.length > 0) {
                          const nextInfo = getNextSlotDate(r.lessons[r.lessons.length - 1].date, r.slots, j);
                          setInsertCustomDate(nextInfo.date);
                          setInsertCustomTimeSlot(nextInfo.timeSlot);
                        }
                      },
                      className: "w-full px-3 py-2 border border-slate-200 rounded-xl bg-slate-50 font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20",
                      children: [
                        s.jsx("option", { value: 1, children: "第 1 课之前 (作为新的第 1 课插入)" }),
                        r.lessons.map(les => s.jsxs("option", {
                          value: les.lessonIndex + 1,
                          children: ["第 ", les.lessonIndex, " 课之后 (作为第 ", les.lessonIndex + 1, " 课插入) - 原【", les.lessonCode, ": ", les.topic.length > 18 ? les.topic.substring(0, 18) + "..." : les.topic, "】之后"]
                        }, les.id))
                      ]
                    })
                  ]
                }),
                s.jsxs("div", {
                  className: "space-y-1.5",
                  children: [
                    s.jsx("span", { className: "text-[11px] font-bold text-slate-400 block", children: "快捷选择课次类型预设：" }),
                    s.jsx("div", {
                      className: "flex flex-wrap gap-1.5",
                      children: insertPresets.map(preset => s.jsx("button", {
                        key: preset.code,
                        type: "button",
                        onClick: () => {
                          setInsertLessonCode(preset.code);
                          setInsertLessonTopic(preset.topic);
                          setInsertLessonNote(preset.note);
                        },
                        className: "px-2.5 py-1 text-[11px] font-bold bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 border border-slate-200 hover:border-emerald-300 rounded-lg transition-colors",
                        children: preset.label
                      }))
                    })
                  ]
                }),
                s.jsxs("div", {
                  className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
                  children: [
                    s.jsxs("div", {
                      children: [
                        s.jsxs("label", {
                          className: "block font-bold text-slate-700 mb-1",
                          children: ["课次编号 (Code) ", s.jsx("span", { className: "text-rose-500", children: "*" })]
                        }),
                        s.jsx("input", {
                          type: "text",
                          value: insertLessonCode,
                          onChange: e => setInsertLessonCode(e.target.value),
                          placeholder: "例如: Review 1, Quiz 1, U2-加课",
                          className: "w-full px-3 py-2 border border-slate-200 rounded-xl font-mono font-bold text-slate-900 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                        })
                      ]
                    }),
                    s.jsxs("div", {
                      children: [
                        s.jsxs("label", {
                          className: "block font-bold text-slate-700 mb-1",
                          children: ["课堂内容/主题 (Topic) ", s.jsx("span", { className: "text-rose-500", children: "*" })]
                        }),
                        s.jsx("input", {
                          type: "text",
                          value: insertLessonTopic,
                          onChange: e => setInsertLessonTopic(e.target.value),
                          placeholder: "例如: 阶段核心词汇语法综合复习",
                          className: "w-full px-3 py-2 border border-slate-200 rounded-xl font-medium text-slate-900 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                        })
                      ]
                    })
                  ]
                }),
                s.jsxs("div", {
                  className: "grid grid-cols-2 gap-3",
                  children: [
                    s.jsxs("div", {
                      children: [
                        s.jsx("label", { className: "block font-bold text-slate-700 mb-1", children: "授课老师" }),
                        s.jsx("input", {
                          type: "text",
                          value: insertLessonTeacher,
                          onChange: e => setInsertLessonTeacher(e.target.value),
                          className: "w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                        })
                      ]
                    }),
                    s.jsxs("div", {
                      children: [
                        s.jsx("label", { className: "block font-bold text-slate-700 mb-1", children: "上课教室" }),
                        s.jsx("input", {
                          type: "text",
                          value: insertLessonClassroom,
                          onChange: e => setInsertLessonClassroom(e.target.value),
                          className: "w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                        })
                      ]
                    })
                  ]
                }),
                s.jsxs("div", {
                  children: [
                    s.jsx("label", { className: "block font-bold text-slate-700 mb-1", children: "课次备注说明" }),
                    s.jsx("input", {
                      type: "text",
                      value: insertLessonNote,
                      onChange: e => setInsertLessonNote(e.target.value),
                      placeholder: "例如: 期中加练 / 阶段综合复习",
                      className: "w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    })
                  ]
                }),
                s.jsxs("div", {
                  className: "p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3",
                  children: [
                    s.jsxs("div", {
                      className: "flex items-center space-x-2 text-slate-800 font-bold",
                      children: [
                        s.jsx(Na, { className: "w-4 h-4 text-emerald-600" }),
                        s.jsx("span", { children: "上课时间与顺延模式" })
                      ]
                    }),
                    s.jsxs("div", {
                      className: "space-y-2",
                      children: [
                        s.jsxs("label", {
                          className: "flex items-start space-x-2.5 p-2.5 bg-white border border-slate-200 rounded-lg cursor-pointer hover:border-emerald-300 transition-colors",
                          children: [
                            s.jsx("input", {
                              type: "radio",
                              name: "insertDateMode",
                              value: "slot_shift",
                              checked: insertDateMode === "slot_shift",
                              onChange: () => setInsertDateMode("slot_shift"),
                              className: "mt-0.5 text-emerald-600 focus:ring-emerald-500"
                            }),
                            s.jsxs("div", {
                              className: "text-xs",
                              children: [
                                s.jsx("div", { className: "font-bold text-slate-900", children: "按固定周期顺延排课 (推荐)" }),
                                s.jsx("div", { className: "text-slate-500 text-[11px]", children: "新课次直接占用该课次排课日，原课次及后续所有课次顺次往后推迟 1 个排课周期，结课日期自动顺延。" })
                              ]
                            })
                          ]
                        }),
                        s.jsxs("label", {
                          className: "flex items-start space-x-2.5 p-2.5 bg-white border border-slate-200 rounded-lg cursor-pointer hover:border-emerald-300 transition-colors",
                          children: [
                            s.jsx("input", {
                              type: "radio",
                              name: "insertDateMode",
                              value: "custom",
                              checked: insertDateMode === "custom",
                              onChange: () => setInsertDateMode("custom"),
                              className: "mt-0.5 text-emerald-600 focus:ring-emerald-500"
                            }),
                            s.jsxs("div", {
                              className: "text-xs w-full",
                              children: [
                                s.jsx("div", { className: "font-bold text-slate-900", children: "自定义指定新课日期与时段" }),
                                s.jsx("div", { className: "text-slate-500 text-[11px] mb-2", children: "手动指定新课的具体日期与时间，适用于节假日或周末临时集中加课。" }),
                                insertDateMode === "custom" && s.jsxs("div", {
                                  className: "grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-slate-100",
                                  children: [
                                    s.jsxs("div", {
                                      children: [
                                        s.jsx("span", { className: "block text-[11px] font-bold text-slate-600 mb-1", children: "新课上课日期" }),
                                        s.jsx("input", {
                                          type: "date",
                                          value: insertCustomDate,
                                          onChange: e => setInsertCustomDate(e.target.value),
                                          className: "w-full px-2 py-1 border border-slate-200 rounded-md text-xs font-bold"
                                        })
                                      ]
                                    }),
                                    s.jsxs("div", {
                                      children: [
                                        s.jsx("span", { className: "block text-[11px] font-bold text-slate-600 mb-1", children: "新课时间段" }),
                                        s.jsx("input", {
                                          type: "text",
                                          value: insertCustomTimeSlot,
                                          onChange: e => setInsertCustomTimeSlot(e.target.value),
                                          placeholder: "例如 17:00-18:30",
                                          className: "w-full px-2 py-1 border border-slate-200 rounded-md text-xs font-bold"
                                        })
                                      ]
                                    })
                                  ]
                                })
                              ]
                            })
                          ]
                        })
                      ]
                    }),
                    s.jsxs("div", {
                      className: "pt-1 flex items-center space-x-2",
                      children: [
                        s.jsx("input", {
                          type: "checkbox",
                          id: "insertAutoShiftSubsequent",
                          checked: insertAutoShiftSubsequent,
                          onChange: e => setInsertAutoShiftSubsequent(e.target.checked),
                          className: "w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                        }),
                        s.jsx("label", {
                          htmlFor: "insertAutoShiftSubsequent",
                          className: "text-xs font-bold text-slate-800 cursor-pointer",
                          children: "后续课次自动往后顺延 (后续课次依次顺推 1 个排课周期，保持原大纲顺序)"
                        })
                      ]
                    })
                  ]
                }),
                (() => {
                  const targetIdx = Math.max(0, Math.min(insertTargetPosition - 1, r.lessons.length));
                  const affectedCount = insertAutoShiftSubsequent ? Math.max(0, r.lessons.length - targetIdx) : 0;
                  const slots = r.slots && r.slots.length > 0 ? r.slots : [{ dayOfWeek: 3, startTime: "17:00", endTime: "18:30" }];
                  let projDate = "";
                  if (insertDateMode === "slot_shift") {
                    if (targetIdx < r.lessons.length) {
                      projDate = r.lessons[targetIdx].date + " (" + r.lessons[targetIdx].dayOfWeekStr + ") " + r.lessons[targetIdx].timeSlot;
                    } else if (r.lessons.length > 0) {
                      const nxt = getNextSlotDate(r.lessons[r.lessons.length - 1].date, slots, j);
                      projDate = nxt.date + " (" + nxt.dayOfWeekStr + ") " + nxt.timeSlot;
                    } else {
                      projDate = r.startDate || "";
                    }
                  } else {
                    const dObj = new Date(insertCustomDate + "T00:00:00");
                    projDate = insertCustomDate + " (" + (al[dObj.getDay()] || "") + ") " + (insertCustomTimeSlot || "");
                  }
                  const lastLesDate = r.lessons.length > 0 ? getNextSlotDate(r.lessons[r.lessons.length - 1].date, slots, j).date : r.endDate;
                  return s.jsxs("div", {
                    className: "p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-xl text-emerald-950 space-y-1.5",
                    children: [
                      s.jsxs("div", {
                        className: "font-bold text-xs flex items-center justify-between",
                        children: [
                          s.jsxs("span", { children: ["📋 变动实时预览 (插入后共 ", r.lessons.length + 1, " 节课)："] }),
                          s.jsx("span", { className: "text-[10px] bg-emerald-200/80 text-emerald-900 font-extrabold px-2 py-0.5 rounded", children: "自动顺延生效" })
                        ]
                      }),
                      s.jsxs("p", {
                        children: [
                          "• 新增课次：",
                          s.jsxs("strong", { children: ["第 ", insertTargetPosition, " 课 【", insertLessonCode || "课次", ": ", insertLessonTopic || "未填", "】"] }),
                          s.jsxs("span", { className: "text-emerald-800 ml-1 font-mono text-[11px]", children: ["(", projDate, ")"] })
                        ]
                      }),
                      affectedCount > 0 ? s.jsxs("p", {
                        children: [
                          "• 顺延影响：",
                          s.jsxs("strong", { className: "text-emerald-900", children: ["后续 ", affectedCount, " 节排课将自动依次顺延 1 个排课日"] }),
                          s.jsxs("span", { className: "text-emerald-700 block mt-0.5", children: ["预计新结课日期将推迟至: ", s.jsx("strong", { className: "font-mono font-bold", children: lastLesDate })] })
                        ]
                      }) : s.jsx("p", {
                        className: "text-emerald-700",
                        children: "• 本次插入位于最后，无需顺延已有排课，总排课数增加 1 节。"
                      })
                    ]
                  });
                })()
              ]
            }),
            s.jsxs("div", {
              className: "flex justify-end space-x-2 pt-2 border-t border-slate-100",
              children: [
                s.jsx("button", {
                  type: "button",
                  onClick: () => setIsInsertLessonModalOpen(false),
                  className: "px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl",
                  children: "取消"
                }),
                s.jsxs("button", {
                  type: "button",
                  onClick: handleConfirmInsertLesson,
                  className: "px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm flex items-center space-x-1.5 transition-all hover:scale-[1.02]",
                  children: [
                    s.jsx("svg", {
                      className: "w-4 h-4 text-white",
                      fill: "none",
                      viewBox: "0 0 24 24",
                      stroke: "currentColor",
                      strokeWidth: 2.5,
                      children: s.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M12 4.5v15m7.5-7.5h-15" })
                    }),
                    s.jsx("span", { children: "确认插入并顺延课次" })
                  ]
                })
              ]
            })
          ]
        })
      })
    ]
  });
},Ab=({levels:r,teachers:T,holidays:j,templates:u=[],customTextbooks:N=[],onUpdateCustomTextbooks:D,initialTemplateId:Q=null,existingClasses:existingClasses=[],initialClassId:initialClassId=null,onSaveSchedule:H,onCancel:R})=>{var zt,Dl,St,nl,wt,nn;const[b,X]=_.useState(!0),[S,Z]=_.useState(Q||((zt=u[0])==null?void 0:zt.id)||""),[V,ie]=_.useState(((Dl=r[0])==null?void 0:Dl.id)||"lvl_k1"),[Y,ae]=_.useState(`${new Date().getFullYear()}-${((u.find(t=>t.id===Q)||u[0])?.textbook)||"教材"}-01班`),[J,de]=_.useState(((u.find(t=>t.id===Q)||u[0])?.textbook)||"教材"),[B,F]=_.useState(!1),[ve,xe]=_.useState(""),[I,me]=_.useState(null),[O,Me]=_.useState(((St=T[0])==null?void 0:St.name)||"Teacher Sarah"),[pe,ye]=_.useState("比伯斯101教室"),[P,se]=_.useState([3,6]),[_e,A]=_.useState({3:{start:"17:00",end:"18:30"},6:{start:"09:30",end:"11:00"}}),[y,K]=_.useState("date_range"),[ce,te]=_.useState(()=>{const w=new Date,Te=w.getFullYear(),Ge=String(w.getMonth()+1).padStart(2,"0");return`${Te}-${Ge}-01`}),[d,C]=_.useState(()=>{const w=new Date,Te=w.getFullYear(),Ge=w.getMonth(),lt=new Date(Te,Ge+1,0).getDate();return`${Te}-${String(Ge+1).padStart(2,"0")}-${String(lt).padStart(2,"0")}`}),[$,W]=_.useState(1),[G,he]=_.useState(1),[Ne,Ve]=_.useState(40),[He,Et]=_.useState(!0),[At,L]=_.useState(""),Se=_.useMemo(()=>u.find(w=>w.id===S)||u[0],[u,S]),re=_.useMemo(()=>r.find(w=>w.id===V)||r[0],[r,V]);const[schedMode,setSchedMode]=_.useState(initialClassId?"existing":"new"),[selectedClassId,setSelectedClassId]=_.useState(initialClassId||(existingClasses[0]?.id||""));const targetClass=_.useMemo(()=>existingClasses.find(c=>c.id===selectedClassId)||existingClasses[0],[existingClasses,selectedClassId]);_.useEffect(()=>{if(schedMode==="existing"&&targetClass){if(targetClass.className)ae(targetClass.className);if(targetClass.teacher)Me(targetClass.teacher);if(targetClass.classroom)ye(targetClass.classroom);const lastBook=targetClass.lessons?.at(-1)?.textbook||targetClass.textbook;if(lastBook)de(lastBook);if(targetClass.levelId)ie(targetClass.levelId);const matchedTpl=u.find(w=>(lastBook&&w.textbook===lastBook)||(targetClass.levelId&&w.levelId===targetClass.levelId)||(targetClass.levelName&&w.name.includes(targetClass.levelName)));if(matchedTpl){Z(matchedTpl.id);X(!0)}else{Z(u[0]?.id||"");X(!0)}if(targetClass.slots&&targetClass.slots.length>0){const days=targetClass.slots.map(s=>s.dayOfWeek);se(days);const timeSlotsMap={};targetClass.slots.forEach(s=>{timeSlotsMap[s.dayOfWeek]={start:s.startTime||"17:00",end:s.endTime||"18:30"}});A(prev=>({...prev,...timeSlotsMap}))}if(targetClass.lessons&&targetClass.lessons.length>0){const lastLs=targetClass.lessons[targetClass.lessons.length-1];if(lastLs.date){const dObj=new Date(lastLs.date+"T00:00:00");dObj.setDate(dObj.getDate()+1);const yr=dObj.getFullYear();const mo=String(dObj.getMonth()+1).padStart(2,"0");const dy=String(dObj.getDate()).padStart(2,"0");te(`${yr}-${mo}-${dy}`)}if(lastLs.unit){const tplLessonsPerUnit=(matchedTpl||Se)?.lessonsPerUnit||5;if(lastLs.isReview||lastLs.isTest){W(lastLs.unit+1);he(1)}else{const nextLessonNum=(lastLs.lessonInUnit||1)+1;if(nextLessonNum>tplLessonsPerUnit){W(lastLs.unit+1);he(1)}else{W(lastLs.unit);he(nextLessonNum)}}}}}},[schedMode,selectedClassId,targetClass]);_.useEffect(()=>{if(b&&Se&&schedMode!=="existing"){const w=Se.textbook||(Se.name.includes("Big Fun")?"Big Fun 1":"Big Fun 1");de(w),ae(`2026秋-${w}-01班`),Ve(Se.defaultTotalLessons||40)}},[b,S,schedMode]);const nt=_.useMemo(()=>P.map(w=>{var Te,Ge;return{dayOfWeek:w,startTime:((Te=_e[w])==null?void 0:Te.start)||"17:00",endTime:((Ge=_e[w])==null?void 0:Ge.end)||"18:30"}}),[P,_e]),Qe=_.useMemo(()=>Jh(nt),[nt]),Mt=w=>{ie(w);const Te=r.find(Ge=>Ge.id===w);Te&&Ve(Te.defaultTotalLessons||36)},bt=w=>{if(P.includes(w)){if(P.length===1)return;se(P.filter(Te=>Te!==w))}else{const Te=[...P,w].sort();if(se(Te),!_e[w]){const Ge=w===0||w===6;A(lt=>({...lt,[w]:Ge?{start:"09:30",end:"11:00"}:{start:"17:00",end:"18:30"}}))}}},ft=(w,Te,Ge)=>{A(lt=>({...lt,[w]:{...lt[w],[Te]:Ge}}))},Vt=_.useMemo(()=>!re||nt.length===0?[]:hf({level:re,teacher:O,classroom:pe,slots:nt,startDateStr:ce,endDateStr:y==="date_range"?d:void 0,scheduleMode:y,totalLessons:y==="total_lessons"?Ne:void 0,startUnit:$,startLessonInUnit:G,holidays:j,skipHolidays:He,template:b?Se:void 0}),[Y,re,Se,b,O,pe,nt,ce,d,y,Ne,$,G,j,He]),[M,ze]=_.useState({}),[Fe,h]=_.useState({}),q=(w,Te)=>{ze(Ge=>({...Ge,[w]:Te}))},ee=(w,Te)=>{h(Ge=>({...Ge,[w]:Te}))},ue=_.useMemo(()=>Vt.map(w=>({...w,textbook:J.trim()||(Se==null?void 0:Se.textbook)||"未设教材",lessonCode:Fe[w.lessonIndex]!==void 0?Fe[w.lessonIndex]:w.lessonCode,topic:M[w.lessonIndex]!==void 0?M[w.lessonIndex]:w.topic})),[Vt,M,Fe,J,Se]),oe=()=>{const w=P.map(wa=>al[wa].replace("周","")).join(""),Te=Qe==="1x_week"?"单日":Qe==="2x_week"?"双日":"多频",lt=`${new Date().getFullYear()}-${J.trim()||"教材"}-${Te}(周${w})01班`;ae(lt)},ge=ue[ue.length-1],et=ue.length>0&&ge?Math.ceil((new Date(ge.date).getTime()-new Date(ce).getTime())/(1e3*60*60*24*7))+1:0,Re=()=>{if(!Y.trim()){alert("请填写班级名称");return}if(ue.length===0){alert("无法生成课次，请检查上课时间或开始日期设置");return}if(schedMode==="existing"&&targetClass){const baseCount=targetClass.lessons?targetClass.lessons.length:0;const reindexedNewLessons=ue.map((ls,idx)=>{const newIndex=baseCount+idx+1;return{...ls,id:`${targetClass.id}_ls_${newIndex}_${Date.now()}`,lessonIndex:newIndex}});const combinedLessons=[...(targetClass.lessons||[]).map(lesson=>({...lesson,textbook:lesson.textbook||targetClass.textbook||"未设教材"})),...reindexedNewLessons];const newStartDate=targetClass.startDate||ce;const newEndDate=ge?ge.date:(reindexedNewLessons[reindexedNewLessons.length-1]?.date||targetClass.endDate);if(b&&Se&&Se.textbook&&J.trim()!==Se.textbook){alert("教材与课程模板不一致，请选择对应教材");return}const updatedClass={...targetClass,className:targetClass.className,levelId:re?re.id:targetClass.levelId,levelName:re?re.name:targetClass.levelName,textbook:targetClass.textbook,teacher:O||targetClass.teacher,classroom:pe||targetClass.classroom,slots:nt&&nt.length>0?nt:targetClass.slots,frequency:Qe||targetClass.frequency,startDate:newStartDate,endDate:newEndDate,totalLessons:combinedLessons.length,lessons:combinedLessons,updatedAt:Sa(new Date()),remarks:At?(targetClass.remarks?targetClass.remarks+"\n"+At:At):targetClass.remarks};H(updatedClass);}else{if(b&&Se&&Se.textbook&&J.trim()!==Se.textbook){alert("教材与课程模板不一致，请选择对应教材");return}const w={id:`cls_${Date.now()}`,className:Y.trim(),levelId:re.id,levelName:re.name,textbook:J.trim()||(Se==null?void 0:Se.textbook)||"Big Fun 1",teacher:O,classroom:pe,slots:nt,frequency:Qe,startDate:ce,endDate:ge?ge.date:ce,startUnit:$,startLessonInUnit:G,totalLessons:ue.length,lessons:ue,createdAt:Sa(new Date),updatedAt:Sa(new Date),remarks:At};H(w)}};return s.jsxs("div",{className:"space-y-6 max-w-7xl mx-auto pb-12",children:[s.jsxs("div",{className:"bg-slate-900 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden",children:[s.jsx("div",{className:"absolute right-0 top-0 bottom-0 w-1/3 bg-indigo-600/10 skew-x-12 transform translate-x-12 pointer-events-none"}),s.jsxs("div",{className:"relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4",children:[s.jsxs("div",{children:[s.jsxs("div",{className:"inline-flex items-center space-x-2 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-3 py-1 rounded-full text-xs font-semibold mb-2",children:[s.jsx(sl,{className:"w-3.5 h-3.5 text-amber-300"}),s.jsx("span",{children:"Beavers 智能排课引擎"})]}),s.jsx("h1",{className:"text-2xl font-extrabold tracking-tight",children:"新建课程进度表 (自动打通课次与时间)"}),s.jsx("p",{className:"text-slate-400 text-sm mt-1 max-w-2xl",children:"填入班级信息、周几上课和教材模板，系统自动推算后续日期与课次编号，自动避开节假日，极速完成整学期排课。"})]}),s.jsxs("div",{className:"flex items-center space-x-3",children:[s.jsx("button",{type:"button",onClick:R,className:"px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-full text-sm font-semibold transition-colors",children:"取消"}),s.jsxs("button",{type:"button",onClick:Re,className:"px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-bold rounded-full text-sm shadow-lg shadow-indigo-500/20 transition-all flex items-center space-x-2",children:[s.jsx(us,{className:"w-4 h-4"}),s.jsx("span",{children:"生成并保存进度表"})]})]})]})]}),s.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[s.jsxs("div",{className:"lg:col-span-5 space-y-5",children:[s.jsxs("div",{className:"bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4",children:[s.jsxs("div",{className:"flex items-center justify-between border-b border-slate-100 pb-3",children:[s.jsxs("h3",{className:"font-bold text-slate-900 text-sm flex items-center space-x-2",children:[s.jsx(Wo,{className:"w-4 h-4 text-indigo-600"}),s.jsx("span",{children:"1. 班级与级别信息"})]}),s.jsxs("div",{className:"flex items-center space-x-2 bg-slate-100 p-1 rounded-xl mt-3 border border-slate-200/80 text-xs font-bold",children:[s.jsxs("button",{type:"button",onClick:()=>setSchedMode("new"),className:`flex-1 py-1.5 px-3 rounded-lg transition-all flex items-center justify-center space-x-1 ${schedMode==="new"?"bg-white text-indigo-600 shadow-xs font-black":"text-slate-600 hover:text-slate-900"}`,children:[s.jsx(sl,{className:"w-3.5 h-3.5 text-amber-500"}),s.jsx("span",{children:"新建全新班级"})]}),existingClasses.length>0&&s.jsxs("button",{type:"button",onClick:()=>setSchedMode("existing"),className:`flex-1 py-1.5 px-3 rounded-lg transition-all flex items-center justify-center space-x-1 ${schedMode==="existing"?"bg-white text-indigo-600 shadow-xs font-black":"text-slate-600 hover:text-slate-900"}`,children:[s.jsx(rs,{className:"w-3.5 h-3.5 text-indigo-600"}),s.jsx("span",{children:`从已有班级继续/追加排课 (${existingClasses.length})`})]})]}),schedMode==="existing"&&existingClasses.length>0&&s.jsxs("div",{className:"p-3 bg-amber-50/80 border border-amber-200 rounded-xl space-y-2 mt-2 text-xs",children:[s.jsxs("label",{className:"block font-bold text-amber-900 mb-1 flex items-center justify-between",children:[s.jsxs("span",{children:["📌 选择追加排课的班级 ",s.jsx("span",{className:"text-rose-500",children:"*"})]}),s.jsxs("span",{className:"text-[10px] text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full font-mono font-normal",children:[`共 ${existingClasses.length} 个班级`]})]}),s.jsx("select",{value:selectedClassId,onChange:w=>setSelectedClassId(w.target.value),className:"w-full px-3 py-2 text-xs border border-amber-300 rounded-lg bg-white font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 shadow-2xs",children:existingClasses.map(c=>s.jsxs("option",{value:c.id,children:[`${c.className} (${c.teacher||"无教师"} | 已有 ${c.lessons?c.lessons.length:0} 节课 | 截止 ${c.endDate||"未定"})`]},c.id))}),targetClass&&s.jsxs("div",{className:"p-2.5 bg-white/90 rounded-lg text-slate-700 border border-amber-200/60 text-[11px] space-y-1 font-sans",children:[s.jsxs("div",{className:"font-bold text-amber-900 flex items-center justify-between",children:[s.jsx("span",{children:`✨ 已选中：${targetClass.className}`}),s.jsxs("span",{className:"text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full font-mono text-[10px]",children:[`目前截止 ${targetClass.endDate||"未知"}`]})]}),s.jsxs("p",{className:"text-slate-600 leading-relaxed",children:["该班现有 ",s.jsxs("strong",{className:"text-indigo-600",children:[targetClass.lessons?targetClass.lessons.length:0," 节课"]},"。" ),"本次排课生成的新课次将",s.jsx("strong",{className:"text-emerald-700",children:"自动按顺序接在末尾"}),"，合并为一个完整连续的总课表。"]})]})]}),s.jsxs("button",{type:"button",onClick:oe,className:"text-xs text-indigo-600 hover:text-indigo-700 font-semibold flex items-center space-x-1",title:"根据当前规则自动生成班级名称",children:[s.jsx(Ni,{className:"w-3 h-3"}),s.jsx("span",{children:"自动命名"})]})]}),s.jsxs("div",{children:[s.jsxs("div",{className:"flex items-center justify-between mb-1",children:[s.jsxs("label",{className:"block text-xs font-bold text-slate-600",children:["班级名称 ",s.jsx("span",{className:"text-rose-500",children:"*"})]}),schedMode==="existing"&&s.jsx("span",{className:"text-[11px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md border border-amber-200",children:"🔒 追加排课模式：锁定原班级名称"})]}),s.jsx("input",{type:"text",value:Y,onChange:w=>ae(w.target.value),disabled:schedMode==="existing",placeholder:"例：2026春-K1双日01班",className:`w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${schedMode==="existing"?"bg-slate-100 text-slate-700 font-bold cursor-not-allowed border-amber-300":"bg-slate-50"}`})]}),s.jsxs("div",{children:[s.jsxs("div",{className:"flex items-center justify-between mb-1.5",children:[s.jsxs("label",{className:"block text-xs font-bold text-slate-600",children:["选用课程体系与预设大纲 ",s.jsx("span",{className:"text-rose-500",children:"*"})]}),s.jsxs("div",{className:"flex items-center space-x-1 bg-slate-100 p-0.5 rounded-full text-[11px] font-bold",children:[s.jsx("button",{type:"button",onClick:()=>X(!0),className:`px-2.5 py-0.5 rounded-full transition-colors ${b?"bg-indigo-600 text-white shadow-xs":"text-slate-500 hover:text-slate-900"}`,children:"课程模板库"}),null]})]}),b?s.jsxs("div",{children:[s.jsx("select",{value:S,onChange:w=>{Z(w.target.value);const selected=u.find(t=>t.id===w.target.value);selected&&selected.textbook&&de(selected.textbook)},className:"w-full px-3 py-2 text-sm border border-slate-200 rounded-md bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20",children:u.map(w=>s.jsxs("option",{value:w.id,children:[w.name," [",w.category,"] (",w.unitsCount," 单元 / 预设 ",w.defaultTotalLessons," 课次)"]},w.id))}),Se&&s.jsxs("div",{className:"mt-2 p-2.5 bg-indigo-50/70 rounded-xl text-xs text-slate-600 border border-indigo-100 space-y-1",children:[s.jsxs("div",{className:"font-bold text-indigo-800 flex items-center justify-between",children:[s.jsxs("span",{children:["✨ ",Se.name]}),s.jsx("span",{className:"text-indigo-600 font-semibold bg-indigo-100 px-2 py-0.5 rounded-full text-[10px]",children:Se.targetAge})]}),s.jsx("p",{className:"text-[11px] text-slate-600",children:Se.description}),s.jsxs("div",{className:"flex items-center space-x-2 text-[10px] text-slate-500 pt-1 border-t border-indigo-100/60 font-mono",children:[s.jsxs("span",{children:["编号规则: ",(nl=Se.codeRule)==null?void 0:nl.prefix,"1L1"]}),s.jsx("span",{children:"•"}),s.jsx("span",{children:"含有单元 Review & Assessment"})]})]})]}):s.jsxs("div",{children:[s.jsx("select",{value:V,onChange:w=>Mt(w.target.value),className:"w-full px-3 py-2 text-sm border border-slate-200 rounded-md bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20",children:r.map(w=>s.jsxs("option",{value:w.id,children:[w.name," (",w.unitsCount,"单元 x ",w.lessonsPerUnit,"课次)"]},w.id))}),re&&s.jsxs("div",{className:"mt-2 p-2.5 bg-indigo-50/60 rounded-xl text-xs text-slate-600 border border-indigo-100",children:[s.jsxs("div",{className:"font-semibold text-indigo-700 flex items-center justify-between",children:[s.jsxs("span",{children:[re.name," 规则说明"]}),s.jsxs("span",{className:"text-slate-500 font-normal",children:["适合: ",re.targetAge||"幼少儿"]})]}),s.jsx("p",{className:"mt-0.5",children:re.description})]})]})]}),s.jsxs("div",{className:"p-3 bg-amber-50/60 rounded-xl border border-amber-200/90 space-y-2",children:[s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsxs("label",{className:"block text-xs font-bold text-amber-950 flex items-center space-x-1.5",children:[s.jsx(Nt,{className:"w-3.5 h-3.5 text-amber-600 shrink-0"}),s.jsxs("span",{children:["关联教材名称 (Textbook) ",s.jsx("span",{className:"text-rose-500",children:"*"})]})]}),s.jsx("button",{type:"button",onClick:()=>F(!0),className:"text-[11px] font-extrabold text-indigo-700 hover:text-indigo-900 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 px-2 py-0.5 rounded-md transition-colors flex items-center space-x-1",children:s.jsxs("span",{children:["⚙️ 管理/删除预设教材 (",N.length,")"]})})]}),s.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2",children:[s.jsxs("select",{value:N.includes(J)?J:"custom",onChange:w=>{const Te=w.target.value;de(Te==="custom"?J||"Big Fun 1":Te)},className:"w-full px-3 py-2 text-xs font-bold border border-amber-300 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20",children:[s.jsx("option",{value:"",children:"-- 选择预设教材 --"}),N.map(w=>s.jsxs("option",{value:w,children:["📖 ",w]},w)),s.jsx("option",{value:"custom",children:"✏️ 手动输入其他教材..."})]}),s.jsx("input",{type:"text",value:J,onChange:w=>de(w.target.value),placeholder:"例: Big Fun 1 / Oxford Let's Go...",className:"w-full px-3 py-2 text-xs font-bold border border-amber-300 rounded-lg bg-white text-amber-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 shadow-2xs"})]}),s.jsx("p",{className:"text-[10px] text-slate-500",children:"支持自由选择或输入“Big Fun 1”、“Pearson Big English 1”等具体教材，显示在总视图与课表中。"})]}),s.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[s.jsxs("div",{children:[s.jsx("label",{className:"block text-xs font-bold text-slate-600 mb-1",children:"授课老师"}),s.jsx("select",{value:O,onChange:w=>Me(w.target.value),className:"w-full px-3 py-2 text-sm border border-slate-200 rounded-md bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20",children:T.map(w=>s.jsxs("option",{value:w.name,children:[w.name," (",w.title,")"]},w.id))})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-xs font-bold text-slate-600 mb-1",children:"上课教室"}),s.jsx("input",{type:"text",value:pe,onChange:w=>ye(w.target.value),placeholder:"例：比伯斯101教室",className:"w-full px-3 py-2 text-sm border border-slate-200 rounded-md bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"})]})]})]}),s.jsxs("div",{className:"bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4",children:[s.jsxs("div",{className:"flex items-center justify-between border-b border-slate-100 pb-3",children:[s.jsxs("h3",{className:"font-bold text-slate-900 text-sm flex items-center space-x-2",children:[s.jsx(Na,{className:"w-4 h-4 text-indigo-600"}),s.jsx("span",{children:"2. 上课频次与时间段"})]}),s.jsx("span",{className:`text-xs px-2.5 py-1 rounded-full font-bold border ${Qe==="1x_week"?"bg-blue-50 text-blue-700 border-blue-200":Qe==="2x_week"?"bg-emerald-50 text-emerald-700 border-emerald-200":"bg-amber-50 text-amber-700 border-amber-200"}`,children:Qe==="1x_week"?"⚡ 自动判定：一周一次班":Qe==="2x_week"?"🔥 自动判定：一周两次班":"✨ 自动判定：多频次班"})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-xs font-bold text-slate-600 mb-2",children:"选择上课星期 (可多选，系统自动识别频次)"}),s.jsx("div",{className:"grid grid-cols-7 gap-1.5",children:[1,2,3,4,5,6,0].map(w=>{const Te=P.includes(w);return s.jsx("button",{type:"button",onClick:()=>bt(w),className:`py-2 text-center rounded-lg font-bold text-xs transition-all ${Te?"bg-indigo-600 text-white shadow-sm":"bg-slate-100 text-slate-600 hover:bg-slate-200"}`,children:al[w]},w)})})]}),s.jsxs("div",{className:"space-y-2.5 pt-1",children:[s.jsx("label",{className:"block text-xs font-bold text-slate-600",children:"设置各上课日的具体时间段"}),P.map(w=>{var Te,Ge;return s.jsxs("div",{className:"flex items-center space-x-3 p-2.5 bg-indigo-50 border border-indigo-100 rounded-md text-xs",children:[s.jsx("div",{className:"w-2 h-2 rounded-full bg-indigo-500"}),s.jsx("span",{className:"font-bold text-indigo-700 w-12",children:al[w]}),s.jsxs("div",{className:"flex items-center space-x-1.5 flex-1",children:[s.jsx("input",{type:"time",value:((Te=_e[w])==null?void 0:Te.start)||"17:00",onChange:lt=>ft(w,"start",lt.target.value),className:"px-2 py-1 bg-white border border-slate-200 rounded text-xs focus:ring-2 focus:ring-indigo-500/20"}),s.jsx("span",{className:"text-slate-400",children:"至"}),s.jsx("input",{type:"time",value:((Ge=_e[w])==null?void 0:Ge.end)||"18:30",onChange:lt=>ft(w,"end",lt.target.value),className:"px-2 py-1 bg-white border border-slate-200 rounded text-xs focus:ring-2 focus:ring-indigo-500/20"})]}),s.jsxs("div",{className:"hidden sm:flex space-x-1",children:[s.jsx("button",{type:"button",onClick:()=>{ft(w,"start","17:00"),ft(w,"end","18:30")},className:"text-[10px] bg-white border border-slate-200 hover:bg-slate-100 px-1.5 py-0.5 rounded text-slate-600",children:"晚班 17:00"}),s.jsx("button",{type:"button",onClick:()=>{ft(w,"start","09:30"),ft(w,"end","11:00")},className:"text-[10px] bg-white border border-slate-200 hover:bg-slate-100 px-1.5 py-0.5 rounded text-slate-600",children:"早班 09:30"})]})]},w)})]})]}),s.jsxs("div",{className:"bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4",children:[s.jsx("div",{className:"flex items-center justify-between border-b border-slate-100 pb-3",children:s.jsxs("h3",{className:"font-bold text-slate-900 text-sm flex items-center space-x-2",children:[s.jsx(rs,{className:"w-4 h-4 text-indigo-600"}),s.jsx("span",{children:"3. 排课时期区间与级别起始设置"})]})}),s.jsxs("div",{className:"flex items-center bg-slate-100 p-1 rounded-xl gap-1",children:[s.jsx("button",{type:"button",onClick:()=>K("date_range"),className:`flex-1 py-1.5 px-3 rounded-lg text-xs font-extrabold transition-all flex items-center justify-center space-x-1.5 ${y==="date_range"?"bg-white text-indigo-700 shadow-xs border border-indigo-100":"text-slate-600 hover:text-slate-900"}`,children:s.jsx("span",{children:"📅 按排课日期区间 (月度/暑期模式 - 推荐)"})}),s.jsx("button",{type:"button",onClick:()=>K("total_lessons"),className:`flex-1 py-1.5 px-3 rounded-lg text-xs font-extrabold transition-all flex items-center justify-center space-x-1.5 ${y==="total_lessons"?"bg-white text-indigo-700 shadow-xs border border-indigo-100":"text-slate-600 hover:text-slate-900"}`,children:s.jsx("span",{children:"🔢 按总课次数 (传统模式)"})})]}),y==="date_range"?s.jsxs("div",{className:"space-y-3",children:[s.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[s.jsxs("div",{children:[s.jsxs("label",{className:"block text-xs font-bold text-slate-700 mb-1",children:["排课开始日期 ",s.jsx("span",{className:"text-rose-500",children:"*"})]}),s.jsx("input",{type:"date",value:ce,onChange:w=>te(w.target.value),className:"w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"})]}),s.jsxs("div",{children:[s.jsxs("label",{className:"block text-xs font-bold text-slate-700 mb-1",children:["排课截止日期 ",s.jsx("span",{className:"text-rose-500",children:"*"})]}),s.jsx("input",{type:"date",value:d,onChange:w=>C(w.target.value),className:"w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"})]})]}),s.jsxs("div",{className:"flex items-center space-x-2 pt-1 flex-wrap gap-y-1",children:[s.jsx("span",{className:"text-[11px] font-bold text-slate-400",children:"快速设置月份区间:"}),...[-1,0,1].map(offset=>{const base=new Date,target=new Date(base.getFullYear(),base.getMonth()+offset,1),y=target.getFullYear(),m=target.getMonth()+1,lastDay=new Date(y,m,0).getDate(),mPad=String(m).padStart(2,"0"),start=`${y}-${mPad}-01`,end=`${y}-${mPad}-${String(lastDay).padStart(2,"0")}`,isActive=ce===start&&d===end;return s.jsx("button",{key:offset,type:"button",onClick:()=>{te(start),C(end)},className:isActive?"text-[11px] font-bold px-2.5 py-1 bg-indigo-600 text-white border border-indigo-600 rounded-lg transition-colors shadow-2xs":"text-[11px] font-bold px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-lg transition-colors",children:`${m}月份 (${m}/1 - ${m}/${lastDay})`})})]})]}):s.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[s.jsxs("div",{children:[s.jsxs("label",{className:"block text-xs font-bold text-slate-600 mb-1",children:["首节课日期 ",s.jsx("span",{className:"text-rose-500",children:"*"})]}),s.jsx("input",{type:"date",value:ce,onChange:w=>te(w.target.value),className:"w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-xs font-bold text-slate-600 mb-1",children:"总排课次总量"}),s.jsx("input",{type:"number",min:1,max:200,value:Ne,onChange:w=>Ve(parseInt(w.target.value)||36),className:"w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"})]})]}),s.jsxs("div",{className:"grid grid-cols-2 gap-3 p-3 bg-amber-50/60 rounded-lg border border-amber-200/70 text-xs",children:[s.jsxs("div",{children:[s.jsx("label",{className:"block font-medium text-amber-900 mb-1",children:"起始单元 (中途接班可调)"}),s.jsxs("div",{className:"flex items-center space-x-1",children:[s.jsx("span",{className:"font-bold text-amber-800",children:"Unit"}),s.jsx("input",{type:"number",min:0,max:20,value:$,onChange:w=>{const Te=parseInt(w.target.value);W(isNaN(Te)?0:Te)},className:"w-16 px-2 py-1 bg-white border border-amber-300 rounded text-center font-bold text-slate-800"})]})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block font-medium text-amber-900 mb-1",children:"起始 Lesson"}),s.jsxs("div",{className:"flex items-center space-x-1",children:[s.jsx("span",{className:"font-bold text-amber-800",children:"Lesson"}),s.jsx("input",{type:"number",min:1,max:20,value:G,onChange:w=>he(parseInt(w.target.value)||1),className:"w-16 px-2 py-1 bg-white border border-amber-300 rounded text-center font-bold text-slate-800"})]})]})]}),s.jsxs("div",{className:"flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200",children:[s.jsxs("div",{className:"space-y-0.5",children:[s.jsx("span",{className:"text-xs font-bold text-slate-800 flex items-center space-x-1",children:s.jsx("span",{children:"避开法定节假日与 Beavers 校休"})}),s.jsx("p",{className:"text-[11px] text-slate-500",children:"遇到春节、国庆长假等停课日时，课次顺延至下一个上课日"})]}),s.jsx("input",{type:"checkbox",checked:He,onChange:w=>Et(w.target.checked),className:"w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500 cursor-pointer"})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-xs font-bold text-slate-600 mb-1",children:"备注说明 (可选)"}),s.jsx("input",{type:"text",value:At,onChange:w=>L(w.target.value),placeholder:"例：2026年秋季开学排课，含中秋国庆停课",className:"w-full px-3 py-1.5 text-xs border border-slate-200 rounded-md bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"})]})]})]}),s.jsx("div",{className:"lg:col-span-7 space-y-5",children:s.jsxs("div",{className:"bg-white rounded-2xl border border-slate-200 shadow-xs p-5 flex flex-col h-full",children:[s.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4 mb-4",children:[s.jsxs("div",{children:[s.jsxs("div",{className:"flex items-center space-x-2",children:[s.jsxs("h3",{className:"font-extrabold text-slate-900 text-base",children:["进度表生成预览 (",ue.length," 课次)"]}),s.jsx("span",{className:"text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100",children:re==null?void 0:re.name})]}),s.jsx("p",{className:"text-xs text-slate-500 mt-0.5",children:"已根据算法自动编排日期与 U1L1, U1L2 课次。可在下表中直接修改主题或调整。"})]}),s.jsx("div",{className:"flex items-center space-x-2",children:s.jsxs("button",{type:"button",onClick:Re,className:"bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2 rounded-full shadow-sm flex items-center space-x-1.5",children:[s.jsx(us,{className:"w-4 h-4"}),s.jsx("span",{children:"生成进度表"})]})})]}),ue.length>0&&s.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs mb-4",children:[s.jsxs("div",{children:[s.jsx("span",{className:"text-slate-500 block",children:"开课时间:"}),s.jsxs("span",{className:"font-bold text-slate-800",children:[(wt=ue[0])==null?void 0:wt.date," (",(nn=ue[0])==null?void 0:nn.dayOfWeekStr,")"]})]}),s.jsxs("div",{children:[s.jsx("span",{className:"text-slate-500 block",children:"预计结课:"}),s.jsxs("span",{className:"font-bold text-indigo-600",children:[ge==null?void 0:ge.date," (",ge==null?void 0:ge.dayOfWeekStr,")"]})]}),s.jsxs("div",{children:[s.jsx("span",{className:"text-slate-500 block",children:"涵盖周期:"}),s.jsxs("span",{className:"font-bold text-slate-800",children:["约 ",et," 周"]})]}),s.jsxs("div",{children:[s.jsx("span",{className:"text-slate-500 block",children:"教学频次:"}),s.jsx("span",{className:"font-bold text-amber-700",children:Qe==="1x_week"?"每周 1 次":Qe==="2x_week"?"每周 2 次":"多频"})]})]}),s.jsx("div",{className:"flex-1 overflow-x-auto border border-slate-200 rounded-xl max-h-[520px] overflow-y-auto relative",children:s.jsxs("table",{className:"w-full text-left text-xs",children:[s.jsx("thead",{className:"bg-slate-50 text-slate-400 font-bold uppercase tracking-wider sticky top-0 z-10 border-b border-slate-200",children:s.jsxs("tr",{children:[s.jsx("th",{className:"py-3 px-3 border-b border-slate-200 w-12 text-center text-[11px]",children:"序号"}),s.jsx("th",{className:"py-3 px-3 border-b border-slate-200 w-28 text-[11px]",children:"上课日期"}),s.jsx("th",{className:"py-3 px-3 border-b border-slate-200 w-14 text-[11px]",children:"星期"}),s.jsx("th",{className:"py-3 px-3 border-b border-slate-200 w-24 text-[11px]",children:"时间段"}),s.jsx("th",{className:"py-3 px-3 border-b border-slate-200 w-20 text-[11px]",children:"课次编号"}),s.jsx("th",{className:"py-3 px-3 border-b border-slate-200 text-[11px]",children:"课堂内容 (可直接修改)"}),s.jsx("th",{className:"py-3 px-3 border-b border-slate-200 w-20 text-[11px]",children:"老师"})]})}),s.jsx("tbody",{className:"divide-y divide-slate-100",children:ue.length===0?s.jsx("tr",{children:s.jsx("td",{colSpan:7,className:"text-center py-12 text-slate-400",children:"请在左侧选择有效的上课星期和日期以生成预览表"})}):ue.map(w=>{const Te=w.lessonCode.includes("Review"),Ge=w.lessonCode.includes("Test");return s.jsxs("tr",{className:`hover:bg-indigo-50/40 transition-colors ${Te?"bg-amber-50/50":Ge?"bg-purple-50/50":"odd:bg-white even:bg-slate-50/30"}`,children:[s.jsx("td",{className:"py-2.5 px-3 text-center text-slate-400 font-mono",children:w.lessonIndex}),s.jsx("td",{className:"py-2.5 px-3 font-semibold text-slate-800 whitespace-nowrap",children:w.date}),s.jsx("td",{className:"py-2.5 px-3 text-slate-600 font-medium",children:w.dayOfWeekStr}),s.jsx("td",{className:"py-2.5 px-3 text-slate-500 text-[11px] whitespace-nowrap",children:w.timeSlot}),s.jsx("td",{className:"py-1.5 px-3",children:s.jsx("input",{type:"text",value:w.lessonCode,onChange:lt=>ee(w.lessonIndex,lt.target.value),className:"w-24 bg-indigo-50/80 hover:bg-white focus:bg-white border border-indigo-200 hover:border-indigo-400 focus:border-indigo-600 rounded px-2 py-1 font-mono font-bold text-[11px] text-indigo-800 outline-none transition-colors",title:"可点击直接编辑修改具体课次编号"})}),s.jsx("td",{className:"py-1.5 px-3",children:s.jsx("input",{type:"text",value:w.topic,onChange:lt=>q(w.lessonIndex,lt.target.value),className:"w-full bg-transparent hover:bg-white focus:bg-white border border-transparent hover:border-slate-200 focus:border-indigo-500 rounded px-1.5 py-1 text-xs text-slate-800 transition-colors"})}),s.jsx("td",{className:"py-2.5 px-3 text-slate-600 whitespace-nowrap",children:w.teacher.split(" ")[0]})]},w.id)})})]})}),s.jsxs("div",{className:"mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500",children:[s.jsxs("span",{className:"flex items-center space-x-1",children:[s.jsx(Xm,{className:"w-3.5 h-3.5 text-indigo-600"}),s.jsx("span",{children:"表格中每行教学内容均支持二次修改；保存后随时可导入导出。"})]}),s.jsx("button",{type:"button",onClick:Re,className:"text-indigo-600 font-bold hover:underline",children:"生成进度表并返回列表 →"})]})]})})]}),B&&s.jsx("div",{className:"fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4",children:s.jsxs("div",{className:"bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4",children:[s.jsxs("div",{className:"flex items-center justify-between border-b border-slate-100 pb-3",children:[s.jsxs("div",{className:"flex items-center space-x-2",children:[s.jsx(Nt,{className:"w-5 h-5 text-amber-600"}),s.jsx("h3",{className:"font-extrabold text-slate-900 text-base",children:"📚 机构排课教材库管理"})]}),s.jsx("button",{type:"button",onClick:()=>F(!1),className:"p-1 text-slate-400 hover:text-slate-600 rounded-full",children:s.jsx(zl,{className:"w-5 h-5"})})]}),s.jsxs("p",{className:"text-xs text-slate-600 leading-relaxed bg-amber-50/80 p-3 rounded-xl border border-amber-200/80",children:["💡 ",s.jsx("b",{children:"教材库说明"}),"：您在此处可以自主增删或修改预设教材。",s.jsx("b",{children:"所有默认的预设教材均可随时彻底删除"}),"。删除后该选项将不再出现在排课向导和模板库下拉框中。"]}),s.jsxs("div",{className:"flex items-center space-x-2",children:[s.jsx("input",{type:"text",value:ve,onChange:w=>xe(w.target.value),onKeyDown:w=>{if(w.key==="Enter"&&(w.preventDefault(),ve.trim())){const Te=[...N,ve.trim()];D==null||D(Te),de(ve.trim()),xe("")}},placeholder:"输入新教材名称 (例如: Big Fun 1 / 剑桥 Primary 1)...",className:"flex-1 text-xs px-3 py-2 border border-slate-200 rounded-xl outline-none font-bold text-slate-900 focus:ring-2 focus:ring-indigo-500/20"}),s.jsxs("button",{type:"button",onClick:()=>{if(ve.trim()){const w=[...N,ve.trim()];D==null||D(w),de(ve.trim()),xe("")}},className:"px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold rounded-xl shadow-xs transition-colors shrink-0 flex items-center space-x-1",children:[s.jsx(aa,{className:"w-4 h-4"}),s.jsx("span",{children:"添加教材"})]})]}),s.jsxs("div",{className:"space-y-1.5 max-h-64 overflow-y-auto pr-1",children:[s.jsxs("div",{className:"flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider px-1",children:[s.jsxs("span",{children:["当前教材列表 (",N.length,")"]}),s.jsx("span",{children:"操作"})]}),N.map(w=>s.jsxs("div",{className:"flex items-center justify-between p-2.5 bg-slate-50 hover:bg-slate-100/80 rounded-xl border border-slate-200/70 transition-colors group",children:[s.jsxs("div",{className:"flex items-center space-x-2",children:[s.jsx(Nt,{className:"w-3.5 h-3.5 text-amber-600 shrink-0"}),s.jsx("span",{className:"font-extrabold text-xs text-slate-800",children:w})]}),s.jsxs("button",{type:"button",onClick:Te=>{Te.preventDefault(),Te.stopPropagation();const Ge=N.filter(lt=>lt.trim()!==w.trim());D==null||D(Ge),J===w&&de(Ge[0]||"")},className:"text-xs font-bold text-rose-600 hover:text-rose-800 hover:bg-rose-50 px-2.5 py-1 rounded-lg transition-colors flex items-center space-x-1 border border-rose-200 shrink-0",title:`点击彻底删除预设教材 ${w}`,children:[s.jsx(Tt,{className:"w-3.5 h-3.5 text-rose-500"}),s.jsx("span",{children:"删除"})]})]},w)),N.length===0&&s.jsx("div",{className:"text-center py-6 text-xs text-slate-400 font-medium",children:"暂无教材预设，请在上方输入添加！"})]}),s.jsxs("div",{className:"flex justify-between items-center pt-3 border-t border-slate-100",children:[s.jsxs("button",{type:"button",onClick:()=>{D==null||D(yi),me(null)},className:"text-xs font-bold text-slate-500 hover:text-slate-700 flex items-center space-x-1 hover:bg-slate-100 px-2 py-1 rounded-lg transition-colors",children:[s.jsx(Si,{className:"w-3.5 h-3.5"}),s.jsx("span",{children:"恢复初始预设"})]}),s.jsx("button",{type:"button",onClick:()=>F(!1),className:"px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-xs transition-colors",children:"完成"})]})]})})]})},uf=[{id:"preset-1",name:"少儿英语 4课/单元规律",topics:["核心词汇与精读对话","核心语法与重点句型","拓展阅读与口语表达","单元综合复习与测评"]},{id:"preset-2",name:"数理思维 4课/单元规律",topics:["新课概念讲授","解题方法与例题精讲","巩固训练与易错排查","阶段关卡测试"]},{id:"preset-3",name:"English Immersion 4-Lesson",topics:["Unit Core Vocabulary","Grammar Focus & Speaking","Reading & Phonics","Unit Review & Progress Test"]}],Mb=({templates:r,customTextbooks:T=yi,onUpdateCustomTextbooks:j,onUpdateTemplates:u,onSelectTemplateToBuild:N,isEditAuthorized:isEditAuthorized=!0,onRequireAuth:onRequireAuth})=>{var ze,Fe;const[D,Q]=_.useState("all"),[H,R]=_.useState(""),[b,X]=_.useState(!1),[S,Z]=_.useState(""),[V,ie]=_.useState(null),[Y,ae]=_.useState(((ze=r[0])==null?void 0:ze.id)||null),[J,de]=_.useState(1),[B,F]=_.useState(null),[ve,xe]=_.useState(!1),[I,me]=_.useState(null),[O,Me]=_.useState(null),[pe,ye]=_.useState(!1),[P,se]=_.useState([]),[_e,A]=_.useState(()=>{try{const h=localStorage.getItem("class_schedule_quick_presets_v2");if(h)return JSON.parse(h)}catch(h){console.error(h)}return uf}),[y,K]=_.useState(!1),[ce,te]=_.useState(""),[d,C]=_.useState(null),$=["all","Big Fun 启蒙系列","Big English 少儿系列","Primary Focus 高阶系列"],W=r.filter(h=>{const q=D==="all"||h.category===D,ee=H===""||h.name.toLowerCase().includes(H.toLowerCase())||h.description.toLowerCase().includes(H.toLowerCase());return q&&ee}),G=r.find(h=>h.id===Y)||r[0],he=h=>{const q={...h,id:`tmpl_${Date.now()}`,name:`${h.name} (副本)`,units:JSON.parse(JSON.stringify(h.units))};u([q,...r]),ae(q.id)},Ne=()=>{if(!O||!G)return;const h=G.units.map(ee=>{if(ee.unitNumber===O.unitNumber){const ue=ee.lessons.map(oe=>oe.lessonInUnit===O.lessonInUnit?{...oe,topic:O.topic,objective:O.objective}:oe);return{...ee,lessons:ue}}return ee}),q={...G,units:h};u(r.map(ee=>ee.id===q.id?q:ee)),Me(null)},Ve=()=>{var et;if(!G)return;const h=G.units.length+1,q=((et=G.codeRule)==null?void 0:et.prefix)||"U",ee=[],ue=G.lessonsPerUnit||4;for(let Re=1;Re<=ue;Re++)ee.push({lessonInUnit:Re,code:`${q}${h}L${Re}`,topic:`Unit ${h} Lesson ${Re}: 课堂内容主题`,objective:`掌握 Unit ${h} 第 ${Re} 课核心词汇与句型`,isReview:!1,isTest:!1});const oe={unitNumber:h,title:`Unit ${h}: 单元主题 ${h}`,theme:"单元核心词汇与句型",lessons:ee},ge={...G,unitsCount:h,units:[...G.units,oe]};u(r.map(Re=>Re.id===ge.id?ge:Re)),de(h)},He=h=>{if(!G)return;if(G.units.length<=1){alert("模板至少需要保留一个单元。");return}const q=G.units.filter(ue=>ue.unitNumber!==h).map((ue,oe)=>({...ue,unitNumber:oe+1})),ee={...G,unitsCount:q.length,units:q};u(r.map(ue=>ue.id===ee.id?ee:ue)),de(1)},Et=h=>{var Re;if(!G)return;const q=G.units.find(zt=>zt.unitNumber===h);if(!q)return;const ee=q.lessons.length+1,ue=((Re=G.codeRule)==null?void 0:Re.prefix)||"U",oe={lessonInUnit:ee,code:`${ue}${h}L${ee}`,topic:`Unit ${h} Lesson ${ee}: 新增课堂内容`,objective:"新增课堂知识点",isReview:!1,isTest:!1},ge=G.units.map(zt=>zt.unitNumber===h?{...zt,lessons:[...zt.lessons,oe]}:zt),et={...G,units:ge};u(r.map(zt=>zt.id===et.id?et:zt))},At=(h,q,ee)=>{if(!G)return;const ue=G.units.map(ge=>{if(ge.unitNumber===h){const et=ge.lessons.map(Re=>Re.lessonInUnit===q?{...Re,code:ee}:Re);return{...ge,lessons:et}}return ge}),oe={...G,units:ue};u(r.map(ge=>ge.id===oe.id?oe:ge))},L=(h,q)=>{if(!G)return;const ee=G.units.map(oe=>{if(oe.unitNumber===h){const ge=oe.lessons.filter(et=>et.code!==q).map((et,Re)=>({...et,lessonInUnit:Re+1}));return{...oe,lessons:ge}}return oe}),ue={...G,units:ee};u(r.map(oe=>oe.id===ue.id?ue:oe))},Se=(h,q,ee)=>{if(!G)return;const ue=G.units.map(ge=>ge.unitNumber===h?{...ge,title:q,theme:ee}:ge),oe={...G,units:ue};u(r.map(ge=>ge.id===oe.id?oe:ge))},re=()=>{var ue,oe;if(!G)return;const h=Math.max(...G.units.map(ge=>ge.lessons.length),4),q=((ue=G.units[0])==null?void 0:ue.lessons)||[],ee=[];for(let ge=0;ge<h;ge++){const et=(oe=q[ge])==null?void 0:oe.topic;ee.push(et||`第 ${ge+1} 课 课堂内容`)}se(ee),ye(!0)},nt=()=>{if(!G)return;const h=G.units.map(ee=>{const ue=ee.lessons.map(oe=>{const ge=oe.lessonInUnit-1,et=P[ge]||oe.topic;return{...oe,topic:et,objective:""}});return{...ee,lessons:ue}}),q={...G,units:h};u(r.map(ee=>ee.id===q.id?q:ee)),ye(!1)},Qe=h=>{A(h);try{localStorage.setItem("class_schedule_quick_presets_v2",JSON.stringify(h))}catch(q){console.error(q)}},Mt=()=>{if(!ce.trim()){alert("请输入预设模板名称");return}const h={id:`preset_${Date.now()}`,name:ce.trim(),topics:[...P]};Qe([..._e,h]),te(""),K(!1)},bt=h=>{Qe(_e.map(q=>q.id===h.id?h:q)),C(null)},ft=h=>{if(_e.length<=1){alert("至少保留一个预设模板。");return}Qe(_e.filter(q=>q.id!==h))},Vt=()=>{Qe(uf)},M=()=>{var h;if(B){if(!B.name.trim()){alert("请输入模板名称");return}if(ve){const q=[],ee=B.startUnitNum??1;for(let oe=ee;oe<ee+B.unitsCount;oe++){const ge=[],et=((h=B.codeRule)==null?void 0:h.prefix)||"U";for(let Re=1;Re<=B.lessonsPerUnit;Re++)ge.push({lessonInUnit:Re,code:`${et}${oe}L${Re}`,topic:`Unit ${oe} Lesson ${Re}: 基础教学内容占位符`,objective:`掌握 Unit ${oe} 第 ${Re} 课核心句型与词汇`,isReview:!1,isTest:!1});if(B.hasReviewLesson&&ge.push({lessonInUnit:B.lessonsPerUnit+1,code:`${et}${oe} Review`,topic:`Unit ${oe} 单元复习与阶段应用`,objective:`巩固 Unit ${oe} 重点知识与综合练习`,isReview:!0,isTest:!1}),B.hasTestLesson){const Re=B.lessonsPerUnit+(B.hasReviewLesson?2:1);ge.push({lessonInUnit:Re,code:`${et}${oe} Assessment`,topic:`Unit ${oe} 单元综合测评与反馈`,objective:`评估 Unit ${oe} 学习掌握程度`,isReview:!1,isTest:!0})}q.push({unitNumber:oe,title:`Unit ${oe}: 单元主题 ${oe}`,theme:"单元核心词汇与句型",lessons:ge})}const ue={...B,id:`tmpl_${Date.now()}`,units:q};u([ue,...r]),ae(ue.id)}else u(r.map(q=>q.id===B.id?B:q));F(null),xe(!1)}};return s.jsxs("div",{className:"space-y-6 pb-12",children:[!isEditAuthorized&&s.jsxs("div",{className:"bg-amber-50 border border-amber-200/80 rounded-2xl p-4 flex items-center justify-between text-xs text-amber-900 shadow-xs",children:[s.jsxs("div",{className:"flex items-center space-x-2 font-bold",children:[s.jsx("span",{className:"text-base",children:"🔒"}),s.jsx("span",{children:"当前系统处于只读模式。修改课程模板、自定义教材或编辑教学大纲需解锁管理员权限。"})]}),s.jsx("button",{onClick:onRequireAuth,className:"px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-full transition-colors shrink-0",children:"解锁管理员权限"})]}),s.jsxs("div",{className:"bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4",children:[s.jsx("div",{className:"space-y-1",children:s.jsxs("div",{className:"flex items-center space-x-3",children:[s.jsx("div",{className:"p-2.5 bg-indigo-50 text-indigo-600 rounded-xl border border-indigo-100",children:s.jsx(Nt,{className:"w-6 h-6"})}),s.jsxs("div",{children:[s.jsxs("h1",{className:"text-xl font-bold text-slate-900 tracking-tight flex items-center space-x-2",children:[s.jsx("span",{children:"Beavers Education 课程模板库"}),s.jsxs("span",{className:"bg-indigo-50 text-indigo-700 text-xs px-2.5 py-0.5 rounded-full font-bold border border-indigo-100",children:[r.length," 个标准模版"]})]}),s.jsx("p",{className:"text-xs text-slate-500 mt-0.5",children:"预设不同级别 (Big Fun / Big English) 与单元 (Unit 1, Unit 2) 的课次生成规则与教学内容占位符"})]})]})}),s.jsxs("div",{className:"flex items-center space-x-3 shrink-0",children:[s.jsxs("button",{onClick:()=>{if(!isEditAuthorized){onRequireAuth&&onRequireAuth();return}X(!0)},className:"bg-amber-500 hover:bg-amber-600 text-slate-900 font-extrabold text-xs px-3.5 py-2.5 rounded-full shadow-xs transition-all flex items-center space-x-1.5 shrink-0",title:"管理机构所有教材预设（支持新增与删除预设）",children:[s.jsx(Nt,{className:"w-4 h-4 text-slate-900"}),s.jsxs("span",{children:["📚 管理教材库 (",T.length,")"]})]}),s.jsxs("button",{onClick:()=>{if(!isEditAuthorized){onRequireAuth&&onRequireAuth();return}xe(!0);F({id:"",name:"Big Fun 4 英语拓展",category:"Big Fun 启蒙系列",targetAge:"5-6 岁",description:"全新设计的课程模板，包含完整的课次编号规则与教学点占位符。",unitsCount:6,lessonsPerUnit:6,hasReviewLesson:!0,hasTestLesson:!0,defaultTotalLessons:48,codeRule:{prefix:"U",lessonPattern:"U{unit}L{lesson}",reviewPattern:"U{unit} Review",testPattern:"U{unit} Assessment"},units:[]})},className:"bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-full shadow-sm transition-colors flex items-center space-x-1.5 shrink-0",children:[s.jsx(aa,{className:"w-4 h-4"}),s.jsx("span",{children:"新建课程模板"})]})]})]}),s.jsxs("div",{className:"flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-200 shadow-xs",children:[s.jsx("div",{className:"flex items-center space-x-1.5 overflow-x-auto w-full sm:w-auto no-scrollbar",children:$.map(h=>s.jsx("button",{onClick:()=>Q(h),className:`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${D===h?"bg-indigo-600 text-white shadow-xs":"bg-slate-100 text-slate-600 hover:bg-slate-200"}`,children:h==="all"?"全部级别模板":h},h))}),s.jsxs("div",{className:"relative w-full sm:w-64",children:[s.jsx(_i,{className:"w-4 h-4 absolute left-3 top-2.5 text-slate-400"}),s.jsx("input",{type:"text",value:H,onChange:h=>R(h.target.value),placeholder:"搜索模板名称或关键字...",className:"w-full pl-9 pr-3 py-1.5 text-xs border border-slate-200 rounded-full bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"})]})]}),s.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[s.jsxs("div",{className:"lg:col-span-5 space-y-4",children:[s.jsxs("h2",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider px-1",children:["模板选择列表 (",W.length,")"]}),s.jsx("div",{className:"space-y-3",children:W.map(h=>{const q=h.id===Y,ee=h.lessonsPerUnit+(h.hasReviewLesson?1:0)+(h.hasTestLesson?1:0),ue=h.unitsCount*ee;return s.jsxs("div",{onClick:()=>{ae(h.id),de(1)},className:`bg-white rounded-2xl border p-4 cursor-pointer transition-all space-y-3 ${q?"border-indigo-600 ring-2 ring-indigo-500/10 shadow-md":"border-slate-200 hover:border-indigo-300 shadow-xs"}`,children:[s.jsxs("div",{className:"flex items-start justify-between",children:[s.jsxs("div",{children:[s.jsxs("div",{className:"flex items-center space-x-2 mb-1",children:[s.jsx("span",{className:"text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-full",children:h.category}),s.jsx("span",{className:"text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full",children:h.targetAge})]}),s.jsx("h3",{className:"font-extrabold text-base text-slate-900",children:h.name})]}),q&&s.jsxs("span",{className:"flex items-center text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full border border-indigo-100",children:[s.jsx(Ko,{className:"w-3.5 h-3.5 mr-1"}),"当前查看"]})]}),s.jsx("p",{className:"text-xs text-slate-500 line-clamp-2",children:h.description}),s.jsxs("div",{className:"grid grid-cols-2 gap-2 text-[11px] bg-slate-50 p-2.5 rounded-xl border border-slate-100",children:[s.jsxs("div",{children:[s.jsx("span",{className:"text-slate-400 block",children:"单元构成:"}),s.jsxs("span",{className:"font-bold text-slate-800",children:[h.unitsCount," 单元 / 每单元 ",h.lessonsPerUnit," 正课"]})]}),s.jsxs("div",{children:[s.jsx("span",{className:"text-slate-400 block",children:"推算总课次:"}),s.jsxs("span",{className:"font-bold text-indigo-600",children:[ue," 课次"]})]})]}),s.jsxs("div",{className:"flex items-center justify-between text-[11px] pt-1",children:[s.jsxs("div",{className:"flex items-center space-x-1 text-slate-500 font-mono",children:[s.jsx(gb,{className:"w-3 h-3 text-indigo-500"}),s.jsxs("span",{children:["编号格式: ",h.codeRule.prefix,"1L1 / ",h.codeRule.prefix,"1 Review"]})]}),s.jsxs("div",{className:"flex items-center space-x-1",onClick:oe=>oe.stopPropagation(),children:[s.jsx("button",{onClick:()=>{if(!isEditAuthorized){onRequireAuth&&onRequireAuth();return}he(h)},className:"p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-slate-100 rounded-lg transition-colors",title:"克隆此模板",children:s.jsx(wi,{className:"w-3.5 h-3.5"})}),s.jsx("button",{onClick:()=>{if(!isEditAuthorized){onRequireAuth&&onRequireAuth();return}xe(!1);F(h)},className:"p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-slate-100 rounded-lg transition-colors",title:"编辑模板规则",children:s.jsx(sn,{className:"w-3.5 h-3.5"})}),s.jsx("button",{onClick:oe=>{oe.stopPropagation();if(!isEditAuthorized){onRequireAuth&&onRequireAuth();return}me(h)},className:"p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors",title:"删除模板",children:s.jsx(Tt,{className:"w-3.5 h-3.5"})})]})]}),s.jsxs("button",{onClick:oe=>{oe.stopPropagation(),N(h)},className:"w-full mt-2 py-2 bg-indigo-50 hover:bg-indigo-600 hover:text-white text-indigo-700 font-bold text-xs rounded-xl border border-indigo-100 transition-all flex items-center justify-center space-x-1.5",children:[s.jsx(sl,{className:"w-3.5 h-3.5 text-amber-500"}),s.jsx("span",{children:"基于此模板初始化班级排课"}),s.jsx(mm,{className:"w-3.5 h-3.5"})]})]},h.id)})})]}),s.jsx("div",{className:"lg:col-span-7",children:G?s.jsxs("div",{className:"bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6 sticky top-20",children:[s.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-4 gap-3",children:[s.jsxs("div",{children:[s.jsxs("div",{className:"flex items-center space-x-2 mb-1",children:[s.jsx("span",{className:"bg-indigo-50 text-indigo-700 text-xs px-2.5 py-0.5 rounded-full font-bold border border-indigo-100",children:G.category}),s.jsxs("span",{className:"text-xs text-slate-500 font-bold",children:["适合年龄: ",G.targetAge]})]}),s.jsx("h2",{className:"text-lg font-black text-slate-900",children:G.name}),s.jsx("p",{className:"text-xs text-slate-500 mt-1",children:G.description})]}),s.jsxs("button",{onClick:()=>N(G),className:"bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-full shadow-sm transition-colors flex items-center space-x-1.5 shrink-0 self-start sm:self-auto",children:[s.jsx(sl,{className:"w-4 h-4 text-amber-300"}),s.jsx("span",{children:"一键快速建班"})]})]}),s.jsxs("div",{children:[s.jsxs("div",{className:"flex items-center justify-between mb-3",children:[s.jsxs("h3",{className:"text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center space-x-1.5",children:[s.jsx(Wm,{className:"w-4 h-4 text-indigo-600"}),s.jsx("span",{children:"单元与课次内容明细"})]}),s.jsxs("div",{className:"flex items-center space-x-2",children:[s.jsxs("button",{onClick:()=>{if(!isEditAuthorized){onRequireAuth&&onRequireAuth();return}re()},className:"px-3 py-1 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200/80 rounded-full text-xs font-bold transition-all flex items-center space-x-1.5 shadow-2xs",children:[s.jsx(rf,{className:"w-3.5 h-3.5 text-amber-600 fill-amber-500"}),s.jsx("span",{children:"批量统一编辑课次内容"})]}),s.jsxs("button",{onClick:()=>{if(!isEditAuthorized){onRequireAuth&&onRequireAuth();return}Ve()},className:"px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-full text-xs font-bold transition-colors flex items-center space-x-1",children:[s.jsx(aa,{className:"w-3.5 h-3.5"}),s.jsx("span",{children:"添加单元"})]})]})]}),s.jsx("div",{className:"flex space-x-1.5 overflow-x-auto pb-2 no-scrollbar border-b border-slate-100",children:G.units.map(h=>{const q=h.unitNumber===J;return s.jsxs("button",{onClick:()=>de(h.unitNumber),className:`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors flex items-center space-x-1.5 ${q?"bg-indigo-600 text-white shadow-xs":"bg-slate-100 text-slate-600 hover:bg-slate-200"}`,children:[s.jsxs("span",{children:["Unit ",h.unitNumber]}),s.jsxs("span",{className:"text-[10px] opacity-80",children:["(",h.lessons.length," 课)"]})]},h.unitNumber)})})]}),(()=>{const h=G.units.find(q=>q.unitNumber===J)||G.units[0];return h?s.jsxs("div",{className:"space-y-4",children:[s.jsxs("div",{className:"bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2",children:[s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsx("span",{className:"text-[11px] text-slate-400 uppercase font-bold",children:"单元名称与核心主题 (自定义编辑)"}),s.jsxs("div",{className:"flex items-center space-x-2",children:[s.jsxs("button",{onClick:()=>{if(!isEditAuthorized){onRequireAuth&&onRequireAuth();return}Et(h.unitNumber)},className:"px-2.5 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full text-xs font-bold flex items-center space-x-1 shadow-xs",children:[s.jsx(aa,{className:"w-3 h-3"}),s.jsx("span",{children:"添加课次"})]}),s.jsxs("button",{onClick:()=>{if(!isEditAuthorized){onRequireAuth&&onRequireAuth();return}He(h.unitNumber)},className:"px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-full text-xs font-bold flex items-center space-x-1",title:"删除此单元",children:[s.jsx(Tt,{className:"w-3 h-3"}),s.jsx("span",{children:"删除单元"})]})]})]}),s.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2",children:[s.jsx("input",{type:"text",value:h.title,onChange:q=>Se(h.unitNumber,q.target.value,h.theme||""),placeholder:"单元名称 (例: Unit 1: Hello World)",className:"px-2.5 py-1 text-xs border border-slate-200 rounded bg-white font-bold text-slate-900 focus:ring-2 focus:ring-indigo-500/20 outline-none"}),s.jsx("input",{type:"text",value:h.theme||"",onChange:q=>Se(h.unitNumber,h.title,q.target.value),placeholder:"核心主题 (例: 核心词汇与日常对话)",className:"px-2.5 py-1 text-xs border border-slate-200 rounded bg-white font-semibold text-indigo-700 focus:ring-2 focus:ring-indigo-500/20 outline-none"})]})]}),s.jsx("div",{className:"border border-slate-200 rounded-xl overflow-hidden",children:s.jsxs("table",{className:"w-full text-left text-xs",children:[s.jsx("thead",{className:"bg-slate-50 text-slate-400 font-bold uppercase tracking-wider border-b border-slate-200",children:s.jsxs("tr",{children:[s.jsx("th",{className:"py-2.5 px-3 text-[11px] w-24",children:"课次编号"}),s.jsx("th",{className:"py-2.5 px-3 text-[11px]",children:"课堂内容"}),s.jsx("th",{className:"py-2.5 px-3 text-[11px] w-20 text-center",children:"类型"}),s.jsx("th",{className:"py-2.5 px-3 text-[11px] w-24 text-right",children:"操作"})]})}),s.jsx("tbody",{className:"divide-y divide-slate-100",children:h.lessons.map(q=>{const ee=(O==null?void 0:O.unitNumber)===h.unitNumber&&(O==null?void 0:O.lessonInUnit)===q.lessonInUnit;return s.jsxs("tr",{className:"hover:bg-slate-50/80 transition-colors",children:[s.jsx("td",{className:"py-3 px-3 align-top font-mono font-bold",children:s.jsx("input",{type:"text",value:q.code,onChange:ue=>At(h.unitNumber,q.lessonInUnit,ue.target.value),className:"w-20 px-1.5 py-0.5 font-mono font-bold text-[11px] bg-indigo-50/80 hover:bg-white focus:bg-white border border-indigo-200 hover:border-indigo-400 focus:border-indigo-600 rounded text-indigo-800 outline-none transition-all shadow-2xs",title:"直接修改此课次的代号 (例如: U1L1, Review1等)"})}),s.jsx("td",{className:"py-3 px-3 align-top space-y-1",children:ee?s.jsxs("div",{className:"flex items-center space-x-2",children:[s.jsx("input",{type:"text",value:O.topic,onChange:ue=>Me({...O,topic:ue.target.value}),placeholder:"输入课堂内容...",className:"flex-1 px-2.5 py-1 text-xs border border-indigo-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-medium",autoFocus:!0}),s.jsx("button",{onClick:Ne,className:"px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[11px] rounded-full shadow-xs shrink-0",children:"保存"}),s.jsx("button",{onClick:()=>Me(null),className:"px-2.5 py-1 bg-slate-100 text-slate-600 font-bold text-[11px] rounded-full shrink-0",children:"取消"})]}):s.jsx("p",{className:"font-semibold text-slate-800 text-xs",children:q.topic})}),s.jsx("td",{className:"py-3 px-3 align-top text-center",children:q.isReview?s.jsx("span",{className:"text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200",children:"复习课"}):q.isTest?s.jsx("span",{className:"text-[10px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200",children:"测评课"}):s.jsx("span",{className:"text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full",children:"正课"})}),s.jsx("td",{className:"py-3 px-3 align-top text-right",children:!ee&&s.jsxs("div",{className:"flex items-center justify-end space-x-1",children:[s.jsx("button",{onClick:()=>{if(!isEditAuthorized){onRequireAuth&&onRequireAuth();return}Me({unitNumber:h.unitNumber,lessonInUnit:q.lessonInUnit,topic:q.topic,objective:q.objective||""})},className:"p-1 text-slate-400 hover:text-indigo-600 hover:bg-slate-100 rounded-md transition-colors",title:"修改课堂内容",children:s.jsx(sn,{className:"w-3.5 h-3.5"})}),s.jsx("button",{onClick:()=>{if(!isEditAuthorized){onRequireAuth&&onRequireAuth();return}L(h.unitNumber,q.code)},className:"p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors",title:"删除本课",children:s.jsx(Tt,{className:"w-3.5 h-3.5"})})]})})]},q.code)})})]})})]}):null})()]}):s.jsx("div",{className:"bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400",children:"请在左侧选择一个课程模板查看单元详情。"})})]}),B&&s.jsx("div",{className:"fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4",children:s.jsxs("div",{className:"bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4",children:[s.jsxs("div",{className:"flex items-center justify-between border-b border-slate-100 pb-3",children:[s.jsxs("h3",{className:"font-bold text-slate-900 text-base flex items-center space-x-2",children:[s.jsx(Nt,{className:"w-5 h-5 text-indigo-600"}),s.jsx("span",{children:ve?"新建课程模板配置":"修改课程模板与规则"})]}),s.jsx("button",{onClick:()=>F(null),className:"text-slate-400 hover:text-slate-600 p-1 rounded-full",children:s.jsx(zl,{className:"w-5 h-5"})})]}),s.jsxs("div",{className:"space-y-3 text-xs",children:[s.jsxs("div",{children:[s.jsx("label",{className:"font-bold text-slate-700 block mb-1",children:"模板名称"}),s.jsx("input",{type:"text",value:B.name,onChange:h=>F({...B,name:h.target.value}),placeholder:"例：Big Fun 1 (幼儿英语启蒙)",className:"w-full px-3 py-2 border border-slate-200 rounded-md bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"})]}),s.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[s.jsxs("div",{children:[s.jsx("label",{className:"font-bold text-slate-700 block mb-1",children:"所属系列 / 分类"}),s.jsx("input",{type:"text",value:B.category,onChange:h=>F({...B,category:h.target.value}),placeholder:"例：Big Fun 启蒙系列",className:"w-full px-3 py-2 border border-slate-200 rounded-md bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"})]}),s.jsxs("div",{children:[s.jsx("label",{className:"font-bold text-slate-700 block mb-1",children:"适合年龄段"}),s.jsx("input",{type:"text",value:B.targetAge,onChange:h=>F({...B,targetAge:h.target.value}),placeholder:"例：3-4 岁",className:"w-full px-3 py-2 border border-slate-200 rounded-md bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"})]})]}),s.jsxs("div",{className:"p-3 bg-indigo-50/40 rounded-xl border border-indigo-100 space-y-2",children:[s.jsxs("label",{className:"font-bold text-indigo-900 block flex items-center justify-between",children:[s.jsxs("span",{className:"flex items-center space-x-1",children:[s.jsx(Nt,{className:"w-3.5 h-3.5 text-indigo-600"}),s.jsx("span",{children:"关联教材 / 教材体系 (Textbook)"})]}),s.jsx("button",{type:"button",onClick:()=>X(!0),className:"text-[10px] text-amber-700 hover:text-amber-900 font-extrabold underline flex items-center space-x-1",children:s.jsx("span",{children:"⚙️ 管理/删除预设教材"})})]}),s.jsxs("select",{value:B.textbook&&T.includes(B.textbook)?B.textbook:B.textbook?"custom":"",onChange:h=>{const q=h.target.value;F(q==="custom"?{...B,textbook:B.textbook||"自定义教材"}:{...B,textbook:q})},className:"w-full px-3 py-2 border border-indigo-200 rounded-md bg-white font-bold text-slate-800 text-xs",children:[s.jsx("option",{value:"",children:"-- 请选择预设教材系列 --"}),T.map(h=>s.jsxs("option",{value:h,children:["📖 ",h]},h)),s.jsx("option",{value:"custom",children:"✏️ 自定义教材体系 (手动填写名称...)"})]}),(B.textbook==="custom"||B.textbook&&!T.includes(B.textbook))&&s.jsx("input",{type:"text",value:B.textbook==="custom"?"":B.textbook||"",onChange:h=>F({...B,textbook:h.target.value}),placeholder:"输入自定义教材全称 (例: 朗文英语 Starter / 剑桥少儿英语)",className:"w-full px-3 py-2 border border-indigo-300 rounded-md bg-white font-bold text-indigo-900 text-xs shadow-2xs"})]}),s.jsxs("div",{className:"grid grid-cols-3 gap-3",children:[s.jsxs("div",{children:[s.jsx("label",{className:"font-bold text-slate-700 block mb-1",children:"起始单元编号"}),s.jsxs("select",{value:B.startUnitNum??1,onChange:h=>F({...B,startUnitNum:parseInt(h.target.value)??1}),className:"w-full px-2.5 py-2 border border-slate-200 rounded-md bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-bold text-indigo-700 text-xs",children:[s.jsx("option",{value:1,children:"Unit 1 (默认)"}),s.jsx("option",{value:0,children:"Unit 0 (预备级)"})]})]}),s.jsxs("div",{children:[s.jsx("label",{className:"font-bold text-slate-700 block mb-1",children:"总单元数 (Units)"}),s.jsx("input",{type:"number",min:1,max:20,value:B.unitsCount,onChange:h=>F({...B,unitsCount:parseInt(h.target.value)||6}),className:"w-full px-3 py-2 border border-slate-200 rounded-md bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"})]}),s.jsxs("div",{children:[s.jsx("label",{className:"font-bold text-slate-700 block mb-1",children:"每单元正课数"}),s.jsx("input",{type:"number",min:1,max:12,value:B.lessonsPerUnit,onChange:h=>F({...B,lessonsPerUnit:parseInt(h.target.value)||4}),className:"w-full px-3 py-2 border border-slate-200 rounded-md bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"})]})]}),s.jsxs("div",{className:"grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100",children:[s.jsxs("label",{className:"flex items-center space-x-2 cursor-pointer",children:[s.jsx("input",{type:"checkbox",checked:B.hasReviewLesson,onChange:h=>F({...B,hasReviewLesson:h.target.checked}),className:"w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"}),s.jsx("span",{className:"font-bold text-slate-700",children:"含每单元 Review 复习课"})]}),s.jsxs("label",{className:"flex items-center space-x-2 cursor-pointer",children:[s.jsx("input",{type:"checkbox",checked:B.hasTestLesson,onChange:h=>F({...B,hasTestLesson:h.target.checked}),className:"w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"}),s.jsx("span",{className:"font-bold text-slate-700",children:"含每单元 Assessment 测评课"})]})]}),s.jsxs("div",{children:[s.jsx("label",{className:"font-bold text-slate-700 block mb-1",children:"课次编号前缀格式"}),s.jsx("input",{type:"text",value:((Fe=B.codeRule)==null?void 0:Fe.prefix)||"U",onChange:h=>F({...B,codeRule:{...B.codeRule,prefix:h.target.value}}),placeholder:"例：U (生成 U1L1) 或 Unit (生成 Unit 1 Lesson 1)",className:"w-full px-3 py-2 border border-slate-200 rounded-md bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"})]}),s.jsxs("div",{children:[s.jsx("label",{className:"font-bold text-slate-700 block mb-1",children:"课程特色与大纲说明"}),s.jsx("textarea",{rows:3,value:B.description,onChange:h=>F({...B,description:h.target.value}),className:"w-full px-3 py-2 border border-slate-200 rounded-md bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"})]})]}),s.jsxs("div",{className:"flex justify-end space-x-2 pt-2 border-t border-slate-100",children:[s.jsx("button",{onClick:()=>F(null),className:"px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-full",children:"取消"}),s.jsx("button",{onClick:M,className:"px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-full shadow-sm",children:"保存模板设置"})]})]})}),I&&s.jsx("div",{className:"fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4",children:s.jsxs("div",{className:"bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4",children:[s.jsxs("div",{className:"flex items-center space-x-3 text-rose-600",children:[s.jsx("div",{className:"w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center shrink-0",children:s.jsx(Tt,{className:"w-5 h-5 text-rose-600"})}),s.jsxs("div",{children:[s.jsx("h3",{className:"font-extrabold text-slate-900 text-base",children:"确认彻底删除此模板？"}),s.jsx("p",{className:"text-xs text-slate-500",children:"删除后无法恢复，但已生成的班级进度表不受影响。"})]})]}),s.jsxs("div",{className:"p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-xs space-y-1",children:[s.jsxs("div",{className:"flex justify-between",children:[s.jsx("span",{className:"text-slate-500",children:"模板名称："}),s.jsx("span",{className:"font-bold text-slate-900",children:I.name})]}),s.jsxs("div",{className:"flex justify-between",children:[s.jsx("span",{className:"text-slate-500",children:"所属分类："}),s.jsx("span",{className:"font-semibold text-indigo-600",children:I.category})]})]}),s.jsxs("div",{className:"flex justify-end space-x-2 pt-2",children:[s.jsx("button",{type:"button",onClick:()=>me(null),className:"px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-full transition-colors",children:"取消"}),s.jsx("button",{type:"button",onClick:()=>{var q;const h=r.filter(ee=>ee.id!==I.id);u(h),Y===I.id&&ae(((q=h[0])==null?void 0:q.id)||null),me(null)},className:"px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-full shadow-sm transition-all",children:"确认彻底删除"})]})]})}),pe&&G&&s.jsx("div",{className:"fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4",children:s.jsxs("div",{className:"bg-white rounded-2xl p-6 max-w-2xl w-full shadow-2xl border border-slate-200 space-y-5 max-h-[90vh] overflow-y-auto",children:[s.jsxs("div",{className:"flex items-center justify-between border-b border-slate-100 pb-3",children:[s.jsxs("div",{className:"flex items-center space-x-2.5",children:[s.jsx("div",{className:"w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0",children:s.jsx(rf,{className:"w-5 h-5 text-amber-600 fill-amber-500"})}),s.jsxs("div",{children:[s.jsxs("h3",{className:"font-extrabold text-slate-900 text-base",children:["批量统一编辑【",G.name,"】课次内容"]}),s.jsxs("p",{className:"text-xs text-slate-500",children:["设置每个单元各课次的通用课堂内容，一键一律同步覆盖到该级别的所有 ",G.units.length," 个单元中。"]})]})]}),s.jsx("button",{onClick:()=>ye(!1),className:"p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full",children:s.jsx(zl,{className:"w-4 h-4"})})]}),s.jsxs("div",{className:"bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 space-y-2.5",children:[s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsx("span",{className:"text-[11px] font-bold text-slate-500 uppercase tracking-wider block",children:"⚡ 快速预设模板 (一键套用或自定义创建/修改常用课次规律)"}),s.jsxs("div",{className:"flex items-center space-x-2",children:[s.jsxs("button",{type:"button",onClick:()=>K(!y),className:"text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center space-x-1",children:[s.jsx(aa,{className:"w-3.5 h-3.5"}),s.jsx("span",{children:"保存当前为新预设"})]}),s.jsxs("button",{type:"button",onClick:Vt,className:"text-[11px] font-medium text-slate-400 hover:text-slate-600 flex items-center space-x-0.5",title:"恢复系统默认预设",children:[s.jsx(Si,{className:"w-3 h-3"}),s.jsx("span",{children:"恢复默认"})]})]})]}),y&&s.jsxs("div",{className:"p-2.5 bg-indigo-50/80 rounded-xl border border-indigo-200 flex items-center space-x-2",children:[s.jsx("input",{type:"text",value:ce,onChange:h=>te(h.target.value),placeholder:"请输入新预设模板名称 (如: 高中英语 3课/单元)...",className:"flex-1 text-xs px-2.5 py-1.5 border border-indigo-200 rounded-lg bg-white outline-none font-bold text-slate-800 focus:ring-2 focus:ring-indigo-500/20",autoFocus:!0}),s.jsx("button",{type:"button",onClick:Mt,className:"px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold shadow-2xs transition-colors shrink-0",children:"保存预设"}),s.jsx("button",{type:"button",onClick:()=>K(!1),className:"px-2.5 py-1.5 bg-white text-slate-600 hover:bg-slate-100 rounded-lg text-xs font-medium border border-slate-200 shrink-0",children:"取消"})]}),s.jsx("div",{className:"flex flex-wrap gap-2",children:_e.map(h=>s.jsxs("div",{className:"group relative flex items-center bg-white hover:bg-indigo-50/70 border border-slate-200 hover:border-indigo-300 rounded-lg text-xs font-semibold transition-all shadow-2xs overflow-hidden",children:[s.jsx("button",{type:"button",onClick:()=>se([...h.topics]),className:"px-2.5 py-1.5 text-left font-bold text-indigo-700 hover:text-indigo-900 transition-colors",title:`点击将【${h.name}】的 ${h.topics.length} 课规律套用到下方`,children:h.name}),s.jsxs("div",{className:"flex items-center space-x-0.5 border-l border-slate-200/80 px-1 bg-slate-50/50 group-hover:bg-indigo-100/30",children:[s.jsx("button",{type:"button",onClick:q=>{q.stopPropagation(),C(h)},className:"p-1 text-slate-400 hover:text-indigo-600 hover:bg-indigo-100 rounded transition-colors",title:"编辑此预设内容与名称",children:s.jsx(sn,{className:"w-3 h-3"})}),s.jsx("button",{type:"button",onClick:q=>{q.stopPropagation(),ft(h.id)},className:"p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors",title:"删除此预设",children:s.jsx(Tt,{className:"w-3 h-3"})})]})]},h.id))})]}),s.jsxs("div",{className:"space-y-3",children:[s.jsxs("label",{className:"text-xs font-bold text-slate-700 block",children:["设置每个单元中各次课的课堂内容 (共 ",P.length," 课/单元):"]}),s.jsx("div",{className:"space-y-2.5 max-h-80 overflow-y-auto pr-1",children:P.map((h,q)=>s.jsxs("div",{className:"flex items-center space-x-3 bg-slate-50/50 p-2.5 rounded-xl border border-slate-200 focus-within:border-indigo-400 focus-within:bg-white transition-all",children:[s.jsxs("span",{className:"text-xs font-bold font-mono text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-100 whitespace-nowrap",children:["第 ",q+1," 课 (Lesson ",q+1,")"]}),s.jsx("input",{type:"text",value:h,onChange:ee=>{const ue=[...P];ue[q]=ee.target.value,se(ue)},placeholder:`请输入第 ${q+1} 课的统一课堂内容...`,className:"flex-1 text-xs text-slate-800 bg-transparent outline-none font-medium"})]},q))})]}),s.jsxs("div",{className:"flex items-center justify-between pt-3 border-t border-slate-100",children:[s.jsxs("p",{className:"text-[11px] text-slate-400",children:["点击应用后，该级别的全部 ",G.units.length," 个单元将统一更新此课堂内容规律。"]}),s.jsxs("div",{className:"flex items-center space-x-2",children:[s.jsx("button",{type:"button",onClick:()=>ye(!1),className:"px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-full transition-colors",children:"取消"}),s.jsxs("button",{type:"button",onClick:nt,className:"px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-full shadow-sm transition-all flex items-center space-x-1.5",children:[s.jsx(us,{className:"w-4 h-4"}),s.jsx("span",{children:"一键同步覆盖所有单元"})]})]})]})]})}),d&&s.jsx("div",{className:"fixed inset-0 z-60 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4",children:s.jsxs("div",{className:"bg-white rounded-2xl p-5 max-w-md w-full shadow-2xl border border-slate-200 space-y-4",children:[s.jsxs("div",{className:"flex items-center justify-between border-b border-slate-100 pb-3",children:[s.jsxs("div",{className:"flex items-center space-x-2",children:[s.jsx(mb,{className:"w-4 h-4 text-indigo-600"}),s.jsx("h4",{className:"font-extrabold text-slate-900 text-sm",children:"编辑预设模板内容与名称"})]}),s.jsx("button",{onClick:()=>C(null),className:"p-1 text-slate-400 hover:text-slate-600 rounded-full",children:s.jsx(zl,{className:"w-4 h-4"})})]}),s.jsxs("div",{className:"space-y-3",children:[s.jsxs("div",{children:[s.jsx("label",{className:"text-xs font-bold text-slate-700 block mb-1",children:"预设模板名称"}),s.jsx("input",{type:"text",value:d.name,onChange:h=>C({...d,name:h.target.value}),placeholder:"如: 少儿英语 4课/单元规律",className:"w-full text-xs px-3 py-2 border border-slate-200 rounded-lg outline-none font-bold text-slate-900 focus:ring-2 focus:ring-indigo-500/20"})]}),s.jsxs("div",{children:[s.jsxs("div",{className:"flex items-center justify-between mb-1",children:[s.jsx("label",{className:"text-xs font-bold text-slate-700",children:"各课次课堂内容规律"}),s.jsx("button",{type:"button",onClick:()=>C({...d,topics:[...d.topics,`第 ${d.topics.length+1} 课 课堂内容`]}),className:"text-[11px] font-bold text-indigo-600 hover:text-indigo-800",children:"+ 增加一课"})]}),s.jsx("div",{className:"space-y-2 max-h-56 overflow-y-auto pr-1",children:d.topics.map((h,q)=>s.jsxs("div",{className:"flex items-center space-x-2",children:[s.jsxs("span",{className:"text-[11px] font-mono font-bold text-slate-500 w-14 shrink-0",children:["第 ",q+1," 课:"]}),s.jsx("input",{type:"text",value:h,onChange:ee=>{const ue=[...d.topics];ue[q]=ee.target.value,C({...d,topics:ue})},className:"flex-1 text-xs px-2.5 py-1.5 border border-slate-200 rounded-lg outline-none font-medium text-slate-800 focus:border-indigo-400"}),d.topics.length>1&&s.jsx("button",{type:"button",onClick:()=>{const ee=d.topics.filter((ue,oe)=>oe!==q);C({...d,topics:ee})},className:"p-1 text-slate-400 hover:text-rose-600 rounded shrink-0",title:"删除此课次",children:s.jsx(Tt,{className:"w-3.5 h-3.5"})})]},q))})]})]}),s.jsxs("div",{className:"flex justify-end space-x-2 pt-3 border-t border-slate-100",children:[s.jsx("button",{type:"button",onClick:()=>C(null),className:"px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full text-xs font-bold transition-colors",children:"取消"}),s.jsx("button",{type:"button",onClick:()=>bt(d),className:"px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full text-xs font-bold shadow-2xs transition-colors",children:"保存修改"})]})]})}),b&&s.jsx("div",{className:"fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4",children:s.jsxs("div",{className:"bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4",children:[s.jsxs("div",{className:"flex items-center justify-between border-b border-slate-100 pb-3",children:[s.jsxs("div",{className:"flex items-center space-x-2",children:[s.jsx(Nt,{className:"w-5 h-5 text-amber-600"}),s.jsx("h3",{className:"font-extrabold text-slate-900 text-base",children:"📚 机构排课教材库管理"})]}),s.jsx("button",{onClick:()=>X(!1),className:"p-1 text-slate-400 hover:text-slate-600 rounded-full",children:s.jsx(zl,{className:"w-5 h-5"})})]}),s.jsxs("p",{className:"text-xs text-slate-600 leading-relaxed bg-amber-50/80 p-3 rounded-xl border border-amber-200/80",children:["💡 ",s.jsx("b",{children:"教材库说明"}),"：您在此处可以自主增删或修改预设教材。",s.jsx("b",{children:"默认的预设教材亦支持随意彻底删除"}),"。删除后该选项将不再出现在排课向导和模板库下拉框中。"]}),s.jsxs("div",{className:"flex items-center space-x-2",children:[s.jsx("input",{type:"text",value:S,onChange:h=>Z(h.target.value),onKeyDown:h=>{if(h.key==="Enter"&&(h.preventDefault(),S.trim())){const q=[...T,S.trim()];j==null||j(q),Z("")}},placeholder:"输入新教材名称 (例如: 剑桥少儿英语 Primary 1)...",className:"flex-1 text-xs px-3 py-2 border border-slate-200 rounded-xl outline-none font-bold text-slate-900 focus:ring-2 focus:ring-indigo-500/20"}),s.jsxs("button",{type:"button",onClick:()=>{if(S.trim()){const h=[...T,S.trim()];j==null||j(h),Z("")}},className:"px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold rounded-xl shadow-xs transition-colors shrink-0 flex items-center space-x-1",children:[s.jsx(aa,{className:"w-4 h-4"}),s.jsx("span",{children:"添加教材"})]})]}),s.jsxs("div",{className:"space-y-1.5 max-h-64 overflow-y-auto pr-1",children:[s.jsxs("div",{className:"flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider px-1",children:[s.jsxs("span",{children:["当前教材列表 (",T.length,")"]}),s.jsx("span",{children:"操作"})]}),T.map(h=>s.jsxs("div",{className:"flex items-center justify-between p-2.5 bg-slate-50 hover:bg-slate-100/80 rounded-xl border border-slate-200/70 transition-colors group",children:[s.jsxs("div",{className:"flex items-center space-x-2",children:[s.jsx(Nt,{className:"w-3.5 h-3.5 text-amber-600 shrink-0"}),s.jsx("span",{className:"font-extrabold text-xs text-slate-800",children:h})]}),s.jsxs("button",{type:"button",onClick:q=>{q.preventDefault(),q.stopPropagation();const ee=T.filter(ue=>ue.trim()!==h.trim());j==null||j(ee)},className:"text-xs font-bold text-rose-600 hover:text-rose-800 hover:bg-rose-50 px-2.5 py-1 rounded-lg transition-colors flex items-center space-x-1 border border-rose-200 shrink-0",title:`点击彻底删除预设教材 ${h}`,children:[s.jsx(Tt,{className:"w-3.5 h-3.5 text-rose-500"}),s.jsx("span",{children:"删除"})]})]},h)),T.length===0&&s.jsx("div",{className:"text-center py-6 text-xs text-slate-400 font-medium",children:"暂无教材预设，请在上方输入添加！"})]}),s.jsxs("div",{className:"flex justify-between items-center pt-3 border-t border-slate-100",children:[s.jsxs("button",{type:"button",onClick:()=>{j==null||j(yi),ie(null)},className:"text-xs font-bold text-slate-500 hover:text-slate-700 flex items-center space-x-1 hover:bg-slate-100 px-2 py-1 rounded-lg transition-colors",children:[s.jsx(Si,{className:"w-3.5 h-3.5"}),s.jsx("span",{children:"恢复系统初始预设"})]}),s.jsx("button",{type:"button",onClick:()=>X(!1),className:"px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-xs transition-colors",children:"完成"})]})]})})]})},zb=({holidays:r,onUpdateHolidays:T,isEditAuthorized:isEditAuthorized=!0,onRequireAuth:onRequireAuth})=>{const[j,u]=_.useState(!1),[N,D]=_.useState({name:"",startDate:"",endDate:"",note:""}),[Q,H]=_.useState(null),[R,b]=_.useState(null),X=()=>{var Z;if(!((Z=N.name)!=null&&Z.trim())||!N.startDate||!N.endDate){H("请完整填写节假日名称及起止日期");return}const S={id:`h_${Date.now()}`,name:N.name.trim(),startDate:N.startDate,endDate:N.endDate,note:N.note||""};T([...r,S]),D({name:"",startDate:"",endDate:"",note:""}),H(null),u(!1)};return s.jsxs("div",{className:"space-y-6 max-w-7xl mx-auto pb-12",children:[!isEditAuthorized&&s.jsxs("div",{className:"bg-amber-50 border border-amber-200/80 rounded-2xl p-4 flex items-center justify-between text-xs text-amber-900 shadow-xs",children:[s.jsxs("div",{className:"flex items-center space-x-2 font-bold",children:[s.jsx("span",{className:"text-base",children:"🔒"}),s.jsx("span",{children:"当前系统处于只读模式。修改、添加或删除节假日安排需解锁管理员权限。"})]}),s.jsx("button",{onClick:onRequireAuth,className:"px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-full transition-colors shrink-0",children:"解锁管理员权限"})]}),s.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs",children:[s.jsxs("div",{children:[s.jsxs("div",{className:"flex items-center space-x-2",children:[s.jsx("h1",{className:"text-xl font-bold text-slate-900 tracking-tight",children:"Beavers 节假日与校休日管理"}),s.jsxs("span",{className:"bg-rose-50 text-rose-700 text-xs px-2.5 py-0.5 rounded-full font-bold border border-rose-100",children:[r.length," 个停课安排"]})]}),s.jsx("p",{className:"text-xs text-slate-500 mt-1",children:"此处设置国家法定节假日、春节连休、暑期全校教研停课等。智能排课向导在计算教学进度表时会自动避开这些日期，将正课顺延至下一个有效上课日。"})]}),s.jsxs("button",{onClick:()=>{if(!isEditAuthorized){onRequireAuth&&onRequireAuth();return}u(!0)},className:"bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-full shadow-sm transition-colors flex items-center space-x-1.5 shrink-0",children:[s.jsx(aa,{className:"w-4 h-4"}),s.jsx("span",{children:"添加停课休假日"})]})]}),j&&s.jsxs("div",{className:"bg-amber-50/80 rounded-2xl p-5 border border-amber-200 shadow-sm space-y-3",children:[s.jsxs("h3",{className:"font-bold text-amber-900 text-sm flex items-center space-x-2",children:[s.jsx(rs,{className:"w-4 h-4 text-amber-700"}),s.jsx("span",{children:"新增停课/节假日安排"})]}),s.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs",children:[s.jsxs("div",{children:[s.jsx("label",{className:"block font-bold text-slate-700 mb-1",children:"节日/休课名称 *"}),s.jsx("input",{type:"text",value:N.name||"",onChange:S=>D({...N,name:S.target.value}),placeholder:"例：2026年中秋节",className:"w-full px-3 py-2 text-xs border border-slate-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20"})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block font-bold text-slate-700 mb-1",children:"休课开始日期 *"}),s.jsx("input",{type:"date",value:N.startDate||"",onChange:S=>D({...N,startDate:S.target.value}),className:"w-full px-3 py-2 text-xs border border-slate-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20"})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block font-bold text-slate-700 mb-1",children:"休课结束日期 *"}),s.jsx("input",{type:"date",value:N.endDate||"",onChange:S=>D({...N,endDate:S.target.value}),className:"w-full px-3 py-2 text-xs border border-slate-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20"})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block font-bold text-slate-700 mb-1",children:"备注说明"}),s.jsx("input",{type:"text",value:N.note||"",onChange:S=>D({...N,note:S.target.value}),placeholder:"例：全校停止授课，课程顺延",className:"w-full px-3 py-2 text-xs border border-slate-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20"})]})]}),s.jsxs("div",{className:"flex justify-end space-x-2 pt-2",children:[s.jsx("button",{onClick:()=>u(!1),className:"px-4 py-1.5 bg-white border border-slate-200 text-slate-700 font-bold text-xs rounded-full",children:"取消"}),s.jsx("button",{onClick:X,className:"px-5 py-1.5 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs rounded-full shadow-sm",children:"确定保存"})]})]}),s.jsx("div",{className:"bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden",children:s.jsxs("table",{className:"w-full text-left text-xs",children:[s.jsx("thead",{className:"bg-slate-50 text-slate-400 font-bold uppercase tracking-wider border-b border-slate-200",children:s.jsxs("tr",{children:[s.jsx("th",{className:"py-3 px-4 text-[11px]",children:"休课/节假日名称"}),s.jsx("th",{className:"py-3 px-4 text-[11px]",children:"开始日期"}),s.jsx("th",{className:"py-3 px-4 text-[11px]",children:"结束日期"}),s.jsx("th",{className:"py-3 px-4 text-[11px]",children:"停课说明与对排课影响"}),s.jsx("th",{className:"py-3 px-4 text-[11px] text-right",children:"操作"})]})}),s.jsx("tbody",{className:"divide-y divide-slate-100",children:r.length===0?s.jsx("tr",{children:s.jsx("td",{colSpan:5,className:"text-center py-10 text-slate-400",children:"暂无设置停课日，排课引擎将连续不中断推算日期。"})}):r.map(S=>s.jsxs("tr",{className:"hover:bg-slate-50 transition-colors",children:[s.jsxs("td",{className:"py-3 px-4 font-bold text-slate-900 flex items-center space-x-2",children:[s.jsx("span",{className:"w-2 h-2 rounded-full bg-rose-500"}),s.jsx("span",{children:S.name})]}),s.jsx("td",{className:"py-3 px-4 font-mono font-semibold text-rose-700",children:S.startDate}),s.jsx("td",{className:"py-3 px-4 font-mono font-semibold text-rose-700",children:S.endDate}),s.jsx("td",{className:"py-3 px-4 text-slate-600",children:S.note||"停课顺延"}),s.jsx("td",{className:"py-3 px-4 text-right",children:s.jsx("button",{onClick:()=>{if(!isEditAuthorized){onRequireAuth&&onRequireAuth();return}b(S)},className:"text-slate-400 hover:text-rose-600 p-1 rounded hover:bg-rose-50",title:"删除",children:s.jsx(Tt,{className:"w-4 h-4"})})})]},S.id))})]})}),R&&s.jsx("div",{className:"fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4",children:s.jsxs("div",{className:"bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4",children:[s.jsxs("div",{className:"flex items-center space-x-3 text-rose-600",children:[s.jsx("div",{className:"w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center shrink-0",children:s.jsx(Tt,{className:"w-5 h-5 text-rose-600"})}),s.jsxs("div",{children:[s.jsx("h3",{className:"font-extrabold text-slate-900 text-base",children:"删除休课日规则？"}),s.jsxs("p",{className:"text-xs text-slate-500",children:["删除【",R.name,"】后，后续生成的排课将不再避开此日期。"]})]})]}),s.jsxs("div",{className:"flex justify-end space-x-2 pt-2",children:[s.jsx("button",{type:"button",onClick:()=>b(null),className:"px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-full transition-colors",children:"取消"}),s.jsx("button",{type:"button",onClick:()=>{T(r.filter(S=>S.id!==R.id)),b(null)},className:"px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-full shadow-sm transition-all",children:"确认删除"})]})]})})]})},Db=({schedules:r,onSelectSchedule:T})=>{const[j,u]=_.useState(()=>new Date().getFullYear()),[N,D]=_.useState(()=>new Date().getMonth()),Q=()=>{N===0?(D(11),u(j-1)):D(N-1)},H=()=>{N===11?(D(0),u(j+1)):D(N+1)},R=_.useMemo(()=>{const S={};return r.forEach(Z=>{Z.lessons.forEach(V=>{S[V.date]||(S[V.date]=[]),S[V.date].push({schedule:Z,lesson:V})})}),S},[r]),b=_.useMemo(()=>{const S=new Date(j,N,1),Z=new Date(j,N+1,0),V=S.getDay(),ie=Z.getDate(),Y=[];for(let ae=0;ae<V;ae++)Y.push(null);for(let ae=1;ae<=ie;ae++){const J=`${j}-${String(N+1).padStart(2,"0")}-${String(ae).padStart(2,"0")}`;Y.push({dayNumber:ae,dateStr:J,isCurrentMonth:!0})}return Y},[j,N]),X=`${j}年 ${N+1}月`;return s.jsxs("div",{className:"space-y-6 max-w-7xl mx-auto pb-12",children:[s.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs",children:[s.jsxs("div",{children:[s.jsx("h1",{className:"text-xl font-bold text-slate-900 tracking-tight",children:"Beavers 机构排课全景日历"}),s.jsx("p",{className:"text-xs text-slate-500 mt-1",children:"聚合所有班级进度表中的每日上课明细，方便教务巡课、教室协调与全校教学看板。"})]}),s.jsxs("div",{className:"flex items-center space-x-3",children:[s.jsx("button",{onClick:Q,className:"p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full transition-colors",children:s.jsx(vf,{className:"w-4 h-4"})}),s.jsx("span",{className:"font-extrabold text-base text-slate-900 w-32 text-center",children:X}),s.jsx("button",{onClick:H,className:"p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full transition-colors",children:s.jsx(Fo,{className:"w-4 h-4"})})]})]}),s.jsxs("div",{className:"bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden",children:[s.jsxs("div",{className:"grid grid-cols-7 bg-slate-50 border-b border-slate-200 text-center py-2.5 text-xs font-bold text-slate-400 uppercase tracking-wider",children:[s.jsx("div",{children:"周日"}),s.jsx("div",{children:"周一"}),s.jsx("div",{children:"周二"}),s.jsx("div",{children:"周三"}),s.jsx("div",{children:"周四"}),s.jsx("div",{children:"周五"}),s.jsx("div",{children:"周六"})]}),s.jsx("div",{className:"grid grid-cols-7 divide-x divide-y divide-slate-200 text-xs bg-slate-50",children:b.map((S,Z)=>{if(!S)return s.jsx("div",{className:"bg-slate-50/50 min-h-[110px]"},`empty_${Z}`);const V=R[S.dateStr]||[];return s.jsxs("div",{className:"bg-white p-2 min-h-[110px] flex flex-col justify-between hover:bg-slate-50 transition-colors",children:[s.jsxs("div",{className:"flex items-center justify-between mb-1",children:[s.jsx("span",{className:"font-bold text-slate-800 text-xs",children:S.dayNumber}),V.length>0&&s.jsxs("span",{className:"text-[10px] font-bold text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded-full border border-indigo-100",children:[V.length," 节课"]})]}),s.jsx("div",{className:"space-y-1 flex-1 overflow-y-auto max-h-[85px] no-scrollbar",children:V.map(({schedule:ie,lesson:Y})=>s.jsxs("div",{style:examLessonStyle(Y),onClick:()=>T(ie),className:"p-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 cursor-pointer text-[10px] space-y-0.5 transition-colors",title:`${ie.className} - ${Y.lessonCode}: ${Y.topic}`,children:[s.jsxs("div",{className:"flex items-center justify-between font-bold text-indigo-950 truncate",children:[s.jsx("span",{className:"truncate",children:ie.className.split("-")[1]||ie.className}),s.jsx("span",{className:"bg-indigo-600 text-white font-mono px-1 rounded text-[9px] shrink-0 ml-1",children:Y.lessonCode})]}),s.jsxs("div",{className:"text-slate-600 truncate flex items-center justify-between",children:[s.jsx("span",{children:Y.teacher.split(" ")[0]}),s.jsx("span",{className:"text-slate-400",children:Y.timeSlot.split("-")[0]})]})]},`${ie.id}_${Y.id}`))})]},S.dateStr)})})]})]})},Ub=({teachers:r,schedules:T,onUpdateTeachers:j,onSelectSchedule:u,isEditAuthorized:isEditAuthorized=!0,onRequireAuth:onRequireAuth})=>{const[N,D]=_.useState(!1),[Q,H]=_.useState(""),[R,b]=_.useState("少儿英语讲师"),[X,S]=_.useState(""),[Z,V]=_.useState(null),[editingTeacher,setEditingTeacher]=_.useState(null),ie=()=>{if(!Q.trim())return;if(editingTeacher){const Y=Q.trim(),ae=R.trim(),J=X.trim();j(r.map(de=>de.id===editingTeacher.id?{...de,name:Y,title:ae,phone:J}:de));setEditingTeacher(null);H("");b("少儿英语讲师");S("");D(!1)}else{const Y={id:`t_${Date.now()}`,name:Q.trim(),title:R.trim(),phone:X.trim(),color:"#0d9488"};j([...r,Y]);H("");b("少儿英语讲师");S("");D(!1)}};return s.jsxs("div",{className:"space-y-6 max-w-7xl mx-auto pb-12",children:[!isEditAuthorized&&s.jsxs("div",{className:"bg-amber-50 border border-amber-200/80 rounded-2xl p-4 flex items-center justify-between text-xs text-amber-900 shadow-xs",children:[s.jsxs("div",{className:"flex items-center space-x-2 font-bold",children:[s.jsx("span",{className:"text-base",children:"🔒"}),s.jsx("span",{children:"当前系统处于只读模式。添加、修改资料或删除授课教师需解锁管理员权限。"})]}),s.jsx("button",{onClick:onRequireAuth,className:"px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-full transition-colors shrink-0",children:"解锁管理员权限"})]}),s.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs",children:[s.jsxs("div",{children:[s.jsx("h1",{className:"text-xl font-bold text-slate-900 tracking-tight",children:"Beavers 授课教师排课协同"}),s.jsx("p",{className:"text-xs text-slate-500 mt-1",children:"查看每位教师名下的在培班级数量、周排课量与讲授级别分布。"})]}),s.jsxs("button",{onClick:()=>{if(!isEditAuthorized){onRequireAuth&&onRequireAuth();return}setEditingTeacher(null);H("");b("少儿英语讲师");S("");D(!0)},className:"bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-full shadow-sm transition-colors flex items-center space-x-1.5 shrink-0",children:[s.jsx(aa,{className:"w-4 h-4"}),s.jsx("span",{children:"添加新教师"})]})]}),N&&s.jsxs("div",{className:"bg-indigo-50/80 rounded-2xl p-5 border border-indigo-100 shadow-xs space-y-3",children:[s.jsx("h3",{className:"font-bold text-indigo-950 text-sm",children:editingTeacher?"编辑授课教师资料":"新增授课教师信息"}),s.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs",children:[s.jsx("input",{type:"text",value:Q,onChange:Y=>H(Y.target.value),placeholder:"教师姓名 (例：Teacher Lily / 王老师)",className:"px-3 py-2 border border-slate-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"}),s.jsx("input",{type:"text",value:R,onChange:Y=>b(Y.target.value),placeholder:"职称/头衔 (例：幼小衔接主管)",className:"px-3 py-2 border border-slate-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"}),s.jsx("input",{type:"text",value:X,onChange:Y=>S(Y.target.value),placeholder:"联系电话 (可选)",className:"px-3 py-2 border border-slate-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"})]}),s.jsxs("div",{className:"flex justify-end space-x-2",children:[s.jsx("button",{onClick:()=>D(!1),className:"px-4 py-1.5 bg-white border border-slate-200 text-slate-700 font-bold text-xs rounded-full",children:"取消"}),s.jsx("button",{onClick:ie,className:"px-5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-full shadow-sm",children:editingTeacher?"更新教师资料":"保存教师"})]})]}),s.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5",children:r.map(Y=>{const ae=T.filter(J=>J.teacher===Y.name);return ae.reduce((J,de)=>J+(de.frequency==="2x_week"?2:1),0),s.jsxs("div",{className:"bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:border-indigo-300 transition-all space-y-4",children:[s.jsxs("div",{className:"flex items-start justify-between",children:[s.jsxs("div",{className:"flex items-center space-x-3",children:[s.jsx("div",{className:"w-10 h-10 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center font-extrabold text-sm border border-indigo-100",children:Y.name.charAt(0)}),s.jsxs("div",{children:[s.jsx("h3",{className:"font-extrabold text-base text-slate-900",children:Y.name}),s.jsx("p",{className:"text-xs text-slate-500",children:Y.title})]})]}),s.jsxs("div",{className:"flex items-center space-x-1.5",children:[s.jsxs("span",{className:"text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-100",children:[ae.length," 个带班"]}),s.jsx("button",{onClick:()=>{if(!isEditAuthorized){onRequireAuth&&onRequireAuth();return}setEditingTeacher(Y);H(Y.name||"");b(Y.title||"");S(Y.phone||"");D(!0)},className:"p-1 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors",title:"编辑教师资料",children:s.jsx("svg",{className:"w-4 h-4",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:"2",children:s.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"})})}),s.jsx("button",{onClick:()=>{if(!isEditAuthorized){onRequireAuth&&onRequireAuth();return}V(Y)},className:"p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors",title:"删除教师",children:s.jsx(Tt,{className:"w-4 h-4"})})]})]}),s.jsxs("div",{className:"space-y-2 pt-1 border-t border-slate-100",children:[s.jsx("span",{className:"text-xs font-bold text-slate-700 block",children:"所带班级与进度:"}),ae.length===0?s.jsx("p",{className:"text-xs text-slate-400 italic py-2",children:"暂未分配班级"}):ae.map(J=>s.jsxs("div",{onClick:()=>u(J),className:"p-2 bg-slate-50 hover:bg-indigo-50/60 rounded-xl border border-slate-200/80 cursor-pointer transition-colors text-xs flex items-center justify-between",children:[s.jsxs("div",{children:[s.jsx("span",{className:"font-bold text-slate-800 block",children:J.className}),s.jsx("span",{className:"text-[10px] text-slate-500",children:J.levelName})]}),s.jsx("span",{className:"text-indigo-600 font-mono font-bold text-[11px]",children:J.frequency==="1x_week"?"周单日":"周双日"})]},J.id))]})]},Y.id)})}),Z&&s.jsx("div",{className:"fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4",children:s.jsxs("div",{className:"bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4",children:[s.jsxs("div",{className:"flex items-center space-x-3 text-rose-600",children:[s.jsx("div",{className:"w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center shrink-0",children:s.jsx(Tt,{className:"w-5 h-5 text-rose-600"})}),s.jsxs("div",{children:[s.jsx("h3",{className:"font-extrabold text-slate-900 text-base",children:"确认删除授课教师？"}),s.jsxs("p",{className:"text-xs text-slate-500",children:["将删除教师【",Z.name,"】的信息，但已有班级进度表保留。"]})]})]}),s.jsxs("div",{className:"flex justify-end space-x-2 pt-2",children:[s.jsx("button",{type:"button",onClick:()=>V(null),className:"px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-full transition-colors",children:"取消"}),s.jsx("button",{type:"button",onClick:()=>{j(r.filter(Y=>Y.id!==Z.id)),V(null)},className:"px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-full shadow-sm transition-all",children:"确认删除"})]})]})})]})},Ob=({schedule:r,onClose:T})=>{const j=()=>{window.print()};return s.jsx("div",{className:"fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto",children:s.jsxs("div",{className:"bg-white rounded-2xl max-w-4xl w-full shadow-2xl border border-slate-200 overflow-hidden my-8",children:[s.jsxs("div",{className:"bg-slate-900 text-white p-4 flex items-center justify-between print:hidden",children:[s.jsxs("div",{className:"flex items-center space-x-2",children:[s.jsx(ji,{className:"w-5 h-5 text-indigo-400"}),s.jsx("span",{className:"font-bold text-sm",children:"Beavers Education 课程进度表 - 打印/导出视图"})]}),s.jsxs("div",{className:"flex items-center space-x-3",children:[s.jsxs("button",{onClick:j,className:"px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-full shadow-sm flex items-center space-x-1.5 transition-colors",children:[s.jsx(ji,{className:"w-4 h-4"}),s.jsx("span",{children:"立即打印 / 另存为 PDF"})]}),s.jsx("button",{onClick:T,className:"text-slate-400 hover:text-white p-1 rounded-full",children:s.jsx(zl,{className:"w-5 h-5"})})]})]}),s.jsxs("div",{className:"p-8 space-y-6 text-slate-900 bg-white min-h-[600px] print:p-0",children:[s.jsxs("div",{className:"border-b-2 border-indigo-600 pb-4 flex items-center justify-between",children:[s.jsxs("div",{children:[s.jsxs("div",{className:"flex items-center space-x-2",children:[s.jsx("span",{className:"font-black text-2xl tracking-wider text-indigo-900",children:"Beavers Education"}),s.jsx("span",{className:"bg-indigo-50 text-indigo-700 border border-indigo-100 text-xs px-2 py-0.5 font-bold rounded-full",children:"比伯斯教育"})]}),s.jsxs("h2",{className:"text-xl font-bold mt-1 text-slate-800",children:["【",r.className,"】 课程进度与教学排课表"]})]}),s.jsxs("div",{className:"text-right text-xs text-slate-500 space-y-0.5",children:[s.jsxs("p",{children:["打印日期: ",new Date().toLocaleDateString("zh-CN")]}),s.jsx("p",{children:"编制机构: Beavers Education 教务处"})]})]}),s.jsxs("div",{className:"grid grid-cols-4 gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs font-semibold",children:[s.jsxs("div",{children:[s.jsx("span",{className:"text-slate-500 block",children:"课程级别:"}),s.jsx("span",{className:"text-indigo-700 font-bold",children:r.levelName})]}),s.jsxs("div",{children:[s.jsx("span",{className:"text-slate-500 block",children:"授课老师:"}),s.jsx("span",{className:"text-slate-900",children:r.teacher})]}),s.jsxs("div",{children:[s.jsx("span",{className:"text-slate-500 block",children:"上课时间:"}),s.jsx("span",{className:"text-slate-900",children:r.slots.map(u=>`${al[u.dayOfWeek]} ${u.startTime}-${u.endTime}`).join(" / ")})]}),s.jsxs("div",{children:[s.jsx("span",{className:"text-slate-500 block",children:"开课周期与总课次:"}),s.jsxs("span",{className:"text-slate-900",children:[r.startDate," 至 ",r.endDate," (",r.totalLessons,"课)"]})]})]}),s.jsx("div",{className:"border border-slate-200 rounded-2xl overflow-hidden",children:s.jsxs("table",{className:"w-full text-left text-xs divide-y divide-slate-200",children:[s.jsx("thead",{className:"bg-slate-50 font-bold text-slate-400 uppercase tracking-wider",children:s.jsxs("tr",{children:[s.jsx("th",{className:"p-2.5 text-center w-10 text-[11px]",children:"课次"}),s.jsx("th",{className:"p-2.5 w-24 text-[11px]",children:"上课日期"}),s.jsx("th",{className:"p-2.5 w-12 text-[11px]",children:"星期"}),s.jsx("th",{className:"p-2.5 w-20 text-[11px]",children:"时间段"}),s.jsx("th",{className:"p-2.5 w-20 text-[11px]",children:"编号"}),s.jsx("th",{className:"p-2.5 text-[11px]",children:"教学大纲与讲授内容"}),s.jsx("th",{className:"p-2.5 w-16 text-[11px]",children:"状态"})]})}),s.jsx("tbody",{className:"divide-y divide-slate-100",children:r.lessons.map(u=>s.jsxs("tr",{style:examLessonStyle(u),className:"even:bg-slate-50/50",children:[s.jsx("td",{className:"p-2 text-center font-mono text-slate-500",children:u.lessonIndex}),s.jsx("td",{className:"p-2 font-bold text-slate-800",children:u.date}),s.jsx("td",{className:"p-2 text-slate-600",children:u.dayOfWeekStr}),s.jsx("td",{className:"p-2 text-slate-500 text-[11px]",children:u.timeSlot}),s.jsx("td",{className:"p-2 font-mono font-bold text-indigo-700",children:u.lessonCode}),s.jsx("td",{className:"p-2 text-slate-800",children:u.topic}),s.jsx("td",{className:"p-2",children:s.jsx("span",{className:"text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-slate-200",children:u.status==="completed"?"已上":"未上"})})]},u.id))})]})}),s.jsxs("div",{className:"pt-6 border-t border-slate-200 grid grid-cols-3 text-xs text-slate-600",children:[s.jsx("div",{children:"教务审批: _____________"}),s.jsx("div",{children:"授课教师确认: _____________"}),s.jsx("div",{children:"班主任接洽: _____________"})]})]})]})})},kb=({isOpen:r,onClose:T,onSuccess:j})=>{const[u,N]=_.useState(""),[D,Q]=_.useState("");if(!r)return null;const H=R=>{R.preventDefault(),u.trim().toUpperCase()==="BEAVERS"?(Q(""),N(""),j()):Q("验证码不正确，请重新输入！")};return s.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn",children:s.jsxs("div",{className:"bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-100",children:[s.jsxs("div",{className:"bg-slate-900 text-white p-6 relative",children:[s.jsx("button",{onClick:T,className:"absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition-colors",children:s.jsx(zl,{className:"w-5 h-5"})}),s.jsxs("div",{className:"flex items-center space-x-3",children:[s.jsx("div",{className:"w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-400 shrink-0",children:s.jsx(Sf,{className:"w-5 h-5"})}),s.jsxs("div",{children:[s.jsx("h3",{className:"font-extrabold text-lg text-white",children:"编辑权限身份验证"}),s.jsx("p",{className:"text-xs text-slate-300 mt-0.5",children:"当前系统处于【只读保护模式】"})]})]})]}),s.jsxs("form",{onSubmit:H,className:"p-6 space-y-4",children:[s.jsxs("div",{className:"bg-amber-50 border border-amber-200/80 rounded-xl p-3.5 flex items-start space-x-3 text-amber-900 text-xs",children:[s.jsx(xb,{className:"w-5 h-5 text-amber-600 shrink-0 mt-0.5"}),s.jsxs("div",{children:[s.jsx("p",{className:"font-bold",children:"只读防护说明："}),s.jsx("p",{className:"text-amber-800 mt-0.5 leading-relaxed",children:"为防止共享链接访问者误删或修改课表，执行新增、修改或删除操作需要输入管理员编辑验证码。"})]})]}),s.jsxs("div",{children:[s.jsxs("label",{className:"block text-xs font-bold text-slate-700 mb-1.5 flex items-center space-x-1",children:[s.jsx(Vm,{className:"w-3.5 h-3.5 text-indigo-600"}),s.jsx("span",{children:"请输入编辑验证码"})]}),s.jsx("input",{type:"text",value:u,onChange:R=>{N(R.target.value),D&&Q("")},placeholder:"请输入编辑验证码",autoFocus:!0,className:"w-full px-4 py-3 text-base tracking-widest font-mono font-bold uppercase text-slate-900 bg-slate-50 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-indigo-600 focus:bg-white transition-all shadow-inner"})]}),D&&s.jsxs("div",{className:"flex items-center space-x-1.5 text-rose-600 text-xs font-bold bg-rose-50 border border-rose-200 p-2.5 rounded-lg animate-bounce",children:[s.jsx(yf,{className:"w-4 h-4 shrink-0"}),s.jsx("span",{children:D})]}),s.jsxs("div",{className:"flex items-center justify-end space-x-3 pt-2",children:[s.jsx("button",{type:"button",onClick:T,className:"px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors",children:"保持只读"}),s.jsxs("button",{type:"submit",className:"px-5 py-2.5 text-xs font-extrabold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-xl shadow-md shadow-indigo-200 transition-all flex items-center space-x-1.5",children:[s.jsx(us,{className:"w-4 h-4"}),s.jsx("span",{children:"验证并解锁编辑"})]})]})]})]})})},Po="beavers_education_data.json";async function wf(r,T){var H;const j=r.trim();if(!j)throw new Error("Gist ID 不能为空");const u={Accept:"application/vnd.github.v3+json"};T&&T.trim()&&(u.Authorization=`token ${T.trim()}`);const N=await fetch(`https://api.github.com/gists/${j}`,{headers:u,cache:"no-store"});if(!N.ok)throw N.status===404?new Error(`未找到 Gist (${j})，请检查 Gist ID 是否正确或设为 Public`):new Error(`读取 Gist 失败 (HTTP ${N.status}): ${N.statusText}`);const D=await N.json(),Q=((H=D.files)==null?void 0:H[Po])||Object.values(D.files||{})[0];if(!Q||!Q.content)throw new Error("Gist 中未检测到有效的数据文件");try{return JSON.parse(Q.content)}catch{throw new Error("解析 Gist 中的 JSON 数据失败，内容可能损坏或格式不正确")}}async function _f(r,T,j){const u=r.trim(),N=T.trim();if(!u)throw new Error("保存失败：未配置 Gist ID");if(!N)throw new Error("保存失败：缺少 GitHub Token (需要具备 gist 权限)");const D=await fetch(`https://api.github.com/gists/${u}`,{method:"PATCH",headers:{Accept:"application/vnd.github.v3+json",Authorization:`token ${N}`,"Content-Type":"application/json"},body:JSON.stringify({description:"比伯斯教育 (Beavers Education) 课程进度排课云端数据库",files:{[Po]:{content:JSON.stringify(j,null,2)}}})});if(!D.ok)throw D.status===401||D.status===403?new Error("GitHub Token 验证失败，请检查 Token 权限或有效性"):new Error(`写入 Gist 失败 (HTTP ${D.status}): ${D.statusText}`)}async function Lb(r,T){const j=r.trim();if(!j)throw new Error("创建云数据库失败：请填写 GitHub Personal Access Token");const u=await fetch("https://api.github.com/gists",{method:"POST",headers:{Accept:"application/vnd.github.v3+json",Authorization:`token ${j}`,"Content-Type":"application/json"},body:JSON.stringify({description:"比伯斯教育 (Beavers Education) 课程进度排课云端数据库",public:!0,files:{[Po]:{content:JSON.stringify(T,null,2)}}})});if(!u.ok)throw new Error(`创建 Gist 失败 (HTTP ${u.status})，请检查 Token 权限`);const N=await u.json();if(!N.id)throw new Error("创建 Gist 成功但未返回 Gist ID");return N.id}function df(){try{return new URLSearchParams(window.location.search).get("gist")}catch{return null}}function ff(r){const T=r.trim(),j=new URL(window.location.href);return j.searchParams.set("gist",T),j.toString()}const Rb=({isOpen:r,onClose:T,gistId:j,githubToken:u,autoSync:N,onSaveConfig:D,getPayloadToSave:Q,onApplyLoadedData:H,lastSyncTime:R,isEditAuthorized:b,onRequestAuth:X})=>{const[S,Z]=_.useState(j),[V,ie]=_.useState(u),[Y,ae]=_.useState(N),[J,de]=_.useState(!1),[B,F]=_.useState(null),[ve,xe]=_.useState(!1);if(!r)return null;const I=()=>{D(S.trim(),V.trim(),Y),F({type:"success",text:"Gist 配置已在本地浏览器保存！"})},me=async()=>{const P=S.trim()||j.trim();if(!P){F({type:"error",text:"请先填写需要拉取的 Gist ID"});return}de(!0),F({type:"info",text:"正在从云端 GitHub Gist 读取最新排课数据..."});try{const se=await wf(P,V.trim());H(se),D(P,V.trim(),Y),F({type:"success",text:`成功从云端 Gist 载入数据！数据生成时间: ${se.updatedAt||"未知"}`})}catch(se){F({type:"error",text:se.message||"从 Gist 读取数据失败"})}finally{de(!1)}},O=()=>{X(async()=>{const P=S.trim()||j.trim(),se=V.trim()||u.trim();if(!P){F({type:"error",text:"请先填写 Gist ID 或点击“自动创建全新 Gist”"});return}if(!se){F({type:"error",text:"保存到云端需要填写 GitHub Token (需带 gist 权限)"});return}de(!0),F({type:"info",text:"正在保存当前排课数据至云端 Gist..."});try{const _e=Q();await _f(P,se,_e),D(P,se,Y),F({type:"success",text:"排课数据已成功保存同步到 GitHub Gist！"})}catch(_e){F({type:"error",text:_e.message||"推送保存至 Gist 失败"})}finally{de(!1)}})},Me=()=>{X(async()=>{const P=V.trim()||u.trim();if(!P){F({type:"error",text:"自动创建云数据库需要 GitHub Personal Access Token"});return}de(!0),F({type:"info",text:"正在调用 GitHub API 自动为您创建 Gist 云数据库..."});try{const se=Q(),_e=await Lb(P,se);Z(_e),D(_e,P,Y),F({type:"success",text:`🎉 全新 Gist 云数据库已成功创建！Gist ID: ${_e}`})}catch(se){F({type:"error",text:se.message||"创建全新 Gist 失败"})}finally{de(!1)}})},pe=()=>{const P=S.trim()||j.trim();if(!P){F({type:"error",text:"复制失败：请先配置并保存 Gist ID"});return}const se=ff(P);navigator.clipboard.writeText(se),xe(!0),setTimeout(()=>xe(!1),2500)},ye=S||j?ff(S||j):"";return s.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn",children:s.jsxs("div",{className:"bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-100 max-h-[90vh] flex flex-col",children:[s.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 relative shrink-0",children:[s.jsx("button",{onClick:T,className:"absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors",children:s.jsx(zl,{className:"w-5 h-5"})}),s.jsxs("div",{className:"flex items-center space-x-3",children:[s.jsx("div",{className:"w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-400 shrink-0 shadow-inner",children:s.jsx(jf,{className:"w-6 h-6"})}),s.jsxs("div",{children:[s.jsxs("div",{className:"flex items-center space-x-2",children:[s.jsx("h3",{className:"font-extrabold text-xl text-white",children:"GitHub Gist 云端数据同步"}),s.jsx("span",{className:"bg-indigo-500/30 text-indigo-200 text-[10px] font-mono px-2 py-0.5 rounded-md border border-indigo-400/30",children:"静态部署网络存储"})]}),s.jsx("p",{className:"text-xs text-slate-300 mt-1",children:"无需后端服务器即可将排课数据云端化，让所有人打开 GitHub 链接即可同步查看。"})]})]})]}),s.jsxs("div",{className:"p-6 overflow-y-auto space-y-6",children:[B&&s.jsxs("div",{className:`p-3.5 rounded-xl border flex items-start space-x-2.5 text-xs font-bold animate-fadeIn ${B.type==="success"?"bg-emerald-50 border-emerald-200 text-emerald-900":B.type==="error"?"bg-rose-50 border-rose-200 text-rose-900":"bg-indigo-50 border-indigo-200 text-indigo-900"}`,children:[B.type==="success"?s.jsx(Ko,{className:"w-4 h-4 text-emerald-600 shrink-0 mt-0.5"}):B.type==="error"?s.jsx(yf,{className:"w-4 h-4 text-rose-600 shrink-0 mt-0.5"}):s.jsx(Ni,{className:"w-4 h-4 text-indigo-600 shrink-0 mt-0.5 animate-spin"}),s.jsx("span",{className:"leading-relaxed break-all",children:B.text})]}),ye&&s.jsxs("div",{className:"bg-indigo-50/80 border border-indigo-200/90 rounded-xl p-4 space-y-2",children:[s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsxs("div",{className:"flex items-center space-x-2 text-indigo-950 font-extrabold text-xs",children:[s.jsx(db,{className:"w-4 h-4 text-indigo-600"}),s.jsx("span",{children:"专属在线共享链接 (所有人打开直接载入云数据)"})]}),s.jsxs("button",{type:"button",onClick:pe,className:"text-xs font-bold text-indigo-700 hover:text-indigo-900 bg-white hover:bg-indigo-100 border border-indigo-200 px-3 py-1 rounded-lg transition-colors flex items-center space-x-1",children:[ve?s.jsx(Ko,{className:"w-3.5 h-3.5 text-emerald-600"}):s.jsx(wi,{className:"w-3.5 h-3.5"}),s.jsx("span",{children:ve?"已复制共享链接":"复制共享链接"})]})]}),s.jsx("div",{className:"bg-white border border-indigo-100 rounded-lg p-2.5 font-mono text-[11px] text-slate-700 truncate selection:bg-indigo-100",children:ye}),s.jsx("p",{className:"text-[11px] text-indigo-700/90 leading-tight",children:"💡 复制发送给其他人，对方在 GitHub Pages 或任何浏览器打开均可读取您存放在 Gist 中的最新课表数据。"})]}),s.jsxs("div",{className:"space-y-4",children:[s.jsxs("h4",{className:"font-extrabold text-xs text-slate-900 uppercase tracking-wider flex items-center space-x-1.5",children:[s.jsx(Km,{className:"w-4 h-4 text-slate-500"}),s.jsx("span",{children:"Gist 云端密钥与配置"})]}),s.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[s.jsxs("div",{children:[s.jsxs("label",{className:"block text-xs font-bold text-slate-700 mb-1",children:["1. Gist ID ",s.jsx("span",{className:"text-slate-400 font-normal",children:"(用于公开读取与存取)"})]}),s.jsx("input",{type:"text",value:S,onChange:P=>Z(P.target.value),placeholder:"例如: 8a4f9b2c...",className:"w-full px-3 py-2 text-xs font-mono border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:border-indigo-600"})]}),s.jsxs("div",{children:[s.jsxs("label",{className:"block text-xs font-bold text-slate-700 mb-1",children:["2. GitHub Access Token ",s.jsx("span",{className:"text-slate-400 font-normal",children:"(保存修改时需要)"})]}),s.jsx("input",{type:"password",value:V,onChange:P=>ie(P.target.value),placeholder:"例如: ghp_xxxx (需要 gist 权限)",className:"w-full px-3 py-2 text-xs font-mono border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:border-indigo-600"})]})]}),s.jsxs("div",{className:"flex items-center justify-between bg-slate-50 border border-slate-200/80 rounded-xl p-3",children:[s.jsxs("div",{className:"flex items-center space-x-2",children:[s.jsx("input",{type:"checkbox",id:"autoSyncCheck",checked:Y,onChange:P=>ae(P.target.checked),className:"w-4 h-4 text-indigo-600 rounded-md focus:ring-indigo-500 border-slate-300"}),s.jsx("label",{htmlFor:"autoSyncCheck",className:"text-xs font-bold text-slate-800 cursor-pointer",children:"修改课表时自动推送到云端 Gist (需已配置 Token)"})]}),s.jsx("button",{type:"button",onClick:I,className:"text-xs font-bold text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 px-3 py-1 rounded-lg transition-colors",children:"保存本地配置"})]})]}),s.jsxs("div",{className:"space-y-3 pt-2 border-t border-slate-100",children:[s.jsx("h4",{className:"font-extrabold text-xs text-slate-900 uppercase tracking-wider",children:"云端同步数据操作"}),s.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[s.jsxs("button",{type:"button",onClick:me,disabled:J,className:"flex flex-col items-center justify-center p-3.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-slate-800 font-bold text-xs transition-all hover:border-slate-300 disabled:opacity-50 group",children:[s.jsx(Om,{className:"w-5 h-5 text-indigo-600 mb-1 group-hover:scale-110 transition-transform"}),s.jsx("span",{children:"从云端 Gist 拉取数据"}),s.jsx("span",{className:"text-[10px] text-slate-500 font-normal mt-0.5",children:"覆盖本地展示最新课表"})]}),s.jsxs("button",{type:"button",onClick:O,disabled:J,className:"flex flex-col items-center justify-center p-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs transition-all shadow-md shadow-indigo-200 disabled:opacity-50 group",children:[s.jsx(Lm,{className:"w-5 h-5 text-amber-300 mb-1 group-hover:scale-110 transition-transform"}),s.jsx("span",{children:"同步保存当前数据到 Gist"}),s.jsx("span",{className:"text-[10px] text-indigo-200 font-normal mt-0.5",children:"更新云端共享数据"})]}),s.jsxs("button",{type:"button",onClick:Me,disabled:J,className:"flex flex-col items-center justify-center p-3.5 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 rounded-xl font-bold text-xs transition-all disabled:opacity-50 group",children:[s.jsx(Am,{className:"w-5 h-5 text-emerald-600 mb-1 group-hover:scale-110 transition-transform"}),s.jsx("span",{children:"自动创建全新 Gist 数据库"}),s.jsx("span",{className:"text-[10px] text-emerald-700 font-normal mt-0.5",children:"初始化全新 Gist ID"})]})]})]}),s.jsxs("div",{className:"space-y-3 pt-3 border-t border-slate-100",children:[s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsx("h4",{className:"font-extrabold text-xs text-slate-900 uppercase tracking-wider",children:"本地离线备份与还原 (免 Token / 离线可用)"}),s.jsx("span",{className:"text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded font-bold",children:"双重备份"})]}),s.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[s.jsxs("button",{type:"button",onClick:()=>{try{const L=Q(),blob=new Blob([JSON.stringify(L,null,2)],{type:"application/json;charset=utf-8;"}),url=URL.createObjectURL(blob),a=document.createElement("a"),dateStr=new Date().toISOString().split("T")[0];a.setAttribute("href",url),a.setAttribute("download",`Beavers_排课系统全量备份_${dateStr}.json`),document.body.appendChild(a),a.click(),document.body.removeChild(a),URL.revokeObjectURL(url),F({type:"success",text:"✅ 已成功将当前全量排课与系统配置导出保存到本地备份！"})}catch(e){F({type:"error",text:"导出本地备份失败: "+e.message})}},className:"flex items-center space-x-3 p-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-bold text-xs transition-all hover:border-slate-300 shadow-2xs group text-left",children:[s.jsx("div",{className:"w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 group-hover:bg-indigo-100 transition-colors",children:s.jsx(Nf,{className:"w-4 h-4"})}),s.jsxs("div",{children:[s.jsx("div",{className:"text-slate-900 font-bold",children:"一键导出本地备份"}),s.jsx("div",{className:"text-[10px] text-slate-500 font-normal",children:"下载 .json 格式全量数据"})]})]}),s.jsxs("label",{className:"flex items-center space-x-3 p-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-bold text-xs transition-all hover:border-slate-300 shadow-2xs cursor-pointer group text-left",children:[s.jsx("div",{className:"w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 group-hover:bg-emerald-100 transition-colors",children:s.jsx(Om,{className:"w-4 h-4"})}),s.jsxs("div",{className:"flex-1",children:[s.jsx("div",{className:"text-slate-900 font-bold",children:"从本地文件恢复数据"}),s.jsx("div",{className:"text-[10px] text-slate-500 font-normal",children:"读取本地 .json 备份覆盖"})]}),s.jsx("input",{type:"file",accept:".json",className:"hidden",onChange:e=>{const f=e.target.files&&e.target.files[0];if(!f)return;const r=new FileReader;r.onload=ev=>{try{const data=JSON.parse(ev.target.result);if(data&&(data.schedules||data.templates)){try{window.ClassTableBackup.validateBackup(data)}catch(e){F({type:"error",text:"备份校验失败: "+e.message});return}if(!b){F({type:"error",text:"请先解锁编辑权限再恢复备份"});return}H(data),F({type:"success",text:`🎉 成功从本地备份载入数据！包含 ${(data.schedules||[]).length} 个班级排课与 ${(data.templates||[]).length} 套模板。`})}else{F({type:"error",text:"未识别到有效的排课或模板数据，请确认文件格式。"})}}catch(err){F({type:"error",text:"读取备份文件失败: "+err.message})}},r.readAsText(f),e.target.value=""}})]})]})]}),s.jsxs("div",{className:"bg-slate-50 rounded-xl p-3.5 border border-slate-200/80 text-[11px] text-slate-600 space-y-1.5",children:[s.jsxs("p",{className:"font-bold text-slate-800 flex items-center space-x-1",children:[s.jsx(sl,{className:"w-3.5 h-3.5 text-amber-500"}),s.jsx("span",{children:"如何获取 GitHub Personal Access Token?"})]}),s.jsxs("ol",{className:"list-decimal list-inside space-y-1 text-slate-600 leading-relaxed pl-1",children:[s.jsxs("li",{children:["登录 GitHub，点击右上方头像 ➔ ",s.jsx("strong",{children:"Settings"})," ➔ ",s.jsx("strong",{children:"Developer Settings"}),"。"]}),s.jsxs("li",{children:["选择 ",s.jsx("strong",{children:"Personal access tokens"})," ➔ ",s.jsx("strong",{children:"Tokens (classic)"})," ➔ ",s.jsx("strong",{children:"Generate new token"}),"。"]}),s.jsxs("li",{children:["勾选 ",s.jsx("strong",{children:"gist"})," 权限，点击生成，将生成的 ",s.jsx("code",{children:"ghp_..."})," Token 粘贴在上方即可！"]})]})]})]}),s.jsxs("div",{className:"bg-slate-50 border-t border-slate-100 p-4 flex items-center justify-between text-xs text-slate-500 shrink-0",children:[s.jsx("span",{children:R?`上次云同步时间: ${R}`:"暂未与云端 Gist 同步"}),s.jsx("button",{type:"button",onClick:T,className:"px-4 py-2 font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors",children:"关闭窗口"})]})]})})};const MonthlyReplanModal=window.ClassTableMonthly.createModal(_,s,hf,al,Sa,xf);function isExamLesson(lesson){return [lesson?.lessonCode,lesson?.topic,lesson?.note].some(value=>typeof value==="string"&&value.includes("考试"))}
function examLessonStyle(lesson){return isExamLesson(lesson)?{backgroundColor:"#ffe4e6",borderColor:"#fb7185",color:"#881337",printColorAdjust:"exact",WebkitPrintColorAdjust:"exact"}:undefined}
function examMonthRange(date = new Date()) {
  const year = date.getFullYear(), month = date.getMonth();
  return { start: Sa(new Date(year, month, 1)), end: Sa(new Date(year, month + 1, 0)) };
}

function examScheduleRows(schedules, start, end, teacher = "all") {
  if (!start || !end || start > end) return [];
  return schedules.flatMap(schedule => (schedule.lessons || [])
    .filter(lesson => isExamLesson(lesson) && lesson.date >= start && lesson.date <= end &&
      (teacher === "all" || (lesson.teacher || schedule.teacher) === teacher))
    .map(lesson => ({ schedule, lesson })))
    .sort((a, b) => a.lesson.date.localeCompare(b.lesson.date) ||
      (a.lesson.timeSlot || "").localeCompare(b.lesson.timeSlot || "") ||
      a.schedule.className.localeCompare(b.schedule.className));
}

function ExamSchedulePage({ schedules }) {
  const [start, setStart] = _.useState(() => examMonthRange().start);
  const [end, setEnd] = _.useState(() => examMonthRange().end);
  const [teacher, setTeacher] = _.useState("all");
  const teachers = [...new Set(schedules.flatMap(schedule => (schedule.lessons || [])
    .filter(isExamLesson).map(lesson => lesson.teacher || schedule.teacher).filter(Boolean)))].sort();
  const rows = examScheduleRows(schedules, start, end, teacher);
  const invalid = !start || !end || start > end;
  const statusLabel = { completed: "已上课", scheduled: "待上课", cancelled: "已取消/停课", holiday: "休课", makeup: "补课" };
  const field = (label, input) => s.jsxs("label", { className: "text-xs font-bold text-slate-600 space-y-1", children: [s.jsx("span", { className: "block", children: label }), input] });
  const inputClass = "px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white";
  return s.jsxs("div", { className: "space-y-4 max-w-7xl mx-auto pb-12", children: [
    s.jsxs("div", { className: "bg-white p-5 rounded-2xl border border-slate-200 space-y-4", children: [
      s.jsx("h1", { className: "text-xl font-extrabold text-slate-900", children: "单元测试安排" }),
      s.jsx("p", { className: "text-sm text-slate-500", children: "自动汇总课次编号、教学内容或备注中包含“考试”的安排，包括“复习考试”。与课表保持同步。" }),
      s.jsxs("div", { className: "flex flex-wrap items-end gap-3", children: [
        field("开始日期", s.jsx("input", { type: "date", value: start, className: inputClass, onChange: event => setStart(event.target.value) })),
        field("结束日期", s.jsx("input", { type: "date", value: end, className: inputClass, onChange: event => setEnd(event.target.value) })),
        field("授课老师", s.jsxs("select", { value: teacher, className: inputClass, onChange: event => setTeacher(event.target.value), children: [
          s.jsx("option", { value: "all", children: "全部老师" }),
          ...teachers.map(name => s.jsx("option", { value: name, children: name }, name))
        ] })),
        s.jsx("button", { type: "button", className: "px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold", onClick: () => {
          const range = examMonthRange(); setStart(range.start); setEnd(range.end);
        }, children: "本月" })
      ] }),
      invalid ? s.jsx("p", { role: "alert", className: "text-sm text-rose-700", children: "请选择完整日期范围，结束日期不能早于开始日期。" }) :
        s.jsx("p", { className: "text-sm font-bold text-rose-700", children: start + " 至 " + end + " · 共 " + rows.length + " 次测试 · 涉及 " + new Set(rows.map(row => row.schedule.id)).size + " 个班级" })
    ] }),
    !invalid && (rows.length ? s.jsx("div", { className: "bg-white border border-slate-200 rounded-2xl overflow-x-auto", children:
      s.jsxs("table", { className: "w-full text-left text-xs", style: { minWidth: 1000 }, children: [
        s.jsx("thead", { className: "bg-slate-50 text-slate-600", children: s.jsx("tr", { children: ["测试日期", "时间", "班级", "老师", "教材", "课次编号", "测试内容", "备注", "教室", "状态"].map(label => s.jsx("th", { className: "px-3 py-3 whitespace-nowrap", children: label }, label)) }) }),
        s.jsx("tbody", { children: rows.map(({ schedule, lesson }) => s.jsx("tr", { style: examLessonStyle(lesson), className: "border-t border-slate-200", children: [
          lesson.date + (lesson.dayOfWeekStr ? " " + lesson.dayOfWeekStr : ""), lesson.timeSlot || "—", schedule.className,
          lesson.teacher || schedule.teacher || "—", lesson.textbook || schedule.textbook || "—", lesson.lessonCode || "—",
          lesson.topic || lesson.lessonCode || lesson.note || "—", lesson.note || "—", lesson.classroom || schedule.classroom || "—",
          statusLabel[lesson.status] || lesson.status || "待上课"
        ].map((value, index) => s.jsx("td", { className: "px-3 py-3 align-top", style: { whiteSpace: index === 6 || index === 7 ? "normal" : "nowrap" }, children: value }, index)) }, schedule.id + "_" + lesson.id)) })
      ] })
    }) : s.jsx("div", { className: "bg-white p-10 rounded-2xl border border-slate-200 text-center text-slate-500", children: "所选时间范围和老师下暂无测试安排。课表中的考试安排会自动显示在这里。" }))
  ] });
}

function Hb(){const [scheduleListView, setScheduleListView] = _.useState({search:"",textbook:"all",frequency:"all",teacher:"all",layout:"grid"});const[r,T]=_.useState("overview"),[j,u]=_.useState(null),[N,D]=_.useState(null),[Q,H]=_.useState(!1),[R,b]=_.useState(!1),[X,S]=_.useState(null),[Z,V]=_.useState(()=>df()||localStorage.getItem("beavers_gist_id")||""),[ie,Y]=_.useState(()=>localStorage.getItem("beavers_github_token")||""),[ae,J]=_.useState(()=>localStorage.getItem("beavers_auto_sync")==="true"),[de,B]=_.useState(null),[F,ve]=_.useState(!1),[xe,I]=_.useState(()=>{try{const L=localStorage.getItem("beavers_templates");if(L)return JSON.parse(L)}catch(L){console.error(L)}return Vo}),[me,O]=_.useState(()=>{try{const L=localStorage.getItem("beavers_schedules");if(L)return JSON.parse(L).map((re,nt)=>{var Qe,Mt,bt;return{...re,textbook:re.textbook||((Qe=re.className)!=null&&Qe.includes("Big Fun")?"Big Fun 1":(Mt=re.className)!=null&&Mt.includes("Big English")?"Pearson Big English 1":(bt=re.className)!=null&&bt.includes("Starter")?"Oxford Phonics World 1":nt===0?"Big Fun 1":nt===1?"Pearson Big English 1":"Oxford Phonics World 1")}})}catch(L){console.error(L)}return []}),[Me,pe]=_.useState(()=>{try{const L=localStorage.getItem("beavers_levels");if(L)return JSON.parse(L)}catch(L){console.error(L)}return $o}),[ye,P]=_.useState(()=>{try{const L=localStorage.getItem("beavers_holidays");if(L)return JSON.parse(L)}catch(L){console.error(L)}return pf}),[se,_e]=_.useState(()=>{try{const L=localStorage.getItem("beavers_teachers");if(L)return JSON.parse(L)}catch(L){console.error(L)}return sm}),[A,y]=_.useState(()=>{try{const L=localStorage.getItem("beavers_custom_textbooks");if(L)return JSON.parse(L)}catch(L){console.error(L)}return yi}),[K,ce]=_.useState(null),te=L=>{Q?L():(S(()=>L),b(!0))};_.useEffect(()=>{const L=df(),Se=L||Z;Se&&wf(Se,ie).then(re=>{re.schedules&&O(re.schedules),re.templates&&I(re.templates),re.levels&&pe(re.levels),re.holidays&&P(re.holidays),re.teachers&&_e(re.teachers),re.customTextbooks&&y(re.customTextbooks),B(new Date().toLocaleTimeString()),L&&(V(L),localStorage.setItem("beavers_gist_id",L))}).catch(re=>{console.warn("Auto fetch Gist failed:",re.message)})},[]);const d=()=>({version:"1.0.0",updatedAt:new Date().toLocaleString(),templates:xe,schedules:me,levels:Me,holidays:ye,teachers:se,customTextbooks:A});const exportLocalBackup=()=>{try{const L=d(),blob=new Blob([JSON.stringify(L,null,2)],{type:"application/json;charset=utf-8;"}),url=URL.createObjectURL(blob),a=document.createElement("a"),dateStr=new Date().toISOString().split("T")[0];a.setAttribute("href",url),a.setAttribute("download",`Beavers_排课系统全量备份_${dateStr}.json`),document.body.appendChild(a),a.click(),document.body.removeChild(a),URL.revokeObjectURL(url);return L}catch(e){console.error("Backup export error:",e);return null}};const restoreLocalBackup=(data,cb)=>{try{window.ClassTableBackup.validateBackup(data)}catch(e){alert("恢复备份失败: "+e.message);return!1}te(()=>{Ve(data),C(),cb&&cb(data)});return!0};_.useEffect(()=>{localStorage.setItem("beavers_templates",JSON.stringify(xe))},[xe]),_.useEffect(()=>{localStorage.setItem("beavers_schedules",JSON.stringify(me))},[me]),_.useEffect(()=>{localStorage.setItem("beavers_levels",JSON.stringify(Me))},[Me]),_.useEffect(()=>{localStorage.setItem("beavers_holidays",JSON.stringify(ye))},[ye]),_.useEffect(()=>{localStorage.setItem("beavers_teachers",JSON.stringify(se))},[se]),_.useEffect(()=>{localStorage.setItem("beavers_custom_textbooks",JSON.stringify(A))},[A]);const C=(overrides={})=>{if(ae&&Z&&ie&&Q){const L={...d(),...overrides};_f(Z,ie,L).then(()=>B(new Date().toLocaleTimeString())).catch(Se=>console.error("Auto sync Gist failed:",Se))}},$=L=>{te(()=>{O(Se=>{const exists=Se.some(re=>re.id===L.id);if(exists)return Se.map(re=>re.id===L.id?L:re);return[L,...Se]}),u(L),T("schedules"),C()})},W=L=>{let applied=false;te(()=>{const nextSchedules=me.map(item=>item.id===L.id?L:item);O(nextSchedules),u(L),C({schedules:nextSchedules}),applied=true});return applied},G=L=>{te(()=>{O(Se=>Se.filter(re=>re.id!==L)),(j==null?void 0:j.id)===L&&u(null),C()})},he=(L,Se)=>{u(null),L&&D(L),S(Se||null),T("wizard")},Ne=(L,Se,re,nt,Qe,Mt)=>{te(()=>{O(bt=>bt.map(ft=>{if(ft.id===L){const Vt=ft.lessons.map(M=>M.id===Se?{...M,status:re,note:nt!==void 0?nt:M.note,topic:Qe!==void 0?Qe:M.topic,lessonCode:Mt!==void 0?Mt:M.lessonCode}:M);return{...ft,lessons:Vt,updatedAt:new Date().toISOString()}}return ft})),C()})},Ve=L=>{L.schedules&&O(L.schedules),L.templates&&I(L.templates),L.levels&&pe(L.levels),L.holidays&&P(L.holidays),L.teachers&&_e(L.teachers),L.customTextbooks&&y(L.customTextbooks),B(new Date().toLocaleTimeString())},He=(L,Se,re)=>{V(L),Y(Se),J(re),localStorage.setItem("beavers_gist_id",L),localStorage.setItem("beavers_github_token",Se),localStorage.setItem("beavers_auto_sync",re?"true":"false")},Et=me.length,At=me.reduce((L,Se)=>L+(Se.frequency==="2x_week"?2:1),0);return s.jsxs("div",{className:"min-h-screen bg-slate-100 text-slate-900 font-sans antialiased flex flex-col",children:[s.jsx(_b,{activeTab:r,setActiveTab:L=>{T(L),L!=="schedules"&&u(null)},totalClassesCount:Et,activeLessonsThisWeekCount:At,onOpenQuickWizard:()=>te(()=>he()),isEditAuthorized:Q,onOpenAuthModal:()=>b(!0),onLockEdit:()=>H(!1),gistId:Z,onOpenGistModal:()=>ve(!0),onExportBackup:exportLocalBackup,onRestoreBackup:restoreLocalBackup}),s.jsx("main",{className:"flex-1 px-4 sm:px-6 lg:px-8 pt-6",children:r==="overview"?s.jsx(Tb,{schedules:me,templates:xe,teachers:se,onSelectSchedule:L=>{u(L),T("schedules")},onOpenWizard:()=>te(()=>he()),onUpdateLessonStatus:Ne,onExportBackup:exportLocalBackup,onRestoreBackup:restoreLocalBackup}):j&&r==="schedules"?s.jsx(Eb,{schedule:j,templates:xe,holidays:ye,onUpdateSchedule:W,onApplySchedule:L=>{if(!Q){b(!0);return!1}return W(L)},onRequestAuth:te,onDeleteSchedule:L=>G(L),onBack:()=>u(null),onOpenPrintModal:L=>ce(L)}):r==="schedules"?s.jsx(Cb,{viewState:scheduleListView,onViewStateChange:setScheduleListView,schedules:me,levels:Me,teachers:se,onSelectSchedule:L=>u(L),onOpenQuickWizard:L=>te(()=>he(null,L)),onDeleteSchedule:G,onBatchDeleteSchedules:L=>{if(!Q){b(!0);return!1}if(!Array.isArray(L)||!L.length||L.some(id=>!me.some(item=>item.id===id)))return!1;te(()=>{O(Se=>Se.filter(re=>!L.includes(re.id))),L.includes(j==null?void 0:j.id)&&u(null),C()});return!0},onOpenPrintModal:L=>ce(L)}):r==="exams"?s.jsx(ExamSchedulePage,{schedules:me}):r==="templates"?s.jsx(Mb,{templates:xe,customTextbooks:A,onUpdateCustomTextbooks:L=>te(()=>y(L)),onUpdateTemplates:L=>te(()=>I(L)),onSelectTemplateToBuild:L=>{te(()=>he(L.id))},isEditAuthorized:Q,onRequireAuth:()=>b(!0)}):r==="wizard"?s.jsx(Ab,{levels:Me,teachers:se,holidays:ye,templates:xe,customTextbooks:A,onUpdateCustomTextbooks:L=>te(()=>y(L)),initialTemplateId:N,existingClasses:me,initialClassId:X,onSaveSchedule:$,onCancel:()=>T("schedules")}):r==="calendar"?s.jsx(Db,{schedules:me,onSelectSchedule:L=>{u(L),T("schedules")}}):r==="holidays"?s.jsx(zb,{holidays:ye,onUpdateHolidays:L=>te(()=>P(L)),isEditAuthorized:Q,onRequireAuth:()=>b(!0)}):r==="teachers"?s.jsx(Ub,{teachers:se,schedules:me,onUpdateTeachers:L=>te(()=>_e(L)),onSelectSchedule:L=>{u(L),T("schedules")},isEditAuthorized:Q,onRequireAuth:()=>b(!0)}):null}),s.jsx("footer",{className:"bg-white border-t border-slate-200 py-4 text-center text-xs text-slate-500 mt-auto",children:s.jsxs("p",{children:["Beavers Education (比伯斯教育) 课程进度表管理系统 © ",new Date().getFullYear()," 保留所有权利"]})}),K&&s.jsx(Ob,{schedule:K,onClose:()=>ce(null)}),s.jsx(kb,{isOpen:R,onClose:()=>{b(!1),S(null)},onSuccess:()=>{H(!0),b(!1),X&&(X(),S(null))}}),s.jsx(Rb,{isOpen:F,onClose:()=>ve(!1),gistId:Z,githubToken:ie,autoSync:ae,onSaveConfig:He,getPayloadToSave:d,onApplyLoadedData:Ve,lastSyncTime:de,isEditAuthorized:Q,onRequestAuth:L=>te(L)})]})}Kh.createRoot(document.getElementById("root")).render(s.jsx(_.StrictMode,{children:s.jsx(Hb,{})}));

